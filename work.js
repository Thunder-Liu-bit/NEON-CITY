// Working Days — calendar days are local dates represented by integer day keys.
const jobs=['咖啡师|霓虹咖啡馆|今天的拉花终于像一只猫了。','仓库管理员|城郊物流中心|最后一箱货物找到了自己的格子。','便利店店员|24小时便利店|你给关东煮添了最后一勺汤。','机厅管理员|星光游戏厅|你把散落的手套送回失物招领处。','图书管理员|市立图书馆|你把那本迷路的旅行指南送回了书架。','保洁员|中央商务大厦|你擦亮了能映出整座城市的玻璃。','厨师|深夜食堂|最后一碗面留给了晚班司机。','家具维修师|城市家具店|摇摇椅终于只朝该摇的方向摇了。','程序员|霓虹科技有限公司|测试全部通过，这次你没有碰运气。','音游谱师|节奏工作室|你悄悄给谱面留了一拍喘息。','摄影师|城市摄影馆|你拍到了雨滴里倒挂的城市。','出租车司机|城市出租车公司|最后一位乘客赶上了末班车。','赌场荷官|霓虹赌场|你把筹码按颜色排成了一道彩虹。','花店店员|月光花店|今天卖出的最后一枝花是给自己的。','录音师|夜城录音棚|你录下了雨停的声音。','宠物护理员|猫咪之家|猫咪终于允许你使用自己的椅子。'].map(x=>x.split('|'));
const gigs=`洗盘子|洗完最后一个盘子，厨房端出了三盆名叫最后一个的盘子。
辅导作业|小学生学会了解方程，你重新认识了鸡兔同笼。
打扫卫生|沙发底下有只拖鞋，正在竞选灰尘区区长。
搬砖|工头说你有艺术天赋，因为你把砖码成了钢琴键。
修家具|椅子不晃了，多出来的螺丝开始让你心里发晃。
代肝 PJSK|帮朋友肝完活动，过马路时斑马线都在往下落。
清洁舞萌机器|刚擦完外圈，排队的玩家鼓掌说你这把全连了。
机厅陪练|对方第一把就超过了你，你临时转行做心理建设。
整理音游手套|所有右手都有了归宿，剩下三只左手决定组团出道。
录制手元|半小时后才发现没按录像，你们又全连了一次。
谱面测试|谱师问配置合理吗，你的手指申请单独发言。
太鼓清洁|轻轻一碰，旁边的小朋友以为安可开始了。
机厅巡场|今天听了四十七遍同一首歌，回家按电梯都卡在反拍。
修耳机|左耳恢复工作，右耳开始要求轮休。
遛狗|狗带你跑完五公里，贴心地在终点等你。
咖啡拉花|客人点了天鹅，你端上去的是它的童年。
快递分拣|你寄出的快递绕了一圈，成了今天第一位熟客。
给猫翻译|十七种音调只有一种意思：再来一罐。
临时站岗|你重复了三小时欢迎光临，自动门先下班了。
清点路灯|最后一盏灯突然眨眼，你只好从头再数一遍。
试睡床垫|老板给你五星好评，理由是叫不醒。
出租影子|客户归还时它胖了一圈，拒绝透露午餐菜单。
鼓励售货机|你说它很棒，它立刻吐出了昨天的找零。
办公室走秀|抱着文件往返十次后，你被误认为新来的总监。
游戏测试|你提交了一个漏洞，第二天它出现在特色玩法里。
代排奶茶|排到你时店员说已经打烊，老板请你喝了员工奶茶。
水族馆点名|每条鱼都说自己刚到，你决定相信它们。
贴海报|风把海报贴在了你背上，宣传效果出奇地好。
整理书架|一本教人断舍离的书被退回来三次。
电梯司仪|每到一层你都说旅途愉快，乘客开始期待转机。
派发气球|一只气球带着你的工牌升职去了。
搬运钢琴|下楼时每一级台阶都贡献了一个音符。
花店代班|仙人掌被评为最有边界感的同事。
帮忙看摊|你盯着摊位看了一下午，它果然没跑。
修闹钟|客户要求只在周末失灵，你教会他设置工作日。
拍证件照|鹦鹉学会了喊下一位，比摄影师还积极。
擦公交站牌|你擦掉一块污渍，一条失踪的线路重见天日。
代写情书|委托人把草稿寄给了自己，说想先体验一下。
给云起名|刚写完花名册，它们就合并成一家公司。
整理唱片|店主坚持按雨天适合程度排列，今天恰好放晴。
修霓虹灯|招牌亮起来时只剩下一个字：饿。
烘焙帮工|你做的面包硬得可以敲门，外卖员非常满意。`.split('\n').map(x=>x.split('|'));
const quips=[
 '🐾 小猫读完指令，决定先睡一觉。|🍮 布丁正在努力理解，勺子先投降了。|🐇 兔子把这条消息叼去筑窝了。|🐾 爪爪太短，够不到这条命令。|🍓 草莓说它只认识甜一点的词。|🧸 玩偶把答案藏进了棉花里。|🌱 这条指令还没有发芽。|🐚 贝壳说听不清，再靠近一点吧。|🧶 线团把关键词缠在一起啦。|🫧 泡泡还没读完就破了。|🐣 小鸡啄走了最后一个字。|🍭 棒棒糖转了三圈，还是没想通。|🐿️ 松鼠把它当成坚果埋了。|🥛 热牛奶听完也打了个盹。|🐳 鲸鱼把意思吹成了水花。|🌷 花苞说明天再回答。',
 '🥃 这座城什么都有，偏偏缺这一项。|🌙 夜还长，换句话说吧。|🌆 你的想法比这座城快了一步。|🛣️ 这条路还没铺到地图上。|🎷 这段即兴我没接住。|🧭 北方不一定是答案，试试别的方向。|🪙 硬币立住了，这局没法猜。|🌊 潮水带走了后半句。|🕶️ 暗号不错，可惜走错了酒吧。|🚕 司机说这站得等下一座城市。|🎩 这一手连庄家都没见过。|🌃 霓虹闪了两下，表示没听懂。|🌵 这句话适合留在西部。|🚂 末班车不经过这个站。|🎱 这一杆没进袋。|🕰️ 你的指令比时代早了五分钟。',
 '📡 火星暂时无人接听。|📜 按第404条规定，刚才什么也没发生。|🧱 你推了一堵不存在的墙。|🛸 外星人表示这也不是他们的语言。|📦 包裹到了，收件指令查无此人。|🦆 鸭子以两票反对一票嘎通过了搁置案。|🔬 显微镜下没有发现可执行成分。|🧯 灭火器说这事不归它管。|🪑 椅子起立表示不理解。|📠 传真机发来了一张空白回复。|🥚 鸡和蛋都否认写过这条指令。|📺 本频道尚未取得播出许可。|🛎️ 门铃响了，门没来。|🧊 指令还在解冻，请换一盘。|🌂 雨伞拒绝在室内解释此事。|🚦 信号灯亮出了第四种颜色。',
 '🎵 MISS！这句话没落在判定线上。|🧤 手套戴好了，指令还没戴好。|🎹 这次全连的是空气。|🥁 鼓面有回应，系统没有。|🎧 这首歌暂时没有对应谱面。|🎼 谱师看了一眼，决定放进愚人节。|🎶 你精准地打中了两拍之间的空白。|📱 这条滑键好像拐错方向了。|🎤 麦克风只传来了节拍器的声音。|🕹️ 机台说请先选曲。|🎛️ 试着把指令的偏移调回零。|🎹 这段配置需要第三只手。|🎵 音符已下班，判定线还在加班。|🧤 这是手元录像，不是指令输入赛。|💿 曲库里找不到这个别名。|🎼 这次不是慢了，是进错谱了。',
 '💻 开发者还没写到这里。|🧩 彩蛋忘记放进安装包了。|🪧 前方施工，工人正在带薪摸鱼。|📖 你发现了说明书之外的一页。|📝 可以考虑把灵感写成一个 Issue。|🔧 这个按钮还在设计稿里。|🪄 施法失败，缺少一行代码。|📂 搜遍了文件夹，只有一张便签。|🧪 测试员正在假装没有看到。|🗓️ 这个功能预计在星期八上线。|🧱 第四面墙表示压力很大。|🎬 导演喊了停，剧本里没有这句。|📎 需求已交给一枚回形针。|🖱️ 鼠标说它没有参与这次点击。|📐 策划正在重新画饼。|🔌 这段剧情还没接上电源。'
].map(x=>x.split('|'));
let lastQuote='',decision=null;
const hint='💡 你可以输入‘帮助’，来获取更多有效指令哦';
function confused(){let v;do{const r=random(100),pool=quips[r<25?0:r<45?1:r<70?2:r<85?3:4];v=pool[random(pool.length)]}while(v===lastQuote);lastQuote=v;say(3,v+'\n'+hint)}
const jobDefaults=()=>({salary:'700',salarygrowth:'140',jobchance:'50',giglimit:'3',gigreward:'1',absence:'20',firelimit:'3'});
const newWork=()=>({skill:0,id:0,ever:false,lost:0,applied:null,worked:null,day:today(),used:[],since:null,absent:0,attendance:{},due:null,claimed:null,shifts:0,gigs:0});
const monday=d=>d-((d+3)%7+7)%7, dayName=d=>new Date(d*DAY).toISOString().slice(0,10);
function upgradeSave(x){if(!x.work){if(x.cfg.interest==='20')x.cfg.interest='1';x.work=newWork()}x.cfg={...jobDefaults(),...x.cfg};const w=x.work;check(Number.isInteger(w.id)&&w.id>=0&&w.id<=jobs.length&&Number.isInteger(w.skill)&&w.skill>=0&&w.skill<=100&&Number.isSafeInteger(w.day)&&Array.isArray(w.used)&&w.attendance,'职业存档损坏');return x}
function leave(w){w.id=0;w.since=null;w.absent=0;w.attendance={};w.lost++}
function hire(w,id,d){w.id=id;w.ever=true;w.since=d;w.absent=0;w.attendance={};if(w.worked===d)w.attendance[d]=1}
function sheet(w,d){const start=monday(d),first=Math.max(start,w.since);return {start,days:start+7-first,miss:Object.entries(w.attendance).filter(([k,v])=>+k>=first&&+k<=start+6&&!v).length}}
function wages(w,row){let pct=sub('100',mul(row.miss,s.cfg.absence));if(cmp(pct,0)<=0)return '0';const [n,k]=parts(mul(mul(basePay(w),row.days),pct));const den=7n*10n**BigInt(k);return fmt((2n*n+den)/(2n*den),2)}
function basePay(w){return add(s.cfg.salary,mul(w.skill,s.cfg.salarygrowth))}
function advanceWork(d=today()){
 const w=s.work;if(d<=w.day)return;
 if(w.due&&d>w.due.start+12)w.due=null;
 for(let day=w.day;w.id&&day<d;day++){
  if(!w.attendance[day]){w.attendance[day]=0;w.absent++}else w.absent=0;
  if(w.absent>=Number(s.cfg.firelimit)){say(0,`📩 ${dayName(day)} · ${jobs[w.id-1][1]} 来信：连续缺勤 ${w.absent} 天，已解除劳动关系，本周工资取消。\n🛠️ 技能 Lv.${w.skill} 已保留，可输入「找工作」。`);leave(w);break}
  if(day===monday(day)+6){const row=sheet(w,day);if(w.claimed!==row.start&&d<=row.start+12)w.due=row;w.attendance={}}
 }
 w.day=d;w.used=[];if(decision==='辞职')decision=null
}
const cap=()=>Math.min(100,2*Number(rank())),cost=n=>100+25*n*n;
function chanceWork(w){let p=Number(s.cfg.jobchance)/100,f=1.05**w.skill;return !w.ever?1:p*f/(1-p+p*f)}
function oddJob(w){check(w.used.length<Number(s.cfg.giglimit),'今日零工已达上限，明天再来吧');let pool=gigs.map((_,i)=>i).filter(i=>!w.used.slice(w.used.length-w.used.length%gigs.length).includes(i));let i=pool[random(pool.length)], [what,story]=gigs[i];let base=(30+15*Math.sqrt(Number(rank())))*(.8+random(400001)/1e6);check(Number.isFinite(base),'等级超出零工计算范围');let pay=mul(String(Math.round(base)),s.cfg.gigreward);w.used.push(i);w.gigs++;s.cash=add(s.cash,pay);peak();say(0,`🔨 打零工 · ${what}\n📜 ${story}\n💰 +${money(pay)} · 余额 ${money(s.cash)}\n${earn(1+random(3))}\n📋 今日零工 ${w.used.length}/${s.cfg.giglimit}`)}
function office(a,d){let [op,arg]=a,w=s.work,c=s.cfg,j=jobs[w.id-1],week=monday(d);check(d>=w.day,'设备日期早于工作记录，请核对日期');check(a.length===1||op==='升级职业技能'&&a.length===2,'请检查指令格式');
 const info=()=>`🛠️ 技能 Lv.${w.skill} / ${cap()} · 周薪 ${money(basePay(w))}\n📈 求职成功率 ${(100*chanceWork(w)).toFixed(2)}% · ${w.skill>=cap()?'已达当前上限':'下一级 '+money(cost(w.skill))}`;
 if(op==='职业技能')return say(0,info()+'\n📌 升级职业技能 / 升级职业技能 5 / 升级职业技能 全部');
 if(op==='工作'||op==='职业')return say(0,`💼 ${j?j[0]+' · '+j[1]+' · '+(w.worked===d?'今日已出勤':'今日待上班'):'无业 · 输入「找工作」'}\n${info()}\n📋 今日零工 ${w.used.length}/${c.giglimit} · 累计出勤 ${w.shifts} · 累计零工 ${w.gigs}\n📅 ${w.due?'上周有待领工资 · ':''}打工 / 上班 / 考勤 / 领取工资 / 职业技能 / 辞职`);
 if(op==='找工作'){check(!j,'在职期间不能跳槽');check(w.applied!==d,'今天已经找过工作了');w.applied=d;if(random(1e9)>=chanceWork(w)*1e9)return say(0,'📨 今天没有收到录用通知，明天再试吧。');hire(w,1+random(jobs.length),d);let [name,site]=jobs[w.id-1];return say(0,`📄 ${site} 录用了你！职业：${name}\n💰 周薪 ${money(basePay(w))} · 周中入职按天折算\n📌 每天上班，周日出勤后领取工资。连续缺勤 ${c.firelimit} 天失业。`)}
 if(op==='打工'&&(!j||w.worked===d))return oddJob(w);
 if(op==='升级职业技能'){let all=arg==='全部',n=all?cap()-w.skill:Number(quantity(arg));check(w.skill<cap()&&n+w.skill<=cap(),'超过技能上限 Lv.'+cap());let count=0,fee=0;while(count<n){let next=fee+cost(w.skill+count);if(cmp(s.cash,next)<0)break;fee=next;count++}check(count&&(all||count===n),'余额不足，未扣款');s.cash=sub(s.cash,fee);w.skill+=count;return say(0,`🧰 培训完成 · -${money(fee)}\n${info()}`)}
 if(op==='领取工资'){let old=!!w.due;check(old||j&&d===week+6&&w.worked===d&&w.claimed!==week,'暂无可领工资。周日上班后可领，保留至下周六。');let row=w.due||sheet(w,d),pay=wages(w,row);if(old)w.due=null;else w.claimed=week;s.cash=add(s.cash,pay);peak();return say(1,`💼 ${dayName(row.start)} 当周 · 技能 Lv.${w.skill} · 应出勤 ${row.days} 天 · 缺勤 ${row.miss} 天\n💰 实发 ${money(pay)} · 余额 ${money(s.cash)}`)}
 if(op==='考勤'&&!j&&w.due)return say(0,'📅 上周可补领 '+money(wages(w,w.due))+'，请在周六结束前领取。');check(j,'目前无业，请先找工作');
 if(op==='辞职'){decision='辞职';return say(3,`⚠️ 辞去${j[0]}将放弃本周未领工资，保留技能与上周应领款。\n📌 确认辞职 / 取消辞职`)}
 if(op==='上班'||op==='打工'){check(w.worked!==d,'今天已上班，可以输入「打工」接零工');w.worked=d;w.attendance[d]=1;w.absent=0;w.shifts++;return say(0,`💼 ${j[1]} · ${j[0]}已出勤\n📜 ${j[2]}\n${earn(3+random(4))}\n📅 ${d===week+6?'今天是周日，请输入「领取工资」':'周日领薪，今日还可打零工。'}`)}
 let row=sheet(w,d),lines=Array.from('一二三四五六日',(name,i)=>{let day=week+i;return `📆 周${name} · ${day<w.since?'未入职':day>d?'尚未到来':w.attendance[day]?'已出勤':day===d?'待上班':'缺勤'}`});say(0,[`📋 ${j[0]} · ${dayName(week)} 至 ${dayName(week+6)}`,...lines,`📊 累计缺勤 ${row.miss} 天 · 连续 ${w.absent} 天`,`💰 周薪 ${money(basePay(w))} · ${w.claimed===week?'本周已领取':'预计 '+money(wages(w,row))}`,w.due?'📨 上周待领 '+money(wages(w,w.due))+' · 周六到期':''].join('\n'))}
