import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import {tailor} from './model.mjs';

const site=process.env.RESUME_SITE || fileURLToPath(new URL('../../src/',import.meta.url));
const host='127.0.0.1';
const port=Number(process.env.RESUME_PORT||43821);
const origin='http://'+host+':'+port;
const require=createRequire(import.meta.url);
const assets={'/':['index.html','text/html'],'/editor.js':['editor.js','text/javascript'],'/style.css':['style.css','text/css']};
async function source(){
  const build=await readFile(join(site,'build.mjs'),'utf8');
  const {locales}=await import(pathToFileURL(join(site,'content.mjs')).href+'?v='+Date.now());
  const profiles={};
  for(const [code,p] of Object.entries(locales)){
    const {name,role,intro,stats,experience,qualifications}=p;
    const schools=p.education.schools.map(({name,programs,projects})=>({name,programs:programs.map(({degree,date,tracks,detail})=>({degree,date,tracks,detail})),projects}));
    profiles[code]={name,role,intro,stats,experience,qualifications,schools,education:p.education.title,
      email:build.match(/const email = '([^']+)'/)[1],url:build.match(/const site = '([^']+)'/)[1]+(p.path?p.path+'/':'')};
  }
  return profiles;
}

async function pdf(data){
  const {chromium}=require(join(homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const page=await browser.newPage();
    await page.goto(origin);
    await page.waitForFunction(()=>window.loadDraft,null,{timeout:8000});
    await page.emulateMedia({media:'print'});
    if(!await page.evaluate(d=>window.loadDraft(d),data)) throw Error('内容超过一页，请精简后再导出。');
    const file=await page.pdf({preferCSSPageSize:true,printBackground:true});
    if((file.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length!==1) throw Error('PDF 页数检查失败，请精简后重试。');
    return file;
  }finally{await browser.close()}
}

let busy=false;
const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
  res.setHeader('X-Content-Type-Options','nosniff');
  function send(body,type='application/json; charset=utf-8',code=200){
    res.writeHead(code,{'Content-Type':type});
    res.end(Buffer.isBuffer(body)?body:JSON.stringify(body));
  }
  if(req.headers.host!==host+':'+port) return send({},undefined,403);
  try{
    if(req.method==='GET'){
      if(req.url==='/profiles') return send(await source());
      if(Object.hasOwn(assets,req.url)){
        const [file,mime]=assets[req.url];
        return send(await readFile(new URL(file,import.meta.url)),mime+'; charset=utf-8');
      }
    }
    if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return send({},undefined,403);
    let raw='';
    req.setEncoding('utf8');
    for await(const part of req){raw+=part;if(raw.length>60000)return send({},undefined,413)}
    const data=JSON.parse(raw);
    if(!['zh-CN','en','fr'].includes(data.lang))return send({},undefined,400);
    if(busy)throw Error('正在处理另一项请求，请稍后重试。');
    busy=true;
    try{
      if(req.url==='/pdf')return send(await pdf(data),'application/pdf');
      if(req.url==='/generate'&&typeof data.jd==='string'&&data.jd.trim()&&data.jd.length<=20000){
        const {experience,schools,qualifications,stats}= (await source())[data.lang];
        const abort=new AbortController();
        res.on('close',()=>abort.abort());
        return send(await tailor({experience,schools,qualifications,stats},data.jd,data.lang,abort.signal));
      }
      send({},undefined,400);
    }finally{busy=false}
  }catch(e){
    const message=req.url==='/pdf'&&!e.message.includes('页')?'无法自动导出，请用浏览器打印另存为 PDF。':e.message;
    send({error:message},undefined,500);
  }
});
server.listen(port,host,()=>{
  console.log('简历工作室  '+origin+'   按 Control+C 退出');
  if(!process.argv.includes('--no-open'))spawn('/usr/bin/open',[origin]);
});
