const fs=require('fs'),assert=require('node:assert/strict');let js=fs.readFileSync('NEON-CITY-v0.2.html','utf8').split('<script>')[1].split('</script>')[0];
new Function('a',js.split('let last=')[0]+`\nconst run=(...q)=>q.forEach(command);run('Gm','money 0.1','money add .2');a.equal(s.cash,'0.3');a.equal(s.log.length,0);a.equal(mul('-0.001','10000'),'-10');
for(let x of ['maxbet -2','minbet 1.0','reward NaN','chance 11 100.01','chance 22 1','stats win -1','money 1e4','stand 4','time no','reward 2 3']){let v=JSON.stringify(s);command(x);a.equal(JSON.stringify(s),v);a.ok(consoleLog.at(-1)[1].includes('⚠'))}
run('money 100','stats win 88','currency 💎Ab','position 2');a.equal(money(3),'3💎Ab');run('clear','exit');a.equal(s.stats.win,'88');a.equal(s.cash,'100');a.equal(consoleLog.length,0);
function game(p,d){s=fresh();s.cash='80';s.game={p,d,up:d[0],deck:shuffle().filter(x=>![...p,...d].includes(x)),bet:'20',next:{}};gm=false}
game([4,5],[0,12]);run('gm','chance 21 100','next dealer ♥5','next player ♣10','exit','要牌');a.equal(s.cash,'120');a.ok(s.log.at(-1)[1].includes('庄家起手 BLACKJACK'));
game([9,8],[1,2]);run('gm','chance all 100','stand 3','exit','停牌');a.equal(s.cash,'120');
game([9,8],[1,2]);run('gm','stand 2','reward -10','exit','停牌');a.equal(s.cash,'50');a.equal(s.stats.subsidy,'170');
for(let d of [[9,8],[13,12]]){game([0,12],d);run('gm','blackjack on','bjreward .125','exit');settle(s.game);a.equal(s.cash,d[0]===9?'122.5':'100')}
game([2,3],[0,12]);run('gm','bet 30','doublelimit off','exit','加倍');a.equal(s.cash,'40');run('gm','cancel');a.equal(s.cash,'100');run('money 5','clear all confirm');a.equal(s.cash,'5');run('clear all','clear all confirm');a.equal(s.cash,'100');run('exit');
let old={cash:80,win:1,draw:0,loss:0,high:100,bj:0,aid:0,city:false,log:[],game:{p:[4,5],d:[0,12],deck:[9],up:0,bet:20}};s=migrate(old);run('要牌');a.equal(s.cash,'100');a.equal(s.stats.draw,'1');
s=fresh();for(let i=0;i<1000;i++){run('21点 1');while(s.game){let g=s.game;a.equal(new Set([...g.p,...g.d,...g.deck]).size,52);run(score(g.p)<16?'要牌':'停牌')}a.equal(total(),String(i+1));a.equal(s.cash,add(100,add(s.stats.profit,s.stats.subsidy)))}console.log('PASS: GM, decimal, migration, settlement, 1000 rounds');`)(assert);
