import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,Z,Y,X,U,Q,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const ie=v=>v&&v.e;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const D=[m=>+m[1],m=>m[2].slice(1,-1).replaceAll('""','"'),m=>m[3].replaceAll('$',''),m=>m[4].toUpperCase(),m=>m[5]];
function tk(s){const o=[];TR.lastIndex=0;while(TR.lastIndex<s.length){const m=TR.exec(s);if(!m)break;let k=1;while(!m[k])k++;o.push(['llrwo'[k-1],D[k-1](m)]);}return o;}
const cO=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){const t=tk(src);let i=0;
const isO=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bn=(nx,op)=>()=>{let a=nx();while(t[i]&&t[i][0]=='o'&&op.includes(t[i][1])){const o=t[i++][1];a=['b',o,a,nx()];}return a;};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='l')return['l',x[1]];
if(x[0]=='r'){const p=x[1].split(':').map(cO),a=p[0],b=p[1]||a;return b==a?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(x[0]=='w'){if(isO('(')){i++;const a=[];if(!isO(')')){a.push(cm());while(isO(',')){i++;a.push(cm());}}if(!isO(')'))throw 0;i++;return['f',x[1],a];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]];}
if(x[1]=='('){const e=cm();if(!isO(')'))throw 0;i++;return e;}
throw 0;};
const un=()=>{if(isO('-')||isO('+')){const o=t[i++][1];return['u',o,un()];}return pr();};
const pc=()=>{let a=un();while(isO('%')){i++;a=['p',a];}return a;};
const pw=bn(pc,'^'),pd=bn(pw,'*/'),sm=bn(pd,'+-'),ct=bn(sm,'&'),cm=bn(ct,'=<><><=>=');
const r=cm();if(t[i])throw 0;return r;}
const NTR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const fi=x=>isFinite(x)?x:Q;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v=='boolean')return v?1:0;const m=NTR.exec(v);return m?m[4]=='%'?+m[1]/100:+m[1]:V;};
const tt=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>{if(typeof v=='boolean')return v;if(ie(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const zb=v=>v==null?'':typeof v=='number'?0:typeof v=='string'?'':false;
const od=(a,b)=>{if(a===null)a=zb(b);if(b===null)b=zb(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const wh=v=>ie(v)?v:Math.trunc(v);
const L=(a,l,h)=>a.length<l||a.length>h;
const EP=Date.UTC(1899,11,30);
function eb(txt){
const cs=[],at=new Map();
for(const ln of txt.split('\n')){if(!ln)continue;const q=ln.indexOf('\t'),s=ln.slice(q+1),[c,r]=cO(ln.slice(0,q)),f=s[0]=='=';const cl={n:ln.slice(0,q),c,r,t:s,f,a:f?ps(s.slice(1)):null,v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};cs.push(cl),at.set(r*32+c,cl);}
const fl=cs.filter(x=>x.f);
const dp=new Map();
const w=(t,o)=>{const k=t[0];if(k=='r'){const g=at.get(t[2]*32+t[1]);if(g&&g.f)o.add(g);}else if(k=='g'){for(const g of fl)if(g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4])o.add(g);}else if(k=='b'){w(t[2],o);w(t[3],o);}else if(k=='u')w(t[2],o);else if(k=='p')w(t[1],o);else if(k=='f')for(const a of t[2])w(a,o);};
for(const f of fl){const o=new Set();w(f.a,o);dp.set(f,[...o]);}
const circ=new Set();
const rh=(f,t,s)=>t===f||!s.has(t)&&(s.add(t),dp.get(t).some(u=>rh(f,u,s)));
for(const f of fl)if(dp.get(f).some(u=>rh(f,u,new Set)))circ.add(f);
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cA=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||ie(x)||ie(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wn=a=>wh(tn(ev(a)));
const sd=(a,l)=>{if(L(a,1,2))return V;const t=tt(ev(a[0]));if(ie(t))return t;const n=a.length==2?wn(a[1]):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(L(a,1,1))return V;let n=tn(ev(a[0]));if(ie(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Q;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const G=(a,f)=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cA(q)){if(ie(v))return v;if(typeof v=='number')o.push(v);}}else{const v=tn(ev(x));if(ie(v))return v;o.push(v);}}return f(o);};
const F={SUM:a=>G(a,x=>fi(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>G(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):Z),MIN:a=>G(a,x=>x.length?Math.min(...x):0),MAX:a=>G(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cA(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!ie(tn(v))))n++;}return n;},
IF:a=>{if(L(a,2,3))return V;const c=tb(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(L(a,3,4))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return U;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(ie(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(ie(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return Y;const k=lk(v,cA(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return U;return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(L(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(ie(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(ie(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Y;return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(L(a,2,3))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return U;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wn(a[2]);if(ie(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return U;const k=lk(v,cA(q),t);return k<0?U:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cA(q):[ev(x)]){const t=tt(v);if(ie(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(L(a,1,1))return V;const t=tt(ev(a[0]));return ie(t)?t:t.length;},
DATE:a=>{if(L(a,3,3))return V;const p=a.map(wn);for(const v of p)if(ie(v))return v;if(p[0]<1900||p[0]>9999)return Q;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:Q;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return cv(n[1],n[2]);
if(k=='g')return V;
if(k=='n')return X;
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return ie(x)?x:x===0?0:-x;}
if(k=='p'){const x=tn(ev(n[1]));return ie(x)?x:x/100;}
if(k=='f'){const f=F[n[1]];return typeof f=='function'?f(n[2]):X;}
return bi(n[1],ev(n[2]),ev(n[3]));}
function bi(op,a,b){
if(op=='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t;}
if('=<><><=>='.includes(op)){if(ie(a))return a;if(ie(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;
if(op=='+')return fi(x+y);if(op=='-')return fi(x-y);if(op=='*')return fi(x*y);
if(op=='/')return y==0?Z:fi(x/y);
if(x==0&&y==0)return Q;if(x==0&&y<0)return Z;
const p=x**y;return isNaN(p)?Q:fi(p);}
const fm=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return cs.filter(c=>c.t[0]=='=').map(c=>[c.n,fm(cv(c.c,c.r))]);}
for(const id of fs.readdirSync(I)){
const out=eb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',out.map(([r,v])=>r+'\t'+v+'\n').join(''));}
