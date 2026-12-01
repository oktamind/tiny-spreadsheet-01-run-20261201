import{mkdirSync,readdirSync,readFileSync,writeFileSync}from"node:fs";
const EC={D:"#DIV/0!",V:"#VALUE!",R:"#REF!",N:"#NAME?",A:"#N/A",U:"#NUM!",C:"#CIRC!"};
const er=c=>({e:EC[c]}),ie=v=>v?.e,EP=-2209161600000;
const TK=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z][1-9]\d*(?::[A-Z][1-9]\d*)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P=s=>{
s=s.replaceAll("$","");
const t=[];TK.lastIndex=0;let m;
while(m=TK.exec(s))t.push(m);
let i=0;
const o=v=>t[i]&&t[i][5]==v;
const b=(n,a)=>()=>{let r=n();while(t[i]&&a.includes(t[i][5]))r=["b",t[i++][5],r,n()];return r};
const q=()=>{
const n=t[i++];
if(n[1])return["l",+n[1]];
if(n[2])return["l",n[2].slice(1,-1).replaceAll('""','"')];
if(n[3]){const s=n[3].split(":"),A=at(s[0]);if(s.length<2)return["r",A[0],A[1],A[0],A[1]];const B=at(s[1]);return["g",A[0],A[1],B[0],B[1]]}
if(n[4]){const w=n[4];if(o("(")){i++;const a=[];while(!o(")"))a.push(c()),o(",")&&i++;i++;return["f",w,a]}return["m",w]}
const y=c();i++;return y;
};
const u=()=>{let a=o("-")||o("+")?["n",t[i++][5],u()]:q();while(o("%")){i++;a=["n","%",a]}return a};
const c=b(b(b(b(b(u,"^"),"*/"),"+-"),"&"),"<=<>=");
return c();
};
const W=s=>{
const M={},O=[];
for(const l of s.split("\n")){
if(!l)continue;
const[p,v]=l.split("\t"),[c,w]=at(p),x={c,r:w};
if(v[0]=="="){x.a=P(v.slice(1));O.push(p)}
else x.v=v[0]=="'"?v.slice(1):{TRUE:!0,FALSE:!1}[v]??(/^-?[\d.]+$/.test(v)?+v:v);
M[w*32+c]=x;
}
const V=new Set();
const G=(c,r)=>{
const x=M[r*32+c];
return!x?null:!x.a?x.v:V.has(x)?er("C"):x.v??(V.add(x),x.v=J(x.a)??0,V.delete(x),x.v);
};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>v===+v?v:v===null?0:ie(v)?v:v===!!v?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:er("V");
const T=v=>typeof v=="string"?v:v===null?"":ie(v)?v:v===!!v?v?"TRUE":"FALSE":""+(+v.toPrecision(15)||0);
const B=v=>{if(v===!!v||ie(v))return v;return v===null?!1:v===+v?v!=0:{TRUE:!0,FALSE:!1}[v]??er("V")};
const rk=v=>v===+v?0:typeof v=="string"?1:2;
const C=(a,b)=>{
a=a===null?[0,"",!1][rk(b)]:a;b=b===null?[0,"",!1][rk(a)]:b;
const x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return(a>b)-(a<b);
};
const R=n=>n[0]=="g"||n[0]=="r"?n.slice(1):null;
const L=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++){if(V.has(M[r*32+c]))return[er("C")];o.push(G(c,r))}return o};
const U=a=>{const o=[];for(const x of a){const q=R(x);for(const v of q?L(q):[N(J(x))]){if(ie(v))return v;v===+v&&o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1,k=-1;const w=rk(v);for(const x of l){k++;if(ie(x)||rk(x)!=w)continue;const o=C(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}return f};
const H=v=>v?.e?v:Math.trunc(v);
const I=a=>H(N(J(a)));
const ac=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{
if(ac(a,1,2))return er("V");
const t=T(J(a[0]));if(ie(t))return t;
const n=a.length==2?I(a[1]):1;if(ie(n))return n;
if(n<0)return er("V");
return l?t.slice(0,n):n==0?"":t.slice(-n);
};
const pt=(a,k)=>{
if(ac(a,1,1))return er("V");
let n=I(a[0]);if(ie(n))return n;
if(n<61||n>2958465)return er("U");
const d=new Date(EP+n*864e5);
return d["getUTC"+["FullYear","Month","Date"][k]]()+(k==1);
};
const ck=a=>{
const v=J(a[0]);if(ie(v))return v;
if(v===null)return er("A");
const q=R(a[1]);return!q?er("V"):{q,v};
};
const ag=(a,k)=>{
const x=U(a);if(ie(x))return x;
if(k<2){const s=x.reduce((s,v)=>s+v,0);return k?x.length?s/x.length:er("D"):s}
return x.length?Math[k<3?"min":"max"](...x):0;
};
const FN={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let w=0;for(const x of a){const q=R(x);for(const v of q?L(q):[J(x)])w+=v===+v||!q&&(v===!!v||typeof v=="string"&&!ie(N(v)))}return w},
IF:a=>{
if(ac(a,2,3))return er("V");
const c=B(J(a[0]));if(ie(c))return c;
return c?J(a[1]):a.length==3?J(a[2]):!1;
},
VLOOKUP:a=>{
if(ac(a,3,4))return er("V");
const w=ck(a);if(ie(w))return w;
const q=w.q,c=I(a[2]);if(ie(c))return c;
const p=a.length==4?B(J(a[3])):!0;if(ie(p))return p;
if(c<1)return er("V");
if(c>q[2]-q[0]+1)return er("R");
const k=K(w.v,L([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?er("A"):G(q[0]+c-1,q[1]+k);
},
INDEX:a=>{
if(ac(a,2,3))return er("V");
const q=R(a[0]);if(!q)return er("V");
let r=I(a[1]),c=a.length==3?I(a[2]):1;
if(ie(r))return r;if(ie(c))return c;
if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return er("V");
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return er("R");
return G(q[0]+c-1,q[1]+r-1);
},
MATCH:a=>{
if(ac(a,2,3))return er("V");
const w=ck(a);if(ie(w))return w;
let t=a.length==3?I(a[2]):1;if(ie(t))return t;t=Math.sign(t);
if(w.q[1]!=w.q[3]&&w.q[0]!=w.q[2])return er("A");
const k=K(w.v,L(w.q),t);
return k<0?er("A"):k+1;
},
CONCAT:a=>{let s="";for(const x of a){const q=R(x);for(const v of q?L(q):[J(x)]){if(ie(v))return v;s+=T(v)}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))return er("V");const t=T(J(a[0]));return ie(t)?t:t.length},
DATE:a=>{
if(ac(a,3,3))return er("V");
const p=a.map(x=>I(x)),e=p.find(ie);if(e)return e;
if(p[0]<1900||p[0]>9999)return er("U");
const mo=p[0]*12+p[1]-1,y=mo/12|0,s=(new Date(0).setUTCFullYear(y,mo-y*12,1)-EP)/864e5+p[2]-1;
if(s<61||s>2958465)return er("U");
return s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)
};
function J(n){
switch(n[0]){
case"l":return n[1];
case"r":return G(n[1],n[2]);
case"g":return er("V");
case"m":return n[1]=="TRUE"?!0:n[1]=="FALSE"?!1:er("N");
case"n":{const v=J(n[2]);if(n[1]=="+")return v;const x=N(v);return ie(x)?x:n[1]=="%"?x/100:-x||0}
case"f":{const f=FN[n[1]];return f?f(n[2]):er("N")}
case"b":{
const o=n[1],a=J(n[2]),b=J(n[3]);
if(o=="&"){if(ie(a))return a;if(ie(b))return b;return T(a)+T(b)}
if(!"+-*/^".includes(o)){if(ie(a))return a;if(ie(b))return b;const c=C(a,b);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}
const x=N(a);if(ie(x))return x;
const y=N(b);if(ie(y))return y;
if(o=="^"){if(!x)return y?y<0?er("D"):0:er("U");const p=x**y;return p!=p?er("U"):p}
return{"+":x+y,"-":x-y,"*":x*y,"/":y==0?er("D"):x/y}[o];
}
}
}
const fm=v=>ie(v)?v.e:v===!!v?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+(v||0);
return O.map(r=>{const[c,w]=at(r);return r+"\t"+fm(G(c,w))+"\n"}).join("");
};
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OUT="/output"}=process.env;
for(const id of readdirSync(IN)){
const o=OUT+"/"+id;
mkdirSync(o,{recursive:true});
writeFileSync(o+"/values.txt",W(readFileSync(IN+"/"+id+"/workbook.txt","utf8")));
}
