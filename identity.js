// Identity v1: keep this file codec stable across compatible releases.
const VERSION='V0.4', MAGIC='NEONCITY-SAVE:1:', utf=new TextEncoder(),clone=x=>JSON.parse(JSON.stringify(x));
function identity(){return {id:Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase(),created:Date.now(),version:'V0.4',first:null,imports:0,mark:null}}
const short=x=>'NC-'+x.identity.id.slice(0,12),statusOf=x=>x.identity.mark?'🚩 GM 存档':'🛡️ 普通存档',stamp=n=>new Date(n).toLocaleString();
function achievementRewardAllowed(x=s){return !x.identity.mark}
let vault={backups:[],marks:{}},waiting=null,action=null,revision=null,ready=false,busy=false,codec;
async function cipher(){return codec??=(async()=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',utf.encode('NEON CITY / portable beta / format 1 / Thunder-Liu-bit')),'AES-GCM',false,['encrypt','decrypt']))()}
async function seal(obj,kind='file'){
 const iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf.encode(MAGIC+kind)},await cipher(),utf.encode(JSON.stringify(obj)));
 let bytes=new Uint8Array(data),text=String.fromCharCode(...iv);for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));return MAGIC+btoa(text)}
async function unseal(text,kind='file'){
 check(text.startsWith(MAGIC),'格式不支持：仅接受 V0.4 起的兼容存档');try{let b64=text.slice(MAGIC.length),raw=atob(b64);check(btoa(raw)===b64);let bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:utf.encode(MAGIC+kind)},await cipher(),bytes.slice(12))))}catch{throw Error('存档解密或完整性校验失败')}}
function validate(x){const ok=v=>check(v,'存档数据不完整或不合法'),nat=v=>ok(typeof v==='string'&&/^\d+$/.test(v)),dec=v=>ok(typeof v==='string'&&/^-?\d+(?:\.\d+)?$/.test(v)),date=v=>ok(Number.isSafeInteger(v)&&v>=0&&v<=8640000000000000);
 ok(x&&x.identity&&x.life&&x.stats&&x.cfg&&typeof x.city==='boolean');let m=x.identity,u=x.life,c=x.cfg;ok(/^[A-F0-9]{64}$/.test(m.id)&&typeof m.version==='string'&&Number.isSafeInteger(m.imports)&&m.imports>=0&&(m.first===null||typeof m.first==='string'));date(m.created);
 ok(m.mark===null||m.mark&&Number.isSafeInteger(m.mark.count)&&m.mark.count>0&&typeof m.mark.op==='string'&&typeof m.mark.version==='string');if(m.mark)date(m.mark.at);
 dec(x.cash);for(let k in baseStats())(['profit','subsidy','high'].includes(k)?dec:nat)(x.stats[k]);for(let k in defaults())ok(Object.hasOwn(c,k));for(let k of [...switches,'aidEnabled'])ok(['on','off'].includes(c[k]));for(let k in choice)ok(choice[k].includes(c[k]));for(let k of ['minbet','maxbet'])nat(c[k]);for(let k of ['reward','bjreward','threshold','subsidy','interest'])dec(c[k]);ok(typeof c.currency==='string'&&Array.isArray(c.chance)&&c.chance.length===11);for(let v of c.chance){dec(v);ok(cmp(v,0)>=0&&cmp(v,100)<=0)}
 for(let k of ['xp','tickets','leaves','serial'])nat(u[k]);ok(typeof u.name==='string'&&typeof u.title==='string'&&Array.isArray(u.titles)&&u.titles.every(y=>typeof y==='string')&&Array.isArray(u.notes)&&u.days&&u.boost);for(let n of u.notes){nat(n.id);dec(n.amount);dec(n.rate);date(n.start);ok(cmp(n.amount,0)>0&&cmp(n.rate,0)>=0)}ok(new Set(u.notes.map(n=>n.id)).size===u.notes.length);
 for(let a of Object.values(u.days))ok(Number.isSafeInteger(a.run)&&a.run>0&&(a.repair===true||Number.isInteger(a.luck)&&a.luck>=0&&a.luck<=100));for(let n of Object.values(u.boost))ok(Number.isInteger(n)&&n>=0&&n<=20);
 ok(Array.isArray(x.log)&&x.log.length<=100&&x.log.every(a=>Array.isArray(a)&&Number.isInteger(a[0])&&roles[a[0]]&&typeof a[1]==='string'&&typeof a[2]==='string'));
 if(x.game!==null){const g=x.game;dec(g.bet);ok(cmp(g.bet,0)>0&&[g.p,g.d,g.deck].every(Array.isArray)&&g.p.length>=2&&g.d.length>=2&&g.d.includes(g.up)&&score(g.p)<21);const cards=[...g.p,...g.d,...g.deck],r=Object.values(g.next);ok(cards.length===52&&new Set(cards).size===52&&cards.every(i=>Number.isInteger(i)&&i>=0&&i<52)&&r.every(i=>g.deck.includes(i))&&new Set(r).size===r.length)}return x}
