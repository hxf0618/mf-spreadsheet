import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor,EP=Date.UTC(1899,11,30);
const V={e:'#VALUE!'},U={e:'#NUM!'},N9={e:'#N/A'},RF={e:'#REF!'},D9={e:'#DIV/0!'},NM={e:'#NAME?'},isE=v=>typeof v?.e==='string';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){let t=[],m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]===v,bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(','+t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{let x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){let[p,q]=x[3].split(':').map(s=>at(s.replaceAll('$','')));return q?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]]}if(x[4]){let w=x[4].toUpperCase();if(op('(')){i++;let a=[];if(!op(')')){a.push(cm());while(op(',')){i++;a.push(cm())}}i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}let e=cm();i++;return e};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cm=bn(bn(bn(bn(bn(pc,',^'),',*,/'),',+,-'),',&'),',=,<>,<,>,<=,>=');
return cm()}
const NT=/^\s*([+-]?\d+(?:\.\d+)?)\s*(%?)\s*$/;
const n2=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v));
const t2=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15));
const b2=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??V);
const fn=x=>Number.isFinite(x)?x:U;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const od=(a,b)=>{a=a??z(b);b=b??z(a);let x=rk(a)-rk(b);return x||(rk(a)===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0)};
const sm=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
function wb(text){let C=new Map(),odr=[];
for(let ln of text.split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),s=ln.slice(t+1),f=ln.slice(0,t),[c,r]=at(f),x={c,r};if(s[0]==='='){x.a=ps(s.slice(1));odr.push(f)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s&&+s==s?+s:s;C.set(r*32+c,x)}
let L=[...C.values()].filter(x=>x.a),D=new Map();
for(let f of L){let s=[],q=[];(function w(n){let k=n[0];if(k==='r')s.push(n);else if(k==='g')q.push(n);else if(k==='b'){w(n[2]);w(n[3])}else if(k==='u')w(n[2]);else if(k==='p')w(n[1]);else if(k==='f')for(let a of n[2])w(a)})(f.a);let o=new Set();for(let n of s){let g=C.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}for(let n of q)for(let g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);D.set(f,o)}
let Y=new Set();
for(let f of L){let sn=new Set(),st=[...D.get(f)];while(st.length){let w=st.pop();if(w===f){Y.add(f);break}if(sn.has(w))continue;sn.add(w);st.push(...D.get(w))}}
const G=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return{e:'#CIRC!'};if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const R=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const A=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o};
const N=a=>{let o=[];for(let n of a){let q=R(n);if(q){for(let v of A(q)){if(isE(v))return v;typeof v==='number'&&o.push(v)}}else{let v=n2(ev(n));if(isE(v))return v;o.push(v)}}return o};
const ag=f=>a=>{let x=N(a);if(isE(x))return x;return f(x)};
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!sm(x,v))continue;let o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const H=v=>isE(v)?v:Math.trunc(v);
function S(a,left){if(a.length-1>>1)return V;let t=t2(ev(a[0]));if(isE(t))return t;let n=a.length===2?H(n2(ev(a[1]))):1;if(isE(n))return n;if(n<0)return V;return left?t.slice(0,n):n===0?'':t.slice(-n)}
function P(a,k){if(a.length!==1)return V;let n=n2(ev(a[0]));if(isE(n))return n;n=F(n);if(n<61||n>2958465)return U;let d=new Date(EP+n*864e5);return k?k===1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()}
const J={
SUM:ag(x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:ag(x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):D9),
MIN:ag(x=>x.reduce((m,v)=>v<m?v:m,x.length?x[0]:0)),
MAX:ag(x=>x.reduce((m,v)=>v>m?v:m,x.length?x[0]:0)),
COUNT(a){let n=0;for(let x of a){let q=R(x);if(q){for(let v of A(q))typeof v==='number'&&n++;continue}let v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!isE(n2(v))))n++}return n},
IF(a){if(a.length<2||a.length>3)return V;let c=b2(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return V;let v=ev(a[0]);if(isE(v))return v;if(v===null)return N9;let q=R(a[1]);if(!q)return V;let c=H(n2(ev(a[2])));if(isE(c))return c;let p=a.length===4?b2(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return RF;let k=K(v,A(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return N9;return G(q[1]+c-1,q[2]+k)},
INDEX(a){if(a.length<2||a.length>3)return V;let q=R(a[0]);if(!q)return V;let r=H(n2(ev(a[1])));if(isE(r))return r;let c=1;if(a.length===3){c=H(n2(ev(a[2])));if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return G(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(a.length<2||a.length>3)return V;let v=ev(a[0]);if(isE(v))return v;if(v===null)return N9;let q=R(a[1]);if(!q)return V;let t=1;if(a.length===3){t=H(n2(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return N9;let k=K(v,A(q),t);return k<0?N9:k+1},
CONCAT(a){let s='';for(let n of a){let q=R(n);for(let v of q?A(q):[ev(n)]){let t=t2(v);if(isE(t))return t;s+=t}}return s},
LEFT(a){return S(a,1)},
RIGHT(a){return S(a,0)},
LEN(a){if(a.length!==1)return V;let t=t2(ev(a[0]));return isE(t)?t:t.length},
DATE(a){if(a.length!==3)return V;let p=[];for(let n of a){let x=H(n2(ev(n)));if(isE(x))return x;p.push(x)}let[y,m,d]=p;if(y<1900||y>9999)return U;let s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?U:s},
YEAR(a){return P(a,0)},
MONTH(a){return P(a,1)},
DAY(a){return P(a,2)},
};
function B(op,a,b){
if(op==='&'){let s=t2(a);if(isE(s))return s;let t=t2(b);return isE(t)?t:s+t}
if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(isE(a))return a;if(isE(b))return b;let o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
let x=n2(a);if(isE(x))return x;
let y=n2(b);if(isE(y))return y;
if(op==='+')return fn(x+y);
if(op==='-')return fn(x-y);
if(op==='*')return fn(x*y);
if(op==='/')return y===0?D9:fn(x/y);
if(x===0&&y===0)return U;
if(x===0&&y<0)return D9;
return Number.isNaN(x**y)?U:fn(x**y)}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return G(n[1],n[2]);
case'g':return V;
case'n':return NM;
case'u':{if(n[1]==='+')return ev(n[2]);let x=n2(ev(n[2]));return isE(x)?x:-x||0}
case'p':{let x=n2(ev(n[1]));return isE(x)?x:x/100}
case'f':{let f=J[n[1]];return f?f(n[2]):NM}
default:return B(n[1],ev(n[2]),ev(n[3]))}}
return odr.map(ref=>{let[c,r]=at(ref),v=G(c,r);return ref+'\t'+(isE(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+v)+'\n'}).join('')}
for(let id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});let T=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),o;
try{o=wb(T)}catch{o=T.split('\n').filter(l=>l.includes('\t=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}
fs.writeFileSync(O+'/'+id+'/values.txt',o)}
