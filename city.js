// City Life: persistent values are strings for decimal money and unbounded integers.
function resident(){return {name:'玩家',title:'',titles:[],xp:'0',tickets:'0',leaves:'0',days:{},boost:{},latest:null,notes:[],serial:'0'}}
const DAY=86400000;
function today(){const d=new Date(Date.now());return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY}
function threshold(l){return 5n*(l-1n)*l*(2n*l-1n)/6n+15n*(l-1n)}
function rank(x=s.life.xp){let v=BigInt(x),lo=1n,hi=2n;while(threshold(hi)<=v)hi*=2n;while(hi-lo>1n){const mid=(lo+hi)/2n;if(threshold(mid)<=v)lo=mid;else hi=mid}return lo}
function progress(){const l=rank(),now=BigInt(s.life.xp)-threshold(l),need=5n*l*l+15n;return {l,now,need,percent:Number(now*1000n/need)/10,text:`Lv.${l} · ${now}/${need} EXP`}}
function earn(n){const before=rank();s.life.xp=add(s.life.xp,n);const p=progress();let text=`✨ 经验 +${n} · ${p.text}`;if(p.l>before){text+=`\n🎉 Lv.${before} → Lv.${p.l}`;if(before<2n&&p.l>=2n)text+='\n🔓 商店已解锁';if(before<3n&&p.l>=3n)text+='\n🔓 银行已解锁'}return text}
function peak(){if(cmp(s.cash,s.stats.high)>0)s.stats.high=s.cash}
function prune(day=today()){const u=s.life;for(let k of Object.keys(u.days))if(+k<day-2)delete u.days[k];for(let k of Object.keys(u.boost))if(+k<day)delete u.boost[k]}
function streak(d=today()){let a=s.life.days;return a[d]?.run||a[d-1]?.run||0}
function crit(d){return Math.min(100,10*Math.log2(Number(rank()>31n?31n:rank())+1)+5*(s.life.boost[d]||0))}
function luck(){for(;;){const v=Math.round(50+18*Math.sqrt(-2*Math.log((random(1e9)+1)/1e9))*Math.cos(2*Math.PI*random(1e9)/1e9));if(v>=0&&v<=100)return v}}
function forecast(v){return ['天谴','大凶','凶','小凶','平','小吉','大吉','鸿运','天命'][[0,9,24,39,59,74,89,99,100].findIndex(x=>v<=x)]}
function daily(d,repair){const u=s.life,h=u.days;check(u.latest===null||d>=u.latest,'设备日期早于上次签到，请检查系统时间');
 if(repair){check(!h[d-1],'昨天已签到');check(h[d-2],'仅能补上昨天断开的连签');check(cmp(u.tickets,1)>=0,'缺少补签卡');u.tickets=sub(u.tickets,1);h[d-1]={run:h[d-2].run+1,repair:true};if(h[d])h[d].run=h[d-1].run+1;u.latest=h[d]?d:d-1;return say(0,`🎫 已补签昨天 · 连签 ${streak(d)} 天。仅恢复天数，不补发或重算奖励。`)}
 let info=`💎 ${u.name}，你好！ · ${u.title?'【'+u.title+'】':'暂无称号'}`;
 if(!h[d]){const run=streak(d)+1,m=run%3===0?3:1,rate=crit(d),hit=random(1e9)<rate*1e7,amount=(50+random(101))*m*(hit?3:1),xp=(5+random(11))*m;
 h[d]={run,rate,hit,amount,xp,luck:luck()};u.latest=d;delete u.boost[d];s.cash=add(s.cash,amount);peak();info+=`\n📅 签到成功${m===3?' · 连签奖励 ×3':''} · 暴击率 ${rate.toFixed(2)}%${hit?' · 🍀 资金暴击 ×3':''}\n💰 +${money(amount)}\n${earn(xp)}`}
 else info+='\n📅 今天已签到，不重复发奖 · '+progress().text;
 const a=h[d];say(0,`${info}\n🔮 今日运势 ${a.luck}/100 · ${forecast(a.luck)}\n🔥 连签 ${a.run} 天${a.run%3===2?' · 明日三倍':''}\n💵 余额 ${money(s.cash)}`)}
