import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Er=c=>({e:c});
const fin=v=>{if(!isFinite(v))throw Er('#NUM!');return v};
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const NP=o=>Object.assign(Object.create(null),o);
const PR=NP({'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5});
function N(v){if(v==null)return 0;if(typeof v!='string')return+v;const s=v.trim();if(!NR.test(s))throw Er('#VALUE!');return+s.replace('%','')/(s.endsWith('%')?100:1)}
const S=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
function B(v){if(typeof v!='string')return!!v;const s=v.toLowerCase();if(s=='true'||s=='false')return s=='true';throw Er('#VALUE!')}
const TK=/"(""|[^"])*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d*\.?\d+|<=|>=|<>|\S/g;
const RC=(a,f)=>{if(a[0]=='r')return f(a[1],a[2]);for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)f(c,r)};
function P(s,RS){const T=s.match(TK)||[];p=0;const Z=['n',0];const isR=t=>/^\$?[A-Za-z]\$?\d/.test(t);const rf=t=>{const m=t.replace(/\$/g,'');return['r',m.charCodeAt(0)&31,+m.slice(1)]};
function ex(m){let l=un();for(;;){const t=T[p],q=PR[t];if(!q||q<m)break;p++;l=['o',t,l,ex(q+1)]}return l}
function un(){const t=T[p];if(t=='-'||t=='+'){p++;return['o',t,Z,un()]}let v=pr();while(T[p]=='%'){p++;v=['o','/',v,['n',100]]}return v}
function pr(){const t=T[p];if(!t)return['n',0];if(t[0]=='"'){p++;return['s',t.slice(1,-1).replace(/""/g,'"')]}if(isR(t)){p++;const a=rf(t);if(T[p]==':'){p++;const u=T[p];if(isR(u)){p++;const b=rf(u),R=['R',Math.min(a[1],b[1]),Math.min(a[2],b[2]),Math.max(a[1],b[1]),Math.max(a[2],b[2])];RC(R,(c,r)=>RS.push(c*1000+r));return R}}RS.push(a[1]*1000+a[2]);return a}if(/[\d.]/.test(t[0])){p++;return['n',+t]}if(t=='('){p++;const v=ex(0);if(T[p]==')')p++;v.p=1;return v}if(/[A-Za-z]/.test(t[0])){p++;const w=t.toUpperCase();if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(T[p]=='('){p++;const a=[];for(;T[p]!=')';){a.push(ex(0));if(T[p]!=',')break;p++}if(T[p]==')')p++;return['c',w,a]}return['w',w]}p++;return['n',0]}
return ex(0)}
let G,D,RE,p;
function V(k){const c=G.get(k);if(!Array.isArray(c))return c??null;if(D[k]==2)throw Er('#CIRC!');const z=ev(c);G.set(k,z);return z}
const SV=k=>{try{return V(k)}catch(e){return e?.e?e:Er('#VALUE!')}};
const zv=(v,t)=>v==null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
function cv(o,l,r){l=zv(l,r);r=zv(r,l);const a=typeof l,b=typeof r;let c;if(a!=b)c=a=='number'||a=='string'&&b=='boolean'?-1:1;else if(a=='number')c=(l>r)-(l<r);else if(a=='string'){const x=l.toLowerCase(),y=r.toLowerCase();c=(x>y)-(x<y)}else c=l-r;return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const isR=a=>!a.p&&(a[0]=='r'||a[0]=='R');
function CS(a){const o=[];RC(a,(c,r)=>o.push(SV(c*1000+r)));return o}
function SH(a){return a[0]=='r'?[1,1]:[a[4]-a[2]+1,a[3]-a[1]+1]}
function LK(v,l,t,s){let z=-1;for(let i=0,r=0;i<l.length;i+=s,r++){const c=l[i];if(c==null||c?.e||typeof c!=typeof v)continue;if(t==0){if(cv('=',c,v))return r;continue}if(cv('=',c,v)||(t==1?cv('<',c,v):cv('>',c,v)))z=r;else break}return z}
const num=x=>Math.trunc(N(ev(x)));
function A(a,m){const ns=[];for(const x of a){if(isR(x))for(const v of CS(x)){if(v?.e)throw v;if(typeof v=='number')ns.push(v)}else ns.push(N(ev(x)))}if(m<2){let s=0;for(const x of ns)s+=x;fin(s);if(m==0)return s;if(!ns.length)throw Er('#DIV/0!');return s/ns.length}return ns.length?m==2?Math.min(...ns):Math.max(...ns):0}
function K(a){let n=0;for(const x of a){if(isR(x)){for(const v of CS(x))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v.trim()))n++}return n}
function J(a){return B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false}
function VL(a){const v=ev(a[0]);if(v==null)throw Er('#N/A');const t=a[1];if(!isR(t))throw Er('#VALUE!');const c=num(a[2]);const ap=a.length==4?B(ev(a[3])):true;const h=SH(t);if(c<1||c>h[1])throw Er(c<1?'#VALUE!':'#REF!');const all=CS(t);const p=LK(v,all,ap?1:0,h[1]);if(p<0)throw Er('#N/A');const z=all[p*h[1]+c-1];if(z?.e)throw z;return z}
function IX(a){const t=a[0];if(!isR(t))throw Er('#VALUE!');const h=SH(t);let r=num(a[1]),c=a.length==2?1:num(a[2]);if(a.length==2&&h[0]==1&&h[1]>1){c=r;r=1}if(r<1||c<1||r>h[0]||c>h[1])throw Er(r<1||c<1?'#VALUE!':'#REF!');const z=CS(t)[(r-1)*h[1]+c-1];if(z?.e)throw z;return z}
function MT(a){const v=ev(a[0]);if(v==null)throw Er('#N/A');const t=a[1];if(!isR(t))throw Er('#VALUE!');const ty=a.length==3?Math.sign(num(a[2])):1;const h=SH(t);if(h[0]>1&&h[1]>1)throw Er('#N/A');const p=LK(v,CS(t),ty,1);if(p<0)throw Er('#N/A');return p+1}
function CC(a){let s='';for(const x of a){if(isR(x))for(const v of CS(x)){if(v?.e)throw v;s+=S(v)}else s+=S(ev(x))}return s}
function LR(a,r){const t=S(ev(a[0]));const n=a.length==2?num(a[1]):1;if(n<0)throw Er('#VALUE!');return r?n>=t.length?t:t.slice(t.length-n):t.slice(0,n)}
function LN(a){return S(ev(a[0])).length}
function DT(a){const[y,m,d]=a.map(num);if(y<1900||y>9999)throw Er('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;if(s!=s||s<61||s>2958465)throw Er('#NUM!');return s}
function YD(a,w){const s=Math.floor(N(ev(a[0])));if(s<61||s>2958465)throw Er('#NUM!');const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w]}
const F=NP({SUM:a=>A(a,0),AVERAGE:a=>A(a,1),MIN:a=>A(a,2),MAX:a=>A(a,3),COUNT:K,IF:J,VLOOKUP:VL,INDEX:IX,MATCH:MT,CONCAT:CC,LEFT:a=>LR(a,0),RIGHT:a=>LR(a,1),LEN:LN,DATE:DT,YEAR:a=>YD(a,0),MONTH:a=>YD(a,1),DAY:a=>YD(a,2)});
function ev(n){const t=n[0];if('nsb'.includes(t))return n[1];if(t=='w')throw Er('#NAME?');if(t=='r')return V(n[1]*1000+n[2]);if(t=='R')throw Er('#VALUE!');if(t=='c'){const f=F[n[1]];if(!f)throw Er('#NAME?');const a=n[2];if(!a.length)throw Er('#VALUE!');return f(a)}const l=ev(n[2]),r=ev(n[3]),o=n[1];if(o=='&')return S(l)+S(r);if(PR[o]==1)return cv(o,l,r);const a=N(l),b=N(r);if(o=='^'){if(a==0&&b<=0)throw Er(b==0?'#NUM!':'#DIV/0!');return fin(a**b)}if(o=='/'&&b==0)throw Er('#DIV/0!');return fin(o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:a/b)}
function cyc(){D={};const dfs=(k,st)=>{if(D[k])return;let i=st.indexOf(k);if(i+1){for(;i<st.length;)D[st[i++]]=2;return}st.push(k);for(const r of RE[k])if(Array.isArray(G.get(r)))dfs(r,st);st.pop();D[k]=D[k]||1};for(const k in RE)dfs(+k,[])}
for(const id of readdirSync(I)){const wb=readFileSync(I+'/'+id+'/workbook.txt','utf8');G=new Map();RE={};const fk=[];for(const line of wb.split('\n'))if(line){const[ref,c]=line.split('\t'),k=(ref.charCodeAt(0)-64)*1000+ +ref.slice(1);if(c[0]=='='){const rs=[];G.set(k,P(c.slice(1),rs));RE[k]=rs;fk.push(k)}else G.set(k,c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:+c==+c&&c?+c:c)}cyc();const O2=O+'/'+id;mkdirSync(O2,{recursive:true});let o='';for(const k of fk)o+=String.fromCharCode(64+k/1000|0)+k%1000+'\t'+(v=>v==null?'0':v.e||(typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'))(SV(k))+'\n';writeFileSync(O2+'/values.txt',o)}
