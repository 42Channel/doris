/**
 * Mailer by VDI42, shared brand layer for the bundled workspace.
 *
 * During the build, call renderMailerPage(originalMarkup) on each matching
 * document. Works with a standalone walkthrough and server-rendered shells.
 * The caller retains ownership of storage, sessions, events and permissions.
 * No resource loads or data access at build time or runtime.
 */
export const mark = "<svg width=\"39\" height=\"30\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"72 84 795 602\" role=\"img\" aria-label=\"VDI42\"><path fill=\"#131516\" d=\"M141 644C-72 499 443 84 721 148C456 42 -101 489 141 644ZM822 200C991 411 358 750 156 646C415 695 949 339 822 200Z\"/><path fill=\"#0066CC\" d=\"M296 616C-31 633 485 234 690 190C363 211 -69 700 296 616ZM305 615C577 560 741 348 775 237C805 406 558 600 305 615Z\"/><circle fill=\"#0066CC\" cx=\"773\" cy=\"157\" r=\"60\"/></svg>";
const ico = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2272%2084%20795%20602%22%20role%3D%22img%22%20aria-label%3D%22VDI42%22%3E%0A%3Cpath%20fill%3D%22%23131516%22%20d%3D%22M141%20644C-72%20499%20443%2084%20721%20148C456%2042%20-101%20489%20141%20644ZM822%20200C991%20411%20358%20750%20156%20646C415%20695%20949%20339%20822%20200Z%22%2F%3E%0A%3Cpath%20fill%3D%22%230066CC%22%20d%3D%22M296%20616C-31%20633%20485%20234%20690%20190C363%20211%20-69%20700%20296%20616ZM305%20615C577%20560%20741%20348%20775%20237C805%20406%20558%20600%20305%20615Z%22%2F%3E%0A%3Ccircle%20fill%3D%22%230066CC%22%20cx%3D%22773%22%20cy%3D%22157%22%20r%3D%2260%22%2F%3E%0A%3C%2Fsvg%3E";
const colors = {
  "272357": "1e446c",
  "312779": "163e70",
  "312974": "153e68",
  "667087": "606978",
  "18203a": "1d1d1f",
  "f6f7fb": "f5f5f7",
  "e6e9f1": "dfe5ed",
  "5948db": "0066cc",
  "b0a5ff": "68b5fe",
  "dce0eb": "dce4ee",
  "c4baff": "b4d7ff",
  "8275ee": "3481ce",
  "161a30": "1d1d1f",
  "e7e5fe": "e7f2ff",
  "503cc8": "0059b2",
  "efedff": "eaf3ff",
  "edebff": "e4effd",
  "5141ca": "0060be",
  "b1abc9": "92b6dd",
  "fbfbfe": "f7fbff",
  "5845cc": "0066cc",
  "4737ca": "0056ae",
  "4939ba": "005bb9",
  "f2f1ff": "eff5fd",
  "ece9fc": "dbe8f7",
  "f0edff": "eaf3ff",
  "5143c9": "0059af",
  "f0efff": "f6faff",
  "ecedff": "eaf4ff",
  "e6eaff": "e3efff",
  "e1dffc": "d4e6fa",
  "5a5d86": "465e79",
  "4035ad": "005cb8",
  "6657ed": "0066cc",
  "f9f9ff": "f5faff",
  "e3e1ff": "dcedff",
  "c1bdff": "b3d6ff",
  "dedfeb": "d6e0ee",
  "3931a7": "134b8d",
  "784ecf": "265d97",
  "6254e8": "0066cc",
  "197ecb": "338cd5",
  "088674": "098477",
  "c47820": "275a94",
  "ac9aff": "b2d7ff",
  "6754e9": "0066cc",
  "9782f8": "579ce1",
  "b7aaf9": "8dc5fe",
  "4935ca": "0e539b",
  "9b8dfe": "89c8ff",
  "7965f1": "3384da",
  "8975f1": "5aa6ef",
  "6354ee": "0066cc",
  "8875ff": "4598d9",
  "6253e5": "0066cc",
  "8d83d0": "72a4d5"
};
export const css = `
/* Mailer by VDI42 · customer and operations */
:root{--ink:#1d1d1f;--blue:#0066cc;--navy:#275a94;--ice:#eff5fd;--cloud:#f5f5f7;--ac:var(--blue);--fg:var(--ink);--sub:#606978;--rule:#dfe5ed;--bg:var(--cloud);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",Inter,system-ui,sans-serif}
body{min-height:100vh;background:radial-gradient(ellipse 75% 570px at 51% 366px,#dfe9ff88,transparent 75%),linear-gradient(#f5f5f7,#fff 1050px)}
aside{border-color:#e6eaf0}.brand{gap:7px}.brand svg{width:37px;height:30px}.brand b{color:var(--ink);font-weight:760;font-size:1.25rem;letter-spacing:-.55px}.brand span{font-size:12px;color:#626268;margin-top:4px}
header{border-color:#e7ebf0;background:#ffffffed}.crumb .m-symbol{margin-right:1px;display:none}.crumb .m-symbol svg{display:block;width:31px;height:24px}
main{max-width:1400px}.head h1{letter-spacing:-.035em;font-weight:680}.head p{color:var(--sub)}.head h1 .vi-title{color:var(--blue)}
nav .sel,nav .sel:hover{color:var(--blue);background:#e9f3ff}nav button,.tenant,.entry{border-radius:12px}nav small{color:#697584}nav .sel em{color:#005cb8}.tail .ghost{text-align:left}
.card{border:1px solid #dde5ee;border-radius:18px;box-shadow:0 4px 18px rgba(19,58,105,.035)}.btn,.tag,.interval,.interval button,em{border-radius:999px}.btn{font-size:.875rem;font-weight:550}.btn.primary{background:var(--blue);border-color:var(--blue);color:#fff;box-shadow:none}.btn.primary:hover{background:#0058b2;border-color:#0058b2}.soft,.purple{background:#e7f2ff;color:#0059b4}.soft{border-color:#d5e8fc}.tag{font-weight:590}
.banner{background:linear-gradient(108deg,#f7fbff,#e3efff);border-radius:17px;border-color:#cfe3fa}.banner h2{color:#163e70}.banner p{color:#405c79}.banner .btn{font-weight:600}
.metric{transition:box-shadow .18s,border-color .18s}.metric:hover{box-shadow:0 4px 15px #0070cf0e;border-color:#8cbcea}.metric:hover strong{color:#005dbb}.metric strong{letter-spacing:-.035em}.metric>span{color:#425066}.metric small{color:#586678}h2{letter-spacing:-.025em}
.vd-flow{display:grid;grid-template-columns:minmax(76px,.83fr) minmax(150px,1.17fr);align-items:stretch;gap:clamp(8px,1.2vw,19px);padding:2px 20px 15px}.vd-flow>svg{width:100%;max-width:240px;height:188px;justify-self:center}.vd-flow>div{display:grid;grid-template-rows:repeat(4,1fr);min-width:0}.vd-fact{display:flex;align-items:center;gap:7px;text-align:left;width:100%;padding:0 5px;color:#41536f;font-size:.875rem;line-height:1.35;border-radius:10px}.vd-fact:not(:disabled):hover{color:#005ab1;background:#eff6fe}.vd-fact strong{font-weight:660;font-size:1.09rem;color:#162d48;margin-left:auto;font-variant-numeric:tabular-nums}.vd-fact i{width:8px;height:8px;background:var(--tone);border-radius:50%;flex:none}.vd-fact small{font-size:.75rem}.vd-foot{display:flex;align-items:center;justify-content:space-between;margin:0 22px 18px;padding:12px 0 0;gap:6px;flex-wrap:wrap;border-top:1px solid #e6ecf3;font-size:.85rem;color:#52657c}
.vd-progress{padding:0 22px 16px}.vd-progress>div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8%;align-items:center}.vd-progress .barrow{margin:0}.vd-progress .entry{margin-top:12px}.vd-progress .barrow .split{flex-wrap:wrap;gap:3px}.vd-progress .barrow b{white-space:nowrap}.vd-progress .progress{height:6px}.vd-progress .barrow span{font-size:.875rem}
.vd-tab[aria-pressed=true]{background:#eff5fd;color:var(--blue)}.vd-tab{padding:6px 10px;font-size:.875rem;border-radius:999px;font-weight:570;color:var(--sub)}.vd-tab:hover{background:#f2f7fc}.vd-title{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.vd-demo{color:#005ab4;background:#ecf5ff;font-size:.8rem;font-weight:600;border:1px solid #d4e8ff;padding:4px 10px;border-radius:99px;white-space:nowrap}.vd-snapshot{background:#f5f9ff;border:1px solid #d2e4fd;color:#244872;padding:13px 18px;border-radius:12px;font-size:.9rem}.vd-snapshot strong{color:#0059b9}.vd-stamp{display:none}
@media(min-width:1231px){.grid.vd-dashboard{grid-template-columns:minmax(0,1.42fr) minmax(360px,1fr)}}
@media(min-width:825px) and (max-width:1230px){.grid.vd-dashboard{grid-template-columns:minmax(0,1.3fr) minmax(320px,1fr)}.vd-flow{padding-inline:14px}.vd-progress>div{gap:4%}}
@media(max-width:1060px) and (min-width:700px){.crumb .m-symbol{display:block}}
@media(max-width:824px){.vd-progress>div{gap:4%}.vd-flow{padding:3px 16px 14px;grid-template-columns:minmax(80px,1fr) minmax(150px,1.25fr)}.vd-foot{margin-inline:16px}.vd-progress{padding-inline:16px}.vd-flow>svg{height:176px}}
@media(max-width:620px){.vd-progress>div{grid-template-columns:minmax(0,1fr);gap:13px}.vd-fact{font-size:.84rem}.vd-fact strong{font-size:1rem}.vd-flow{column-gap:10px;padding:0 13px 12px}.vd-tab{font-size:.82rem;padding:6px 9px}.vd-dashboard .sec{gap:7px}.head .btn{font-size:.84rem}.vd-demo{font-size:.74rem;padding:4px 7px}header .actions .soft{padding:6px 8px}.metrics .metric small{font-size:.77rem}.head h1{gap:8px}.brand span{display:block}}
@media(max-width:420px){header .actions{gap:4px}header .btn{font-size:.78rem;padding-inline:6px}header .crumb>span{max-width:21vw}.vd-demo{font-size:.72rem;padding-inline:6px}.vd-fact small{display:none}.vd-fact{gap:5px}.vd-flow{grid-template-columns:minmax(72px,1fr) minmax(128px,1.22fr)}header .crumb{gap:2px}.vd-title{gap:4px}.vd-progress .barrow .split{font-size:.84rem}}
@media(max-width:365px){header .crumb>span{display:none}header .actions{margin-left:auto}}
@media print{.vd-stamp{display:block!important;color:#164983;font-weight:650;font-size:15px;margin-bottom:15px}.vd-tab{display:none}body{background:#fff}.vd-flow{display:grid}.card{box-shadow:none}}

.vd-track{height:96px;display:flex;align-items:stretch;gap:3px;margin:11px 0 14px;overflow-x:auto;border-bottom:1px solid #d2deed;padding-top:6px}.vd-track button{flex:auto;min-width:12px;max-width:28px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}.vd-track span{display:block;border-radius:4px 4px 0 0;background:#b3d7f9;width:80%}.vd-track button:hover span,.vd-track .chosen span{background:#0066cc}.vd-track button:focus-visible{outline-offset:-2px}
header .crumb .m-symbol svg{display:block}.vd-title .vd-tab svg{vertical-align:-2px}#root .splash{box-shadow:0 12px 52px #275a9416;border:1px solid #dae7f5;border-radius:24px}#root .splash .btn{min-height:44px}.splash .brand svg{width:43px;height:34px}.splash h1{color:#153d68}.banner h2{font-size:1.12rem}

.m-logo-mobile{display:none;flex:none}@media(max-width:699px){header .crumb .m-symbol{display:block}header .crumb .m-symbol svg{width:26px;height:21px}header .crumb>span{max-width:24vw}}@media(max-width:515px){header .crumb>span{display:none}header .crumb .m-symbol svg{width:31px;height:25px}header .crumb{gap:7px}}@media(max-width:340px){header .crumb{gap:2px}header .crumb .m-symbol svg{width:23px;height:18px}}
`;
const ui = "\nfunction vdFunnel(p,s){\n const colors=['#134b8d','#0066cc','#3191d4','#218fa5'],shade=['#5b91d1','#51a1ed','#75c7ff','#6bcdda'],ws=[98,79,58,39,28];\n const stages=[[t('已发送','Sent'),s.sent,'nav:batches',t('封','')],[t('确认送达','Delivered'),s.del,'receipt',t('封','')],[t('真人回复','Human replies'),s.replies,'receipt',t('条','')],[t('有效商机','Opportunities'),s.opp,'nav:leads',t('个','')]];\n const plot=`<svg viewBox=\"0 0 200 200\" preserveAspectRatio=\"none\" role=\"img\" aria-label=\"${t('触达阶段示意图，宽度不代表数量','Outreach stages, not drawn to scale')}\">${colors.map((c,i)=>{const x=ws[i],y=ws[i+1]+2;return `<defs><linearGradient id=\"vdF${i}\"><stop stop-color=\"${c}\"/><stop offset=\".42\" stop-color=\"${shade[i]}\"/><stop offset=\"1\" stop-color=\"${c}\"/></linearGradient></defs><g transform=\"translate(100 ${i*50+5})\"><path d=\"M${-x} 2H${x}L${y} 39Q0 51 ${-y} 39Z\" fill=\"url(#vdF${i})\"/><ellipse rx=\"${x}\" cy=\"2\" ry=\"5.4\" fill=\"${shade[i]}\"/></g>`}).join('')}</svg>`;\n return section(t('转化漏斗','Outreach funnel'),`<div class=\"vd-flow\">${plot}<div>${stages.map(([name,val,act,unit],i)=>`<button class=\"vd-fact\" data-do=\"${act}\"><i style=\"--tone:${colors[i]}\"></i>${name}<strong>${Number.isFinite(val)?num(val):'—'}</strong>${unit?'<small>'+unit+'</small>':''}</button>`).join('')}</div></div>\n <div class=\"vd-foot\">${link(t('已约会议','Booked meetings')+' · '+num(s.meet),'vdMeet')}${link(t('待接手','Unassigned')+' · '+num(s.pending),'pending')}</div>`,link(t('查看口径','How we count'),'receipt'))\n}\nfunction vdProgress(p,s,plan,q){\n return section(t('项目进度','Project progress'),`<div class=\"vd-progress\"><div>${bar(t('合格企业','Companies'),s.companies,plan.goal)}${bar(t('邮件额度','Emails used'),s.sent,plan.limit,'#3294d1')}${bar(t('商机交接','Leads assigned'),s.worked,s.opp,'#0c998d')}</div>${q?`<button class=\"entry\" data-do=\"batch:${q.id}\"><span>${t('第 '+q.id+' 批文案待确认','Review batch '+q.id)}</span>${badge(t('查看文案','Review draft'),'blue')}</button>`:''}</div>`,link(t('全部批次','All batches'),'nav:batches'))\n}\nfunction vdDeck(p){\n const ls=p.leads.slice().sort((a,b)=>(a.stage!==0)-(b.stage!==0)).slice(0,5);\n return section(t('商机跟进','Opportunities'),leadRows(ls,true),`<div class=\"vd-title\">${link(t('查看全部','View all'),'nav:leads')}<button class=\"vd-tab\" data-do=\"vdBoard\">${I('columns',15)} ${t('看板','Board')}</button></div>`,'thin')\n}\nfunction vdReplay(p,id){\n const done=p.batches.filter(b=>b.state==='done');if(!done.length)return;\n const i=Math.min(done.length-1,Math.max(0,Number.isInteger(id)?id:done.length-1)),b=done[i];\n const leads=p.leads.filter(l=>l.batch===b.id);\n const items=[[t('目标企业','Companies'),b.size],[t('已发送','Sent'),b.sent],[t('确认送达','Delivered'),b.del],[t('真人回复','Human replies'),b.replies],[t('有效商机','Opportunities'),leads.length]];\n const heading=`<div class=\"split\"><b>${esc(b.day)}　·　B${pad(b.id)}</b><small>${i+1} / ${done.length}</small></div>`;\n const track=`<div class=\"vd-track\">${done.map((r,j)=>`<button class=\"${j===i?'chosen':''}\" title=\"B${pad(r.id)} · ${esc(r.day)}\" aria-label=\"B${pad(r.id)}\" aria-pressed=\"${j===i}\" data-do=\"vdReplay:${j}\"><span style=\"height:${Math.max(5,Math.round(r.del*100/Math.max(...done.map(v=>v.del),1)))}%\"></span></button>`).join('')}</div>`;\n const detail=`<div class=\"vd-title\">${btn(t('上一批','Previous'),'vdReplay:'+(i-1),'','compact',i===0?'disabled':'')}${btn(t('下一批','Next'),'vdReplay:'+(i+1),'','compact',i===done.length-1?'disabled':'')}${link(t('完整回执','View batch'),'batch:'+b.id)}</div>`;\n panel(t('执行回放','Campaign replay'),heading+track+detail+details(items.map(([a,v])=>[a,num(v)]))+`<div class=\"msg\"><h3>${esc(b.subject)}</h3><p class=\"copy\">${esc(b.copy)}</p></div><h3>${t('本批商机','Opportunities in this batch')}</h3>`+(leads.length?leads.map(l=>`<button class=\"entry\" data-do=\"lead:${l.id}\">${companyCell(l,esc(l.name))}${actStage(l.stage)}</button>`).join(''):empty(t('本批暂无商机','No opportunities in this batch'))))\n}\n";

