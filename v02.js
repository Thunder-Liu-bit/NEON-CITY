// V0.2: exact signed decimal strings, including in snapshots
const check=(ok,msg='数值非法或参数不正确')=>{if(!ok)throw new Error(msg)};
function parts(x){let [a,b='']=String(x).split('.');return [BigInt(a+b),b.length]}
function fmt(n,k){let t=(n<0n?-n:n).toString().padStart(k+1,'0');return (n<0n?'-':'')+(k?(t.slice(0,-k)+'.'+t.slice(-k)).replace(/0+$/,'').replace(/\.$/,''):t)}
function calc(x,y,op){let [a,i]=parts(x),[b,j]=parts(y),k=Math.max(i,j);if(op==='*')return fmt(a*b,i+j);a*=10n**BigInt(k-i);b*=10n**BigInt(k-j);return op==='?'?(a===b?0:a>b?1:-1):fmt(op==='+'?a+b:a-b,k)}
const add=(a,b)=>calc(a,b,'+'),sub=(a,b)=>calc(a,b,'-'),mul=(a,b)=>calc(a,b,'*'),cmp=(a,b)=>calc(a,b,'?');
function num(v,type='signed'){check((type==='nat'?/^\d+$/:/^[+-]?(?:\d+|\d*\.\d+)$/).test(v));let x=fmt(...parts(v));check(type==='signed'||cmp(x,0)>=0);return x}
const defaults=()=>({minbet:'0',maxbet:'0',threshold:'10',subsidy:'50',aidEnabled:'on',subsidymode:'1',reward:'2',blackjack:'off',bjreward:'0',stand:'1',decimal:'off',doublelimit:'on',chance:['100','90','80','70','60','50','30','15','5','0','0'],currency:'$',position:'1',theme:'night',quick:'on',sidebar:'on',time:'on'});
const baseStats=()=>({win:'0',loss:'0',draw:'0',bj:'0',high:'100',subsidy:'0',subsidycount:'0',profit:'0'});
const fresh=()=>({cash:'100',cfg:defaults(),stats:baseStats(),city:true,game:null,log:[]});
let s=fresh(),gm=false,consoleLog=[],pending=false;
const key='neoncity.v2',bet=()=>s.game?.bet||'0',total=()=>add(add(s.stats.win,s.stats.loss),s.stats.draw);
function money(n){let {currency:c,position:p}=s.cfg;let [a,b]=String(n).replace(/^-/,'').split('.');let v=a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b?'.'+b:'');return (cmp(n,0)<0?'-':'')+(p==='1'?c+v:v+c)}
function logTo(list,w,text){list.push([w,text,new Date().toTimeString().slice(0,5)]);if(list.length>100)list.shift()}
const say=(w,t)=>logTo(s.log,w,t),reply=t=>logTo(consoleLog,3,t);
function welcome(){say(0,'🌃 出租车停在霓虹大道。你摸了摸口袋，旅程从这里开始。\n✨ 欢迎来到 NEON CITY。');say(1,'💵 初始资金：'+money(s.cash));say(3,'🎰 输入「21点 20」前往赌场，输入「规则」查看玩法。')}
const hand=h=>h.map(card).join(' ')+'（'+score(h)+'点）';
function validBet(v,available){const c=s.cfg;check(cmp(v,0)>0,'赌注必须大于零');check(cmp(v,c.minbet)>=0,'最低赌注 '+money(c.minbet));check(c.maxbet==='0'||cmp(v,c.maxbet)<=0,'最高赌注 '+money(c.maxbet));check(cmp(v,available)<=0,'资金不足，请及时补充资金')}
function changeBet(g,b){let delta=sub(b,g.bet);validBet(b,add(s.cash,g.bet));s.cash=sub(s.cash,delta);g.bet=b}
function draw(g,who){let other=who==='player'?'dealer':'player',target=g.next[who];let idx=target==null?g.deck.length-1:g.deck.indexOf(target);if(g.deck[idx]===g.next[other])idx--;if(idx<0)return false;delete g.next[who];(who==='player'?g.p:g.d).push(g.deck.splice(idx,1)[0]);return true}
function roll(percent){if(percent==='0'||percent==='100')return percent==='100';let [n,k]=parts(percent);let digits=n.toString().padStart(2+k,'0');for(let x of digits){let r=random(10);if(r!==+x)return r<+x}return false}
function dealer(g){return roll(s.cfg.chance[Math.max(11,Math.min(21,score(g.d)))-11])&&draw(g,'dealer')}
function natural(h){return score(h.slice(0,2))===21}
function settle(g){let c=s.cfg,t=s.stats,p=score(g.p),d=score(g.d),out=result(p,d),bj=natural(g.p);
let factor=out==='draw'?'1':out==='loss'?'0':add(c.reward,bj&&c.blackjack==='on'?c.bjreward:0);
let paid=mul(g.bet,factor),net=sub(paid,g.bet);s.cash=add(s.cash,paid);s.game=null;t[out]=add(t[out],1);if(bj)t.bj=add(t.bj,1);t.profit=add(t.profit,net);
let lines=['🎴 你的手牌：'+hand(g.p),'🎩 庄家手牌：'+hand(g.d)];if(bj)lines.push('✨ 玩家起手 BLACKJACK！');if(natural(g.d))lines.push('✨ 庄家起手 BLACKJACK！');if(p>21||d>21)lines.push('💥 '+(p>21&&d>21?'双方':p>21?'玩家':'庄家')+'爆牌');
lines.push({win:'🏆 你赢了！',draw:'⚖️ 平局',loss:'🥀 庄家获胜'}[out],`💰 结算 ${money(paid)} · 净收益 ${cmp(net,0)>0?'+':''}${money(net)}`,'💵 余额：'+money(s.cash));say(2,lines.join('\n'));
if(c.aidEnabled==='on'&&cmp(s.cash,c.threshold)<0){let a=c.subsidymode==='1'?sub(c.subsidy,s.cash):c.subsidy;if(cmp(a,0)>0){s.cash=add(s.cash,a);t.subsidy=add(t.subsidy,a);t.subsidycount=add(t.subsidycount,1);say(1,`📨 你收到了城市补助 +${money(a)} · 余额 ${money(s.cash)}`)}}if(cmp(s.cash,t.high)>0)t.high=s.cash}
const doubleOK=g=>g.p.length===2||s.cfg.doublelimit==='off';
function showHand(g){say(2,`🎴 你的手牌：${hand(g.p)}\n🎩 庄家明牌：${card(g.up)}\n📌 请发送「要牌」「停牌」${doubleOK(g)?'「加倍」':''}`)}
function play(t){const c=s.cfg,g=s.game,r=s.stats;
if(t==='余额')return say(1,`💵 可用 ${money(s.cash)} · 当前赌注 ${money(bet())}`);
if(t==='战绩')return say(3,`🏆 共 ${total()} 局 · ${r.win} 胜 ${r.draw} 平 ${r.loss} 负\n🃏 Blackjack ${r.bj} 次 · 净收益 ${money(r.profit)}\n💰 最高余额 ${money(r.high)} · 累计补助 ${money(r.subsidy)}（${r.subsidycount} 次）`);
if(t==='帮助')return say(3,'⌨️ 21点 20 / 21点 梭哈\n🎲 要牌 / 停牌 / 加倍\n📖 余额 / 战绩 / 规则 / 帮助');
if(t==='规则')return say(3,`📖 共用 52 张，J/Q/K 算 10，A 算 11 或 1。\n🪙 手输正${c.decimal==='on'?'数':'整数'}，下限 ${c.minbet==='0'?'不限':money(c.minbet)}，上限 ${c.maxbet==='0'?'不限':money(c.maxbet)}。梭哈投入全部余额。\n🃏 ${c.doublelimit==='on'?'首次行动':'行动时'}可加倍并抽牌。每次抽牌后庄家秘密决策。主动停牌后${['','庄家决策一次','立即结算','庄家持续决策至停牌'][c.stand]}。\n🎩 玩家满 21 亮牌，庄家起手 21 仍隐藏。同点或双方爆牌平局，单方爆牌负。\n💵 胜返总注 × ${c.reward}${c.blackjack==='on'?'，起手 Blackjack 胜利另加总注 × '+c.bjreward:''}，平退本金，负不返。${c.aidEnabled==='on'?'结算后不足 '+money(c.threshold)+(c.subsidymode==='1'?' 补至 ':' 补助 ')+money(c.subsidy):''}`);
if(t.startsWith('21点')){check(!g,'本局尚未结束');let v=t.slice(3).trim();if(v==='梭哈')check(cmp(s.cash,0)>0,'资金不足，请及时补充资金');let b=v==='梭哈'?s.cash:num(v,c.decimal==='on'?'positive':'nat');validBet(b,s.cash);
let deck=shuffle(),p=[deck.pop(),deck.pop()],d=[deck.pop(),deck.pop()];if(s.city){say(0,'🚕 你走进霓虹赌场，庄家把牌推到你面前。');s.city=false}s.cash=sub(s.cash,b);s.game={deck,p,d,up:d[random(2)],bet:b,next:{}};say(2,'🎲 21点开始！已投入 -'+money(b));return natural(p)?settle(s.game):showHand(s.game)}
check(['加倍','要牌','停牌'].includes(t),'未识别指令，请输入「帮助」');check(g,'请先开始牌局');
if(t==='停牌'){if(c.stand==='1')dealer(g);if(c.stand==='3')while(g.deck.length&&dealer(g)){}return settle(g)}
if(t==='加倍'){check(doubleOK(g),'本次不能加倍，请要牌或停牌');changeBet(g,mul(g.bet,2));say(2,'🔥 加倍成功 · 总注 '+money(g.bet))}
if(!draw(g,'player'))return settle(g);say(2,'🃏 你抽到了 '+card(g.p.at(-1)));dealer(g);return score(g.p)>=21?settle(g):showHand(g)}

