import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const[V,Z,Y,X,U,Q,C]='VALUE! DIV/0! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e}))
const ie=v=>v&&v.e
const TR=/ *(?:(\d+\.?\d*)|("((?:[^"]|"")*)")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<[=>]|>=|[-+*/^&=<>%(),]))/gy
const tk=s=>{const o=[];for(const m of s.matchAll(TR)){let k=0;while(!m[++k]);o.push(['llrrwo'[k-1],k==1?+m[1]:k==2?m[3].replace(/""/g,'"'):k==4?m[4].replace(/\$/g,''):k==5?m[5].toUpperCase():m[6]])}return o}
const cO=s=>[s.charCodeAt(0)-64,+s.slice(1)]
let m,u,t,x
const ps=src=>{const t=tk(src);let i=0
const isO=v=>t[i]?.[0]=='o'&&t[i][1]==v
const bn=(nx,op)=>()=>{let a=nx();while(t[i]?.[0]=='o'&&~op.indexOf(t[i][1]))a=['b',t[i++][1],a,nx()];return a}
const pr=()=>{const x=t[i++];if(!x)throw 0
if(x[0]=='l')return x
if(x[0]=='r'){let[a,b]=x[1].split(':').map(cO);b=b||a;return b==a?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[0]=='w'){if(isO('(')){i++;const a=[];while(!isO(')')){a.push(cm());if(!isO(','))break;i++}if(!isO(')'))throw 0;return i++,['f',x[1],a]}return x[1]=='TRUE'||x[1]=='FALSE'?['l',x[1]=='TRUE']:['n',x[1]]}
if(x[1]=='('){const e=cm();if(!isO(')'))throw 0;return i++,e}
throw 0}
const pc=()=>{let a=isO('-')||isO('+')?['u',t[i++][1],pc()]:pr();while(isO('%'))a=['p',a],i++;return a}
let cm=pc;['^','*/','+-','&','<>=<=>'].forEach(op=>cm=bn(cm,op))
const r=cm();if(t[i])throw 0;return r}
const NTR=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/
const fi=x=>isFinite(x)?x:Q
const tn=v=>typeof v=='number'?v:v==null?0:ie(v)?v:typeof v=='boolean'?+v:(m=NTR.exec(v))?+m[1]/(m[4]=='%'?100:1):V
const tt=v=>typeof v=='string'?v:v==null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v==null?false:typeof v=='number'?v!==0:(u=v.toUpperCase(),{TRUE:true,FALSE:false}[u]??V)
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const zb=v=>v==null?'':typeof v=='number'?0:typeof v=='string'?'':false
const od=(a,b)=>{a??=zb(b);b??=zb(a);const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))}
const wh=v=>ie(v)?v:Math.trunc(v)
const L=(a,l,h)=>a.length<l||a.length>h
const EP=Date.UTC(1899,11,30)
const eb=txt=>{const fl=[],at={}
for(const ln of txt.split('\n')){if(!ln)continue;const[n,s]=ln.split('\t'),[c,r]=cO(n),f=s[0]=='=';const cl={n,c,r,f,a:f?ps(s.slice(1)):null,v:f?void 0:s[0]=="'"?s.slice(1):/^-?\d+(\.\d+)?$/.test(s)?+s:s=='TRUE'?true:s=='FALSE'?false:s};f&&fl.push(cl),at[r*32+c]=cl}
const w=(t,o)=>{if(t[0]=='r')t=['g',t[1],t[2],t[1],t[2]];const k=t[0];if(k=='g'){fl.filter(g=>g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4]).forEach(g=>o.add(g))}else if(k!='l'&&k!='n')for(const a of k=='f'?t[2]:k=='b'?t.slice(2):[t[2-(k=='p')]])w(a,o)}
for(const f of fl){const o=new Set();w(f.a,o);f.d=[...o]}
const rh=(f,t,s)=>t===f||!s.has(t)&&(s.add(t),t.d.some(u=>rh(f,u,s)))
for(const f of fl)if(f.d.some(u=>rh(f,u,new Set)))f.y=1
const cv=(c,r)=>{const x=at[r*32+c];if(!x||!x.f)return x?x.v:null;return x.y?C:x.v??=ev(x.a)??0}
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null
const cA=([,a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(cv(x,r));return o}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||ie(x)||ie(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(!o&&!t)return k;if(t){if(t==1?o<=0:o>=0)f=k;else break}}return f}
const wn=a=>wh(tn(ev(a)))
const sd=(a,l)=>{if(L(a,1,2))return V;const t=tt(ev(a[0]));if(ie(t))return t;const n=a[1]?wn(a[1]):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||1/0)}
const pt=(a,k)=>{if(L(a,1,1))return V;let n=tn(ev(a[0]));if(ie(n))return n;if((n=Math.floor(n))<61||n>2958465)return Q;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const G=(a,f)=>{const o=[];for(const x of a){const q=rc(x),vs=q?cA(q):[tn(ev(x))];for(const v of vs){if(ie(v))return v;typeof v=='number'&&o.push(v)}}return f(o)}
const S=x=>x.reduce((s,v)=>s+v,0)
const F={SUM:a=>G(a,x=>fi(S(x))),AVERAGE:a=>G(a,x=>x.length?fi(S(x)/x.length):Z),MIN:a=>G(a,x=>x.length?Math.min(...x):0),MAX:a=>G(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?cA(q):[ev(x)])n+=q?typeof v=='number':typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!ie(tn(v))?1:0}return n},
IF:a=>{if(L(a,2,3))return V;const c=tb(ev(a[0]));return ie(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(L(a,3,4))return V;const v=ev(a[0]);if(ie(v))return v;if(v==null)return U;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(ie(c))return c;const p=tb(ev(a[3]??['l',true]));if(ie(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return Y;const k=lk(v,cA(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return U;return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(L(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(ie(r))return r;let c=wn(a[2]??['l',1]);if(ie(c))return c;if(!a[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Y;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(L(a,2,3))return V;const v=ev(a[0]);if(ie(v))return v;if(v==null)return U;const q=rc(a[1]);if(!q)return V;let t=wn(a[2]??['l',1]);if(ie(t))return t;if(q[2]!=q[4]&&q[1]!=q[3])return U;const k=lk(v,cA(q),Math.sign(t));return k<0?U:k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of rc(x)?cA(rc(x)):[ev(x)]){const t=tt(v);if(ie(t))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>L(a,1,1)?V:(t=tt(ev(a[0])),ie(t)?t:t.length),
DATE:a=>{if(L(a,3,3))return V;const[y,m,d]=a.map(wn);for(const v of[y,m,d])if(ie(v))return v;if(y<1900||y>9999)return Q;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:Q},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
const ev=n=>{switch(n[0]){case'l':return n[1];case'r':return cv(n[1],n[2]);case'g':return V;case'n':return X;case'u':{const v=ev(n[2]);return n[1]=='+'?v:(x=tn(v),ie(x)?x:x?-x:0)}case'p':return(x=tn(ev(n[1])),ie(x)?x:x/100);case'f':{const f=F[n[1]];return f?f(n[2]):X}}return bi(n[1],ev(n[2]),ev(n[3]))}
const bi=(op,a,b)=>{if(op=='&'){const s=tt(a),t=tt(b);return ie(s)?s:ie(t)?t:s+t}if('<>=<=>'.includes(op)){if(ie(a)||ie(b))return ie(a)?a:b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a),y=tn(b);if(ie(x))return x;if(ie(y))return y;return op=='/'&&!y?Z:!x&&op=='^'?y<0?Z:y?0:Q:fi(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?x/y:x**y)}
const fm=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v
return fl.map(c=>[c.n,fm(cv(c.c,c.r))])}
for(const id of fs.readdirSync(I)){const p='/'+id,o=eb(fs.readFileSync(I+p+'/workbook.txt','utf8'));fs.mkdirSync(O+p,{recursive:true});fs.writeFileSync(O+p+'/values.txt',o.map(x=>x.join('\t')+'\n').join(''))}
