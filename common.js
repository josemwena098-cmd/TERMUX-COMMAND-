const firebaseConfig={apiKey:"AIzaSyAa_YDdItkWF84CjSzkxzKEpQ4X4p_NNy4",authDomain:"rgm-enterprenuer.firebaseapp.com",databaseURL:"https://rgm-enterprenuer-default-rtdb.firebaseio.com",projectId:"rgm-enterprenuer",storageBucket:"rgm-enterprenuer.firebasestorage.app",messagingSenderId:"1020356127174",appId:"1:1020356127174:web:06ff8cbd8d6178b7d62ac7"};
firebase.initializeApp(firebaseConfig);
const db=firebase.database();
const ADMIN_EMAIL="josvexatechnology@gmail.com";
const CATS=['OSINT Tools','Ethical Hacking','Cybersecurity','Network Tools','Termux Basics','Linux'];
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const slug=s=>(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const norm=p=>Object.assign({features:[],steps:[],cat:'Termux Basics'},p);
const list=o=>Object.entries(o||{}).map(([id,v])=>Object.assign({id},v)).sort((a,b)=>(b.created||b.ts||0)-(a.created||a.ts||0));
function copy(t,b){const ok=()=>{const o=b.textContent;b.textContent='✓ Done';setTimeout(()=>b.textContent=o,1400)};const fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(ok,fb):fb()}
function ogImg(u){try{const p=new URL(u);if(p.hostname!=='github.com')return null;const s=p.pathname.split('/').filter(Boolean);return s.length<2?null:'https://opengraph.githubassets.com/1/'+s[0]+'/'+s[1].replace(/\.git$/,'')}catch(e){return null}}
function thumb(p){const d=h('div','img');d.appendChild(h('span',null,'>_ '+(p.title||'').slice(0,20)));const u=p.img||ogImg(p.github);if(u){const i=new Image();i.alt='';i.onload=()=>d.appendChild(i);i.src=u}return d}