function withMailerIdentity(input,assets){
 if(input.includes('name="mailer-identity" content="blue-2"'))return input;
 if(!input.includes('const brand=')||!input.includes('function shell(')||!input.includes('</style>'))throw Error("Unrecognized interface build");
 let html=input;
 function repl(q,v){
  let done=false;
  html=html.replace(q,()=>{done=true;return v});
  if(!done)throw Error("Incompatible template: "+String(q).slice(0,50));
 }
 const {colors,mark,ico,css,ui}=assets;
 html=html.replace(/#([\da-fA-F]{6})(?=[0-9a-fA-F]{2}\b|\b)/g,(s,k)=>colors[k.toLowerCase()]?'#'+colors[k.toLowerCase()]:s);
 repl(/<link rel="icon" href="[^"]+">/,'<link rel="icon" href="'+ico+'"><meta name="mailer-identity" content="blue-2">');
 repl('</style>',css+'\n</style>');
 repl(/const brand=`<div class="brand">[\s\S]*?<\/svg>\s*<b>Mailer<\/b><span>by VDI42<\/span><\/div>`;/,'const brand=`<div class="brand">'+mark+'<b>Mailer</b><span>by VDI42</span></div>`;');
 repl('<span>${trail}</span>','<div class="m-symbol">'+mark+'</div><span>${trail}</span>');
 if(!html.includes('function renderClient()'))return html;
 repl("function home(p,s){",ui+"\nfunction home(p,s){");
 repl("return header(project(p)+' '+phase(p.phase),btn(t('查看报告','View report'),'nav:report','report')+btn(t('项目详情','Project details'),'nav:order','layer'),dateLabel)",`return header(project(p)+' '+phase(p.phase),(ds.length?btn(t('执行回放','Replay'),'vdReplay','play'):'')+btn(t('查看报告','View report'),'nav:report','report','primary'),firm(p)+'　·　'+dateLabel)`);
 repl(/ \+`<div class="grid">\$\{chartPanel\(p\)\}[\s\S]*?\+section\(t\('最新商机','Latest opportunities'\)[^\n]*/," +`<div class=\"grid vd-dashboard\">${chartPanel(p)}${vdFunnel(p,s)}</div>`\n +vdDeck(p)+vdProgress(p,s,plan,q)");
 repl("case 'period':period=x;return renderClient();",`case 'period':period=x;return renderClient();
 case 'vdReplay':return vdReplay(P,b===undefined?undefined:x);
 case 'vdBoard':layout='board';tour=-1;return goClient('leads');
 case 'vdMeet':{
 const booked=P.leads.filter(l=>l.meeting);
 return panel(t('已约会议','Booked meetings'),booked.length?booked.map(l=>'<button class="entry" data-do="lead:'+l.id+'">'+companyCell(l,esc(l.name))+'<span>'+esc(l.meeting)+' SGT</span></button>').join(''):empty(t('暂无会议','No meetings booked')))
 }`);
 repl("const label=demoMode?t('模拟项目','Demo'):isPreview?t('客户预览','Preview'):t('客户工作台','Client');",`const label=demoMode?t('模拟数据','Demo data'):p.sample?t('示例项目','Sample project'):isPreview?t('客户预览','Preview'):t('客户工作台','Client');`);
 repl("badge(label,'purple')+",`((demoMode||p.sample)?'<span class="vd-demo">'+label+'</span>':badge(label,'blue'))+`);
 repl("guidePanel()+customerPages[page](p,s)",`((demoMode||p.sample)?'<div class="vd-stamp">Mailer · '+t('演示报告 · 模拟数据','Sample report · Demo data')+'</div>':'')+guidePanel()+customerPages[page](p,s)`);
 if(html.includes("const demoMode=true,isPreview=false,")){
  repl("<title>Mailer · 客户工作台演示</title>","<title>Mailer by VDI42 · 客户体验</title>");
  repl("const tr=`<i>${t('客户工作台','Workspace')}</i>", "const tr=`<i>Mailer</i>");
  repl("firm(p)+'　·　'+dateLabel","firm(p)+'　·　'+dateLabel+'　·　'+t('演示项目，操作仅在本页有效','Demo project · Changes stay in this tab')");
 }
 return html
}

export function renderMailerPage(markup) {
  if (typeof markup !== 'string') throw new TypeError('Expected an HTML string');
  return withMailerIdentity(markup, {mark, ico, colors, css, ui});
}
