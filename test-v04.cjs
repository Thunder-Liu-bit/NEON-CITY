const fs=require('node:fs'),a=require('node:assert/strict');const html=fs.readFileSync('NEON-CITY-v0.4.html','utf8'),js=html.split('<script>')[1].split('</script>')[0];new Function(js);
const storage=new Map([['neoncity.v3','invalid legacy']]);const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
const nodes={},document={getElementById:id=>nodes[id]??={}};
new Function('a','localStorage','document',js.split("$('picker').onchange")[0]+`\nrender=()=>{};return (async()=>{
await boot();a(ready);a.equal(s.cash,'100');let id=s.identity.id;a.match(id,/^[A-F0-9]{64}$/);const run=async(...cmds)=>{for(let x of cmds)await send(x)};
await run('改名 第一个人','改名 漫游','签到','GM','theme day','currency 金币','get money','money invalid');a.equal(s.identity.first,'第一个人');a.equal(action,null);a(achievementRewardAllowed());await run('exit');
const before=await seal(packet());a.notEqual(before,await seal(packet()));a(!revision.includes('第一个人'));a.deepEqual((await unseal(before)).data,s);await a.rejects(preview(before.slice(0,-8)+'AAAAAA=='));await a.rejects(preview('old'));await a.rejects(preview(revision));a.equal(waiting,null);
await run('gm','money 999');a(action);a.notEqual(s.cash,'999');await run('cancel');a(!s.identity.mark);await run('money 999','confirm');a.equal(s.cash,'999');a.equal(vault.backups.length,1);a(!achievementRewardAllowed());await run('clear','exit');a(s.identity.mark);
await preview(before);await run('确认导入');a(s.identity.mark);a.equal(s.identity.imports,1);await run('恢复备份 1','取消导入');a(!waiting);await run('gm','clear all','clear all confirm','exit');a.notEqual(s.identity.id,id);a(!s.identity.mark);a.equal(vault.backups.length,3);
await run('恢复备份 1','确认导入');a.equal(s.identity.id,id);a(s.identity.mark);a.equal(vault.backups.length,3);await boot();a(s.identity.mark);
await run('gm','clear all','clear all confirm','exit');do{await run('21点 1')}while(!s.game);let game=clone(s.game);await run('gm','peek');a(action);a(!s.identity.mark);await run('confirm','exit');a(s.identity.mark);a.deepEqual(s.game,game);await boot();a.deepEqual(s.game,game);await run('停牌');a(!s.game);
let snap=JSON.stringify(s);let write=localStorage.setItem;localStorage.setItem=()=>{throw Error('quota')};await run('改名 失败');a.equal(JSON.stringify(s),snap);localStorage.setItem=write;
for(let i=0;i<100;i++){await run('21点 1');while(s.game)await run('停牌');validate(s)}console.log('PASS: authenticated file, isolated old data, GM, UID, backups, quota rollback, 100 rounds');})();`)(a,localStorage,document).catch(e=>{console.error(e);process.exitCode=1});
