import{mkdirSync as md,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';import{join as jn}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E={},er=c=>E[c]??={e:c},ie=v=>v?.e!==undefined;
const V=er('#VALUE!'),N=er('#NUM!'),D=er('#DIV/0!'),A=er('#N/A'),R=er('#REF!'),M=er('#NAME?'),K=er('#CIRC!');
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const lx=s=>{const o=[];let m;T.lastIndex=0;while(m=T.exec(s))o.push(m[1]?[1,+m[1]]:m[2]?[2,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[3,m[3].replaceAll('$','')]:m[4]?[4,m[4].toUpperCase()]:[5,m[5]]);return o};
const ad=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),rg=s=>{const[a,b]=s.split(':'),p=ad(a);if(!b)return{c1:p.c,r1:p.r,c2:p.c,r2:p.r};const q=ad(b);return{c1:Math.min(p.c,q.c),r1:Math.min(p.r,q.r),c2:Math.max(p.c,q.c),r2:Math.max(p.r,q.r)}};
const cn=s=>s[0]=="'" ?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fi=x=>isFinite(x)?x:N,wh=v=>ie(v)?v:Math.trunc(v);
const nm=v=>typeof v=='number'?v:v===null?0:ie(v)?v:typeof v=='boolean'?+v:(m=>m?(m[2]?+m[1]/100:+m[1]):V)(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const tx=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(+v.toPrecision(15));
const bl=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'||u=='FALSE'?u=='TRUE':V)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cm=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return +a<+b?-1:+a>+b?1:0};
const sm=x=>x.reduce((a,b)=>a+b,0),ng=v=>{const x=nm(v);return ie(x)?x:x===0?0:-x},pv=v=>{const x=nm(v);return ie(x)?x:x/100};
const bo=(o,a,b)=>{if(o=='&'){const s=tx(a);if(ie(s))return s;const t=tx(b);return ie(t)?t:s+t}
if('=<>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const z=cm(a,b);return o=='='?z==0:o=='<>'?z!=0:o.length==1?o=='<'?z<0:z>0:o=='<='?z<=0:z>=0}
const x=nm(a);if(ie(x))return x;const y=nm(b);if(ie(y))return y;if(o=='+')return fi(x+y);if(o=='-')return fi(x-y);if(o=='*')return fi(x*y);if(o=='/')return y==0?D:fi(x/y);if(x==0&&y==0)return N;if(x==0&&y<0)return D;const p=x**y;return p!=p?N:fi(p)};
const F=Object.create(null);
function wk(s){
const at=[],fm=[],cy=new Set();
for(const ln of s.split('\n')){if(!ln)continue;const p=ln.indexOf('\t'),rf=ln.slice(0,p),c=rf.charCodeAt(0)-64,r=+rf.slice(1),z=ln.slice(p+1),q=z[0]=='=',e={ref:rf,c,r,f:q,tk:q?lx(z.slice(1)):null,v:q?undefined:cn(z)};at[r*32+c]=e;if(q)fm.push(e)}
for(const f of fm){const u=new Set();for(const k of f.tk)if(k[0]==3){const a=k[1].split(':'),p=ad(a[0]);if(a[1]){const q=rg(k[1]);for(const g of fm)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)u.add(g)}else{const g=at[p.r*32+p.c];if(g&&g.f)u.add(g)}}f.dp=[...u]}
for(const f of fm){const v=new Set([f]),k=[...f.dp];while(k.length){const g=k.pop();if(g===f){cy.add(f);break}if(!v.has(g)){v.add(g);k.push(...g.dp)}}}
const cv=(c,r)=>{const e=at[r*32+c];if(!e)return null;if(!e.f)return e.v;if(cy.has(e))return K;if(e.v===undefined){const v=run(e.tk);e.v=v===null?0:v===undefined?V:v}return e.v};
const cl=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o};
const nz=g=>{const o=[];for(const[q,v]of g)if(q){for(const w of cl(q)){if(ie(w))return w;if(typeof w=='number')o.push(w)}}else{const w=nm(v);if(ie(w))return w;o.push(w)}return o};
const lk=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x==null||ie(x)||rk(x)!=rk(v))continue;const o=cm(x,v);if(!t){if(!o)return i}else if(t==1?o<=0:o>=0)f=i;else break}return f};
const fn=(n,g)=>{const f=F[n];return f?f(g):M},ag=(g,f)=>{const x=nz(g);return ie(x)?x:f(x)};
F.SUM=g=>ag(g,x=>fi(sm(x)));F.AVERAGE=g=>ag(g,x=>x.length?fi(sm(x)/x.length):D);F.MIN=g=>ag(g,x=>x.length?Math.min(...x):0);F.MAX=g=>ag(g,x=>x.length?Math.max(...x):0);
F.COUNT=g=>{let n=0;for(const[q,v]of g)if(q){for(const w of cl(q))if(typeof w=='number')n++}else if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!ie(nm(v)))n++;return n};
F.IF=g=>{if(!g[1]||g[3])return V;const c=bl(g[0][1]);return ie(c)?c:c?g[1][1]:g[2]?g[2][1]:false};
F.VLOOKUP=g=>{if(!g[2]||g[4])return V;const v=g[0][1];if(ie(v))return v;if(v===null)return A;const q=g[1][0];if(!q)return V;const z=wh(nm(g[2][1]));if(ie(z))return z;const p=g[3]?bl(g[3][1]):true;if(ie(p))return p;if(z<1)return V;if(z>q.c2-q.c1+1)return R;const k=lk(v,cl({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?A:cv(q.c1+z-1,q.r1+k)};
F.INDEX=g=>{if(!g[1]||g[3])return V;const q=g[0][0];if(!q)return V;let r=wh(nm(g[1][1]));if(ie(r))return r;let z=1;if(g[2]){z=wh(nm(g[2][1]));if(ie(z))return z}else if(q.r1==q.r2&&q.c2>q.c1){z=r;r=1}if(r<1||z<1)return V;if(r>q.r2-q.r1+1||z>q.c2-q.c1+1)return R;return cv(q.c1+z-1,q.r1+r-1)};
F.MATCH=g=>{if(!g[1]||g[3])return V;const v=g[0][1];if(ie(v))return v;if(v===null)return A;const q=g[1][0];if(!q)return V;let t=1;if(g[2]){t=wh(nm(g[2][1]));if(ie(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return A;const k=lk(v,cl(q),t);return k<0?A:k+1};
F.CONCAT=g=>{let s='';for(const[q,v]of g)for(const w of q?cl(q):[v]){const z=tx(w);if(ie(z))return z;s+=z}return s};
F.LEN=g=>{if(!g[0]||g[1])return V;const z=tx(g[0][1]);return ie(z)?z:z.length};
F.DATE=g=>{if(!g[2]||g[3])return V;const p=g.map(a=>wh(nm(a[1]))),e=p.find(ie);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return N;const w=y*12+m-1,u=Math.floor(w/12),s=Date.UTC(u,w-u*12,1)/864e5+25569+d-1;return s>=61&&s<=2958465?s:N};
const sd=(g,l)=>{if(!g[0]||g[2])return V;const z=tx(g[0][1]);if(ie(z))return z;const x=g[1]?wh(nm(g[1][1])):1;if(ie(x))return x;if(x<0)return V;return l?z.slice(0,x):x===0?'':z.slice(-x)};
F.LEFT=g=>sd(g,1);F.RIGHT=g=>sd(g,0);
const pt=(g,i)=>{if(!g[0]||g[1])return V;const v=nm(g[0][1]);if(ie(v))return v;const x=Math.floor(v);if(x<61||x>2958465)return N;const d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][i]};
F.YEAR=g=>pt(g,0);F.MONTH=g=>pt(g,1);F.DAY=g=>pt(g,2);
function run(s){let i=0,L=0,Q=null;
const o=v=>s[i]&&s[i][0]==5&&s[i][1]==v,nd=v=>{if(!o(v))throw 0;i++},sq=(f,p)=>()=>{let a=f();for(let w;(w=s[i])&&w[0]==5&&p.includes(w[1]);){i++;a=bo(w[1],a,f());L=0}return a};
function pr(){const x=s[i++];if(!x)throw 0;L=0;
if(x[0]<3)return x[1];
if(x[0]==3){const q=rg(x[1]);L=1;Q=q;return x[1].includes(':')?V:cv(q.c1,q.r1)}
if(x[0]==4){if(o('(')){i++;const g=[];if(!o(')'))for(;;){const v=cp();g.push(L?[Q,v]:[null,v]);if(!o(','))break;i++}nd(')');const v=fn(x[1],g);L=0;return v}
return x[1]=='TRUE'||x[1]=='FALSE'?x[1]=='TRUE':M}
if(x[1]=='('){const v=cp();nd(')');return v}throw 0}
const un=()=>{if(o('-')||o('+')){const w=s[i++][1];const v=un();L=0;return w=='-'?ng(v):v}return pr()};
const pc=()=>{let a=un();while(o('%')){i++;a=pv(a);L=0}return a};
const cp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((f,p)=>sq(f,p),pc);
const v=cp();if(s[i]!==undefined)throw 0;return v}
const fv=v=>ie(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
return fm.map(f=>f.ref+'\t'+fv(cv(f.c,f.r))+'\n')}
process.umask(0o022);
for(const id of rd(I).sort()){const l=wk(rf(jn(I,id,'workbook.txt'),'utf8'));md(jn(O,id),{recursive:true});wf(jn(O,id,'values.txt'),l.join(''))}