function inherit(x){let m=x.identity,old=vault.marks[m.id];if(old&&(!m.mark||old.count>=m.mark.count))m.mark=clone(old);return x}
function backup(reason,x=s){vault.backups.unshift({at:Date.now(),reason,data:clone(x)});vault.backups.length=Math.min(3,vault.backups.length)}
function describe(x){let m=x.identity,l=rank(x.life.xp);return `💎 ${x.life.name} · ${x.life.title||'暂无称号'} · Lv.${l}\n💵 活期 ${money(x.cash)} · 定期 ${money(x.life.notes.reduce((a,n)=>add(a,n.amount),'0'))}\n🎲 ${add(add(x.stats.win,x.stats.draw),x.stats.loss)} 局 · ${x.game?'有未完牌局':'空闲'}\n🆔 ${short(x)} · ${statusOf(x)}\n📝 首次名称：${m.first??'尚未设置'} · 导入 ${m.imports} 次\n📅 建档 ${stamp(m.created)} · ${m.version} · 当前 ${VERSION}`+(m.mark?`\n🚩 首次 ${stamp(m.mark.at)} · ${m.mark.version} · ${m.mark.op} · 共 ${m.mark.count} 次`:'')}
function packet(){return {format:1,version:VERSION,exported:Date.now(),data:clone(s)}}
async function preview(text){const p=await unseal(text.trim());check(p.format===1&&Number.isSafeInteger(p.exported)&&typeof p.version==='string','不兼容的文件');stage(validate(p.data),'导入',p.exported,p.version)}
function stage(data,kind,at,version=VERSION){let x=inherit(clone(data));waiting={x,kind};say(3,`📂 ${kind}预览 · ${version} · ${stamp(at)}\n${describe(x)}\n⚠️ 将替换当前进度，并先保留本地备份。请发「确认导入」或「取消导入」。`)}
function applyStage(){check(waiting,'暂无待导入存档');const {x,kind}=waiting;backup(kind+'前');s=inherit(x);if(kind==='导入')s.identity.imports++;waiting=null;prune();say(3,`📂 ${kind}成功 · ${short(s)} · ${statusOf(s)}`);if(s.game)showHand(s.game)}
async function download(){const p=packet(),file=await seal(p);const a=document.createElement('a'),tag=Array.from(s.life.name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_')).slice(0,32).join('');a.download=`NEONCITY_${s.identity.mark?'GM_':''}${tag}_Lv${rank()}_${new Date().toISOString().slice(0,10).replaceAll('-','')}_${short(s)}.neoncity`;a.href=URL.createObjectURL(new Blob([file],{type:'text/plain;charset=utf-8'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);say(3,'💾 已发起下载 · '+short(s)+' · '+statusOf(s)+'\n📌 文件含近期聊天和角色资料，请妥善保管。')}
function protectedOp(raw,before){let [op,arg]=raw.toLowerCase().split(/\s+/);if(['exit','get','currency','position','quick','theme','sidebar','time'].includes(op))return false;
 if(op==='clear'){if(arg==='all'||['currency','position','quick','theme','sidebar','time'].includes(arg))return false;if(!arg)return Object.keys(defaults()).some(k=>!['currency','position','quick','theme','sidebar','time'].includes(k)&&JSON.stringify(s.cfg[k])!==JSON.stringify(before.cfg[k]))}return true}
function consoleCommand(raw){logTo(consoleLog,4,raw);let token=raw.toLowerCase();const accepted=!!action&&token==='confirm';if(action){let saved=action;action=null;if(token!=='confirm')return reply('🔹 已取消，未执行任何操作。');raw=saved;token=raw.toLowerCase()}
 else if(token==='confirm')return reply('⚠️ 没有待确认操作');
 const prev=s;s=clone(prev);try{let result=admin(raw);if(!gm)return;
 if(s.identity.id!==prev.identity.id){backup('重置前',prev);return reply('📂 已创建全新身份，旧档已备份。')}
 if(protectedOp(raw,prev)){
 if(!prev.identity.mark&&token==='clear all')return reply(result);
 if(!prev.identity.mark&&!accepted){s=prev;action=raw;return reply('⚠️ 首次执行此操作会永久标记本存档为 GM，未来只能完成成就，不能领取成就奖励。同身份旧备份也会继承。\n🔴 输入 confirm 执行；cancel 或其他输入取消。')}
 if(!prev.identity.mark)backup('首次 GM 前',prev);const m=s.identity;m.mark??={at:Date.now(),version:VERSION,op:token.split(/\s+/)[0],count:0};m.mark.count++}
 reply('🛠️ '+result)}catch(e){s=prev;reply('⚠️ '+e.message)}}
async function execute(text){if(gm)return consoleCommand(text);
 if(waiting){if(text==='确认导入')return applyStage();if(text==='取消导入'){waiting=null;return say(3,'📂 已取消，当前进度不变。')}return say(3,'📌 请先确认导入或取消导入。')}
 if(/^gm$/i.test(text)){gm=true;pending=false;action=null;consoleLog=[];return reply('🔓 GM CONSOLE · '+statusOf(s))}
 say(4,text);switch(text){
 case '存档':return say(3,'💾 存档信息 / 存档码 / 复制存档码 / 导出存档 / 导入存档 / 存档备份 / 恢复备份 1\n📌 V0.4 公测起使用新格式，旧版不兼容。');
 case '存档信息':return say(3,describe(s)+'\n🔑 '+s.identity.id);
 case '存档码':return say(3,'🆔 '+short(s)+'\n🔑 '+s.identity.id);
 case '复制存档码':try{await navigator.clipboard.writeText(s.identity.id);return say(3,'📋 完整身份码已复制')}catch{return say(3,'📋 请手动复制：'+s.identity.id)}
 case '导出存档':return download();
 case '存档备份':return say(3,vault.backups.map((b,i)=>`📦 ${i+1} · ${b.reason} · ${stamp(b.at)} · ${b.data.life.name} · ${short(b.data)} · ${statusOf(inherit(clone(b.data)))}`).join('\n')||'📦 暂无备份');
 case '确认导入':case '取消导入':return say(3,'📂 暂无待确认的存档。')}
 if(/^恢复备份\s+[123]$/.test(text)){const b=vault.backups[+text.at(-1)-1];check(b,'备份不存在');return stage(validate(b.data),'恢复',b.at)}
 city(text);if(['战绩','个人信息','签到'].includes(text)&&s.identity.mark)say(3,'🚩 GM 存档 · 仅记录成就完成状态')}
async function persist(){let m=s.identity;if(m.mark)vault.marks[m.id]=clone(m.mark);let next=await seal({format:1,current:s,...vault},'local');const write=()=>{check(localStorage.getItem(key)===revision,'其他窗口已更新，请刷新页面');localStorage.setItem(key,next);revision=next};if(navigator.locks)await navigator.locks.request(key,write);else write()}
async function boot(){try{check(globalThis.crypto?.subtle,'当前环境不支持加密，请使用现代浏览器或 HTTPS');revision=localStorage.getItem(key);if(revision){const v=await unseal(revision,'local');check(v.format===1&&Array.isArray(v.backups)&&v.marks,'本地存档格式错误');vault={backups:v.backups,marks:v.marks};s=inherit(validate(v.current));prune();if(s.game){say(3,'📂 已恢复未完成的牌局');showHand(s.game)}}else{welcome();say(3,'🆔 '+short(s)+' · V0.4 全新档案。输入「存档」了解迁移功能。');await persist()}ready=true;$('save').textContent='本机加密存档'}catch(e){$('warning').textContent='⚠️ '+e.message+' · 已停止写入，未覆盖本地数据。'}render()}
async function send(raw,file){let text=raw.trim();if(!ready||busy||!text)return;
 if(!gm&&!waiting&&text==='导入存档'&&!file){$('picker').value='';$('picker').click();return}
 busy=true;$('cmd').value='';$('warning').textContent='';const old=clone({s,vault,gm,consoleLog,pending,waiting,action});try{
 if(file){check(!gm&&!waiting&&/\.neoncity$/i.test(file.name),'请选择 .neoncity 文件');await preview(await file.text())}else await execute(text);await persist();$('save').textContent='本机加密存档'
 }catch(e){({s,vault,gm,consoleLog,pending,waiting,action}=old);$('warning').textContent='⚠️ '+e.message+' · 本次操作未保存'}finally{busy=false;render()}}
$('picker').onchange=e=>{let f=e.target.files[0];if(f)send('导入存档',f)};document.addEventListener('click',e=>{if(!gm&&e.target.dataset.c)send(e.target.dataset.c)});document.querySelector('form').onsubmit=e=>{e.preventDefault();send($('cmd').value)};
window.addEventListener('storage',e=>{if((e.key===key||e.key===null)&&e.newValue!==revision){ready=false;$('warning').textContent='⚠️ 其他窗口已更新存档，请刷新后继续。'}});boot();let daySeen=today();setInterval(()=>{if(ready&&!busy&&today()!==daySeen){daySeen=today();prune();profile()}},15000);
