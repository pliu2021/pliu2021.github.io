const $=s=>document.querySelector(s);
const paper=$('article'), frame=$('#frame'), jd=$('#jd'), statusLine=$('#status');
const versions={}, matchedJD={};
let profiles, lang='zh-CN', busy=false, controller, fits=false;
function status(text,error=false){
  statusLine.textContent=text;
  statusLine.classList.toggle('error',error);
}
function controls(){
  for(const node of document.querySelectorAll('input,#reload,#reset,#jd'))node.disabled=busy||!profiles;
  $('#reload').disabled=busy;
  $('#generate').disabled=!controller&&(busy||!profiles||!jd.value.trim());
  $('#generate span').textContent=controller?'取消生成':'用 GPT 生成简历';
  $('#export').disabled=$('#print').disabled=busy||!fits;
  paper.inert=busy;
}
async function request(url,body){
  const res=await fetch(url,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:controller?.signal}:{});
  if(!res.ok)throw Error((await res.json()).error||'请求未完成。');
  return url==='/pdf'?res.blob():res.json();
}
function original(){
  const p=profiles[lang], [arrk,renault,,benz]=p.experience.jobs;
  return {title:p.role,summary:p.intro,skills:'',bmw1:arrk.points[0][1],bmw2:arrk.points[1][1],
    bmw3:arrk.points[3][1],bmw4:arrk.points[2][1],renault:renault.body,benz:benz.body,
    project:'',orange:'',review:''};
}
function node(tag,text=''){
  const el=document.createElement(tag);el.textContent=text;return el;
}
function row(name,role,period){
  const el=node('div');el.className='row';
  el.append(node('b',name),node('span',role),node('time',period));return el;
}
function draw(){
  const p=profiles[lang],q=p.qualifications,d=versions[lang]??=original();
  const edit=(tag,key,base='')=>{
    const el=node(tag,d[key]??=base);
    el.contentEditable='plaintext-only';
    el.spellcheck=false;
    el.oninput=()=>{d[key]=el.innerText;fit()};
    el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el.blur()}};
    return el;
  };
  paper.lang=lang;
  const head=node('div'),id=node('div'),links=node('div');
  head.className='identity';
  id.append(node('h2',p.name),edit('strong','title'));
  const mail=node('a',p.email),web=node('a',new URL(p.url).host);
  mail.href='mailto:'+p.email;web.href=p.url;
  links.append(mail,web);head.append(id,links);
  paper.replaceChildren(head,edit('p','summary'));
  if(d.skills)paper.append(edit('p','skills'));
  paper.append(node('h3',p.experience.title));
  for(const [i,job] of p.experience.jobs.entries()){
    const key=['','renault','orange','benz'][i];
    if(i&&!d[key])continue;
    paper.append(row(job.company,job.role,job.period));
    if(i)paper.append(edit('p',key));
    else{
      const list=node('ul');
      for(const field of ['bmw1','bmw2','bmw3','bmw4'])if(d[field])list.append(edit('li',field));
      paper.append(node('address',job.place),list);
    }
  }
  paper.append(node('h3',p.education));
  for(const school of p.schools){
    const degree=school.programs[0];
    paper.append(row(school.name,degree.degree,degree.date));
    if(degree.tracks){
      paper.append(edit('p','tracks',degree.tracks.map(t=>t[0]).join(' · ')));
      if(d.project)paper.append(edit('p','project'));
    }
  }
  paper.append(node('h3',q.title),node('strong',p.stats.map(a=>a.join(' ')).join('  ·  ')),
    edit('p','driving',q.driving.filter(a=>typeof a==='string').slice(0,3).join(' ')),
    node('p',q.languagesTitle+'   ·   '+q.languages.map(a=>a.join(' – ')).join('   /   ')));
  $('#review').hidden=!d.review;
  $('#review p').textContent=d.review;
  fit();
  if(d.review && matchedJD[lang]!==jd.value)return status('岗位描述已改变，当前仍为上次生成的版本。',true);
  status(d.review?'已生成定制稿，请核对后导出。':'当前为网站原稿，可直接编辑或导出。');
}
function fit(){
  if(!profiles)return;
  paper.style.transform='none';
  const limit=Math.round(297*96/25.4);
  let size=11.5;
  for(;size>=9;size-=.25){
    paper.style.fontSize=size+'pt';
    if(paper.offsetHeight<=limit)break;
  }
  fits=size>=9&&paper.scrollWidth<=paper.offsetWidth;
  $('#format').textContent=fits?'A4　·　单面一页　/　'+size+' pt':'内容超过一页，请删减正文';
  $('#format').classList.toggle('error',!fits);
  const scale=Math.min(1,frame.clientWidth/paper.offsetWidth);
  paper.style.transform='scale('+scale+')';
  frame.style.height=paper.offsetHeight*scale+'px';
  controls();
  return fits;
}
async function read(){
  busy=true;controls();
  try{
    profiles=await request('/profiles');
    for(const key of Object.keys(versions))delete versions[key];
    draw();
    window.loadDraft=data=>{
      lang=data.lang;versions[lang]=data.draft;draw();return fits;
    };
  }catch(e){status('无法读取网站资料。'+e.message,true)}
  finally{busy=false;controls()}
}
$('#reload').onclick=()=>{if(!profiles||confirm('重新读取会清除所有语言的当前草稿，继续吗？'))read()};
$('#reset').onclick=()=>{if(confirm('恢复当前语言的网站原稿？')){delete versions[lang];draw()}};
document.querySelectorAll('input').forEach(el=>el.onchange=()=>{lang=el.value;draw()});
jd.oninput=()=>{
  $('#count').textContent=jd.value.length+' / 20000';
  if(versions[lang]?.review)status(matchedJD[lang]===jd.value?'已生成定制稿，请核对后导出。':'岗位描述已修改，重新生成后才会更新正文。');
  controls();
};
$('#generate').onclick=async()=>{
  if(controller){controller.abort();return}
  if(versions[lang]?.review && !confirm('重新生成会替换当前语言的定制稿，继续吗？'))return;
  busy=true;controller=new AbortController();controls();
  status('GPT 正在对照岗位要求改写经历，请稍候…');
  try{
    const draft=await request('/generate',{jd:jd.value,lang});
    matchedJD[lang]=jd.value;versions[lang]=draft;draw();
  }catch(e){status(e.name==='AbortError'?'已取消，保留原稿。':e.message,true)}
  finally{controller=null;busy=false;controls()}
};
$('#print').onclick=()=>window.print();
$('#export').onclick=async()=>{
  busy=true;controls();status('正在生成并检查 PDF 页数…');
  try{
    const blob=await request('/pdf',{lang,draft:versions[lang]});
    const a=node('a');a.href=URL.createObjectURL(blob);
    a.download=[profiles[lang].name,versions[lang].title.slice(0,55),lang].join('-').replace(/[\\/:*?"<>|]/g,'-')+'.pdf';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    status('一页 A4 PDF 已生成。');
  }catch(e){status(e.message,true)}
  finally{busy=false;controls()}
};
window.onresize=fit;
read();
