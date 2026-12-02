import*as F from'fs'
const er=c=>({e:c}),ie=v=>v?.e,EV=er('#VALUE!'),EA=er('#N/A'),EN=er('#NUM!'),ED=er('#DIV/0!'),EF=er('#REF!'),EM=er('#NAME?'),
fin=x=>Number.isFinite(x)?x:EN,N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean',
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>N(v)?v:v==null?0:ie(v)?v:B(v)?v?1:0:((m=NR.exec(v))=>m?m[2]?+m[1]/100:+m[1]:EV)(),
tt=v=>S(v)?v:v==null?'':ie(v)?v:B(v)?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15)),
tb=v=>B(v)?v:ie(v)?v:v==null?false:N(v)?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:EV)(v.toUpperCase()),
rk=v=>N(v)?0:S(v)?1:2,df=v=>N(v)?0:S(v)?'':false,
ord=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=df(b);else b=df(a)}const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
wh=v=>ie(v)?v:v>>0,
TR=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let T,P,C,Y,G;
const tk=s=>{const o=[];let m;TR.lastIndex=0;while(m=TR.exec(s))o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1)]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:m[5]);return o},
cr=s=>[s.charCodeAt(0)-64,+s.slice(1)],
bn=(nx,os)=>()=>{let a=nx();while(os.includes(T[P])){const o=T[P++],f=a[0],g=nx();a=[()=>bin(o,f(),g[0]()),null]}return a},
pr=()=>{const t=T[P++];if(!Array.isArray(t)){const e=cm();P++;return e}if(t[0]<2)return[()=>t[1],null];if(t[0]==2){const s=t[1],i=s.indexOf(':');if(i<0){const[a,b]=cr(s);G.push([a,b]);return[()=>cv(a,b),[a,b,a,b]]}const[a,b]=cr(s.slice(0,i)),[c,d]=cr(s.slice(i+1));G.push([a,b,c,d]);return[()=>EV,[a,b,c,d]]}if(T[P]=='('){P++;const as=[];if(T[P]!=')'){as.push(cm());while(T[P]==','){P++;as.push(cm())}}P++;const nm=t[1];return[()=>{const f=FN[nm];return f?f(as):EM},null]}return t[1]=='TRUE'?[()=>true,null]:t[1]=='FALSE'?[()=>false,null]:[()=>EM,null]},
un=()=>{const t=T[P];if(t=='-'||t=='+'){P++;const a=un(),f=a[0];return[t=='+'?f:()=>{const x=tn(f());return ie(x)?x:x==0?0:-x},null]}return pr()},
pc=()=>{let a=un();while(T[P]=='%'){P++;const f=a[0];a=[()=>{const x=tn(f());return ie(x)?x:x/100},null]}return a},
pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),ct=bn(sm,['&']),cm=bn(ct,['=','<>','<','>','<=','>=']),
parse=s=>{T=tk(s);P=0;G=[];const e=cm();return[e[0],G]},
cv=(c,r)=>{const k=r*32+c,x=C.get(k);if(!x)return null;if(!x[0])return x[1];if(Y.has(k))return er('#CIRC!');if(x[2]===undefined){const v=x[1]();x[2]=v==null?0:v}return x[2]},
co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},
nums=as=>{const o=[];for(const a of as){const q=a[1];if(q)for(const v of co(q)){if(ie(v))return v;if(N(v))o.push(v)}else{const v=tn(a[0]());if(ie(v))return v;o.push(v)}}return o},
lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x==null||ie(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
bin=(o,a,b)=>{if(o=='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t}if('+-*/^'.includes(o)){const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;if(o=='/')return y==0?ED:fin(x/y);if(o=='^'){if(x==0&&y==0)return EN;if(x==0&&y<0)return ED;return fin(Math.pow(x,y))}return fin(o=='+'?x+y:o=='-'?x-y:x*y)}if(ie(a))return a;if(ie(b))return b;const q=ord(a,b);return o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0},
vh=as=>{const v=as[0][0]();if(ie(v))return v;if(v==null)return EA;const q=as[1][1];return q?[v,q]:EV},
sd=(as,l)=>{const t=tt(as[0][0]());if(ie(t))return t;const n=as.length==2?wh(tn(as[1][0]())):1;if(ie(n))return n;if(n<0)return EV;return l?t.slice(0,n):n?t.slice(-n):''},
pt=(as,k)=>{let n=tn(as[0][0]());if(ie(n))return n;n|=0;if(n<61||n>2958465)return EN;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
FN={
COUNT:as=>{let n=0;for(const a of as){const q=a[1];if(q){for(const v of co(q))if(N(v))n++}else{const v=a[0]();if(N(v)||B(v)||S(v)&&!ie(tn(v)))n++}}return n},
IF:as=>{const c=tb(as[0][0]());if(ie(c))return c;return c?as[1][0]():as.length==3?as[2][0]():false},
VLOOKUP:as=>{const h=vh(as);if(!Array.isArray(h))return h;const[v,q]=h,c=wh(tn(as[2][0]()));if(ie(c))return c;const p=as.length==4?tb(as[3][0]()):true;if(ie(p))return p;if(c<1)return EV;if(c>q[2]-q[0]+1)return EF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?EA:cv(q[0]+c-1,q[1]+k)},
INDEX:as=>{const q=as[0][1];if(!q)return EV;let w=wh(tn(as[1][0]()));if(ie(w))return w;let c=1;if(as.length==3){c=wh(tn(as[2][0]()));if(ie(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=w;w=1}if(w<1||c<1)return EV;if(w>q[3]-q[1]+1||c>q[2]-q[0]+1)return EF;return cv(q[0]+c-1,q[1]+w-1)},
MATCH:as=>{const h=vh(as);if(!Array.isArray(h))return h;const[v,q]=h;let t=1;if(as.length==3){t=wh(tn(as[2][0]()));if(ie(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return EA;const k=lk(v,co(q),t);return k<0?EA:k+1},
CONCAT:as=>{let s='';for(const a of as){const q=a[1];for(const v of q?co(q):[a[0]()]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
RIGHT:as=>sd(as,0),LEFT:as=>sd(as,1),
LEN:as=>{const t=tt(as[0][0]());return ie(t)?t:t.length},
DATE:as=>{const p=as.map(a=>wh(tn(a[0]())));for(const x of p)if(ie(x))return x;if(p[0]<1900||p[0]>9999)return EN;const mm=p[0]*12+p[1]-1,y=mm/12|0,s=Date.UTC(y,mm-y*12,1)/864e5+p[2]+25568;return s<61||s>2958465?EN:s},
YEAR:as=>pt(as,0),MONTH:as=>pt(as,1),DAY:as=>pt(as,2)},
fv=v=>ie(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):v==null?'0':String(v),
solve=text=>{C=new Map();const F=[];for(const line of text.split('\n')){if(!line)continue;const t=line.indexOf('\t'),s=line.slice(t+1),ref=line.slice(0,t),[c,r]=cr(ref);if(s[0]=='='){const[f,g]=parse(s.slice(1));C.set(r*32+c,[1,f,undefined]);F.push([ref,c,r,g])}else C.set(r*32+c,[0,s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s])}
const fk=F.map(f=>f[2]*32+f[1]),D=new Map();for(let i=0;i<F.length;i++){const st=new Set();for(const n of F[i][3]){if(n.length==2){const t=n[1]*32+n[0];if(C.get(t)?.[0])st.add(t)}else for(const g of fk)if(g%32>=n[0]&&(g/32|0)>=n[1]&&g%32<=n[2]&&(g/32|0)<=n[3])st.add(g)}D.set(fk[i],st)}
Y=new Set();for(const k of fk){const sn=new Set(),st=[...D.get(k)];while(st.length){const x=st.pop();if(x==k){Y.add(k);break}if(!sn.has(x)){sn.add(x);for(const y of D.get(x))st.push(y)}}}
let o='';for(const[ref,c,r]of F)o+=ref+'\t'+fv(cv(c,r))+'\n';return o};
for(const[k,m]of Object.entries({SUM:0,AVERAGE:1,MIN:2,MAX:3}))FN[k]=as=>{const x=nums(as);if(ie(x))return x;if(m>1)return x.length?Math[m==2?'min':'max'](...x):0;let s=0;for(const v of x)s+=v;return m?x.length?fin(s/x.length):ED:fin(s)};
for(let i=1;i<11;i++){const id='i'+('00'+i).slice(-3),o=solve(F.readFileSync('/input/'+id+'/workbook.txt','utf8'));F.mkdirSync('/output/'+id,{recursive:true});F.writeFileSync('/output/'+id+'/values.txt',o)}