function workGM(k,a,n){let w=s.work,c=s.cfg,d=today();if(k==='workreset'){check(n===1);w.applied=w.worked=null;w.used=[];return '已重置今日求职、出勤和零工限制'}
 if(k==='attendance'){check(a==='clear'&&n===2&&w.id);for(let key of Object.keys(w.attendance))w.attendance[key]=1;w.absent=0;return '本周缺勤已清除'}
 check(n===2);let v=num(a,['skill','job','giglimit','firelimit'].includes(k)?'nat':'positive');if(k==='skill'){check(+v<=100);w.skill=+v}else if(k==='job'){check(+v<=16);if(w.id)leave(w);if(+v)hire(w,+v,d)}else{if(['absence','jobchance'].includes(k))check(cmp(v,100)<=0);if(k==='firelimit')check(+v>=1&&+v<=36500);if(k==='giglimit')check(Number.isSafeInteger(+v));c[k]=v}return k+' = '+v}
function resetPrompt(){decision='重置';say(3,`⚠️ 将用全新身份替换当前角色、存单、背包、工作与未完牌局。建议先导出。\n💎 ${s.life.name} · Lv.${rank()} · ${short(s)}\n💵 活期 ${money(s.cash)} · 定期 ${money(s.life.notes.reduce((a,n)=>add(a,n.amount),'0'))}\n💾 重置前会自动备份。发送「确认重置」或「取消重置」。`)}
function decide(text){let op=decision;decision=null;if(text!=='确认'+op)return say(3,'📌 已取消'+op+'，其他指令请重新发送。');if(op==='辞职'){leave(s.work);return say(0,'📩 辞职已生效。保留职业技能，可在求职次数允许时重新找工作。')}backup('重置前');s=fresh();welcome();say(0,'🌃 全新档案 · '+short(s)+' · 余额 '+money(s.cash))}