const products=[['补签卡',100,0],['咸鱼',1000,0],['小号经验礼盒',100,10],['中号经验礼盒',500,60],['大号经验礼盒',3000,400],['四叶草',20,0]];
function price(i,l){let n=Math.max(0,Number(l>22n?22n:l)-2);return Math.floor((products[i][1]*(40+n*([0,5].includes(i)?1:4))+20)/40)}
// Quote by price bands, equivalent to opening boxes individually, bounded by 21 bands.
function quote(i,q){let count=BigInt(q),x=BigInt(s.life.xp),sum=0n,step=BigInt(products[i][2]);while(count>0n){const l=rank(x);let take=count;if(step&&l<22n){let until=(threshold(l+1n)-x+step-1n)/step;if(until<take)take=until}sum+=take*BigInt(price(i,l));x+=take*step;count-=take}return String(sum)}
function quantity(v='1'){let n=num(v,'nat');check(n!=='0','数量必须为正整数');return n}
function shop(a){const l=rank(),u=s.life;check(l>=2n,'商店需要 Lv.2');if(a[0]==='商店')return say(0,'🛍️ 城市商店 · 当前单价\n'+products.map(([name,base,x],i)=>`🧾 0${i+1} ${name} · ${money(price(i,l))} · ${x?'+'+x+' EXP':['补昨天断签','永久称号','','','','次日暴击 +5%'][i]}`).join('\n')+'\n📌 购买 四叶草 2 / 购买 03 5 · 礼盒逐件调价，余额不足整单取消');
 check(a.length===2||a.length===3,'格式：购买 商品名 数量');const i=products.findIndex(([n],j)=>a[1]===n||a[1]==='0'+(j+1)||a[1]===String(j+1)||(j===1&&['称号咸鱼','称号「咸鱼」'].includes(a[1])));check(i>=0,'没有此商品');const q=quantity(a[2]),[name,,x]=products[i];if(i===1)check(q==='1'&&!u.titles.includes(name),'称号只能拥有一份');const cost=quote(i,q);check(cmp(cost,s.cash)<=0,'整单需要 '+money(cost)+'，余额不足，未扣款');s.cash=sub(s.cash,cost);let note='';if(x)note='\n'+earn(mul(q,x));else if(i===1){u.titles.push(name);u.title=name;note=' · 已佩戴'}else{let k=i===0?'tickets':'leaves';u[k]=add(u[k],q)}say(0,`🛍️ ${name} × ${q} · -${money(cost)}${note}\n💵 余额 ${money(s.cash)}`)}