// GM parser. Never write console messages into the player snapshot.
const switches=['quick','sidebar','time','decimal','blackjack','doublelimit'];
const choice={stand:['1','2','3'],position:['1','2'],subsidymode:['1','2'],theme:['day','night']};
const slot=x=>{check(/^(1[1-9]|20|21)$/.test(x));return +x-11};
function admin(raw){const tokens=raw.trim().toLowerCase().split(/\s+/),[k,a,b]=tokens,n=tokens.length,c=s.cfg,t=s.stats,g=s.game,def=defaults(),stats=baseStats(),confirmed=pending;pending=false;
if(k==='exit'&&n===1){gm=false;consoleLog=[];return}
if(k==='clear'&&a==='all'){if(n===2){pending=true;return '⚠️ 将不可逆重置本版全部进度。请二次确认。'}check(n===3&&b==='confirm'&&confirmed,'未确认，不执行重置');s=fresh();welcome();return '全部进度已重置'}
if(k==='clear'&&n===1){s.cfg=def;return '规则和界面已恢复，进度保留'}
if(k==='get'||k==='clear'){
let reset=k==='clear';check(n===2||n===3&&['stats','chance'].includes(a));
if(a==='stats'){if(b){check(Object.hasOwn(stats,b));if(reset)t[b]=stats[b];return b+' = '+t[b]}if(reset)s.stats=stats;return Object.entries(s.stats).map(([x,y])=>x+' = '+y).join('\n')}
if(a==='chance'){if(b){let i=slot(b);if(reset)c.chance[i]=def.chance[i];return b+' = '+c.chance[i]+'%'}if(reset)c.chance=def.chance;return c.chance.map((v,i)=>(i+11)+': '+v+'%').join(' · ')}
if(a==='money'){if(reset)s.cash='100';return 'money = '+s.cash}
if(a==='bet'&&!reset)return 'bet = '+bet();if(a==='next'&&reset){check(g,'无牌局');g.next={};return '已释放预留牌'}
check(Object.hasOwn(def,a));if(reset){c[a]=def[a];if(a==='currency')c.position='1';if(a==='subsidy')c.aidEnabled='on'}return a+' = '+c[a]+(a==='subsidy'?' '+c.aidEnabled:'')}
if(k==='money'){let v;if(n===2)v=num(a);else{check(n===3&&['add','remove'].includes(a));v=(a==='add'?add:sub)(s.cash,num(b,'positive'))}s.cash=v;return 'money = '+v}
if(k==='stats'){check(n===3&&Object.hasOwn(stats,a));t[a]=num(b,a==='profit'?'signed':['high','subsidy'].includes(a)?'positive':'nat');return a+' = '+t[a]}
if(k==='chance'){check(n===3);let v=num(b,'positive');check(cmp(v,100)<=0,'概率必须在 0 到 100 之间');if(a==='all')c.chance.fill(v);else c.chance[slot(a)]=v;return a+' = '+v+'%'}
if(k==='currency'){let text=raw.trim().replace(/^currency\s+/i,'');check(n>1);if(text.length>=2&&text.startsWith('"')&&text.endsWith('"'))text=text.slice(1,-1);c.currency=text;return 'currency = '+text}
if(['peek','deck','cancel','bet','next'].includes(k)){
check(g,'无进行中的牌局');check(n===(k==='next'?3:k==='bet'?2:1));
if(k==='peek')return hand(g.d);if(k==='deck')return g.deck.slice().reverse().map(card).join(' ')+'\n'+Object.entries(g.next).map(([x,y])=>x+': '+card(y)).join(' ');
if(k==='cancel'){s.cash=add(s.cash,g.bet);s.game=null;return '已退回 '+money(g.bet)}
if(k==='bet'){changeBet(g,num(a,'positive'));return 'bet = '+g.bet}
check(a==='dealer'||a==='player');const id=g.deck.find(i=>card(i).replace(/\ufe0f/g,'')===b.toUpperCase().replace(/[\ufe0e\ufe0f]/g,''));check(id!==undefined&&id!==g.next[a==='player'?'dealer':'player'],'牌面无效、已发出或已预留');g.next[a]=id;return a+' → '+card(id)}
check(n===2);let value=a;
if(k==='subsidy'&&['on','off'].includes(a)){c.aidEnabled=a;return 'subsidy '+a}
if(switches.includes(k))check(a==='on'||a==='off');else if(Object.hasOwn(choice,k))check(choice[k].includes(a));
else if(['minbet','maxbet'].includes(k)){value=num(a,'nat');const l=k==='minbet'?value:c.minbet,h=k==='maxbet'?value:c.maxbet;check(h==='0'||cmp(l,h)<=0,'最低赌注不能高于最高赌注')}
else if(['reward','bjreward','threshold','subsidy'].includes(k))value=num(a,k.endsWith('reward')?'signed':'positive');else check(false,'未知指令');
c[k]=value;return k+' = '+value}
function command(raw){let text=raw.trim();if(!text)return;if(!gm&&/^gm$/i.test(text)){gm=true;pending=false;consoleLog=[];reply('🔓 GM CONSOLE · ONLINE');return}
if(gm){logTo(consoleLog,4,text);try{let v=admin(raw);if(gm)reply('🛠️ '+v)}catch(e){reply('⚠️ '+e.message)}return}
say(4,text);try{play(text.normalize('NFKC'))}catch(e){say(3,'⚠️ '+e.message)}}
function migrate(old){let v=fresh();if(!old)return v;for(const x of ['win','loss','draw','high','bj'])v.stats[x]=num(String(old[x]),'nat');v.stats.subsidy=num(String(old.aid),'nat');v.cash=num(String(old.cash));v.city=old.city;v.log=old.log;if(old.game)v.game={...old.game,bet:String(old.game.bet),next:{}};return v}
function save(){try{localStorage.setItem(key,JSON.stringify(s));$('warning').textContent='';$('save').textContent='本机自动存档'}catch{$('warning').textContent='⚠️ 无法保存本次变更，关闭前请检查存储空间';$('save').textContent='未保存'}}
function boot(){try{s=JSON.parse(localStorage.getItem(key))||migrate(JSON.parse(localStorage.getItem('neoncity.v1')))}catch{ $('warning').textContent='⚠️ 无法读取原存档';render();return}if(!s.log.length)welcome();else if(s.game){say(3,'📂 已恢复未结束的牌局');showHand(s.game)}save();render()}
function render(){let g=s.game,c=s.cfg,t=s.stats;document.body.className=[c.theme,gm?'console':'',c.time==='off'?'noTime':'',c.sidebar==='off'?'wide':''].join(' ');skyline();
$('cash').textContent=money(s.cash);$('stake').textContent=money(bet());$('mini').textContent=money(s.cash)+(g?' · 注 '+money(bet()):'');$('total').textContent=total();$('record').textContent=[t.win,t.draw,t.loss].join(' / ');$('bj').textContent=t.bj;$('place').textContent=gm?'GM CONSOLE':s.city?'霓虹大道':'霓虹赌场 · 21点';$('cmd').placeholder=gm?'> _':g?'输入要牌或停牌…':'输入指令，例如 21点 20';
const log=$('log');log.replaceChildren();for(const [w,text,tm] of gm?consoleLog:s.log){let el=document.createElement('article'),[icon,name,color,bg]=roles[w];el.style.setProperty('--bg',bg);el.style.setProperty('--c',c.theme==='day'?['#69329b','#116145','#875416','#415078','#165db2'][w]:color);el.innerHTML='<span></span><div><b></b><time></time><p></p></div>';el.firstChild.textContent=icon;el.querySelector('b').textContent=gm?(w===4?'INPUT':'CONSOLE'):name;el.querySelector('time').textContent=tm;el.querySelector('p').textContent=text;log.append(el)}
let list=g?['要牌','停牌',...(doubleOK(g)?['加倍']:[]),'规则','战绩']:['21点 10','21点 20','21点 梭哈','战绩','帮助'];let keys=$('keys');keys.replaceChildren();if(!gm&&c.quick==='on')for(let x of list){let btn=document.createElement('button');btn.textContent=btn.dataset.c=x;keys.append(btn)}log.scrollTop=log.scrollHeight}
let last='',at=-Infinity;function send(v){if(!v.trim()||!gm&&v===last&&performance.now()-at<350)return;last=v;at=performance.now();command(v);$('cmd').value='';save();render()}
document.addEventListener('click',e=>{if(!gm&&e.target.dataset.c)send(e.target.dataset.c)});document.querySelector('form').onsubmit=e=>{e.preventDefault();send($('cmd').value)};window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){pending=false;s=JSON.parse(e.newValue);render()}});boot();
