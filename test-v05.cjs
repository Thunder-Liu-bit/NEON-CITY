const fs=require('fs'),assert=require('node:assert/strict');
const source=v=>fs.readFileSync('NEON-CITY-v0.'+v+'.html','utf8').split('<script>')[1].split('</script>')[0].split("$('picker').onchange")[0];
const localStorage={db:new Map(),getItem(k){return this.db.get(k)??null},setItem(k,v){this.db.set(k,v)}};
const nodes={},document={getElementById:id=>nodes[id]??={}};
async function test(){const legacy=await new Function('localStorage','document',source(4)+`\nrender=()=>{};return (async()=>{await boot();s.life.notes.push({id:'1',start:Date.now(),amount:'100',rate:'20'});s.life.serial='1';await persist();return {id:s.identity.id,text:await seal(packet())}})()`)(localStorage,document);
await new Function('a','document','localStorage','legacy',source(5)+`\nrender=()=>{};return (async()=>{
let now=new Date(2026,11,14,12).getTime();Date.now=()=>now;const day=n=>now+=DAY*n;
const run=async(...lines)=>{for(let x of lines){await send(x);a.equal($('warning').textContent,'',x+': '+$('warning').textContent)}};
await boot();a(ready);a.equal(s.identity.id,legacy.id);a.equal(s.cfg.interest,'1');a.equal(s.life.notes[0].rate,'20');a.equal(today(),monday(today()));await preview(legacy.text);await run('确认导入');a.equal(s.identity.id,legacy.id);a.equal(s.work.id,0);a.equal(s.cfg.interest,'1');
await run('打工','打工','打工','打工');a.equal(s.work.used.length,3);a.equal(new Set(s.work.used).size,3);await run('找工作','打工');a(s.work.id);a.equal(s.work.shifts,1);let xp=s.life.xp;await run('上班','打工');a.equal(xp,s.life.xp);
for(let i=1;i<=5;i++){day(1);await run('上班')}day(1);await run('领取工资');a.equal(s.work.claimed,null);await run('上班','升级职业技能');let cash=s.cash;await run('领取工资','领取工资');a.equal(s.cash,add(cash,840));day(1);await run('领取工资');a.equal(s.cash,add(cash,840));
const restart=async()=>{now=new Date(2026,11,14,12).getTime();await run('重置该存档','确认重置');a.equal(s.cash,'100');a(!s.identity.mark);a.equal(s.work.skill,0)};
await restart();day(5);await run('找工作','上班');day(2);await run('领取工资');a.equal(s.cash,'260');a.equal(s.work.absent,1);day(2);await run('工作');a.equal(s.work.id,0);
await restart();await run('找工作','上班');day(1);s.cfg.jobchance='100';await run('上班','辞职','确认辞职','找工作','上班');a.equal(s.work.shifts,2);a(s.work.id);a.equal(s.work.attendance[today()],1);await run('辞职','取消辞职');a(s.work.id);
await restart();await run('升级职业技能 2');a.equal(s.cash,'100');await run('升级职业技能 全部');a.equal(s.work.skill,1);await run('找工作');day(10);await run('工作');a.equal(s.work.id,0);a.equal(s.work.skill,1);a.equal(s.work.lost,1);
await restart();day(6);await run('找工作','上班');day(7);await run('领取工资');a.equal(s.cash,'100');a.equal(s.work.due,null);
await restart();await run('gm','skill 101');a(!action);await run('skill 20','confirm','salary 900','salarygrowth 10','job 4','jobchance 80','giglimit 5','gigreward 2','absence 10','firelimit 5','attendance clear','workreset','exit');a.equal(s.work.skill,20);a.equal(s.work.id,4);a.equal(basePay(s.work),'1100');a(s.identity.mark);const id=s.identity.id;await run('重新开始','确认重置');a.notEqual(s.identity.id,id);a(!s.identity.mark);await run('恢复备份 1','确认导入');a.equal(s.identity.id,id);a(s.identity.mark);
await run('这是什么');a(s.log.at(-1)[1].endsWith(hint));a.equal(quips.flat().length,80);a.equal(gigs.length,42);a.equal(jobs.length,16);console.log('PASS: V0.4 migration, rates, wages, absences, limits, job changes, GM, reset, quotes');})();`)(assert,document,localStorage,legacy)}test().catch(e=>{console.error(e);process.exitCode=1});
