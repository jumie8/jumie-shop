import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).filter(s=>s.trim());
let failed=false;
scripts.forEach((source,i)=>{try{new vm.Script(source,{filename:'index.html:inline-script-'+i});console.log('Inline script '+i+': OK')}catch(e){failed=true;console.error('Inline script '+i+': '+(e.stack||e.message))}});
if(failed)process.exit(1);