function interest(n,now){let days=Math.min(7,Math.max(0,Math.floor((now-n.start)/DAY)));return {days,value:mul(mul(n.amount,n.rate),mul(days,'0.01'))}}
function bank(a){const u=s.life,now=Date.now(),[op,id]=a;check(a.length<=2);if(op==='存款'){check(rank()>=3n,'存款需要 Lv.3');let amount=id==='全部'?s.cash:num(id,'positive');check(cmp(amount,0)>0&&cmp(amount,s.cash)<=0,'请输入正数且不超过活期余额');s.cash=sub(s.cash,amount);u.serial=add(u.serial,1);u.notes.push({id:u.serial,amount,start:now,rate:s.cfg.interest});return say(1,`🔒 存单 #${u.serial} · 存入 ${money(amount)} · 锁定日利率 ${s.cfg.interest}%\n🕒 满 24 小时可取 · 活期 ${money(s.cash)}`)}
 const locked=rank()<3n;check(!locked||u.notes.length,'银行需要 Lv.3');let all=id==='全部'||!id;if(op==='取款')check(id,'请输入存单号或全部');let chosen=all?u.notes:u.notes.filter(n=>n.id===id.replace(/^#?0*/,''));check(all||chosen.length,'存单不存在或已领取');let principal='0',gain='0',lines=[],paid=new Set();
 for(const n of chosen){const {days,value}=interest(n,now);if(op==='取款'&&!days)continue;principal=add(principal,n.amount);gain=add(gain,value);paid.add(n.id);lines.push(`📜 #${n.id} · ${money(n.amount)} · 日息 ${n.rate}% · ${new Date(n.start).toLocaleString()}\n🕒 ${days} 天计息 · 利息 ${money(value)} · ${days?'可取 '+money(add(n.amount,value)):'解锁 '+new Date(n.start+DAY).toLocaleString()}`)}
 const sum=add(principal,gain);if(op==='取款'){check(paid.size,'未满 24 小时或无可取存单');u.notes=u.notes.filter(n=>!paid.has(n.id));s.cash=add(s.cash,sum);peak();return say(1,`💰 已取 ${paid.size} 笔 · 本金 ${money(principal)} · 利息 ${money(gain)}\n💵 活期 ${money(s.cash)}`)}
 say(1,[`🏦 活期 ${money(s.cash)} · ${all?'总资产':'活期与本单合计'} ${money(add(s.cash,sum))}`,`🔒 定期 ${money(principal)} · 利息 ${money(gain)}`,locked?'🔐 等级不足，仅可查看和支取已有存单':`📌 新存单日息 ${s.cfg.interest}% · 满 24 小时可取，单利最多 7 天 · 存款 100`,...lines,'📌 存单 1 / 取款 1 / 取款 全部'].join('\n'))}
function city(text){const u=s.life,d=today(),a=text.normalize('NFKC').split(/\s+/),[k,arg]=a;prune(d);
 switch(k){
 case '帮助':return say(3,'🌃 提升等级解锁更多地点，直接发指令，无需先进入场所。\n⭐ 签到 / 补签 / 个人信息 / 背包 / 充能 1\n👔 更衣室 / 改名 名字 / 我的称号 / 称号 咸鱼 / 卸下称号 / 重置名字\n🛍️ Lv.2 商店 · 购买 四叶草 2\n🏦 Lv.3 银行 · 存款 100 / 存单 / 取款 全部\n🎲 21点 20 / 21点 梭哈 / 要牌 / 停牌 / 加倍\n📖 余额 / 规则 / 战绩 / 帮助');
 case '改名':check(arg,'请输入名称');u.name=text.replace(/^改名\s+/,'');return say(0,'💎 你好，'+u.name);
 case '重置名字':u.name='玩家';return say(0,'💎 已恢复默认名称');
 case '称号':check(a.length===2&&u.titles.includes(arg),'尚未拥有该称号');u.title=arg;return say(0,'🏷️ 已佩戴【'+arg+'】');
 case '卸下称号':u.title='';return say(0,'🏷️ 已卸下称号');
 case '我的称号':case '更衣室':return say(0,`👔 更衣室 · ${u.name}\n🏷️ 佩戴：${u.title||'无'} · 拥有：${u.titles.join('、')||'无'}\n📌 改名 新名字 / 重置名字 / 称号 咸鱼 / 卸下称号`);
 case '个人信息':return say(0,`💎 ${u.name} · ${u.title||'暂无称号'}\n⭐ ${progress().text} · 累计 ${u.xp} EXP\n💵 ${money(s.cash)} · 连签 ${streak()} 天`);
 case '签到':case '补签':check(a.length===1);return daily(d,k==='补签');
 case '商店':case '购买':return shop(a);
 case '充能':{check(a.length<=2);let n=quantity(arg);check(cmp(n,u.leaves)<=0,'四叶草不足');check(+n<=Math.ceil((100-crit(d+1))/5),'充能过量，最多再用 '+Math.ceil((100-crit(d+1))/5)+' 个');u.leaves=sub(u.leaves,n);u.boost[d+1]=(u.boost[d+1]||0)+Number(n);return say(0,`🍀 明日已充能 ${u.boost[d+1]} 次 · 预计暴击率 ${crit(d+1).toFixed(2)}% · 剩余 ${u.leaves}`)}
 case '背包':return say(0,`🎒 补签卡 × ${u.tickets} · 四叶草 × ${u.leaves}\n🍀 今日${u.days[d]?'已签到':'充能 '+(u.boost[d]||0)+' 次'} · 明日充能 ${u.boost[d+1]||0} 次 · 预计 ${crit(d+1).toFixed(2)}%\n📌 补签 / 充能 1`);
 case '银行':case '存款':case '取款':case '存单':return bank(a);
 default:return play(a.join(' '))}}
function profile(){const p=progress(),u=s.life;$('who').textContent='💎 '+u.name+(u.title?' 【'+u.title+'】':'');$('xp').textContent=p.text;$('bar').value=p.percent;$('run').textContent='🔥 连签 '+streak()+' 天'}
