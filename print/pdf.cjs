const p=require('/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const pg=await b.newPage();await pg.goto('file://'+__dirname+'/booklet.html',{waitUntil:'networkidle0'});
await pg.evaluate(()=>document.fonts.ready);
const over=await pg.evaluate(()=>[...document.querySelectorAll('.pg')].map((s,i)=>{const f=s.querySelector('footer');const kids=[...s.children].filter(c=>c.tagName!='FOOTER'&&!c.classList.contains('cover-ph'));const bottom=Math.max(...kids.map(c=>c.getBoundingClientRect().bottom));const limit=f?f.getBoundingClientRect().top:s.getBoundingClientRect().bottom;return bottom>limit-2?`p${i+1} overflow ${Math.round(bottom-limit)}px`:null}).filter(Boolean));
console.log(over, await pg.evaluate(()=>[document.fonts.check('800 20px "Bricolage Grotesque"'),document.fonts.check('400 12px "Source Serif 4"')]));
await pg.pdf({path:'Start-Here-booklet-A5.pdf',width:'148mm',height:'210mm',printBackground:true});await b.close();})();
