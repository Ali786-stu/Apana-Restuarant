const fs=require('fs');
const c=fs.readFileSync('src/lib/menu-html.ts','utf8');
const start=c.indexOf('const MENU=[');
const end=c.indexOf('}];', start)+3;
const jsonStr = c.substring(start+11, end);
const m = eval(jsonStr);
m.forEach(cat => cat.items.forEach(it => console.log(it.n)));
