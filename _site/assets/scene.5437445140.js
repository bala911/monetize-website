(()=>{var Vl=0,S0=1,Gl=2;var fr=1,ql=2,bs=3,Ai=0,on=1,fn=2,si=0,As=1,Bi=2,b0=3,A0=4,Wl=5;var zi=100,Xl=101,Yl=102,Zl=103,Ql=104,Jl=200,$l=201,Kl=202,jl=203,E0=204,T0=205,tc=206,ec=207,nc=208,ic=209,sc=210,rc=211,ac=212,oc=213,lc=214,fa=0,da=1,pa=2,cs=3,ma=4,ga=5,Ma=6,_a=7,w0=0,cc=1,hc=2,Hn=0,dr=1,pr=2,mr=3,Hi=4,gr=5,Mr=6,_r=7;var R0=300,Vi=301,Es=302,Va=303,Ga=304,xa=1e3,Un=1001,ya=1002,Ye=1003,uc=1004;var xr=1005;var an=1006,qa=1007;var ri=1008;var dn=1009,C0=1010,P0=1011,Ts=1012,Wa=1013,kn=1014,bn=1015,Be=1016,Xa=1017,Ya=1018,Gi=1020,I0=35902,F0=35899,k0=1021,L0=1022,Ln=1023,ti=1026,ai=1027,Za=1028,Qa=1029,Ei=1030,Ja=1031;var $a=1033,yr=33776,vr=33777,Sr=33778,br=33779,Ka=35840,ja=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,Ar=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,Mo=37816,_o=37817,xo=37818,yo=37819,vo=37820,So=37821,bo=36492,Ao=36494,Eo=36495,To=36283,wo=36284,Er=36285,Ro=36286;var Ys=2300,va=2301,ca=2302,p0=2303,m0=2400,g0=2401,M0=2402;var fc=3200;var Co=0,dc=1,oi="",Je="srgb",Zs="srgb-linear",Qs="linear",me="srgb";var ha=7680;var pc=519,mc=512,gc=513,Mc=514,N0=515,_c=516,xc=517,D0=518,U0=519,yc=35044;var O0="300 es",yn=2e3,hs=2001;function mh(h){for(let t=h.length-1;t>=0;--t)if(h[t]>=65535)return!0;return!1}function gh(h){return ArrayBuffer.isView(h)&&!(h instanceof DataView)}function us(h){return document.createElementNS("http://www.w3.org/1999/xhtml",h)}function vc(){let h=us("canvas");return h.style.display="block",h}var dl={},fs=null;function B0(...h){let t="THREE."+h.shift();fs?fs("log",t,...h):console.log(t,...h)}function Sc(h){let t=h[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=h[1];i&&i.isStackTrace?h[0]+=" "+i.getLocation():h[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return h}function ee(...h){h=Sc(h);let t="THREE."+h.shift();if(fs)fs("warn",t,...h);else{let i=h[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...h)}}function re(...h){h=Sc(h);let t="THREE."+h.shift();if(fs)fs("error",t,...h);else{let i=h[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...h)}}function qs(...h){let t=h.join(" ");t in dl||(dl[t]=!0,ee(...h))}function bc(h,t,i){return new Promise(function(o,f){function M(){switch(h.clientWaitSync(t,h.SYNC_FLUSH_COMMANDS_BIT,0)){case h.WAIT_FAILED:f();break;case h.TIMEOUT_EXPIRED:setTimeout(M,i);break;default:o()}}setTimeout(M,i)})}var Ac={[fa]:fa,[pa]:Ma,[ma]:ma,[cs]:ga,[da]:da,[Ma]:pa,[_a]:_a,[ga]:cs},On=class{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[t]===void 0&&(o[t]=[]),o[t].indexOf(i)===-1&&o[t].push(i)}hasEventListener(t,i){let o=this._listeners;return o===void 0?!1:o[t]!==void 0&&o[t].indexOf(i)!==-1}removeEventListener(t,i){let o=this._listeners;if(o===void 0)return;let f=o[t];if(f!==void 0){let M=f.indexOf(i);M!==-1&&f.splice(M,1)}}dispatchEvent(t){let i=this._listeners;if(i===void 0)return;let o=i[t.type];if(o!==void 0){t.target=this;let f=o.slice(0);for(let M=0,y=f.length;M<y;M++)f[M].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pl=1234567,Ws=Math.PI/180,ds=180/Math.PI;function ws(){let h=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return($e[h&255]+$e[h>>8&255]+$e[h>>16&255]+$e[h>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[i&63|128]+$e[i>>8&255]+"-"+$e[i>>16&255]+$e[i>>24&255]+$e[o&255]+$e[o>>8&255]+$e[o>>16&255]+$e[o>>24&255]).toLowerCase()}function de(h,t,i){return Math.max(t,Math.min(i,h))}function z0(h,t){return(h%t+t)%t}function Mh(h,t,i,o,f){return o+(h-t)*(f-o)/(i-t)}function _h(h,t,i){return h!==t?(i-h)/(t-h):0}function Xs(h,t,i){return(1-i)*h+i*t}function xh(h,t,i,o){return Xs(h,t,1-Math.exp(-i*o))}function yh(h,t=1){return t-Math.abs(z0(h,t*2)-t)}function vh(h,t,i){return h<=t?0:h>=i?1:(h=(h-t)/(i-t),h*h*(3-2*h))}function Sh(h,t,i){return h<=t?0:h>=i?1:(h=(h-t)/(i-t),h*h*h*(h*(h*6-15)+10))}function bh(h,t){return h+Math.floor(Math.random()*(t-h+1))}function Ah(h,t){return h+Math.random()*(t-h)}function Eh(h){return h*(.5-Math.random())}function Th(h){h!==void 0&&(pl=h);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wh(h){return h*Ws}function Rh(h){return h*ds}function Ch(h){return h>0&&Number.isInteger(h)&&2**Math.round(Math.log2(h))===h}function Ph(h){return Math.pow(2,Math.ceil(Math.log(h)/Math.LN2))}function H0(h){return Math.pow(2,Math.floor(Math.log(h)/Math.LN2))}function Ih(h,t,i,o,f){let M=Math.cos,y=Math.sin,b=M(i/2),E=y(i/2),A=M((t+o)/2),C=y((t+o)/2),L=M((t-o)/2),P=y((t-o)/2),F=M((o-t)/2),H=y((o-t)/2);switch(f){case"XYX":h.set(b*C,E*L,E*P,b*A);break;case"YZY":h.set(E*P,b*C,E*L,b*A);break;case"ZXZ":h.set(E*L,E*P,b*C,b*A);break;case"XZX":h.set(b*C,E*H,E*F,b*A);break;case"YXY":h.set(E*F,b*C,E*H,b*A);break;case"ZYZ":h.set(E*H,E*F,b*C,b*A);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+f)}}function V0(h){switch(h.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ec(h,t){if(t.constructor===Float32Array)return h;let i=V0(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(h/i,-1)}function Tc(h,t){if(t.constructor===Float32Array)return h;let i=V0(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(h*i)}var G0={DEG2RAD:Ws,RAD2DEG:ds,generateUUID:ws,clamp:de,euclideanModulo:z0,mapLinear:Mh,inverseLerp:_h,lerp:Xs,damp:xh,pingpong:yh,smoothstep:vh,smootherstep:Sh,randInt:bh,randFloat:Ah,randFloatSpread:Eh,seededRandom:Th,degToRad:wh,radToDeg:Rh,isPowerOfTwo:Ch,ceilPowerOfTwo:Ph,floorPowerOfTwo:H0,setQuaternionFromProperEuler:Ih,normalize:Tc,denormalize:Ec},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,o=this.y,f=t.elements;return this.x=f[0]*i+f[3]*o+f[6],this.y=f[1]*i+f[4]*o+f[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=de(this.x,t.x,i.x),this.y=de(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=de(this.x,t,i),this.y=de(this.y,t,i),this}clampLength(t,i){let o=this.length();return this.divideScalar(o||1).multiplyScalar(de(o,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let o=this.dot(t)/i;return Math.acos(de(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,o=this.y-t.y;return i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,o){return this.x=t.x+(i.x-t.x)*o,this.y=t.y+(i.y-t.y)*o,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let o=Math.cos(i),f=Math.sin(i),M=this.x-t.x,y=this.y-t.y;return this.x=M*o-y*f+t.x,this.y=M*f+y*o+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class{constructor(t=0,i=0,o=0,f=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=o,this._w=f}static slerpFlat(t,i,o,f,M,y,b){let E=o[f+0],A=o[f+1],C=o[f+2],L=o[f+3],P=M[y+0],F=M[y+1],H=M[y+2],X=M[y+3];if(L!==X||E!==P||A!==F||C!==H){let N=E*P+A*F+C*H+L*X;N<0&&(P=-P,F=-F,H=-H,X=-X,N=-N);let k=1-b;if(N<.9995){let B=Math.acos(N),G=Math.sin(B);k=Math.sin(k*B)/G,b=Math.sin(b*B)/G,E=E*k+P*b,A=A*k+F*b,C=C*k+H*b,L=L*k+X*b}else{E=E*k+P*b,A=A*k+F*b,C=C*k+H*b,L=L*k+X*b;let B=1/Math.sqrt(E*E+A*A+C*C+L*L);E*=B,A*=B,C*=B,L*=B}}t[i]=E,t[i+1]=A,t[i+2]=C,t[i+3]=L}static multiplyQuaternionsFlat(t,i,o,f,M,y){let b=o[f],E=o[f+1],A=o[f+2],C=o[f+3],L=M[y],P=M[y+1],F=M[y+2],H=M[y+3];return t[i]=b*H+C*L+E*F-A*P,t[i+1]=E*H+C*P+A*L-b*F,t[i+2]=A*H+C*F+b*P-E*L,t[i+3]=C*H-b*L-E*P-A*F,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,o,f){return this._x=t,this._y=i,this._z=o,this._w=f,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let o=t._x,f=t._y,M=t._z,y=t._order,b=Math.cos,E=Math.sin,A=b(o/2),C=b(f/2),L=b(M/2),P=E(o/2),F=E(f/2),H=E(M/2);switch(y){case"XYZ":this._x=P*C*L+A*F*H,this._y=A*F*L-P*C*H,this._z=A*C*H+P*F*L,this._w=A*C*L-P*F*H;break;case"YXZ":this._x=P*C*L+A*F*H,this._y=A*F*L-P*C*H,this._z=A*C*H-P*F*L,this._w=A*C*L+P*F*H;break;case"ZXY":this._x=P*C*L-A*F*H,this._y=A*F*L+P*C*H,this._z=A*C*H+P*F*L,this._w=A*C*L-P*F*H;break;case"ZYX":this._x=P*C*L-A*F*H,this._y=A*F*L+P*C*H,this._z=A*C*H-P*F*L,this._w=A*C*L+P*F*H;break;case"YZX":this._x=P*C*L+A*F*H,this._y=A*F*L+P*C*H,this._z=A*C*H-P*F*L,this._w=A*C*L-P*F*H;break;case"XZY":this._x=P*C*L-A*F*H,this._y=A*F*L-P*C*H,this._z=A*C*H+P*F*L,this._w=A*C*L+P*F*H;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+y)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){let o=i/2,f=Math.sin(o);return this._x=t.x*f,this._y=t.y*f,this._z=t.z*f,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,o=i[0],f=i[4],M=i[8],y=i[1],b=i[5],E=i[9],A=i[2],C=i[6],L=i[10],P=o+b+L;if(P>0){let F=.5/Math.sqrt(P+1);this._w=.25/F,this._x=(C-E)*F,this._y=(M-A)*F,this._z=(y-f)*F}else if(o>b&&o>L){let F=2*Math.sqrt(1+o-b-L);this._w=(C-E)/F,this._x=.25*F,this._y=(f+y)/F,this._z=(M+A)/F}else if(b>L){let F=2*Math.sqrt(1+b-o-L);this._w=(M-A)/F,this._x=(f+y)/F,this._y=.25*F,this._z=(E+C)/F}else{let F=2*Math.sqrt(1+L-o-b);this._w=(y-f)/F,this._x=(M+A)/F,this._y=(E+C)/F,this._z=.25*F}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let o=t.dot(i)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,i){let o=this.angleTo(t);if(o===0)return this;let f=Math.min(1,i/o);return this.slerp(t,f),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let o=t._x,f=t._y,M=t._z,y=t._w,b=i._x,E=i._y,A=i._z,C=i._w;return this._x=o*C+y*b+f*A-M*E,this._y=f*C+y*E+M*b-o*A,this._z=M*C+y*A+o*E-f*b,this._w=y*C-o*b-f*E-M*A,this._onChangeCallback(),this}slerp(t,i){let o=t._x,f=t._y,M=t._z,y=t._w,b=this.dot(t);b<0&&(o=-o,f=-f,M=-M,y=-y,b=-b);let E=1-i;if(b<.9995){let A=Math.acos(b),C=Math.sin(A);E=Math.sin(E*A)/C,i=Math.sin(i*A)/C,this._x=this._x*E+o*i,this._y=this._y*E+f*i,this._z=this._z*E+M*i,this._w=this._w*E+y*i,this._onChangeCallback()}else this._x=this._x*E+o*i,this._y=this._y*E+f*i,this._z=this._z*E+M*i,this._w=this._w*E+y*i,this.normalize();return this}slerpQuaternions(t,i,o){return this.copy(t).slerp(i,o)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),o=Math.random(),f=Math.sqrt(1-o),M=Math.sqrt(o);return this.set(f*Math.sin(t),f*Math.cos(t),M*Math.sin(i),M*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class{static{this.prototype.isVector3=!0}constructor(t=0,i=0,o=0){this.x=t,this.y=i,this.z=o}set(t,i,o){return o===void 0&&(o=this.z),this.x=t,this.y=i,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(ml.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,o=this.y,f=this.z,M=t.elements;return this.x=M[0]*i+M[3]*o+M[6]*f,this.y=M[1]*i+M[4]*o+M[7]*f,this.z=M[2]*i+M[5]*o+M[8]*f,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,o=this.y,f=this.z,M=t.elements,y=1/(M[3]*i+M[7]*o+M[11]*f+M[15]);return this.x=(M[0]*i+M[4]*o+M[8]*f+M[12])*y,this.y=(M[1]*i+M[5]*o+M[9]*f+M[13])*y,this.z=(M[2]*i+M[6]*o+M[10]*f+M[14])*y,this}applyQuaternion(t){let i=this.x,o=this.y,f=this.z,M=t.x,y=t.y,b=t.z,E=t.w,A=2*(y*f-b*o),C=2*(b*i-M*f),L=2*(M*o-y*i);return this.x=i+E*A+y*L-b*C,this.y=o+E*C+b*A-M*L,this.z=f+E*L+M*C-y*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,o=this.y,f=this.z,M=t.elements;return this.x=M[0]*i+M[4]*o+M[8]*f,this.y=M[1]*i+M[5]*o+M[9]*f,this.z=M[2]*i+M[6]*o+M[10]*f,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=de(this.x,t.x,i.x),this.y=de(this.y,t.y,i.y),this.z=de(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=de(this.x,t,i),this.y=de(this.y,t,i),this.z=de(this.z,t,i),this}clampLength(t,i){let o=this.length();return this.divideScalar(o||1).multiplyScalar(de(o,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,o){return this.x=t.x+(i.x-t.x)*o,this.y=t.y+(i.y-t.y)*o,this.z=t.z+(i.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let o=t.x,f=t.y,M=t.z,y=i.x,b=i.y,E=i.z;return this.x=f*E-M*b,this.y=M*y-o*E,this.z=o*b-f*y,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let o=t.dot(this)/i;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let o=this.dot(t)/i;return Math.acos(de(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,o=this.y-t.y,f=this.z-t.z;return i*i+o*o+f*f}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,o){let f=Math.sin(i)*t;return this.x=f*Math.sin(o),this.y=Math.cos(i)*t,this.z=f*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,o){return this.x=t*Math.sin(i),this.y=o,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),f=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=o,this.z=f,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,o=Math.sqrt(1-i*i);return this.x=o*Math.cos(t),this.y=i,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zo=new at,ml=new Ee,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,i,o,f,M,y,b,E,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,o,f,M,y,b,E,A)}set(t,i,o,f,M,y,b,E,A){let C=this.elements;return C[0]=t,C[1]=f,C[2]=b,C[3]=i,C[4]=M,C[5]=E,C[6]=o,C[7]=y,C[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,o=t.elements;return i[0]=o[0],i[1]=o[1],i[2]=o[2],i[3]=o[3],i[4]=o[4],i[5]=o[5],i[6]=o[6],i[7]=o[7],i[8]=o[8],this}extractBasis(t,i,o){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let o=t.elements,f=i.elements,M=this.elements,y=o[0],b=o[3],E=o[6],A=o[1],C=o[4],L=o[7],P=o[2],F=o[5],H=o[8],X=f[0],N=f[3],k=f[6],B=f[1],G=f[4],Z=f[7],tt=f[2],$=f[5],D=f[8];return M[0]=y*X+b*B+E*tt,M[3]=y*N+b*G+E*$,M[6]=y*k+b*Z+E*D,M[1]=A*X+C*B+L*tt,M[4]=A*N+C*G+L*$,M[7]=A*k+C*Z+L*D,M[2]=P*X+F*B+H*tt,M[5]=P*N+F*G+H*$,M[8]=P*k+F*Z+H*D,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],o=t[1],f=t[2],M=t[3],y=t[4],b=t[5],E=t[6],A=t[7],C=t[8];return i*y*C-i*b*A-o*M*C+o*b*E+f*M*A-f*y*E}invert(){let t=this.elements,i=t[0],o=t[1],f=t[2],M=t[3],y=t[4],b=t[5],E=t[6],A=t[7],C=t[8],L=C*y-b*A,P=b*E-C*M,F=A*M-y*E,H=i*L+o*P+f*F;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let X=1/H;return t[0]=L*X,t[1]=(f*A-C*o)*X,t[2]=(b*o-f*y)*X,t[3]=P*X,t[4]=(C*i-f*E)*X,t[5]=(f*M-b*i)*X,t[6]=F*X,t[7]=(o*E-A*i)*X,t[8]=(y*i-o*M)*X,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,o,f,M,y,b){let E=Math.cos(M),A=Math.sin(M);return this.set(o*E,o*A,-o*(E*y+A*b)+y+t,-f*A,f*E,-f*(-A*y+E*b)+b+i,0,0,1),this}scale(t,i){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qo.makeScale(t,i)),this}rotate(t){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qo.makeRotation(-t)),this}translate(t,i){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qo.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),o=Math.sin(t);return this.set(i,-o,0,o,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,o=t.elements;for(let f=0;f<9;f++)if(i[f]!==o[f])return!1;return!0}fromArray(t,i=0){for(let o=0;o<9;o++)this.elements[o]=t[o+i];return this}toArray(t=[],i=0){let o=this.elements;return t[i]=o[0],t[i+1]=o[1],t[i+2]=o[2],t[i+3]=o[3],t[i+4]=o[4],t[i+5]=o[5],t[i+6]=o[6],t[i+7]=o[7],t[i+8]=o[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new oe,gl=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ml=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){let h={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(f,M,y){return this.enabled===!1||M===y||!M||!y||(this.spaces[M].transfer===me&&(f.r=jn(f.r),f.g=jn(f.g),f.b=jn(f.b)),this.spaces[M].primaries!==this.spaces[y].primaries&&(f.applyMatrix3(this.spaces[M].toXYZ),f.applyMatrix3(this.spaces[y].fromXYZ)),this.spaces[y].transfer===me&&(f.r=ls(f.r),f.g=ls(f.g),f.b=ls(f.b))),f},workingToColorSpace:function(f,M){return this.convert(f,this.workingColorSpace,M)},colorSpaceToWorking:function(f,M){return this.convert(f,M,this.workingColorSpace)},getPrimaries:function(f){return this.spaces[f].primaries},getTransfer:function(f){return f===oi?Qs:this.spaces[f].transfer},getToneMappingMode:function(f){return this.spaces[f].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(f,M=this.workingColorSpace){return f.fromArray(this.spaces[M].luminanceCoefficients)},define:function(f){Object.assign(this.spaces,f)},_getMatrix:function(f,M,y){return f.copy(this.spaces[y].fromXYZ).multiply(this.spaces[M].toXYZ)},_getDrawingBufferColorSpace:function(f){return this.spaces[f].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(f=this.workingColorSpace){return this.spaces[f].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],o=[.3127,.329];return h.define({[Zs]:{primaries:t,whitePoint:o,transfer:Qs,toXYZ:gl,fromXYZ:Ml,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:o,transfer:me,toXYZ:gl,fromXYZ:Ml,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),h}var ue=Fh();function jn(h){return h<.04045?h*.0773993808:Math.pow(h*.9478672986+.0521327014,2.4)}function ls(h){return h<.0031308?h*12.92:1.055*Math.pow(h,.41666)-.055}var Yi,Sa=class{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let o;if(t instanceof HTMLCanvasElement)o=t;else{Yi===void 0&&(Yi=us("canvas")),Yi.width=t.width,Yi.height=t.height;let f=Yi.getContext("2d");t instanceof ImageData?f.putImageData(t,0,0):f.drawImage(t,0,0,t.width,t.height),o=Yi}return o.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=us("canvas");i.width=t.width,i.height=t.height;let o=i.getContext("2d");o.drawImage(t,0,0,t.width,t.height);let f=o.getImageData(0,0,t.width,t.height),M=f.data;for(let y=0;y<M.length;y++)M[y]=jn(M[y]/255)*255;return o.putImageData(f,0,0),i}else if(t.data){let i=t.data.slice(0);for(let o=0;o<i.length;o++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[o]=Math.floor(jn(i[o]/255)*255):i[o]=jn(i[o]);return{data:i,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kh=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let o={uuid:this.uuid,url:""},f=this.data;if(f!==null){let M;if(Array.isArray(f)){M=[];for(let y=0,b=f.length;y<b;y++)f[y].isDataTexture?M.push(Jo(f[y].image)):M.push(Jo(f[y]))}else M=Jo(f);o.url=M}return i||(t.images[this.uuid]=o),o}};function Jo(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap?Sa.getDataURL(h):h.data?{data:Array.from(h.data),width:h.width,height:h.height,type:h.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Lh=0,$o=new at,tn=class h extends On{constructor(t=h.DEFAULT_IMAGE,i=h.DEFAULT_MAPPING,o=Un,f=Un,M=an,y=ri,b=Ln,E=dn,A=h.DEFAULT_ANISOTROPY,C=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=ws(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=o,this.wrapT=f,this.magFilter=M,this.minFilter=y,this.anisotropy=A,this.format=b,this.internalFormat=null,this.type=E,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=C,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let o=t[i];if(o===void 0){ee(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let f=this[i];if(f===void 0){ee(`Texture.setValues(): property '${i}' does not exist.`);continue}f&&o&&f.isVector2&&o.isVector2||f&&o&&f.isVector3&&o.isVector3||f&&o&&f.isMatrix3&&o.isMatrix3?f.copy(o):this[i]=o}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),i||(t.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==R0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=R0;tn.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,i=0,o=0,f=1){this.x=t,this.y=i,this.z=o,this.w=f}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,o,f){return this.x=t,this.y=i,this.z=o,this.w=f,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,o=this.y,f=this.z,M=this.w,y=t.elements;return this.x=y[0]*i+y[4]*o+y[8]*f+y[12]*M,this.y=y[1]*i+y[5]*o+y[9]*f+y[13]*M,this.z=y[2]*i+y[6]*o+y[10]*f+y[14]*M,this.w=y[3]*i+y[7]*o+y[11]*f+y[15]*M,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,o,f,M,E=t.elements,A=E[0],C=E[4],L=E[8],P=E[1],F=E[5],H=E[9],X=E[2],N=E[6],k=E[10];if(Math.abs(C-P)<.01&&Math.abs(L-X)<.01&&Math.abs(H-N)<.01){if(Math.abs(C+P)<.1&&Math.abs(L+X)<.1&&Math.abs(H+N)<.1&&Math.abs(A+F+k-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let G=(A+1)/2,Z=(F+1)/2,tt=(k+1)/2,$=(C+P)/4,D=(L+X)/4,Y=(H+N)/4;return G>Z&&G>tt?G<.01?(o=0,f=.707106781,M=.707106781):(o=Math.sqrt(G),f=$/o,M=D/o):Z>tt?Z<.01?(o=.707106781,f=0,M=.707106781):(f=Math.sqrt(Z),o=$/f,M=Y/f):tt<.01?(o=.707106781,f=.707106781,M=0):(M=Math.sqrt(tt),o=D/M,f=Y/M),this.set(o,f,M,i),this}let B=Math.sqrt((N-H)*(N-H)+(L-X)*(L-X)+(P-C)*(P-C));return Math.abs(B)<.001&&(B=1),this.x=(N-H)/B,this.y=(L-X)/B,this.z=(P-C)/B,this.w=Math.acos((A+F+k-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=de(this.x,t.x,i.x),this.y=de(this.y,t.y,i.y),this.z=de(this.z,t.z,i.z),this.w=de(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=de(this.x,t,i),this.y=de(this.y,t,i),this.z=de(this.z,t,i),this.w=de(this.w,t,i),this}clampLength(t,i){let o=this.length();return this.divideScalar(o||1).multiplyScalar(de(o,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,o){return this.x=t.x+(i.x-t.x)*o,this.y=t.y+(i.y-t.y)*o,this.z=t.z+(i.z-t.z)*o,this.w=t.w+(i.w-t.w)*o,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends On{constructor(t=1,i=1,o={}){super(),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},o),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=o.depth,this.scissor=new Te(0,0,t,i),this.scissorTest=!1,this.viewport=new Te(0,0,t,i),this.textures=[];let f=o.count;for(let M=0;M<f;M++)this.textures[M]=new tn({width:t,height:i,depth:o.depth}),this.textures[M].isRenderTargetTexture=!0,this.textures[M].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture}_setTextureOptions(t={}){let i={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,o=1){if(this.width!==t||this.height!==i||this.depth!==o){this.width=t,this.height=i,this.depth=o;for(let f=0,M=this.textures.length;f<M;f++)this.textures[f].image.width=t,this.textures[f].image.height=i,this.textures[f].image.depth=o,this.textures[f].isData3DTexture!==!0&&(this.textures[f].isArrayTexture=this.textures[f].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,o=t.textures.length;i<o;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let f=Object.assign({},t.textures[i].image);this.textures[i].source=new ps(f)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends ba{constructor(t=1,i=1,o={}){super(t,i,o),this.isWebGLRenderTarget=!0}},Js=class extends tn{constructor(t=null,i=1,o=1,f=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:o,depth:f},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends tn{constructor(t=null,i=1,o=1,f=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:o,depth:f},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class h{static{this.prototype.isMatrix4=!0}constructor(t,i,o,f,M,y,b,E,A,C,L,P,F,H,X,N){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,o,f,M,y,b,E,A,C,L,P,F,H,X,N)}set(t,i,o,f,M,y,b,E,A,C,L,P,F,H,X,N){let k=this.elements;return k[0]=t,k[4]=i,k[8]=o,k[12]=f,k[1]=M,k[5]=y,k[9]=b,k[13]=E,k[2]=A,k[6]=C,k[10]=L,k[14]=P,k[3]=F,k[7]=H,k[11]=X,k[15]=N,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h().fromArray(this.elements)}copy(t){let i=this.elements,o=t.elements;return i[0]=o[0],i[1]=o[1],i[2]=o[2],i[3]=o[3],i[4]=o[4],i[5]=o[5],i[6]=o[6],i[7]=o[7],i[8]=o[8],i[9]=o[9],i[10]=o[10],i[11]=o[11],i[12]=o[12],i[13]=o[13],i[14]=o[14],i[15]=o[15],this}copyPosition(t){let i=this.elements,o=t.elements;return i[12]=o[12],i[13]=o[13],i[14]=o[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,o){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),o.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this)}makeBasis(t,i,o){return this.set(t.x,i.x,o.x,0,t.y,i.y,o.y,0,t.z,i.z,o.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,o=t.elements,f=1/Zi.setFromMatrixColumn(t,0).length(),M=1/Zi.setFromMatrixColumn(t,1).length(),y=1/Zi.setFromMatrixColumn(t,2).length();return i[0]=o[0]*f,i[1]=o[1]*f,i[2]=o[2]*f,i[3]=0,i[4]=o[4]*M,i[5]=o[5]*M,i[6]=o[6]*M,i[7]=0,i[8]=o[8]*y,i[9]=o[9]*y,i[10]=o[10]*y,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,o=t.x,f=t.y,M=t.z,y=Math.cos(o),b=Math.sin(o),E=Math.cos(f),A=Math.sin(f),C=Math.cos(M),L=Math.sin(M);if(t.order==="XYZ"){let P=y*C,F=y*L,H=b*C,X=b*L;i[0]=E*C,i[4]=-E*L,i[8]=A,i[1]=F+H*A,i[5]=P-X*A,i[9]=-b*E,i[2]=X-P*A,i[6]=H+F*A,i[10]=y*E}else if(t.order==="YXZ"){let P=E*C,F=E*L,H=A*C,X=A*L;i[0]=P+X*b,i[4]=H*b-F,i[8]=y*A,i[1]=y*L,i[5]=y*C,i[9]=-b,i[2]=F*b-H,i[6]=X+P*b,i[10]=y*E}else if(t.order==="ZXY"){let P=E*C,F=E*L,H=A*C,X=A*L;i[0]=P-X*b,i[4]=-y*L,i[8]=H+F*b,i[1]=F+H*b,i[5]=y*C,i[9]=X-P*b,i[2]=-y*A,i[6]=b,i[10]=y*E}else if(t.order==="ZYX"){let P=y*C,F=y*L,H=b*C,X=b*L;i[0]=E*C,i[4]=H*A-F,i[8]=P*A+X,i[1]=E*L,i[5]=X*A+P,i[9]=F*A-H,i[2]=-A,i[6]=b*E,i[10]=y*E}else if(t.order==="YZX"){let P=y*E,F=y*A,H=b*E,X=b*A;i[0]=E*C,i[4]=X-P*L,i[8]=H*L+F,i[1]=L,i[5]=y*C,i[9]=-b*C,i[2]=-A*C,i[6]=F*L+H,i[10]=P-X*L}else if(t.order==="XZY"){let P=y*E,F=y*A,H=b*E,X=b*A;i[0]=E*C,i[4]=-L,i[8]=A*C,i[1]=P*L+X,i[5]=y*C,i[9]=F*L-H,i[2]=H*L-F,i[6]=b*C,i[10]=X*L+P}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nh,t,Dh)}lookAt(t,i,o){let f=this.elements;return pn.subVectors(t,i),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),di.crossVectors(o,pn),di.lengthSq()===0&&(Math.abs(o.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),di.crossVectors(o,pn)),di.normalize(),zr.crossVectors(pn,di),f[0]=di.x,f[4]=zr.x,f[8]=pn.x,f[1]=di.y,f[5]=zr.y,f[9]=pn.y,f[2]=di.z,f[6]=zr.z,f[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let o=t.elements,f=i.elements,M=this.elements,y=o[0],b=o[4],E=o[8],A=o[12],C=o[1],L=o[5],P=o[9],F=o[13],H=o[2],X=o[6],N=o[10],k=o[14],B=o[3],G=o[7],Z=o[11],tt=o[15],$=f[0],D=f[4],Y=f[8],lt=f[12],nt=f[1],O=f[5],Q=f[9],R=f[13],K=f[2],gt=f[6],ft=f[10],j=f[14],Rt=f[3],Mt=f[7],bt=f[11],At=f[15];return M[0]=y*$+b*nt+E*K+A*Rt,M[4]=y*D+b*O+E*gt+A*Mt,M[8]=y*Y+b*Q+E*ft+A*bt,M[12]=y*lt+b*R+E*j+A*At,M[1]=C*$+L*nt+P*K+F*Rt,M[5]=C*D+L*O+P*gt+F*Mt,M[9]=C*Y+L*Q+P*ft+F*bt,M[13]=C*lt+L*R+P*j+F*At,M[2]=H*$+X*nt+N*K+k*Rt,M[6]=H*D+X*O+N*gt+k*Mt,M[10]=H*Y+X*Q+N*ft+k*bt,M[14]=H*lt+X*R+N*j+k*At,M[3]=B*$+G*nt+Z*K+tt*Rt,M[7]=B*D+G*O+Z*gt+tt*Mt,M[11]=B*Y+G*Q+Z*ft+tt*bt,M[15]=B*lt+G*R+Z*j+tt*At,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],o=t[4],f=t[8],M=t[12],y=t[1],b=t[5],E=t[9],A=t[13],C=t[2],L=t[6],P=t[10],F=t[14],H=t[3],X=t[7],N=t[11],k=t[15],B=E*F-A*P,G=b*F-A*L,Z=b*P-E*L,tt=y*F-A*C,$=y*P-E*C,D=y*L-b*C;return i*(X*B-N*G+k*Z)-o*(H*B-N*tt+k*$)+f*(H*G-X*tt+k*D)-M*(H*Z-X*$+N*D)}determinantAffine(){let t=this.elements,i=t[0],o=t[4],f=t[8],M=t[1],y=t[5],b=t[9],E=t[2],A=t[6],C=t[10];return i*(y*C-b*A)-o*(M*C-b*E)+f*(M*A-y*E)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,o){let f=this.elements;return t.isVector3?(f[12]=t.x,f[13]=t.y,f[14]=t.z):(f[12]=t,f[13]=i,f[14]=o),this}invert(){let t=this.elements,i=t[0],o=t[1],f=t[2],M=t[3],y=t[4],b=t[5],E=t[6],A=t[7],C=t[8],L=t[9],P=t[10],F=t[11],H=t[12],X=t[13],N=t[14],k=t[15],B=i*b-o*y,G=i*E-f*y,Z=i*A-M*y,tt=o*E-f*b,$=o*A-M*b,D=f*A-M*E,Y=C*X-L*H,lt=C*N-P*H,nt=C*k-F*H,O=L*N-P*X,Q=L*k-F*X,R=P*k-F*N,K=B*R-G*Q+Z*O+tt*nt-$*lt+D*Y;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let gt=1/K;return t[0]=(b*R-E*Q+A*O)*gt,t[1]=(f*Q-o*R-M*O)*gt,t[2]=(X*D-N*$+k*tt)*gt,t[3]=(P*$-L*D-F*tt)*gt,t[4]=(E*nt-y*R-A*lt)*gt,t[5]=(i*R-f*nt+M*lt)*gt,t[6]=(N*Z-H*D-k*G)*gt,t[7]=(C*D-P*Z+F*G)*gt,t[8]=(y*Q-b*nt+A*Y)*gt,t[9]=(o*nt-i*Q-M*Y)*gt,t[10]=(H*$-X*Z+k*B)*gt,t[11]=(L*Z-C*$-F*B)*gt,t[12]=(b*lt-y*O-E*Y)*gt,t[13]=(i*O-o*lt+f*Y)*gt,t[14]=(X*G-H*tt-N*B)*gt,t[15]=(C*tt-L*G+P*B)*gt,this}scale(t){let i=this.elements,o=t.x,f=t.y,M=t.z;return i[0]*=o,i[4]*=f,i[8]*=M,i[1]*=o,i[5]*=f,i[9]*=M,i[2]*=o,i[6]*=f,i[10]*=M,i[3]*=o,i[7]*=f,i[11]*=M,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],f=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,o,f))}makeTranslation(t,i,o){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,o,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),o=Math.sin(t);return this.set(1,0,0,0,0,i,-o,0,0,o,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),o=Math.sin(t);return this.set(i,0,o,0,0,1,0,0,-o,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),o=Math.sin(t);return this.set(i,-o,0,0,o,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let o=Math.cos(i),f=Math.sin(i),M=1-o,y=t.x,b=t.y,E=t.z,A=M*y,C=M*b;return this.set(A*y+o,A*b-f*E,A*E+f*b,0,A*b+f*E,C*b+o,C*E-f*y,0,A*E-f*b,C*E+f*y,M*E*E+o,0,0,0,0,1),this}makeScale(t,i,o){return this.set(t,0,0,0,0,i,0,0,0,0,o,0,0,0,0,1),this}makeShear(t,i,o,f,M,y){return this.set(1,o,M,0,t,1,y,0,i,f,1,0,0,0,0,1),this}compose(t,i,o){let f=this.elements,M=i._x,y=i._y,b=i._z,E=i._w,A=M+M,C=y+y,L=b+b,P=M*A,F=M*C,H=M*L,X=y*C,N=y*L,k=b*L,B=E*A,G=E*C,Z=E*L,tt=o.x,$=o.y,D=o.z;return f[0]=(1-(X+k))*tt,f[1]=(F+Z)*tt,f[2]=(H-G)*tt,f[3]=0,f[4]=(F-Z)*$,f[5]=(1-(P+k))*$,f[6]=(N+B)*$,f[7]=0,f[8]=(H+G)*D,f[9]=(N-B)*D,f[10]=(1-(P+X))*D,f[11]=0,f[12]=t.x,f[13]=t.y,f[14]=t.z,f[15]=1,this}decompose(t,i,o){let f=this.elements;t.x=f[12],t.y=f[13],t.z=f[14];let M=this.determinantAffine();if(M===0)return o.set(1,1,1),i.identity(),this;let y=Zi.set(f[0],f[1],f[2]).length(),b=Zi.set(f[4],f[5],f[6]).length(),E=Zi.set(f[8],f[9],f[10]).length();M<0&&(y=-y),Rn.copy(this);let A=1/y,C=1/b,L=1/E;return Rn.elements[0]*=A,Rn.elements[1]*=A,Rn.elements[2]*=A,Rn.elements[4]*=C,Rn.elements[5]*=C,Rn.elements[6]*=C,Rn.elements[8]*=L,Rn.elements[9]*=L,Rn.elements[10]*=L,i.setFromRotationMatrix(Rn),o.x=y,o.y=b,o.z=E,this}makePerspective(t,i,o,f,M,y,b=yn,E=!1){let A=this.elements,C=2*M/(i-t),L=2*M/(o-f),P=(i+t)/(i-t),F=(o+f)/(o-f),H,X;if(E)H=M/(y-M),X=y*M/(y-M);else if(b===yn)H=-(y+M)/(y-M),X=-2*y*M/(y-M);else if(b===hs)H=-y/(y-M),X=-y*M/(y-M);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+b);return A[0]=C,A[4]=0,A[8]=P,A[12]=0,A[1]=0,A[5]=L,A[9]=F,A[13]=0,A[2]=0,A[6]=0,A[10]=H,A[14]=X,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,i,o,f,M,y,b=yn,E=!1){let A=this.elements,C=2/(i-t),L=2/(o-f),P=-(i+t)/(i-t),F=-(o+f)/(o-f),H,X;if(E)H=1/(y-M),X=y/(y-M);else if(b===yn)H=-2/(y-M),X=-(y+M)/(y-M);else if(b===hs)H=-1/(y-M),X=-M/(y-M);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+b);return A[0]=C,A[4]=0,A[8]=0,A[12]=P,A[1]=0,A[5]=L,A[9]=0,A[13]=F,A[2]=0,A[6]=0,A[10]=H,A[14]=X,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let i=this.elements,o=t.elements;for(let f=0;f<16;f++)if(i[f]!==o[f])return!1;return!0}fromArray(t,i=0){for(let o=0;o<16;o++)this.elements[o]=t[o+i];return this}toArray(t=[],i=0){let o=this.elements;return t[i]=o[0],t[i+1]=o[1],t[i+2]=o[2],t[i+3]=o[3],t[i+4]=o[4],t[i+5]=o[5],t[i+6]=o[6],t[i+7]=o[7],t[i+8]=o[8],t[i+9]=o[9],t[i+10]=o[10],t[i+11]=o[11],t[i+12]=o[12],t[i+13]=o[13],t[i+14]=o[14],t[i+15]=o[15],t}},Zi=new at,Rn=new ge,Nh=new at(0,0,0),Dh=new at(1,1,1),di=new at,zr=new at,pn=new at,_l=new ge,xl=new Ee,vn=class h{constructor(t=0,i=0,o=0,f=h.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=o,this._order=f}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,o,f=this._order){return this._x=t,this._y=i,this._z=o,this._order=f,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,o=!0){let f=t.elements,M=f[0],y=f[4],b=f[8],E=f[1],A=f[5],C=f[9],L=f[2],P=f[6],F=f[10];switch(i){case"XYZ":this._y=Math.asin(de(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(-C,F),this._z=Math.atan2(-y,M)):(this._x=Math.atan2(P,A),this._z=0);break;case"YXZ":this._x=Math.asin(-de(C,-1,1)),Math.abs(C)<.9999999?(this._y=Math.atan2(b,F),this._z=Math.atan2(E,A)):(this._y=Math.atan2(-L,M),this._z=0);break;case"ZXY":this._x=Math.asin(de(P,-1,1)),Math.abs(P)<.9999999?(this._y=Math.atan2(-L,F),this._z=Math.atan2(-y,A)):(this._y=0,this._z=Math.atan2(E,M));break;case"ZYX":this._y=Math.asin(-de(L,-1,1)),Math.abs(L)<.9999999?(this._x=Math.atan2(P,F),this._z=Math.atan2(E,M)):(this._x=0,this._z=Math.atan2(-y,A));break;case"YZX":this._z=Math.asin(de(E,-1,1)),Math.abs(E)<.9999999?(this._x=Math.atan2(-C,A),this._y=Math.atan2(-L,M)):(this._x=0,this._y=Math.atan2(b,F));break;case"XZY":this._z=Math.asin(-de(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(P,A),this._y=Math.atan2(b,M)):(this._x=Math.atan2(-C,F),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,o===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,o){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,i,o)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uh=0,yl=new at,Qi=new Ee,Yn=new ge,Hr=new at,Os=new at,Oh=new at,Bh=new Ee,vl=new at(1,0,0),Sl=new at(0,1,0),bl=new at(0,0,1),Al={type:"added"},zh={type:"removed"},Ji={type:"childadded",child:null},Ko={type:"childremoved",child:null},en=class h extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let t=new at,i=new vn,o=new Ee,f=new at(1,1,1);function M(){o.setFromEuler(i,!1)}function y(){i.setFromQuaternion(o,void 0,!1)}i._onChange(M),o._onChange(y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:f},modelViewMatrix:{value:new ge},normalMatrix:{value:new oe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Qi.setFromAxisAngle(t,i),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,i){return Qi.setFromAxisAngle(t,i),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,i){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,i,o){t.isVector3?Hr.copy(t):Hr.set(t,i,o);let f=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Os,Hr,this.up):Yn.lookAt(Hr,Os,this.up),this.quaternion.setFromRotationMatrix(Yn),f&&(Yn.extractRotation(f.matrixWorld),Qi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(zh),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let o=0,f=this.children.length;o<f;o++){let y=this.children[o].getObjectByProperty(t,i);if(y!==void 0)return y}}getObjectsByProperty(t,i,o=[]){this[t]===i&&o.push(this);let f=this.children;for(let M=0,y=f.length;M<y;M++)f[M].getObjectsByProperty(t,i,o);return o}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Oh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Bh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let o=0,f=i.length;o<f;o++)i[o].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let o=0,f=i.length;o<f;o++)i[o].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,o=t.y,f=t.z,M=this.matrix.elements;M[12]+=i-M[0]*i-M[4]*o-M[8]*f,M[13]+=o-M[1]*i-M[5]*o-M[9]*f,M[14]+=f-M[2]*i-M[6]*o-M[10]*f}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let o=0,f=i.length;o<f;o++)i[o].updateMatrixWorld(t)}updateWorldMatrix(t,i,o=!1){let f=this.parent;if(t===!0&&f!==null&&f.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||o)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,o=!0),i===!0){let M=this.children;for(let y=0,b=M.length;y<b;y++)M[y].updateWorldMatrix(!1,!0,o)}}toJSON(t){let i=t===void 0||typeof t=="string",o={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let f={};f.uuid=this.uuid,f.type=this.type,f.name=this.name,f.castShadow=this.castShadow,f.receiveShadow=this.receiveShadow,f.visible=this.visible,f.frustumCulled=this.frustumCulled,f.renderOrder=this.renderOrder,f.static=this.static,f.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(f.userData=this.userData),f.layers=this.layers.mask,f.matrix=this.matrix.toArray(),f.up=this.up.toArray(),this.pivot!==null&&(f.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(f.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(f.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(f.type="InstancedMesh",f.count=this.count,f.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(f.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(f.type="BatchedMesh",f.perObjectFrustumCulled=this.perObjectFrustumCulled,f.sortObjects=this.sortObjects,f.drawRanges=this._drawRanges,f.reservedRanges=this._reservedRanges,f.geometryInfo=this._geometryInfo.map(b=>({...b,boundingBox:b.boundingBox?b.boundingBox.toJSON():void 0,boundingSphere:b.boundingSphere?b.boundingSphere.toJSON():void 0})),f.instanceInfo=this._instanceInfo.map(b=>({...b})),f.availableInstanceIds=this._availableInstanceIds.slice(),f.availableGeometryIds=this._availableGeometryIds.slice(),f.nextIndexStart=this._nextIndexStart,f.nextVertexStart=this._nextVertexStart,f.geometryCount=this._geometryCount,f.maxInstanceCount=this._maxInstanceCount,f.maxVertexCount=this._maxVertexCount,f.maxIndexCount=this._maxIndexCount,f.geometryInitialized=this._geometryInitialized,f.matricesTexture=this._matricesTexture.toJSON(t),f.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(f.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(f.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(f.boundingBox=this.boundingBox.toJSON()));function M(b,E){return b[E.uuid]===void 0&&(b[E.uuid]=E.toJSON(t)),E.uuid}if(this.isScene)this.background&&(this.background.isColor?f.background=this.background.toJSON():this.background.isTexture&&(f.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(f.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){f.geometry=M(t.geometries,this.geometry);let b=this.geometry.parameters;if(b!==void 0&&b.shapes!==void 0){let E=b.shapes;if(Array.isArray(E))for(let A=0,C=E.length;A<C;A++){let L=E[A];M(t.shapes,L)}else M(t.shapes,E)}}if(this.isSkinnedMesh&&(f.bindMode=this.bindMode,f.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(M(t.skeletons,this.skeleton),f.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let b=[];for(let E=0,A=this.material.length;E<A;E++)b.push(M(t.materials,this.material[E]));f.material=b}else f.material=M(t.materials,this.material);if(this.children.length>0){f.children=[];for(let b=0;b<this.children.length;b++)f.children.push(this.children[b].toJSON(t).object)}if(this.animations.length>0){f.animations=[];for(let b=0;b<this.animations.length;b++){let E=this.animations[b];f.animations.push(M(t.animations,E))}}if(i){let b=y(t.geometries),E=y(t.materials),A=y(t.textures),C=y(t.images),L=y(t.shapes),P=y(t.skeletons),F=y(t.animations),H=y(t.nodes);b.length>0&&(o.geometries=b),E.length>0&&(o.materials=E),A.length>0&&(o.textures=A),C.length>0&&(o.images=C),L.length>0&&(o.shapes=L),P.length>0&&(o.skeletons=P),F.length>0&&(o.animations=F),H.length>0&&(o.nodes=H)}return o.object=f,o;function y(b){let E=[];for(let A in b){let C=b[A];delete C.metadata,E.push(C)}return E}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let o=0;o<t.children.length;o++){let f=t.children[o];this.add(f.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new at(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hh={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let o of t.hand.values())this._getHandJoint(i,o)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,o){let f=null,M=null,y=null,b=this._targetRay,E=this._grip,A=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(A&&t.hand){y=!0;for(let X of t.hand.values()){let N=i.getJointPose(X,o),k=this._getHandJoint(A,X);N!==null&&(k.matrix.fromArray(N.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.matrixWorldNeedsUpdate=!0,k.jointRadius=N.radius),k.visible=N!==null}let C=A.joints["index-finger-tip"],L=A.joints["thumb-tip"],P=C.position.distanceTo(L.position),F=.02,H=.005;A.inputState.pinching&&P>F+H?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&P<=F-H&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else E!==null&&t.gripSpace&&(M=i.getPose(t.gripSpace,o),M!==null&&(E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,M.linearVelocity?(E.hasLinearVelocity=!0,E.linearVelocity.copy(M.linearVelocity)):E.hasLinearVelocity=!1,M.angularVelocity?(E.hasAngularVelocity=!0,E.angularVelocity.copy(M.angularVelocity)):E.hasAngularVelocity=!1,E.eventsEnabled&&E.dispatchEvent({type:"gripUpdated",data:t,target:this})));b!==null&&(f=i.getPose(t.targetRaySpace,o),f===null&&M!==null&&(f=M),f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,f.linearVelocity?(b.hasLinearVelocity=!0,b.linearVelocity.copy(f.linearVelocity)):b.hasLinearVelocity=!1,f.angularVelocity?(b.hasAngularVelocity=!0,b.angularVelocity.copy(f.angularVelocity)):b.hasAngularVelocity=!1,this.dispatchEvent(Hh)))}return b!==null&&(b.visible=f!==null),E!==null&&(E.visible=M!==null),A!==null&&(A.visible=y!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let o=new Kn;o.matrixAutoUpdate=!1,o.visible=!1,t.joints[i.jointName]=o,t.add(o)}return t.joints[i.jointName]}},wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function jo(h,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?h+(t-h)*6*i:i<1/2?t:i<2/3?h+(t-h)*6*(2/3-i):h}var zt=class{constructor(t,i,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,o)}set(t,i,o){if(i===void 0&&o===void 0){let f=t;f&&f.isColor?this.copy(f):typeof f=="number"?this.setHex(f):typeof f=="string"&&this.setStyle(f)}else this.setRGB(t,i,o);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,i),this}setRGB(t,i,o,f=ue.workingColorSpace){return this.r=t,this.g=i,this.b=o,ue.colorSpaceToWorking(this,f),this}setHSL(t,i,o,f=ue.workingColorSpace){if(t=z0(t,1),i=de(i,0,1),o=de(o,0,1),i===0)this.r=this.g=this.b=o;else{let M=o<=.5?o*(1+i):o+i-o*i,y=2*o-M;this.r=jo(y,M,t+1/3),this.g=jo(y,M,t),this.b=jo(y,M,t-1/3)}return ue.colorSpaceToWorking(this,f),this}setStyle(t,i=Je){function o(M){M!==void 0&&parseFloat(M)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let f;if(f=/^(\w+)\(([^\)]*)\)/.exec(t)){let M,y=f[1],b=f[2];switch(y){case"rgb":case"rgba":if(M=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(M[4]),this.setRGB(Math.min(255,parseInt(M[1],10))/255,Math.min(255,parseInt(M[2],10))/255,Math.min(255,parseInt(M[3],10))/255,i);if(M=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(M[4]),this.setRGB(Math.min(100,parseFloat(M[1]))/100,Math.min(100,parseFloat(M[2]))/100,Math.min(100,parseFloat(M[3]))/100,i);break;case"hsl":case"hsla":if(M=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(M[4]),this.setHSL(parseFloat(M[1])/360,parseFloat(M[2])/100,parseFloat(M[3])/100,i);break;default:ee("Color: Unknown color model "+t)}}else if(f=/^\#([A-Fa-f\d]+)$/.exec(t)){let M=f[1],y=M.length;if(y===3)return this.setRGB(parseInt(M.charAt(0),16)/15,parseInt(M.charAt(1),16)/15,parseInt(M.charAt(2),16)/15,i);if(y===6)return this.setHex(parseInt(M,16),i);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Je){let o=wc[t.toLowerCase()];return o!==void 0?this.setHex(o,i):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ue.workingToColorSpace(Ke.copy(this),t),Math.round(de(Ke.r*255,0,255))*65536+Math.round(de(Ke.g*255,0,255))*256+Math.round(de(Ke.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=ue.workingColorSpace){ue.workingToColorSpace(Ke.copy(this),i);let o=Ke.r,f=Ke.g,M=Ke.b,y=Math.max(o,f,M),b=Math.min(o,f,M),E,A,C=(b+y)/2;if(b===y)E=0,A=0;else{let L=y-b;switch(A=C<=.5?L/(y+b):L/(2-y-b),y){case o:E=(f-M)/L+(f<M?6:0);break;case f:E=(M-o)/L+2;break;case M:E=(o-f)/L+4;break}E/=6}return t.h=E,t.s=A,t.l=C,t}getRGB(t,i=ue.workingColorSpace){return ue.workingToColorSpace(Ke.copy(this),i),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Je){ue.workingToColorSpace(Ke.copy(this),t);let i=Ke.r,o=Ke.g,f=Ke.b;return t!==Je?`color(${t} ${i.toFixed(3)} ${o.toFixed(3)} ${f.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(o*255)},${Math.round(f*255)})`}offsetHSL(t,i,o){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+i,pi.l+o)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,o){return this.r=t.r+(i.r-t.r)*o,this.g=t.g+(i.g-t.g)*o,this.b=t.b+(i.b-t.b)*o,this}lerpHSL(t,i){this.getHSL(pi),t.getHSL(Vr);let o=Xs(pi.h,Vr.h,i),f=Xs(pi.s,Vr.s,i),M=Xs(pi.l,Vr.l,i);return this.setHSL(o,f,M),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,o=this.g,f=this.b,M=t.elements;return this.r=M[0]*i+M[3]*o+M[6]*f,this.g=M[1]*i+M[4]*o+M[7]*f,this.b=M[2]*i+M[5]*o+M[8]*f,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new zt;zt.NAMES=wc;var Ks=class h{constructor(t,i=1,o=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=i,this.far=o}clone(){return new h(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}},Cn=new at,Zn=new at,t0=new at,Qn=new at,$i=new at,Ki=new at,El=new at,e0=new at,n0=new at,i0=new at,s0=new Te,r0=new Te,a0=new Te,_i=class h{constructor(t=new at,i=new at,o=new at){this.a=t,this.b=i,this.c=o}static getNormal(t,i,o,f){f.subVectors(o,i),Cn.subVectors(t,i),f.cross(Cn);let M=f.lengthSq();return M>0?f.multiplyScalar(1/Math.sqrt(M)):f.set(0,0,0)}static getBarycoord(t,i,o,f,M){Cn.subVectors(f,i),Zn.subVectors(o,i),t0.subVectors(t,i);let y=Cn.dot(Cn),b=Cn.dot(Zn),E=Cn.dot(t0),A=Zn.dot(Zn),C=Zn.dot(t0),L=y*A-b*b;if(L===0)return M.set(0,0,0),null;let P=1/L,F=(A*E-b*C)*P,H=(y*C-b*E)*P;return M.set(1-F-H,H,F)}static containsPoint(t,i,o,f){return this.getBarycoord(t,i,o,f,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,i,o,f,M,y,b,E){return this.getBarycoord(t,i,o,f,Qn)===null?(E.x=0,E.y=0,"z"in E&&(E.z=0),"w"in E&&(E.w=0),null):(E.setScalar(0),E.addScaledVector(M,Qn.x),E.addScaledVector(y,Qn.y),E.addScaledVector(b,Qn.z),E)}static getInterpolatedAttribute(t,i,o,f,M,y){return s0.setScalar(0),r0.setScalar(0),a0.setScalar(0),s0.fromBufferAttribute(t,i),r0.fromBufferAttribute(t,o),a0.fromBufferAttribute(t,f),y.setScalar(0),y.addScaledVector(s0,M.x),y.addScaledVector(r0,M.y),y.addScaledVector(a0,M.z),y}static isFrontFacing(t,i,o,f){return Cn.subVectors(o,i),Zn.subVectors(t,i),Cn.cross(Zn).dot(f)<0}set(t,i,o){return this.a.copy(t),this.b.copy(i),this.c.copy(o),this}setFromPointsAndIndices(t,i,o,f){return this.a.copy(t[i]),this.b.copy(t[o]),this.c.copy(t[f]),this}setFromAttributeAndIndices(t,i,o,f){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,o),this.c.fromBufferAttribute(t,f),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Cn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return h.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return h.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,o,f,M){return h.getInterpolation(t,this.a,this.b,this.c,i,o,f,M)}containsPoint(t){return h.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return h.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let o=this.a,f=this.b,M=this.c,y,b;$i.subVectors(f,o),Ki.subVectors(M,o),e0.subVectors(t,o);let E=$i.dot(e0),A=Ki.dot(e0);if(E<=0&&A<=0)return i.copy(o);n0.subVectors(t,f);let C=$i.dot(n0),L=Ki.dot(n0);if(C>=0&&L<=C)return i.copy(f);let P=E*L-C*A;if(P<=0&&E>=0&&C<=0&&E-C>0)return y=E/(E-C),i.copy(o).addScaledVector($i,y);i0.subVectors(t,M);let F=$i.dot(i0),H=Ki.dot(i0);if(H>=0&&F<=H)return i.copy(M);let X=F*A-E*H;if(X<=0&&A>=0&&H<=0)return b=A/(A-H),i.copy(o).addScaledVector(Ki,b);let N=C*H-F*L;if(N<=0&&L-C>=0&&F-H>=0)return El.subVectors(M,f),b=(L-C)/(L-C+(F-H)),i.copy(f).addScaledVector(El,b);let k=1/(N+X+P);return y=X*k,b=P*k,i.copy(o).addScaledVector($i,y).addScaledVector(Ki,b)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,o=t.length;i<o;i+=3)this.expandByPoint(Pn.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,o=t.count;i<o;i++)this.expandByPoint(Pn.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,o=t.length;i<o;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let o=Pn.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(o),this.max.copy(t).add(o),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let o=t.geometry;if(o!==void 0){let M=o.getAttribute("position");if(i===!0&&M!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let y=0,b=M.count;y<b;y++)t.isMesh===!0?t.getVertexPosition(y,Pn):Pn.fromBufferAttribute(M,y),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),Gr.copy(o.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let f=t.children;for(let M=0,y=f.length;M<y;M++)this.expandByObject(f[M],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,o;return t.normal.x>0?(i=t.normal.x*this.min.x,o=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,o=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,o+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,o+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,o+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,o+=t.normal.z*this.min.z),i<=-t.constant&&o>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),qr.subVectors(this.max,Bs),ji.subVectors(t.a,Bs),ts.subVectors(t.b,Bs),es.subVectors(t.c,Bs),mi.subVectors(ts,ji),gi.subVectors(es,ts),Fi.subVectors(ji,es);let i=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Fi.z,Fi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Fi.z,0,-Fi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Fi.y,Fi.x,0];return!o0(i,ji,ts,es,qr)||(i=[1,0,0,0,1,0,0,0,1],!o0(i,ji,ts,es,qr))?!1:(Wr.crossVectors(mi,gi),i=[Wr.x,Wr.y,Wr.z],o0(i,ji,ts,es,qr))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new at,new at,new at,new at,new at,new at,new at,new at],Pn=new at,Gr=new Bn,ji=new at,ts=new at,es=new at,mi=new at,gi=new at,Fi=new at,Bs=new at,qr=new at,Wr=new at,ki=new at;function o0(h,t,i,o,f){for(let M=0,y=h.length-3;M<=y;M+=3){ki.fromArray(h,M);let b=f.x*Math.abs(ki.x)+f.y*Math.abs(ki.y)+f.z*Math.abs(ki.z),E=t.dot(ki),A=i.dot(ki),C=o.dot(ki);if(Math.max(-Math.max(E,A,C),Math.min(E,A,C))>b)return!1}return!0}var Oe=new at,Xr=new $t,Vh=0,gn=class extends On{constructor(t,i,o=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vh++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=o,this.usage=yc,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?V0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,o){t*=this.itemSize,o*=i.itemSize;for(let f=0,M=this.itemSize;f<M;f++)this.array[t+f]=i.array[o+f];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,o=this.count;i<o;i++)Xr.fromBufferAttribute(this,i),Xr.applyMatrix3(t),this.setXY(i,Xr.x,Xr.y);else if(this.itemSize===3)for(let i=0,o=this.count;i<o;i++)Oe.fromBufferAttribute(this,i),Oe.applyMatrix3(t),this.setXYZ(i,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let i=0,o=this.count;i<o;i++)Oe.fromBufferAttribute(this,i),Oe.applyMatrix4(t),this.setXYZ(i,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let i=0,o=this.count;i<o;i++)Oe.fromBufferAttribute(this,i),Oe.applyNormalMatrix(t),this.setXYZ(i,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let i=0,o=this.count;i<o;i++)Oe.fromBufferAttribute(this,i),Oe.transformDirection(t),this.setXYZ(i,Oe.x,Oe.y,Oe.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let o=this.array[t*this.itemSize+i];return this.normalized&&(o=this._denormalize(o)),o}setComponent(t,i,o){return this.normalized&&(o=this._normalize(o)),this.array[t*this.itemSize+i]=o,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,o){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),o=this._normalize(o)),this.array[t+0]=i,this.array[t+1]=o,this}setXYZ(t,i,o,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),o=this._normalize(o),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=o,this.array[t+2]=f,this}setXYZW(t,i,o,f,M){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),o=this._normalize(o),f=this._normalize(f),M=this._normalize(M)),this.array[t+0]=i,this.array[t+1]=o,this.array[t+2]=f,this.array[t+3]=M,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):Ec(t,this.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):Tc(t,this.array)}};var js=class extends gn{constructor(t,i,o){super(new Uint16Array(t),i,o)}};var tr=class extends gn{constructor(t,i,o){super(new Uint32Array(t),i,o)}};var Xe=class extends gn{constructor(t,i,o){super(new Float32Array(t),i,o)}},Gh=new Bn,zs=new at,l0=new at,ei=class{constructor(t=new at,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let o=this.center;i!==void 0?o.copy(i):Gh.setFromPoints(t).getCenter(o);let f=0;for(let M=0,y=t.length;M<y;M++)f=Math.max(f,o.distanceToSquared(t[M]));return this.radius=Math.sqrt(f),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let o=this.center.distanceToSquared(t);return i.copy(t),o>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let i=zs.lengthSq();if(i>this.radius*this.radius){let o=Math.sqrt(i),f=(o-this.radius)*.5;this.center.addScaledVector(zs,f/o),this.radius+=f}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(l0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(l0)),this.expandByPoint(zs.copy(t.center).sub(l0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qh=0,xn=new ge,c0=new en,ns=new at,mn=new Bn,Hs=new Bn,We=new at,un=class h extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,o=0){this.groups.push({start:t,count:i,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let M=new oe().getNormalMatrix(t);o.applyNormalMatrix(M),o.needsUpdate=!0}let f=this.attributes.tangent;return f!==void 0&&(f.transformDirection(t),f.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,i,o){return xn.makeTranslation(t,i,o),this.applyMatrix4(xn),this}scale(t,i,o){return xn.makeScale(t,i,o),this.applyMatrix4(xn),this}lookAt(t){return c0.lookAt(t),c0.updateMatrix(),this.applyMatrix4(c0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let o=[];for(let f=0,M=t.length;f<M;f++){let y=t[f];o.push(y.x,y.y,y.z||0)}this.setAttribute("position",new Xe(o,3))}else{let o=Math.min(t.length,i.count);for(let f=0;f<o;f++){let M=t[f];i.setXYZ(f,M.x,M.y,M.z||0)}t.length>i.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let o=0,f=i.length;o<f;o++){let M=i[o];mn.setFromBufferAttribute(M),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let o=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),i)for(let M=0,y=i.length;M<y;M++){let b=i[M];Hs.setFromBufferAttribute(b),this.morphTargetsRelative?(We.addVectors(mn.min,Hs.min),mn.expandByPoint(We),We.addVectors(mn.max,Hs.max),mn.expandByPoint(We)):(mn.expandByPoint(Hs.min),mn.expandByPoint(Hs.max))}mn.getCenter(o);let f=0;for(let M=0,y=t.count;M<y;M++)We.fromBufferAttribute(t,M),f=Math.max(f,o.distanceToSquared(We));if(i)for(let M=0,y=i.length;M<y;M++){let b=i[M],E=this.morphTargetsRelative;for(let A=0,C=b.count;A<C;A++)We.fromBufferAttribute(b,A),E&&(ns.fromBufferAttribute(t,A),We.add(ns)),f=Math.max(f,o.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(f),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=i.position,f=i.normal,M=i.uv,y=this.getAttribute("tangent");(y===void 0||y.count!==o.count)&&(y=new gn(new Float32Array(4*o.count),4),this.setAttribute("tangent",y));let b=[],E=[],A=new Uint8Array(o.count);for(let lt=0;lt<o.count;lt++)b[lt]=new at,E[lt]=new at;let C=new at,L=new at,P=new at,F=new $t,H=new $t,X=new $t,N=new at,k=new at;function B(lt,nt,O){A[lt]=A[nt]=A[O]=1,C.fromBufferAttribute(o,lt),L.fromBufferAttribute(o,nt),P.fromBufferAttribute(o,O),F.fromBufferAttribute(M,lt),H.fromBufferAttribute(M,nt),X.fromBufferAttribute(M,O),L.sub(C),P.sub(C),H.sub(F),X.sub(F);let Q=1/(H.x*X.y-X.x*H.y);isFinite(Q)&&(N.copy(L).multiplyScalar(X.y).addScaledVector(P,-H.y).multiplyScalar(Q),k.copy(P).multiplyScalar(H.x).addScaledVector(L,-X.x).multiplyScalar(Q),b[lt].add(N),b[nt].add(N),b[O].add(N),E[lt].add(k),E[nt].add(k),E[O].add(k))}let G=this.groups;G.length===0&&(G=[{start:0,count:t.count}]);for(let lt=0,nt=G.length;lt<nt;++lt){let O=G[lt],Q=O.start,R=O.count;for(let K=Q,gt=Q+R;K<gt;K+=3)B(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let Z=new at,tt=new at,$=new at,D=new at;function Y(lt){$.fromBufferAttribute(f,lt),D.copy($);let nt=b[lt];Z.copy(nt),Z.sub($.multiplyScalar($.dot(nt))).normalize(),tt.crossVectors(D,nt);let Q=tt.dot(E[lt])<0?-1:1;y.setXYZW(lt,Z.x,Z.y,Z.z,Q)}for(let lt=0,nt=o.count;lt<nt;++lt)A[lt]&&Y(lt);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let o=this.getAttribute("normal");if(o===void 0||o.count!==i.count)o=new gn(new Float32Array(i.count*3),3),this.setAttribute("normal",o);else for(let P=0,F=o.count;P<F;P++)o.setXYZ(P,0,0,0);let f=new at,M=new at,y=new at,b=new at,E=new at,A=new at,C=new at,L=new at;if(t)for(let P=0,F=t.count;P<F;P+=3){let H=t.getX(P+0),X=t.getX(P+1),N=t.getX(P+2);f.fromBufferAttribute(i,H),M.fromBufferAttribute(i,X),y.fromBufferAttribute(i,N),C.subVectors(y,M),L.subVectors(f,M),C.cross(L),b.fromBufferAttribute(o,H),E.fromBufferAttribute(o,X),A.fromBufferAttribute(o,N),b.add(C),E.add(C),A.add(C),o.setXYZ(H,b.x,b.y,b.z),o.setXYZ(X,E.x,E.y,E.z),o.setXYZ(N,A.x,A.y,A.z)}else for(let P=0,F=i.count;P<F;P+=3)f.fromBufferAttribute(i,P+0),M.fromBufferAttribute(i,P+1),y.fromBufferAttribute(i,P+2),C.subVectors(y,M),L.subVectors(f,M),C.cross(L),o.setXYZ(P+0,C.x,C.y,C.z),o.setXYZ(P+1,C.x,C.y,C.z),o.setXYZ(P+2,C.x,C.y,C.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,o=t.count;i<o;i++)We.fromBufferAttribute(t,i),We.normalize(),t.setXYZ(i,We.x,We.y,We.z)}toNonIndexed(){function t(b,E){let A=b.array,C=b.itemSize,L=b.normalized,P=new A.constructor(E.length*C),F=0,H=0;for(let X=0,N=E.length;X<N;X++){b.isInterleavedBufferAttribute?F=E[X]*b.data.stride+b.offset:F=E[X]*C;for(let k=0;k<C;k++)P[H++]=A[F++]}return new gn(P,C,L)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new h,o=this.index.array,f=this.attributes;for(let b in f){let E=f[b],A=t(E,o);i.setAttribute(b,A)}let M=this.morphAttributes;for(let b in M){let E=[],A=M[b];for(let C=0,L=A.length;C<L;C++){let P=A[C],F=t(P,o);E.push(F)}i.morphAttributes[b]=E}i.morphTargetsRelative=this.morphTargetsRelative;let y=this.groups;for(let b=0,E=y.length;b<E;b++){let A=y[b];i.addGroup(A.start,A.count,A.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let E=this.parameters;for(let A in E)E[A]!==void 0&&(t[A]=E[A]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let o=this.attributes;for(let E in o){let A=o[E];t.data.attributes[E]=A.toJSON(t.data)}let f={},M=!1;for(let E in this.morphAttributes){let A=this.morphAttributes[E],C=[];for(let L=0,P=A.length;L<P;L++){let F=A[L];C.push(F.toJSON(t.data))}C.length>0&&(f[E]=C,M=!0)}M&&(t.data.morphAttributes=f,t.data.morphTargetsRelative=this.morphTargetsRelative);let y=this.groups;y.length>0&&(t.data.groups=JSON.parse(JSON.stringify(y)));let b=this.boundingSphere;return b!==null&&(t.data.boundingSphere=b.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let o=t.index;o!==null&&this.setIndex(o.clone());let f=t.attributes;for(let A in f){let C=f[A];this.setAttribute(A,C.clone(i))}let M=t.morphAttributes;for(let A in M){let C=[],L=M[A];for(let P=0,F=L.length;P<F;P++)C.push(L[P].clone(i));this.morphAttributes[A]=C}this.morphTargetsRelative=t.morphTargetsRelative;let y=t.groups;for(let A=0,C=y.length;A<C;A++){let L=y[A];this.addGroup(L.start,L.count,L.materialIndex)}let b=t.boundingBox;b!==null&&(this.boundingBox=b.clone());let E=t.boundingSphere;return E!==null&&(this.boundingSphere=E.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var h0=new at,Wh=new at,Xh=new oe,In=class{constructor(t=new at(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,o,f){return this.normal.set(t,i,o),this.constant=f,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,o){let f=h0.subVectors(o,i).cross(Wh.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(f,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,o=!0){let f=t.delta(h0),M=this.normal.dot(f);if(M===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;let y=-(t.start.dot(this.normal)+this.constant)/M;return o===!0&&(y<0||y>1)?null:i.copy(t.start).addScaledVector(f,y)}intersectsLine(t){let i=this.distanceToPoint(t.start),o=this.distanceToPoint(t.end);return i<0&&o>0||o<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let o=i||Xh.getNormalMatrix(t),f=this.coplanarPoint(h0).applyMatrix4(t),M=this.normal.applyMatrix3(o).normalize();return this.constant=-f.dot(M),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yh=0,ni=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=As,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=E0,this.blendDst=T0,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let i in t){let o=t[i];if(o===void 0){ee(`Material: parameter '${i}' has value of undefined.`);continue}let f=this[i];if(f===void 0){ee(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}f&&f.isColor?f.set(o):f&&f.isVector2&&o&&o.isVector2||f&&f.isEuler&&o&&o.isEuler||f&&f.isVector3&&o&&o.isVector3?f.copy(o):this[i]=o}}toJSON(t){let i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});let o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,o.blending=this.blending,o.side=this.side,o.shadowSide=this.shadowSide,o.vertexColors=this.vertexColors,o.opacity=this.opacity,o.transparent=this.transparent,o.blendSrc=this.blendSrc,o.blendDst=this.blendDst,o.blendEquation=this.blendEquation,o.blendSrcAlpha=this.blendSrcAlpha,o.blendDstAlpha=this.blendDstAlpha,o.blendEquationAlpha=this.blendEquationAlpha,o.blendColor=this.blendColor.getHex(),o.blendAlpha=this.blendAlpha,o.depthFunc=this.depthFunc,o.depthTest=this.depthTest,o.depthWrite=this.depthWrite,o.colorWrite=this.colorWrite,o.clipIntersection=this.clipIntersection,o.clipShadows=this.clipShadows,o.stencilWriteMask=this.stencilWriteMask,o.stencilFunc=this.stencilFunc,o.stencilRef=this.stencilRef,o.stencilFuncMask=this.stencilFuncMask,o.stencilFail=this.stencilFail,o.stencilZFail=this.stencilZFail,o.stencilZPass=this.stencilZPass,o.stencilWrite=this.stencilWrite,o.polygonOffset=this.polygonOffset,o.polygonOffsetFactor=this.polygonOffsetFactor,o.polygonOffsetUnits=this.polygonOffsetUnits,o.dithering=this.dithering,o.alphaTest=this.alphaTest,o.alphaHash=this.alphaHash,o.alphaToCoverage=this.alphaToCoverage,o.premultipliedAlpha=this.premultipliedAlpha,o.forceSinglePass=this.forceSinglePass,o.allowOverride=this.allowOverride,o.visible=this.visible,o.toneMapped=this.toneMapped,o.name=this.name,this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(o.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(o.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(o.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(o.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(t).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(t).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(t).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(t).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(t).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(o.clippingPlanes=this.clippingPlanes.map(M=>M.toJSON())),this.rotation!==void 0&&(o.rotation=this.rotation),this.depthPacking!==void 0&&(o.depthPacking=this.depthPacking),this.linewidth!==void 0&&(o.linewidth=this.linewidth),this.linecap!==void 0&&(o.linecap=this.linecap),this.linejoin!==void 0&&(o.linejoin=this.linejoin),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.wireframe!==void 0&&(o.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(o.flatShading=this.flatShading),this.fog!==void 0&&(o.fog=this.fog),Object.keys(this.userData).length>0&&(o.userData=this.userData);function f(M){let y=[];for(let b in M){let E=M[b];delete E.metadata,y.push(E)}return y}if(i){let M=f(t.textures),y=f(t.images);M.length>0&&(o.textures=M),y.length>0&&(o.images=y)}return o}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(o=>new In().fromJSON(o))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let o=t.normalScale;Array.isArray(o)===!1&&(o=[o,o]),this.normalScale=new $t().fromArray(o)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,o=null;if(i!==null){let f=i.length;o=new Array(f);for(let M=0;M!==f;++M)o[M]=i[M].clone()}return this.clippingPlanes=o,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new at,u0=new at,Yr=new at,Zr=new at,er=class{constructor(t=new at,i=new at(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let o=i.dot(this.direction);return o<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=$n.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,i),$n.distanceToSquared(t))}distanceSqToSegment(t,i,o,f){u0.copy(t).add(i).multiplyScalar(.5),Yr.copy(i).sub(t).normalize(),Zr.copy(this.origin).sub(u0);let M=t.distanceTo(i)*.5,y=-this.direction.dot(Yr),b=Zr.dot(this.direction),E=-Zr.dot(Yr),A=Zr.lengthSq(),C=Math.abs(1-y*y),L,P,F,H;if(C>0)if(L=y*E-b,P=y*b-E,H=M*C,L>=0)if(P>=-H)if(P<=H){let X=1/C;L*=X,P*=X,F=L*(L+y*P+2*b)+P*(y*L+P+2*E)+A}else P=M,L=Math.max(0,-(y*P+b)),F=-L*L+P*(P+2*E)+A;else P=-M,L=Math.max(0,-(y*P+b)),F=-L*L+P*(P+2*E)+A;else P<=-H?(L=Math.max(0,-(-y*M+b)),P=L>0?-M:Math.min(Math.max(-M,-E),M),F=-L*L+P*(P+2*E)+A):P<=H?(L=0,P=Math.min(Math.max(-M,-E),M),F=P*(P+2*E)+A):(L=Math.max(0,-(y*M+b)),P=L>0?M:Math.min(Math.max(-M,-E),M),F=-L*L+P*(P+2*E)+A);else P=y>0?-M:M,L=Math.max(0,-(y*P+b)),F=-L*L+P*(P+2*E)+A;return o&&o.copy(this.origin).addScaledVector(this.direction,L),f&&f.copy(u0).addScaledVector(Yr,P),F}intersectSphere(t,i){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let o=$n.dot(this.direction),f=$n.dot($n)-o*o,M=t.radius*t.radius;if(f>M)return null;let y=Math.sqrt(M-f),b=o-y,E=o+y;return E<0?null:b<0?this.at(E,i):this.at(b,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(t.normal)+t.constant)/i;return o>=0?o:null}intersectPlane(t,i){let o=this.distanceToPlane(t);return o===null?null:this.at(o,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let o,f,M,y,b,E,A=1/this.direction.x,C=1/this.direction.y,L=1/this.direction.z,P=this.origin;return A>=0?(o=(t.min.x-P.x)*A,f=(t.max.x-P.x)*A):(o=(t.max.x-P.x)*A,f=(t.min.x-P.x)*A),C>=0?(M=(t.min.y-P.y)*C,y=(t.max.y-P.y)*C):(M=(t.max.y-P.y)*C,y=(t.min.y-P.y)*C),o>y||M>f||((M>o||isNaN(o))&&(o=M),(y<f||isNaN(f))&&(f=y),L>=0?(b=(t.min.z-P.z)*L,E=(t.max.z-P.z)*L):(b=(t.max.z-P.z)*L,E=(t.min.z-P.z)*L),o>E||b>f)||((b>o||o!==o)&&(o=b),(E<f||f!==f)&&(f=E),f<0)?null:this.at(o>=0?o:f,i)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,i,o,f,M){let y=this.origin,b=this.direction,E=b.x,A=b.y,C=b.z,L=t.x-y.x,P=t.y-y.y,F=t.z-y.z,H=i.x-y.x,X=i.y-y.y,N=i.z-y.z,k=o.x-y.x,B=o.y-y.y,G=o.z-y.z,Z=Math.abs(E),tt=Math.abs(A),$=Math.abs(C),D,Y,lt,nt,O,Q,R,K,gt,ft,j,Rt;if(Z>=tt&&Z>=$?(lt=E,Q=L,gt=H,Rt=k,E>=0?(D=A,Y=C,nt=P,O=F,R=X,K=N,ft=B,j=G):(D=C,Y=A,nt=F,O=P,R=N,K=X,ft=G,j=B)):tt>=$?(lt=A,Q=P,gt=X,Rt=B,A>=0?(D=C,Y=E,nt=F,O=L,R=N,K=H,ft=G,j=k):(D=E,Y=C,nt=L,O=F,R=H,K=N,ft=k,j=G)):(lt=C,Q=F,gt=N,Rt=G,C>=0?(D=E,Y=A,nt=L,O=P,R=H,K=X,ft=k,j=B):(D=A,Y=E,nt=P,O=L,R=X,K=H,ft=B,j=k)),lt===0)return null;let Mt=D/lt,bt=Y/lt,At=1/lt,qt=nt-Mt*Q,se=O-bt*Q,_t=R-Mt*gt,Dt=K-bt*gt,Ht=ft-Mt*Rt,Qt=j-bt*Rt,kt=Ht*Dt-Qt*_t,w=qt*Qt-se*Ht,Vt=_t*se-Dt*qt;if(f){if(kt<0||w<0||Vt<0)return null}else if((kt<0||w<0||Vt<0)&&(kt>0||w>0||Vt>0))return null;let Kt=kt+w+Vt;if(Kt===0)return null;let ct=At*(kt*Q+w*gt+Vt*Rt);return(Kt>0?ct<0:ct>0)?null:this.at(ct/Kt,M)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=w0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tl=new ge,Li=new er,Qr=new ei,wl=new at,Jr=new at,$r=new at,Kr=new at,f0=new at,jr=new at,Rl=new at,ta=new at,Pe=class extends en{constructor(t=new un,i=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,o=Object.keys(i);if(o.length>0){let f=i[o[0]];if(f!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let M=0,y=f.length;M<y;M++){let b=f[M].name||String(M);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=M}}}}getVertexPosition(t,i){let o=this.geometry,f=o.attributes.position,M=o.morphAttributes.position,y=o.morphTargetsRelative;i.fromBufferAttribute(f,t);let b=this.morphTargetInfluences;if(M&&b){jr.set(0,0,0);for(let E=0,A=M.length;E<A;E++){let C=b[E],L=M[E];C!==0&&(f0.fromBufferAttribute(L,t),y?jr.addScaledVector(f0,C):jr.addScaledVector(f0.sub(i),C))}i.add(jr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){let o=this.geometry,f=this.material,M=this.matrixWorld;f!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Qr.copy(o.boundingSphere),Qr.applyMatrix4(M),Li.copy(t.ray).recast(t.near),!(Qr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Qr,wl)===null||Li.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(Tl.copy(M).invert(),Li.copy(t.ray).applyMatrix4(Tl),!(o.boundingBox!==null&&Li.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(t,i,Li)))}_computeIntersections(t,i,o){let f,M=this.geometry,y=this.material,b=M.index,E=M.attributes.position,A=M.attributes.uv,C=M.attributes.uv1,L=M.attributes.normal,P=M.groups,F=M.drawRange;if(b!==null)if(Array.isArray(y))for(let H=0,X=P.length;H<X;H++){let N=P[H],k=y[N.materialIndex],B=Math.max(N.start,F.start),G=Math.min(b.count,Math.min(N.start+N.count,F.start+F.count));for(let Z=B,tt=G;Z<tt;Z+=3){let $=b.getX(Z),D=b.getX(Z+1),Y=b.getX(Z+2);f=ea(this,k,t,o,A,C,L,$,D,Y),f&&(f.faceIndex=Math.floor(Z/3),f.face.materialIndex=N.materialIndex,i.push(f))}}else{let H=Math.max(0,F.start),X=Math.min(b.count,F.start+F.count);for(let N=H,k=X;N<k;N+=3){let B=b.getX(N),G=b.getX(N+1),Z=b.getX(N+2);f=ea(this,y,t,o,A,C,L,B,G,Z),f&&(f.faceIndex=Math.floor(N/3),i.push(f))}}else if(E!==void 0)if(Array.isArray(y))for(let H=0,X=P.length;H<X;H++){let N=P[H],k=y[N.materialIndex],B=Math.max(N.start,F.start),G=Math.min(E.count,Math.min(N.start+N.count,F.start+F.count));for(let Z=B,tt=G;Z<tt;Z+=3){let $=Z,D=Z+1,Y=Z+2;f=ea(this,k,t,o,A,C,L,$,D,Y),f&&(f.faceIndex=Math.floor(Z/3),f.face.materialIndex=N.materialIndex,i.push(f))}}else{let H=Math.max(0,F.start),X=Math.min(E.count,F.start+F.count);for(let N=H,k=X;N<k;N+=3){let B=N,G=N+1,Z=N+2;f=ea(this,y,t,o,A,C,L,B,G,Z),f&&(f.faceIndex=Math.floor(N/3),i.push(f))}}}};function Zh(h,t,i,o,f,M,y,b){let E;if(t.side===on?E=o.intersectTriangle(y,M,f,!0,b):E=o.intersectTriangle(f,M,y,t.side===Ai,b),E===null)return null;ta.copy(b),ta.applyMatrix4(h.matrixWorld);let A=i.ray.origin.distanceTo(ta);return A<i.near||A>i.far?null:{distance:A,point:ta.clone(),object:h}}function ea(h,t,i,o,f,M,y,b,E,A){h.getVertexPosition(b,Jr),h.getVertexPosition(E,$r),h.getVertexPosition(A,Kr);let C=Zh(h,t,i,o,Jr,$r,Kr,Rl);if(C){let L=new at;_i.getBarycoord(Rl,Jr,$r,Kr,L),f&&(C.uv=_i.getInterpolatedAttribute(f,b,E,A,L,new $t)),M&&(C.uv1=_i.getInterpolatedAttribute(M,b,E,A,L,new $t)),y&&(C.normal=_i.getInterpolatedAttribute(y,b,E,A,L,new at),C.normal.dot(o.direction)>0&&C.normal.multiplyScalar(-1));let P={a:b,b:E,c:A,normal:new at,materialIndex:0};_i.getNormal(Jr,$r,Kr,P.normal),C.face=P,C.barycoord=L}return C}var xi=class extends tn{constructor(t=null,i=1,o=1,f,M,y,b,E,A=Ye,C=Ye,L,P){super(null,y,b,E,A,C,f,M,L,P),this.isDataTexture=!0,this.image={data:t,width:i,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends gn{constructor(t,i,o,f=1){super(t,i,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=f}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},is=new ge,Cl=new ge,na=[],Pl=new Bn,Qh=new ge,Vs=new Pe,Gs=new ei,Di=class extends Pe{constructor(t,i,o){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(o*16),16),this.instanceColor=null,this.morphTexture=null,this.count=o,this.boundingBox=null,this.boundingSphere=null;for(let f=0;f<o;f++)this.setMatrixAt(f,Qh)}computeBoundingBox(){let t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let o=0;o<i;o++)this.getMatrixAt(o,is),Pl.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Pl)}computeBoundingSphere(){let t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let o=0;o<i;o++)this.getMatrixAt(o,is),Gs.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Gs)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let o=i.morphTargetInfluences,f=this.morphTexture.source.data.data,M=o.length+1,y=t*M+1;for(let b=0;b<o.length;b++)o[b]=f[y+b]}raycast(t,i){let o=this.matrixWorld,f=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(o),t.ray.intersectsSphere(Gs)!==!1))for(let M=0;M<f;M++){this.getMatrixAt(M,is),Cl.multiplyMatrices(o,is),Vs.matrixWorld=Cl,Vs.raycast(t,na);for(let y=0,b=na.length;y<b;y++){let E=na[y];E.instanceId=M,E.object=this,i.push(E)}na.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){let o=i.morphTargetInfluences,f=o.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(f*this.count),f,this.count,Za,bn));let M=this.morphTexture.source.data.data,y=0;for(let A=0;A<o.length;A++)y+=o[A];let b=this.geometry.morphTargetsRelative?1:1-y,E=f*t;return M[E]=b,M.set(o,E+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ni=new ei,Jh=new $t(.5,.5),ia=new at,yi=class{constructor(t=new In,i=new In,o=new In,f=new In,M=new In,y=new In){this.planes=[t,i,o,f,M,y]}set(t,i,o,f,M,y){let b=this.planes;return b[0].copy(t),b[1].copy(i),b[2].copy(o),b[3].copy(f),b[4].copy(M),b[5].copy(y),this}copy(t){let i=this.planes;for(let o=0;o<6;o++)i[o].copy(t.planes[o]);return this}setFromProjectionMatrix(t,i=yn,o=!1){let f=this.planes,M=t.elements,y=M[0],b=M[1],E=M[2],A=M[3],C=M[4],L=M[5],P=M[6],F=M[7],H=M[8],X=M[9],N=M[10],k=M[11],B=M[12],G=M[13],Z=M[14],tt=M[15];if(f[0].setComponents(A-y,F-C,k-H,tt-B).normalize(),f[1].setComponents(A+y,F+C,k+H,tt+B).normalize(),f[2].setComponents(A+b,F+L,k+X,tt+G).normalize(),f[3].setComponents(A-b,F-L,k-X,tt-G).normalize(),o)f[4].setComponents(E,P,N,Z).normalize(),f[5].setComponents(A-E,F-P,k-N,tt-Z).normalize();else if(f[4].setComponents(A-E,F-P,k-N,tt-Z).normalize(),i===yn)f[5].setComponents(A+E,F+P,k+N,tt+Z).normalize();else if(i===hs)f[5].setComponents(E,P,N,Z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ni.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){Ni.center.set(0,0,0);let i=Jh.distanceTo(t.center);return Ni.radius=.7071067811865476+i,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let i=this.planes,o=t.center,f=-t.radius;for(let M=0;M<6;M++)if(i[M].distanceToPoint(o)<f)return!1;return!0}intersectsBox(t){let i=this.planes;for(let o=0;o<6;o++){let f=i[o];if(ia.x=f.normal.x>0?t.max.x:t.min.x,ia.y=f.normal.y>0?t.max.y:t.min.y,ia.z=f.normal.z>0?t.max.z:t.min.z,f.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let o=0;o<6;o++)if(i[o].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Il=new ge,Ea=class h{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,o=this._frustums;for(let f=0;f<i.length;f++){let M=i[f];Il.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),o[f]===void 0&&(o[f]=new yi),o[f].setFromProjectionMatrix(Il,M.coordinateSystem,M.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let o=0;o<this._count;o++)if(i[o].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let o=0;o<this._count;o++)if(i[o].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let o=0;o<this._count;o++)if(i[o].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let o=0;o<this._count;o++)if(i[o].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let o=0;o<this._count;o++)if(i[o].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,o=t._frustums;for(let f=0;f<t._count;f++)i[f]===void 0&&(i[f]=new yi),i[f].copy(o[f]);return this._count=t._count,this}clone(){return new h().copy(this)}};var Ms=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fl=new ge,_0=new er,sa=new ei,ra=new at,ir=class extends en{constructor(t=new un,i=new Ms){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){let o=this.geometry,f=this.matrixWorld,M=t.params.Points.threshold,y=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),sa.copy(o.boundingSphere),sa.applyMatrix4(f),sa.radius+=M,t.ray.intersectsSphere(sa)===!1)return;Fl.copy(f).invert(),_0.copy(t.ray).applyMatrix4(Fl);let b=M/((this.scale.x+this.scale.y+this.scale.z)/3),E=b*b,A=o.index,L=o.attributes.position;if(A!==null){let P=Math.max(0,y.start),F=Math.min(A.count,y.start+y.count);for(let H=P,X=F;H<X;H++){let N=A.getX(H);ra.fromBufferAttribute(L,N),kl(ra,N,E,f,t,i,this)}}else{let P=Math.max(0,y.start),F=Math.min(L.count,y.start+y.count);for(let H=P,X=F;H<X;H++)ra.fromBufferAttribute(L,H),kl(ra,H,E,f,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,o=Object.keys(i);if(o.length>0){let f=i[o[0]];if(f!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let M=0,y=f.length;M<y;M++){let b=f[M].name||String(M);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=M}}}}};function kl(h,t,i,o,f,M,y){let b=_0.distanceSqToPoint(h);if(b<i){let E=new at;_0.closestPointToPoint(h,E),E.applyMatrix4(o);let A=f.ray.origin.distanceTo(E);if(A<f.near||A>f.far)return;M.push({distance:A,distanceToRay:Math.sqrt(b),point:E,index:t,face:null,faceIndex:null,barycoord:null,object:y})}}var sr=class extends tn{constructor(t=[],i=Vi,o,f,M,y,b,E,A,C){super(t,i,o,f,M,y,b,E,A,C),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends tn{constructor(t,i,o,f,M,y,b,E,A){super(t,i,o,f,M,y,b,E,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends tn{constructor(t,i,o=kn,f,M,y,b=Ye,E=Ye,A,C=ti,L=1){if(C!==ti&&C!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let P={width:t,height:i,depth:L};super(P,f,M,y,b,E,C,o,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}},rr=class extends ii{constructor(t,i=kn,o=Vi,f,M,y=Ye,b=Ye,E,A=ti){let C={width:t,height:t,depth:1},L=[C,C,C,C,C,C];super(t,t,i,o,f,M,y,b,E,A),this.image=L,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class h extends un{constructor(t=1,i=1,o=1,f=1,M=1,y=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:o,widthSegments:f,heightSegments:M,depthSegments:y};let b=this;f=Math.floor(f),M=Math.floor(M),y=Math.floor(y);let E=[],A=[],C=[],L=[],P=0,F=0;H("z","y","x",-1,-1,o,i,t,y,M,0),H("z","y","x",1,-1,o,i,-t,y,M,1),H("x","z","y",1,1,t,o,i,f,y,2),H("x","z","y",1,-1,t,o,-i,f,y,3),H("x","y","z",1,-1,t,i,o,f,M,4),H("x","y","z",-1,-1,t,i,-o,f,M,5),this.setIndex(E),this.setAttribute("position",new Xe(A,3)),this.setAttribute("normal",new Xe(C,3)),this.setAttribute("uv",new Xe(L,2));function H(X,N,k,B,G,Z,tt,$,D,Y,lt){let nt=Z/D,O=tt/Y,Q=Z/2,R=tt/2,K=$/2,gt=D+1,ft=Y+1,j=0,Rt=0,Mt=new at;for(let bt=0;bt<ft;bt++){let At=bt*O-R;for(let qt=0;qt<gt;qt++){let se=qt*nt-Q;Mt[X]=se*B,Mt[N]=At*G,Mt[k]=K,A.push(Mt.x,Mt.y,Mt.z),Mt[X]=0,Mt[N]=0,Mt[k]=$>0?1:-1,C.push(Mt.x,Mt.y,Mt.z),L.push(qt/D),L.push(1-bt/Y),j+=1}}for(let bt=0;bt<Y;bt++)for(let At=0;At<D;At++){let qt=P+At+gt*bt,se=P+At+gt*(bt+1),_t=P+(At+1)+gt*(bt+1),Dt=P+(At+1)+gt*bt;E.push(qt,se,Dt),E.push(se,_t,Dt),Rt+=6}b.addGroup(F,Rt,lt),F+=Rt,P+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ta=class h extends un{constructor(t=[],i=[],o=1,f=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:o,detail:f};let M=[],y=[];b(f),A(o),C(),this.setAttribute("position",new Xe(M,3)),this.setAttribute("normal",new Xe(M.slice(),3)),this.setAttribute("uv",new Xe(y,2)),f===0?this.computeVertexNormals():this.normalizeNormals();function b(B){let G=new at,Z=new at,tt=new at;for(let $=0;$<i.length;$+=3)F(i[$+0],G),F(i[$+1],Z),F(i[$+2],tt),E(G,Z,tt,B)}function E(B,G,Z,tt){let $=tt+1,D=[];for(let Y=0;Y<=$;Y++){D[Y]=[];let lt=B.clone().lerp(Z,Y/$),nt=G.clone().lerp(Z,Y/$),O=$-Y;for(let Q=0;Q<=O;Q++)Q===0&&Y===$?D[Y][Q]=lt:D[Y][Q]=lt.clone().lerp(nt,Q/O)}for(let Y=0;Y<$;Y++)for(let lt=0;lt<2*($-Y)-1;lt++){let nt=Math.floor(lt/2);lt%2===0?(P(D[Y][nt+1]),P(D[Y+1][nt]),P(D[Y][nt])):(P(D[Y][nt+1]),P(D[Y+1][nt+1]),P(D[Y+1][nt]))}}function A(B){let G=new at;for(let Z=0;Z<M.length;Z+=3)G.x=M[Z+0],G.y=M[Z+1],G.z=M[Z+2],G.normalize().multiplyScalar(B),M[Z+0]=G.x,M[Z+1]=G.y,M[Z+2]=G.z}function C(){let B=new at;for(let G=0;G<M.length;G+=3){B.x=M[G+0],B.y=M[G+1],B.z=M[G+2];let Z=N(B)/2/Math.PI+.5,tt=k(B)/Math.PI+.5;y.push(Z,1-tt)}H(),L()}function L(){for(let B=0;B<y.length;B+=6){let G=y[B+0],Z=y[B+2],tt=y[B+4],$=Math.max(G,Z,tt),D=Math.min(G,Z,tt);$>.9&&D<.1&&(G<.2&&(y[B+0]+=1),Z<.2&&(y[B+2]+=1),tt<.2&&(y[B+4]+=1))}}function P(B){M.push(B.x,B.y,B.z)}function F(B,G){let Z=B*3;G.x=t[Z+0],G.y=t[Z+1],G.z=t[Z+2]}function H(){let B=new at,G=new at,Z=new at,tt=new at,$=new $t,D=new $t,Y=new $t;for(let lt=0,nt=0;lt<M.length;lt+=9,nt+=6){B.set(M[lt+0],M[lt+1],M[lt+2]),G.set(M[lt+3],M[lt+4],M[lt+5]),Z.set(M[lt+6],M[lt+7],M[lt+8]),$.set(y[nt+0],y[nt+1]),D.set(y[nt+2],y[nt+3]),Y.set(y[nt+4],y[nt+5]),tt.copy(B).add(G).add(Z).divideScalar(3);let O=N(tt);X($,nt+0,B,O),X(D,nt+2,G,O),X(Y,nt+4,Z,O)}}function X(B,G,Z,tt){tt<0&&B.x===1&&(y[G]=B.x-1),Z.x===0&&Z.z===0&&(y[G]=tt/2/Math.PI+.5)}function N(B){return Math.atan2(B.z,-B.x)}function k(B){return Math.atan2(-B.y,Math.sqrt(B.x*B.x+B.z*B.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.vertices,t.indices,t.radius,t.detail)}};var or=class h extends Ta{constructor(t=1,i=0){let o=(1+Math.sqrt(5))/2,f=[-1,o,0,1,o,0,-1,-o,0,1,-o,0,0,-1,o,0,1,o,0,-1,-o,0,1,-o,o,0,-1,o,0,1,-o,0,-1,-o,0,1],M=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(f,M,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new h(t.radius,t.detail)}};var Sn=class h extends un{constructor(t=1,i=1,o=1,f=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:o,heightSegments:f};let M=t/2,y=i/2,b=Math.floor(o),E=Math.floor(f),A=b+1,C=E+1,L=t/b,P=i/E,F=[],H=[],X=[],N=[];for(let k=0;k<C;k++){let B=k*P-y;for(let G=0;G<A;G++){let Z=G*L-M;H.push(Z,-B,0),X.push(0,0,1),N.push(G/b),N.push(1-k/E)}}for(let k=0;k<E;k++)for(let B=0;B<b;B++){let G=B+A*k,Z=B+A*(k+1),tt=B+1+A*(k+1),$=B+1+A*k;F.push(G,Z,$),F.push(Z,tt,$)}this.setIndex(F),this.setAttribute("position",new Xe(H,3)),this.setAttribute("normal",new Xe(X,3)),this.setAttribute("uv",new Xe(N,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.width,t.height,t.widthSegments,t.heightSegments)}};function qi(h){let t={};for(let i in h){t[i]={};for(let o in h[i]){let f=h[i][o];if(Ll(f))f.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][o]=null):t[i][o]=f.clone();else if(Array.isArray(f))if(Ll(f[0])){let M=[];for(let y=0,b=f.length;y<b;y++)M[y]=f[y].clone();t[i][o]=M}else t[i][o]=f.slice();else t[i][o]=f}}return t}function nn(h){let t={};for(let i=0;i<h.length;i++){let o=qi(h[i]);for(let f in o)t[f]=o[f]}return t}function Ll(h){return h&&(h.isColor||h.isMatrix3||h.isMatrix4||h.isVector2||h.isVector3||h.isVector4||h.isTexture||h.isQuaternion)}function $h(h){let t=[];for(let i=0;i<h.length;i++)t.push(h[i].clone());return t}function q0(h){let t=h.getRenderTarget();return t===null?h.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var li={clone:qi,merge:nn},Kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=$h(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let f in this.uniforms){let y=this.uniforms[f].value;y&&y.isTexture?i.uniforms[f]={type:"t",value:y.toJSON(t).uuid}:y&&y.isColor?i.uniforms[f]={type:"c",value:y.getHex()}:y&&y.isVector2?i.uniforms[f]={type:"v2",value:y.toArray()}:y&&y.isVector3?i.uniforms[f]={type:"v3",value:y.toArray()}:y&&y.isVector4?i.uniforms[f]={type:"v4",value:y.toArray()}:y&&y.isMatrix3?i.uniforms[f]={type:"m3",value:y.toArray()}:y&&y.isMatrix4?i.uniforms[f]={type:"m4",value:y.toArray()}:i.uniforms[f]={value:y}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let o={};for(let f in this.extensions)this.extensions[f]===!0&&(o[f]=!0);return Object.keys(o).length>0&&(i.extensions=o),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(let o in t.uniforms){let f=t.uniforms[o];switch(this.uniforms[o]={},f.type){case"t":this.uniforms[o].value=i[f.value]||null;break;case"c":this.uniforms[o].value=new zt().setHex(f.value);break;case"v2":this.uniforms[o].value=new $t().fromArray(f.value);break;case"v3":this.uniforms[o].value=new at().fromArray(f.value);break;case"v4":this.uniforms[o].value=new Te().fromArray(f.value);break;case"m3":this.uniforms[o].value=new oe().fromArray(f.value);break;case"m4":this.uniforms[o].value=new ge().fromArray(f.value);break;default:this.uniforms[o].value=f.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let o in t.extensions)this.extensions[o]=t.extensions[o];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xs=class extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ui=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wa=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ss(h,t){return!h||h.constructor===t?h:typeof t.BYTES_PER_ELEMENT=="number"?new t(h):Array.prototype.slice.call(h)}function aa(h){return h!==void 0&&h.inTangents!==void 0&&h.outTangents!==void 0}var vi=class{constructor(t,i,o,f){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=f!==void 0?f:new i.constructor(o),this.sampleValues=i,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,o=this._cachedIndex,f=i[o],M=i[o-1];n:{t:{let y;e:{i:if(!(t<f)){for(let b=o+2;;){if(f===void 0){if(t<M)break i;return o=i.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===b)break;if(M=f,f=i[++o],t<f)break t}y=i.length;break e}if(!(t>=M)){let b=i[1];t<b&&(o=2,M=b);for(let E=o-2;;){if(M===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===E)break;if(f=M,M=i[--o-1],t>=M)break t}y=o,o=0;break e}break n}for(;o<y;){let b=o+y>>>1;t<i[b]?y=b:o=b+1}if(f=i[o],M=i[o-1],M===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(f===void 0)return o=i.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,M,f)}return this.interpolate_(o,M,t,f)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,o=this.sampleValues,f=this.valueSize,M=t*f;for(let y=0;y!==f;++y)i[y]=o[M+y];return i}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends vi{constructor(t,i,o,f){super(t,i,o,f),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:m0,endingEnd:m0}}intervalChanged_(t,i,o){let f=this.parameterPositions,M=t-2,y=t+1,b=f[M],E=f[y];if(b===void 0)switch(this.getSettings_().endingStart){case g0:M=t,b=2*i-o;break;case M0:M=f.length-2,b=i+f[M]-f[M+1];break;default:M=t,b=o}if(E===void 0)switch(this.getSettings_().endingEnd){case g0:y=t,E=2*o-i;break;case M0:y=1,E=o+f[1]-f[0];break;default:y=t-1,E=i}let A=(o-i)*.5,C=this.valueSize;this._weightPrev=A/(i-b),this._weightNext=A/(E-o),this._offsetPrev=M*C,this._offsetNext=y*C}interpolate_(t,i,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=t*b,A=E-b,C=this._offsetPrev,L=this._offsetNext,P=this._weightPrev,F=this._weightNext,H=(o-i)/(f-i),X=H*H,N=X*H,k=-P*N+2*P*X-P*H,B=(1+P)*N+(-1.5-2*P)*X+(-.5+P)*H+1,G=(-1-F)*N+(1.5+F)*X+.5*H,Z=F*N-F*X;for(let tt=0;tt!==b;++tt)M[tt]=k*y[C+tt]+B*y[A+tt]+G*y[E+tt]+Z*y[L+tt];return M}},Pa=class extends vi{constructor(t,i,o,f){super(t,i,o,f)}interpolate_(t,i,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=t*b,A=E-b,C=(o-i)/(f-i),L=1-C;for(let P=0;P!==b;++P)M[P]=y[A+P]*L+y[E+P]*C;return M}},Ia=class extends vi{constructor(t,i,o,f){super(t,i,o,f)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends vi{interpolate_(t,i,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=t*b,A=E-b,C=this.inTangents,L=this.outTangents;if(!C||!L){let H=(o-i)/(f-i),X=1-H;for(let N=0;N!==b;++N)M[N]=y[A+N]*X+y[E+N]*H;return M}let P=b*2,F=t-1;for(let H=0;H!==b;++H){let X=y[A+H],N=y[E+H],k=F*P+H*2,B=L[k],G=L[k+1],Z=t*P+H*2,tt=C[Z],$=C[Z+1],D=eu(o,i,B,tt,f);M[H]=Rc(D,X,G,$,N)}return M}};function Rc(h,t,i,o,f){let M=1-h;return M*M*M*t+3*M*M*h*i+3*M*h*h*o+h*h*h*f}function tu(h,t,i,o,f){let M=1-h;return 3*M*M*(i-t)+6*M*h*(o-i)+3*h*h*(f-o)}function eu(h,t,i,o,f){let M=(h-t)/(f-t);for(let y=0;y<8;y++){let b=Rc(M,t,i,o,f)-h;if(Math.abs(b)<1e-10)break;let E=tu(M,t,i,o,f);if(Math.abs(E)<1e-10)break;M=Math.max(0,Math.min(1,M-b/E))}return M}var Mn=class{constructor(t,i,o,f){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ss(i,this.TimeBufferType),this.values=ss(o,this.ValueBufferType),this.setInterpolation(f||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,o;if(i.toJSON!==this.toJSON)o=i.toJSON(t);else{o={name:t.name,times:ss(t.times,Array),values:ss(t.values,Array)};let f=t.getInterpolation();f!==t.DefaultInterpolation&&(o.interpolation=f),aa(t.settings)&&(o.settings={inTangents:ss(t.settings.inTangents,Array),outTangents:ss(t.settings.outTangents,Array)})}return o.type=t.ValueTypeName,o}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let i=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(i.inTangents=this.settings.inTangents,i.outTangents=this.settings.outTangents),i}setInterpolation(t){let i;switch(t){case Ys:i=this.InterpolantFactoryMethodDiscrete;break;case va:i=this.InterpolantFactoryMethodLinear;break;case ca:i=this.InterpolantFactoryMethodSmooth;break;case p0:i=this.InterpolantFactoryMethodBezier;break}if(i===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(o);return ee("KeyframeTrack:",o),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return p0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let o=0,f=i.length;o!==f;++o)i[o]+=t;aa(this.settings)&&(Nl(this.settings.inTangents,t),Nl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let i=this.times;for(let o=0,f=i.length;o!==f;++o)i[o]*=t;aa(this.settings)&&(Dl(this.settings.inTangents,t),Dl(this.settings.outTangents,t))}return this}trim(t,i){let o=this.times,f=o.length,M=0,y=f-1;for(;M!==f&&o[M]<t;)++M;for(;y!==-1&&o[y]>i;)--y;if(++y,M!==0||y!==f){M>=y&&(y=Math.max(y,1),M=y-1);let b=this.getValueSize();this.times=o.slice(M,y),this.values=this.values.slice(M*b,y*b)}return this}validate(){let t=!0,i=this.getValueSize();i-Math.floor(i)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let o=this.times,f=this.values,M=o.length;M===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let y=null;for(let b=0;b!==M;b++){let E=o[b];if(typeof E=="number"&&isNaN(E)){re("KeyframeTrack: Time is not a valid number.",this,b,E),t=!1;break}if(y!==null&&y>E){re("KeyframeTrack: Out of order keys.",this,b,E,y),t=!1;break}y=E}if(f!==void 0&&gh(f))for(let b=0,E=f.length;b!==E;++b){let A=f[b];if(isNaN(A)){re("KeyframeTrack: Value is not a valid number.",this,b,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),o=this.getValueSize(),f=this.getInterpolation()===ca,M=t.length-1,y=1;for(let b=1;b<M;++b){let E=!1,A=t[b],C=t[b+1];if(A!==C&&(b!==1||A!==t[0]))if(f)E=!0;else{let L=b*o,P=L-o,F=L+o;for(let H=0;H!==o;++H){let X=i[L+H];if(X!==i[P+H]||X!==i[F+H]){E=!0;break}}}if(E){if(b!==y){t[y]=t[b];let L=b*o,P=y*o;for(let F=0;F!==o;++F)i[P+F]=i[L+F]}++y}}if(M>0){t[y]=t[M];for(let b=M*o,E=y*o,A=0;A!==o;++A)i[E+A]=i[b+A];++y}return y!==t.length?(this.times=t.slice(0,y),this.values=i.slice(0,y*o)):(this.times=t,this.values=i),this}clone(){let t=this.times.slice(),i=this.values.slice(),o=this.constructor,f=new o(this.name,t,i);return f.createInterpolant=this.createInterpolant,aa(this.settings)&&(f.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),f}};function Nl(h,t){for(let i=0,o=h.length;i!==o;i+=2)h[i]+=t}function Dl(h,t){for(let i=0,o=h.length;i!==o;i+=2)h[i]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=va;var Si=class extends Mn{constructor(t,i,o){super(t,i,o)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Ys;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Mn{constructor(t,i,o,f){super(t,i,o,f)}};ka.prototype.ValueTypeName="color";var La=class extends Mn{constructor(t,i,o,f){super(t,i,o,f)}};La.prototype.ValueTypeName="number";var Na=class extends vi{constructor(t,i,o,f){super(t,i,o,f)}interpolate_(t,i,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=(o-i)/(f-i),A=t*b;for(let C=A+b;A!==C;A+=4)Ee.slerpFlat(M,0,y,A-b,y,A,E);return M}},lr=class extends Mn{constructor(t,i,o,f){super(t,i,o,f)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Mn{constructor(t,i,o){super(t,i,o)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ys;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Mn{constructor(t,i,o,f){super(t,i,o,f)}};Da.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(h,t){this.enabled!==!1&&(Ul(h)||(this.files[h]=t))},get:function(h){if(this.enabled!==!1&&!Ul(h))return this.files[h]},remove:function(h){delete this.files[h]},clear:function(){this.files={}}};function Ul(h){try{let t=h.slice(h.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ua=class{constructor(t,i,o){let f=this,M=!1,y=0,b=0,E,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=o,this._abortController=null,this.itemStart=function(C){b++,M===!1&&f.onStart!==void 0&&f.onStart(C,y,b),M=!0},this.itemEnd=function(C){y++,f.onProgress!==void 0&&f.onProgress(C,y,b),y===b&&(M=!1,f.onLoad!==void 0&&f.onLoad())},this.itemError=function(C){f.onError!==void 0&&f.onError(C)},this.resolveURL=function(C){return C=C.normalize("NFC"),E?E(C):C},this.setURLModifier=function(C){return E=C,this},this.addHandler=function(C,L){return A.push(C,L),this},this.removeHandler=function(C){let L=A.indexOf(C);return L!==-1&&A.splice(L,2),this},this.getHandler=function(C){for(let L=0,P=A.length;L<P;L+=2){let F=A[L],H=A[L+1];if(F.global&&(F.lastIndex=0),F.test(C))return H}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cc=new Ua,ys=class{constructor(t){this.manager=t!==void 0?t:Cc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){let o=this;return new Promise(function(f,M){o.load(t,f,i,M)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=new WeakMap,Oa=class extends ys{constructor(t){super(t)}load(t,i,o,f){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let M=this,y=ua.get(`image:${t}`);if(y!==void 0){if(y.complete===!0)M.manager.itemStart(t),setTimeout(function(){i&&i(y),M.manager.itemEnd(t)},0);else{let L=rs.get(y);L===void 0&&(L=[],rs.set(y,L)),L.push({onLoad:i,onError:f})}return y}let b=us("img");function E(){C(),i&&i(this);let L=rs.get(this)||[];for(let P=0;P<L.length;P++){let F=L[P];F.onLoad&&F.onLoad(this)}rs.delete(this),M.manager.itemEnd(t)}function A(L){C(),f&&f(L),ua.remove(`image:${t}`);let P=rs.get(this)||[];for(let F=0;F<P.length;F++){let H=P[F];H.onError&&H.onError(L)}rs.delete(this),M.manager.itemError(t),M.manager.itemEnd(t)}function C(){b.removeEventListener("load",E,!1),b.removeEventListener("error",A,!1)}return b.addEventListener("load",E,!1),b.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(b.crossOrigin=this.crossOrigin),ua.add(`image:${t}`,b),M.manager.itemStart(t),b.fetchPriority=this.priority,b.src=t,b}};var cr=class extends ys{constructor(t){super(t)}load(t,i,o,f){let M=new tn,y=new Oa(this.manager);return y.setPriority(this.priority),y.setCache(this.cache),y.setCrossOrigin(this.crossOrigin),y.setPath(this.path),y.load(t,function(b){M.image=b,M.needsUpdate=!0,i!==void 0&&i(M)},o,f),M}},Ba=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}};var d0=new ge,Ol=new at,Bl=new at,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera;Ol.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Bl),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,o,f){d0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o.setFromProjectionMatrix(d0,t.coordinateSystem,t.reversedDepth);let M=this._frameExtents,y=f?f.z/M.x:1,b=f?f.w/M.y:1,E=f?f.x/M.x:0,A=f?f.y/M.y:0;t.coordinateSystem===hs||t.reversedDepth?i.set(.5*y,0,0,.5*y+E,0,.5*b,0,.5*b+A,0,0,1,0,0,0,0,1):i.set(.5*y,0,0,.5*y+E,0,.5*b,0,.5*b+A,0,0,.5,.5,0,0,0,1),i.multiply(d0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oa=new at,la=new Ee,Dn=new at,hr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,i,o=!1){super.updateWorldMatrix(t,i,o),this.matrixWorld.decompose(oa,la,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mi=new at,zl=new $t,Hl=new $t,je=class extends hr{constructor(t=50,i=1,o=.1,f=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=o,this.far=f,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,o){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,i){return this.getViewBounds(t,zl,Hl),i.subVectors(Hl,zl)}setViewOffset(t,i,o,f,M,y){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=o,this.view.offsetY=f,this.view.width=M,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(Ws*.5*this.fov)/this.zoom,o=2*i,f=this.aspect*o,M=-.5*f,y=this.view;if(this.view!==null&&this.view.enabled){let E=y.fullWidth,A=y.fullHeight;M+=y.offsetX*f/E,i-=y.offsetY*o/A,f*=y.width/E,o*=y.height/A}let b=this.filmOffset;b!==0&&(M+=t*b/this.getFilmWidth()),this.projectionMatrix.makePerspective(M,M+f,i,i-o,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}};var Oi=class extends hr{constructor(t=-1,i=1,o=1,f=-1,M=.1,y=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=o,this.bottom=f,this.near=M,this.far=y,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,o,f,M,y){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=o,this.view.offsetY=f,this.view.width=M,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,f=(this.top+this.bottom)/2,M=o-t,y=o+t,b=f+i,E=f-i;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,C=(this.top-this.bottom)/this.view.fullHeight/this.zoom;M+=A*this.view.offsetX,y=M+A*this.view.width,b-=C*this.view.offsetY,E=b-C*this.view.height}this.projectionMatrix.makeOrthographic(M,y,b,E,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}},x0=class extends za{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends Ba{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new x0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}};var as=-90,os=1,Ss=class extends en{constructor(t,i,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let f=new je(as,os,t,i);f.layers=this.layers,this.add(f);let M=new je(as,os,t,i);M.layers=this.layers,this.add(M);let y=new je(as,os,t,i);y.layers=this.layers,this.add(y);let b=new je(as,os,t,i);b.layers=this.layers,this.add(b);let E=new je(as,os,t,i);E.layers=this.layers,this.add(E);let A=new je(as,os,t,i);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[o,f,M,y,b,E]=i;for(let A of i)this.remove(A);if(t===yn)o.up.set(0,1,0),o.lookAt(1,0,0),f.up.set(0,1,0),f.lookAt(-1,0,0),M.up.set(0,0,-1),M.lookAt(0,1,0),y.up.set(0,0,1),y.lookAt(0,-1,0),b.up.set(0,1,0),b.lookAt(0,0,1),E.up.set(0,1,0),E.lookAt(0,0,-1);else if(t===hs)o.up.set(0,-1,0),o.lookAt(-1,0,0),f.up.set(0,-1,0),f.lookAt(1,0,0),M.up.set(0,0,1),M.lookAt(0,1,0),y.up.set(0,0,-1),y.lookAt(0,-1,0),b.up.set(0,-1,0),b.lookAt(0,0,1),E.up.set(0,-1,0),E.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of i)this.add(A),A.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:f}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[M,y,b,E,A,C]=this.children,L=t.getRenderTarget(),P=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),H=t.xr.enabled;t.xr.enabled=!1;let X=o.texture.mipmapsAutoUpdate;o.texture.mipmapsAutoUpdate=!1;let N=!1;t.isWebGLRenderer===!0?N=t.state.buffers.depth.getReversed():N=t.reversedDepthBuffer,t.setRenderTarget(o,0,f),N&&t.autoClear===!1&&t.clearDepth(),t.render(i,M),t.setRenderTarget(o,1,f),N&&t.autoClear===!1&&t.clearDepth(),t.render(i,y),t.setRenderTarget(o,2,f),N&&t.autoClear===!1&&t.clearDepth(),t.render(i,b),t.setRenderTarget(o,3,f),N&&t.autoClear===!1&&t.clearDepth(),t.render(i,E),t.setRenderTarget(o,4,f),N&&t.autoClear===!1&&t.clearDepth(),t.render(i,A),o.texture.mipmapsAutoUpdate=X,t.setRenderTarget(o,5,f),N&&t.autoClear===!1&&t.clearDepth(),t.render(i,C),t.setRenderTarget(L,P,F),t.xr.enabled=H,o.texture.needsPMREMUpdate=!0}},Ha=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ur=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=nu.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nu(){this._document.hidden===!1&&this.reset()}var W0="\\[\\]\\.:\\/",iu=new RegExp("["+W0+"]","g"),X0="[^"+W0+"]",su="[^"+W0.replace("\\.","")+"]",ru=/((?:WC+[\/:])*)/.source.replace("WC",X0),au=/(WCOD+)?/.source.replace("WCOD",su),ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",X0),lu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",X0),cu=new RegExp("^"+ru+au+ou+lu+"$"),hu=["material","materials","bones","map"],y0=class{constructor(t,i,o){let f=o||Ae.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,f)}getValue(t,i){this.bind();let o=this._targetGroup.nCachedObjects_,f=this._bindings[o];f!==void 0&&f.getValue(t,i)}setValue(t,i){let o=this._bindings;for(let f=this._targetGroup.nCachedObjects_,M=o.length;f!==M;++f)o[f].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=t.length;i!==o;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=t.length;i!==o;++i)t[i].unbind()}},Ae=class h{constructor(t,i,o){this.path=i,this.parsedPath=o||h.parseTrackName(i),this.node=h.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,o){return t&&t.isAnimationObjectGroup?new h.Composite(t,i,o):new h(t,i,o)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(iu,"")}static parseTrackName(t){let i=cu.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let o={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},f=o.nodeName&&o.nodeName.lastIndexOf(".");if(f!==void 0&&f!==-1){let M=o.nodeName.substring(f+1);hu.indexOf(M)!==-1&&(o.nodeName=o.nodeName.substring(0,f),o.objectName=M)}if(o.propertyName===null||o.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return o}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let o=t.skeleton.getBoneByName(i);if(o!==void 0)return o}if(t.children){let o=function(M){for(let y=0;y<M.length;y++){let b=M[y];if(b.name===i||b.uuid===i)return b;let E=o(b.children);if(E)return E}return null},f=o(t.children);if(f)return f}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)t[i++]=o[f]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)o[f]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)o[f]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)o[f]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,o=i.objectName,f=i.propertyName,M=i.propertyIndex;if(t||(t=h.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let A=i.objectIndex;switch(o){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let C=0;C<t.length;C++)if(t[C].name===A){A=C;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[o]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[o]}if(A!==void 0){if(t[A]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let y=t[f];if(y===void 0){let A=i.nodeName;re("PropertyBinding: Trying to update property for track: "+A+"."+f+" but it wasn't found.",t);return}let b=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?b=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(b=this.Versioning.MatrixWorldNeedsUpdate);let E=this.BindingType.Direct;if(M!==void 0){if(f==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[M]!==void 0&&(M=t.morphTargetDictionary[M])}E=this.BindingType.ArrayElement,this.resolvedProperty=y,this.propertyIndex=M}else y.fromArray!==void 0&&y.toArray!==void 0?(E=this.BindingType.HasFromToArray,this.resolvedProperty=y):Array.isArray(y)?(E=this.BindingType.EntireArray,this.resolvedProperty=y):this.propertyName=f;this.getValue=this.GetterByBindingType[E],this.setValue=this.SetterByBindingTypeAndVersioning[E][b]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=y0;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var am=new Float32Array(1);var v0=class{static{this.prototype.isMatrix2=!0}constructor(t,i,o,f){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,o,f)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let o=0;o<4;o++)this.elements[o]=t[o+i];return this}set(t,i,o,f){let M=this.elements;return M[0]=t,M[2]=i,M[1]=o,M[3]=f,this}};function Y0(h,t,i,o){let f=uu(o);switch(i){case k0:return h*t;case Za:return h*t/f.components*f.byteLength;case Qa:return h*t/f.components*f.byteLength;case Ei:return h*t*2/f.components*f.byteLength;case Ja:return h*t*2/f.components*f.byteLength;case L0:return h*t*3/f.components*f.byteLength;case Ln:return h*t*4/f.components*f.byteLength;case $a:return h*t*4/f.components*f.byteLength;case yr:case vr:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*16;case ja:case eo:return Math.max(h,16)*Math.max(t,8)/4;case Ka:case to:return Math.max(h,8)*Math.max(t,8)/2;case no:case io:case ro:case ao:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*8;case so:case Ar:case oo:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((h+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((h+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((h+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((h+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((h+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((h+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((h+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((h+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((h+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((h+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((h+9)/10)*Math.floor((t+9)/10)*16;case vo:return Math.floor((h+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((h+11)/12)*Math.floor((t+11)/12)*16;case bo:case Ao:case Eo:return Math.ceil(h/4)*Math.ceil(t/4)*16;case To:case wo:return Math.ceil(h/4)*Math.ceil(t/4)*8;case Er:case Ro:return Math.ceil(h/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function uu(h){switch(h){case dn:case C0:return{byteLength:1,components:1};case Ts:case P0:case Be:return{byteLength:2,components:1};case Xa:case Ya:return{byteLength:2,components:4};case kn:case Wa:case bn:return{byteLength:4,components:1};case I0:case F0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${h}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $c(){let h=null,t=!1,i=null,o=null;function f(M,y){o=h.requestAnimationFrame(f),i(M,y)}return{start:function(){t!==!0&&i!==null&&h!==null&&(o=h.requestAnimationFrame(f),t=!0)},stop:function(){h!==null&&h.cancelAnimationFrame(o),t=!1},setAnimationLoop:function(M){i=M},setContext:function(M){h=M}}}function du(h){let t=new WeakMap;function i(b,E){let A=b.array,C=b.usage,L=A.byteLength,P=h.createBuffer();h.bindBuffer(E,P),h.bufferData(E,A,C),b.onUploadCallback();let F;if(A instanceof Float32Array)F=h.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)F=h.HALF_FLOAT;else if(A instanceof Uint16Array)b.isFloat16BufferAttribute?F=h.HALF_FLOAT:F=h.UNSIGNED_SHORT;else if(A instanceof Int16Array)F=h.SHORT;else if(A instanceof Uint32Array)F=h.UNSIGNED_INT;else if(A instanceof Int32Array)F=h.INT;else if(A instanceof Int8Array)F=h.BYTE;else if(A instanceof Uint8Array)F=h.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)F=h.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:P,type:F,bytesPerElement:A.BYTES_PER_ELEMENT,version:b.version,size:L}}function o(b,E,A){let C=E.array,L=E.updateRanges;if(h.bindBuffer(A,b),L.length===0)h.bufferSubData(A,0,C);else{L.sort((F,H)=>F.start-H.start);let P=0;for(let F=1;F<L.length;F++){let H=L[P],X=L[F];X.start<=H.start+H.count+1?H.count=Math.max(H.count,X.start+X.count-H.start):(++P,L[P]=X)}L.length=P+1;for(let F=0,H=L.length;F<H;F++){let X=L[F];h.bufferSubData(A,X.start*C.BYTES_PER_ELEMENT,C,X.start,X.count)}E.clearUpdateRanges()}E.onUploadCallback()}function f(b){return b.isInterleavedBufferAttribute&&(b=b.data),t.get(b)}function M(b){b.isInterleavedBufferAttribute&&(b=b.data);let E=t.get(b);E&&(h.deleteBuffer(E.buffer),t.delete(b))}function y(b,E){if(b.isInterleavedBufferAttribute&&(b=b.data),b.isGLBufferAttribute){let C=t.get(b);(!C||C.version<b.version)&&t.set(b,{buffer:b.buffer,type:b.type,bytesPerElement:b.elementSize,version:b.version});return}let A=t.get(b);if(A===void 0)t.set(b,i(b,E));else if(A.version<b.version){if(A.size!==b.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(A.buffer,b,E),A.version=b.version}}return{get:f,remove:M,update:y}}var pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Au=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ru=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ou=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,af=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ff=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,df=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Af=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ed=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,id=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,od=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ld=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,md=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Md=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ed=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Id=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ld=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ud=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Od=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:pu,alphahash_pars_fragment:mu,alphamap_fragment:gu,alphamap_pars_fragment:Mu,alphatest_fragment:_u,alphatest_pars_fragment:xu,aomap_fragment:yu,aomap_pars_fragment:vu,batching_pars_vertex:Su,batching_vertex:bu,begin_vertex:Au,beginnormal_vertex:Eu,bsdfs:Tu,iridescence_fragment:wu,bumpmap_pars_fragment:Ru,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Pu,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Fu,color_fragment:ku,color_pars_fragment:Lu,color_pars_vertex:Nu,color_vertex:Du,common:Uu,defaultnormal_vertex:Ou,displacementmap_pars_vertex:Bu,displacementmap_vertex:zu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Vu,colorspace_fragment:Gu,colorspace_pars_fragment:qu,envmap_fragment:Wu,envmap_common_pars_fragment:Xu,envmap_pars_fragment:Yu,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:af,envmap_vertex:Qu,fog_vertex:Ju,fog_pars_vertex:$u,fog_fragment:Ku,fog_pars_fragment:ju,gradientmap_pars_fragment:tf,lightmap_pars_fragment:ef,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:of,lights_toon_pars_fragment:lf,lights_phong_fragment:cf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:ff,lights_fragment_begin:df,lights_fragment_maps:pf,lights_fragment_end:mf,lightprobes_pars_fragment:gf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:yf,map_fragment:vf,map_pars_fragment:Sf,map_particle_fragment:bf,map_particle_pars_fragment:Af,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:Tf,morphinstance_vertex:wf,morphcolor_vertex:Rf,morphnormal_vertex:Cf,morphtarget_pars_vertex:Pf,morphtarget_vertex:If,normal_fragment_begin:Ff,normal_fragment_maps:kf,normal_pars_fragment:Lf,normal_pars_vertex:Nf,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:Hf,opaque_fragment:Vf,packing:Gf,premultiplied_alpha_fragment:qf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:Yf,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:$f,shadowmap_vertex:Kf,shadowmask_pars_fragment:jf,skinbase_vertex:td,skinning_pars_vertex:ed,skinning_vertex:nd,skinnormal_vertex:id,specularmap_fragment:sd,specularmap_pars_fragment:rd,tonemapping_fragment:ad,tonemapping_pars_fragment:od,transmission_fragment:ld,transmission_pars_fragment:cd,uv_pars_fragment:hd,uv_pars_vertex:ud,uv_vertex:fd,worldpos_vertex:dd,background_vert:pd,background_frag:md,backgroundCube_vert:gd,backgroundCube_frag:Md,cube_vert:_d,cube_frag:xd,depth_vert:yd,depth_frag:vd,distance_vert:Sd,distance_frag:bd,equirect_vert:Ad,equirect_frag:Ed,linedashed_vert:Td,linedashed_frag:wd,meshbasic_vert:Rd,meshbasic_frag:Cd,meshlambert_vert:Pd,meshlambert_frag:Id,meshmatcap_vert:Fd,meshmatcap_frag:kd,meshnormal_vert:Ld,meshnormal_frag:Nd,meshphong_vert:Dd,meshphong_frag:Ud,meshphysical_vert:Od,meshphysical_frag:Bd,meshtoon_vert:zd,meshtoon_frag:Hd,points_vert:Vd,points_frag:Gd,shadow_vert:qd,shadow_frag:Wd,sprite_vert:Xd,sprite_frag:Yd},Ot={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Gn={basic:{uniforms:nn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:nn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:nn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:nn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:nn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:nn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:nn([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:nn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:nn([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:nn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:nn([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:nn([Ot.common,Ot.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:nn([Ot.lights,Ot.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Gn.physical={uniforms:nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Po={r:0,b:0,g:0},Zd=new ge,Kc=new oe;Kc.set(-1,0,0,0,1,0,0,0,1);function Qd(h,t,i,o,f,M){let y=new zt(0),b=f===!0?0:1,E,A,C=null,L=0,P=null;function F(B){let G=B.isScene===!0?B.background:null;if(G&&G.isTexture){let Z=B.backgroundBlurriness>0;G=t.get(G,Z)}return G}function H(B){let G=!1,Z=F(B);Z===null?N(y,b):Z&&Z.isColor&&(N(Z,1),G=!0);let tt=h.xr.getEnvironmentBlendMode();tt==="additive"?i.buffers.color.setClear(0,0,0,1,M):tt==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,M),(h.autoClear||G)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),h.clear(h.autoClearColor,h.autoClearDepth,h.autoClearStencil))}function X(B,G){let Z=F(G);Z&&Z.isCubeTexture?(A===void 0&&(A=new Pe(new zn(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:qi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(tt,$,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(A)),A.material.uniforms.envMap.value=Z,A.material.uniforms.backgroundBlurriness.value=G.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Zd.makeRotationFromEuler(G.backgroundRotation)).transpose(),Z.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(Kc),A.material.toneMapped=ue.getTransfer(Z.colorSpace)!==me,(C!==Z||L!==Z.version||P!==h.toneMapping)&&(A.material.needsUpdate=!0,C=Z,L=Z.version,P=h.toneMapping),A.layers.enableAll(),B.unshift(A,A.geometry,A.material,0,0,null)):Z&&Z.isTexture&&(E===void 0&&(E=new Pe(new Sn(2,2),new Ie({name:"BackgroundMaterial",uniforms:qi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(E)),E.material.uniforms.t2D.value=Z,E.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,E.material.toneMapped=ue.getTransfer(Z.colorSpace)!==me,Z.matrixAutoUpdate===!0&&Z.updateMatrix(),E.material.uniforms.uvTransform.value.copy(Z.matrix),(C!==Z||L!==Z.version||P!==h.toneMapping)&&(E.material.needsUpdate=!0,C=Z,L=Z.version,P=h.toneMapping),E.layers.enableAll(),B.unshift(E,E.geometry,E.material,0,0,null))}function N(B,G){B.getRGB(Po,q0(h)),i.buffers.color.setClear(Po.r,Po.g,Po.b,G,M)}function k(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0)}return{getClearColor:function(){return y},setClearColor:function(B,G=1){y.set(B),b=G,N(y,b)},getClearAlpha:function(){return b},setClearAlpha:function(B){b=B,N(y,b)},render:H,addToRenderList:X,dispose:k}}function Jd(h,t){let i=h.getParameter(h.MAX_VERTEX_ATTRIBS),o={},f=P(null),M=f,y=!1;function b(O,Q,R,K,gt){let ft=!1,j=L(O,K,R,Q);M!==j&&(M=j,A(M.object)),ft=F(O,K,R,gt),ft&&H(O,K,R,gt),gt!==null&&t.update(gt,h.ELEMENT_ARRAY_BUFFER),(ft||y)&&(y=!1,Z(O,Q,R,K),gt!==null&&h.bindBuffer(h.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function E(){return h.createVertexArray()}function A(O){return h.bindVertexArray(O)}function C(O){return h.deleteVertexArray(O)}function L(O,Q,R,K){let gt=K.wireframe===!0,ft=o[Q.id];ft===void 0&&(ft={},o[Q.id]=ft);let j=O.isInstancedMesh===!0?O.id:0,Rt=ft[j];Rt===void 0&&(Rt={},ft[j]=Rt);let Mt=Rt[R.id];Mt===void 0&&(Mt={},Rt[R.id]=Mt);let bt=Mt[gt];return bt===void 0&&(bt=P(E()),Mt[gt]=bt),bt}function P(O){let Q=[],R=[],K=[];for(let gt=0;gt<i;gt++)Q[gt]=0,R[gt]=0,K[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:R,attributeDivisors:K,object:O,attributes:{},index:null}}function F(O,Q,R,K){let gt=M.attributes,ft=Q.attributes,j=0,Rt=R.getAttributes();for(let Mt in Rt)if(Rt[Mt].location>=0){let At=gt[Mt],qt=ft[Mt];if(qt===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(qt=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(qt=O.instanceColor)),At===void 0||At.attribute!==qt||qt&&At.data!==qt.data)return!0;j++}return M.attributesNum!==j||M.index!==K}function H(O,Q,R,K){let gt={},ft=Q.attributes,j=0,Rt=R.getAttributes();for(let Mt in Rt)if(Rt[Mt].location>=0){let At=ft[Mt];At===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(At=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(At=O.instanceColor));let qt={};qt.attribute=At,At&&At.data&&(qt.data=At.data),gt[Mt]=qt,j++}M.attributes=gt,M.attributesNum=j,M.index=K}function X(){let O=M.newAttributes;for(let Q=0,R=O.length;Q<R;Q++)O[Q]=0}function N(O){k(O,0)}function k(O,Q){let R=M.newAttributes,K=M.enabledAttributes,gt=M.attributeDivisors;R[O]=1,K[O]===0&&(h.enableVertexAttribArray(O),K[O]=1),gt[O]!==Q&&(h.vertexAttribDivisor(O,Q),gt[O]=Q)}function B(){let O=M.newAttributes,Q=M.enabledAttributes;for(let R=0,K=Q.length;R<K;R++)Q[R]!==O[R]&&(h.disableVertexAttribArray(R),Q[R]=0)}function G(O,Q,R,K,gt,ft,j){j===!0?h.vertexAttribIPointer(O,Q,R,gt,ft):h.vertexAttribPointer(O,Q,R,K,gt,ft)}function Z(O,Q,R,K){X();let gt=K.attributes,ft=R.getAttributes(),j=Q.defaultAttributeValues;for(let Rt in ft){let Mt=ft[Rt];if(Mt.location>=0){let bt=gt[Rt];if(bt===void 0&&(Rt==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),Rt==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),bt!==void 0){let At=bt.normalized,qt=bt.itemSize,se=t.get(bt);if(se===void 0)continue;let _t=se.buffer,Dt=se.type,Ht=se.bytesPerElement,Qt=Dt===h.INT||Dt===h.UNSIGNED_INT||bt.gpuType===Wa;if(bt.isInterleavedBufferAttribute){let kt=bt.data,w=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,Vt=bt.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let Kt=0;Kt<Mt.locationSize;Kt++)k(Mt.location+Kt,kt.meshPerAttribute);O.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let Kt=0;Kt<Mt.locationSize;Kt++)N(Mt.location+Kt);h.bindBuffer(h.ARRAY_BUFFER,_t);for(let Kt=0;Kt<Mt.locationSize;Kt++)G(Mt.location+Kt,qt/Mt.locationSize,Dt,At,w*Ht,(Vt+qt/Mt.locationSize*Kt)*Ht,Qt)}else{if(bt.isInstancedBufferAttribute){for(let kt=0;kt<Mt.locationSize;kt++)k(Mt.location+kt,bt.meshPerAttribute);O.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<Mt.locationSize;kt++)N(Mt.location+kt);h.bindBuffer(h.ARRAY_BUFFER,_t);for(let kt=0;kt<Mt.locationSize;kt++)G(Mt.location+kt,qt/Mt.locationSize,Dt,At,qt*Ht,qt/Mt.locationSize*kt*Ht,Qt)}}else if(j!==void 0){let At=j[Rt];if(At!==void 0)switch(At.length){case 2:h.vertexAttrib2fv(Mt.location,At);break;case 3:h.vertexAttrib3fv(Mt.location,At);break;case 4:h.vertexAttrib4fv(Mt.location,At);break;default:h.vertexAttrib1fv(Mt.location,At)}}}}B()}function tt(){lt();for(let O in o){let Q=o[O];for(let R in Q){let K=Q[R];for(let gt in K){let ft=K[gt];for(let j in ft)C(ft[j].object),delete ft[j];delete K[gt]}}delete o[O]}}function $(O){if(o[O.id]===void 0)return;let Q=o[O.id];for(let R in Q){let K=Q[R];for(let gt in K){let ft=K[gt];for(let j in ft)C(ft[j].object),delete ft[j];delete K[gt]}}delete o[O.id]}function D(O){for(let Q in o){let R=o[Q];for(let K in R){let gt=R[K];if(gt[O.id]===void 0)continue;let ft=gt[O.id];for(let j in ft)C(ft[j].object),delete ft[j];delete gt[O.id]}}}function Y(O){for(let Q in o){let R=o[Q],K=O.isInstancedMesh===!0?O.id:0,gt=R[K];if(gt!==void 0){for(let ft in gt){let j=gt[ft];for(let Rt in j)C(j[Rt].object),delete j[Rt];delete gt[ft]}delete R[K],Object.keys(R).length===0&&delete o[Q]}}}function lt(){nt(),y=!0,M!==f&&(M=f,A(M.object))}function nt(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:b,reset:lt,resetDefaultState:nt,dispose:tt,releaseStatesOfGeometry:$,releaseStatesOfObject:Y,releaseStatesOfProgram:D,initAttributes:X,enableAttribute:N,disableUnusedAttributes:B}}function $d(h,t,i){let o;function f(E){o=E}function M(E,A){h.drawArrays(o,E,A),i.update(A,o,1)}function y(E,A,C){C!==0&&(h.drawArraysInstanced(o,E,A,C),i.update(A,o,C))}function b(E,A,C){if(C===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,E,0,A,0,C);let P=0;for(let F=0;F<C;F++)P+=A[F];i.update(P,o,1)}this.setMode=f,this.render=M,this.renderInstances=y,this.renderMultiDraw=b}function Kd(h,t,i,o){let f;function M(){if(f!==void 0)return f;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");f=h.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function y(D){return!(D!==Ln&&o.convert(D)!==h.getParameter(h.IMPLEMENTATION_COLOR_READ_FORMAT))}function b(D){let Y=D===Be&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==dn&&D!==bn&&!Y&&o.convert(D)!==h.getParameter(h.IMPLEMENTATION_COLOR_READ_TYPE))}function E(D){if(D==="highp"){if(h.getShaderPrecisionFormat(h.VERTEX_SHADER,h.HIGH_FLOAT).precision>0&&h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&h.getShaderPrecisionFormat(h.VERTEX_SHADER,h.MEDIUM_FLOAT).precision>0&&h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=i.precision!==void 0?i.precision:"highp",C=E(A);C!==A&&(ee("WebGLRenderer:",A,"not supported, using",C,"instead."),A=C);let L=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),P=i.logarithmicDepthBuffer===!0&&L===!1;i.reversedDepthBuffer===!0&&L===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&L===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=h.getParameter(h.MAX_TEXTURE_IMAGE_UNITS),H=h.getParameter(h.MAX_VERTEX_TEXTURE_IMAGE_UNITS),X=h.getParameter(h.MAX_TEXTURE_SIZE),N=h.getParameter(h.MAX_CUBE_MAP_TEXTURE_SIZE),k=h.getParameter(h.MAX_VERTEX_ATTRIBS),B=h.getParameter(h.MAX_VERTEX_UNIFORM_VECTORS),G=h.getParameter(h.MAX_VARYING_VECTORS),Z=h.getParameter(h.MAX_FRAGMENT_UNIFORM_VECTORS),tt=h.getParameter(h.MAX_SAMPLES),$=h.getParameter(h.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:M,getMaxPrecision:E,textureFormatReadable:y,textureTypeReadable:b,precision:A,logarithmicDepthBuffer:P,reversedDepthBuffer:L,maxTextures:F,maxVertexTextures:H,maxTextureSize:X,maxCubemapSize:N,maxAttributes:k,maxVertexUniforms:B,maxVaryings:G,maxFragmentUniforms:Z,maxSamples:tt,samples:$}}function jd(h){let t=this,i=null,o=0,f=!1,M=!1,y=new In,b=new oe,E={value:null,needsUpdate:!1};this.uniform=E,this.numPlanes=0,this.numIntersection=0,this.init=function(L,P){let F=L.length!==0||P||o!==0||f;return f=P,o=L.length,F},this.beginShadows=function(){M=!0,C(null)},this.endShadows=function(){M=!1},this.setGlobalState=function(L,P){i=C(L,P,0)},this.setState=function(L,P,F){let H=L.clippingPlanes,X=L.clipIntersection,N=L.clipShadows,k=h.get(L);if(!f||H===null||H.length===0||M&&!N)M?C(null):A();else{let B=M?0:o,G=B*4,Z=k.clippingState||null;E.value=Z,Z=C(H,P,G,F);for(let tt=0;tt!==G;++tt)Z[tt]=i[tt];k.clippingState=Z,this.numIntersection=X?this.numPlanes:0,this.numPlanes+=B}};function A(){E.value!==i&&(E.value=i,E.needsUpdate=o>0),t.numPlanes=o,t.numIntersection=0}function C(L,P,F,H){let X=L!==null?L.length:0,N=null;if(X!==0){if(N=E.value,H!==!0||N===null){let k=F+X*4,B=P.matrixWorldInverse;b.getNormalMatrix(B),(N===null||N.length<k)&&(N=new Float32Array(k));for(let G=0,Z=F;G!==X;++G,Z+=4)y.copy(L[G]).applyMatrix4(B,b),y.normal.toArray(N,Z),N[Z+3]=y.constant}E.value=N,E.needsUpdate=!0}return t.numPlanes=X,t.numIntersection=0,N}}var Rr=class extends Ce{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;let o={width:t,height:t,depth:1},f=[o,o,o,o,o,o];this.texture=new sr(f),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},f=new zn(5,5,5),M=new Ie({name:"CubemapFromEquirect",uniforms:qi(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:on,blending:si});M.uniforms.tEquirect.value=i;let y=new Pe(f,M),b=i.minFilter;return i.minFilter===ri&&(i.minFilter=an),new Ss(1,10,this).update(t,y),i.minFilter=b,y.geometry.dispose(),y.material.dispose(),this}clear(t,i=!0,o=!0,f=!0){let M=t.getRenderTarget();for(let y=0;y<6;y++)t.setRenderTarget(this,y),t.clear(i,o,f);t.setRenderTarget(M)}},Pc=256,tp=3,ep=20,jc=256,th=16,np=3,ip=new at,sp=new zt,Cs=class h{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new Pe(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,o=.1,f=100,M={}){let{size:y=256,position:b=ip}=M,E=this._renderer;this._setSize(y);let A=this._allocateTarget(),C=this._getSourceTarget(!0);i>0&&(C.texture.mipmapsAutoUpdate=!1);let L=E.autoClear,P=E.autoClearColor,F=E.autoClearDepth,H=E.autoClearStencil,X=t.background;E.autoClear=!0,E.autoClearColor=!0,E.autoClearDepth=!0,E.autoClearStencil=!0,X===null&&(t.background=E.getClearColor(sp));let N=new Ss(o,f,C);return N.position.copy(b),N.update(E,t),E.autoClear=L,E.autoClearColor=P,E.autoClearDepth=F,E.autoClearStencil=H,t.background=X,i>0&&(C.texture.mipmapsAutoUpdate=!0,this._blur(A,i)),this._applyPMREM(A),A}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Pc,H0(t))}_fromTexture(t,i){t.mapping===Vi||t.mapping===Es?this._setSize(t.image.length===0?Pc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let o=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(o),o}_allocateTarget(){let t=this._cubeSize,i=Ic(t,!1,!1),o=Math.log2(t)-tp;for(let f=0;f<=o;f++)i.texture.mipmaps.push({width:t>>f,height:t>>f});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,o=this._sourceTarget;return(o===null||o.width!==i||t&&o.depthBuffer===!1)&&(o!==null&&o.dispose(),this._sourceTarget=Ic(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,o){let f=this._boxMesh,M=this._cubeCamera;f.material=o,M.renderTarget=t,M.activeMipmapLevel=i;let y=t.width>>i;t.viewport.set(0,0,y,y),M.update(this._renderer,f),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Vi||t.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fc()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rp(),this._integrationMaterial=ap());let i=this._cubeSize,o=t.texture.mipmaps.length-1,f=this._ggxMaterial.uniforms;f.envMap.value=this._sourceTarget.texture;let M=this._integrationMaterial.uniforms;M.envMap.value=this._sourceTarget.texture,M.sourceLod.value=Math.log2(i/th);for(let y=0;y<=o;y++){let b=h.lodToRoughness(y,o);if(y>o-np)M.roughness.value=b,this._renderCube(t,y,this._integrationMaterial);else{let E=b>0?Math.log2(i)+.5*Math.log2(6/(jc*Math.pow(b,4)))+.5:0;f.roughness.value=b,f.lodBias.value=E,this._renderCube(t,y,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=op());let o=this._blurMaterial,f=o.uniforms,M=this._sourceTarget;f.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,f.envMap.value=M.texture,this._renderCube(t,0,o),f.envMap.value=t.texture,this._renderCube(M,0,o)}};function Ic(h,t,i){return new Rr(h,{minFilter:ri,generateMipmaps:t,type:Be,colorSpace:Zs,depthBuffer:i})}function Cr(h,t,i){return new Ie({name:h,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:i,side:on,blending:si,depthTest:!1,depthWrite:!1})}function rp(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ap(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:th}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function op(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ep}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fc(){return Cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kc(){return Cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lp(h){let t=new WeakMap,i=new WeakMap,o=null;function f(P,F=!1){return P==null?null:F?y(P):M(P)}function M(P){if(P&&P.isTexture){let F=P.mapping;if(F===Va||F===Ga)if(t.has(P)){let H=t.get(P).texture;return b(H,P.mapping)}else{let H=P.image;if(H&&H.height>0){let X=new Rr(H.height);return X.fromEquirectangularTexture(h,P),t.set(P,X),P.addEventListener("dispose",A),b(X.texture,P.mapping)}else return null}}return P}function y(P){if(P&&P.isTexture&&P.isPMREMTexture!==!0){let F=P.mapping,H=F===Va||F===Ga,X=F===Vi||F===Es;if(H||X){let N=i.get(P),k=N!==void 0?N.texture.pmremVersion:0;if(P.isRenderTargetTexture&&P.pmremVersion!==k)return o===null&&(o=new Cs(h)),N=H?o.fromEquirectangular(P,N):o.fromCubemap(P,N),N.texture.pmremVersion=P.pmremVersion,i.set(P,N),N.texture;if(N!==void 0)return N.texture;{let B=P.image;return H&&B&&B.height>0||X&&B&&E(B)?(o===null&&(o=new Cs(h)),N=H?o.fromEquirectangular(P):o.fromCubemap(P),N.texture.pmremVersion=P.pmremVersion,i.set(P,N),P.addEventListener("dispose",C),N.texture):null}}}return P}function b(P,F){return F===Va?P.mapping=Vi:F===Ga&&(P.mapping=Es),P}function E(P){let F=0,H=6;for(let X=0;X<H;X++)P[X]!==void 0&&F++;return F===H}function A(P){let F=P.target;F.removeEventListener("dispose",A);let H=t.get(F);H!==void 0&&(t.delete(F),H.dispose())}function C(P){let F=P.target;F.removeEventListener("dispose",C);let H=i.get(F);H!==void 0&&(i.delete(F),H.dispose())}function L(){t=new WeakMap,i=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:f,dispose:L}}function cp(h){let t={};function i(o){if(t[o]!==void 0)return t[o];let f=h.getExtension(o);return t[o]=f,f}return{has:function(o){return i(o)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(o){let f=i(o);return f===null&&qs("WebGLRenderer: "+o+" extension not supported."),f}}}function hp(h,t,i,o){let f={},M=new WeakMap,y=new FinalizationRegistry(H=>delete f[H]);function b(H){E(H.target)}function E(H){H.index!==null&&t.remove(H.index);for(let N in H.attributes)t.remove(H.attributes[N]);H.removeEventListener("dispose",b),delete f[H.id],y.unregister(H);let X=M.get(H);X&&(t.remove(X),M.delete(H)),o.releaseStatesOfGeometry(H),H.isInstancedBufferGeometry===!0&&delete H._maxInstanceCount,i.memory.geometries--}function A(H,X){return f[X.id]!==void 0||(X.addEventListener("dispose",b),f[X.id]=new WeakRef(X),y.register(X,X.id,X),i.memory.geometries++),X}function C(H){let X=H.attributes;for(let N in X)t.update(X[N],h.ARRAY_BUFFER)}function L(H){let X=H.index,N=H.attributes.position,k=0;if(N===void 0)return;let B=X!==null?X.array.length:N.array.length/3-1,G=N.count>=65535?tr:js,Z=new G(Math.ceil(B/3)*6,1),tt=Z.array;if(X!==null){let D=X.array;k=X.version;for(let Y=0,lt=0;Y<B;Y+=3){let nt=D[Y+0],O=D[Y+1],Q=D[Y+2];tt[lt++]=nt,tt[lt++]=O,tt[lt++]=O,tt[lt++]=Q,tt[lt++]=Q,tt[lt++]=nt}}else{k=N.version;for(let D=0,Y=0;D<B;D+=3){let lt=D+0,nt=D+1,O=D+2;tt[Y++]=lt,tt[Y++]=nt,tt[Y++]=nt,tt[Y++]=O,tt[Y++]=O,tt[Y++]=lt}}Z.version=k;let $=M.get(H);$&&t.remove($),M.set(H,Z)}function P(H){let X=M.get(H);if(X){let N=H.index;N!==null&&X.version<N.version&&L(H)}else L(H);return M.get(H)}function F(){for(let H in f){let X=f[H].deref();X!==void 0&&E(X)}}return{get:A,update:C,getWireframeAttribute:P,dispose:F}}function up(h,t,i){let o;function f(L){o=L}let M,y;function b(L){M=L.type,y=L.bytesPerElement}function E(L,P){h.drawElements(o,P,M,L*y),i.update(P,o,1)}function A(L,P,F){F!==0&&(h.drawElementsInstanced(o,P,M,L*y,F),i.update(P,o,F))}function C(L,P,F){if(F===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,P,0,M,L,0,F);let X=0;for(let N=0;N<F;N++)X+=P[N];i.update(X,o,1)}this.setMode=f,this.setIndex=b,this.render=E,this.renderInstances=A,this.renderMultiDraw=C}function fp(h){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function o(M,y,b){switch(i.calls++,y){case h.TRIANGLES:i.triangles+=b*(M/3);break;case h.LINES:i.lines+=b*(M/2);break;case h.LINE_STRIP:i.lines+=b*(M-1);break;case h.LINE_LOOP:i.lines+=b*M;break;case h.POINTS:i.points+=b*M;break;default:re("WebGLInfo: Unknown draw mode:",y);break}}function f(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:f,update:o}}function dp(h,t,i){let o=new WeakMap,f=new Te;function M(y,b,E){let A=y.morphTargetInfluences,C=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,L=C!==void 0?C.length:0,P=o.get(b);if(P===void 0||P.count!==L){let lt=function(){D.dispose(),o.delete(b),b.removeEventListener("dispose",lt)};P!==void 0&&P.texture.dispose();let F=b.morphAttributes.position!==void 0,H=b.morphAttributes.normal!==void 0,X=b.morphAttributes.color!==void 0,N=b.morphAttributes.position||[],k=b.morphAttributes.normal||[],B=b.morphAttributes.color||[],G=0;F===!0&&(G=1),H===!0&&(G=2),X===!0&&(G=3);let Z=b.attributes.position.count*G,tt=1;Z>t.maxTextureSize&&(tt=Math.ceil(Z/t.maxTextureSize),Z=t.maxTextureSize);let $=new Float32Array(Z*tt*4*L),D=new Js($,Z,tt,L);D.type=bn,D.needsUpdate=!0;let Y=G*4;for(let nt=0;nt<L;nt++){let O=N[nt],Q=k[nt],R=B[nt],K=Z*tt*4*nt;for(let gt=0;gt<O.count;gt++){let ft=gt*Y;F===!0&&(f.fromBufferAttribute(O,gt),$[K+ft+0]=f.x,$[K+ft+1]=f.y,$[K+ft+2]=f.z,$[K+ft+3]=0),H===!0&&(f.fromBufferAttribute(Q,gt),$[K+ft+4]=f.x,$[K+ft+5]=f.y,$[K+ft+6]=f.z,$[K+ft+7]=0),X===!0&&(f.fromBufferAttribute(R,gt),$[K+ft+8]=f.x,$[K+ft+9]=f.y,$[K+ft+10]=f.z,$[K+ft+11]=R.itemSize===4?f.w:1)}}P={count:L,texture:D,size:new $t(Z,tt)},o.set(b,P),b.addEventListener("dispose",lt)}if(y.isInstancedMesh===!0&&y.morphTexture!==null)E.getUniforms().setValue(h,"morphTexture",y.morphTexture,i);else{let F=0;for(let X=0;X<A.length;X++)F+=A[X];let H=b.morphTargetsRelative?1:1-F;E.getUniforms().setValue(h,"morphTargetBaseInfluence",H),E.getUniforms().setValue(h,"morphTargetInfluences",A)}E.getUniforms().setValue(h,"morphTargetsTexture",P.texture,i),E.getUniforms().setValue(h,"morphTargetsTextureSize",P.size)}return{update:M}}function pp(h,t,i,o,f){let M=new WeakMap;function y(A){let C=f.render.frame,L=A.geometry,P=t.get(A,L);if(M.get(P)!==C&&(t.update(P),M.set(P,C)),A.isInstancedMesh&&(A.hasEventListener("dispose",E)===!1&&A.addEventListener("dispose",E),M.get(A)!==C&&(i.update(A.instanceMatrix,h.ARRAY_BUFFER),A.instanceColor!==null&&i.update(A.instanceColor,h.ARRAY_BUFFER),M.set(A,C))),A.isSkinnedMesh){let F=A.skeleton;M.get(F)!==C&&(F.update(),M.set(F,C))}return P}function b(){M=new WeakMap}function E(A){let C=A.target;C.removeEventListener("dispose",E),o.releaseStatesOfObject(C),i.remove(C.instanceMatrix),C.instanceColor!==null&&i.remove(C.instanceColor)}return{update:y,dispose:b}}var mp={[dr]:"LINEAR_TONE_MAPPING",[pr]:"REINHARD_TONE_MAPPING",[mr]:"CINEON_TONE_MAPPING",[Hi]:"ACES_FILMIC_TONE_MAPPING",[Mr]:"AGX_TONE_MAPPING",[_r]:"NEUTRAL_TONE_MAPPING",[gr]:"CUSTOM_TONE_MAPPING"};function gp(h,t,i,o,f,M){let y=new Ce(t,i,{type:h,depthBuffer:f,stencilBuffer:M,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),b=null,E=null,A=null,C=new un;C.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),C.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let L=new xs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),P=new Pe(C,L),F=new Oi(-1,1,1,-1,0,1),H=null,X=null,N=!1,k,B=null,G=[],Z=!1;this.setSize=function(tt,$){y.setSize(tt,$),b!==null&&b.setSize(tt,$),E!==null&&E.setSize(tt,$);for(let D=0;D<G.length;D++){let Y=G[D];Y.setSize&&Y.setSize(tt,$)}},this.setEffects=function(tt){G=tt,Z=G.length>0&&G[0].isRenderPass===!0;let $=y.width,D=y.height;G.length>0&&b===null&&(b=new Ce($,D,{type:Be,depthBuffer:!1,stencilBuffer:!1}),E=new Ce($,D,{type:Be,depthBuffer:!1,stencilBuffer:!1}));let Y=f===!0&&G.some(lt=>lt.needsDepthTexture===!0);Y!==(y.depthTexture!==null)&&(Y===!0&&A===null&&(A=new ii($,D),M===!0&&(A.format=ai,A.type=Gi)),y.dispose(),y.depthTexture=Y?A:null,y.resolveDepthBuffer=Y,y.storeMultisampledDepthBuffer=Y);for(let lt=0;lt<G.length;lt++){let nt=G[lt];nt.setSize&&nt.setSize($,D),Y&&nt.needsDepthTexture===!0&&nt.setDepthTexture&&nt.setDepthTexture(A)}},this.begin=function(tt,$){if(N||tt.toneMapping===Hn&&G.length===0)return!1;if(B=$,$!==null){let D=$.width,Y=$.height;(y.width!==D||y.height!==Y)&&this.setSize(D,Y)}return Z===!1&&tt.setRenderTarget(y),k=tt.toneMapping,tt.toneMapping=Hn,!0},this.hasRenderPass=function(){return Z},this.end=function(tt,$){tt.toneMapping=k,N=!0;let D=y,Y=b;for(let lt=0;lt<G.length;lt++){let nt=G[lt];nt.enabled!==!1&&(nt.render(tt,Y,D,$),nt.needsSwap!==!1&&(D=Y,Y=Y===b?E:b))}if(H!==tt.outputColorSpace||X!==tt.toneMapping){H=tt.outputColorSpace,X=tt.toneMapping,L.defines={},ue.getTransfer(H)===me&&(L.defines.SRGB_TRANSFER="");let lt=mp[X];lt&&(L.defines[lt]=""),L.needsUpdate=!0}L.uniforms.tDiffuse.value=D.texture,tt.setRenderTarget(B),tt.render(P,F),B=null,N=!1},this.isCompositing=function(){return N},this.dispose=function(){y.dispose(),b!==null&&b.dispose(),E!==null&&E.dispose(),C.dispose(),L.dispose()}}var eh=new tn,nh=new ii(1,1),ih=new rr(1),sh=new Js,rh=new Aa,ah=new sr,Lc=[],Nc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Oc=new Float32Array(4);function Ps(h,t,i){let o=h[0];if(o<=0||o>0)return h;let f=t*i,M=Lc[f];if(M===void 0&&(M=new Float32Array(f),Lc[f]=M),t!==0){o.toArray(M,0);for(let y=1,b=0;y!==t;++y)b+=i,h[y].toArray(M,b)}return M}function ze(h,t){if(h.length!==t.length)return!1;for(let i=0,o=h.length;i<o;i++)if(h[i]!==t[i])return!1;return!0}function He(h,t){for(let i=0,o=t.length;i<o;i++)h[i]=t[i]}function ko(h,t){let i=Nc[t];i===void 0&&(i=new Int32Array(t),Nc[t]=i);for(let o=0;o!==t;++o)i[o]=h.allocateTextureUnit();return i}function Mp(h,t){let i=this.cache;i[0]!==t&&(h.uniform1f(this.addr,t),i[0]=t)}function _p(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(h.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ze(i,t))return;h.uniform2fv(this.addr,t),He(i,t)}}function xp(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(h.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(h.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ze(i,t))return;h.uniform3fv(this.addr,t),He(i,t)}}function yp(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(h.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ze(i,t))return;h.uniform4fv(this.addr,t),He(i,t)}}function vp(h,t){let i=this.cache,o=t.elements;if(o===void 0){if(ze(i,t))return;h.uniformMatrix2fv(this.addr,!1,t),He(i,t)}else{if(ze(i,o))return;Oc.set(o),h.uniformMatrix2fv(this.addr,!1,Oc),He(i,o)}}function Sp(h,t){let i=this.cache,o=t.elements;if(o===void 0){if(ze(i,t))return;h.uniformMatrix3fv(this.addr,!1,t),He(i,t)}else{if(ze(i,o))return;Uc.set(o),h.uniformMatrix3fv(this.addr,!1,Uc),He(i,o)}}function bp(h,t){let i=this.cache,o=t.elements;if(o===void 0){if(ze(i,t))return;h.uniformMatrix4fv(this.addr,!1,t),He(i,t)}else{if(ze(i,o))return;Dc.set(o),h.uniformMatrix4fv(this.addr,!1,Dc),He(i,o)}}function Ap(h,t){let i=this.cache;i[0]!==t&&(h.uniform1i(this.addr,t),i[0]=t)}function Ep(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(h.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ze(i,t))return;h.uniform2iv(this.addr,t),He(i,t)}}function Tp(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(h.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ze(i,t))return;h.uniform3iv(this.addr,t),He(i,t)}}function wp(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(h.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ze(i,t))return;h.uniform4iv(this.addr,t),He(i,t)}}function Rp(h,t){let i=this.cache;i[0]!==t&&(h.uniform1ui(this.addr,t),i[0]=t)}function Cp(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(h.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ze(i,t))return;h.uniform2uiv(this.addr,t),He(i,t)}}function Pp(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(h.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ze(i,t))return;h.uniform3uiv(this.addr,t),He(i,t)}}function Ip(h,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(h.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ze(i,t))return;h.uniform4uiv(this.addr,t),He(i,t)}}function Lo(h){return h.version===0&&(h.compareFunction=U0,h.needsUpdate=!0),h}function Fp(h,t,i){let o=this.cache,f=i.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f);let M;this.type===h.SAMPLER_2D_SHADOW?M=Lo(nh):M=eh,i.setTexture2D(t||M,f)}function kp(h,t,i){let o=this.cache,f=i.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f),i.setTexture3D(t||rh,f)}function Lp(h,t,i){let o=this.cache,f=i.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f);let M;this.type===h.SAMPLER_CUBE_SHADOW?M=Lo(ih):M=ah,i.setTextureCube(t||M,f)}function Np(h,t,i){let o=this.cache,f=i.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f),i.setTexture2DArray(t||sh,f)}function Dp(h){switch(h){case 5126:return Mp;case 35664:return _p;case 35665:return xp;case 35666:return yp;case 35674:return vp;case 35675:return Sp;case 35676:return bp;case 5124:case 35670:return Ap;case 35667:case 35671:return Ep;case 35668:case 35672:return Tp;case 35669:case 35673:return wp;case 5125:return Rp;case 36294:return Cp;case 36295:return Pp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Np}}function Up(h,t){h.uniform1fv(this.addr,t)}function Op(h,t){let i=Ps(t,this.size,2);h.uniform2fv(this.addr,i)}function Bp(h,t){let i=Ps(t,this.size,3);h.uniform3fv(this.addr,i)}function zp(h,t){let i=Ps(t,this.size,4);h.uniform4fv(this.addr,i)}function Hp(h,t){let i=Ps(t,this.size,4);h.uniformMatrix2fv(this.addr,!1,i)}function Vp(h,t){let i=Ps(t,this.size,9);h.uniformMatrix3fv(this.addr,!1,i)}function Gp(h,t){let i=Ps(t,this.size,16);h.uniformMatrix4fv(this.addr,!1,i)}function qp(h,t){h.uniform1iv(this.addr,t)}function Wp(h,t){h.uniform2iv(this.addr,t)}function Xp(h,t){h.uniform3iv(this.addr,t)}function Yp(h,t){h.uniform4iv(this.addr,t)}function Zp(h,t){h.uniform1uiv(this.addr,t)}function Qp(h,t){h.uniform2uiv(this.addr,t)}function Jp(h,t){h.uniform3uiv(this.addr,t)}function $p(h,t){h.uniform4uiv(this.addr,t)}function Kp(h,t,i){let o=this.cache,f=t.length,M=ko(i,f);ze(o,M)||(h.uniform1iv(this.addr,M),He(o,M));let y;this.type===h.SAMPLER_2D_SHADOW?y=Lo(nh):y=eh;for(let b=0;b!==f;++b)i.setTexture2D(t[b]||y,M[b])}function jp(h,t,i){let o=this.cache,f=t.length,M=ko(i,f);ze(o,M)||(h.uniform1iv(this.addr,M),He(o,M));for(let y=0;y!==f;++y)i.setTexture3D(t[y]||rh,M[y])}function t1(h,t,i){let o=this.cache,f=t.length,M=ko(i,f);ze(o,M)||(h.uniform1iv(this.addr,M),He(o,M));let y;this.type===h.SAMPLER_CUBE_SHADOW?y=Lo(ih):y=ah;for(let b=0;b!==f;++b)i.setTextureCube(t[b]||y,M[b])}function e1(h,t,i){let o=this.cache,f=t.length,M=ko(i,f);ze(o,M)||(h.uniform1iv(this.addr,M),He(o,M));for(let y=0;y!==f;++y)i.setTexture2DArray(t[y]||sh,M[y])}function n1(h){switch(h){case 5126:return Up;case 35664:return Op;case 35665:return Bp;case 35666:return zp;case 35674:return Hp;case 35675:return Vp;case 35676:return Gp;case 5124:case 35670:return qp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return Qp;case 36295:return Jp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}var J0=class{constructor(t,i,o){this.id=t,this.addr=o,this.cache=[],this.type=i.type,this.setValue=Dp(i.type)}},$0=class{constructor(t,i,o){this.id=t,this.addr=o,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=n1(i.type)}},K0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,o){let f=this.seq;for(let M=0,y=f.length;M!==y;++M){let b=f[M];b.setValue(t,i[b.id],o)}}},Z0=/(\w+)(\])?(\[|\.)?/g;function Bc(h,t){h.seq.push(t),h.map[t.id]=t}function i1(h,t,i){let o=h.name,f=o.length;for(Z0.lastIndex=0;;){let M=Z0.exec(o),y=Z0.lastIndex,b=M[1],E=M[2]==="]",A=M[3];if(E&&(b=b|0),A===void 0||A==="["&&y+2===f){Bc(i,A===void 0?new J0(b,h,t):new $0(b,h,t));break}else{let L=i.map[b];L===void 0&&(L=new K0(b),Bc(i,L)),i=L}}}var Rs=class{constructor(t,i){this.seq=[],this.map={};let o=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let y=0;y<o;++y){let b=t.getActiveUniform(i,y),E=t.getUniformLocation(i,b.name);i1(b,E,this)}let f=[],M=[];for(let y of this.seq)y.type===t.SAMPLER_2D_SHADOW||y.type===t.SAMPLER_CUBE_SHADOW||y.type===t.SAMPLER_2D_ARRAY_SHADOW?f.push(y):M.push(y);f.length>0&&(this.seq=f.concat(M))}setValue(t,i,o,f){let M=this.map[i];M!==void 0&&M.setValue(t,o,f)}setOptional(t,i,o){let f=i[o];f!==void 0&&this.setValue(t,o,f)}static upload(t,i,o,f){for(let M=0,y=i.length;M!==y;++M){let b=i[M],E=o[b.id];E.needsUpdate!==!1&&b.setValue(t,E.value,f)}}static seqWithValue(t,i){let o=[];for(let f=0,M=t.length;f!==M;++f){let y=t[f];y.id in i&&o.push(y)}return o}};function zc(h,t,i){let o=h.createShader(t);return h.shaderSource(o,i),h.compileShader(o),o}var s1=37297,r1=0;function a1(h,t){let i=h.split(`
`),o=[],f=Math.max(t-6,0),M=Math.min(t+6,i.length);for(let y=f;y<M;y++){let b=y+1;o.push(`${b===t?">":" "} ${b}: ${i[y]}`)}return o.join(`
`)}var Hc=new oe;function o1(h){ue._getMatrix(Hc,ue.workingColorSpace,h);let t=`mat3( ${Hc.elements.map(i=>i.toFixed(4))} )`;switch(ue.getTransfer(h)){case Qs:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",h),[t,"LinearTransferOETF"]}}function Vc(h,t,i){let o=h.getShaderParameter(t,h.COMPILE_STATUS),M=(h.getShaderInfoLog(t)||"").trim();if(o&&M==="")return"";let y=/ERROR: 0:(\d+)/.exec(M);if(y){let b=parseInt(y[1]);return i.toUpperCase()+`

`+M+`

`+a1(h.getShaderSource(t),b)}else return M}function l1(h,t){let i=o1(t);return[`vec4 ${h}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c1={[dr]:"Linear",[pr]:"Reinhard",[mr]:"Cineon",[Hi]:"ACESFilmic",[Mr]:"AgX",[_r]:"Neutral",[gr]:"Custom"};function h1(h,t){let i=c1[t];return i===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+h+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+h+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Io=new at;function u1(){ue.getLuminanceCoefficients(Io);let h=Io.x.toFixed(4),t=Io.y.toFixed(4),i=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${h}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(h){return[h.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",h.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function d1(h){let t=[];for(let i in h){let o=h[i];o!==!1&&t.push("#define "+i+" "+o)}return t.join(`
`)}function p1(h,t){let i={},o=h.getProgramParameter(t,h.ACTIVE_ATTRIBUTES);for(let f=0;f<o;f++){let M=h.getActiveAttrib(t,f),y=M.name,b=1;M.type===h.FLOAT_MAT2&&(b=2),M.type===h.FLOAT_MAT3&&(b=3),M.type===h.FLOAT_MAT4&&(b=4),i[y]={type:M.type,location:h.getAttribLocation(t,y),locationSize:b}}return i}function wr(h){return h!==""}function Gc(h,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return h.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qc(h,t){return h.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function j0(h){return h.replace(m1,g1)}function g1(h,t){let i=ce[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return j0(i)}var M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(h){return h.replace(M1,_1)}function _1(h,t,i,o){let f="";for(let M=parseInt(t);M<parseInt(i);M++)f+=o.replace(/\[\s*i\s*\]/g,"[ "+M+" ]").replace(/UNROLLED_LOOP_INDEX/g,M);return f}function Xc(h){let t=`precision ${h.precision} float;
	precision ${h.precision} int;
	precision ${h.precision} sampler2D;
	precision ${h.precision} samplerCube;
	precision ${h.precision} sampler3D;
	precision ${h.precision} sampler2DArray;
	precision ${h.precision} sampler2DShadow;
	precision ${h.precision} samplerCubeShadow;
	precision ${h.precision} sampler2DArrayShadow;
	precision ${h.precision} isampler2D;
	precision ${h.precision} isampler3D;
	precision ${h.precision} isamplerCube;
	precision ${h.precision} isampler2DArray;
	precision ${h.precision} usampler2D;
	precision ${h.precision} usampler3D;
	precision ${h.precision} usamplerCube;
	precision ${h.precision} usampler2DArray;
	`;return h.precision==="highp"?t+=`
#define HIGH_PRECISION`:h.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:h.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var x1={[fr]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function y1(h){return x1[h.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v1={[Es]:"ENVMAP_MODE_REFRACTION"};function S1(h){return h.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[h.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b1={[w0]:"ENVMAP_BLENDING_MULTIPLY",[cc]:"ENVMAP_BLENDING_MIX",[hc]:"ENVMAP_BLENDING_ADD"};function A1(h){return h.envMap===!1?"ENVMAP_BLENDING_NONE":b1[h.combine]||"ENVMAP_BLENDING_NONE"}function E1(h,t,i,o){let f=h.getContext(),M=i.defines,y=i.vertexShader,b=i.fragmentShader,E=y1(i),A=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",C=S1(i),L=A1(i),P=f1(i),F=d1(M),H=f.createProgram(),X,N,k=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(X=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,F].filter(wr).join(`
`),X.length>0&&(X+=`
`),N=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,F].filter(wr).join(`
`),N.length>0&&(N+=`
`)):(X=[Xc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,F,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+C:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+E:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),N=[Xc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,F,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+A:"",i.envMap?"#define "+C:"",i.envMap?"#define "+L:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+E:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Hn?"#define TONE_MAPPING":"",i.toneMapping!==Hn?ce.tonemapping_pars_fragment:"",i.toneMapping!==Hn?h1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,l1("linearToOutputTexel",i.outputColorSpace),u1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wr).join(`
`)),y=j0(y),y=Gc(y,i),y=qc(y,i),b=j0(b),b=Gc(b,i),b=qc(b,i),y=Wc(y),b=Wc(b),i.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,X=[P,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+X,N=["#define varying in",i.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+N);let B=k+X+y,G=k+N+b,Z=zc(f,f.VERTEX_SHADER,B),tt=zc(f,f.FRAGMENT_SHADER,G);f.attachShader(H,Z),f.attachShader(H,tt),i.index0AttributeName!==void 0?f.bindAttribLocation(H,0,i.index0AttributeName):i.hasPositionAttribute===!0&&f.bindAttribLocation(H,0,"position"),f.linkProgram(H);function $(nt){if(h.debug.checkShaderErrors){let O=f.getProgramInfoLog(H)||"",Q=f.getShaderInfoLog(Z)||"",R=f.getShaderInfoLog(tt)||"",K=O.trim(),gt=Q.trim(),ft=R.trim(),j=!0,Rt=!0;if(f.getProgramParameter(H,f.LINK_STATUS)===!1)if(j=!1,typeof h.debug.onShaderError=="function")h.debug.onShaderError(f,H,Z,tt);else{let Mt=Vc(f,Z,"vertex"),bt=Vc(f,tt,"fragment");re("WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(H,f.VALIDATE_STATUS)+`

Material Name: `+nt.name+`
Material Type: `+nt.type+`

Program Info Log: `+K+`
`+Mt+`
`+bt)}else K!==""?ee("WebGLProgram: Program Info Log:",K):(gt===""||ft==="")&&(Rt=!1);Rt&&(nt.diagnostics={runnable:j,programLog:K,vertexShader:{log:gt,prefix:X},fragmentShader:{log:ft,prefix:N}})}f.deleteShader(Z),f.deleteShader(tt),D=new Rs(f,H),Y=p1(f,H)}let D;this.getUniforms=function(){return D===void 0&&$(this),D};let Y;this.getAttributes=function(){return Y===void 0&&$(this),Y};let lt=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return lt===!1&&(lt=f.getProgramParameter(H,s1)),lt},this.destroy=function(){o.releaseStatesOfProgram(this),f.deleteProgram(H),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=H,this.vertexShader=Z,this.fragmentShader=tt,this}var T1=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,o){let f=this._getShaderCacheForMaterial(t);return f.has(i)===!1&&(f.add(i),i.usedTimes++),f.has(o)===!1&&(f.add(o),o.usedTimes++),this}remove(t){let i=this.materialCache.get(t);for(let o of i)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,o=i.get(t);return o===void 0&&(o=new Set,i.set(t,o)),o}_getShaderStage(t){let i=this.shaderCache,o=i.get(t);return o===void 0&&(o=new el(t),i.set(t,o)),o}},el=class{constructor(t){this.id=T1++,this.code=t,this.usedTimes=0}};function w1(h){return h===Ei||h===Ar||h===Er}function R1(h,t,i,o,f,M){let y=new $s,b=new tl,E=new Set,A=[],C=new Map,L=o.logarithmicDepthBuffer,P={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(D){return E.add(D),D===0?"uv":`uv${D}`}function H(D,Y,lt,nt,O,Q){let R=nt.fog,K=O.geometry,gt=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?nt.environment:null,ft=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,j=t.get(D.envMap||gt,ft),Rt=P[D.type],Mt=o.precision;D.precision!==null&&(Mt=o.getMaxPrecision(D.precision),Mt!==D.precision&&ee("WebGLProgram.getParameters:",D.precision,"not supported, using",Mt,"instead."));let bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,At=bt!==void 0?bt.length:0,qt=0;K.morphAttributes.position!==void 0&&(qt=1),K.morphAttributes.normal!==void 0&&(qt=2),K.morphAttributes.color!==void 0&&(qt=3);let se,_t,Dt,Ht;if(Rt){let Nt=Gn[Rt];se=Nt.vertexShader,_t=Nt.fragmentShader}else{se=D.vertexShader,_t=D.fragmentShader;let Nt=b.getVertexShaderStage(D),pe=b.getFragmentShaderStage(D);b.update(D,Nt,pe),Dt=Nt.id,Ht=pe.id}let Qt=h.getRenderTarget(),kt=h.state.buffers.depth.getReversed(),w=O.isInstancedMesh===!0,Vt=O.isBatchedMesh===!0,Kt=!!D.map,ct=!!D.matcap,Ut=!!j,jt=Ut&&j.isPMREMTexture===!0,De=!!D.aoMap,we=!!D.lightMap,Re=!!D.bumpMap&&D.wireframe===!1,be=!!D.normalMap,_n=!!D.displacementMap,Fe=!!D.emissiveMap,cn=!!D.metalnessMap,hn=!!D.roughnessMap,sn=D.anisotropy>0,rt=D.clearcoat>0,Ze=D.diffuseRoughness>0,ve=D.dispersion>0,_e=D.retroreflectivity>0,Lt=D.iridescence>0,ke=D.sheen>0,Yt=D.transmission>0,ie=sn&&!!D.anisotropyMap,J=rt&&!!D.clearcoatMap,z=rt&&!!D.clearcoatNormalMap,ht=rt&&!!D.clearcoatRoughnessMap,St=Ze&&!!D.diffuseRoughnessMap,pt=Lt&&!!D.iridescenceMap,wt=Lt&&!!D.iridescenceThicknessMap,It=ke&&!!D.sheenColorMap,xt=ke&&!!D.sheenRoughnessMap,dt=!!D.specularMap,Pt=!!D.specularColorMap,et=!!D.specularIntensityMap,yt=Yt&&!!D.transmissionMap,mt=Yt&&!!D.thicknessMap,Ft=!!D.gradientMap,Et=!!D.alphaMap,Ct=D.alphaTest>0,Gt=!!D.alphaHash,ae=!!D.extensions,Tt=Hn;D.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(Tt=h.toneMapping);let Wt=jt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,le={shaderID:Rt,shaderType:D.type,shaderName:D.name,vertexShader:se,fragmentShader:_t,defines:D.defines,customVertexShaderID:Dt,customFragmentShaderID:Ht,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:Mt,batching:Vt,batchingColor:Vt&&O._colorsTexture!==null,instancing:w,instancingColor:w&&O.instanceColor!==null,instancingMorph:w&&O.morphTexture!==null,outputColorSpace:Qt===null?h.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:Kt,matcap:ct,envMap:Ut,envMapMode:Ut&&j.mapping,envMapPMREM:jt,envMapMaxLod:jt?Wt.length-1:null,envMapSize:jt?Wt[0].width:null,aoMap:De,lightMap:we,bumpMap:Re,normalMap:be,displacementMap:_n,emissiveMap:Fe,normalMapObjectSpace:be&&D.normalMapType===dc,normalMapTangentSpace:be&&D.normalMapType===Co,packedNormalMap:be&&D.normalMapType===Co&&w1(D.normalMap.format),metalnessMap:cn,roughnessMap:hn,anisotropy:sn,anisotropyMap:ie,clearcoat:rt,clearcoatMap:J,clearcoatNormalMap:z,clearcoatRoughnessMap:ht,diffuseRoughness:Ze,diffuseRoughnessMap:St,dispersion:ve,retroreflection:_e,iridescence:Lt,iridescenceMap:pt,iridescenceThicknessMap:wt,sheen:ke,sheenColorMap:It,sheenRoughnessMap:xt,specularMap:dt,specularColorMap:Pt,specularIntensityMap:et,transmission:Yt,transmissionMap:yt,thicknessMap:mt,gradientMap:Ft,opaque:D.transparent===!1&&D.blending===As&&D.alphaToCoverage===!1,alphaMap:Et,alphaTest:Ct,alphaHash:Gt,combine:D.combine,mapUv:Kt&&F(D.map.channel),aoMapUv:De&&F(D.aoMap.channel),lightMapUv:we&&F(D.lightMap.channel),bumpMapUv:Re&&F(D.bumpMap.channel),normalMapUv:be&&F(D.normalMap.channel),displacementMapUv:_n&&F(D.displacementMap.channel),emissiveMapUv:Fe&&F(D.emissiveMap.channel),metalnessMapUv:cn&&F(D.metalnessMap.channel),roughnessMapUv:hn&&F(D.roughnessMap.channel),anisotropyMapUv:ie&&F(D.anisotropyMap.channel),clearcoatMapUv:J&&F(D.clearcoatMap.channel),clearcoatNormalMapUv:z&&F(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&F(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&F(D.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&F(D.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&F(D.iridescenceThicknessMap.channel),sheenColorMapUv:It&&F(D.sheenColorMap.channel),sheenRoughnessMapUv:xt&&F(D.sheenRoughnessMap.channel),specularMapUv:dt&&F(D.specularMap.channel),specularColorMapUv:Pt&&F(D.specularColorMap.channel),specularIntensityMapUv:et&&F(D.specularIntensityMap.channel),transmissionMapUv:yt&&F(D.transmissionMap.channel),thicknessMapUv:mt&&F(D.thicknessMap.channel),alphaMapUv:Et&&F(D.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(be||sn),vertexNormals:!!K.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(Kt||Et),fog:!!R,useFog:D.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||K.attributes.normal===void 0&&be===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:L,reversedDepthBuffer:kt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:qt,numSunLights:Y.sun.length,numDirLights:Y.directional.length,numPointLights:Y.point.length,numSpotLights:Y.spot.length,numSpotLightMaps:Y.spotLightMap.length,numRectAreaLights:Y.rectArea.length,numHemiLights:Y.hemi.length,numSunLightShadows:Y.sunShadowMap.length,numDirLightShadows:Y.directionalShadowMap.length,numPointLightShadows:Y.pointShadowMap.length,numSpotLightShadows:Y.spotShadowMap.length,numSpotLightShadowsWithMaps:Y.numSpotLightShadowsWithMaps,numLightProbes:Y.numLightProbes,numLightProbeGrids:Q.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:M.numPlanes,numClipIntersection:M.numIntersection,dithering:D.dithering,shadowMapEnabled:h.shadowMap.enabled&&lt.length>0,shadowMapType:h.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Kt&&D.map.isVideoTexture===!0&&ue.getTransfer(D.map.colorSpace)===me,decodeVideoTextureEmissive:Fe&&D.emissiveMap.isVideoTexture===!0&&ue.getTransfer(D.emissiveMap.colorSpace)===me,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===fn,flipSided:D.side===on,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ae&&D.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&D.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return le.vertexUv1s=E.has(1),le.vertexUv2s=E.has(2),le.vertexUv3s=E.has(3),E.clear(),le}function X(D){let Y=[];if(D.shaderID?Y.push(D.shaderID):(Y.push(D.customVertexShaderID),Y.push(D.customFragmentShaderID)),D.defines!==void 0)for(let lt in D.defines)Y.push(lt),Y.push(D.defines[lt]);return D.isRawShaderMaterial===!1&&(N(Y,D),k(Y,D),Y.push(h.outputColorSpace)),Y.push(D.customProgramCacheKey),Y.join()}function N(D,Y){D.push(Y.precision),D.push(Y.outputColorSpace),D.push(Y.envMapMode),D.push(Y.envMapPMREM),D.push(Y.envMapMaxLod),D.push(Y.envMapSize),D.push(Y.mapUv),D.push(Y.alphaMapUv),D.push(Y.lightMapUv),D.push(Y.aoMapUv),D.push(Y.bumpMapUv),D.push(Y.normalMapUv),D.push(Y.displacementMapUv),D.push(Y.emissiveMapUv),D.push(Y.metalnessMapUv),D.push(Y.roughnessMapUv),D.push(Y.anisotropyMapUv),D.push(Y.clearcoatMapUv),D.push(Y.clearcoatNormalMapUv),D.push(Y.clearcoatRoughnessMapUv),D.push(Y.diffuseRoughnessMapUv),D.push(Y.iridescenceMapUv),D.push(Y.iridescenceThicknessMapUv),D.push(Y.sheenColorMapUv),D.push(Y.sheenRoughnessMapUv),D.push(Y.specularMapUv),D.push(Y.specularColorMapUv),D.push(Y.specularIntensityMapUv),D.push(Y.transmissionMapUv),D.push(Y.thicknessMapUv),D.push(Y.combine),D.push(Y.fogExp2),D.push(Y.sizeAttenuation),D.push(Y.morphTargetsCount),D.push(Y.numSunLights),D.push(Y.numDirLights),D.push(Y.numPointLights),D.push(Y.numSpotLights),D.push(Y.numSpotLightMaps),D.push(Y.numHemiLights),D.push(Y.numRectAreaLights),D.push(Y.numSunLightShadows),D.push(Y.numDirLightShadows),D.push(Y.numPointLightShadows),D.push(Y.numSpotLightShadows),D.push(Y.numSpotLightShadowsWithMaps),D.push(Y.numLightProbes),D.push(Y.numLightProbeGrids),D.push(Y.shadowMapType),D.push(Y.toneMapping),D.push(Y.numClippingPlanes),D.push(Y.numClipIntersection),D.push(Y.depthPacking)}function k(D,Y){y.disableAll(),Y.instancing&&y.enable(0),Y.instancingColor&&y.enable(1),Y.instancingMorph&&y.enable(2),Y.matcap&&y.enable(3),Y.envMap&&y.enable(4),Y.normalMapObjectSpace&&y.enable(5),Y.normalMapTangentSpace&&y.enable(6),Y.clearcoat&&y.enable(7),Y.iridescence&&y.enable(8),Y.alphaTest&&y.enable(9),Y.vertexColors&&y.enable(10),Y.vertexAlphas&&y.enable(11),Y.vertexUv1s&&y.enable(12),Y.vertexUv2s&&y.enable(13),Y.vertexUv3s&&y.enable(14),Y.vertexTangents&&y.enable(15),Y.anisotropy&&y.enable(16),Y.alphaHash&&y.enable(17),Y.batching&&y.enable(18),Y.dispersion&&y.enable(19),Y.retroreflection&&y.enable(24),Y.diffuseRoughness&&y.enable(25),Y.batchingColor&&y.enable(20),Y.gradientMap&&y.enable(21),Y.packedNormalMap&&y.enable(22),Y.vertexNormals&&y.enable(23),D.push(y.mask),y.disableAll(),Y.fog&&y.enable(0),Y.useFog&&y.enable(1),Y.flatShading&&y.enable(2),Y.logarithmicDepthBuffer&&y.enable(3),Y.reversedDepthBuffer&&y.enable(4),Y.skinning&&y.enable(5),Y.morphTargets&&y.enable(6),Y.morphNormals&&y.enable(7),Y.morphColors&&y.enable(8),Y.premultipliedAlpha&&y.enable(9),Y.shadowMapEnabled&&y.enable(10),Y.doubleSided&&y.enable(11),Y.flipSided&&y.enable(12),Y.useDepthPacking&&y.enable(13),Y.dithering&&y.enable(14),Y.transmission&&y.enable(15),Y.sheen&&y.enable(16),Y.opaque&&y.enable(17),Y.pointsUvs&&y.enable(18),Y.decodeVideoTexture&&y.enable(19),Y.decodeVideoTextureEmissive&&y.enable(20),Y.alphaToCoverage&&y.enable(21),Y.numLightProbeGrids>0&&y.enable(22),Y.hasPositionAttribute&&y.enable(23),D.push(y.mask)}function B(D){let Y=P[D.type],lt;if(Y){let nt=Gn[Y];lt=li.clone(nt.uniforms)}else lt=D.uniforms;return lt}function G(D,Y){let lt=C.get(Y);return lt!==void 0?++lt.usedTimes:(lt=new E1(h,Y,D,f),A.push(lt),C.set(Y,lt)),lt}function Z(D){if(--D.usedTimes===0){let Y=A.indexOf(D);A[Y]=A[A.length-1],A.pop(),C.delete(D.cacheKey),D.destroy()}}function tt(D){b.remove(D)}function $(){b.dispose()}return{getParameters:H,getProgramCacheKey:X,getUniforms:B,acquireProgram:G,releaseProgram:Z,releaseShaderCache:tt,programs:A,dispose:$}}function C1(){let h=new WeakMap;function t(y){return h.has(y)}function i(y){let b=h.get(y);return b===void 0&&(b={},h.set(y,b)),b}function o(y){h.delete(y)}function f(y,b,E){h.get(y)[b]=E}function M(){h=new WeakMap}return{has:t,get:i,remove:o,update:f,dispose:M}}function P1(h,t){return h.groupOrder!==t.groupOrder?h.groupOrder-t.groupOrder:h.renderOrder!==t.renderOrder?h.renderOrder-t.renderOrder:h.material.id!==t.material.id?h.material.id-t.material.id:h.materialVariant!==t.materialVariant?h.materialVariant-t.materialVariant:h.z!==t.z?h.z-t.z:h.id-t.id}function Yc(h,t){return h.groupOrder!==t.groupOrder?h.groupOrder-t.groupOrder:h.renderOrder!==t.renderOrder?h.renderOrder-t.renderOrder:h.z!==t.z?t.z-h.z:h.id-t.id}function Zc(){let h=[],t=0,i=[],o=[],f=[];function M(){t=0,i.length=0,o.length=0,f.length=0}function y(P){let F=0;return P.isInstancedMesh&&(F+=2),P.isSkinnedMesh&&(F+=1),F}function b(P,F,H,X,N,k){let B=h[t];return B===void 0?(B={id:P.id,object:P,geometry:F,material:H,materialVariant:y(P),groupOrder:X,renderOrder:P.renderOrder,z:N,group:k},h[t]=B):(B.id=P.id,B.object=P,B.geometry=F,B.material=H,B.materialVariant=y(P),B.groupOrder=X,B.renderOrder=P.renderOrder,B.z=N,B.group=k),t++,B}function E(P,F,H,X,N,k,B){B.reversedDepth===!0&&(N=-N);let G=b(P,F,H,X,N,k);H.transmission>0?o.push(G):H.transparent===!0?f.push(G):i.push(G)}function A(P,F,H,X,N,k){let B=b(P,F,H,X,N,k);H.transmission>0?o.unshift(B):H.transparent===!0?f.unshift(B):i.unshift(B)}function C(P,F){i.length>1&&i.sort(P||P1),o.length>1&&o.sort(F||Yc),f.length>1&&f.sort(F||Yc)}function L(){for(let P=t,F=h.length;P<F;P++){let H=h[P];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:i,transmissive:o,transparent:f,init:M,push:E,unshift:A,finish:L,sort:C}}function I1(){let h=new WeakMap;function t(o,f){let M=h.get(o),y;return M===void 0?(y=new Zc,h.set(o,[y])):f>=M.length?(y=new Zc,M.push(y)):y=M[f],y}function i(){h=new WeakMap}return{get:t,dispose:i}}function F1(){let h={};return{get:function(t){if(h[t.id]!==void 0)return h[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new at,color:new zt};break;case"SpotLight":i={position:new at,direction:new at,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new zt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":i={color:new zt,position:new at,halfWidth:new at,halfHeight:new at};break}return h[t.id]=i,i}}}function k1(){let h={};return{get:function(t){if(h[t.id]!==void 0)return h[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return h[t.id]=i,i}}}var L1=0;function N1(h,t){return(t.castShadow?2:0)-(h.castShadow?2:0)+(t.map?1:0)-(h.map?1:0)}function D1(h){let t=new F1,i=k1(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)o.probe.push(new at);let f=new at,M=new ge,y=new ge;function b(A){let C=0,L=0,P=0;for(let Q=0;Q<9;Q++)o.probe[Q].set(0,0,0);let F=0,H=0,X=0,N=0,k=0,B=0,G=0,Z=0,tt=0,$=0,D=0,Y=0,lt=0,nt=0;A.sort(N1);for(let Q=0,R=A.length;Q<R;Q++){let K=A[Q],gt=K.color,ft=K.intensity,j=K.distance,Rt=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===Ei?Rt=K.shadow.map.texture:Rt=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)C+=gt.r*ft,L+=gt.g*ft,P+=gt.b*ft;else if(K.isLightProbe){for(let Mt=0;Mt<9;Mt++)o.probe[Mt].addScaledVector(K.sh.coefficients[Mt],ft);nt++}else if(K.isSunLight){let Mt=t.get(K);if(Mt.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let bt=K.shadow,At=i.get(K);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),o.sunShadow[H]=At,o.sunShadowMap[H]=Rt;let qt=bt.getViewportCount();for(let se=0;se<qt;se++)o.sunShadowMatrix[X+se]=bt.getMatrix(se),o.sunShadowCascade[X+se]=bt._cascadeData[se];X+=qt,H++}o.sun[F]=Mt,F++}else if(K.isDirectionalLight){let Mt=t.get(K);if(Mt.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let bt=K.shadow,At=i.get(K);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,o.directionalShadow[N]=At,o.directionalShadowMap[N]=Rt,o.directionalShadowMatrix[N]=K.shadow.matrix,tt++}o.directional[N]=Mt,N++}else if(K.isSpotLight){let Mt=t.get(K);Mt.position.setFromMatrixPosition(K.matrixWorld),Mt.color.copy(gt).multiplyScalar(ft),Mt.distance=j,Mt.coneCos=Math.cos(K.angle),Mt.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),Mt.decay=K.decay,o.spot[B]=Mt;let bt=K.shadow;if(K.map&&(o.spotLightMap[Y]=K.map,Y++,bt.updateMatrices(K),K.castShadow&&lt++),o.spotLightMatrix[B]=bt.matrix,K.castShadow){let At=i.get(K);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,o.spotShadow[B]=At,o.spotShadowMap[B]=Rt,D++}B++}else if(K.isRectAreaLight){let Mt=t.get(K);Mt.color.copy(gt).multiplyScalar(ft),Mt.halfWidth.set(K.width*.5,0,0),Mt.halfHeight.set(0,K.height*.5,0),o.rectArea[G]=Mt,G++}else if(K.isPointLight){let Mt=t.get(K);if(Mt.color.copy(K.color).multiplyScalar(K.intensity),Mt.distance=K.distance,Mt.decay=K.decay,K.castShadow){let bt=K.shadow,At=i.get(K);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,At.shadowCameraNear=bt.camera.near,At.shadowCameraFar=bt.camera.far,o.pointShadow[k]=At,o.pointShadowMap[k]=Rt,o.pointShadowMatrix[k]=K.shadow.matrix,$++}o.point[k]=Mt,k++}else if(K.isHemisphereLight){let Mt=t.get(K);Mt.skyColor.copy(K.color).multiplyScalar(ft),Mt.groundColor.copy(K.groundColor).multiplyScalar(ft),o.hemi[Z]=Mt,Z++}}G>0&&(h.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ot.LTC_FLOAT_1,o.rectAreaLTC2=Ot.LTC_FLOAT_2):(o.rectAreaLTC1=Ot.LTC_HALF_1,o.rectAreaLTC2=Ot.LTC_HALF_2)),o.ambient[0]=C,o.ambient[1]=L,o.ambient[2]=P;let O=o.hash;(O.sunLength!==F||O.directionalLength!==N||O.pointLength!==k||O.spotLength!==B||O.rectAreaLength!==G||O.hemiLength!==Z||O.numSunShadows!==H||O.numDirectionalShadows!==tt||O.numPointShadows!==$||O.numSpotShadows!==D||O.numSpotMaps!==Y||O.numLightProbes!==nt)&&(o.sun.length=F,o.directional.length=N,o.spot.length=B,o.rectArea.length=G,o.point.length=k,o.hemi.length=Z,o.sunShadow.length=H,o.sunShadowMap.length=H,o.sunShadowMatrix.length=X,o.sunShadowCascade.length=X,o.directionalShadow.length=tt,o.directionalShadowMap.length=tt,o.directionalShadowMatrix.length=tt,o.pointShadow.length=$,o.pointShadowMap.length=$,o.pointShadowMatrix.length=$,o.spotShadow.length=D,o.spotShadowMap.length=D,o.spotLightMatrix.length=D+Y-lt,o.spotLightMap.length=Y,o.numSpotLightShadowsWithMaps=lt,o.numLightProbes=nt,O.sunLength=F,O.directionalLength=N,O.pointLength=k,O.spotLength=B,O.rectAreaLength=G,O.hemiLength=Z,O.numSunShadows=H,O.numDirectionalShadows=tt,O.numPointShadows=$,O.numSpotShadows=D,O.numSpotMaps=Y,O.numLightProbes=nt,o.version=L1++)}function E(A,C){let L=0,P=0,F=0,H=0,X=0,N=0,k=C.matrixWorldInverse;for(let B=0,G=A.length;B<G;B++){let Z=A[B];if(Z.isSunLight){let tt=o.sun[L];tt.direction.setFromMatrixPosition(Z.matrixWorld),tt.direction.transformDirection(k),L++}else if(Z.isDirectionalLight){let tt=o.directional[P];tt.direction.setFromMatrixPosition(Z.matrixWorld),f.setFromMatrixPosition(Z.target.matrixWorld),tt.direction.sub(f),tt.direction.transformDirection(k),P++}else if(Z.isSpotLight){let tt=o.spot[H];tt.position.setFromMatrixPosition(Z.matrixWorld),tt.position.applyMatrix4(k),tt.direction.setFromMatrixPosition(Z.matrixWorld),f.setFromMatrixPosition(Z.target.matrixWorld),tt.direction.sub(f),tt.direction.transformDirection(k),H++}else if(Z.isRectAreaLight){let tt=o.rectArea[X];tt.position.setFromMatrixPosition(Z.matrixWorld),tt.position.applyMatrix4(k),y.identity(),M.copy(Z.matrixWorld),M.premultiply(k),y.extractRotation(M),tt.halfWidth.set(Z.width*.5,0,0),tt.halfHeight.set(0,Z.height*.5,0),tt.halfWidth.applyMatrix4(y),tt.halfHeight.applyMatrix4(y),X++}else if(Z.isPointLight){let tt=o.point[F];tt.position.setFromMatrixPosition(Z.matrixWorld),tt.position.applyMatrix4(k),F++}else if(Z.isHemisphereLight){let tt=o.hemi[N];tt.direction.setFromMatrixPosition(Z.matrixWorld),tt.direction.transformDirection(k),N++}}}return{setup:b,setupView:E,state:o}}function Qc(h){let t=new D1(h),i=[],o=[],f=[];function M(L){C.camera=L,i.length=0,o.length=0,f.length=0}function y(L){L.isLightProbeGrid?f.push(L):i.push(L)}function b(L){o.push(L)}function E(){t.setup(i),f.sort((L,P)=>L.priority-P.priority||L.id-P.id)}function A(L){t.setupView(i,L)}let C={lightsArray:i,shadowsArray:o,lightProbeGridArray:f,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:M,state:C,setupLights:E,setupLightsView:A,pushLight:y,pushShadow:b}}function U1(h){let t=new WeakMap;function i(f,M=0){let y=t.get(f),b;return y===void 0?(b=new Qc(h),t.set(f,[b])):M>=y.length?(b=new Qc(h),y.push(b)):b=y[M],b}function o(){t=new WeakMap}return{get:i,dispose:o}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,z1=[new at(1,0,0),new at(-1,0,0),new at(0,1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1)],H1=[new at(0,-1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1),new at(0,-1,0),new at(0,-1,0)],Jc=new ge,Tr=new at,Q0=new at;function V1(h,t,i){let o=new yi,f=new $t,M=new $t,y=new Te,b=new wa,E=new Ra,A={},C=i.maxTextureSize,L={[Ai]:on,[on]:Ai,[fn]:fn},P=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:O1,fragmentShader:B1}),F=P.clone();F.defines.HORIZONTAL_PASS=1;let H=new un;H.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let X=new Pe(H,P),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let k=this.type;this.render=function($,D,Y){if(N.enabled===!1||N.autoUpdate===!1&&N.needsUpdate===!1||$.length===0)return;this.type===ql&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let lt=h.getRenderTarget(),nt=h.getActiveCubeFace(),O=h.getActiveMipmapLevel(),Q=h.state;Q.setBlending(si),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let R=k!==this.type;R&&D.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(gt=>gt.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,gt=$.length;K<gt;K++){let ft=$[K],j=ft.shadow;if(j===void 0){ee("WebGLShadowMap:",ft,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;f.copy(j.mapSize);let Rt=j.getFrameExtents();f.multiply(Rt),M.copy(j.mapSize),(f.x>C||f.y>C)&&(f.x>C&&(M.x=Math.floor(C/Rt.x),f.x=M.x*Rt.x,j.mapSize.x=M.x),f.y>C&&(M.y=Math.floor(C/Rt.y),f.y=M.y*Rt.y,j.mapSize.y=M.y));let Mt=h.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Mt,j.map===null||R===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===bs){if(ft.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Ce(f.x,f.y,{format:Ei,type:Be,minFilter:an,magFilter:an,generateMipmaps:!1}),j.map.texture.name=ft.name+".shadowMap",j.map.depthTexture=new ii(f.x,f.y,bn),j.map.depthTexture.name=ft.name+".shadowMapDepth",j.map.depthTexture.format=ti,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ye,j.map.depthTexture.magFilter=Ye}else ft.isPointLight?(j.map=new Rr(f.x),j.map.depthTexture=new rr(f.x,kn)):(j.map=new Ce(f.x,f.y),j.map.depthTexture=new ii(f.x,f.y,kn)),j.map.depthTexture.name=ft.name+".shadowMap",j.map.depthTexture.format=ti,this.type===fr?(j.map.depthTexture.compareFunction=Mt?D0:N0,j.map.depthTexture.minFilter=an,j.map.depthTexture.magFilter=an):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ye,j.map.depthTexture.magFilter=Ye);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==f.x||j.map.height!==f.y)&&j.map.setSize(f.x,f.y);let bt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ft.isPointLight!==!0&&j.updateMatrices(ft,Y);let At=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:Y.layers;for(let qt=0;qt<bt;qt++){let se=j.getCamera(qt);if(ft.isPointLight){let _t=j.camera,Dt=j.matrix,Ht=ft.distance||_t.far;Ht!==_t.far&&(_t.far=Ht,_t.updateProjectionMatrix()),Tr.setFromMatrixPosition(ft.matrixWorld),_t.position.copy(Tr),Q0.copy(_t.position),Q0.add(z1[qt]),_t.up.copy(H1[qt]),_t.lookAt(Q0),_t.updateMatrixWorld(),Dt.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Jc.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Jc,_t.coordinateSystem,_t.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)h.setRenderTarget(j.map,qt),h.clear();else{qt===0&&(h.setRenderTarget(j.map),h.clear());let _t=j.getViewport(qt);y.set(M.x*_t.x,M.y*_t.y,M.x*_t.z,M.y*_t.w),Q.viewport(y)}o=j.getFrustum(qt),Z(D,Y,se,ft,At,this.type)}j.isPointLightShadow!==!0&&this.type===bs&&B(j,Y),j.needsUpdate=!1}k=this.type,N.needsUpdate=!1,h.setRenderTarget(lt,nt,O)};function B($,D){let Y=t.update(X);P.defines.VSM_SAMPLES!==$.blurSamples&&(P.defines.VSM_SAMPLES=$.blurSamples,F.defines.VSM_SAMPLES=$.blurSamples,P.needsUpdate=!0,F.needsUpdate=!0),$.mapPass===null?$.mapPass=new Ce(f.x,f.y,{format:Ei,type:Be}):($.mapPass.width!==$.map.width||$.mapPass.height!==$.map.height)&&$.mapPass.setSize($.map.width,$.map.height),P.uniforms.shadow_pass.value=$.map.depthTexture,P.uniforms.resolution.value.set($.map.width,$.map.height),P.uniforms.radius.value=$.radius,h.setRenderTarget($.mapPass),h.clear(),h.renderBufferDirect(D,null,Y,P,X,null),F.uniforms.shadow_pass.value=$.mapPass.texture,F.uniforms.resolution.value.set($.map.width,$.map.height),F.uniforms.radius.value=$.radius,h.setRenderTarget($.map),h.clear(),h.renderBufferDirect(D,null,Y,F,X,null)}function G($,D,Y,lt){let nt=null,O=Y.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(O!==void 0)nt=O;else if(nt=Y.isPointLight===!0?E:b,h.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let Q=nt.uuid,R=D.uuid,K=A[Q];K===void 0&&(K={},A[Q]=K);let gt=K[R];gt===void 0&&(gt=nt.clone(),K[R]=gt,D.addEventListener("dispose",tt)),nt=gt}if(nt.visible=D.visible,nt.wireframe=D.wireframe,lt===bs?nt.side=D.shadowSide!==null?D.shadowSide:D.side:nt.side=D.shadowSide!==null?D.shadowSide:L[D.side],nt.alphaMap=D.alphaMap,nt.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,nt.map=D.map,nt.clipShadows=D.clipShadows,nt.clippingPlanes=D.clippingPlanes,nt.clipIntersection=D.clipIntersection,nt.displacementMap=D.displacementMap,nt.displacementScale=D.displacementScale,nt.displacementBias=D.displacementBias,nt.wireframeLinewidth=D.wireframeLinewidth,nt.linewidth=D.linewidth,Y.isPointLight===!0&&nt.isMeshDistanceMaterial===!0){let Q=h.properties.get(nt);Q.light=Y}return nt}function Z($,D,Y,lt,nt,O){if($.visible===!1)return;if($.layers.test(nt)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&O===bs)&&(!$.frustumCulled||$.intersectsFrustum(o))){$.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,$.matrixWorld);let K=t.update($),gt=$.material;if(Array.isArray(gt)){let ft=K.groups;for(let j=0,Rt=ft.length;j<Rt;j++){let Mt=ft[j],bt=gt[Mt.materialIndex];if(bt&&bt.visible){let At=G($,bt,lt,O);$.onBeforeShadow(h,$,D,Y,K,At,Mt),h.renderBufferDirect(Y,null,K,At,$,Mt),$.onAfterShadow(h,$,D,Y,K,At,Mt)}}}else if(gt.visible){let ft=G($,gt,lt,O);$.onBeforeShadow(h,$,D,Y,K,ft,null),h.renderBufferDirect(Y,null,K,ft,$,null),$.onAfterShadow(h,$,D,Y,K,ft,null)}}let R=$.children;for(let K=0,gt=R.length;K<gt;K++)Z(R[K],D,Y,lt,nt,O)}function tt($){$.target.removeEventListener("dispose",tt);for(let Y in A){let lt=A[Y],nt=$.target.uuid;nt in lt&&(lt[nt].dispose(),delete lt[nt])}}}function G1(h,t){function i(){let et=!1,yt=new Te,mt=null,Ft=new Te(0,0,0,0);return{setMask:function(Et){mt!==Et&&!et&&(h.colorMask(Et,Et,Et,Et),mt=Et)},setLocked:function(Et){et=Et},setClear:function(Et,Ct,Gt,ae,Tt){Tt===!0&&(Et*=ae,Ct*=ae,Gt*=ae),yt.set(Et,Ct,Gt,ae),Ft.equals(yt)===!1&&(h.clearColor(Et,Ct,Gt,ae),Ft.copy(yt))},reset:function(){et=!1,mt=null,Ft.set(-1,0,0,0)}}}function o(){let et=!1,yt=!1,mt=null,Ft=null,Et=null;return{setReversed:function(Ct){if(yt!==Ct){let Gt=t.get("EXT_clip_control");Ct?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),yt=Ct;let ae=Et;Et=null,this.setClear(ae)}},getReversed:function(){return yt},setTest:function(Ct){Ct?kt(h.DEPTH_TEST):w(h.DEPTH_TEST)},setMask:function(Ct){mt!==Ct&&!et&&(h.depthMask(Ct),mt=Ct)},setFunc:function(Ct){if(yt&&(Ct=Ac[Ct]),Ft!==Ct){switch(Ct){case fa:h.depthFunc(h.NEVER);break;case da:h.depthFunc(h.ALWAYS);break;case pa:h.depthFunc(h.LESS);break;case cs:h.depthFunc(h.LEQUAL);break;case ma:h.depthFunc(h.EQUAL);break;case ga:h.depthFunc(h.GEQUAL);break;case Ma:h.depthFunc(h.GREATER);break;case _a:h.depthFunc(h.NOTEQUAL);break;default:h.depthFunc(h.LEQUAL)}Ft=Ct}},setLocked:function(Ct){et=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,yt&&(Ct=1-Ct),h.clearDepth(Ct))},reset:function(){et=!1,mt=null,Ft=null,Et=null,yt=!1}}}function f(){let et=!1,yt=null,mt=null,Ft=null,Et=null,Ct=null,Gt=null,ae=null,Tt=null;return{setTest:function(Wt){et||(Wt?kt(h.STENCIL_TEST):w(h.STENCIL_TEST))},setMask:function(Wt){yt!==Wt&&!et&&(h.stencilMask(Wt),yt=Wt)},setFunc:function(Wt,le,Nt){(mt!==Wt||Ft!==le||Et!==Nt)&&(h.stencilFunc(Wt,le,Nt),mt=Wt,Ft=le,Et=Nt)},setOp:function(Wt,le,Nt){(Ct!==Wt||Gt!==le||ae!==Nt)&&(h.stencilOp(Wt,le,Nt),Ct=Wt,Gt=le,ae=Nt)},setLocked:function(Wt){et=Wt},setClear:function(Wt){Tt!==Wt&&(h.clearStencil(Wt),Tt=Wt)},reset:function(){et=!1,yt=null,mt=null,Ft=null,Et=null,Ct=null,Gt=null,ae=null,Tt=null}}}let M=new i,y=new o,b=new f,E={},A=new WeakMap,C={},L={},P={},F=new WeakMap,H=[],X=null,N=!1,k=null,B=null,G=null,Z=null,tt=null,$=null,D=null,Y=new zt(0,0,0),lt=0,nt=!1,O=null,Q=null,R=null,K=null,gt=null,ft=h.getParameter(h.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Rt=0,Mt=h.getParameter(h.VERSION);Mt.indexOf("WebGL")!==-1?(Rt=parseFloat(/^WebGL (\d)/.exec(Mt)[1]),j=Rt>=1):Mt.indexOf("OpenGL ES")!==-1&&(Rt=parseFloat(/^OpenGL ES (\d)/.exec(Mt)[1]),j=Rt>=2);let bt=null,At={},qt=h.getParameter(h.SCISSOR_BOX),se=h.getParameter(h.VIEWPORT),_t=new Te().fromArray(qt),Dt=new Te().fromArray(se);function Ht(et,yt,mt,Ft){let Et=new Uint8Array(4),Ct=h.createTexture();h.bindTexture(et,Ct),h.texParameteri(et,h.TEXTURE_MIN_FILTER,h.NEAREST),h.texParameteri(et,h.TEXTURE_MAG_FILTER,h.NEAREST);for(let Gt=0;Gt<mt;Gt++)et===h.TEXTURE_3D||et===h.TEXTURE_2D_ARRAY?h.texImage3D(yt,0,h.RGBA,1,1,Ft,0,h.RGBA,h.UNSIGNED_BYTE,Et):h.texImage2D(yt+Gt,0,h.RGBA,1,1,0,h.RGBA,h.UNSIGNED_BYTE,Et);return Ct}let Qt={};Qt[h.TEXTURE_2D]=Ht(h.TEXTURE_2D,h.TEXTURE_2D,1),Qt[h.TEXTURE_CUBE_MAP]=Ht(h.TEXTURE_CUBE_MAP,h.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[h.TEXTURE_2D_ARRAY]=Ht(h.TEXTURE_2D_ARRAY,h.TEXTURE_2D_ARRAY,1,1),Qt[h.TEXTURE_3D]=Ht(h.TEXTURE_3D,h.TEXTURE_3D,1,1),M.setClear(0,0,0,1),y.setClear(1),b.setClear(0),kt(h.DEPTH_TEST),y.setFunc(cs),Re(!1),be(S0),kt(h.CULL_FACE),De(si);function kt(et){C[et]!==!0&&(h.enable(et),C[et]=!0)}function w(et){C[et]!==!1&&(h.disable(et),C[et]=!1)}function Vt(et,yt){return P[et]!==yt?(h.bindFramebuffer(et,yt),P[et]=yt,et===h.DRAW_FRAMEBUFFER&&(P[h.FRAMEBUFFER]=yt),et===h.FRAMEBUFFER&&(P[h.DRAW_FRAMEBUFFER]=yt),!0):!1}function Kt(et,yt){let mt=H,Ft=!1;if(et){mt=F.get(yt),mt===void 0&&(mt=[],F.set(yt,mt));let Et=et.textures;if(mt.length!==Et.length||mt[0]!==h.COLOR_ATTACHMENT0){for(let Ct=0,Gt=Et.length;Ct<Gt;Ct++)mt[Ct]=h.COLOR_ATTACHMENT0+Ct;mt.length=Et.length,Ft=!0}}else mt[0]!==h.BACK&&(mt[0]=h.BACK,Ft=!0);Ft&&h.drawBuffers(mt)}function ct(et){return X!==et?(h.useProgram(et),X=et,!0):!1}let Ut={[zi]:h.FUNC_ADD,[Xl]:h.FUNC_SUBTRACT,[Yl]:h.FUNC_REVERSE_SUBTRACT};Ut[Zl]=h.MIN,Ut[Ql]=h.MAX;let jt={[Jl]:h.ZERO,[$l]:h.ONE,[Kl]:h.SRC_COLOR,[E0]:h.SRC_ALPHA,[sc]:h.SRC_ALPHA_SATURATE,[nc]:h.DST_COLOR,[tc]:h.DST_ALPHA,[jl]:h.ONE_MINUS_SRC_COLOR,[T0]:h.ONE_MINUS_SRC_ALPHA,[ic]:h.ONE_MINUS_DST_COLOR,[ec]:h.ONE_MINUS_DST_ALPHA,[rc]:h.CONSTANT_COLOR,[ac]:h.ONE_MINUS_CONSTANT_COLOR,[oc]:h.CONSTANT_ALPHA,[lc]:h.ONE_MINUS_CONSTANT_ALPHA};function De(et,yt,mt,Ft,Et,Ct,Gt,ae,Tt,Wt){if(et===si){N===!0&&(w(h.BLEND),N=!1);return}if(N===!1&&(kt(h.BLEND),N=!0),et!==Wl){if(et!==k||Wt!==nt){if((B!==zi||tt!==zi)&&(h.blendEquation(h.FUNC_ADD),B=zi,tt=zi),Wt)switch(et){case As:h.blendFuncSeparate(h.ONE,h.ONE_MINUS_SRC_ALPHA,h.ONE,h.ONE_MINUS_SRC_ALPHA);break;case Bi:h.blendFunc(h.ONE,h.ONE);break;case b0:h.blendFuncSeparate(h.ZERO,h.ONE_MINUS_SRC_COLOR,h.ZERO,h.ONE);break;case A0:h.blendFuncSeparate(h.DST_COLOR,h.ONE_MINUS_SRC_ALPHA,h.ZERO,h.ONE);break;default:re("WebGLState: Invalid blending: ",et);break}else switch(et){case As:h.blendFuncSeparate(h.SRC_ALPHA,h.ONE_MINUS_SRC_ALPHA,h.ONE,h.ONE_MINUS_SRC_ALPHA);break;case Bi:h.blendFuncSeparate(h.SRC_ALPHA,h.ONE,h.ONE,h.ONE);break;case b0:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case A0:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",et);break}G=null,Z=null,$=null,D=null,Y.set(0,0,0),lt=0,k=et,nt=Wt}return}Et=Et||yt,Ct=Ct||mt,Gt=Gt||Ft,(yt!==B||Et!==tt)&&(h.blendEquationSeparate(Ut[yt],Ut[Et]),B=yt,tt=Et),(mt!==G||Ft!==Z||Ct!==$||Gt!==D)&&(h.blendFuncSeparate(jt[mt],jt[Ft],jt[Ct],jt[Gt]),G=mt,Z=Ft,$=Ct,D=Gt),(ae.equals(Y)===!1||Tt!==lt)&&(h.blendColor(ae.r,ae.g,ae.b,Tt),Y.copy(ae),lt=Tt),k=et,nt=!1}function we(et,yt){et.side===fn?w(h.CULL_FACE):kt(h.CULL_FACE);let mt=et.side===on;yt&&(mt=!mt),Re(mt),et.blending===As&&et.transparent===!1?De(si):De(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),y.setFunc(et.depthFunc),y.setTest(et.depthTest),y.setMask(et.depthWrite),M.setMask(et.colorWrite);let Ft=et.stencilWrite;b.setTest(Ft),Ft&&(b.setMask(et.stencilWriteMask),b.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),b.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Fe(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?kt(h.SAMPLE_ALPHA_TO_COVERAGE):w(h.SAMPLE_ALPHA_TO_COVERAGE)}function Re(et){O!==et&&(et?h.frontFace(h.CW):h.frontFace(h.CCW),O=et)}function be(et){et!==Vl?(kt(h.CULL_FACE),et!==Q&&(et===S0?h.cullFace(h.BACK):et===Gl?h.cullFace(h.FRONT):h.cullFace(h.FRONT_AND_BACK))):w(h.CULL_FACE),Q=et}function _n(et){et!==R&&(j&&h.lineWidth(et),R=et)}function Fe(et,yt,mt){et?(kt(h.POLYGON_OFFSET_FILL),(K!==yt||gt!==mt)&&(K=yt,gt=mt,y.getReversed()&&(yt=-yt,mt=-mt),h.polygonOffset(yt,mt))):w(h.POLYGON_OFFSET_FILL)}function cn(et){et?kt(h.SCISSOR_TEST):w(h.SCISSOR_TEST)}function hn(et){et===void 0&&(et=h.TEXTURE0+ft-1),bt!==et&&(h.activeTexture(et),bt=et)}function sn(et,yt,mt){mt===void 0&&(bt===null?mt=h.TEXTURE0+ft-1:mt=bt);let Ft=At[mt];Ft===void 0&&(Ft={type:void 0,texture:void 0},At[mt]=Ft),(Ft.type!==et||Ft.texture!==yt)&&(bt!==mt&&(h.activeTexture(mt),bt=mt),h.bindTexture(et,yt||Qt[et]),Ft.type=et,Ft.texture=yt)}function rt(){let et=At[bt];et!==void 0&&et.type!==void 0&&(h.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Ze(){try{h.compressedTexImage2D(...arguments)}catch(et){re("WebGLState:",et)}}function ve(){try{h.compressedTexImage3D(...arguments)}catch(et){re("WebGLState:",et)}}function _e(){try{h.texSubImage2D(...arguments)}catch(et){re("WebGLState:",et)}}function Lt(){try{h.texSubImage3D(...arguments)}catch(et){re("WebGLState:",et)}}function ke(){try{h.compressedTexSubImage2D(...arguments)}catch(et){re("WebGLState:",et)}}function Yt(){try{h.compressedTexSubImage3D(...arguments)}catch(et){re("WebGLState:",et)}}function ie(){try{h.texStorage2D(...arguments)}catch(et){re("WebGLState:",et)}}function J(){try{h.texStorage3D(...arguments)}catch(et){re("WebGLState:",et)}}function z(){try{h.texImage2D(...arguments)}catch(et){re("WebGLState:",et)}}function ht(){try{h.texImage3D(...arguments)}catch(et){re("WebGLState:",et)}}function St(et){return L[et]!==void 0?L[et]:h.getParameter(et)}function pt(et,yt){L[et]!==yt&&(h.pixelStorei(et,yt),L[et]=yt)}function wt(et){_t.equals(et)===!1&&(h.scissor(et.x,et.y,et.z,et.w),_t.copy(et))}function It(et){Dt.equals(et)===!1&&(h.viewport(et.x,et.y,et.z,et.w),Dt.copy(et))}function xt(et,yt){let mt=A.get(yt);mt===void 0&&(mt=new WeakMap,A.set(yt,mt));let Ft=mt.get(et);Ft===void 0&&(Ft=h.getUniformBlockIndex(yt,et.name),h.uniformBlockBinding(yt,Ft,Ft),mt.set(et,Ft))}function dt(et,yt,mt){let Et=A.get(yt).get(et);E[Et]!==mt&&(h.bindBufferBase(h.UNIFORM_BUFFER,Et,mt),E[Et]=mt)}function Pt(){h.disable(h.BLEND),h.disable(h.CULL_FACE),h.disable(h.DEPTH_TEST),h.disable(h.POLYGON_OFFSET_FILL),h.disable(h.SCISSOR_TEST),h.disable(h.STENCIL_TEST),h.disable(h.SAMPLE_ALPHA_TO_COVERAGE),h.blendEquation(h.FUNC_ADD),h.blendFunc(h.ONE,h.ZERO),h.blendFuncSeparate(h.ONE,h.ZERO,h.ONE,h.ZERO),h.blendColor(0,0,0,0),h.colorMask(!0,!0,!0,!0),h.clearColor(0,0,0,0),h.depthMask(!0),h.depthFunc(h.LESS),y.setReversed(!1),h.clearDepth(1),h.stencilMask(4294967295),h.stencilFunc(h.ALWAYS,0,4294967295),h.stencilOp(h.KEEP,h.KEEP,h.KEEP),h.clearStencil(0),h.cullFace(h.BACK),h.frontFace(h.CCW),h.polygonOffset(0,0),h.activeTexture(h.TEXTURE0),h.bindFramebuffer(h.FRAMEBUFFER,null),h.bindFramebuffer(h.DRAW_FRAMEBUFFER,null),h.bindFramebuffer(h.READ_FRAMEBUFFER,null),h.useProgram(null),h.lineWidth(1),h.scissor(0,0,h.canvas.width,h.canvas.height),h.viewport(0,0,h.canvas.width,h.canvas.height),h.pixelStorei(h.PACK_ALIGNMENT,4),h.pixelStorei(h.UNPACK_ALIGNMENT,4),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!1),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,h.BROWSER_DEFAULT_WEBGL),h.pixelStorei(h.PACK_ROW_LENGTH,0),h.pixelStorei(h.PACK_SKIP_PIXELS,0),h.pixelStorei(h.PACK_SKIP_ROWS,0),h.pixelStorei(h.UNPACK_ROW_LENGTH,0),h.pixelStorei(h.UNPACK_IMAGE_HEIGHT,0),h.pixelStorei(h.UNPACK_SKIP_PIXELS,0),h.pixelStorei(h.UNPACK_SKIP_ROWS,0),h.pixelStorei(h.UNPACK_SKIP_IMAGES,0),C={},L={},bt=null,At={},P={},E={},F=new WeakMap,H=[],X=null,N=!1,k=null,B=null,G=null,Z=null,tt=null,$=null,D=null,Y=new zt(0,0,0),lt=0,nt=!1,O=null,Q=null,R=null,K=null,gt=null,_t.set(0,0,h.canvas.width,h.canvas.height),Dt.set(0,0,h.canvas.width,h.canvas.height),M.reset(),y.reset(),b.reset()}return{buffers:{color:M,depth:y,stencil:b},enable:kt,disable:w,bindFramebuffer:Vt,drawBuffers:Kt,useProgram:ct,setBlending:De,setMaterial:we,setFlipSided:Re,setCullFace:be,setLineWidth:_n,setPolygonOffset:Fe,setScissorTest:cn,activeTexture:hn,bindTexture:sn,unbindTexture:rt,compressedTexImage2D:Ze,compressedTexImage3D:ve,texImage2D:z,texImage3D:ht,pixelStorei:pt,getParameter:St,updateUBOMapping:xt,uniformBlockBinding:dt,texStorage2D:ie,texStorage3D:J,texSubImage2D:_e,texSubImage3D:Lt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Yt,scissor:wt,viewport:It,reset:Pt}}function q1(h,t,i,o,f,M,y){let b=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,E=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new $t,C=new WeakMap,L=new Set,P,F=new WeakMap,H=new Set,X=new FinalizationRegistry(J=>H.delete(J)),N=!1;try{N=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(J,z){return N?new OffscreenCanvas(J,z):us("canvas")}function B(J,z,ht){let St=1,pt=ie(J);if((pt.width>ht||pt.height>ht)&&(St=ht/Math.max(pt.width,pt.height)),St<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let wt=Math.floor(St*pt.width),It=Math.floor(St*pt.height);P===void 0&&(P=k(wt,It));let xt=z?k(wt,It):P;return xt.width=wt,xt.height=It,xt.getContext("2d").drawImage(J,0,0,wt,It),ee("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+wt+"x"+It+")."),xt}else return"data"in J&&ee("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),J;return J}function G(J){return J.generateMipmaps}function Z(J){h.generateMipmap(J)}function tt(J){return J.isWebGLCubeRenderTarget?h.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?h.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?h.TEXTURE_2D_ARRAY:h.TEXTURE_2D}function $(J,z,ht,St,pt,wt=!1){if(J!==null){if(h[J]!==void 0)return h[J];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let It;St&&(It=t.get("EXT_texture_norm16"),It||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=z;if(z===h.RED&&(ht===h.FLOAT&&(xt=h.R32F),ht===h.HALF_FLOAT&&(xt=h.R16F),ht===h.UNSIGNED_BYTE&&(xt=h.R8),ht===h.UNSIGNED_SHORT&&It&&(xt=It.R16_EXT),ht===h.SHORT&&It&&(xt=It.R16_SNORM_EXT)),z===h.RED_INTEGER&&(ht===h.UNSIGNED_BYTE&&(xt=h.R8UI),ht===h.UNSIGNED_SHORT&&(xt=h.R16UI),ht===h.UNSIGNED_INT&&(xt=h.R32UI),ht===h.BYTE&&(xt=h.R8I),ht===h.SHORT&&(xt=h.R16I),ht===h.INT&&(xt=h.R32I)),z===h.RG&&(ht===h.FLOAT&&(xt=h.RG32F),ht===h.HALF_FLOAT&&(xt=h.RG16F),ht===h.UNSIGNED_BYTE&&(xt=h.RG8),ht===h.UNSIGNED_SHORT&&It&&(xt=It.RG16_EXT),ht===h.SHORT&&It&&(xt=It.RG16_SNORM_EXT)),z===h.RG_INTEGER&&(ht===h.UNSIGNED_BYTE&&(xt=h.RG8UI),ht===h.UNSIGNED_SHORT&&(xt=h.RG16UI),ht===h.UNSIGNED_INT&&(xt=h.RG32UI),ht===h.BYTE&&(xt=h.RG8I),ht===h.SHORT&&(xt=h.RG16I),ht===h.INT&&(xt=h.RG32I)),z===h.RGB_INTEGER&&(ht===h.UNSIGNED_BYTE&&(xt=h.RGB8UI),ht===h.UNSIGNED_SHORT&&(xt=h.RGB16UI),ht===h.UNSIGNED_INT&&(xt=h.RGB32UI),ht===h.BYTE&&(xt=h.RGB8I),ht===h.SHORT&&(xt=h.RGB16I),ht===h.INT&&(xt=h.RGB32I)),z===h.RGBA_INTEGER&&(ht===h.UNSIGNED_BYTE&&(xt=h.RGBA8UI),ht===h.UNSIGNED_SHORT&&(xt=h.RGBA16UI),ht===h.UNSIGNED_INT&&(xt=h.RGBA32UI),ht===h.BYTE&&(xt=h.RGBA8I),ht===h.SHORT&&(xt=h.RGBA16I),ht===h.INT&&(xt=h.RGBA32I)),z===h.RGB&&(ht===h.UNSIGNED_SHORT&&It&&(xt=It.RGB16_EXT),ht===h.SHORT&&It&&(xt=It.RGB16_SNORM_EXT),ht===h.UNSIGNED_INT_5_9_9_9_REV&&(xt=h.RGB9_E5),ht===h.UNSIGNED_INT_10F_11F_11F_REV&&(xt=h.R11F_G11F_B10F)),z===h.RGBA){let dt=wt?Qs:ue.getTransfer(pt);ht===h.FLOAT&&(xt=h.RGBA32F),ht===h.HALF_FLOAT&&(xt=h.RGBA16F),ht===h.UNSIGNED_BYTE&&(xt=dt===me?h.SRGB8_ALPHA8:h.RGBA8),ht===h.UNSIGNED_SHORT&&It&&(xt=It.RGBA16_EXT),ht===h.SHORT&&It&&(xt=It.RGBA16_SNORM_EXT),ht===h.UNSIGNED_SHORT_4_4_4_4&&(xt=h.RGBA4),ht===h.UNSIGNED_SHORT_5_5_5_1&&(xt=h.RGB5_A1)}return(xt===h.R16F||xt===h.R32F||xt===h.RG16F||xt===h.RG32F||xt===h.RGBA16F||xt===h.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function D(J,z){let ht;return J?z===null||z===kn||z===Gi?ht=h.DEPTH24_STENCIL8:z===bn?ht=h.DEPTH32F_STENCIL8:z===Ts&&(ht=h.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===kn||z===Gi?ht=h.DEPTH_COMPONENT24:z===bn?ht=h.DEPTH_COMPONENT32F:z===Ts&&(ht=h.DEPTH_COMPONENT16),ht}function Y(J,z){return G(J)===!0||J.isFramebufferTexture&&J.minFilter!==Ye&&J.minFilter!==an?Math.log2(Math.max(z.width,z.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?z.mipmaps.length:1}function lt(J){let z=new WeakRef(J);o.get(J).__ref=z,H.add(z),X.register(J,z,z)}function nt(J){let z=o.get(J).__ref;z!==void 0&&(H.delete(z),X.unregister(z))}function O(J){R(J.target)}function Q(J){K(J.target)}function R(J){J.removeEventListener("dispose",O),nt(J),ft(J),J.isVideoTexture&&C.delete(J),J.isHTMLTexture&&L.delete(J)}function K(J){J.removeEventListener("dispose",Q),nt(J),Rt(J)}function gt(){for(let J of H){let z=J.deref();z!==void 0&&(z.isRenderTarget===!0?K(z):R(z))}H.clear(),L.clear()}function ft(J){let z=o.get(J);if(z.__webglInit===void 0)return;let ht=J.source,St=F.get(ht);if(St){let pt=St[z.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&j(J),Object.keys(St).length===0&&F.delete(ht)}o.remove(J)}function j(J){let z=o.get(J);h.deleteTexture(z.__webglTexture);let ht=J.source,St=F.get(ht);delete St[z.__cacheKey],y.memory.textures--}function Rt(J){let z=o.get(J);z.__depthDisposeCallback&&z.__depthDisposeCallback();let ht=J.depthTexture;if(ht&&ht.renderTarget===J&&R(ht),J.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(z.__webglFramebuffer[pt]))for(let wt=0;wt<z.__webglFramebuffer[pt].length;wt++)h.deleteFramebuffer(z.__webglFramebuffer[pt][wt]);else h.deleteFramebuffer(z.__webglFramebuffer[pt]);z.__webglDepthbuffer&&h.deleteRenderbuffer(z.__webglDepthbuffer[pt])}else{if(Array.isArray(z.__webglFramebuffer))for(let pt=0;pt<z.__webglFramebuffer.length;pt++)h.deleteFramebuffer(z.__webglFramebuffer[pt]);else h.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&h.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&h.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let pt=0;pt<z.__webglColorRenderbuffer.length;pt++)z.__webglColorRenderbuffer[pt]&&h.deleteRenderbuffer(z.__webglColorRenderbuffer[pt]);z.__webglDepthRenderbuffer&&h.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let St=J.textures;for(let pt=0,wt=St.length;pt<wt;pt++){let It=o.get(St[pt]);It.__webglTexture&&(h.deleteTexture(It.__webglTexture),y.memory.textures--),o.remove(St[pt])}o.remove(J)}let Mt=0;function bt(){Mt=0}function At(){return Mt}function qt(J){Mt=J}function se(){let J=Mt;return J>=f.maxTextures&&ee("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+f.maxTextures),Mt+=1,J}function _t(J){let z=[];return z.push(J.wrapS),z.push(J.wrapT),z.push(J.wrapR||0),z.push(J.magFilter),z.push(J.minFilter),z.push(J.anisotropy),z.push(J.internalFormat),z.push(J.format),z.push(J.type),z.push(J.generateMipmaps),z.push(J.mipmapsAutoUpdate),z.push(J.premultiplyAlpha),z.push(J.flipY),z.push(J.unpackAlignment),z.push(J.colorSpace),z.join()}function Dt(J,z){let ht=o.get(J);if(J.isVideoTexture&&ke(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&ht.__version!==J.version){let St=J.image;if(St===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{we(ht,J,z);return}}else J.isExternalTexture&&(ht.__webglTexture=J.sourceTexture?J.sourceTexture:null);i.bindTexture(h.TEXTURE_2D,ht.__webglTexture,h.TEXTURE0+z)}function Ht(J,z){let ht=o.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&ht.__version!==J.version){we(ht,J,z);return}else J.isExternalTexture&&(ht.__webglTexture=J.sourceTexture?J.sourceTexture:null);i.bindTexture(h.TEXTURE_2D_ARRAY,ht.__webglTexture,h.TEXTURE0+z)}function Qt(J,z){let ht=o.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&ht.__version!==J.version){we(ht,J,z);return}i.bindTexture(h.TEXTURE_3D,ht.__webglTexture,h.TEXTURE0+z)}function kt(J,z){let ht=o.get(J);if(J.version>0&&ht.__version!==J.version){Re(ht,J,z);return}i.bindTexture(h.TEXTURE_CUBE_MAP,ht.__webglTexture,h.TEXTURE0+z)}let w={[xa]:h.REPEAT,[Un]:h.CLAMP_TO_EDGE,[ya]:h.MIRRORED_REPEAT},Vt={[Ye]:h.NEAREST,[uc]:h.NEAREST_MIPMAP_NEAREST,[xr]:h.NEAREST_MIPMAP_LINEAR,[an]:h.LINEAR,[qa]:h.LINEAR_MIPMAP_NEAREST,[ri]:h.LINEAR_MIPMAP_LINEAR},Kt={[mc]:h.NEVER,[U0]:h.ALWAYS,[gc]:h.LESS,[N0]:h.LEQUAL,[Mc]:h.EQUAL,[D0]:h.GEQUAL,[_c]:h.GREATER,[xc]:h.NOTEQUAL};function ct(J,z){if(z.type===bn&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===an||z.magFilter===qa||z.magFilter===xr||z.magFilter===ri||z.minFilter===an||z.minFilter===qa||z.minFilter===xr||z.minFilter===ri)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),h.texParameteri(J,h.TEXTURE_WRAP_S,w[z.wrapS]),h.texParameteri(J,h.TEXTURE_WRAP_T,w[z.wrapT]),(J===h.TEXTURE_3D||J===h.TEXTURE_2D_ARRAY)&&h.texParameteri(J,h.TEXTURE_WRAP_R,w[z.wrapR]),h.texParameteri(J,h.TEXTURE_MAG_FILTER,Vt[z.magFilter]),h.texParameteri(J,h.TEXTURE_MIN_FILTER,Vt[z.minFilter]),z.compareFunction&&(h.texParameteri(J,h.TEXTURE_COMPARE_MODE,h.COMPARE_REF_TO_TEXTURE),h.texParameteri(J,h.TEXTURE_COMPARE_FUNC,Kt[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Ye||z.minFilter!==xr&&z.minFilter!==ri||z.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||o.get(z).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");h.texParameterf(J,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,f.getMaxAnisotropy())),o.get(z).__currentAnisotropy=z.anisotropy}}}function Ut(J,z){let ht=!1;J.__webglInit===void 0&&(J.__webglInit=!0,z.addEventListener("dispose",O),lt(z));let St=z.source,pt=F.get(St);pt===void 0&&(pt={},F.set(St,pt));let wt=_t(z);if(wt!==J.__cacheKey){pt[wt]===void 0&&(pt[wt]={texture:h.createTexture(),usedTimes:0},y.memory.textures++,ht=!0),pt[wt].usedTimes++;let It=pt[J.__cacheKey];It!==void 0&&(pt[J.__cacheKey].usedTimes--,It.usedTimes===0&&j(z)),J.__cacheKey=wt,J.__webglTexture=pt[wt].texture}return ht}function jt(J,z,ht){return Math.floor(Math.floor(J/ht)/z)}function De(J,z,ht,St){let wt=J.updateRanges;if(wt.length===0)i.texSubImage2D(h.TEXTURE_2D,0,0,0,z.width,z.height,ht,St,z.data);else{wt.sort((et,yt)=>et.start-yt.start);let It=0;for(let et=1;et<wt.length;et++){let yt=wt[It],mt=wt[et],Ft=yt.start+yt.count,Et=jt(mt.start,z.width,4),Ct=jt(yt.start,z.width,4);mt.start<=Ft+1&&Et===Ct&&jt(mt.start+mt.count-1,z.width,4)===Et?yt.count=Math.max(yt.count,mt.start+mt.count-yt.start):(++It,wt[It]=mt)}wt.length=It+1;let xt=i.getParameter(h.UNPACK_ROW_LENGTH),dt=i.getParameter(h.UNPACK_SKIP_PIXELS),Pt=i.getParameter(h.UNPACK_SKIP_ROWS);i.pixelStorei(h.UNPACK_ROW_LENGTH,z.width);for(let et=0,yt=wt.length;et<yt;et++){let mt=wt[et],Ft=Math.floor(mt.start/4),Et=Math.ceil(mt.count/4),Ct=Ft%z.width,Gt=Math.floor(Ft/z.width),ae=Et,Tt=1;i.pixelStorei(h.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(h.UNPACK_SKIP_ROWS,Gt),i.texSubImage2D(h.TEXTURE_2D,0,Ct,Gt,ae,Tt,ht,St,z.data)}J.clearUpdateRanges(),i.pixelStorei(h.UNPACK_ROW_LENGTH,xt),i.pixelStorei(h.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(h.UNPACK_SKIP_ROWS,Pt)}}function we(J,z,ht){let St=h.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(St=h.TEXTURE_2D_ARRAY),z.isData3DTexture&&(St=h.TEXTURE_3D);let pt=Ut(J,z),wt=z.source;i.bindTexture(St,J.__webglTexture,h.TEXTURE0+ht);let It=o.get(wt);if(wt.version!==It.__version||pt===!0){if(i.activeTexture(h.TEXTURE0+ht),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Tt=ue.getPrimaries(ue.workingColorSpace),Wt=z.colorSpace===oi?null:ue.getPrimaries(z.colorSpace),le=z.colorSpace===oi||Tt===Wt?h.NONE:h.BROWSER_DEFAULT_WEBGL;i.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}i.pixelStorei(h.UNPACK_ALIGNMENT,z.unpackAlignment);let dt=B(z.image,!1,f.maxTextureSize);dt=Yt(z,dt);let Pt=M.convert(z.format,z.colorSpace),et=M.convert(z.type),yt=$(z.internalFormat,Pt,et,z.normalized,z.colorSpace,z.isVideoTexture);ct(St,z);let mt,Ft=z.mipmaps,Et=z.isVideoTexture!==!0,Ct=It.__version===void 0||pt===!0,Gt=wt.dataReady,ae=Y(z,dt);if(z.isDepthTexture)yt=D(z.format===ai,z.type),Ct&&(Et?i.texStorage2D(h.TEXTURE_2D,1,yt,dt.width,dt.height):i.texImage2D(h.TEXTURE_2D,0,yt,dt.width,dt.height,0,Pt,et,null));else if(z.isDataTexture)if(Ft.length>0){Et&&Ct&&i.texStorage2D(h.TEXTURE_2D,ae,yt,Ft[0].width,Ft[0].height);for(let Tt=0,Wt=Ft.length;Tt<Wt;Tt++)mt=Ft[Tt],Et?Gt&&i.texSubImage2D(h.TEXTURE_2D,Tt,0,0,mt.width,mt.height,Pt,et,mt.data):i.texImage2D(h.TEXTURE_2D,Tt,yt,mt.width,mt.height,0,Pt,et,mt.data);z.generateMipmaps=!1}else Et?(Ct&&i.texStorage2D(h.TEXTURE_2D,ae,yt,dt.width,dt.height),Gt&&De(z,dt,Pt,et)):i.texImage2D(h.TEXTURE_2D,0,yt,dt.width,dt.height,0,Pt,et,dt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Et&&Ct&&i.texStorage3D(h.TEXTURE_2D_ARRAY,ae,yt,Ft[0].width,Ft[0].height,dt.depth);for(let Tt=0,Wt=Ft.length;Tt<Wt;Tt++)if(mt=Ft[Tt],z.format!==Ln)if(Pt!==null)if(Et){if(Gt)if(z.layerUpdates.size>0){let le=Y0(mt.width,mt.height,z.format,z.type);for(let Nt of z.layerUpdates){let pe=mt.data.subarray(Nt*le/mt.data.BYTES_PER_ELEMENT,(Nt+1)*le/mt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(h.TEXTURE_2D_ARRAY,Tt,0,0,Nt,mt.width,mt.height,1,Pt,pe)}}else i.compressedTexSubImage3D(h.TEXTURE_2D_ARRAY,Tt,0,0,0,mt.width,mt.height,dt.depth,Pt,mt.data)}else i.compressedTexImage3D(h.TEXTURE_2D_ARRAY,Tt,yt,mt.width,mt.height,dt.depth,0,mt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Gt&&i.texSubImage3D(h.TEXTURE_2D_ARRAY,Tt,0,0,0,mt.width,mt.height,dt.depth,Pt,et,mt.data):i.texImage3D(h.TEXTURE_2D_ARRAY,Tt,yt,mt.width,mt.height,dt.depth,0,Pt,et,mt.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{Et&&Ct&&i.texStorage2D(h.TEXTURE_2D,ae,yt,Ft[0].width,Ft[0].height);for(let Tt=0,Wt=Ft.length;Tt<Wt;Tt++)mt=Ft[Tt],z.format!==Ln?Pt!==null?Et?Gt&&i.compressedTexSubImage2D(h.TEXTURE_2D,Tt,0,0,mt.width,mt.height,Pt,mt.data):i.compressedTexImage2D(h.TEXTURE_2D,Tt,yt,mt.width,mt.height,0,mt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Gt&&i.texSubImage2D(h.TEXTURE_2D,Tt,0,0,mt.width,mt.height,Pt,et,mt.data):i.texImage2D(h.TEXTURE_2D,Tt,yt,mt.width,mt.height,0,Pt,et,mt.data)}else if(z.isDataArrayTexture)if(Et){if(Ct&&i.texStorage3D(h.TEXTURE_2D_ARRAY,ae,yt,dt.width,dt.height,dt.depth),Gt)if(z.layerUpdates.size>0){let Tt=Y0(dt.width,dt.height,z.format,z.type);for(let Wt of z.layerUpdates){let le=dt.data.subarray(Wt*Tt/dt.data.BYTES_PER_ELEMENT,(Wt+1)*Tt/dt.data.BYTES_PER_ELEMENT);i.texSubImage3D(h.TEXTURE_2D_ARRAY,0,0,0,Wt,dt.width,dt.height,1,Pt,et,le)}z.clearLayerUpdates()}else i.texSubImage3D(h.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,et,dt.data)}else i.texImage3D(h.TEXTURE_2D_ARRAY,0,yt,dt.width,dt.height,dt.depth,0,Pt,et,dt.data);else if(z.isData3DTexture)Et?(Ct&&i.texStorage3D(h.TEXTURE_3D,ae,yt,dt.width,dt.height,dt.depth),Gt&&i.texSubImage3D(h.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,et,dt.data)):i.texImage3D(h.TEXTURE_3D,0,yt,dt.width,dt.height,dt.depth,0,Pt,et,dt.data);else if(z.isFramebufferTexture){if(Ct)if(Et)i.texStorage2D(h.TEXTURE_2D,ae,yt,dt.width,dt.height);else{let Tt=dt.width,Wt=dt.height;for(let le=0;le<ae;le++)i.texImage2D(h.TEXTURE_2D,le,yt,Tt,Wt,0,Pt,et,null),Tt>>=1,Wt>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in h){let Tt=h.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),dt.parentNode!==Tt){Tt.appendChild(dt),L.add(z),Tt.onpaint=Wt=>{let le=Wt.changedElements;for(let Nt of L)le.includes(Nt.image)&&(Nt.needsUpdate=!0)},Tt.requestPaint();return}if(h.texElementImage2D.length===3)h.texElementImage2D(h.TEXTURE_2D,h.RGBA8,dt);else{let le=h.RGBA,Nt=h.RGBA,pe=h.UNSIGNED_BYTE;h.texElementImage2D(h.TEXTURE_2D,0,le,Nt,pe,dt)}h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Et&&Ct){let Tt=ie(Ft[0]);i.texStorage2D(h.TEXTURE_2D,ae,yt,Tt.width,Tt.height)}for(let Tt=0,Wt=Ft.length;Tt<Wt;Tt++)mt=Ft[Tt],Et?Gt&&i.texSubImage2D(h.TEXTURE_2D,Tt,0,0,Pt,et,mt):i.texImage2D(h.TEXTURE_2D,Tt,yt,Pt,et,mt);z.generateMipmaps=!1}else if(Et){if(Ct){let Tt=ie(dt);i.texStorage2D(h.TEXTURE_2D,ae,yt,Tt.width,Tt.height)}Gt&&i.texSubImage2D(h.TEXTURE_2D,0,0,0,Pt,et,dt)}else i.texImage2D(h.TEXTURE_2D,0,yt,Pt,et,dt);G(z)&&z.mipmapsAutoUpdate===!0&&Z(St),It.__version=wt.version,z.onUpdate&&z.onUpdate(z)}J.__version=z.version}function Re(J,z,ht){if(z.image.length!==6)return;let St=Ut(J,z),pt=z.source;i.bindTexture(h.TEXTURE_CUBE_MAP,J.__webglTexture,h.TEXTURE0+ht);let wt=o.get(pt);if(pt.version!==wt.__version||St===!0){i.activeTexture(h.TEXTURE0+ht);let It=ue.getPrimaries(ue.workingColorSpace),xt=z.colorSpace===oi?null:ue.getPrimaries(z.colorSpace),dt=z.colorSpace===oi||It===xt?h.NONE:h.BROWSER_DEFAULT_WEBGL;i.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(h.UNPACK_ALIGNMENT,z.unpackAlignment),i.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Pt=z.isCompressedTexture||z.image[0].isCompressedTexture,et=z.image[0]&&z.image[0].isDataTexture,yt=[];for(let Nt=0;Nt<6;Nt++)!Pt&&!et?yt[Nt]=B(z.image[Nt],!0,f.maxCubemapSize):yt[Nt]=et?z.image[Nt].image:z.image[Nt],yt[Nt]=Yt(z,yt[Nt]);let mt=yt[0],Ft=M.convert(z.format,z.colorSpace),Et=M.convert(z.type),Ct=$(z.internalFormat,Ft,Et,z.normalized,z.colorSpace),Gt=z.isVideoTexture!==!0,ae=wt.__version===void 0||St===!0,Tt=pt.dataReady,Wt=Y(z,mt);ct(h.TEXTURE_CUBE_MAP,z);let le;if(z.isDepthTexture){if(Ct=D(z.format===ai,z.type),ae)if(Gt)i.texStorage2D(h.TEXTURE_CUBE_MAP,1,Ct,mt.width,mt.height);else for(let Nt=0;Nt<6;Nt++)i.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ct,mt.width,mt.height,0,Ft,Et,null)}else if(Pt){Gt&&ae&&i.texStorage2D(h.TEXTURE_CUBE_MAP,Wt,Ct,mt.width,mt.height);for(let Nt=0;Nt<6;Nt++){le=yt[Nt].mipmaps;for(let pe=0;pe<le.length;pe++){let Le=le[pe];z.format!==Ln?Ft!==null?Gt?Tt&&i.compressedTexSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Le.width,Le.height,Ft,Le.data):i.compressedTexImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,Ct,Le.width,Le.height,0,Le.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Tt&&i.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Le.width,Le.height,Ft,Et,Le.data):i.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,Ct,Le.width,Le.height,0,Ft,Et,Le.data)}}}else{if(le=z.mipmaps,Gt&&ae){le.length>0&&Wt++;let Nt=ie(yt[0]);i.texStorage2D(h.TEXTURE_CUBE_MAP,Wt,Ct,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(et){Gt?Tt&&i.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,yt[Nt].width,yt[Nt].height,Ft,Et,yt[Nt].data):i.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ct,yt[Nt].width,yt[Nt].height,0,Ft,Et,yt[Nt].data);for(let pe=0;pe<le.length;pe++){let En=le[pe].image[Nt].image;Gt?Tt&&i.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,En.width,En.height,Ft,Et,En.data):i.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,Ct,En.width,En.height,0,Ft,Et,En.data)}}else{Gt?Tt&&i.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Ft,Et,yt[Nt]):i.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ct,Ft,Et,yt[Nt]);for(let pe=0;pe<le.length;pe++){let Le=le[pe];Gt?Tt&&i.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,Ft,Et,Le.image[Nt]):i.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,Ct,Ft,Et,Le.image[Nt])}}}G(z)&&z.mipmapsAutoUpdate===!0&&Z(h.TEXTURE_CUBE_MAP),wt.__version=pt.version,z.onUpdate&&z.onUpdate(z)}J.__version=z.version}function be(J,z,ht,St,pt,wt){let It=M.convert(ht.format,ht.colorSpace),xt=M.convert(ht.type),dt=$(ht.internalFormat,It,xt,ht.normalized,ht.colorSpace),Pt=o.get(z),et=o.get(ht);if(et.__renderTarget=z,!Pt.__hasExternalTextures){let yt=Math.max(1,z.width>>wt),mt=Math.max(1,z.height>>wt);pt===h.TEXTURE_3D||pt===h.TEXTURE_2D_ARRAY?i.texImage3D(pt,wt,dt,yt,mt,z.depth,0,It,xt,null):i.texImage2D(pt,wt,dt,yt,mt,0,It,xt,null)}i.bindFramebuffer(h.FRAMEBUFFER,J),Lt(z)?b.framebufferTexture2DMultisampleEXT(h.FRAMEBUFFER,St,pt,et.__webglTexture,0,_e(z)):(pt===h.TEXTURE_2D||pt>=h.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=h.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&h.framebufferTexture2D(h.FRAMEBUFFER,St,pt,et.__webglTexture,wt),i.bindFramebuffer(h.FRAMEBUFFER,null)}function _n(J,z,ht){if(h.bindRenderbuffer(h.RENDERBUFFER,J),z.depthBuffer){let St=z.depthTexture,pt=St&&St.isDepthTexture?St.type:null,wt=D(z.stencilBuffer,pt),It=z.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;Lt(z)?b.renderbufferStorageMultisampleEXT(h.RENDERBUFFER,_e(z),wt,z.width,z.height):ht?h.renderbufferStorageMultisample(h.RENDERBUFFER,_e(z),wt,z.width,z.height):h.renderbufferStorage(h.RENDERBUFFER,wt,z.width,z.height),h.framebufferRenderbuffer(h.FRAMEBUFFER,It,h.RENDERBUFFER,J)}else{let St=z.textures;for(let pt=0;pt<St.length;pt++){let wt=St[pt],It=M.convert(wt.format,wt.colorSpace),xt=M.convert(wt.type),dt=$(wt.internalFormat,It,xt,wt.normalized,wt.colorSpace);Lt(z)?b.renderbufferStorageMultisampleEXT(h.RENDERBUFFER,_e(z),dt,z.width,z.height):ht?h.renderbufferStorageMultisample(h.RENDERBUFFER,_e(z),dt,z.width,z.height):h.renderbufferStorage(h.RENDERBUFFER,dt,z.width,z.height)}}h.bindRenderbuffer(h.RENDERBUFFER,null)}function Fe(J,z,ht){let St=z.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(h.FRAMEBUFFER,J),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=o.get(z.depthTexture);pt.__renderTarget=z;let wt=St?z.depthTexture.image[0]:z.depthTexture.image;(!pt.__webglTexture||wt.width!==z.width||wt.height!==z.height)&&(wt.width=z.width,wt.height=z.height,z.depthTexture.needsUpdate=!0),St?kt(z.depthTexture,0):Dt(z.depthTexture,0);let It=pt.__webglTexture,xt=_e(z),dt=St?h.TEXTURE_CUBE_MAP_POSITIVE_X+ht:h.TEXTURE_2D,Pt=z.depthTexture.format===ai?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;if(z.depthTexture.format===ti)Lt(z)?b.framebufferTexture2DMultisampleEXT(h.FRAMEBUFFER,Pt,dt,It,0,xt):h.framebufferTexture2D(h.FRAMEBUFFER,Pt,dt,It,0);else if(z.depthTexture.format===ai)Lt(z)?b.framebufferTexture2DMultisampleEXT(h.FRAMEBUFFER,Pt,dt,It,0,xt):h.framebufferTexture2D(h.FRAMEBUFFER,Pt,dt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(J){let z=o.get(J),ht=J.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==J.depthTexture){let St=J.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),St){let pt=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,St.removeEventListener("dispose",pt)};St.addEventListener("dispose",pt),z.__depthDisposeCallback=pt}z.__boundDepthTexture=St}if(J.depthTexture&&!z.__autoAllocateDepthBuffer)if(ht)for(let St=0;St<6;St++)Fe(z.__webglFramebuffer[St],J,St);else J.texture.mipmaps.length>0?Fe(z.__webglFramebuffer[0],J,0):Fe(z.__webglFramebuffer,J,0);else if(ht){z.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(i.bindFramebuffer(h.FRAMEBUFFER,z.__webglFramebuffer[St]),z.__webglDepthbuffer[St]===void 0)z.__webglDepthbuffer[St]=h.createRenderbuffer(),_n(z.__webglDepthbuffer[St],J,!1);else{let pt=J.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT,wt=z.__webglDepthbuffer[St];h.bindRenderbuffer(h.RENDERBUFFER,wt),h.framebufferRenderbuffer(h.FRAMEBUFFER,pt,h.RENDERBUFFER,wt)}}else if(J.texture.mipmaps.length>0?i.bindFramebuffer(h.FRAMEBUFFER,z.__webglFramebuffer[0]):i.bindFramebuffer(h.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=h.createRenderbuffer(),_n(z.__webglDepthbuffer,J,!1);else{let pt=J.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT,wt=z.__webglDepthbuffer;h.bindRenderbuffer(h.RENDERBUFFER,wt),h.framebufferRenderbuffer(h.FRAMEBUFFER,pt,h.RENDERBUFFER,wt)}i.bindFramebuffer(h.FRAMEBUFFER,null)}function hn(J,z,ht){let St=o.get(J);z!==void 0&&be(St.__webglFramebuffer,J,J.texture,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,0),ht!==void 0&&cn(J)}function sn(J){let z=J.texture,ht=o.get(J),St=o.get(z);J.addEventListener("dispose",Q),lt(J);let pt=J.textures,wt=J.isWebGLCubeRenderTarget===!0,It=pt.length>1;if(It||(St.__webglTexture===void 0&&(St.__webglTexture=h.createTexture()),St.__version=z.version,y.memory.textures++),wt){ht.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(z.mipmaps.length>0){ht.__webglFramebuffer[xt]=[];for(let dt=0;dt<z.mipmaps.length;dt++)ht.__webglFramebuffer[xt][dt]=h.createFramebuffer()}else ht.__webglFramebuffer[xt]=h.createFramebuffer()}else{if(z.mipmaps.length>0){ht.__webglFramebuffer=[];for(let xt=0;xt<z.mipmaps.length;xt++)ht.__webglFramebuffer[xt]=h.createFramebuffer()}else ht.__webglFramebuffer=h.createFramebuffer();if(It)for(let xt=0,dt=pt.length;xt<dt;xt++){let Pt=o.get(pt[xt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=h.createTexture(),y.memory.textures++)}if(J.samples>0&&Lt(J)===!1){ht.__webglMultisampledFramebuffer=h.createFramebuffer(),ht.__webglColorRenderbuffer=[],i.bindFramebuffer(h.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let xt=0;xt<pt.length;xt++){let dt=pt[xt];ht.__webglColorRenderbuffer[xt]=h.createRenderbuffer(),h.bindRenderbuffer(h.RENDERBUFFER,ht.__webglColorRenderbuffer[xt]);let Pt=M.convert(dt.format,dt.colorSpace),et=M.convert(dt.type),yt=$(dt.internalFormat,Pt,et,dt.normalized,dt.colorSpace,J.isXRRenderTarget===!0),mt=_e(J);h.renderbufferStorageMultisample(h.RENDERBUFFER,mt,yt,J.width,J.height),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+xt,h.RENDERBUFFER,ht.__webglColorRenderbuffer[xt])}h.bindRenderbuffer(h.RENDERBUFFER,null),J.depthBuffer&&(ht.__webglDepthRenderbuffer=h.createRenderbuffer(),_n(ht.__webglDepthRenderbuffer,J,!0)),i.bindFramebuffer(h.FRAMEBUFFER,null)}}if(wt){i.bindTexture(h.TEXTURE_CUBE_MAP,St.__webglTexture),ct(h.TEXTURE_CUBE_MAP,z);for(let xt=0;xt<6;xt++)if(z.mipmaps.length>0)for(let dt=0;dt<z.mipmaps.length;dt++)be(ht.__webglFramebuffer[xt][dt],J,z,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+xt,dt);else be(ht.__webglFramebuffer[xt],J,z,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);G(z)?Z(h.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&h.texParameteri(h.TEXTURE_CUBE_MAP,h.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),i.unbindTexture()}else if(It){for(let xt=0,dt=pt.length;xt<dt;xt++){let Pt=pt[xt],et=o.get(Pt),yt=h.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(yt=J.isWebGL3DRenderTarget?h.TEXTURE_3D:h.TEXTURE_2D_ARRAY),i.bindTexture(yt,et.__webglTexture),ct(yt,Pt),be(ht.__webglFramebuffer,J,Pt,h.COLOR_ATTACHMENT0+xt,yt,0),G(Pt)&&Z(yt)}i.unbindTexture()}else{let xt=h.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(xt=J.isWebGL3DRenderTarget?h.TEXTURE_3D:h.TEXTURE_2D_ARRAY),i.bindTexture(xt,St.__webglTexture),ct(xt,z),z.mipmaps.length>0)for(let dt=0;dt<z.mipmaps.length;dt++)be(ht.__webglFramebuffer[dt],J,z,h.COLOR_ATTACHMENT0,xt,dt);else be(ht.__webglFramebuffer,J,z,h.COLOR_ATTACHMENT0,xt,0);G(z)?Z(xt):z.mipmaps.length>0&&h.texParameteri(xt,h.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),i.unbindTexture()}J.depthBuffer&&cn(J)}function rt(J){let z=J.textures;for(let ht=0,St=z.length;ht<St;ht++){let pt=z[ht];if(G(pt)&&pt.mipmapsAutoUpdate===!0){let wt=tt(J),It=o.get(pt).__webglTexture;i.bindTexture(wt,It),Z(wt),i.unbindTexture()}}}let Ze=[];function ve(J){if(J.samples>0){if(Lt(J)===!1){let z=J.textures,ht=J.width,St=J.height,pt=h.COLOR_BUFFER_BIT,wt=J.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT,It=o.get(J),xt=z.length>1;if(xt)for(let Pt=0;Pt<z.length;Pt++)i.bindFramebuffer(h.FRAMEBUFFER,It.__webglMultisampledFramebuffer),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+Pt,h.RENDERBUFFER,null),i.bindFramebuffer(h.FRAMEBUFFER,It.__webglFramebuffer),h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0+Pt,h.TEXTURE_2D,null,0);i.bindFramebuffer(h.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?i.bindFramebuffer(h.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):i.bindFramebuffer(h.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<z.length;Pt++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(pt|=h.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(pt|=h.STENCIL_BUFFER_BIT)),xt){h.framebufferRenderbuffer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let et=o.get(z[Pt]).__webglTexture;h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,et,0)}h.blitFramebuffer(0,0,ht,St,0,0,ht,St,pt,h.NEAREST),E===!0&&(Ze.length=0,Ze.push(h.COLOR_ATTACHMENT0+Pt),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&Ze.push(wt),h.invalidateFramebuffer(h.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(h.READ_FRAMEBUFFER,null),i.bindFramebuffer(h.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<z.length;Pt++){i.bindFramebuffer(h.FRAMEBUFFER,It.__webglMultisampledFramebuffer),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+Pt,h.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let et=o.get(z[Pt]).__webglTexture;i.bindFramebuffer(h.FRAMEBUFFER,It.__webglFramebuffer),h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0+Pt,h.TEXTURE_2D,et,0)}i.bindFramebuffer(h.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&E){let z=J.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;h.invalidateFramebuffer(h.DRAW_FRAMEBUFFER,[z])}}}function _e(J){return Math.min(f.maxSamples,J.samples)}function Lt(J){let z=o.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function ke(J){let z=y.render.frame;C.get(J)!==z&&(C.set(J,z),J.update())}function Yt(J,z){let ht=J.colorSpace,St=J.format,pt=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||ht!==Zs&&ht!==oi&&(ue.getTransfer(ht)===me?(St!==Ln||pt!==dn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",ht)),z}function ie(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(A.width=J.naturalWidth||J.width,A.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(A.width=J.displayWidth,A.height=J.displayHeight):(A.width=J.width,A.height=J.height),A}this.allocateTextureUnit=se,this.resetTextureUnits=bt,this.getTextureUnits=At,this.setTextureUnits=qt,this.setTexture2D=Dt,this.setTexture2DArray=Ht,this.setTexture3D=Qt,this.setTextureCube=kt,this.rebindTextures=hn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Lt,this.dispose=gt}function W1(h,t){function i(o,f=oi){let M,y=ue.getTransfer(f);if(o===dn)return h.UNSIGNED_BYTE;if(o===Xa)return h.UNSIGNED_SHORT_4_4_4_4;if(o===Ya)return h.UNSIGNED_SHORT_5_5_5_1;if(o===I0)return h.UNSIGNED_INT_5_9_9_9_REV;if(o===F0)return h.UNSIGNED_INT_10F_11F_11F_REV;if(o===C0)return h.BYTE;if(o===P0)return h.SHORT;if(o===Ts)return h.UNSIGNED_SHORT;if(o===Wa)return h.INT;if(o===kn)return h.UNSIGNED_INT;if(o===bn)return h.FLOAT;if(o===Be)return h.HALF_FLOAT;if(o===k0)return h.ALPHA;if(o===L0)return h.RGB;if(o===Ln)return h.RGBA;if(o===ti)return h.DEPTH_COMPONENT;if(o===ai)return h.DEPTH_STENCIL;if(o===Za)return h.RED;if(o===Qa)return h.RED_INTEGER;if(o===Ei)return h.RG;if(o===Ja)return h.RG_INTEGER;if(o===$a)return h.RGBA_INTEGER;if(o===yr||o===vr||o===Sr||o===br)if(y===me)if(M=t.get("WEBGL_compressed_texture_s3tc_srgb"),M!==null){if(o===yr)return M.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===vr)return M.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Sr)return M.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===br)return M.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(M=t.get("WEBGL_compressed_texture_s3tc"),M!==null){if(o===yr)return M.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===vr)return M.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Sr)return M.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===br)return M.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Ka||o===ja||o===to||o===eo)if(M=t.get("WEBGL_compressed_texture_pvrtc"),M!==null){if(o===Ka)return M.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===ja)return M.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===to)return M.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===eo)return M.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===no||o===io||o===so||o===ro||o===ao||o===Ar||o===oo)if(M=t.get("WEBGL_compressed_texture_etc"),M!==null){if(o===no||o===io)return y===me?M.COMPRESSED_SRGB8_ETC2:M.COMPRESSED_RGB8_ETC2;if(o===so)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:M.COMPRESSED_RGBA8_ETC2_EAC;if(o===ro)return M.COMPRESSED_R11_EAC;if(o===ao)return M.COMPRESSED_SIGNED_R11_EAC;if(o===Ar)return M.COMPRESSED_RG11_EAC;if(o===oo)return M.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===lo||o===co||o===ho||o===uo||o===fo||o===po||o===mo||o===go||o===Mo||o===_o||o===xo||o===yo||o===vo||o===So)if(M=t.get("WEBGL_compressed_texture_astc"),M!==null){if(o===lo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:M.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===co)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:M.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===ho)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:M.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===uo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:M.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===fo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:M.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===po)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:M.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===mo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:M.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===go)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:M.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Mo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:M.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===_o)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:M.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===xo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:M.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===yo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:M.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===vo)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:M.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===So)return y===me?M.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:M.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===bo||o===Ao||o===Eo)if(M=t.get("EXT_texture_compression_bptc"),M!==null){if(o===bo)return y===me?M.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:M.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Ao)return M.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Eo)return M.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===To||o===wo||o===Er||o===Ro)if(M=t.get("EXT_texture_compression_rgtc"),M!==null){if(o===To)return M.COMPRESSED_RED_RGTC1_EXT;if(o===wo)return M.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Er)return M.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Ro)return M.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Gi?h.UNSIGNED_INT_24_8:h[o]!==void 0?h[o]:null}return{convert:i}}var X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){let o=new ar(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){let i=t.cameras[0].viewport,o=new Ie({vertexShader:X1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Pe(new Sn(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends On{constructor(t,i){super();let o=this,f=null,M=1,y=null,b="local-floor",E=1,A=null,C=null,L=null,P=null,F=null,H=null,X=typeof XRWebGLBinding<"u",N=new nl,k={},B=i.getContextAttributes(),G=null,Z=null,tt=[],$=[],D=new $t,Y=null,lt=null,nt=new je;nt.viewport=new Te;let O=new je;O.viewport=new Te;let Q=[nt,O],R=new Ha,K=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Dt=tt[_t];return Dt===void 0&&(Dt=new ms,tt[_t]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(_t){let Dt=tt[_t];return Dt===void 0&&(Dt=new ms,tt[_t]=Dt),Dt.getGripSpace()},this.getHand=function(_t){let Dt=tt[_t];return Dt===void 0&&(Dt=new ms,tt[_t]=Dt),Dt.getHandSpace()};function ft(_t){let Dt=$.indexOf(_t.inputSource);if(Dt===-1)return;let Ht=tt[Dt];Ht!==void 0&&(Ht.update(_t.inputSource,_t.frame,A||y),Ht.dispatchEvent({type:_t.type,data:_t.inputSource}))}function j(){f.removeEventListener("select",ft),f.removeEventListener("selectstart",ft),f.removeEventListener("selectend",ft),f.removeEventListener("squeeze",ft),f.removeEventListener("squeezestart",ft),f.removeEventListener("squeezeend",ft),f.removeEventListener("end",j),f.removeEventListener("inputsourceschange",Rt);for(let _t=0;_t<tt.length;_t++){let Dt=$[_t];Dt!==null&&($[_t]=null,tt[_t].disconnect(Dt))}K=null,gt=null,N.reset();for(let _t in k)delete k[_t];if(t.setRenderTarget(G),F=null,P=null,L=null,f=null,Z=null,se.stop(),o.isPresenting=!1,t.setPixelRatio(Y),t.setSize(D.width,D.height,!1),lt!==null){let _t=lt.camera;_t.fov=lt.fov,_t.zoom=lt.zoom,_t.updateProjectionMatrix(),lt=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){M=_t,o.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){b=_t,o.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||y},this.setReferenceSpace=function(_t){A=_t},this.getBaseLayer=function(){return P!==null?P:F},this.getBinding=function(){return L===null&&X&&(L=new XRWebGLBinding(f,i)),L},this.getFrame=function(){return H},this.getSession=function(){return f},this.setSession=async function(_t){if(f=_t,f!==null){if(G=t.getRenderTarget(),f.addEventListener("select",ft),f.addEventListener("selectstart",ft),f.addEventListener("selectend",ft),f.addEventListener("squeeze",ft),f.addEventListener("squeezestart",ft),f.addEventListener("squeezeend",ft),f.addEventListener("end",j),f.addEventListener("inputsourceschange",Rt),B.xrCompatible!==!0&&await i.makeXRCompatible(),Y=t.getPixelRatio(),t.getSize(D),X&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Qt=null,kt=null;B.depth&&(kt=B.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ht=B.stencil?ai:ti,Qt=B.stencil?Gi:kn);let w={colorFormat:i.RGBA8,depthFormat:kt,scaleFactor:M};L=this.getBinding(),P=L.createProjectionLayer(w),f.updateRenderState({layers:[P]}),t.setPixelRatio(1),t.setSize(P.textureWidth,P.textureHeight,!1),Z=new Ce(P.textureWidth,P.textureHeight,{format:Ln,type:dn,depthTexture:new ii(P.textureWidth,P.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:B.stencil,colorSpace:t.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:P.ignoreDepthValues===!1,resolveStencilBuffer:P.ignoreDepthValues===!1,storeMultisampledDepthBuffer:P.ignoreDepthValues===!1,storeMultisampledStencilBuffer:P.ignoreDepthValues===!1})}else{let Ht={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:M};F=new XRWebGLLayer(f,i,Ht),f.updateRenderState({baseLayer:F}),t.setPixelRatio(1),t.setSize(F.framebufferWidth,F.framebufferHeight,!1),Z=new Ce(F.framebufferWidth,F.framebufferHeight,{format:Ln,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}Z.isXRRenderTarget=!0,this.setFoveation(E),A=null,y=await f.requestReferenceSpace(b),se.setContext(f),se.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function Rt(_t){for(let Dt=0;Dt<_t.removed.length;Dt++){let Ht=_t.removed[Dt],Qt=$.indexOf(Ht);Qt>=0&&($[Qt]=null,tt[Qt].disconnect(Ht))}for(let Dt=0;Dt<_t.added.length;Dt++){let Ht=_t.added[Dt],Qt=$.indexOf(Ht);if(Qt===-1){for(let w=0;w<tt.length;w++)if(w>=$.length){$.push(Ht),Qt=w;break}else if($[w]===null){$[w]=Ht,Qt=w;break}if(Qt===-1)break}let kt=tt[Qt];kt&&kt.connect(Ht)}}function Mt(_t,Dt){Dt===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Dt.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(f===null)return;let Dt=_t.near,Ht=_t.far;N.texture!==null&&(N.depthNear>0&&(Dt=N.depthNear),N.depthFar>0&&(Ht=N.depthFar)),R.near=O.near=nt.near=Dt,R.far=O.far=nt.far=Ht,(K!==R.near||gt!==R.far)&&(f.updateRenderState({depthNear:R.near,depthFar:R.far}),K=R.near,gt=R.far),R.layers.mask=_t.layers.mask|6,nt.layers.mask=R.layers.mask&-5,O.layers.mask=R.layers.mask&-3;let Qt=_t.parent,kt=R.cameras;Mt(R,Qt);for(let w=0;w<kt.length;w++)Mt(kt[w],Qt);R.projectionMatrix.copy(nt.projectionMatrix),R.projectionMatrixInverse.copy(nt.projectionMatrixInverse),lt===null&&_t.isPerspectiveCamera&&(lt={camera:_t,fov:_t.fov,zoom:_t.zoom}),bt(_t,R,Qt)};function bt(_t,Dt,Ht){Ht===null?_t.matrix.copy(Dt.matrixWorld):(_t.matrix.copy(Ht.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Dt.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Dt.projectionMatrix),_t.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=ds*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(P===null&&F===null))return E},this.setFoveation=function(_t){E=_t,P!==null&&(P.fixedFoveation=_t),F!==null&&F.fixedFoveation!==void 0&&(F.fixedFoveation=_t)},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(R)},this.getCameraTexture=function(_t){return k[_t]};let At=null;function qt(_t,Dt){if(C=Dt.getViewerPose(A||y),H=Dt,C!==null){let Ht=C.views;F!==null&&(t.setRenderTargetFramebuffer(Z,F.framebuffer),t.setRenderTarget(Z));let Qt=!1;Ht.length!==R.cameras.length&&(R.cameras.length=0,Qt=!0);for(let Kt=0;Kt<Ht.length;Kt++){let ct=Ht[Kt],Ut=null;if(F!==null)Ut=F.getViewport(ct);else{let De=L.getViewSubImage(P,ct);Ut=De.viewport,Kt===0&&(t.setRenderTargetTextures(Z,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(Z))}let jt=Q[Kt];jt===void 0&&(jt=new je,jt.layers.enable(Kt),jt.viewport=new Te,Q[Kt]=jt),jt.matrix.fromArray(ct.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ct.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Kt===0&&(R.matrix.copy(jt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Qt===!0&&R.cameras.push(jt)}let kt=f.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&X){L=o.getBinding();let Kt=L.getDepthInformation(Ht[0]);Kt&&Kt.isValid&&Kt.texture&&N.init(Kt,f.renderState)}if(kt&&kt.includes("camera-access")&&X){t.state.unbindTexture(),L=o.getBinding();for(let Kt=0;Kt<Ht.length;Kt++){let ct=Ht[Kt].camera;if(ct){let Ut=k[ct];Ut||(Ut=new ar,k[ct]=Ut);let jt=L.getCameraImage(ct);Ut.sourceTexture=jt}}}}for(let Ht=0;Ht<tt.length;Ht++){let Qt=$[Ht],kt=tt[Ht];Qt!==null&&kt!==void 0&&kt.update(Qt,Dt,A||y)}At&&At(_t,Dt),Dt.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:Dt}),H=null}let se=new $c;se.setAnimationLoop(qt),this.setAnimationLoop=function(_t){At=_t},this.dispose=function(){}}},Z1=new ge,oh=new oe;oh.set(-1,0,0,0,1,0,0,0,1);function Q1(h,t){function i(N,k){N.matrixAutoUpdate===!0&&N.updateMatrix(),k.value.copy(N.matrix)}function o(N,k){k.color.getRGB(N.fogColor.value,q0(h)),k.isFog?(N.fogNear.value=k.near,N.fogFar.value=k.far):k.isFogExp2&&(N.fogDensity.value=k.density)}function f(N,k,B,G,Z){k.isNodeMaterial?k.uniformsNeedUpdate=!1:k.isMeshBasicMaterial?M(N,k):k.isMeshLambertMaterial?(M(N,k),k.envMap&&(N.envMapIntensity.value=k.envMapIntensity)):k.isMeshToonMaterial?(M(N,k),L(N,k)):k.isMeshPhongMaterial?(M(N,k),C(N,k),k.envMap&&(N.envMapIntensity.value=k.envMapIntensity)):k.isMeshStandardMaterial?(M(N,k),P(N,k),k.isMeshPhysicalMaterial&&F(N,k,Z)):k.isMeshMatcapMaterial?(M(N,k),H(N,k)):k.isMeshDepthMaterial?M(N,k):k.isMeshDistanceMaterial?(M(N,k),X(N,k)):k.isMeshNormalMaterial?M(N,k):k.isLineBasicMaterial?(y(N,k),k.isLineDashedMaterial&&b(N,k)):k.isPointsMaterial?E(N,k,B,G):k.isSpriteMaterial?A(N,k):k.isShadowMaterial?(N.color.value.copy(k.color),N.opacity.value=k.opacity):k.isShaderMaterial&&(k.uniformsNeedUpdate=!1)}function M(N,k){N.opacity.value=k.opacity,k.color&&N.diffuse.value.copy(k.color),k.emissive&&N.emissive.value.copy(k.emissive).multiplyScalar(k.emissiveIntensity),k.map&&(N.map.value=k.map,i(k.map,N.mapTransform)),k.alphaMap&&(N.alphaMap.value=k.alphaMap,i(k.alphaMap,N.alphaMapTransform)),k.bumpMap&&(N.bumpMap.value=k.bumpMap,i(k.bumpMap,N.bumpMapTransform),N.bumpScale.value=k.bumpScale,k.side===on&&(N.bumpScale.value*=-1)),k.normalMap&&(N.normalMap.value=k.normalMap,i(k.normalMap,N.normalMapTransform),N.normalScale.value.copy(k.normalScale),k.side===on&&N.normalScale.value.negate()),k.displacementMap&&(N.displacementMap.value=k.displacementMap,i(k.displacementMap,N.displacementMapTransform),N.displacementScale.value=k.displacementScale,N.displacementBias.value=k.displacementBias),k.emissiveMap&&(N.emissiveMap.value=k.emissiveMap,i(k.emissiveMap,N.emissiveMapTransform)),k.specularMap&&(N.specularMap.value=k.specularMap,i(k.specularMap,N.specularMapTransform)),k.alphaTest>0&&(N.alphaTest.value=k.alphaTest);let B=t.get(k),G=B.envMap,Z=B.envMapRotation;G&&(N.envMap.value=G,N.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Z)).transpose(),G.isCubeTexture&&G.isRenderTargetTexture===!1&&N.envMapRotation.value.premultiply(oh),N.reflectivity.value=k.reflectivity,N.ior.value=k.ior,N.refractionRatio.value=k.refractionRatio),k.lightMap&&(N.lightMap.value=k.lightMap,N.lightMapIntensity.value=k.lightMapIntensity,i(k.lightMap,N.lightMapTransform)),k.aoMap&&(N.aoMap.value=k.aoMap,N.aoMapIntensity.value=k.aoMapIntensity,i(k.aoMap,N.aoMapTransform))}function y(N,k){N.diffuse.value.copy(k.color),N.opacity.value=k.opacity,k.map&&(N.map.value=k.map,i(k.map,N.mapTransform))}function b(N,k){N.dashSize.value=k.dashSize,N.totalSize.value=k.dashSize+k.gapSize,N.scale.value=k.scale}function E(N,k,B,G){N.diffuse.value.copy(k.color),N.opacity.value=k.opacity,N.size.value=k.size*B,N.scale.value=G*.5,k.map&&(N.map.value=k.map,i(k.map,N.uvTransform)),k.alphaMap&&(N.alphaMap.value=k.alphaMap,i(k.alphaMap,N.alphaMapTransform)),k.alphaTest>0&&(N.alphaTest.value=k.alphaTest)}function A(N,k){N.diffuse.value.copy(k.color),N.opacity.value=k.opacity,N.rotation.value=k.rotation,k.map&&(N.map.value=k.map,i(k.map,N.mapTransform)),k.alphaMap&&(N.alphaMap.value=k.alphaMap,i(k.alphaMap,N.alphaMapTransform)),k.alphaTest>0&&(N.alphaTest.value=k.alphaTest)}function C(N,k){N.specular.value.copy(k.specular),N.shininess.value=Math.max(k.shininess,1e-4)}function L(N,k){k.gradientMap&&(N.gradientMap.value=k.gradientMap)}function P(N,k){N.metalness.value=k.metalness,k.metalnessMap&&(N.metalnessMap.value=k.metalnessMap,i(k.metalnessMap,N.metalnessMapTransform)),N.roughness.value=k.roughness,k.roughnessMap&&(N.roughnessMap.value=k.roughnessMap,i(k.roughnessMap,N.roughnessMapTransform)),k.envMap&&(N.envMapIntensity.value=k.envMapIntensity)}function F(N,k,B){N.ior.value=k.ior,k.diffuseRoughness>0&&(N.diffuseRoughness.value=k.diffuseRoughness,k.diffuseRoughnessMap&&(N.diffuseRoughnessMap.value=k.diffuseRoughnessMap,i(k.diffuseRoughnessMap,N.diffuseRoughnessMapTransform))),k.sheen>0&&(N.sheenColor.value.copy(k.sheenColor).multiplyScalar(k.sheen),N.sheenRoughness.value=k.sheenRoughness,k.sheenColorMap&&(N.sheenColorMap.value=k.sheenColorMap,i(k.sheenColorMap,N.sheenColorMapTransform)),k.sheenRoughnessMap&&(N.sheenRoughnessMap.value=k.sheenRoughnessMap,i(k.sheenRoughnessMap,N.sheenRoughnessMapTransform))),k.clearcoat>0&&(N.clearcoat.value=k.clearcoat,N.clearcoatRoughness.value=k.clearcoatRoughness,k.clearcoatMap&&(N.clearcoatMap.value=k.clearcoatMap,i(k.clearcoatMap,N.clearcoatMapTransform)),k.clearcoatRoughnessMap&&(N.clearcoatRoughnessMap.value=k.clearcoatRoughnessMap,i(k.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform)),k.clearcoatNormalMap&&(N.clearcoatNormalMap.value=k.clearcoatNormalMap,i(k.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(k.clearcoatNormalScale),k.side===on&&N.clearcoatNormalScale.value.negate())),k.dispersion>0&&(N.dispersion.value=k.dispersion),k.retroreflectivity>0&&(N.retroreflectivity.value=k.retroreflectivity),k.iridescence>0&&(N.iridescence.value=k.iridescence,N.iridescenceIOR.value=k.iridescenceIOR,N.iridescenceThicknessMinimum.value=k.iridescenceThicknessMinimum,N.iridescenceThicknessMaximum.value=k.iridescenceThicknessMaximum,k.iridescenceMap&&(N.iridescenceMap.value=k.iridescenceMap,i(k.iridescenceMap,N.iridescenceMapTransform)),k.iridescenceThicknessMap&&(N.iridescenceThicknessMap.value=k.iridescenceThicknessMap,i(k.iridescenceThicknessMap,N.iridescenceThicknessMapTransform))),k.transmission>0&&(N.transmission.value=k.transmission,N.transmissionSamplerMap.value=B.texture,N.transmissionSamplerSize.value.set(B.width,B.height),k.transmissionMap&&(N.transmissionMap.value=k.transmissionMap,i(k.transmissionMap,N.transmissionMapTransform)),N.thickness.value=k.thickness,k.thicknessMap&&(N.thicknessMap.value=k.thicknessMap,i(k.thicknessMap,N.thicknessMapTransform)),N.attenuationDistance.value=k.attenuationDistance,N.attenuationColor.value.copy(k.attenuationColor)),k.anisotropy>0&&(N.anisotropyVector.value.set(k.anisotropy*Math.cos(k.anisotropyRotation),k.anisotropy*Math.sin(k.anisotropyRotation)),k.anisotropyMap&&(N.anisotropyMap.value=k.anisotropyMap,i(k.anisotropyMap,N.anisotropyMapTransform))),N.specularIntensity.value=k.specularIntensity,N.specularColor.value.copy(k.specularColor),k.specularColorMap&&(N.specularColorMap.value=k.specularColorMap,i(k.specularColorMap,N.specularColorMapTransform)),k.specularIntensityMap&&(N.specularIntensityMap.value=k.specularIntensityMap,i(k.specularIntensityMap,N.specularIntensityMapTransform))}function H(N,k){k.matcap&&(N.matcap.value=k.matcap)}function X(N,k){let B=t.get(k).light;N.referencePosition.value.setFromMatrixPosition(B.matrixWorld),N.nearDistance.value=B.shadow.camera.near,N.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:f}}function J1(h,t,i,o){let f={},M={};function y(B,G){let Z=G.program;o.uniformBlockBinding(B,Z,f[B.id])}function b(B,G){let Z=f[B.id];Z===void 0&&(H(B),Z=E(B),f[B.id]=Z,B.addEventListener("dispose",N));let tt=G.program;o.updateUBOMapping(B,tt);let $=t.render.frame;M[B.id]!==$&&(A(B),M[B.id]=$)}function E(B){let G=h.createBuffer(),Z=B.__size,tt=B.usage;return h.bindBuffer(h.UNIFORM_BUFFER,G),h.bufferData(h.UNIFORM_BUFFER,Z,tt),h.bindBuffer(h.UNIFORM_BUFFER,null),G}function A(B){let G=f[B.id],Z=B.uniforms,tt=B.__cache;h.bindBuffer(h.UNIFORM_BUFFER,G);for(let $=0,D=Z.length;$<D;$++){let Y=Z[$];if(Array.isArray(Y))for(let lt=0,nt=Y.length;lt<nt;lt++)C(Y[lt],$,lt,tt);else C(Y,$,0,tt)}h.bindBuffer(h.UNIFORM_BUFFER,null)}function C(B,G,Z,tt){if(P(B,G,Z,tt)===!0){let $=B.__offset,D=B.value;if(Array.isArray(D)){let Y=0;for(let lt=0;lt<D.length;lt++){let nt=D[lt],O=X(nt,!0);L(nt,B.__data,Y),Y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else L(D,B.__data,0);h.bufferSubData(h.UNIFORM_BUFFER,$,B.__data)}}function L(B,G,Z){typeof B=="number"||typeof B=="boolean"?G[Z]=B:B.isMatrix3?(G[Z]=B.elements[0],G[Z+1]=B.elements[1],G[Z+2]=B.elements[2],G[Z+3]=0,G[Z+4]=B.elements[3],G[Z+5]=B.elements[4],G[Z+6]=B.elements[5],G[Z+7]=0,G[Z+8]=B.elements[6],G[Z+9]=B.elements[7],G[Z+10]=B.elements[8],G[Z+11]=0):ArrayBuffer.isView(B)?G.set(B.subarray(0,G.length-Z),Z):B.toArray(G,Z)}function P(B,G,Z,tt){let $=B.value,D=G+"_"+Z;if(Array.isArray($)){tt[D]===void 0&&(tt[D]=[]);let Y=tt[D],lt=!1;for(let nt=0;nt<$.length;nt++)F($[nt],Y,nt)===!0&&(lt=!0);return lt}return F($,tt,D)}function F(B,G,Z){if(G[Z]===void 0)return typeof B=="number"||typeof B=="boolean"?G[Z]=B:ArrayBuffer.isView(B)?G[Z]=B.slice():G[Z]=B.clone(),!0;{let tt=G[Z];if(typeof B=="number"||typeof B=="boolean"){if(tt!==B)return G[Z]=B,!0}else{if(ArrayBuffer.isView(B))return!0;if(tt.equals(B)===!1)return tt.copy(B),!0}}return!1}function H(B){let G=B.uniforms,Z=0,tt=16;for(let D=0,Y=G.length;D<Y;D++){let lt=Array.isArray(G[D])?G[D]:[G[D]];for(let nt=0,O=lt.length;nt<O;nt++){let Q=lt[nt],R=Array.isArray(Q.value)?Q.value:[Q.value],K=Array.isArray(G[D])||Array.isArray(Q.value),gt=Z;for(let j=0,Rt=R.length;j<Rt;j++){let Mt=R[j],bt=X(Mt,K),At=Z%tt,qt=At%bt.boundary,se=At+qt;Z+=qt,se!==0&&tt-se<bt.storage&&(Z+=tt-se),j===0&&(gt=Z),Z+=bt.storage}let ft=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new ft((Z-gt)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=gt}}let $=Z%tt;return $>0&&(Z+=tt-$),B.__size=Z,B.__cache={},this}function X(B,G){let Z={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(Z.boundary=4,Z.storage=4):B.isVector2?(Z.boundary=8,Z.storage=8):B.isVector3||B.isColor?(Z.boundary=16,Z.storage=12):B.isVector4?(Z.boundary=16,Z.storage=16):B.isMatrix3?(Z.boundary=16,Z.storage=48):B.isMatrix4?(Z.boundary=16,Z.storage=64):B.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(B)?(Z.boundary=16,Z.storage=B.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",B),G===!0&&(Z.boundary=16,Z.storage=Math.ceil(Z.storage/16)*16),Z}function N(B){let G=B.target;G.removeEventListener("dispose",N),h.deleteBuffer(f[G.id]),delete f[G.id],delete M[G.id]}function k(){for(let B in f)h.deleteBuffer(f[B]);f={},M={}}return{bind:y,update:b,dispose:k}}var $1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function K1(){return Vn===null&&(Vn=new xi($1,16,16,Ei,Be),Vn.name="DFG_LUT",Vn.minFilter=an,Vn.magFilter=an,Vn.wrapS=Un,Vn.wrapT=Un,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var Fo=class{constructor(t={}){let{canvas:i=vc(),context:o=null,depth:f=!0,stencil:M=!1,alpha:y=!1,antialias:b=!1,premultipliedAlpha:E=!0,preserveDrawingBuffer:A=!1,powerPreference:C="default",failIfMajorPerformanceCaveat:L=!1,reversedDepthBuffer:P=!1,outputBufferType:F=dn}=t;this.isWebGLRenderer=!0;let H;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");H=o.getContextAttributes().alpha}else H=y;let X=F,N=new Set([$a,Ja,Qa]),k=new Set([dn,kn,Ts,Gi,Xa,Ya]),B=new Uint32Array(4),G=new Int32Array(4),Z={textures:[],min:[],max:[],resolution:[]},tt=null,$=null,D=[],Y=[],lt=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let nt=this,O=!1,Q=null,R=null,K=null,gt=null;this._outputColorSpace=Je;let ft=0,j=0,Rt=null,Mt=-1,bt=null,At=new Te,qt=new Te,se=null,_t=new zt(0),Dt=0,Ht=i.width,Qt=i.height,kt=1,w=null,Vt=null,Kt=new Te(0,0,Ht,Qt),ct=new Te(0,0,Ht,Qt),Ut=!1,jt=new yi,De=new Ea,we=!1,Re=!1,be=new ge,_n=new at,Fe=new Te,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function sn(){return Rt===null?kt:1}let rt=o;function Ze(m,r){return i.getContext(m,r)}let ve,_e,Lt,ke,Yt,ie,J,z,ht,St,pt,wt,It,xt,dt,Pt,et,yt,mt,Ft,Et,Ct,Gt;try{let m={alpha:!0,depth:f,stencil:M,antialias:b,premultipliedAlpha:E,preserveDrawingBuffer:A,powerPreference:C,failIfMajorPerformanceCaveat:L};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${"187"}`),i.addEventListener("webglcontextlost",Wt,!1),i.addEventListener("webglcontextrestored",le,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),rt===null){let r="webgl2";if(rt=Ze(r,m),rt===null)throw Ze(r)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(m){throw i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",le,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),re("WebGLRenderer: "+m.message),m}function ae(){ve=new cp(rt),ve.init(),Et=new W1(rt,ve),_e=new Kd(rt,ve,t,Et),Lt=new G1(rt,ve),_e.reversedDepthBuffer&&P&&Lt.buffers.depth.setReversed(!0),R=rt.createFramebuffer(),K=rt.createFramebuffer(),gt=rt.createFramebuffer(),ke=new fp(rt),Yt=new C1,ie=new q1(rt,ve,Lt,Yt,_e,Et,ke),J=new lp(nt),z=new du(rt),Ct=new Jd(rt,z),ht=new hp(rt,z,ke,Ct),St=new pp(rt,ht,z,Ct,ke),yt=new dp(rt,_e,ie),dt=new jd(Yt),pt=new R1(nt,J,ve,_e,Ct,dt),wt=new Q1(nt,Yt),It=new I1,xt=new U1(ve),et=new Qd(nt,J,Lt,St,H,E),Pt=new V1(nt,St,_e),Gt=new J1(rt,ke,_e,Lt),mt=new $d(rt,ve,ke),Ft=new up(rt,ve,ke),ke.programs=pt.programs,nt.capabilities=_e,nt.extensions=ve,nt.properties=Yt,nt.renderLists=It,nt.shadowMap=Pt,nt.state=Lt,nt.info=ke}X!==dn&&(lt=new gp(X,i.width,i.height,b,f,M));let Tt=new il(nt,rt);this.xr=Tt,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let m=ve.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=ve.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(m){m!==void 0&&(kt=m,this.setSize(Ht,Qt,!1))},this.getSize=function(m){return m.set(Ht,Qt)},this.setSize=function(m,r,_=!0){if(Tt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=m,Qt=r,i.width=Math.floor(m*kt),i.height=Math.floor(r*kt),_===!0&&(i.style.width=m+"px",i.style.height=r+"px"),lt!==null&&lt.setSize(i.width,i.height),this.setViewport(0,0,m,r)},this.getDrawingBufferSize=function(m){return m.set(Ht*kt,Qt*kt).floor()},this.setDrawingBufferSize=function(m,r,_){Ht=m,Qt=r,kt=_,i.width=Math.floor(m*_),i.height=Math.floor(r*_),this.setViewport(0,0,m,r)},this.setEffects=function(m){if(X===dn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let r=0;r<m.length;r++)if(m[r].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}lt.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(At)},this.getViewport=function(m){return m.copy(Kt)},this.setViewport=function(m,r,_,d){m.isVector4?Kt.set(m.x,m.y,m.z,m.w):Kt.set(m,r,_,d),Lt.viewport(At.copy(Kt).multiplyScalar(sn()).round())},this.getScissor=function(m){return m.copy(ct)},this.setScissor=function(m,r,_,d){m.isVector4?ct.set(m.x,m.y,m.z,m.w):ct.set(m,r,_,d),Lt.scissor(qt.copy(ct).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(m){Lt.setScissorTest(Ut=m)},this.setOpaqueSort=function(m){w=m},this.setTransparentSort=function(m){Vt=m},this.getClearColor=function(m){return m.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(m=!0,r=!0,_=!0){let d=0;if(m){let n=!1;if(Rt!==null){let s=Rt.texture.format;n=N.has(s)}if(n){let s=Rt.texture.type,e=k.has(s),a=et.getClearColor(),c=et.getClearAlpha(),l=a.r,u=a.g,g=a.b;e?(B[0]=l,B[1]=u,B[2]=g,B[3]=c,rt.clearBufferuiv(rt.COLOR,0,B)):(G[0]=l,G[1]=u,G[2]=g,G[3]=c,rt.clearBufferiv(rt.COLOR,0,G))}else d|=rt.COLOR_BUFFER_BIT}r&&(d|=rt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_&&(d|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),d!==0&&rt.clear(d)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),Q=m},this.dispose=function(){i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",le,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),et.dispose(),It.dispose(),xt.dispose(),ie.dispose(),Yt.dispose(),J.dispose(),St.dispose(),ht.dispose(),Ct.dispose(),Gt.dispose(),pt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Ri),Tt.removeEventListener("sessionend",Ve),Tn.stop()};function Wt(m){m.preventDefault(),B0("WebGLRenderer: Context Lost."),O=!0}function le(){B0("WebGLRenderer: Context Restored."),O=!1;let m=ke.autoReset,r=Pt.enabled,_=Pt.autoUpdate,d=Pt.needsUpdate,n=Pt.type;ae(),ke.autoReset=m,Pt.enabled=r,Pt.autoUpdate=_,Pt.needsUpdate=d,Pt.type=n}function Nt(m){re("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function pe(m){let r=m.target;r.removeEventListener("dispose",pe),Le(r)}function Le(m){En(m),Yt.remove(m)}function En(m){let r=Yt.get(m).programs;r!==void 0&&(r.forEach(function(_){pt.releaseProgram(_)}),m.isShaderMaterial&&pt.releaseShaderCache(m))}this.renderBufferDirect=function(m,r,_,d,n,s){r===null&&(r=cn);let e=n.isMesh&&n.matrixWorld.determinantAffine()<0,a=Wi(m,r,_,d,n);Lt.setMaterial(d,e);let c=_.index,l=1;if(d.wireframe===!0){if(c=ht.getWireframeAttribute(_),c===void 0)return;l=2}let u=_.drawRange,g=_.attributes.position,p=u.start*l,v=(u.start+u.count)*l;s!==null&&(p=Math.max(p,s.start*l),v=Math.min(v,(s.start+s.count)*l)),c!==null?(p=Math.max(p,0),v=Math.min(v,c.count)):g!=null&&(p=Math.max(p,0),v=Math.min(v,g.count));let S=v-p;if(S<0||S===1/0)return;Ct.setup(n,d,a,_,c);let T,U=mt;if(c!==null&&(T=z.get(c),U=Ft,U.setIndex(T)),n.isMesh)d.wireframe===!0?(Lt.setLineWidth(d.wireframeLinewidth*sn()),U.setMode(rt.LINES)):U.setMode(rt.TRIANGLES);else if(n.isLine){let W=d.linewidth;W===void 0&&(W=1),Lt.setLineWidth(W*sn()),n.isLineSegments?U.setMode(rt.LINES):n.isLineLoop?U.setMode(rt.LINE_LOOP):U.setMode(rt.LINE_STRIP)}else n.isPoints?U.setMode(rt.POINTS):n.isSprite&&U.setMode(rt.TRIANGLES);if(n.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))U.renderMultiDraw(n._multiDrawStarts,n._multiDrawCounts,n._multiDrawCount);else{let W=n._multiDrawStarts,q=n._multiDrawCounts,it=n._multiDrawCount,st=c?z.get(c).bytesPerElement:1,ot=Yt.get(d).currentProgram.getUniforms();for(let ut=0;ut<it;ut++)ot.setValue(rt,"_gl_DrawID",ut),U.render(W[ut]/st,q[ut])}else if(n.isInstancedMesh)U.renderInstances(p,S,n.count);else if(_.isInstancedBufferGeometry){let W=_._maxInstanceCount!==void 0?_._maxInstanceCount:1/0,q=Math.min(_.instanceCount,W);U.renderInstances(p,S,q)}else U.render(p,S)};function ks(m,r,_,d){Q!==null&&m.isNodeMaterial&&Q.setObject(d,m),we===!0&&dt.setState(m,_,!1),m.transparent===!0&&m.side===fn&&m.forceSinglePass===!1?(m.side=on,m.needsUpdate=!0,ui(m,r,d),m.side=Ai,m.needsUpdate=!0,ui(m,r,d),m.side=fn):ui(m,r,d)}this.compile=function(m,r,_=null){_===null&&(_=m),Q!==null&&Q.renderStart(m,r,_),$=xt.get(_),$.init(r),Y.push($),_.traverseVisible(function(n){n.isLight&&n.layers.test(r.layers)&&($.pushLight(n),n.castShadow&&$.pushShadow(n))}),m!==_&&m.traverseVisible(function(n){n.isLight&&n.layers.test(r.layers)&&($.pushLight(n),n.castShadow&&$.pushShadow(n))}),$.setupLights(),Q!==null&&Q.updateLights($.state.lightsArray),Re=this.localClippingEnabled,we=dt.init(this.clippingPlanes,Re),we===!0&&dt.setGlobalState(this.clippingPlanes,r),Q!==null&&Pt.render($.state.shadowsArray,_,r);let d=new Set;return m.traverse(function(n){if(!(n.isMesh||n.isPoints||n.isLine||n.isSprite))return;let s=n.material;if(s)if(Array.isArray(s))for(let e=0;e<s.length;e++){let a=s[e];ks(a,_,r,n),d.add(a)}else ks(s,_,r,n),d.add(s)}),$=Y.pop(),Q!==null&&Q.renderEnd(),d},this.compileAsync=function(m,r,_=null){let d=this.compile(m,r,_);return new Promise(n=>{function s(){if(d.forEach(function(e){let c=Yt.get(e).currentProgram;(c===void 0||c.isReady())&&d.delete(e)}),d.size===0){n(m);return}setTimeout(s,10)}ve.get("KHR_parallel_shader_compile")!==null?s():setTimeout(s,10)})};let Qe=null;function Vo(m){Qe&&Qe(m)}function Ri(){Tn.stop()}function Ve(){Tn.start()}let Tn=new $c;Tn.setAnimationLoop(Vo),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(m){Qe=m,Tt.setAnimationLoop(m),m===null?Tn.stop():Tn.start()},Tt.addEventListener("sessionstart",Ri),Tt.addEventListener("sessionend",Ve),this.render=function(m,r){if(r!==void 0&&r.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Q!==null&&Q.renderStart(m,r);let _=Tt.enabled===!0&&Tt.isPresenting===!0,d=lt!==null&&(Rt===null||_)&&lt.begin(nt,Rt);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),r.parent===null&&r.matrixWorldAutoUpdate===!0&&r.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(lt===null||lt.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(r),r=Tt.getCamera()),m.isScene===!0&&m.onBeforeRender(nt,m,r,Rt),$=xt.get(m,Y.length),$.init(r),$.state.textureUnits=ie.getTextureUnits(),Y.push($),be.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.isArrayCamera?De.setFromArrayCamera(r):jt.setFromProjectionMatrix(be,yn,r.reversedDepth),Re=this.localClippingEnabled,we=dt.init(this.clippingPlanes,Re),tt=It.get(m,D.length),tt.init(),D.push(tt),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let e=nt.xr.getDepthSensingMesh();e!==null&&wn(e,r,-1/0,nt.sortObjects)}wn(m,r,0,nt.sortObjects),tt.finish(),Q!==null&&Q.updateLights($.state.lightsArray),nt.sortObjects===!0&&tt.sort(w,Vt),hn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,hn&&et.addToRenderList(tt,m),this.info.autoReset===!0&&this.info.reset(),we===!0&&dt.beginShadows();let n=$.state.shadowsArray;if(Pt.render(n,m,r),we===!0&&dt.endShadows(),(d&&lt.hasRenderPass())===!1){let e=tt.opaque,a=tt.transmissive;if($.setupLights(),r.isArrayCamera){let c=r.cameras;if(a.length>0)for(let l=0,u=c.length;l<u;l++){let g=c[l];Nn(e,a,m,g)}hn&&et.render(m);for(let l=0,u=c.length;l<u;l++){let g=c[l];Ci(tt,m,g,g.viewport)}}else a.length>0&&Nn(e,a,m,r),hn&&et.render(m),Ci(tt,m,r)}Rt!==null&&j===0&&(ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt)),d&&lt.end(nt),m.isScene===!0&&m.onAfterRender(nt,m,r),Ct.resetDefaultState(),Mt=-1,bt=null,Y.pop(),Y.length>0?($=Y[Y.length-1],ie.setTextureUnits($.state.textureUnits),we===!0&&dt.setGlobalState(nt.clippingPlanes,$.state.camera)):$=null,D.pop(),D.length>0?tt=D[D.length-1]:tt=null,Q!==null&&Q.renderEnd()};function wn(m,r,_,d){if(m.visible===!1)return;if(m.layers.test(r.layers)){if(m.isGroup)_=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(r);else if(m.isLight)$.pushLight(m),m.castShadow&&$.pushShadow(m);else if(m.isSprite){let e=r.isArrayCamera?De:jt;if(!m.frustumCulled||m.intersectsFrustum(e)){d&&Fe.setFromMatrixPosition(m.matrixWorld).applyMatrix4(be);let a=St.update(m),c=m.material;c.visible&&tt.push(m,a,c,_,Fe.z,null,r)}}else if(m.isMesh||m.isLine||m.isPoints){let e=r.isArrayCamera?De:jt;if(!m.frustumCulled||m.intersectsFrustum(e)){let a=St.update(m),c=m.material;if(d&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Fe.copy(m.boundingSphere.center)):(a.boundingSphere===null&&a.computeBoundingSphere(),Fe.copy(a.boundingSphere.center)),Fe.applyMatrix4(m.matrixWorld).applyMatrix4(be)),Array.isArray(c)){let l=a.groups;for(let u=0,g=l.length;u<g;u++){let p=l[u],v=c[p.materialIndex];v&&v.visible&&tt.push(m,a,v,_,Fe.z,p,r)}}else c.visible&&tt.push(m,a,c,_,Fe.z,null,r)}}}let s=m.children;for(let e=0,a=s.length;e<a;e++)wn(s[e],r,_,d)}function Ci(m,r,_,d){let{opaque:n,transmissive:s,transparent:e}=m;$.setupLightsView(_),we===!0&&dt.setGlobalState(nt.clippingPlanes,_),d&&Lt.viewport(At.copy(d)),n.length>0&&Wn(n,r,_),s.length>0&&Wn(s,r,_),e.length>0&&Wn(e,r,_),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Nn(m,r,_,d){if((_.isScene===!0?_.overrideMaterial:null)!==null)return;if($.state.transmissionRenderTarget[d.id]===void 0){let p=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");$.state.transmissionRenderTarget[d.id]=new Ce(1,1,{generateMipmaps:!0,type:p?Be:dn,minFilter:ri,samples:Math.max(4,_e.samples),stencilBuffer:M,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let s=$.state.transmissionRenderTarget[d.id],e=d.viewport||At;s.setSize(e.z*nt.transmissionResolutionScale,e.w*nt.transmissionResolutionScale);let a=nt.getRenderTarget(),c=nt.getActiveCubeFace(),l=nt.getActiveMipmapLevel();nt.setRenderTarget(s),nt.getClearColor(_t),Dt=nt.getClearAlpha(),Dt<1&&nt.setClearColor(16777215,.5),nt.clear(),hn&&et.render(_);let u=nt.toneMapping;nt.toneMapping=Hn;let g=d.viewport;if(d.viewport!==void 0&&(d.viewport=void 0),$.setupLightsView(d),we===!0&&dt.setGlobalState(nt.clippingPlanes,d),Wn(m,_,d),ie.updateMultisampleRenderTarget(s),ie.updateRenderTargetMipmap(s),ve.has("WEBGL_multisampled_render_to_texture")===!1){let p=!1;for(let v=0,S=r.length;v<S;v++){let T=r[v],{object:U,geometry:W,material:q,group:it}=T;if(q.side===fn&&U.layers.test(d.layers)){let st=q.side;q.side=on,q.needsUpdate=!0,ci(U,_,d,W,q,it),q.side=st,q.needsUpdate=!0,p=!0}}p===!0&&(ie.updateMultisampleRenderTarget(s),ie.updateRenderTargetMipmap(s))}nt.setRenderTarget(a,c,l),nt.setClearColor(_t,Dt),g!==void 0&&(d.viewport=g),nt.toneMapping=u}function Wn(m,r,_){let d=r.isScene===!0?r.overrideMaterial:null;for(let n=0,s=m.length;n<s;n++){let e=m[n],{object:a,geometry:c,group:l}=e,u=e.material;u.allowOverride===!0&&d!==null&&(u=d),a.layers.test(_.layers)&&ci(a,r,_,c,u,l)}}function ci(m,r,_,d,n,s){Q!==null&&n.isNodeMaterial&&Q.setObject(m,n),m.onBeforeRender(nt,r,_,d,n,s),m.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),n.onBeforeRender(nt,r,_,d,m,s),n.transparent===!0&&n.side===fn&&n.forceSinglePass===!1?(n.side=on,n.needsUpdate=!0,nt.renderBufferDirect(_,r,d,n,m,s),n.side=Ai,n.needsUpdate=!0,nt.renderBufferDirect(_,r,d,n,m,s),n.side=fn):nt.renderBufferDirect(_,r,d,n,m,s),m.onAfterRender(nt,r,_,d,n,s)}function hi(m){let r=0;for(let _ of m)_.texture!==null&&r++;return r}function ui(m,r,_){r.isScene!==!0&&(r=cn);let d=Yt.get(m),n=$.state.lights,s=$.state.shadowsArray,e=n.state.version,a=pt.getParameters(m,n.state,s,r,_,$.state.lightProbeGridArray),c=pt.getProgramCacheKey(a),l=d.programs;d.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?r.environment:null,d.fog=r.fog;let u=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;d.envMap=J.get(m.envMap||d.environment,u),d.envMapRotation=d.environment!==null&&m.envMap===null?r.environmentRotation:m.envMapRotation,l===void 0&&(m.addEventListener("dispose",pe),l=new Map,d.programs=l,d.programVariants=new Map);let g=l.get(c);if(g!==void 0){if(d.currentProgram===g&&d.lightsStateVersion===e)return Nr(m,a),g}else a.uniforms=pt.getUniforms(m),Q!==null&&m.isNodeMaterial&&Q.build(m,_,a),m.onBeforeCompile(a,nt),g=pt.acquireProgram(a,c),l.set(c,g),d.uniforms=a.uniforms;let p=d.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(p.clippingPlanes=dt.uniform),Nr(m,a),d.needsLights=Dr(m),d.lightsStateVersion=e,d.needsLights&&(p.ambientLightColor.value=n.state.ambient,p.lightProbe.value=n.state.probe,p.sunLights.value=n.state.sun,p.sunLightShadows.value=n.state.sunShadow,p.directionalLights.value=n.state.directional,p.directionalLightShadows.value=n.state.directionalShadow,p.spotLights.value=n.state.spot,p.spotLightShadows.value=n.state.spotShadow,p.rectAreaLights.value=n.state.rectArea,p.ltc_1.value=n.state.rectAreaLTC1,p.ltc_2.value=n.state.rectAreaLTC2,p.pointLights.value=n.state.point,p.pointLightShadows.value=n.state.pointShadow,p.hemisphereLights.value=n.state.hemi,p.sunShadowMatrix.value=n.state.sunShadowMatrix,p.sunShadowCascade.value=n.state.sunShadowCascade,p.directionalShadowMatrix.value=n.state.directionalShadowMatrix,p.spotLightMatrix.value=n.state.spotLightMatrix,p.spotLightMap.value=n.state.spotLightMap,p.pointShadowMatrix.value=n.state.pointShadowMatrix),d.numLightProbeGrids=hi($.state.lightProbeGridArray),d.currentProgram=g,d.uniformsList=null,g}function Lr(m,r,_,d,n){let s=Yt.get(m),e=s.currentProgram.id+","+d+","+n,a=s.programVariants.get(e);return a===void 0?(a=ui(m,r,_),s.programVariants.set(e,a)):(s.currentProgram=a,s.uniformsList=null,s.outputColorSpace=d,s.toneMapping=n),a}function Ls(m){if(m.uniformsList===null){let r=m.currentProgram.getUniforms();m.uniformsList=Rs.seqWithValue(r.seq,m.uniforms)}return m.uniformsList}function Nr(m,r){let _=Yt.get(m);_.outputColorSpace=r.outputColorSpace,_.batching=r.batching,_.batchingColor=r.batchingColor,_.instancing=r.instancing,_.instancingColor=r.instancingColor,_.instancingMorph=r.instancingMorph,_.skinning=r.skinning,_.morphTargets=r.morphTargets,_.morphNormals=r.morphNormals,_.morphColors=r.morphColors,_.morphTargetsCount=r.morphTargetsCount,_.numClippingPlanes=r.numClippingPlanes,_.numIntersection=r.numClipIntersection,_.vertexAlphas=r.vertexAlphas,_.vertexTangents=r.vertexTangents,_.toneMapping=r.toneMapping}function Wi(m,r,_,d,n){r.isScene!==!0&&(r=cn),ie.resetTextureUnits();let s=r.fog,e=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?r.environment:null,a=Rt===null?nt.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ue.workingColorSpace,c=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,l=J.get(d.envMap||e,c),u=d.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,g=!!_.attributes.tangent&&(!!d.normalMap||d.anisotropy>0),p=!!_.morphAttributes.position,v=!!_.morphAttributes.normal,S=!!_.morphAttributes.color,T=Hn;d.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(T=nt.toneMapping);let U=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,W=U!==void 0?U.length:0,q=Yt.get(d),it=$.state.lights;if(we===!0&&(Re===!0||m!==bt)){let Me=m===bt&&d.id===Mt;dt.setState(d,m,Me)}let st=!1,ot=!1;d.version===q.__version?q.needsLights&&q.lightsStateVersion!==it.state.version||n.isBatchedMesh&&q.batching===!1||!n.isBatchedMesh&&q.batching===!0||n.isBatchedMesh&&q.batchingColor===!0&&n._colorsTexture===null||n.isBatchedMesh&&q.batchingColor===!1&&n._colorsTexture!==null||n.isInstancedMesh&&q.instancing===!1||!n.isInstancedMesh&&q.instancing===!0||n.isSkinnedMesh&&q.skinning===!1||!n.isSkinnedMesh&&q.skinning===!0||n.isInstancedMesh&&q.instancingColor===!0&&n.instanceColor===null||n.isInstancedMesh&&q.instancingColor===!1&&n.instanceColor!==null||n.isInstancedMesh&&q.instancingMorph===!0&&n.morphTexture===null||n.isInstancedMesh&&q.instancingMorph===!1&&n.morphTexture!==null||q.envMap!==l||d.fog===!0&&q.fog!==s||q.numClippingPlanes!==void 0&&(q.numClippingPlanes!==dt.numPlanes||q.numIntersection!==dt.numIntersection)||q.vertexAlphas!==u||q.vertexTangents!==g||q.morphTargets!==p||q.morphNormals!==v||q.morphColors!==S||q.morphTargetsCount!==W||q.numLightProbeGrids!==hi($.state.lightProbeGridArray)?st=!0:(q.outputColorSpace!==a||q.toneMapping!==T)&&(ot=!0):(st=!0,q.__version=d.version);let ut=q.currentProgram;(st===!0||ot===!0)&&(ut=ot===!0?Lr(d,r,n,a,T):ui(d,r,n),Q&&d.isNodeMaterial&&Q.onUpdateProgram(d,ut,q));let vt=!1,Bt=!1,te=!1,Jt=ut.getUniforms(),xe=q.uniforms;if(Lt.useProgram(ut.program)&&(vt=!0,Bt=!0,te=!0),d.id!==Mt&&(Mt=d.id,Bt=!0),vt||bt!==m){Lt.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),Jt.setValue(rt,"projectionMatrix",m.projectionMatrix),Jt.setValue(rt,"viewMatrix",m.matrixWorldInverse);let he=Jt.map.cameraPosition;he!==void 0&&he.setValue(rt,_n.setFromMatrixPosition(m.matrixWorld)),_e.logarithmicDepthBuffer&&Jt.setValue(rt,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(d.isMeshPhongMaterial||d.isMeshToonMaterial||d.isMeshLambertMaterial||d.isMeshBasicMaterial||d.isMeshStandardMaterial||d.isShaderMaterial)&&Jt.setValue(rt,"isOrthographic",m.isOrthographicCamera===!0),bt!==m&&(bt=m,Bt=!0,te=!0)}if(q.needsLights&&(it.state.sunShadowMap.length>0&&Jt.setValue(rt,"sunShadowMap",it.state.sunShadowMap,ie),it.state.directionalShadowMap.length>0&&Jt.setValue(rt,"directionalShadowMap",it.state.directionalShadowMap,ie),it.state.spotShadowMap.length>0&&Jt.setValue(rt,"spotShadowMap",it.state.spotShadowMap,ie),it.state.pointShadowMap.length>0&&Jt.setValue(rt,"pointShadowMap",it.state.pointShadowMap,ie)),n.isSkinnedMesh){Jt.setOptional(rt,n,"bindMatrix"),Jt.setOptional(rt,n,"bindMatrixInverse");let Me=n.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),Jt.setValue(rt,"boneTexture",Me.boneTexture,ie))}n.isBatchedMesh&&(Jt.setOptional(rt,n,"batchingTexture"),Jt.setValue(rt,"batchingTexture",n._matricesTexture,ie),Jt.setOptional(rt,n,"batchingIdTexture"),Jt.setValue(rt,"batchingIdTexture",n._indirectTexture,ie),Jt.setOptional(rt,n,"batchingColorTexture"),n._colorsTexture!==null&&Jt.setValue(rt,"batchingColorTexture",n._colorsTexture,ie));let Ge=_.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&yt.update(n,_,ut),(Bt||q.receiveShadow!==n.receiveShadow)&&(q.receiveShadow=n.receiveShadow,Jt.setValue(rt,"receiveShadow",n.receiveShadow)),(d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial)&&d.envMap===null&&r.environment!==null&&(xe.envMapIntensity.value=r.environmentIntensity),xe.dfgLUT!==void 0&&(xe.dfgLUT.value=K1()),Bt){if(Jt.setValue(rt,"toneMappingExposure",nt.toneMappingExposure),q.needsLights&&Go(xe,te),s&&d.fog===!0&&wt.refreshFogUniforms(xe,s),wt.refreshMaterialUniforms(xe,d,kt,Qt,$.state.transmissionRenderTarget[m.id]),q.needsLights&&q.numLightProbeGrids>0){let Me=Z,he=0;for(let rn of $.state.lightProbeGridArray)rn.texture!==null&&(Me.textures[he]=rn.texture,Me.min[he]=rn.boundingBox.min,Me.max[he]=rn.boundingBox.max,Me.resolution[he]=rn.resolution,he++);for(let rn in Me)Me[rn].length=he;xe.probesSH.value=Me.textures,xe.probesMin.value=Me.min,xe.probesMax.value=Me.max,xe.probesResolution.value=Me.resolution}Rs.upload(rt,Ls(q),xe,ie)}if(d.isShaderMaterial&&d.uniformsNeedUpdate===!0&&(Rs.upload(rt,Ls(q),xe,ie),d.uniformsNeedUpdate=!1),d.isSpriteMaterial&&Jt.setValue(rt,"center",n.center),Jt.setValue(rt,"modelViewMatrix",n.modelViewMatrix),Jt.setValue(rt,"normalMatrix",n.normalMatrix),Jt.setValue(rt,"modelMatrix",n.matrixWorld),d.uniformsGroups!==void 0){let Me=d.uniformsGroups;for(let he=0,rn=Me.length;he<rn;he++){let Pi=Me[he];Gt.update(Pi,ut),Gt.bind(Pi,ut)}}return ut}function Go(m,r){m.ambientLightColor.needsUpdate=r,m.lightProbe.needsUpdate=r,m.sunLights.needsUpdate=r,m.sunLightShadows.needsUpdate=r,m.directionalLights.needsUpdate=r,m.directionalLightShadows.needsUpdate=r,m.pointLights.needsUpdate=r,m.pointLightShadows.needsUpdate=r,m.spotLights.needsUpdate=r,m.spotLightShadows.needsUpdate=r,m.rectAreaLights.needsUpdate=r,m.hemisphereLights.needsUpdate=r}function Dr(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return Rt},this.setRenderTargetTextures=function(m,r,_){let d=Yt.get(m);d.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,d.__autoAllocateDepthBuffer===!1&&(d.__useRenderToTexture=!1),Yt.get(m.texture).__webglTexture=r,Yt.get(m.depthTexture).__webglTexture=d.__autoAllocateDepthBuffer?void 0:_,d.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,r){let _=Yt.get(m);_.__webglFramebuffer=r,_.__useDefaultFramebuffer=r===void 0},this.setRenderTarget=function(m,r=0,_=0){Rt=m,ft=r,j=_;let d=null,n=!1,s=!1;if(m){let a=Yt.get(m);if(a.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(rt.FRAMEBUFFER,a.__webglFramebuffer),At.copy(m.viewport),qt.copy(m.scissor),se=m.scissorTest,Lt.viewport(At),Lt.scissor(qt),Lt.setScissorTest(se),Mt=-1;return}else if(a.__webglFramebuffer===void 0)ie.setupRenderTarget(m);else if(a.__hasExternalTextures)ie.rebindTextures(m,Yt.get(m.texture).__webglTexture,Yt.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let u=m.depthTexture;if(a.__boundDepthTexture!==u){if(u!==null&&Yt.has(u)&&(m.width!==u.image.width||m.height!==u.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(m)}}let c=m.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(s=!0);let l=Yt.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(l[r])?d=l[r][_]:d=l[r],n=!0):m.samples>0&&ie.useMultisampledRTT(m)===!1?d=Yt.get(m).__webglMultisampledFramebuffer:Array.isArray(l)?d=l[_]:d=l,At.copy(m.viewport),qt.copy(m.scissor),se=m.scissorTest}else At.copy(Kt).multiplyScalar(kt).floor(),qt.copy(ct).multiplyScalar(kt).floor(),se=Ut;if(_!==0&&(d=R),Lt.bindFramebuffer(rt.FRAMEBUFFER,d)&&Lt.drawBuffers(m,d),Lt.viewport(At),Lt.scissor(qt),Lt.setScissorTest(se),n){let a=Yt.get(m.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+r,a.__webglTexture,_)}else if(s){let a=r;for(let c=0;c<m.textures.length;c++){let l=Yt.get(m.textures[c]);rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0+c,l.__webglTexture,_,a)}}else if(m!==null&&_!==0){let a=Yt.get(m.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,a.__webglTexture,_)}Mt=-1};function x(m){let r=Yt.get(m);return(r.__readFormat!==m.format||r.__readType!==m.type)&&(r.__readFormat=m.format,r.__readType=m.type,r.__formatReadable=_e.textureFormatReadable(m.format),r.__typeReadable=_e.textureTypeReadable(m.type)),r}this.readRenderTargetPixels=function(m,r,_,d,n,s,e,a=0){if(!(m&&m.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let c=Yt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&e!==void 0&&(c=c[e],Array.isArray(c)&&(c=c[0])),c){Lt.bindFramebuffer(rt.FRAMEBUFFER,c);try{let l=m.textures[a],u=l.format,g=l.type;m.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+a);let p=x(l);if(p.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(p.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}r>=0&&r<=m.width-d&&_>=0&&_<=m.height-n&&rt.readPixels(r,_,d,n,Et.convert(u),Et.convert(g),s)}finally{let l=Rt!==null?Yt.get(Rt).__webglFramebuffer:null;Lt.bindFramebuffer(rt.FRAMEBUFFER,l)}}},this.readRenderTargetPixelsAsync=async function(m,r,_,d,n,s,e,a=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let c=Yt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&e!==void 0&&(c=c[e],Array.isArray(c)&&(c=c[0])),c)if(r>=0&&r<=m.width-d&&_>=0&&_<=m.height-n){Lt.bindFramebuffer(rt.FRAMEBUFFER,c);let l=m.textures[a],u=l.format,g=l.type;m.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+a);let p=x(l);if(p.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(p.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let v=rt.createBuffer();rt.bindBuffer(rt.PIXEL_PACK_BUFFER,v),rt.bufferData(rt.PIXEL_PACK_BUFFER,s.byteLength,rt.STREAM_READ),rt.readPixels(r,_,d,n,Et.convert(u),Et.convert(g),0),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null);let S=Rt!==null?Yt.get(Rt).__webglFramebuffer:null;Lt.bindFramebuffer(rt.FRAMEBUFFER,S);let T=rt.fenceSync(rt.SYNC_GPU_COMMANDS_COMPLETE,0);return rt.flush(),await bc(rt,T,4),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,v),rt.getBufferSubData(rt.PIXEL_PACK_BUFFER,0,s),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null),rt.deleteBuffer(v),rt.deleteSync(T),s}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,r=null,_=0){let d=Math.pow(2,-_),n=Math.floor(m.image.width*d),s=Math.floor(m.image.height*d),e=r!==null?r.x:0,a=r!==null?r.y:0;ie.setTexture2D(m,0),rt.copyTexSubImage2D(rt.TEXTURE_2D,_,0,0,e,a,n,s),Lt.unbindTexture()},this.copyTextureToTexture=function(m,r,_=null,d=null,n=0,s=0){let e,a,c,l,u,g,p,v,S,T=m.isCompressedTexture?m.mipmaps[s]:m.image;if(_!==null)e=_.max.x-_.min.x,a=_.max.y-_.min.y,c=_.isBox3?_.max.z-_.min.z:1,l=_.min.x,u=_.min.y,g=_.isBox3?_.min.z:0;else{let Jt=Math.pow(2,-n);e=Math.floor(T.width*Jt),a=Math.floor(T.height*Jt),m.isDataArrayTexture?c=T.depth:m.isData3DTexture?c=Math.floor(T.depth*Jt):c=1,l=0,u=0,g=0}d!==null?(p=d.x,v=d.y,S=d.z):(p=0,v=0,S=0);let U=Et.convert(r.format),W=Et.convert(r.type),q;r.isData3DTexture?(ie.setTexture3D(r,0),q=rt.TEXTURE_3D):r.isDataArrayTexture||r.isCompressedArrayTexture?(ie.setTexture2DArray(r,0),q=rt.TEXTURE_2D_ARRAY):(ie.setTexture2D(r,0),q=rt.TEXTURE_2D),Lt.activeTexture(rt.TEXTURE0),Lt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,r.flipY),Lt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),Lt.pixelStorei(rt.UNPACK_ALIGNMENT,r.unpackAlignment);let it=Lt.getParameter(rt.UNPACK_ROW_LENGTH),st=Lt.getParameter(rt.UNPACK_IMAGE_HEIGHT),ot=Lt.getParameter(rt.UNPACK_SKIP_PIXELS),ut=Lt.getParameter(rt.UNPACK_SKIP_ROWS),vt=Lt.getParameter(rt.UNPACK_SKIP_IMAGES);Lt.pixelStorei(rt.UNPACK_ROW_LENGTH,T.width),Lt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,T.height),Lt.pixelStorei(rt.UNPACK_SKIP_PIXELS,l),Lt.pixelStorei(rt.UNPACK_SKIP_ROWS,u),Lt.pixelStorei(rt.UNPACK_SKIP_IMAGES,g);let Bt=m.isDataArrayTexture||m.isData3DTexture,te=r.isDataArrayTexture||r.isData3DTexture;if(m.isDepthTexture){let Jt=Yt.get(m),xe=Yt.get(r),Ge=Yt.get(Jt.__renderTarget),Me=Yt.get(xe.__renderTarget);Lt.bindFramebuffer(rt.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Lt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let he=0;he<c;he++)Bt&&(rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Yt.get(m).__webglTexture,n,g+he),rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Yt.get(r).__webglTexture,s,S+he)),rt.blitFramebuffer(l,u,l+e,u+a,p,v,p+e,v+a,rt.DEPTH_BUFFER_BIT,rt.NEAREST);Lt.bindFramebuffer(rt.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else if(n!==0||m.isRenderTargetTexture||Yt.has(m)){let Jt=Yt.get(m),xe=Yt.get(r);Lt.bindFramebuffer(rt.READ_FRAMEBUFFER,K),Lt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,gt);for(let Ge=0;Ge<c;Ge++)Bt?rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Jt.__webglTexture,n,g+Ge):rt.framebufferTexture2D(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Jt.__webglTexture,n),te?rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,xe.__webglTexture,s,S+Ge):rt.framebufferTexture2D(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,xe.__webglTexture,s),n!==0?rt.blitFramebuffer(l,u,l+e,u+a,p,v,p+e,v+a,rt.COLOR_BUFFER_BIT,rt.NEAREST):te?rt.copyTexSubImage3D(q,s,p,v,S+Ge,l,u,e,a):rt.copyTexSubImage2D(q,s,p,v,l,u,e,a);Lt.bindFramebuffer(rt.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else te?m.isDataTexture||m.isData3DTexture?rt.texSubImage3D(q,s,p,v,S,e,a,c,U,W,T.data):r.isCompressedArrayTexture?rt.compressedTexSubImage3D(q,s,p,v,S,e,a,c,U,T.data):rt.texSubImage3D(q,s,p,v,S,e,a,c,U,W,T):m.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,s,p,v,e,a,U,W,T.data):m.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,s,p,v,T.width,T.height,U,T.data):rt.texSubImage2D(rt.TEXTURE_2D,s,p,v,e,a,U,W,T);Lt.pixelStorei(rt.UNPACK_ROW_LENGTH,it),Lt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,st),Lt.pixelStorei(rt.UNPACK_SKIP_PIXELS,ot),Lt.pixelStorei(rt.UNPACK_SKIP_ROWS,ut),Lt.pixelStorei(rt.UNPACK_SKIP_IMAGES,vt),s===0&&r.generateMipmaps===!0&&r.mipmapsAutoUpdate===!0&&rt.generateMipmap(q),Lt.unbindTexture()},this.initRenderTarget=function(m){Yt.get(m).__webglFramebuffer===void 0&&ie.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?ie.setTextureCube(m,0):m.isData3DTexture?ie.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?ie.setTexture2DArray(m,0):ie.setTexture2D(m,0),Lt.unbindTexture()},this.resetState=function(){ft=0,j=0,Rt=null,Lt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),i.unpackColorSpace=ue._getUnpackColorSpace()}};var Is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tm=new Oi(-1,1,1,-1,0,1),sl=class extends un{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},em=new sl,qn=class{constructor(t){this._mesh=new Pe(em,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var No=class extends ln{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=li.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new qn(this.material)}render(t,i,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pr=class extends ln{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,o){let f=t.getContext(),M=t.state;M.buffers.color.setMask(!1),M.buffers.depth.setMask(!1),M.buffers.color.setLocked(!0),M.buffers.depth.setLocked(!0);let y,b;this.inverse?(y=0,b=1):(y=1,b=0),M.buffers.stencil.setTest(!0),M.buffers.stencil.setOp(f.REPLACE,f.REPLACE,f.REPLACE),M.buffers.stencil.setFunc(f.ALWAYS,y,4294967295),M.buffers.stencil.setClear(b),M.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),M.buffers.color.setLocked(!1),M.buffers.depth.setLocked(!1),M.buffers.color.setMask(!0),M.buffers.depth.setMask(!0),M.buffers.stencil.setLocked(!1),M.buffers.stencil.setFunc(f.EQUAL,1,4294967295),M.buffers.stencil.setOp(f.KEEP,f.KEEP,f.KEEP),M.buffers.stencil.setLocked(!0)}},Do=class extends ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Uo=class{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){let o=t.getSize(new $t);this._width=o.width,this._height=o.height,i=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Be}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new No(Is),this.copyPass.material.blending=si,this.timer=new ur}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let i=this.renderer.getRenderTarget(),o=!1;for(let f=0,M=this.passes.length;f<M;f++){let y=this.passes[f];if(y.enabled!==!1){if(y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(f),y.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),y.needsSwap){if(o){let b=this.renderer.getContext(),E=this.renderer.state.buffers.stencil;E.setFunc(b.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),E.setFunc(b.EQUAL,1,4294967295)}this.swapBuffers()}Pr!==void 0&&(y instanceof Pr?o=!0:y instanceof Do&&(o=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){let i=this.renderer.getSize(new $t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;let o=this._width*this._pixelRatio,f=this._height*this._pixelRatio;this.renderTarget1.setSize(o,f),this.renderTarget2.setSize(o,f);for(let M=0;M<this.passes.length;M++)this.passes[M].setSize(o,f)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oo=class extends ln{constructor(t,i,o=null,f=null,M=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=o,this.clearColor=f,this.clearAlpha=M,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new zt}render(t,i,o){let f=t.autoClear;t.autoClear=!1;let M,y;this.overrideMaterial!==null&&(y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(M=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(M),this.overrideMaterial!==null&&(this.scene.overrideMaterial=y),t.autoClear=f}};var lh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Fs=class h extends ln{constructor(t,i=1,o,f){super(),this.strength=i,this.radius=o,this.threshold=f,this.resolution=t!==void 0?new $t(t.x,t.y):new $t(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let M=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(M,y,{type:Be,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let C=0;C<this.nMips;C++){let L=new Ce(M,y,{type:Be,depthBuffer:!1});L.texture.name="UnrealBloomPass.h"+C,L.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(L);let P=new Ce(M,y,{type:Be,depthBuffer:!1});P.texture.name="UnrealBloomPass.v"+C,P.texture.generateMipmaps=!1,this.renderTargetsVertical.push(P),M=Math.round(M/2),y=Math.round(y/2)}let b=lh;this.highPassUniforms=li.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=f,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];let E=[6,10,14,18,22];M=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);for(let C=0;C<this.nMips;C++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(E[C])),this.separableBlurMaterials[C].uniforms.invSize.value=new $t(1/M,1/y),M=Math.round(M/2),y=Math.round(y/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let A=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=A,this.bloomTintColors=[new at(1,1,1),new at(1,1,1),new at(1,1,1),new at(1,1,1),new at(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=li.clone(Is.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:Is.vertexShader,fragmentShader:Is.fragmentShader,premultipliedAlpha:!0,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new qn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let o=Math.round(t/2),f=Math.round(i/2);this.renderTargetBright.setSize(o,f);for(let M=0;M<this.nMips;M++)this.renderTargetsHorizontal[M].setSize(o,f),this.renderTargetsVertical[M].setSize(o,f),this.separableBlurMaterials[M].uniforms.invSize.value=new $t(1/o,1/f),o=Math.round(o/2),f=Math.round(f/2)}render(t,i,o,f,M){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let y=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),M&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let b=this.renderTargetBright;for(let E=0;E<this.nMips;E++)this._fsQuad.material=this.separableBlurMaterials[E],this.separableBlurMaterials[E].uniforms.colorTexture.value=b.texture,this.separableBlurMaterials[E].uniforms.direction.value=h.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[E]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[E].uniforms.colorTexture.value=this.renderTargetsHorizontal[E].texture,this.separableBlurMaterials[E].uniforms.direction.value=h.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[E]),t.clear(),this._fsQuad.render(t),b=this.renderTargetsVertical[E];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,M&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=y}_getSeparableBlurMaterial(t){let i=[],o=t/3;for(let y=0;y<t;y++)i.push(.39894*Math.exp(-.5*y*y/(o*o))/o);let f=[],M=[];for(let y=1;y<t;y+=2){let b=i[y],E=y+1<t?i[y+1]:0,A=b+E;f.push((y*b+(y+1)*E)/A),M.push(A)}return new Ie({defines:{KERNEL_PAIRS:f.length},uniforms:{colorTexture:{value:null},invSize:{value:new $t(.5,.5)},direction:{value:new $t(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:f},gaussianWeights:{value:M}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Fs.BlurDirectionX=new $t(1,0);Fs.BlurDirectionY=new $t(0,1);var Ir=new at;function An(h,t,i,o,f,M){let y=2*Math.PI*f/4,b=Math.max(M-2*f,0),E=Math.PI/4;Ir.copy(t),Ir[o]=0,Ir.normalize();let A=.5*y/(y+b),C=1-Ir.angleTo(h)/E;return Math.sign(Ir[i])===1?C*A:b/(y+b)+A+A*(1-C)}var Bo=class h extends zn{constructor(t=1,i=1,o=1,f=2,M=.1){let y=f*2+1;if(M=Math.min(t/2,i/2,o/2,M),super(1,1,1,y,y,y),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:o,segments:f,radius:M},y===1)return;let b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;let E=new at,A=new at,C=new at(t,i,o).divideScalar(2).subScalar(M),L=this.attributes.position.array,P=this.attributes.normal.array,F=this.attributes.uv.array,H=L.length/6,X=new at,N=.5/y;for(let k=0,B=0;k<L.length;k+=3,B+=2)switch(E.fromArray(L,k),A.copy(E),A.x-=Math.sign(A.x)*N,A.y-=Math.sign(A.y)*N,A.z-=Math.sign(A.z)*N,A.normalize(),L[k+0]=C.x*Math.sign(E.x)+A.x*M,L[k+1]=C.y*Math.sign(E.y)+A.y*M,L[k+2]=C.z*Math.sign(E.z)+A.z*M,P[k+0]=A.x,P[k+1]=A.y,P[k+2]=A.z,Math.floor(k/H)){case 0:X.set(1,0,0),F[B+0]=An(X,A,"z","y",M,o),F[B+1]=1-An(X,A,"y","z",M,i);break;case 1:X.set(-1,0,0),F[B+0]=1-An(X,A,"z","y",M,o),F[B+1]=1-An(X,A,"y","z",M,i);break;case 2:X.set(0,1,0),F[B+0]=1-An(X,A,"x","z",M,t),F[B+1]=An(X,A,"z","x",M,o);break;case 3:X.set(0,-1,0),F[B+0]=1-An(X,A,"x","z",M,t),F[B+1]=1-An(X,A,"z","x",M,o);break;case 4:X.set(0,0,1),F[B+0]=1-An(X,A,"x","y",M,t),F[B+1]=1-An(X,A,"y","x",M,i);break;case 5:X.set(0,0,-1),F[B+0]=An(X,A,"x","y",M,t),F[B+1]=1-An(X,A,"y","x",M,i);break}}static fromJSON(t){return new h(t.width,t.height,t.depth,t.segments,t.radius)}};var Fr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var zo=class extends ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=li.clone(Fr.uniforms),this.material=new xs({name:Fr.name,uniforms:this.uniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader}),this._fsQuad=new qn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,i,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ho=[[34.95,29.35],[34.65,28.1],[35.2,28.05],[35.69,27.35],[36.45,26.23],[37.27,25.02],[38.06,24.09],[38.5,23.6],[39.03,22.8],[39.15,21.5],[39.5,20.6],[40.27,20.15],[41.08,19.13],[41.5,18.3],[42.3,17.4],[42.55,16.89],[42.78,16.4],[43.2,16.7],[43.15,17.3],[43.4,17.55],[44.2,17.4],[45.2,17.43],[46.3,17.25],[47,16.95],[47.45,17.1],[48.2,18.15],[49.1,18.6],[52,19],[52.8,17.35],[53.1,16.65],[54.1,17],[54.7,17],[55.3,17.4],[56.3,17.95],[56.7,18.6],[57.8,19],[57.7,19.65],[57.8,20.2],[58.2,20.6],[58.6,20.5],[59.3,21.4],[59.8,22.5],[59.5,22.6],[58.9,23.25],[58.55,23.62],[57.9,23.75],[56.75,24.35],[56.36,25.1],[56.27,25.6],[56.4,26.35],[56.05,26.05],[55.95,25.8],[55.25,25.25],[54.35,24.45],[52.7,24.15],[51.6,24.2],[51.4,24.6],[51.65,25.2],[51.6,25.8],[51.25,26.15],[50.85,25.6],[50.72,25],[50.65,24.8],[50.35,25.4],[50.15,25.7],[50.2,26.3],[50.1,26.6],[49.65,27.05],[49.2,27.5],[48.8,27.8],[48.5,28.4],[48.2,29],[48.05,29.35],[47.8,29.4],[48.1,29.6],[47.95,30],[47.1,30.05],[46.55,29.1],[44.7,29.2],[42,31.1],[40.4,31.95],[39.2,32.15],[37,31.5],[38,30.5],[37.5,30],[36.07,29.2]],al=.3,nm=al*Math.cos(24.6*Math.PI/180),ch=(h,t)=>[(h-51)*nm,(t-24.6)*al],Ti=[["Manama",50.56,26.15],["Riyadh",46.7,24.7],["Kuwait City",47.95,29.3],["Doha",51.5,25.3],["Dubai",55.3,25.15],["Muscat",58.4,23.5]].map(([h,t,i])=>{let[o,f]=ch(t,i);return{name:h,x:o,y:f}}),im=[[46.7,24.7,1],[39.3,21.5,.9],[39.8,21.4,.8],[39.6,24.5,.6],[49.9,26.4,.9],[49.6,25.3,.6],[47.9,29.3,.9],[51.5,25.3,.9],[54.5,24.4,.8],[55.3,25.1,1],[58.3,23.5,.8],[56.7,24.3,.4],[54.1,17.1,.5],[42.6,18.2,.5],[44,26.3,.5],[41.7,27.5,.4],[36.6,28.4,.4],[42.6,17,.4]],sm=(h,t)=>{let i=!1;for(let o=0,f=Ho.length-1;o<Ho.length;f=o++){let[M,y]=Ho[o],[b,E]=Ho[f];y>t!=E>t&&h<(b-M)*(t-y)/(E-y)+M&&(i=!i)}return i},kr=[],rl=.36;for(let h=0,t=16.4;t<32.3;t+=rl,h++)for(let i=34.4+h%2*.2;i<60;i+=rl*1.1){if(!sm(i,t))continue;let[o,f]=ch(i,t),M=Math.abs(Math.sin(i*91.7+t*47.3)*43758.5453)%1,y=Math.max(...im.map(([b,E,A])=>A*Math.exp(-((b-i)**2+(E-t)**2)/.55)));kr.push({x:o,y:f,luck:M,far:Math.hypot(o-Ti[0].x,f-Ti[0].y),light:y>.12+M*.5?Math.min(1,y+.35):M>.985?.5:0})}var ol=rl*al;var wi=matchMedia("(prefers-reduced-motion: reduce)").matches,ll=document.getElementById("stage"),I=(h,t=0,i=1)=>Math.min(i,Math.max(t,h)),V=h=>h*h*(3-2*h),ye=G0.lerp;function rm(){let h=new Fo({canvas:ll,antialias:!1,powerPreference:"high-performance"});h.toneMapping=Hi,h.toneMappingExposure=1.15;let t=new gs,i=new zt("#06122b");t.background=i,t.fog=new Ks(i,11,30);let o=new je(32,1,.1,80),f=new gs;f.background=new zt("#081228");let M=(x,m,r,_,d,n,s)=>{let e=new Fn({color:new zt(x).multiplyScalar(m),side:fn}),a=new Pe(new Sn(r,_),e);a.position.set(d,n,s),a.lookAt(0,0,0),f.add(a)};M("#ffffff",9,10,2.2,0,8,3);let y=document.createElement("canvas");y.width=y.height=512;let b=y.getContext("2d"),E=b.createLinearGradient(0,0,512,420);for(let[x,m]of[[0,"#1a1a1e"],[.2,"#4a4238"],[.32,"#fff6e6"],[.4,"#8d8172"],[.52,"#2a2a30"],[.62,"#c9bda8"],[.7,"#fffaf0"],[.8,"#55504a"],[1,"#16181f"]])E.addColorStop(x,m);b.fillStyle=E,b.fillRect(0,0,512,512);let A=new _s(y);A.colorSpace=Je;let C=new Pe(new Sn(13,13),new Fn({map:A,color:new zt(2.3,2.3,2.3),side:fn}));C.position.set(-6.5,.5,6),C.lookAt(0,0,0),f.add(C);let L=document.createElement("canvas");L.width=L.height=256;let P=L.getContext("2d"),F=P.createLinearGradient(0,0,256,256);for(let[x,m]of[[0,"#0d1526"],[.3,"#33415e"],[.46,"#dfe7f8"],[.56,"#73829f"],[.75,"#1b2740"],[1,"#4a5b7d"]])F.addColorStop(x,m);P.fillStyle=F,P.fillRect(0,0,256,256);let H=new _s(L);H.colorSpace=Je;let X=new Pe(new Sn(18,12),new Fn({map:H,color:new zt(1.5,1.5,1.5),side:fn}));X.position.set(3,2,11),X.lookAt(0,0,0),f.add(X),M("#b4c4e8",.4,16,3,0,-8,6),M("#b4c4e8",.8,9,4,2,9,-6),M("#ffffff",5,.8,9,-9,1,1),M("#ffe2ad",6,2.4,7,8,2,2),M("#5f93ff",5,7,5,3,-3,-9),M("#2c62d8",3,12,2,0,-7,3),M("#ffffff",5,5,.6,2,2,9),t.environment=new Cs(h).fromScene(f,.008,.1,100,{size:512}).texture;let N=new vs("#fff1d6",1.5);N.position.set(4,6,6);let k=new vs("#4d86ff",1.6);k.position.set(-6,2,-6),t.add(N,k);let B=240,G=Math.PI*2,Z=new Bo(1,.3,.16,3,.035),tt=new Ui({color:"#ffffff",metalness:1,roughness:.17}),$=new Di(Z,tt,B);$.frustumCulled=!1;let D=new Kn;D.add($);let Y=new Pe(new or(.85,4),new Ui({color:"#d29a3c",metalness:1,roughness:.2,emissive:"#ffb545",emissiveIntensity:.9}));D.add(Y),t.add(D),D.position.y=-.14;let lt=new zt("#d69d3d"),nt=new zt("#2557a8"),O=new at,Q=new at,R=new at,K=new at,gt=new ge,ft=(x,m,r,_)=>x.setFromRotationMatrix(gt.makeBasis(m,r,_)),j=Array.from({length:B},(x,m)=>Math.abs(Math.sin(m*127.1)*43758.5453)%1),Rt=[6,9,9,6,9,21,21,9,9,21,21,9,6,9,9,6],Mt=[2,3,3,2,3,7,7,3,3,7,7,3,2,3,3,2],bt=[[0,7,0,8],[7,12,0,4],[7,12,4,8],[0,4,8,20],[4,12,8,14],[4,12,14,20]],At=[];[[0,0,26],[1,0,19],[0,1,17],[-1,0,22],[0,-1,20],[1,1,12],[-1,1,14],[-1,-1,15],[1,-1,16],[2,0,9],[-2,0,11],[0,2,8],[0,-2,10],[2,1,6],[-2,-1,7],[-2,1,5],[2,-1,7],[1,2,5],[-1,2,5],[1,-2,3],[-1,-2,3]].forEach(([x,m,r])=>{for(let _=0;_<r;_++)At.push([x,m,_,r])});let qt=[(()=>{let m=[];for(let n=0;n<7;n++){let s=1-(n+.5)/7,e=Math.sqrt(1-s*s),a=n*2.39996;m.push([Math.cos(a)*e,s,Math.sin(a)*e])}let r=new at,_=new at,d=new at;return(n,s,e)=>{let a=s/11%1;if(n<30){let U=1-(n+.5)/30*2,W=Math.sqrt(1-U*U),q=n*2.39996;R.set(Math.cos(q)*W,U,Math.sin(q)*W),e.p.copy(R).multiplyScalar(.52+Math.sin(s*1.6)*.02),O.set(-R.z,0,R.x),O.lengthSq()<1e-6&&O.set(1,0,0),O.normalize(),Q.crossVectors(R,O),ft(e.q,O,Q,R),e.k=.36,e.h=1.2,e.d=1.2,e.g=.75+.25*Math.sin(s*1.6);return}let c=n-30,l=c%7,u=Math.floor(c/7);r.set(...m[l]),_.set(0,1,0).cross(r),_.lengthSq()<1e-4&&_.set(1,0,0),_.normalize(),d.crossVectors(r,_);let g=1.35+l*.17,p=u/30*G+s*(.12+l*.025)*(l%2?-1:1);e.p.copy(_).multiplyScalar(Math.cos(p)*g).addScaledVector(d,Math.sin(p)*g),O.copy(_).multiplyScalar(-Math.sin(p)).addScaledVector(d,Math.cos(p)),ft(e.q,O,r,R.crossVectors(O,r)),e.k=G*g/30*.82,e.h=.07/.3/e.k,e.d=.14/.16/e.k;let v=V(I((a-.04-l*.075)/.06)),S=V(I((a-.86)/.1)),T=a>.6&&a<.86?.15*Math.sin((a-.6)/.26*Math.PI):0;e.g=Math.min(1,v*(1-S)*.85+T)}})(),(x,m,r,_)=>{let[d,n,s,e]=At[x],a=I(_*2.1+.45-s/26*.95-j[x]*.1);r.p.set(d*.74,-2.45+s*.19+(1-V(I(a*4)))*(2.4+j[x]*2),n*.74),r.q.identity(),r.k=.62,r.d=6,r.g=s===e-1||d===0&&n===0?1:0},(x,m,r,_)=>{let d=Math.floor(x/20),n=x%20,s=n%2,e=Math.floor(n/2),a=.35+.65*V(I(_*1.8+.1)),c=(d/11-.5)*2.75*a+Math.sin(m*.5+d*.4)*.025;O.set(Math.sin(c),0,Math.cos(c)),r.p.copy(O).multiplyScalar(.62+s*1.06).setY((e-4.5)*.335),r.p.z-=1,Q.set(0,1,0),R.crossVectors(O,Q),ft(r.q,O,Q,R),r.k=1.04,r.d=.3,r.g=d===0||d===11||d%3===1&&e===8?1:0},(x,m,r,_)=>{let d=V(I(_*2));if(x<120){let n=x%60/60*G+m*.05;O.set(Math.cos(n),Math.sin(n),0),r.p.copy(O).multiplyScalar(1.72).setZ(x<60?.13:-.13),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.46,r.h=1.2,r.d=2.6}else if(x<160){let n=x-120,s=Math.floor(n/4),e=n%4*(Math.PI/2);O.set(Math.SQRT1_2,-Math.SQRT1_2,0),Q.set(Math.SQRT1_2,Math.SQRT1_2,0),r.p.copy(O).multiplyScalar(2.2+s*.2).addScaledVector(Q,Math.cos(e)*.15).setZ(Math.sin(e)*.15),ft(r.q,Q,O.negate(),R.set(0,0,1)),r.k=.36,r.h=1.6,r.d=3,r.g=s<2?1:0}else{let n=x-160,s=Math.sqrt((n+.5)/80),e=n*2.39996,a=V(I(d*1.6-s*1.5));r.p.set(Math.cos(e)*s*1.3,Math.sin(e)*s*1.3,a*.45+Math.sin(m*1.2-s*5)*.06),r.q.identity(),r.k=.21+a*.03,r.h=2.4,r.g=a}},(()=>{let x=[[-2.75,1.95,.6],[2.7,.5,.6],[-2.6,-1.75,.6]];return(m,r,_)=>{if(m<180){let g=Math.floor(m/20),p=m%20/20*G+(g%2?.16:0)+r*.06*(g%3===1?-1:1),v=g%3===1?1.5:1.72;O.set(Math.cos(p),0,Math.sin(p)),_.p.copy(O).multiplyScalar(v).setY((g-4)*.42),R.set(-O.z,0,O.x),ft(_.q,O,Q.set(0,1,0),R.negate()),_.k=.9,_.h=1.15,_.g=g%3===1?.85+.15*Math.sin(r*1.4+g):0;return}let d=m-180,n=Math.floor(d/20),s=d%20,[e,a,c]=x[n],l=(g,p,v)=>{_.k=g,_.h=p/.3/g,_.d=v/.16/g};if(_.q.identity(),_.g=0,s<14){let g=(r*.32+s/14+n*.21)%1;O.set(e,a,c),Q.set(e,a,c).setLength(1.75).setZ(.35).setY(a*.55),_.p.copy(O).lerp(Q,g),l(.11,.11,.11),_.g=.9,_.k*=Math.sin(g*Math.PI)*.9+.1;return}let u=s-14;if(_.p.set(e,a,c),n===0)u===0?l(1,.68,.06):u===1?(l(1,.11,.08),_.p.y+=.29,_.p.z+=.04,_.g=.9):u===2?(l(.42,.34,.06),_.p.x-=.22,_.p.y-=.04,_.p.z+=.05,_.g=.3):u===3?(l(.36,.06,.06),_.p.x+=.24,_.p.y+=.04,_.p.z+=.05,_.g=.15):u===4?(l(.3,.06,.06),_.p.x+=.21,_.p.y-=.1,_.p.z+=.05,_.g=.15):_.k=.001;else if(n===1)if(u===0)l(.9,.58,.06);else if(u===1||u===2){let g=u===1?-1:1;_.q.setFromAxisAngle(R.set(0,0,1),g*.56),l(.53,.07,.06),_.p.x+=g*.22,_.p.y+=.12,_.p.z+=.05,_.g=.9}else _.k=.001;else u===0?l(.58,.95,.06):u<4?(l(.4,.18,.06),_.p.y+=.28-(u-1)*.27,_.p.z+=.05,_.g=u===1?.85:.2):_.k=.001;_.p.y+=Math.sin(r*.8+n*2)*.05}})(),(x,m,r,_)=>{let d=1-(x+.5)/B*2,n=x*2.39996,s=Math.sqrt(1-d*d);R.set(Math.cos(n)*s,d,Math.sin(n)*s);let e=1-V(I(_*1.5-j[x]*.35));r.p.copy(R).multiplyScalar(2.02+e*(.35+j[x]*1.1)),O.set(-R.z,0,R.x).normalize(),Q.crossVectors(R,O),ft(r.q,O,Q,R),r.q.multiply(w.setFromAxisAngle(O.set(1,0,0),e*1.1)),r.k=.66,r.h=2.1,r.g=x%8===0?1:0},(x,m,r)=>{let _=x%4,d=Math.floor(x/4)/60*G+m*.16,n=(e,a)=>{let c=Math.sin(e),l=Math.cos(e),u=1+c*c*.55;return a.set(l*2.75/u,c*l*3.1/u,c*.85)};n(d,r.p),n(d+.02,O).sub(r.p).normalize(),R.set(0,0,1),Q.crossVectors(R,O).normalize(),R.crossVectors(O,Q);let s=d*1.5+_*Math.PI/2;r.p.addScaledVector(Q,Math.cos(s)*.34).addScaledVector(R,Math.sin(s)*.34),ft(r.q,O,Q,R),r.q.multiply(w.setFromAxisAngle(O.set(1,0,0),s)),r.k=.52,r.g=_===0?1:0},(x,m,r,_)=>{let d=Math.floor(x/8),n=x%8,s=d/30*G*1.15+.4,e=.75+n*.235;O.set(Math.cos(s),0,Math.sin(s)),r.p.copy(O).multiplyScalar(e).setY(-2.35+d*.163),R.set(-O.z,0,O.x),ft(r.q,R.clone(),Q.set(0,1,0),O.clone().negate()),r.k=.36+n*.085,r.d=1.5,r.g=V(I(_*16-d))*(d<13?1:0)},(x,m,r,_)=>{let d=Math.floor(x/80),n=x%80/80*G+m*.1*(d===1?-1:1),s=Math.cos(n),e=Math.sin(n);d===1?(O.set(0,e,s),Q.set(1,0,0)):(O.set(s,e,0),Q.set(0,0,1)),R.crossVectors(O,Q),r.p.copy(O).multiplyScalar(1.2),r.p.y+=(1-d)*1.62,ft(r.q,O,Q,R),r.k=.5,r.h=1.5,r.g=V(I(_*6-d*1.9+.4))},(x,m,r)=>{let _=x%24,d=Math.floor(x/24),n=(_-11.5)*.86,s=3.2-d*1.05,e=Math.sin(n*.55+m*.5)*.28+Math.sin(s*.8-m*.4+n*.2)*.24;r.p.set(n+d%2*.43,-2.75+e,s),r.q.setFromEuler(ct.set(-.5+Math.cos(s*.8-m*.4)*.2,0,Math.cos(n*.55+m*.5)*.18)),r.k=.8,r.g=(_+d*5)%9===0?1:0},(()=>{let _=new Ee,d=new at;return(n,s,e)=>{w.setFromEuler(ct.set(.1,.35+Math.sin(s*.25)*.15,0)),e.q.copy(w),e.g=0;let a=Math.floor(s/3.2),c=s/3.2%1,l=a%12,u=c>=.4+.02;if(n<66){let g=n%6,p=Math.floor(n/6),v=(g-2.5)*.18,S=(5-p)*.18,T=p>=1&&p<=4&&g>=1&&g<=4,U=p===6&&g<=4||p===7&&g<=2,W=p===9,q=(c-.4)*3.2,it=Math.hypot(v-.1,S+.35),st=q>0&&q<1.3?Math.exp(-((it-q*1.5)**2)/.015)*(1-q/1.3):0;e.k=.165,e.h=.165/.3/.165,e.d=.04/.16/.165,e.p.set(-.2+v,S,.04+(T?.03:0)+st*.12),e.g=Math.min(1,(W?.75:T?.22:U?.08:0)+st)}else if(n===66)e.k=1.24,e.h=2.24/.3/1.24,e.d=.08/.16/1.24,e.p.set(-.2,-.09,-.03);else if(n<74){let g=V(I((c-.2)/.2))-V(I((c-.48)/.27));_.setFromEuler(ct.set(0,-.65+g*.55,.28-g*.22)),d.set(1.3+(-.2+.15-1.3)*g,.35-.7*g,.85-.6*g);let p=n-67;p===0?(e.k=1.6,e.h=1/.3/1.6,e.d=.05/.16/1.6,e.p.set(0,0,0),e.g=.18):p===1?(e.k=.26,e.h=.2/.3/.26,e.d=.03/.16/.26,e.p.set(-.5,.12,.035),e.g=1):p<6?(e.k=.27,e.h=.06/.3/.27,e.d=.03/.16/.27,e.p.set(-.54+(p-2)*.36,-.22,.035),e.g=.55):(e.k=.6,e.h=.05/.3/.6,e.d=.03/.16/.6,e.p.set(-.42,-.38,.035),e.g=.3),e.p.applyQuaternion(_).add(d),e.q.copy(w).multiply(_)}else if(n<90){let g=n-74,p=3+l,v=g<p||g===p&&u,S=l===0&&g>=3&&c<.25;if(!v&&!S){e.k=.001;return}let T=S?1-V(c/.25):1,U=g===p?(1-V(I((c-.4)/.18)))*.7:0;e.k=.62*T+.001,e.h=.1/.3/.62,e.d=.32/.16/.62,e.p.set(-1.45,-1.05+g*.13+U,0),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w)}})(),(()=>{let s={A:[[0,0,0,1],[0,1,1,1],[1,1,1,0],[0,.5,1,.5]],B:[[0,0,0,1],[0,1,.7,1],[.7,1,.7,.52],[0,.52,1,.52],[1,.52,1,0],[0,0,1,0]],C:[[0,0,0,1],[0,1,1,1],[0,0,1,0]],E:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[0,.5,.75,.5]],G:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[1,0,1,.45],[.5,.45,1,.45]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],I:[[.5,0,.5,1],[.15,1,.85,1],[.15,0,.85,0]],L:[[0,0,0,1],[0,0,1,0]],M:[[0,0,0,1],[1,0,1,1],[0,1,.5,.45],[.5,.45,1,1]],N:[[0,0,0,1],[1,0,1,1],[0,1,1,0]],O:[[0,0,0,1],[1,0,1,1],[0,1,1,1],[0,0,1,0]],P:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5]],R:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.4,.5,1,0]],S:[[0,1,1,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]],T:[[0,1,1,1],[.5,0,.5,1]],Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},e=["CONTRACTING COMPANY IN BAHRAIN","BEST CLINIC NEAR ME","CAR RENTAL MANAMA"].map(l=>{let u=[];return[...l].forEach((g,p)=>(s[g]||[]).forEach(([v,S,T,U])=>{let W=-2+p*.135;u.push([p,W+v*.088,-.2/2+S*.2,W+T*.088,-.2/2+U*.2])})),{len:l.length,strokes:u}}),a=(l,u,g,p)=>{l.k=u,l.h=g/.3/u,l.d=p/.16/u},c=(l,u,g,p,v,S,T)=>{let U=p-u,W=v-g;l.p.set((u+p)/2,(g+v)/2,T),l.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(W,U)),a(l,Math.hypot(U,W)+S,S,S)};return(l,u,g,p)=>{let v=Math.floor(u/9.5),S=u/9.5%1,T=e[v%3],U=Math.max(0,Math.min(T.len,Math.floor((S-.04)/(.34/T.len))+1)),W=S>.42&&S<.47?Math.sin((S-.42)/.05*Math.PI):0,q=S>=.55&&S<.97;if(w.setFromEuler(ct.set(.12,Math.sin(u*.2)*.12,0)),g.q.identity(),g.g=0,l<5){if(l===0)g.p.set(0,0,0),a(g,4.9,.62,.08);else{let it=l<3?-1:1,st=(l-1)%2;g.p.set(it*(2.5+st*.08),0,0),a(g,.1,st?.32:.5,.08)}g.g=.05+W*.5}else if(l<14){let it=l-5;if(it<8){let st=it/8*G,ot=(it+1)/8*G,ut=.085;c(g,-2.27+Math.cos(st)*ut,.03+Math.sin(st)*ut,-2.27+Math.cos(ot)*ut,.03+Math.sin(ot)*ut,.026,.06)}else c(g,-2.21,-.03,-2.14,-.11,.03,.06);g.g=.6}else if(l<19){let it=l-14,st=2.27;it===0?(g.p.set(st,.05,.06),a(g,.07,.15,.05)):it===1?c(g,st-.07,.04,st-.07,-.04,.02,.06):it===2?c(g,st+.07,.04,st+.07,-.04,.02,.06):it===3?c(g,st-.07,-.05,st+.07,-.05,.02,.06):c(g,st,-.05,st,-.12,.02,.06),g.g=.6}else if(l===19){if(S>=.45||Math.sin(u*9)<0){g.k=.001;return}g.p.set(-2+U*.135-.03,0,.07),a(g,.018,.25,.03),g.g=1}else if(l<28){let it=l-20,st=it>>1,ot=it&1;if(S<.46+st*.025||S>=.97){g.k=.001;return}let ut=ot?2.4-st*.2:1.6-st%2*.3;g.p.set(-2+ut/2,-.62-st*.38-ot*.13,.02+(st===0&&q?.08:0)),a(g,ut,ot?.05:.09,.04),g.g=st===0&&q?1:ot?.06:.16}else if(l<100){let it=l-28,st=it%12,ot=Math.floor(it/12);if(ot>=4&&st%4===3){g.k=.001;return}let ut=S<.6?0:S<.93?V(I((S-.6)/.16-j[l]*.25)):1-V((S-.93)/.04);if(ut<.01){g.k=.001;return}let vt=1+V(I(p*1.6))*.08,Bt=.15+(st-5.5)*.3*vt,te=-1.2+(2.5-ot)*.3*vt,Jt=ot>=1&&ot<=3&&st<=6,xe=ot>=1&&ot<=3&&st>=8&&ot%2===1;g.p.set(-1.2+(Bt+1.2)*ut,-.62+(te+.62)*ut,.08+(.45+(Jt?.05:0))*ut),a(g,.27*vt*ut+.001,.27*vt*ut+.001,.05),g.g=ot===0?st===0?1:.05:Jt?.3+.25*Math.sin(st*.6+ot*.5-u*1.2):xe?.2:ot>=4?.12:0}else{let it=T.strokes[l-100];if(!it||it[0]>=U||S>=.97){g.k=.001;return}c(g,it[1],it[2],it[3],it[4],.03,.06),g.g=.9}g.p.y+=.55,g.p.applyQuaternion(w),g.q.premultiply(w)}})(),(()=>{let m=[-1.2,.5],r=2.7,_=1.7,d=[1.6,.05],n=.86,s=1.72,e=(u,g,p,v)=>{u.k=g,u.h=p/.3/g,u.d=v/.16/g},a=(u,g,p,v,S,T,U)=>{u.p.set((g+v)/2,(p+S)/2,U),u.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S-p,v-g)),e(u,Math.hypot(v-g,S-p)+T,T,T)},c=[[[0,0,1,.1],[0,0,1,.07],.05],[[.03,.025,.08,.05],[.05,.017,.14,.036],1],[[.6,.04,.08,.025],[.8,.014,.13,.009],.3],[[.72,.04,.08,.025],[.8,.031,.13,.009],.3],[[.84,.04,.08,.025],[.8,.048,.13,.009],.3],[[.05,.15,.55,.4],[.05,.1,.9,.24],.35],[[.65,.2,.3,.05],[.05,.37,.8,.03],.2],[[.65,.28,.24,.05],[.05,.42,.6,.03],.2],[[.65,.38,.16,.07],[.05,.48,.5,.05],1],[[.05,.62,.28,.3],[.05,.57,.9,.12],.12],[[.36,.62,.28,.3],[.05,.71,.9,.12],.12],[[.67,.62,.28,.3],[.05,.85,.9,.12],.12]],l=(u,g,p,v,S)=>S.set(g[0]-p/2+(u[0]+u[2]/2)*p,g[1]+v/2-(u[1]+u[3]/2)*v,.06);return(u,g,p)=>{let v=g/10%1;if(w.setFromEuler(ct.set(.08,Math.sin(g*.2)*.1,0)),p.q.identity(),p.g=0,u<c.length){let[S,T,U]=c[u],W=V(I((v-.12-u*.012)/.2))*(1-V(I((v-.9)/.08))),q=v>.53&&v<.6?0:v>=.6&&v<.7?V(I((v-.6-u*.004)/.04)):1;l(S,m,r,_,O),l(T,d,n,s,Q),p.p.copy(O).lerp(Q,W),p.p.z+=Math.sin(W*Math.PI)*.6;let it=S[2]*r*(1-W)+T[2]*n*W,st=S[3]*_*(1-W)+T[3]*s*W,ot=W>.99?q:1;e(p,it*ot+.001,st*ot+.001,.04),p.g=U}else if(u===12)p.p.set(m[0],m[1],-.02),e(p,r+.14,_+.14,.06);else if(u===13)p.p.set(m[0],m[1]-_/2-.16,.35),p.q.setFromAxisAngle(O.set(1,0,0),-1.25),e(p,r+.45,.9,.06);else if(u===14)p.p.set(d[0],d[1]-.02,-.02),e(p,n+.12,s+.3,.07);else if(u<19){let S=u-15,T=.035+S*.022,U=v>.45&&v<.9&&S>0;p.p.set(d[0]+.22+S*.05,d[1]+s/2+.07+T/2-.035,.05),e(p,.03,T,.03),p.g=U?0:.9}else if(u===19){let S=I((v-.53)/.07);if(v<.53||v>.66){p.k=.001;return}p.p.set(d[0]-n/2+n*S/2,d[1]+s/2-.01,.08),e(p,n*S+.001,.02,.02),p.g=1}else{p.k=.001;return}p.p.applyQuaternion(w),p.q.premultiply(w)}})(),(x,m,r,_)=>{let d;if(x<96){let n=x%48/48*G;O.set(Math.cos(n),Math.sin(n),0),r.p.copy(O).multiplyScalar(.98).setZ(x<48?.12:-.12),d=r.p.x+1,r.p.x-=1.75,ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.42,r.h=1.05,r.d=2.8}else if(x<192){let n=x-96,s=Math.floor(n/4),e=n%4;r.p.set(-.62+s*.135,(e<2?1:-1)*.105,(e%2?1:-1)*.105),d=r.p.x+2.75,r.q.identity(),r.k=.13,r.h=5.1,r.d=9.5}else{let n=x-192,s=Math.floor(n/16),e=n%16,a=Math.floor(e/4);r.p.set([1.35,1.95,2.42][s]+(e%2?.1:-.1),-.3-a*.17*[1,.72,1.12][s],(e%4<2?1:-1)*.1),d=r.p.x+2.75,r.q.identity(),r.k=.19,r.h=3.1,r.d=6.2}r.g=V(I(_*8-d*.9))},(x,m,r,_)=>{let d=x%80,n=Math.floor(d/2)/39,s=d%2?.62:-.62,e=(n-.5)*6;r.g=0;let a=c=>1.95*Math.sqrt(Math.max(0,1-(c/3.02)**2))-.75;if(r.q.identity(),x<80)r.p.set(e,-.8+Math.cos(e*.5)*.16,s*.52),r.k=.145,r.h=3.4,r.d=27;else if(x<160){let c=Math.PI*(1-n);r.p.set(Math.cos(c)*3.02,Math.sin(c)*1.95-.75,s),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(1.95*Math.cos(c),-3.02*Math.sin(c))+Math.PI),r.k=.3,r.h=1.9,r.d=4,r.g=V(I(_*9-n*5.5))}else{let c=(Math.floor(d/4)/19-.5)*5.5,l=Math.floor(d/2)%2,u=a(c),g=-.7+Math.cos(c*.5)*.16,p=Math.max(.05,u-g);r.p.set(c,g+p*(l?.75:.25),s),r.k=.06,r.h=p*.5/(.3*.06),r.d=5}},(x,m,r)=>{if(r.q.identity(),r.k=.235,r.h=3.5,r.d=2.4,x<220){let _=x%20,d=Math.floor(x/20),n=(_-9.5)*.25,s=(5-d)*.262+.25,e=Math.max(0,Math.abs(_-9.5)-7.5)+Math.max(0,Math.abs(d-5)-3),a=0;for(let c=0;c<3;c++)Math.hypot(n-(c-1)*1.25,s-.25)<.42&&(a=.55+.45*Math.sin(m*2.2-c*.9));r.p.set(n,s,a*.28),e>3&&(r.k=.001),r.g=a?1:0}else{let _=x-220,d=_<8?0:_<14?1:_<18?2:3,n=_-[0,8,14,18][d];r.p.set(-1.65+n*.25,-1.32-d*.262,0)}},(x,m,r)=>{let _=x%16,d=Math.floor(x/16),n=j[x],s=j[(x*7+3)%B],e=j[(x*13+5)%B],a=I((_-6+n*3)/10)**1.5*(1+Math.sin(m*.5+s*G)*.12);r.p.set((_-7.5)*.29+a*s*.7,(7-d)*.225+a*(n-.5)*2.1,a*(e-.35)*2.4),r.q.setFromEuler(ct.set(a*(n-.5)*3,a*(s-.5)*3,a*(e-.5)*2)),r.k=.272,r.h=2.5,r.d=1.5,r.g=d===0||_===0||e>.93?1:0},(x,m,r,_)=>{let d=x<108?0:x<184?1:2,n=x-[0,108,184][d],s=.35+_*.9,e=n/100;r.p.set([-.1,1.45,-1.5][d]+Math.sin(e*3+d*2)*.3*s*e*2+(j[x]-.5)*.12,-2.05+n*.0385,[-.35,.35,.5][d]+(j[x*5%B]-.5)*.12),r.q.setFromEuler(ct.set(0,(j[x*3%B]-.5)*.5*s+d*.2,0)),r.k=1.12,r.h=.085,r.d=8,r.g=(n+d*5)%17<2?1:0},(x,m,r,_)=>{let d=x%6,n=Math.floor(x/6)%8,s=Math.floor(x/48),a=1.03+(1-V(I(_*1.7)))*(.42+j[x]*.25);r.p.set((d-2.5)*.52*a,(n-3.5)*.39*a,(s-2)*.52*a),r.q.identity(),r.k=.5,r.h=2.5,r.d=6.2,r.g=(d+n+s)%5===0?1:0},(x,m,r,_)=>{let d=(s,e)=>e.set((s-.5)*5.4,Math.sin(s*Math.PI*2.5)*1.15,Math.cos(s*Math.PI*2.5)*.5),n;if(x<120){let s=Math.floor(x/24),e=x%24,a=e%12/12*G+m*.35*(s%2?-1:1);n=s/4,d(n,r.p),O.set(Math.cos(a),Math.sin(a),0),r.p.addScaledVector(O,.36).z+=e<12?.1:-.1,ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.36,r.h=1.35,r.d=3.2}else{let s=x-120;n=(Math.floor(s/2)+.5)/60,d(n,r.p),d(n+.01,O).sub(r.p).normalize(),R.set(0,0,1),Q.crossVectors(R,O).normalize(),R.crossVectors(O,Q),r.p.addScaledVector(R,s%2?.07:-.07),ft(r.q,O,Q,R),r.k=.12,r.h=2.6,r.d=6}r.g=V(I(_*9-n*6))},(x,m,r,_)=>{let d=V(I(_*2.4));if(r.q.identity(),x<144){let n=x%8,s=Math.floor(x/8)%9,e=x>=72;r.p.set((n-3.5)*.37,(4-s)*.265-.85,e?-.24:.24),r.k=(n===0||n===7)&&(s===0||s===8)?.3:.355,r.h=2.4,r.d=8,r.g=0}else if(x<216){let n=x-144,s=(Math.floor(n/2)+.5)/36,e=s*4.9,a=.95,c=Math.PI*.95;if(e<a)r.p.set(-.95,e,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2);else if(e<a+c){let l=Math.PI-(e-a)/.95;r.p.set(Math.cos(l)*.95,a+Math.sin(l)*.95,0),r.q.setFromAxisAngle(R.set(0,0,1),l+Math.PI/2)}else r.p.set(.95,a-(e-a-c),0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2);r.p.y+=.2+(1-d)*.75,r.p.z=n%2?.1:-.1,r.k=.16,r.h=5.4,r.d=7.6,r.g=1}else{let n=x-216,s=n/12*G;n<12?(r.p.set(Math.cos(s)*.15,-.68+Math.sin(s)*.15,.5),r.q.setFromAxisAngle(R.set(0,0,1),s),r.k=.24,r.h=1.3):(r.p.set(0,-.86-(n-12)*.045,.5),r.k=.17,r.h=1.1),r.d=2.4,r.g=d}},(x,m,r,_)=>{let d=Ti[0];if(x<180){let n=x%5,s=(Math.floor(x/5)+.5)/36,e=Ti[n+1],a=e.x-d.x,c=e.y-d.y,l=Math.hypot(a,c),u=V(I(_*5-n*.22)),g=(.16+l*.3)*u;r.p.set(d.x+a*s,d.y+c*s,.07+Math.sin(s*Math.PI)*g),O.set(a,c,Math.cos(s*Math.PI)*Math.PI*g).normalize(),Q.set(-c,a,0).normalize(),R.crossVectors(O,Q),ft(r.q,O,Q,R);let p=Math.abs(s-(m*.22+n*.31)%1.25),v=.022+u*.04*I(1-p*9);r.k=l/36*(1+g*.5),r.h=v/.3/r.k,r.d=v/.16/r.k,r.g=I(u*2.2-s*1.2)}else{let n=x-180,s=n<20?0:1+(n-20)%5,e=n<20?n:Math.floor((n-20)/5),a=Ti[s];r.p.set(a.x,a.y,.06+e*(s?.034:.038)),r.q.setFromAxisAngle(R.set(0,0,1),m*(s?.1:.2)+e*.1),r.k=(s?.11:.2)*(1-e*(s?.05:.03)),r.h=1/.3,r.d=.026/.16/r.k,r.g=s?V(I(_*5-(s-1)*.22-.4)):1}},(x,m,r)=>{let _=Math.floor(x/10),d=x%10,n=_%4,s=Math.floor(_/4),e=_===5,a=(n-1.5)*.74,c=(2.5-s)*.74,l=Math.sin(m*.8-n*.6-s*.45)*.14;if(r.q.identity(),d===0)r.p.set(a,c,l),r.k=.56,r.h=.56/.3,r.d=.09/.16/.56,r.g=e?1:0;else if(e&&d===9){let u=1+Math.sin(m*2.4)*.12;r.p.set(a+.27,c+.27,l+.1),r.k=.17*u,r.h=1/.3,r.d=.07/.16/r.k,r.g=1}else{let u=d-1,g=u%3,p=Math.floor(u/3),v=e?p<3&&g!==1:j[(_*9+u)%B]>.4||u===4;r.p.set(a+(g-1)*.15,c+(1-p)*.15,l+.07),r.k=v?.12:.001,r.h=1/.3,r.d=.05/.16/.12,r.g=e?0:j[_*3+1]>.55?1:0}},(x,m,r,_)=>{let d=.24*(1-V(I(_*1.6)))+Math.sin(m*.7)*.025,n=Math.cos(d),s=Math.sin(d),e=(c,l)=>l.set(c*2*n,1.05+c*2*s,0),a=(c,l)=>{r.k=c,r.h=l/.3/c,r.d=l/.16/c};if(r.g=0,r.q.identity(),x<20){let c=x/20*G;O.set(Math.cos(c),0,Math.sin(c)),r.p.copy(O).multiplyScalar(.38).setY(-2.1),ft(r.q,O,Q.set(0,1,0),R.set(-O.z,0,O.x).negate()),a(.72,.09)}else if(x<50){let c=x-20;r.p.set(c%2?.05:-.05,-2.02+Math.floor(c/2)*.205,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2),a(.21,.1)}else if(x<90){let c=x-50,l=(Math.floor(c/2)+.5)/20*2-1;e(l,r.p).z=c%2?.06:-.06,r.q.setFromAxisAngle(R.set(0,0,1),d),a(.21,.09),r.g=1}else{let c=x<165?-1:1,l=x-(c<0?90:165);e(c,K);let u=K.y-1.55;if(l<20){let g=l%4,p=Math.floor(l/4),v=g/4*G+.4,S=(p+.5)/5;O.set(Math.cos(v)*.7,u+.08,Math.sin(v)*.7).sub(K),r.p.copy(K).addScaledVector(O,S),O.normalize(),ft(r.q,O,Q.set(0,0,1).cross(O).normalize(),R.copy(O).cross(Q)),a(.33,.025)}else{let g=l-20,p=g<35,v=(p?g:g-35)/(p?35:20)*G,S=p?.72:.42;O.set(Math.cos(v),0,Math.sin(v)),r.p.copy(O).multiplyScalar(S).add(K).setY(u+(p?.06:-.12)),ft(r.q,R.set(-O.z,0,O.x),Q.set(0,1,0),O.clone().negate()),r.q.multiply(w.setFromAxisAngle(O.set(1,0,0),p?.5:.2)),a(p?.14:.15,.1),r.g=p?1:0}}},(x,m,r)=>{if(r.q.identity(),x<216){let _=Math.floor(x/36),d=x%36/36*G+_*.3,n=(m*.22+_/6)%1,s=.55+n*2.7;O.set(Math.cos(d),0,Math.sin(d)),r.p.copy(O).multiplyScalar(s).setY(-.62+Math.sin(n*Math.PI)*.06),ft(r.q,R.set(-O.z,0,O.x),Q.set(0,1,0),O.clone().negate()),r.k=s*G/36*.62*Math.sin(n*Math.PI)**.6+.001,r.h=.06/.3/r.k,r.d=.14/.16/r.k,r.g=I(1.25-n*1.5)}else{let _=x-216,d=_%4,n=Math.floor(_/4),s=d===0||d===3||n===0||n===5;r.p.set((d-1.5)*.19,-.05+(5-n)*.19,0),r.k=.17,r.h=1/.3,r.d=.08/.16/.17,r.g=s?0:.6+Math.sin(m*2.4)*.4}},(x,m,r,_)=>{if(r.g=0,x<75){let d=Math.floor(x/15),n=x%15,s=n%3,e=Math.floor(n/3),a=d/5*G;R.set(Math.cos(a),0,Math.sin(a)),O.set(-R.z,0,R.x),r.p.copy(R).multiplyScalar(2.3).addScaledVector(O,(s-1)*.23).setY(-.45+(4-e)*.23+Math.sin(m*.9+d)*.06),ft(r.q,O,Q.set(0,1,0),R),r.k=.21,r.h=1/.3,r.d=.05/.16/.21,r.g=s===1&&e>0&&e<4?V(I(_*5-d*.6)):0}else if(x<120){let d=x-75,n=Math.floor(d/15),s=d%15/15*G+m*.1*(n===1?-1:1);O.set(Math.cos(s),0,Math.sin(s)),r.p.copy(O).multiplyScalar(.52).setY((n-1)*.3),ft(r.q,R.set(-O.z,0,O.x),Q.set(0,1,0),O.clone().negate()),r.k=.2,r.h=.24/.3/.2,r.d=.1/.16/.2,r.g=n===1?1:0}else{let d=x-120,n=Math.floor(d/24),s=d%24,e=(Math.floor(s/2)+.5)/12,a=n/5*G;O.set(Math.cos(a),0,Math.sin(a)),r.p.copy(O).multiplyScalar(.62+e*1.5).setY(s%2?.04:-.04),ft(r.q,O,Q.set(0,1,0),R.set(-O.z,0,O.x).negate()),r.k=.12,r.h=.035/.3/.12,r.d=.035/.16/.12;let c=Math.abs(e-(m*.45+n*.37)%1.4);r.g=I(1-c*7)*V(I(_*5-n*.6))}},(x,m,r,_)=>{let d,n;if(x<96)d=x/96*G+m*.04,n=1.95+x%2*.12,O.set(Math.cos(d),Math.sin(d),0),r.p.copy(O).multiplyScalar(n),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=x%2?.5:.34,r.h=.3,r.d=1.4,r.g=V(I(_*3.2-(d-m*.04)/G%1*2.2));else if(x<168){let s=x-96;d=s%36/36*G-m*.03,O.set(Math.cos(d),Math.sin(d),0),r.p.copy(O).multiplyScalar(1.5).setZ(s<36?.08:-.08),ft(r.q,Q.set(-O.y,O.x,0),O.clone().negate(),R.set(0,0,1)),r.k=.27,r.h=.55,r.d=1.6,r.g=0}else{let s=x-168,e=Math.floor(s/24);d=s%24/24*G+e*.13,n=.38+e*.33,O.set(Math.cos(d),Math.sin(d),0),r.p.copy(O).multiplyScalar(n).setZ(.1-e*.04+Math.sin(m*1.1-e)*.03),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.3,r.h=.45+e*.12,r.d=1.2,r.g=V(I(_*3-.3-e*.35))}},(x,m,r,_)=>{r.q.identity();let d=x>=60,n=d?x-60:x,s=0,e=0,a=0,c=d?Rt:Mt;for(let p=0;p<16;p++){if(n<c[p]){s=p%4,e=Math.floor(p/4),a=n;break}n-=c[p]}let l=d?.55+V(I(_*1.7))*.45:1,u=d?.5*l:.19,g=d?.165*l:.175;r.p.set((s-1.5)*u+(d?-.55:1.75),-1.9+(a+.5)*g,(e-1.5)*u+(d?-1.1:1.3)),r.k=u*.88,r.h=g*.84/.3/r.k,r.d=1/.16,r.g=d?a===c[e*4+s]-1?1:0:1},(x,m,r,_)=>{let d=Math.floor(x/10),n=x%10,s=.35+V(I(_*1.8+.15))*1.5,e=Math.PI/2+(d/23-.5)*s+Math.sin(m*.4)*.02,a=.55+n*.3;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(a).setY(Math.sin(e)*a-2).setZ(d*.035-.4),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.29,r.h=(.36+n*.012)/.3/.29,r.d=.03/.16/.29,r.g=n>6?d/23:0},(()=>{let m=[{c:[-1.6,.05],w:1.1,h:1.5,m:[-.32,.5,.22],b:[[-.05,.15,.75,.06],[-.12,-.1,.6,.06],[-.1,-.32,.7,.06]],d:[-.25,.4,.22],tone:.12,ms:1.5,mo:[.18,-.12],bs:.15},{c:[0,-.25],w:1.3,h:.78,m:[-.4,.12,.26],b:[[.2,.12,.55,.06],[.12,-.12,.7,.06]],d:[.15,-.4,-.3],tone:.5,ms:.6,mo:[.5,.05],bs:-.14},{c:[1.65,.3],w:1.5,h:.62,m:[-.5,0,.3],b:[[.2,.08,.8,.1],[.1,-.13,.6,.06]],d:[.3,.35,.16],tone:.85,ms:1,mo:[.32,-.06],bs:.2}],r=(_,d,n,s)=>{_.k=d,_.h=n/.3/d,_.d=s/.16/d};return(_,d,n)=>{let s=d/9%1,e=1-V(I((s-.92)/.06)),a=V(I((s-.15)/.35)),c=1-a,l=V(I((s-.52)/.08))*e;if(w.setFromEuler(ct.set(.12,.28+Math.sin(d*.2)*.15,0)),n.q.identity(),n.g=0,_>=15||e<=.02){n.k=.001;return}let u=m[Math.floor(_/5)],g=_%5;if(g>1+u.b.length){n.k=.001;return}let p=u.d[2]*c,v=Math.cos(p),S=Math.sin(p),T=u.c[0]+u.d[0]*c,U=u.c[1]+u.d[1]*c,W=(q,it,st)=>n.p.set(T+(q*v-it*S)*e,U+(q*S+it*v)*e,st);if(g===0)W(0,0,0),n.q.setFromAxisAngle(R.set(0,0,1),p),r(n,u.w*e,u.h*e,.06),n.g=.04+.08*l;else if(g===1){let q=u.m[2]*(1+(u.ms-1)*c)*e;W(u.m[0]+u.mo[0]*c,u.m[1]+u.mo[1]*c,.08),n.q.setFromAxisAngle(R.set(0,0,1),p+Math.PI/4),r(n,q,q,.08),n.g=u.tone*c+a}else{let q=u.b[g-2];W(q[0]+u.bs*c*(g%2?1:-1),q[1],.05),n.q.setFromAxisAngle(R.set(0,0,1),p),r(n,q[2]*e,q[3]*e,.04),n.g=.18}n.p.applyQuaternion(w),n.q.premultiply(w)}})(),(x,m,r,_)=>{if(r.q.identity(),x>=216){let l=x-216;r.p.set(0,1.6-l*.135,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2),r.k=.11,r.h=.05/.3/.11,r.d=.05/.16/.11,r.g=1;return}let d=x>=108,n=x%108,s=Math.floor(n/12),e=n%12,a=s===0?7:6+Math.floor(j[s*3+(d?40:0)]*6.99),c=e<a*V(I(_*2.4+.2-s*.12));r.p.set(d?2.45-e*.19:-2.45+e*.19,1.5-s*.34-(s?.14:0),Math.sin(m*.6+s*.5+(d?1:0))*.04),r.k=c?.195:.001,r.h=(s?.15:.22)/.3/.195,r.d=.1/.16/.195,r.g=s===0?1:0},(x,m,r)=>{if(r.q.identity(),x<200){let a=x>=100,c=x%100;r.p.set(a?.9:-.9,-.6+c*.007,0),r.k=1.7,r.h=.0062/.3/1.7,r.d=2.3/.16/1.7,r.g=c%11===5?1:c===99?.22:0;return}let _=x-200,d=(_+.5)/40*1.7,n=m*.16%1,s=V(I(n*1.35))*Math.PI,e=s-Math.sin(s)*.55*(d/1.7);r.p.set(Math.cos(e)*d,.1+Math.sin(e)*d,0),r.q.setFromAxisAngle(R.set(0,0,1),e),r.k=.048,r.h=.008/.3/.048,r.d=2.3/.16/.048,r.g=1},(x,m,r,_)=>{let d=V(I(_*1.4))*.82+.04,n=s=>Math.PI/2-s*G;if(r.g=0,x<60){let s=n(x/60),e=x%5===0;O.set(Math.cos(s),Math.sin(s),0),r.p.copy(O).multiplyScalar(1.88-(e?.07:0)),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=e?.32:.17,r.h=(e?.07:.045)/.3/r.k,r.d=.08/.16/r.k,r.g=e?1:0}else if(x<132){let s=x-60,e=s%36/36*G;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(2.18).setZ(s<36?.08:-.08),ft(r.q,Q.set(-O.y,O.x,0),O.clone().negate(),R.set(0,0,1)),r.k=.39,r.h=.55,r.d=1.2}else if(x<204){let s=(x-132)/72,e=n(s),a=s<d;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(1.02).setZ(-.05),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=a?1.35:.001,r.h=.06/.3/1.35,r.d=.03/.16/1.35,r.g=1}else if(x<224){let s=x-204,e=n(d),a=Math.floor(s/2)/10;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(-.25+a*1.85).setZ(.12+s%2*.04),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.2,r.h=.07/.3/.2,r.d=.05/.16/.2,r.g=1}else{let s=x-224;if(r.q.identity(),r.p.set(s<8?0:(s<12?-1:1)*0,2.3+s%8*.07,0),s>=8){let e=n(s<12?-.08:.08);r.p.set(Math.cos(e)*(2.32+s%4*.07),Math.sin(e)*(2.32+s%4*.07),0),r.q.setFromAxisAngle(R.set(0,0,1),e)}r.k=s<8?.4-(s===7?0:.12):.07,r.h=s<8?.065/.3/r.k:.22/.3/.07,r.d=.2/.16/r.k,r.g=s===7?1:0}},(x,m,r,_)=>{let d=Math.floor(x/24),n=x%24,e=Math.round(7+d*1.45+Math.sin(d*1.7)*1.6)*V(I(_*1.8+.2-d*.06));r.q.identity(),r.p.set((d-4.5)*.5,-2.05+n*.165,0),r.k=n<e?.4:.001,r.h=.14/.3/.4,r.d=.4/.16/.4,r.g=d===9||n===Math.ceil(e)-1?1:0},(x,m,r,_)=>{let d=x%12,n=Math.floor(x/12),s=_*24-2,e=Math.abs(n-s)<.8;if(r.q.identity(),r.p.set((d-5.5)*.36+(d===11?.12:0),(9.5-n)*.205,e?.16:0),d===11){r.k=n&&n<s?.13:.001,r.h=1/.3,r.d=.06/.16/.13,r.g=1;return}let a=n&&d>1&&j[x]>.84;r.k=a?.001:d===0?.33:.3,r.h=(n?.1:.13)/.3/r.k,r.d=.05/.16/r.k,r.g=n===0?1:e?.4:0},(x,m,r,_)=>{let d=x>=120,n=x%120,s=Math.floor(n/12),e=n%12,a=s===0||s===5,c=a?5:7+Math.floor(j[s*5+(d?61:0)]*4.99),l=.55-V(I(_*1.6))*.3,u=2.55-e*.2,g=d?1:-1;r.p.set(g*u*Math.cos(l),1.3-s*.29-(s>4?.12:0),-u*Math.sin(l)),r.q.setFromAxisAngle(Q.set(0,1,0),g*l),r.k=e<c?.18:.001,r.h=(a?.17:.11)/.3/.18,r.d=.06/.16/.18,r.g=a?1:0},(()=>{let r=[[[0,.98,1.2,.18,1],[0,.68,1.5,.06,.3],[0,.52,1.1,.06,.3]],[[-.6,.45,.24,.3,.3],[-.2,.55,.24,.5,.3],[.2,.65,.24,.7,.3],[.6,.77,.24,.95,1],[0,.29,1.6,.03,.3]],[[-.4,.78,.9,.42,.25],[.5,.62,.6,.3,.25],[.15,1,.2,.2,1,Math.PI/4]]],_=(d,n,s,e)=>{d.k=n,d.h=s/.3/n,d.d=e/.16/n};return(d,n,s)=>{let e=n/10%1,a=1-V(I((e-.93)/.05)),c=V(I((e-.1)/.35)),l=V(I((e-.5)/.12))*a;if(w.setFromEuler(ct.set(.42,-.42+Math.sin(n*.2)*.12,0)),s.q.identity(),s.g=0,d===0)s.p.set(0,-.4,0),_(s,4.2,.1,1.5),s.g=.06;else if(d<5){let u=d-1;s.p.set(u%2?1.8:-1.8,-.4-.55,u<3?.55:-.55),_(s,.1,1,.1),s.g=.04}else if(d<17){let u=d-5,g=u>>1,p=u%2,v=[-1.2,0,1.2][g%3],S=g<3?1:-1;p?(s.p.set(v,-.4-.05,S*1.32),_(s,.55,.7,.08)):(s.p.set(v,-.4-.32,S*1.05),_(s,.55,.08,.5)),s.g=.08}else if(d===17)s.p.set(2.6,-.4-.32,0),_(s,.5,.08,.55),s.g=.1+.4*l;else if(d===18)s.p.set(2.88,-.4-.05,0),_(s,.08,.7,.55),s.g=.1+.4*l;else if(d===19)s.p.set(0,.75,-1.95),_(s,2.75,1.6,.05),s.g=0;else if(d===20)s.p.set(0,.75,-1.9),_(s,2.55,1.42,.04),s.g=.1;else if(d<26){let u=Math.max(0,n/10*3),g=Math.floor(u)%3,p=r[g][d-21];if(!p){s.k=.001;return}let v=V(I(u%1/.12));s.p.set(p[0],p[1],-1.85),s.q.setFromAxisAngle(R.set(0,0,1),p[5]||0),_(s,p[2]*v+.001,p[3]*v,.03),s.g=p[4]}else if(d<28){if(a<=.02){s.k=.001;return}let u=-1.7+3.6*c,g=-.4+.09;if(d===26)s.p.set(u,g,0),_(s,.6,.07,.8),s.g=.3;else{let p=l*Math.PI*.96,v=u-.3;s.p.set(v+Math.cos(p)*.3,g+.045+Math.sin(p)*.3,0),s.q.setFromAxisAngle(R.set(0,0,1),p),_(s,.6,.025,.82),s.g=1}}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(x,m,r,_)=>{let d=x%12,n=Math.floor(x/12),s=bt.findIndex(([S,T,U,W])=>d>=S&&d<T&&n>=U&&n<W),[e,a,c,l]=bt[s],u=1-V(I(_*1.7)),g=((e+a)/2-6)*.25,p=(10-(c+l)/2)*.17;r.q.setFromEuler(ct.set(0,(s-2.5)*.12*u,0)),r.p.set((d-5.5)*.25+g*(u*.8+.07),(9.5-n)*.17+p*(u*.8+.1),(s%3-1)*u*.7+(s===1?.12:0));let v=d===e||d===a-1||n===c||n===l-1;r.k=.235,r.h=.16/.3/.235,r.d=(v?.07:.04)/.16/.235,r.g=s===1||s===4&&n===c?1:s===0&&n>c+1&&n<l-1&&d>e&&d<a-1?.18:0},(()=>{let m=[[-.2,.18,.5,.07],[0,.05,.82,.05],[0,-.07,.82,.05],[-.05,-.19,.72,.05]],r=(_,d,n,s)=>{_.k=d,_.h=n/.3/d,_.d=s/.16/d};return(_,d,n)=>{let s=d/10%1,e=1-V(I((s-.92)/.06));if(w.setFromEuler(ct.set(.14,.28+Math.sin(d*.2)*.15,0)),n.q.identity(),n.g=0,e<=.02){n.k=.001;return}if(_<40){let a=Math.floor(_/5),c=_%5,l=a>>2,u=a%4,g=-1.65+u*1.1,p=l?-.05:.72;if(l===0){let v=.12+u*.08,S=V(I((s-v)/.14));if(c===0)n.p.set(g,p,0),r(n,1,.62,.04),n.g=.06+.06*S;else if(c===1){let T=m[0],U=T[0]*(1-S),W=T[1]*(1-S)+.02*S;n.p.set(g+U,p+W,.04),r(n,T[2]+(.5-T[2])*S,T[3]+(.26-T[3])*S,.05),n.g=.35+.65*S}else{let T=m[c-1],U=-1.2+(u*3+c-2)*.2,W=-1,q=g+T[0]+(U-g-T[0])*S,it=p+T[1]+(W-p-T[1])*S+Math.sin(S*Math.PI)*.35;n.p.set(q,it,.04+.2*Math.sin(S*Math.PI)),r(n,T[2]*(1-.75*S),T[3],.04),n.g=.3}}else{let v=.5+u*.06,S=V(I((s-v)/.14)),T=1-.6*S,U=g+(-1.05+u*.7-g)*S,W=p+(-1-p)*S,q=c?m[c-1]:[0,0,1,.62];n.p.set(U+q[0]*T,W+q[1]*T,(c?.04:0)+.15*Math.sin(S*Math.PI)),r(n,q[2]*T,q[3]*T,.04),n.g=c?.3:.05}}else if(_<43){let a=[[0,-1.12,3.4,.06,.9],[-1.68,-.98,.06,.32,.9],[1.68,-.98,.06,.32,.9]][_-40];n.p.set(a[0],a[1],0),r(n,a[2],a[3],a[4]),n.g=.2}else{n.k=.001;return}n.p.applyQuaternion(w),n.q.premultiply(w)}})(),(x,m,r,_)=>{if(r.q.identity(),x<160){let T=x%10,U=Math.floor(x/10),W=U%4===0?5:7+Math.floor(j[U*7]*3.99);r.p.set((T-4.5)*.26,(7.5-U)*.2,-.1),r.k=T<W?.23:.001,r.h=(U%4===0?.1:.07)/.3/.23,r.d=.04/.16/.23,r.g=0;return}let d=-.95,n=.05,s=-.3,e=-.75,a=1.3,c=1.25,l=Math.hypot(s-d,e-n),u=Math.hypot(a-s,c-e),g=(x-160+.5)/80*(l+u),p=V(I(_*2.2+.05))*(l+u),v=g<l,S=v?g/l:(g-l)/u;r.p.set(v?d+(s-d)*S:s+(a-s)*S,v?n+(e-n)*S:e+(c-e)*S,.35),r.q.setFromAxisAngle(R.set(0,0,1),v?Math.atan2(e-n,s-d):Math.atan2(c-e,a-s)),r.k=g<p?.075:.001,r.h=.24/.3/.075,r.d=.14/.16/.075,r.g=1},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=[-2.4,-.8,.8,2.4],n=(a,c,l,u,g,p,v)=>{r.p.set(a+(g%l-(l-1)/2)*p,c+(Math.floor(g/l)-(u-1)/2)*p,0),r.k=v?p*.9:.001,r.h=1/.3,r.d=.06/.16/r.k},s=(a,c,l,u,g,p)=>{let v=l-a,S=u-c,T=Math.hypot(v,S);r.p.set(a+v*g,c+S*g,-.03),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S,v)),r.k=p?T/6.5:.001,r.h=.025/.3/r.k,r.d=.025/.16/r.k},e=_*2.4+.25;if(x<20)n(0,1.8,5,4,x,.16,!0),r.g=1;else if(x<84){let a=x-20,c=Math.floor(a/16);n(d[c],.45,4,4,a%16,.14,e>.3),r.g=c===1?1:0}else if(x<192){let a=x-84,c=Math.floor(a/9),l=Math.floor(c/3);n(d[l]+(c%3-1)*.52,-.95,3,3,a%9,.12,e>1+c*.06),r.g=l===1&&c%3===0?1:0}else if(x<216){let a=x-192,c=Math.floor(a/6);s(0,1.5,d[c],.75,(a%6+.5)/6,e>.3),r.g=c===1?.6:0}else{let a=x-216,c=Math.floor(a/2),l=Math.floor(c/3);s(d[l],.17,d[l]+(c%3-1)*.52,-.77,(a%2+.5)/2,e>1+c*.06),r.g=l===1&&c%3===0?.6:0}},(x,m,r,_)=>{r.q.identity();let d=e=>-1.15+(e+2.4)/4.8*2.3+Math.sin(e*2.2)*.18+Math.sin(e*5.1)*.06;if(x<50){let e=x>=30,a=e?x-30:x;r.p.set(e?-2.55:-2.4+a*.165,e?-1.5+a*.15:-1.55,-.05),r.k=e?.03:.15,r.h=(e?.14:.03)/.3/r.k,r.d=.04/.16/r.k,r.g=0;return}let n=-2.4+V(I(_*1.8+.1))*4.8;if(x<230){let e=(x-50+.5)/180,a=-2.4+e*4.8,c=d(a),l=(d(a+.01)-c)/.01;r.p.set(a,c,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan(l)),r.k=a<n?.032*Math.hypot(1,l):.001,r.h=.06/.3/Math.max(r.k,.001),r.d=.06/.16/Math.max(r.k,.001),r.g=.15;return}let s=-2.4+(x-230+.5)/10*4.8;r.p.set(s,d(s),.03),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),r.k=s<n?.15:.001,r.h=1/.3,r.d=.1/.16/.15,r.g=1},(x,m,r,_)=>{let d=1-(x+.5)/B*2,n=x*2.39996+m*.08,s=Math.sqrt(1-d*d),e=V(I(_*1.6-j[x]*.3));R.set(Math.cos(n)*s,d,Math.sin(n)*s),K.set((j[x]-.5)*7,(j[(x*7+1)%B]-.5)*4.6,(j[(x*13+2)%B]-.5)*4),r.p.copy(K).lerp(R.clone().multiplyScalar(1.85),e),O.set(-R.z,0,R.x).normalize(),Q.crossVectors(R,O),ft(r.q,O,Q,R),r.q.slerp(w.setFromEuler(ct.set(j[x]*6,j[x*3%B]*6,0)),1-e),r.k=.28,r.h=1.15,r.d=.9,r.g=x%7===0?1:0},(()=>{let m=[[-2.3,.85],[2.3,.85],[-2.3,-.85],[2.3,-.85]],r=[.42,.14,-.14,-.42],_=[[[0,0,.95,.68,0,.08],[0,.27,.95,.1,0,.6]],[[0,.12,.34,.34,Math.PI/4,1],[0,-.2,.06,.34,0,.6]],[[0,0,.9,.7,0,.08],[0,.17,.66,.06,0,.35],[0,-.03,.66,.06,0,.35]],[[0,0,.8,.8,0,.08],[0,.14,.24,.24,0,.5],[0,-.17,.5,.06,0,.35]]],d=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.92)/.06)),l=V(I((a-.62)/.08));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(n===0)e.p.set(0,0,0),d(e,1.6,1.6,.06),e.g=.07+.08*l;else if(n===1)e.p.set(0,.68,.04),d(e,1.6,.14,.07),e.g=.9;else if(n<6)e.p.set(0,r[n-2],.02),d(e,1.3,.16,.04),e.g=.04;else if(n<16){let u=n-6,g=u<2?0:u<4?1:u<7?2:3,p=_[g][u-[0,2,4,7][g]];e.p.set(m[g][0]+p[0],m[g][1]+p[1],0),e.q.setFromAxisAngle(R.set(0,0,1),p[4]),d(e,p[2],p[3],.06),e.g=p[5]}else if(n<20){let u=n-16,g=V(I((a-.12-u*.1)/.13));if(g<=.01){e.k=.001;return}let p=m[u][0]*(1-g),v=m[u][1]+(r[u]-m[u][1])*g;e.p.set(p,v,.08+.4*Math.sin(g*Math.PI)),d(e,.55+.6*g,.13,.05),e.g=u===2?g<1?.15:.15+.85*l:.75}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(x,m,r,_)=>{let d=m*.9;if(r.g=0,x<120){let n=Math.floor(x/40),s=x%40/40*G,e=.8+n*.7;O.set(Math.cos(s),Math.sin(s),0),r.p.copy(O).multiplyScalar(e),ft(r.q,Q.set(-O.y,O.x,0),O.clone().negate(),R.set(0,0,1)),r.k=e*G/40*.8,r.h=.035/.3/r.k,r.d=.05/.16/r.k}else if(x<180){let n=x-120,s=n<24?0:(n-23)*.06,e=d-s,a=n<24?.092:2.2;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(n<24?.1+n*.092:1.15).setZ(.02),ft(r.q,O,Q.set(-O.y,O.x,0),R.set(0,0,1)),r.k=a,r.h=(n<24?.06:.025)/.3/a,r.d=.03/.16/a,r.g=n<24?1:I(.6-s*.9)}else{let n=x-180,s=j[n*3%B]*G,e=.35+j[(n*5+1)%B]*1.8,a=((d-s)%G+G)%G;r.p.set(Math.cos(s)*e,Math.sin(s)*e,.05+I(1-a/2)*.15),r.q.identity(),r.k=n<18+_*42?.13:.001,r.h=1/.3,r.d=.1/.16/.13,r.g=I(1-a/2.2)}},(x,m,r,_)=>{if(x<96){let l=x%12,u=Math.floor(x/12);r.q.identity(),r.p.set((l-5.5)*.38,-2,(u-3.5)*.38),r.k=.34,r.h=.06/.3/.34,r.d=.34/.16/.34,r.g=(l+u)%7===3?.7:0;return}let d=x-96,n=Math.floor(d/3),s=d%3,e=n*.3+m*.4,a=n<_*64+10,c=-1.8+n*.082;if(r.q.setFromAxisAngle(Q.set(0,1,0),-e),s<2){let l=s?-1:1;r.p.set(Math.cos(e)*.62*l,c,Math.sin(e)*.62*l),r.k=a?.22:.001,r.h=.08/.3/.22,r.d=.14/.16/.22,r.g=s?0:1}else r.p.set(0,c,0),r.k=a?1.15:.001,r.h=.025/.3/1.15,r.d=.025/.16/1.15,r.g=.2},(x,m,r)=>{r.q.identity(),r.g=0;let _=(l,u,g,p,v,S)=>{r.p.set(l,u,g),r.k=p,r.h=v/.3/p,r.d=S/.16/p},d=x<120?-.8:.8,n=x%120;if(n<4){n<2?_(d+(n?.72:-.72),0,0,.07,3.75,.62):_(d,n===2?1.85:-1.85,0,1.51,.07,.62);return}let s=n-4,e=Math.floor(s/11),a=s%11,c=1.53-e*.34;if(e>9){r.k=.001;return}if(a===0)_(d,c,0,1.34,.29,.5);else if(a<7)_(d-.58+(a-1)*.09,c,.26,.06,.16,.03);else{let l=j[(x*7+a)%B],u=Math.sin(m*(1.5+l*3)+l*20)>.2-l*.6;_(d+.2+(a-7)*.13,c,.27,.07,.07,.04),r.g=u?1:.08}},(x,m,r,_)=>{let d=Math.floor(x/20),n=x%20,s=(d*7+3)%20,e=m*.7%12,a=d===Math.floor(e)&&n===s;r.q.identity(),r.p.set(-2.25+d%4*1.5+(n%5-2)*.25,1.3-Math.floor(d/4)*1.3-(Math.floor(n/5)-1.5)*.25,n===s?.08+(a?.25:0):0),r.k=.21,r.h=.21/.3/.21,r.d=(n===s?.14:.07)/.16/.21,r.g=n===s?d<e?.55:1:d<e?.12:0},(x,m,r)=>{let _=m*.15,d=[.45,.87+_],n=(p,v,S)=>K.set(Math.cos(p)*Math.cos(v)*S,Math.sin(p)*S,Math.cos(p)*Math.sin(v)*S);if(x<200){let p=1-(x+.5)/200*2,v=Math.asin(p),S=x*2.39996+_;n(v,S,1.8),r.p.copy(K),R.copy(K).normalize(),O.set(-R.z,0,R.x).normalize(),Q.crossVectors(R,O),ft(r.q,O,Q,R);let T=n(d[0],d[1],1).clone(),U=R.dot(T);r.k=.26,r.h=1/.3,r.d=.05/.16/.26,r.g=U>.96?1:U>.9?.35:0;return}let s=x-200,e=Math.floor(s/10),a=(s%10+.5)/10,c=[[.9,-.5],[-.3,1.9],[.15,-1.2],[-.6,.4]][e],l=(m*.35+e*.27)%1.4/1,u=n(d[0],d[1],1).clone(),g=n(d[0]+c[0],d[1]+c[1],1).clone();r.p.copy(u.lerp(g,a).normalize().multiplyScalar(1.85+Math.sin(a*Math.PI)*.55)),r.q.identity(),r.k=a<l?.1:.001,r.h=1/.3,r.d=.1/.16/.1,r.g=1},(x,m,r,_)=>{r.g=0;let d=(S,T,U,W,q,it)=>{r.p.set(S,T,U),r.k=W,r.h=q/.3/W,r.d=it/.16/W};if(r.q.identity(),x<25){d((x%5-2)*.4,-1.6,(Math.floor(x/5)-2)*.4,.38,.05,.38);return}if(x<85){let S=x-25,T=Math.floor(S/15),U=S%15%5,W=Math.floor(S%15/5),q=(U-2)*.4,it=-1.4+W*.4;T<2?d(q,it,T?-1:1,.38,.38,.05):(r.q.setFromAxisAngle(Q.set(0,1,0),Math.PI/2),d(T===2?-1:1,it,q,.38,.38,.05)),r.g=W===2&&T===0?.25:0;return}let n=V(I(_*1.6))*1.95;if(x<110){let S=x-85,T=(S%5-2)*.4,U=(Math.floor(S/5)+.5)*.4;r.q.setFromAxisAngle(O.set(1,0,0),-n),d(T,-.4+U*Math.sin(n),-1+U*Math.cos(n),.38,.05,.38);return}let s=V(I(_*1.6-.35)),e=x-110,a=[[-.55,0,.42,.42,.42,1],[.05,.25,.62,.82,.05,0],[.32,.12,.62,.82,.05,0],[.6,-.1,.3,.3,.3,1],[-.05,-.3,.9,.12,.12,1]];if(e>=a.length){r.k=.001;return}let[c,l,u,g,p,v]=a[e];r.q.setFromAxisAngle(Q.set(0,1,0),Math.sin(m*.6+e)*.25),d(c,-1.2+s*(1.9+e*.12)+Math.sin(m*1.1+e*1.7)*.05*s,l,u,g,p),r.g=v},(x,m,r,_)=>{let d=Math.floor(x/24),n=x%24,s=(d+m*(.7+_*1.2))%10,e=n/24*G+d*.13,a=-8+s*.95,c=I(s*.8)*I((10-s)*1.5);r.p.set(Math.cos(e)*1.6,Math.sin(e)*1.6,a),ft(r.q,O.set(0,0,1),Q.set(-Math.sin(e),Math.cos(e),0),R.set(-Math.cos(e),-Math.sin(e),0)),r.k=.7*c+5e-4,r.h=.3/.3/.7,r.d=.05/.16/.7,r.g=n%6===d%6?c:0},(x,m,r)=>{r.q.identity(),r.g=0;let _=(a,c,l,u,g,p)=>{r.p.set(a,c,l),r.k=u,r.h=g/.3/u,r.d=p/.16/u},d=(m*.16+.62)%1,n=V(I((d-.35)/.2))*(1-V(I((d-.9)/.1)));if(x<84){_((x%12-5.5)*.3,(Math.floor(x/12)-3)*.3,0,.28,.28,.06);return}if(x<120){let a=x-84,c=0;for(;a>=11-c*2;)a-=11-c*2,c++;let l=(a-(10-c*2)/2)*.3,u=(c+.5)*.3,g=Math.PI*.78*(1-n);r.q.setFromAxisAngle(O.set(1,0,0),g),_(l,1.05-u*Math.cos(g),.12-u*Math.sin(g),.28,.28,.05),r.g=c===5?.4:0;return}let s=V(I(d/.32)),e=2.4-s*2.4;if(x===120){_(0,e,-.12,3.1,1.85,.03),r.g=.1;return}if(x<133){let a=x-121;_(-.2+a%2*1.35-(a%2?.35:0),e+.6-Math.floor(a/2)*.22,-.09,a%2?.7:1.9,.07,.02);return}if(x===133){let a=V(I((d-.55)/.08))*(1-V(I((d-.88)/.04)));r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),_(0,-.72,.22,.42*a+5e-4,.42*a+5e-4,.12*a+5e-4),r.g=1;return}r.k=.001},(x,m,r,_)=>{if(r.g=0,x<40){let g=x/40*7.2,p=1.6,v=2,S,T;g<p?(S=1,T=-.8+g):g<p+v?(T=.8,S=1-(g-p)):g<2*p+v?(S=-1,T=.8-(g-p-v)):(T=-.8,S=-1+(g-2*p-v)),r.p.set(0,S,T),r.q.identity(),r.k=.08,r.h=.17/.3/.08,r.d=.17/.16/.08,r.g=.7;return}let d=x-40,n=(j[d]+m*.1)%1,s=-2.9+n*5.8,e=d%4===0,a=(j[(d*7+3)%B]-.5)*1.5,c=(j[(d*13+5)%B]-.5)*1.2,l=!e&&s>0?s*s*.9:0,u=I(n*12)*I((1-n)*12)*(l?I(1-l/2.5):1);r.p.set(s,a*(e&&s>0?1-I(s/2.4)*.6:1)-l,c*(e&&s>0?1-I(s/2.4)*.6:1)),r.q.setFromAxisAngle(R.set(0,0,1),l?-l*.6:0),r.k=.3*u+5e-4,r.h=.2/.3/.3,r.d=.03/.16/.3,r.g=e?1:0},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(n,s,e,a,c,l)=>{r.p.set(n,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(x<120){let n=Math.floor(x/5),s=x%5,e=(n%6-2.5)*.66,a=(1.5-Math.floor(n/6))*.66;s===0?d(e,a,-.25,.62,.62,.03):s<3?d(e,a+(s===1?.31:-.31),0,.64,.03,.5):d(e+(s===3?-.31:.31),a,0,.03,.64,.5),r.g=(n===0||n===9||n===17)&&s===1?.8:0;return}if(x<144){let n=x-120,s=(n%6-2.5)*.66,e=(1.5-Math.floor(n/6))*.66,a=n*7%24,c=V(I(_*1.7*24/20-a/20));r.q.setFromAxisAngle(O.set(1,0,0),-.25*c),d(s,e-.12,1.1-c*1.05,c>.02?.46:.001,.3,.03),r.g=n===0||n===9||n===17?1:.2;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=I(_*1.25)*64,n=(l,u,g)=>{r.p.set(l+(u%4-1.5)*.4,(Math.floor(u/16)-1.5)*.4,(Math.floor(u/4)%4-1.5)*.4),r.k=g?.34:.001,r.h=1/.3,r.d=.34/.16/.34};if(x<64){n(-1.9,63-x,63-x>=d),r.g=0;return}if(x<128){n(1.9,x-64,x-64<d),r.g=(x-64)%9===0?.8:0;return}let s=x-128,e=(s/112+m*.25)%1,a=-1.9+e*3.8,c=d>.5&&d<63.5;r.p.set(a,.9+Math.sin(e*Math.PI)*1.1,Math.sin(e*G*2+s)*.08),r.k=c?.11*Math.sin(e*Math.PI)+5e-4:.001,r.h=1/.3,r.d=.11/.16/.11,r.g=1},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(n,s,e,a,c,l)=>{r.p.set(n,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(x<15){let n=Math.floor(x/5),s=x%5,e=(n-1)*1.1;s<2?d(e,s?-1.12:1.12,0,1.04,.04,1):s<4?d(e+(s===2?-.51:.51),0,0,.04,2.28,1):d(e,0,-.5,1,2.24,.04);return}if(x<75){let n=x-15,s=Math.floor(n/5),e=n%5,a=s%3,c=Math.floor(s/3),l=(a-1)*1.1,u=.825-c*.55,g=s===4,p=g?V(I(_*1.6))*.95:0;e===0?d(l,u,.5+p,.96,.5,.05):e===1?(d(l,u+.08,.56+p,.3,.05,.06),r.g=g?1:.45):e===2?d(l,u-.22,p,g?.9:.001,.03,.95):d(l+(e===3?-.45:.45),u-.1,p,g?.03:.001,.25,.95);return}if(x<83){let n=x-75,s=V(I(_*1.6))*.95;d(0,.275-.05+(n===3?.06:0),s-.38+n*.1,.8,.34,.02),r.g=n===3?1:.15;return}r.k=.001},(x,m,r)=>{if(x<220){let n=x%5,s=Math.floor(x/5),e=[[-1.35,-.05,0,.85],[-.45,.35,.1,1.1],[.6,.28,-.05,1],[1.45,-.1,0,.72],[.1,-.3,.25,.9]][n],a=1-(s+.5)/44*2,c=s*2.39996,l=Math.sqrt(1-a*a),u=e[3]*(.82+j[x]*.22)*(1+Math.sin(m*.7+n)*.03);r.p.set(e[0]+Math.cos(c)*l*u,Math.max(e[1]+a*u*.8,-.65)+Math.sin(m*.6+n)*.05,e[2]+Math.sin(c)*l*u),r.q.setFromEuler(ct.set(j[x]*6+m*.1,j[x*3%B]*6,0)),r.k=.22*(.8+j[x*5%B]*.45),r.h=1/.3,r.d=1/.16,r.g=x%9===0?1:0;return}let _=x-220,d=(m*.45+j[_+30])%1;r.q.identity(),r.p.set(-1.6+_*.17,-.75-d*1.5,(j[_+60]-.5)*.6),r.k=.03,r.h=.22*I((1-d)*4)/.3/.03+.01,r.d=.03/.16/.03,r.g=1},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(n,s,e,a)=>{r.p.set(n,s,e),r.k=a,r.h=1/.3,r.d=1/.16};if(x<160){d(-1.5+(x%8-3.5)*.22,(Math.floor(x/8)%5-2)*.22,(Math.floor(x/40)-1.5)*.22,.18);return}if(x<224){let n=x-160,s=V(I(_*1.6)),e=n%4-1.5,a=Math.floor(n/16)-1.5,c=Math.floor(n/4)%4-1.5;K.set(-.6+e*.22,a*.22,c*.22),Q.set(1.35+e*.36,a*.36+Math.sin(m*.8)*.05*s,c*.36),r.p.copy(K).lerp(Q,s),r.p.y+=Math.sin(s*Math.PI)*.6,r.k=.18+s*.14,r.h=1/.3,r.d=1/.16,r.g=s*(n%5===0?1:.15);return}r.k=.001},(x,m,r)=>{if(r.g=0,x<27){r.q.setFromAxisAngle(Q.set(0,1,0),m*.2),r.p.set((x%3-1)*.36,(Math.floor(x/9)-1)*.36,(Math.floor(x/3)%3-1)*.36).applyQuaternion(r.q),r.k=.32,r.h=1/.3,r.d=1/.16,r.g=x===13?1:.1;return}let _=x-27,d=Math.floor(_/48),n=_%48,s=1.45+d*.22;if(d>3){r.k=.001;return}let e=[[1.2,.3],[.4,1.1],[-.9,.6],[.2,-.4]][d];if(w.setFromEuler(ct.set(e[0],e[1]+m*.05,0)),n<40){let l=n/40*G;r.p.set(Math.cos(l)*s,Math.sin(l)*s,0).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),l+Math.PI/2)),r.k=.18,r.h=.06/.3/.18,r.d=.06/.16/.18,r.g=.3;return}let a=n-40,c=m*(.35+d*.12)+d*1.6;r.p.set(Math.cos(c)*s+(a%2-.5)*.17,Math.sin(c)*s+(Math.floor(a/2)%2-.5)*.17,(Math.floor(a/4)-.5)*.17).applyQuaternion(w),r.q.copy(w),r.k=.15,r.h=1/.3,r.d=1/.16,r.g=1},(x,m,r,_)=>{let d=Math.floor(x/6),n=x%6;if(r.q.identity(),d>35){r.k=.001;return}let s=1.2+j[d]*1.6+V(I(_*1.5))*(1.4+j[d+40]*1.8)+Math.sin(m*.8+d)*.12,e=I(s-n);r.p.set((d%6-2.5)*.44,-1.3+n*.44,(Math.floor(d/6)-2.5)*.44),r.k=.38*e+5e-4,r.h=1/.3,r.d=1/.16,r.g=s-n>0&&s-n<=1?1:0},(x,m,r,_)=>{if(r.g=0,x<156){let d=x<72?0:x<120?1:2,n=x-[0,72,120][d],s=[6,4,3][d],e=Math.floor(n/s),a=(n%s+.5)/s*2-1,c=[1.6,1.1,.68][d]*(1+(1-V(I(_*1.5)))*.35),l=Math.floor(e/4),u=e&1?1:-1,g=e&2?1:-1,p=[0,0,0],v=[0,1,2].filter(T=>T!==l);p[l]=a*c,p[v[0]]=u*c,p[v[1]]=g*c;let S=d===1?-1:1;w.setFromEuler(ct.set(.5+m*.12*S,m*.17*S+d,0)),r.p.set(p[0],p[1],p[2]).applyQuaternion(w),l===0?Vt.identity():l===1?Vt.setFromAxisAngle(R.set(0,0,1),Math.PI/2):Vt.setFromAxisAngle(Q.set(0,1,0),-Math.PI/2),r.q.copy(w).multiply(Vt),r.k=2*c/s*.78,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=d===2?.35:0;return}if(x<183){let d=x-156;r.q.setFromAxisAngle(Q.set(0,1,0),-m*.3),r.p.set((d%3-1)*.23,(Math.floor(d/9)-1)*.23,(Math.floor(d/3)%3-1)*.23).applyQuaternion(r.q),r.k=.21,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(x,m,r)=>{r.q.identity(),r.g=0;let _=-2.7+m*.45%1.25/1*5.4;if(x<192){let n=(x%16-7.5)*.3,s=(Math.floor(x/16)-5.5)*.3,e=j[x*17%B]<.075&&n<_,a=I(1-Math.abs(n-_)/.35);r.p.set(n,s,e?.16:a*.08),r.k=.27,r.h=1/.3,r.d=(e?.12:.06)/.16/.27,r.g=e?1:a*.25;return}let d=x-192;if(d>=26){r.k=.001;return}r.p.set(_,-1.85+d*.148,.2),r.k=.05,r.h=.13/.3/.05,r.d=.05/.16/.05,r.g=1},(x,m,r)=>{r.q.identity(),r.g=0;let _=[16,29,51,66,80,94],d=p=>[(p%12-5.5)*.34,(Math.floor(p/12)-4)*.34];if(x<108){let[p,v]=d(x);r.p.set(p,v,0),r.k=_.includes(x)?.001:.32,r.h=1/.3,r.d=.14/.16/.32;return}let n=x-108,s=(j[n]+m*.22)%1,e=n%5===0,a,c;e?[a,c]=d(_[Math.floor(n/5)%6]):(a=(j[(n*7+1)%B]-.5)*3.8,c=(j[(n*11+2)%B]-.5)*2.8);let l=2.8-s*5,u=e?l:Math.max(l,.16),g=I(s*10)*I(e?(1-s)*10:1-(.16-l)*2.5);r.p.set(a,c,u),r.k=(e?.13:.09)*g+5e-4,r.h=1/.3,r.d=(e?.35:.09)/.16/(e?.13:.09),r.g=e?1:0},(x,m,r,_)=>{r.q.setFromAxisAngle(Q.set(0,1,0),m*.08),r.g=0;let d=.32+V(I(_*1.5))*.5;if(x<144){let n=Math.floor(x/36),s=x%36,e=s===(n*13+7)%36;r.p.set((s%6-2.5)*.4,(n-1.5)*d+(e?.08:0),(Math.floor(s/6)-2.5)*.4).applyQuaternion(r.q),r.k=.36,r.h=(e?.1:.05)/.3/.36,r.d=.36/.16/.36,r.g=e?1:n===3?.08:0;return}if(x<148){let n=x-144;r.p.set((n%2?1:-1)*1.22,0,(n>1?1:-1)*1.22).applyQuaternion(r.q),r.k=.04,r.h=(d*3+.3)/.3/.04,r.d=.04/.16/.04,r.g=.5;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(v,S,T,U,W,q)=>{r.p.set(v,S,T),r.k=U,r.h=W/.3/U,r.d=q/.16/U};if(x===0){r.k=.001;return}let n=x-1,s=Math.floor(n/16),e=n%16;if(s>7){r.k=.001;return}let a=[5,2,7,0,4,1,6,3][s],c=V(I(_*1.6-s*.04)),u=1.45-(a+(s-a)*c)*.41,g=Math.sin(c*Math.PI)*.25*Math.sign(s-a);if(e===0){d(-1.8,u,g+.04,.32,.32,.14),r.g=s<2?1:s<4?.45:.05;return}let p=14-s*1.3;d(-1.48+e*.22,u,g,e<=p?.2:.001,.2,.08),r.g=s<2&&e<3?.5:0},(x,m,r,_)=>{let d=m*.06,n=V(I(_*1.6+.2));if(r.g=0,r.q.setFromAxisAngle(Q.set(0,1,0),d),x<140){let l=(x%14-6.5)*.38,u=(Math.floor(x/14)-4.5)*.38,g=Math.hypot(l,u)<1.5;r.p.set(l,-.8+(g?.06:0),u).applyQuaternion(r.q),r.k=g?.34:.2,r.h=(g?.06:.03)/.3/r.k,r.d=1/.16,r.g=g&&j[x*3%B]<.18?1:g?.12:0;return}let s=x-140,e=s<40,a=((e?s:s-40)+(e?0:.5))/40*G,c=1.65;if(s>=80){r.k=.001;return}K.set(Math.cos(a)*c,0,Math.sin(a)*c),e?(r.p.set(K.x,-.75+.42*n,K.z).applyQuaternion(r.q),r.k=.06,r.h=(.84*n+.001)/.3/.06,r.d=.06/.16/.06,r.g=.35):(r.p.set(K.x,-.75+.8*n,K.z).applyQuaternion(r.q),r.q.multiply(Vt.setFromAxisAngle(Q.set(0,1,0),-a+Math.PI/2)),r.k=G*c/40,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=1)},(x,m,r)=>{r.g=0;let _=(n,s,e,a,c,l)=>{r.p.set(Math.cos(n)*s,Math.sin(n)*s,c),r.q.setFromAxisAngle(R.set(0,0,1),n+Math.PI/2),r.k=G*s/l*.86,r.h=e/.3/r.k,r.d=a/.16/r.k};if(x<96){let n=[[.55,10],[1,20],[1.45,30],[1.85,36]],s=x,e=0;for(;s>=n[e][1];)s-=n[e][1],e++;let[a,c]=n[e],l=(e%2?-1:1)*m*.05;_(s/c*G+l,a,.38,.14,.12-e*.03,c),r.g=e===2&&s%5===0?.45:0;return}if(x<136){_((x-96)/40*G,2.2,.3,.4,-.05,40),r.g=.1;return}let d=I(Math.sin(m*.7)*2+.5);if(x<144){let n=(x-136)/8*G+Math.PI/8,s=1.9+d*.28;r.p.set(Math.cos(n)*s,Math.sin(n)*s,.02),r.q.setFromAxisAngle(R.set(0,0,1),n),r.k=.5,r.h=.16/.3/.5,r.d=.16/.16/.5,r.g=1;return}if(x<147){let n=(x-144)/3*G+d*1.2;r.p.set(Math.cos(n)*.32,Math.sin(n)*.32,.3),r.q.setFromAxisAngle(R.set(0,0,1),n),r.k=.64,r.h=.09/.3/.64,r.d=.09/.16/.64,r.g=.8;return}if(x===147){r.q.identity(),r.p.set(0,0,.32),r.k=.26,r.h=1/.3,r.d=.2/.16/.26,r.g=1;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(c,l,u,g,p,v)=>{r.p.set(c,l,u),r.k=g,r.h=p/.3/g,r.d=v/.16/g},n=x>=35&&x<70||x>=75&&x<80||x===81,s=n?V(I(_*1.5)):0,e=c=>{r.p.x+=(j[c%B]-.5)*1.3*s,r.p.y-=s*s*(.6+j[c*7%B]*1.4),r.p.z+=j[c*3%B]*s*.8,r.q.setFromEuler(ct.set(j[c*5%B]*3*s,j[c*11%B]*3*s,j[c*13%B]*2*s))},a=Math.sin(m*.7)*.04;if(x<70){let c=x%35;d((n?.9:-.9)+(c%5-2)*.27,.8-Math.floor(c/5)*.27+a,0,.25,.25,.04),n&&e(x);return}if(x<80){let c=x%5;d((n?.9:-.9)-.12+(c===0?-.1:0),.62-c*.32+a,.05,c===0?.6:.95-c%2*.3,.07,.03),r.g=c===0?.3:0,n&&e(x);return}if(x<82){d((n?.9:-.9)+.36,-.75+a,.08,.3,.3,.1),r.g=n?1-s:1,n?e(x):r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+m*.3);return}r.k=.001},(x,m,r)=>{r.q.identity(),r.g=0;let _=(n,s,e,a,c,l)=>{r.p.set(n,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a},d=m*.85%10;if(x===0){_(0,0,0,2.5,3.8,.14);return}if(x===1){_(0,1.7,.09,.5,.06,.03),r.g=.2;return}if(x<10){_(-.84+(x-2)*.24,1.1,.1,.16,.16,.08),r.g=.25;return}if(x<100){let n=x-10,s=Math.floor(n/15),e=n%3,a=Math.floor(n%15/3),l=[[5,5,7,1,1],[7,5,7,5,7],[7,1,7,4,7],[7,5,7,1,7],[2,6,2,2,7],[7,4,7,5,7]][s][a]>>2-e&1,u=d>s*.45+.4;_(-.95+s*.36+(s>2?.1:0)+(e-1)*.105,.45-a*.105,.11,l&&u?.1:.001,.1,.08),r.g=1;return}if(x<102){let n=d>3.4?V(I((d-3.4)*3)):0,s=x===101;r.q.setFromAxisAngle(R.set(0,0,1),s?Math.PI/4:-Math.PI/4),_(s?.16:-.28,s?-.75:-.9,.12,(s?.9:.45)*n+5e-4,.14,.1),r.g=1;return}r.k=.001},(x,m,r,_)=>{r.g=0;let d=V(I(_*1.5)),n=s=>{let e=s<8?0:s<22?1:2,a=s-[0,8,22][e],c=[8,14,20][e],l=a/c*G+m*.08*(e%2?-1:1),u=.85+e*.6,g=(j[s*7%B]-.5)*4.6,p=(j[(s*13+1)%B]-.5)*3.4;return[g+(Math.cos(l)*u-g)*d,p+(Math.sin(l)*u-p)*d,l,u,c,e,a]};if(x<84){let s=Math.floor(x/2),e=x%2,[a,c,l]=n(s);r.q.setFromAxisAngle(Q.set(0,1,0),-l),r.p.set(a,e?-.2:-.62,c),r.k=e?.2:.3,r.h=(e?.2:.46)/.3/r.k,r.d=(e?.2:.18)/.16/r.k,r.g=e&&s<8?1:0;return}if(x<126){let s=x-84,[e,a,c,l,u,g,p]=n(s),v=[0,8,22][g]+(p+1)%u,[S,T]=n(v),U=Math.hypot(S-e,T-a),W=I((d-.75)*4);r.p.set((e+S)/2,-.5,(a+T)/2),r.q.setFromAxisAngle(Q.set(0,1,0),-Math.atan2(T-a,S-e)),r.k=U*.7*W+5e-4,r.h=.04/.3/Math.max(r.k,.01),r.d=.04/.16/Math.max(r.k,.01),r.g=1;return}if(x<153){let s=x-126;r.q.setFromAxisAngle(Q.set(0,1,0),m*.3),r.p.set((s%3-1)*.2,-.45+(Math.floor(s/9)-1)*.2,(Math.floor(s/3)%3-1)*.2).applyQuaternion(r.q),r.k=.18,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(S,T,U,W,q,it)=>{r.p.set(S,T,U),r.k=W,r.h=q/.3/W,r.d=it/.16/W},n=V(I(_*1.6)),s=.9*(1-n);if(x<3){x<2?d(x?1:-1,0,0,.14,2.14,.4):d(0,1.02,0,2.14,.14,.4),r.g=.6;return}if(x<39){let S=x-3,T=S<18?-1:1,U=S%18,W=U%3,q=Math.floor(U/3),it=W===2;d(T*(.15+(2-W)*.3+s),-.75+q*.3,.02,.28,.28,.08),r.g=it?.8:0;return}if(x<81){let S=x-39,T=S<21?-1:1,U=S%21;d(T*(1.4+U%3*.32),-.9+Math.floor(U/3)*.32,-.05,.3,.3,.2);return}let e=x-81,a=(j[e]+m*.2)%1,c=(j[(e*7+1)%B]-.5)*1.6,l=(j[(e*11+3)%B]-.5)*1.6,u=-3+a*5.2,g=Math.abs(c)>s-.05,p=g&&u>-.15?-.15-(u+.15)*.7:u,v=I(a*10)*I((1-a)*10)*(g&&u>-.15?I(1-(u+.15)*.8):1);d(c,l,p,.1*v+5e-4,.1*v+5e-4,.1*v+5e-4)},(x,m,r)=>{let _=x%6,d=Math.floor(x/36),n=Math.floor(x/6)%6,s=_>=3&&d>=3&&n>=3,e=m*.22%1,a=s?V(I((e-.08)/.12))*(1-V(I((e-.5)/.3))):0;w.setFromEuler(ct.set(.35,m*.15,0)),K.set((_-2.5)*.42,(d-2.5)*.42,(n-2.5)*.42),a&&K.add(Q.copy(K).normalize().multiplyScalar(a*(1.3+j[x]*1.2)).add(O.set(j[x*7%B]-.5,j[x*3%B]-.5,j[x*5%B]-.5).multiplyScalar(a*1.2))),r.p.copy(K).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromEuler(ct.set(j[x]*5*a,j[x*9%B]*5*a,0))),r.k=.38,r.h=1/.3,r.d=1/.16,r.g=s?1-a*.6:0},(x,m,r)=>{if(r.q.identity(),r.g=0,x<55){let c=0,l=x;for(;l>c;)l-=c+1,c++;let u=(l-c/2)*.3,g=l===0||l===c||c===9,p=Math.abs(u)<.16&&c>=3&&c<=6||Math.abs(u)<.16&&c===8;r.p.set(u,1.35-c*.3,p?.14:g?.06:0),r.k=.28,r.h=1/.3,r.d=(p?.2:.08)/.16/.28,r.g=p?0:g?1:.75;return}let _=x-55,d=Math.floor(_/40);if(d>2){r.k=.001;return}let n=(m*.35+d/3)%1,s=_%40/40*G,e=1.5+n*1.8,a=I((1-n)*2)*I(n*8);r.p.set(Math.cos(s)*e,.05+Math.sin(s)*e,-.25),r.q.setFromAxisAngle(R.set(0,0,1),s+Math.PI/2),r.k=G*e/40*.6*a+5e-4,r.h=.06/.3/Math.max(r.k,.01),r.d=.04/.16/Math.max(r.k,.01),r.g=.8*a},(x,m,r)=>{r.g=0;let _=-.9,d=1.9,n=s=>{let e=.15+j[s+100]*.8,a=s*2.39996+.7,c=Math.sqrt(1-e*e),l=(m*.4+j[s+140])%1;return[Math.cos(a)*c,e,Math.sin(a)*c,l]};if(x<180){let s=(x+.5)/180,e=x*2.39996,a=Math.sqrt(1-s*s);R.set(Math.cos(e)*a,s,Math.sin(e)*a),r.p.copy(R).multiplyScalar(d).setY(_+s*d),O.set(-R.z,0,R.x).normalize(),Q.crossVectors(R,O),ft(r.q,O,Q,R);let c=0;for(let l=0;l<30;l++){let[u,g,p,v]=n(l);v>.82&&(c=Math.max(c,I(1-(1-(u*R.x+g*R.y+p*R.z))/.03)*(1-(v-.82)/.18)))}r.k=.3,r.h=1/.3,r.d=.04/.16/.3,r.g=.04+c;return}if(x<207){let s=x-180;r.q.identity(),r.p.set((s%3-1)*.3,_+.15+Math.floor(s/9)*.3,(Math.floor(s/3)%3-1)*.3),r.k=.26,r.h=1/.3,r.d=1/.16,r.g=Math.floor(s/9)===2?1:.1;return}if(x<237){let[s,e,a,c]=n(x-207),l=3.6-c*1.65;r.q.identity(),r.p.set(s*l,_+e*l,a*l),r.k=.12*I(c*8)+5e-4,r.h=1/.3,r.d=1/.16;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=-2.8+I(_*1.05)*5.6,n=s=>[(s%14-6.5)*.36,(Math.floor(s/14)-4.5)*.36];if(x<140){let[s,e]=n(x);r.p.set(s,e,0),r.k=.34,r.h=1/.3,r.d=.1/.16/.34,r.g=s<d?.06:0;return}if(x<158){let s=x-140,e=Math.floor(j[(s*31+7)%B]*140),[a,c]=n(e),l=I((d-a)*1.6);r.p.set(a+l*.4,c-l*l*1.8,.2+l*.8),r.q.setFromEuler(ct.set(.4+l*3,.5+j[s]*.6,.3+l*2)),r.k=.3*(1-l)+5e-4,r.h=1/.3,r.d=.3/.16/.3,r.g=1;return}if(x<182){let s=x-158;r.p.set(d,-1.85+s*.16,.25),r.k=.06,r.h=.14/.3/.06,r.d=.06/.16/.06,r.g=1;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(s,e,a,c,l,u)=>{r.p.set(s,e,a),r.k=c,r.h=l/.3/c,r.d=u/.16/c},n=V(I(_*1.6));if(x<40){let s=x%20;d(-2.66+s*.28,-.82,x<20?.15:.55,s<20?.27:.001,.03,.38),r.g=s%4===0?.15:.03;return}if(x===40){d(.25,-.5,-.45,.14,.62,.14),r.g=.3;return}if(x===41){d(.25,-.62,1.25,.08,.38,.08);return}if(x<52){let s=x-42,e=n*1.35,a=.1+s*.17;r.q.setFromAxisAngle(O.set(1,0,0),-e),d(.25,-.22+Math.sin(e)*a,-.45+Math.cos(e)*a,.08,.08,.16),r.g=s%2?1:0;return}if(x<68){let s=x-52,e=Math.floor(s/2),a=s%2,c=-.75-e*.88,l=(m*.7+e*.75)%6-3,u=c+(l-c)*n,g=I((u+2.8)*3)*I((2.8-u)*3);a?d(u-.05,-.38,.35,.38*g+5e-4,.18,.34):d(u,-.6,.35,.72*g+5e-4,.22,.4),r.g=a?.2:e%3===0?.7:.08;return}r.k=.001},(x,m,r)=>{r.g=0;let _=(d,n,s,e,a,c)=>{r.p.set(Math.cos(d)*n,Math.sin(d)*n,c),r.q.setFromAxisAngle(R.set(0,0,1),d),r.k=s,r.h=e/.3/s,r.d=a/.16/s};if(x<48){let d=x/48*G;_(d+Math.PI/2,0,0,0,0,0),r.p.set(Math.cos(d)*1.95,Math.sin(d)*1.95,0),r.k=G*1.95/48*.86,r.h=.2/.3/r.k,r.d=.18/.16/r.k,r.g=.1;return}if(x<64){let d=x-48,n=d%4===0;_(d/16*G,n?1.6:1.68,n?.3:.14,.05,.06,.04),r.g=n?.7:0;return}if(x<96){let d=x-64,n=Math.floor(d/8),s=d%8;_(n/4*G+Math.PI/2,.22+s*.16,.15,.4*(1-s/8)+.04,.07,-.02),r.g=n===0?.25:0;return}if(x<110){let d=m*.35%5,n=.9+Math.sin(m*2.4)*Math.exp(-d*1.1)*1.4,s=x-96,e=-1.3+s*.2;_(n,e,.19,.2*(1-Math.abs(e)/1.45)+.04,.06,.16),r.g=e>0?1:.05;return}if(x===110){r.q.identity(),r.p.set(0,0,.22),r.k=.22,r.h=1/.3,r.d=.14/.16/.22,r.g=1;return}r.k=.001},(x,m,r,_)=>{let d=Math.floor(x/24),n=x%24,s=V(I(_*1.5)),e=u=>{let g=Math.sin(u*Math.PI),p=(d-3.5)*.36,v=p+(Math.sin(u*7+d*1.3+m*.4)*.9+Math.sin(u*13+d*2.1)*.4)*g,S=Math.cos(u*9+d+m*.3)*.8*g;return K.set(-2.4+u*4.8,v+(p-v)*s,S*(1-s)).clone()},a=e(n/24),c=e((n+1)/24);O.copy(c).sub(a);let l=O.length();O.normalize(),Q.set(0,1,0).addScaledVector(O,-O.y).normalize(),R.crossVectors(O,Q),ft(r.q,O,Q,R),r.p.copy(a).add(c).multiplyScalar(.5),r.k=l*1.04,r.h=.07/.3/r.k,r.d=.07/.16/r.k,r.g=d===3?1:0},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=V(I(_*1.5)),n=[[-2.4,0],[-1.35,.7],[-1.35,-.7],[-.25,0],[.85,0],[1.9,.7],[1.9,-.7]],s=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[4,6]];if(x<63){let e=Math.floor(x/9),a=x%9,c=e===3,l=c?1+Math.sin(m*3)*.08*(1-d):1;r.p.set(n[e][0]+(a%3-1)*.2*l,n[e][1]+(Math.floor(a/3)-1)*.2*l,0),r.k=.18*l,r.h=1/.3,r.d=.14/.16/r.k,r.g=c?1-d*.5:.08;return}if(x<105){let e=x-63,[a,c]=s[Math.floor(e/6)],l=.22+(e%6+.5)/6*.56,u=n[c][0]-n[a][0],g=n[c][1]-n[a][1];r.p.set(n[a][0]+u*l,n[a][1]+g*l,-.02),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(g,u)),r.k=.07,r.h=.03/.3/.07,r.d=.03/.16/.07,r.g=.2;return}if(x<145){let e=x-105,a=(j[e]+m*.07)%1,c=.85*(1-d),l=I(a+c*Math.sin(G*(a+.05))/G),u=e%2?1:2,g=e%2?5:6,p=[[0,u],[u,3],[3,4],[4,g]],v=Math.min(3,Math.floor(l*4)),S=l*4-v,[T,U]=p[v];r.p.set(n[T][0]+(n[U][0]-n[T][0])*S,n[T][1]+(n[U][1]-n[T][1])*S,.12),r.k=.11*I(a*20)*I((1-a)*20)+5e-4,r.h=1/.3,r.d=1/.16,r.g=.4;return}r.k=.001},(x,m,r,_)=>{r.q.setFromAxisAngle(Q.set(0,1,0),.3);let d=Math.floor(x/18),n=x%18;if(d>5){r.k=.001;return}let s=3+d*3,e=I(_*1.6*6.5-d),a=n<s*e;r.p.set((d-2.5)*.72+(j[x]-.5)*.03,-1.25+n*.11,(j[x*3%B]-.5)*.03),r.k=a?.52:.001,r.h=.09/.3/.52,r.d=.52/.16/.52,r.g=n%2?1:.65},(x,m,r,_)=>{r.g=0;let d=[2.75,.15,.95],n=(s,e,a,c,l,u,g,p)=>{r.q.setFromAxisAngle(Q.set(0,1,0),s),p&&r.q.multiply(Vt.setFromAxisAngle(R.set(0,0,1),p)),r.p.set(e*Math.cos(s),c+a,-e*Math.sin(s)),r.k=l,r.h=u/.3/l,r.d=g/.16/l};if(x===0){r.q.identity(),r.p.set(0,-.2,0),r.k=.12,r.h=3/.3/.12,r.d=.12/.16/.12,r.g=.2;return}if(x<43){let s=x-1,e=Math.floor(s/14),a=s%14,c=1-e*.5;a<12?n(d[e],.22+a%6*.22,(Math.floor(a/6)-.5)*.2,c,.21,.19,.06,0):n(d[e],1.5,a===12?.07:-.07,c,.2,.06,.06,a===12?-.7:.7),r.g=e===1?1:0;return}if(x<85){let s=x-43,e=Math.floor(s/14),a=s%14,c=.3+a*.16,l=d[e];r.q.setFromAxisAngle(Q.set(0,1,0),l),r.p.set(Math.cos(l)*c,-1.7,-Math.sin(l)*c),r.k=.2,r.h=.03/.3/.2,r.d=.3/.16/.2,r.g=e===1&&a<_*1.7*14?1:.04;return}r.k=.001},(x,m,r)=>{r.q.identity(),r.g=0;let _=m*.14%1,d=V(I(_/.3))*(1-V(I((_-.86)/.14)));if(x<36){r.p.set((x%6-2.5)*.42,-.75,(Math.floor(x/6)-2.5)*.42),r.k=.38,r.h=.06/.3/.38,r.d=.38/.16/.38,r.g=x%6===0||x%6===5||x<6||x>=30?.25+d*.75:.03;return}let n=[36,53,67,79,95],s=n.findIndex((q,it)=>x>=q&&x<n[it+1]);if(s<0){r.k=.001;return}let e=x-n[s],a=0,c=0,l=.16,u=.12,g=0,p=0;if(s===0)e<15?(a=(e%5-2)*.18,c=Math.floor(e/5)*.14+.28,p=Math.floor(e/5)===2?.6:0):(c=e===15?.15:.06,l=e===15?.05:.3,u=e===15?.14:.04);else if(s===1)e<12?(a=(e%4-1.5)*.18,c=Math.floor(e/4)*.14+.12):(a=e===12?-.15:.15,c=.36,l=.36,u=.05,g=e===12?-.5:.5,p=1);else if(s===2)if(e<9){let q=e/8*G;a=e<8?Math.cos(q)*.15:0,c=.45+(e<8?Math.sin(q)*.15:0),l=u=e<8?.1:.12,p=1}else c=.26-(e-9)*.08,l=u=.1-(e-9)*.025,p=1;else{if(e<12){let q=e/12*G;a=Math.cos(q)*.24,c=.32+Math.sin(q)*.24,l=.12,u=.05,g=q+Math.PI/2}else a=e<14?(e-12.5)*.16:0,c=.32+(e<14?0:(e-14.5)*.16),l=e<14?.45:.04,u=e<14?.04:.45;p=e>=12?.4:0}let v=s*(Math.PI/2)+m*.4,S=2.1-d*.45,T=Math.cos(v)*2.2*(1-d)+(s%2?.62:-.62)*d,U=.1*(1-d)-.72*d,W=Math.sin(v)*1.4*(1-d)+(s<2?.5:-.5)*d;r.p.set(T+a*S,U+c*S,W),r.q.setFromAxisAngle(R.set(0,0,1),g),r.k=l*S,r.h=u/.3/l,r.d=.06/.16/l,r.g=p},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=V(I(_*1.5)),n=[[-2,1.25],[2,1.25],[-2,-1.25],[2,-1.25]],s=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],e=(a,c,l,u,g,p,v)=>{let S=l-a,T=u-c,U=Math.hypot(S,T);r.p.set(a+S*g,c+T*g,-.03),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(T,S)),r.k=U/10*.62*p+5e-4,r.h=v/.3/Math.max(r.k,.01),r.d=v/.16/Math.max(r.k,.01)};if(x<36){let a=Math.floor(x/9),c=x%9;r.p.set(n[a][0]+(c%3-1)*.22,n[a][1]+(Math.floor(c/3)-1)*.22,0),r.k=.2,r.h=1/.3,r.d=1/.16,r.g=.08;return}if(x<52){let a=x-36,c=d;r.p.set((a%4-1.5)*.24*c,(Math.floor(a/4)-1.5)*.24*c,.05),r.k=.22*c+5e-4,r.h=1/.3,r.d=1/.16,r.g=1;return}if(x<112){let a=x-52,[c,l]=s[Math.floor(a/10)],u=Math.sin(m*1.3+a)*.12*(1-d);e(n[c][0],n[c][1]+u,n[l][0],n[l][1]-u,(a%10+.5)/10,1-d,.04),r.g=.15;return}if(x<152){let a=x-112,c=Math.floor(a/10);e(n[c][0],n[c][1],0,0,(a%10+.5)/10,d,.06),r.g=.7;return}if(x<192){let a=x-152,c=(j[a]+m*.3)%1,l=a%2===0?d:1-d,u,g,p,v;if(a%2===0){let S=n[a%4];u=S[0],g=S[1],p=0,v=0}else{let[S,T]=s[a%6];u=n[S][0],g=n[S][1],p=n[T][0],v=n[T][1]}r.p.set(u+(p-u)*c,g+(v-g)*c,.06),r.k=.1*l*I(c*10)*I((1-c)*10)+5e-4,r.h=1/.3,r.d=1/.16,r.g=a%2===0?1:.2;return}r.k=.001},(x,m,r,_)=>{let d=V(I(_*1.5)),n=Math.floor(x/20),s=x%20;if(n>3){r.k=.001;return}let e=n%2?1:-1,a=n<2?1:-1,c=(1-d)*.35*e*a,l=e*(.78+(1-d)*.7),u=a*(.78+(1-d)*.45),g=(1-d)*(j[n+9]-.5)*1.2,p,v,S=0,T=.36,U=0;s<16?(p=(s%4-1.5)*.39,v=(Math.floor(s/4)-1.5)*.39):(p=(s%2-.5)*.2,v=(Math.floor((s-16)/2)-.5)*.2,S=.12,T=.18,U=1);let W=Math.cos(c),q=Math.sin(c);r.p.set(l+p*W-v*q,u+p*q+v*W,g+S),r.q.setFromAxisAngle(R.set(0,0,1),c),r.k=T,r.h=1/.3,r.d=(U?.14:.08)/.16/T,r.g=U?1:.04},(()=>{let x=[];for(let m=-4;m<=4;m++)for(let r=-4;r<=4;r++)for(let _=-4;_<=4;_++){let d=Math.hypot(m,r*1.15,_)+Math.abs(Math.sin(m*12.9+r*78.2+_*37.7))*.9;x.push([m,r,_,d])}return x.sort((m,r)=>m[3]-r[3]),(m,r,_,d)=>{let[n,s,e]=x[m],a=20+V(I(d*1.5))*220,c=a-m;w.setFromEuler(ct.set(.3,r*.12,0)),_.p.set(n*.36,s*.36,e*.36).applyQuaternion(w),_.q.copy(w),_.k=.32*I(c)+5e-4,_.h=1/.3,_.d=1/.16,_.g=c>0&&c<18?1-c/18:m<8?.6:0}})(),(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(n,s,e,a,c,l)=>{r.p.set(n,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(x<63){d((x%7-3)*.37,(Math.floor(x/7)-4)*.37,-.06,.35,.35,.03),r.g=.02;return}if(x===63){d(-.3,1.32,.02,1.4,.13,.04),r.g=.3;return}if(x===64){d(.9,1.32,.02,.24,.24,.05),r.g=1;return}if(x<89){let n=x-65,s=Math.floor(n/4),e=n%4,a=.82-s*.42,c=I(_*1.7*6-s);if(e===0)d(-.92,a,.03,.24,.24,.05),r.g=.25;else if(e===1)d(.25-s%3*.12,a,.02,1.5-s%3*.25,.09,.03),r.g=c>.9?.15:0;else{let l=e===3,u=V(c);r.q.setFromAxisAngle(R.set(0,0,1),l?.9:-.75),d(l?-.86:-1,l?a+.03:a-.04,.12,(l?.32:.16)*u+5e-4,.06,.05),r.g=1}return}r.k=.001},(x,m,r)=>{r.q.identity(),r.g=0;let _=(u,g,p,v,S,T)=>{r.p.set(u,g,p),r.k=v,r.h=S/.3/v,r.d=T/.16/v};if(x<4){x<2?_(x?1.42:-1.42,0,0,.08,4.4,.16):_(0,x===2?2.2:-2.2,0,2.92,.08,.16),r.g=.3;return}let d=x-4,n=Math.floor(d/15),s=d%15;if(n>7){r.k=.001;return}let e=n%2===1,a=3+n*5%4,c=-2.1+(m*.45+n*.52)%4.16,l=I((c+2)*4)*I((1.85-c)*4);if(s<14){let u=Math.floor(s/7),g=s%7;_(e?1.1-g*.22:-1.1+g*.22,c+(.5-u)*.2,.05,g<a?.2*l+5e-4:.001,.18,.06)}else r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),_(e?1.2:-1.2,c-.24,.05,.12*l+5e-4,.12,.06);r.g=e?1:.04},(x,m,r,_)=>{if(r.g=0,x<9){r.q.identity(),r.p.set((x%3-1)*.26,(Math.floor(x/3)-1)*.26,0),r.k=.24*(1+Math.sin(m*3)*.04),r.h=1/.3,r.d=1/.16,r.g=1;return}let d=x-9,n=j[d]*G,s=(j[(d*7+3)%B]-.5)*3.2,e=(j[(d*13+5)%B]+m*.2)%1,a=j[(d*17+9)%B]<.15+_*1,c=e>.5;K.set(Math.cos(n)*2.7,s,Math.sin(n)*1.5);let l=c?V((e-.5)*2):1-V(e*2);r.p.copy(K).multiplyScalar(.12+l*.88),r.q.setFromAxisAngle(R.set(0,0,1),(j[d]-.5)*.4);let u=c?a?I(l*6):0:I(l*6);r.k=.22*u+5e-4,r.h=.15/.3/.22,r.d=.06/.16/.22,r.g=c?1:0},(x,m,r)=>{r.q.identity(),r.g=0;let _=[-.55,0],d=[[2,1.15],[2,0],[2,-1.15]],n=(s,e,a,c,l,u)=>{let g=a-s,p=c-e,v=Math.hypot(g,p);r.p.set(s+g*l,e+p*l,-.02),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(p,g)),r.k=v/u*.6,r.h=.05/.3/r.k,r.d=.05/.16/r.k};if(x<27){let s=Math.floor(x/9),e=x%9,a=I(1-(m*.35+s/3)%1*5);r.p.set(d[s][0]+(e%3-1)*.24,d[s][1]+(Math.floor(e/3)-1)*.24,0),r.k=.22,r.h=1/.3,r.d=.16/.16/.22,r.g=.08+a*.8;return}if(x<31){r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+m*.4);let s=x-27;r.p.set(_[0]+(s%2-.5)*.24,_[1]+(Math.floor(s/2)-.5)*.24,.02).sub(Q.set(_[0],_[1],.02)).applyQuaternion(r.q).add(Q),r.k=.22,r.h=1/.3,r.d=.2/.16/.22,r.g=1;return}if(x<41){n(-2.6,0,_[0]-.25,0,(x-31+.5)/10,10),r.g=.2;return}if(x<71){let s=x-41,e=Math.floor(s/10);n(_[0]+.25,0,d[e][0]-.38,d[e][1],(s%10+.5)/10,10),r.g=.2;return}if(x<101){let s=x-71,e=(m*.35+s/30)%1,a=s%3,c,l;if(e<.45){let u=e/.45;c=-2.6+(_[0]+2.6)*u,l=0}else{let u=(e-.45)/.55;c=_[0]+(d[a][0]-.38-_[0])*u,l=d[a][1]*u}r.p.set(c,l,.08),r.k=.12*I(e*15)*I((1-e)*15)+5e-4,r.h=.09/.3/.12,r.d=.05/.16/.12,r.g=.6;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=1+Math.floor(I(_*1.6)*5.99),n=m*.1,s=e=>{let a=e/6*G+n;return[Math.cos(a)*1.9,Math.sin(a)*1.9]};if(x===0){r.p.set(0,-.2,0),r.k=.8,r.h=.14/.3/.8,r.d=1.4/.16/.8,r.g=.1;return}if(x<7){r.p.set((x-1)%2?.12:-.12,-.11,.42-Math.floor((x-1)/2)*.32),r.k=.3,r.h=.04/.3/.3,r.d=.16/.16/.3,r.g=1;return}if(x<19){let e=Math.floor((x-7)/2),a=(x-7)%2,[c,l]=s(e),u=e<d;r.p.set(c,a?.32:-.08,l),r.k=u?a?.22:.32:.001,r.h=(a?.22:.5)/.3/Math.max(r.k,.01),r.d=(a?.22:.2)/.16/Math.max(r.k,.01),r.g=a?.5:0;return}if(x<67){let e=x-19,a=Math.floor(e/8),c=.22+(e%8+.5)/8*.62,[l,u]=s(a);r.p.set(l*c,-.12,u*c),r.q.setFromAxisAngle(Q.set(0,1,0),-Math.atan2(u,l)),r.k=a<d?.12:.001,r.h=.035/.3/Math.max(r.k,.01),r.d=.035/.16/Math.max(r.k,.01),r.g=.5;return}if(x<79){let e=x-67,a=e%6,c=(m*.5+e/12)%1,[l,u]=s(a),p=.22+(e<6?c:1-c)*.62;r.p.set(l*p,-.06,u*p),r.k=a<d?.1:.001,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(x,m,r,_)=>{let d=Math.sin(m*.5)*.25;if(w.setFromEuler(ct.set(0,d,0)),r.g=0,x<24){let n=x/24*G;r.p.set(Math.cos(n)*1.62,Math.sin(n)*1.62,0).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),n+Math.PI/4)),r.k=.36,r.h=1/.3,r.d=.12/.16/.36,r.g=.9;return}if(x<144){let n=x-24,s=Math.sqrt((n+.5)/120)*1.42,e=n*2.39996;r.p.set(Math.cos(e)*s,Math.sin(e)*s,.02).applyQuaternion(w),r.q.copy(w),r.k=.21,r.h=1/.3,r.d=.1/.16/.21,r.g=n%3?.85:1;return}if(x<160){let n=x-144,s=n<6?[-.62,.02,-.15,-.46,n/5]:[-.15,-.46,.78,.56,(n-6)/9],e=s[0]+(s[2]-s[0])*s[4],a=s[1]+(s[3]-s[1])*s[4],c=n<_*1.8*16;r.p.set(e,a,.2).applyQuaternion(w),r.q.copy(w),r.k=c?.2:.001,r.h=1/.3,r.d=.2/.16/.2,r.g=0;return}if(x<208){let n=(x-160)/48*G;r.p.set(Math.cos(n)*1.92,Math.sin(n)*1.92,-.05).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),n+Math.PI/2)),r.k=G*1.92/48*.7,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=.2;return}r.k=.001},(x,m,r)=>{r.q.identity(),r.g=0;let _=m*.12%1,d=V(I(_/.25)),n=1-V(I((_-.9)/.1));if(x<48){let s=x%12,e=Math.floor(x/12),a=s>=7,c=(s-5.5)*.32,l=-.55+(e-1.5)*.32,u=I(d*13-s)*(a?1:n+(1-n)),g=c,p=l,v=0;if(a){let S=V(I((_-.42)/.38)),T=-1.12+(s-7-2)*.32,U=1+(e-1.5)*.32;g=c+(T-c)*S,p=l+(U-l)*S+Math.sin(S*Math.PI)*1,v=Math.sin(S*Math.PI)*.6,r.g=I((_-.3)/.1)*n,r.q.setFromAxisAngle(R.set(0,0,1),Math.sin(S*Math.PI)*.6)}else r.g=.03;r.p.set(g,p,v),r.k=.3*(a?u*n+5e-4:u+5e-4),r.h=1/.3,r.d=.3/.16/.3;return}if(x<72){let s=x-48,e=s/24*G+m*.3;r.p.set(Math.cos(e)*2.6,-.55+Math.sin(e)*.35,Math.sin(e)*1.2-.4),r.k=.07,r.h=1/.3,r.d=1/.16,r.g=.3;return}r.k=.001},(()=>{let x=[];for(let _=-1.45;_<=-.19;_+=.15)for(let d=-.9;d<=.91;d+=.15)for(let n=-.9;n<=.91;n+=.15)Math.hypot(d,n)<=.08+.85*(-.2-_)/1.25&&x.push([d,_,n]);let m=x.slice().sort((_,d)=>_[1]+.55*Math.hypot(_[0],_[2])-(d[1]+.55*Math.hypot(d[0],d[2]))).slice(0,70),r=x.slice().sort((_,d)=>d[1]-_[1]).slice(0,70).map(([_,d,n])=>[_,-d,n]);return(_,d,n)=>{let s=d*.07%1;w.setFromEuler(ct.set(0,d*.15,0)),n.q.copy(w),n.g=0;let e=(c,l,u)=>n.p.set(c,l,u).applyQuaternion(w),a=(c,l,u,g,p,v,S,T)=>{Q.set(g-c,p-l,v-u);let U=Q.length();e(c+(g-c)*S,l+(p-l)*S,u+(v-u)*S),n.q.setFromUnitVectors(K.set(1,0,0),Q.normalize()).premultiply(w),n.k=U*.22,n.h=T/.3/n.k,n.d=T/.16/n.k};if(_<70){let[c,l,u]=r[_];e(c,l,u),n.k=_<(1-s)*70?.13:.001,n.h=1/.3,n.d=1/.16,n.g=1;return}if(_<140){let[c,l,u]=m[_-70];e(c,l,u),n.k=_-70<s*70?.13:.001,n.h=1/.3,n.d=1/.16,n.g=.85;return}if(_<150){let c=_-140,l=(c/10+d*1.2)%1;e(0,.15-l*1.4,0),n.k=s<.97?.07:.001,n.h=1/.3,n.d=1/.16,n.g=1;return}if(_<174){let c=_-150,l=c%12/12*G,u=c<12?1.58:-1.58,g=Math.cos(l)*1.05,p=Math.sin(l)*1.05,v=l+G/12;a(g,u,p,Math.cos(v)*1.05,u,Math.sin(v)*1.05,.5,.12),n.k=n.k/.22*.9,n.h=.12/.3/n.k,n.d=.12/.16/n.k,n.g=.35;return}if(_<222){let c=_-174,l=c<24?1:-1,u=c%24,g=Math.floor(u/4)/6*G+G/12;a(0,l*.12,0,Math.cos(g)*1,l*1.55,Math.sin(g)*1,(u%4+.5)/4,.035),n.g=.12;return}n.k=.001}})(),(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(n,s,e,a,c,l)=>{r.p.set(n,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(x<24){d((x%6-2.5)*.36,-.82+Math.floor(x/6)*.36,-.5,.34,.34,.04),r.g=.04;return}if(x<42){let n=x-24;r.q.setFromAxisAngle(K.set(1,0,0),Math.PI/2),d((n%6-2.5)*.36,-1.02,-.36+Math.floor(n/6)*.36,.34,.34,.04),r.g=.02;return}if(x<54){let n=x-42;r.q.setFromAxisAngle(K.set(1,0,0),-.18),d((n%6-2.5)*.36,-.82+Math.floor(n/6)*.36,.48,.34,.34,.04),r.g=.06;return}if(x<56){d(-.72+(x-54)*.36,.62,-.5,.34,.2,.05),r.g=1;return}if(x<80){let n=x-56,s=Math.floor(n/3),e=n%3,a=V(I(1.5+_*1.7*7-s)),c=0,l=-.45+s%2*.06,u=-.36+s*.1,g=(j[s+40]-.5)*4,p=2.6+j[s+50],v=1.2,S=g+(c-g)*a,T=p+(l-p)*a,U=v+(u-v)*a;r.q.setFromAxisAngle(R.set(0,0,1),(1-a)*(j[s+60]-.5)*2.4);let W=I(a*6);e===0?(d(S,T,U,1.7*W+5e-4,1.1,.02),r.g=.18):(K.set(-.2+(e===2?-.15:0),.3-(e-1)*.18,.02).applyQuaternion(r.q),d(S+K.x,T+K.y,U+K.z,(e===1?1:.7)*W+5e-4,.06,.02),r.g=s===Math.floor(1.5+_*1.7*7)-1?1:.5);return}r.k=.001},(x,m,r)=>{r.q.identity(),r.g=0;let _=m*.09%1,d=[-1.9,-.95],n=[1.4,-.55],s=(u,g,p)=>{r.p.set(u,g,p),r.k=.46,r.h=.09/.3/.46,r.d=.46/.16/.46},e=Math.floor(I(_/.4)*6),a=Math.floor(I((_-.65)/.3)*4.999),c=I((_-.96)/.04);if(x<10){s(d[0],d[1]+x*.11,0),x>=10-e&&c<.5&&(r.k=.001),r.g=.15;return}if(x<15){let u=x-10;s(d[0],d[1]+(10-e+u)*.11,0),r.k=u<a&&c<.5?.46:.001,r.g=1;return}if(x<42){let u=x-15,g=I(_/.4)*27;r.p.set(n[0]+(u%3-1)*.3,n[1]-.3+Math.floor(u/9)*.3,(Math.floor(u/3)%3-1)*.3),r.k=u<g&&c<.5?.28:.001,r.h=1/.3,r.d=1/.16,r.g=.12;return}if(x<62){let u=x-42,g=u/20*G,p=u<I((_-.4)/.25)*20&&c<.5;r.p.set(n[0]+Math.cos(g)*.95,n[1]+Math.sin(g)*.95,-.3),r.q.setFromAxisAngle(R.set(0,0,1),g+Math.PI/2),r.k=.22,r.h=.07/.3/.22,r.d=.07/.16/.22,r.g=p?1:.05;return}let l=(u,g)=>[d[0]+(n[0]-d[0])*u,d[1]+.6+(n[1]+.2-(d[1]+.6))*u+Math.sin(u*Math.PI)*(g?1.5:-.7),g?0:.5];if(x<70){let u=x-62,g=_/.4*1.4-u*.06,p=I(g),[v,S,T]=l(p,!0);s(v,S,T),r.q.setFromAxisAngle(K.set(1,0,0),1.2),r.k=g>0&&g<1&&_<.4?.36:.001,r.h=.08/.3/.36,r.d=.36/.16/.36,r.g=.1;return}if(x<75){let u=x-70,g=I((_-.65)/.3*4.999-u),[p,v,S]=l(1-g,!1);s(p,v,S),r.q.setFromAxisAngle(K.set(1,0,0),1.2),r.k=g>0&&g<1?.36:.001,r.h=.08/.3/.36,r.d=.36/.16/.36,r.g=1;return}if(x<99){let u=x-75,g=u<12,p=(u%12+.5)/12,[v,S,T]=l(p,g);r.p.set(v,S,T-.1),r.k=.09,r.h=1/.3,r.d=1/.16,r.g=g?.15:.45;return}r.k=.001},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=V(I(_*1.6)),n=(1-d)*.32*Math.cos(m*.9)+(1-d)*.08,s=[0,1.15],e=c=>[s[0]+c*1.55*Math.cos(n),s[1]+c*1.55*Math.sin(n)],a=(c,l,u,g,p,v)=>{r.p.set(c,l,u),r.k=g,r.h=p/.3/g,r.d=v/.16/g};if(x<6){a((x%3-1)*.34,-1.55+Math.floor(x/3)*.12,0,.32,.1,.6),r.g=.1;return}if(x<14){a(0,-1.32+(x-6)*.31,0,.12,.3,.12),r.g=.05;return}if(x<26){let c=x-14,l=(c-5.5)/6*1.55;r.q.setFromAxisAngle(R.set(0,0,1),n),a(s[0]+l*Math.cos(n),s[1]+l*Math.sin(n),0,.25,.08,.1),r.g=.15;return}if(x<28){a(0,s[1]+.1+(x-26)*.14,.02,.16,.16,.16),r.g=1;return}if(x<36){let c=x-28,l=c<4?-1:1,[u,g]=e(l);a(u,g-.14-c%4*.24,0,.03,.2,.03),r.g=.4;return}if(x<60){let c=x-36,l=c<12?-1:1,u=c%12/12*G,[g,p]=e(l);r.q.setFromAxisAngle(K.set(0,1,0),-u),a(g+Math.cos(u)*.5,p-1.08,Math.sin(u)*.5,.27,.06,.08),r.g=.3;return}if(x<72){let c=x-60,l=c<6?-1:1,u=c%6,[g,p]=e(l);a(g+(u%3-1)*.2,p-.98+Math.floor(u/3)*.2,0,.18,.18,.18),r.g=l>0?1:.05;return}r.k=.001},(x,m,r)=>{let _=Math.floor(x/20),d=x%20;if(_>6){r.k=.001;return}let n=(_-3)*.3+Math.sin(m*.2)*.08,s=Math.sin(n)*2.9,e=2.2-Math.cos(n)*2.9,a=Math.floor(m*.3)%7,c=m*.3%1,l=_===a?I(Math.sin(c*Math.PI)*2.5):0;w.setFromAxisAngle(K.set(0,1,0),-n);let u,g,p,v,S;if(d<12)u=(d%4-1.5)*.25,g=(Math.floor(d/4)-1)*.25,p=v=.23,S=.05;else{let T=d-12,U=Math.floor(T/2),W=T%2?1:-1;U<2?(u=W*.28,g=U?.43:-.43,p=.56,v=.05):(u=U===2?-.59:.59,g=W*.22,p=.05,v=.44),S=.09}r.p.set(u,g+.05*Math.sin(m*.6+_),0).applyQuaternion(w).add(Q.set(s,-.1,e)),r.q.copy(w),r.k=p,r.h=v/.3/p,r.d=S/.16/p,r.g=d<12?.04+l*.96:.25+l*.5},(x,m,r,_)=>{r.q.identity(),r.g=0;let d=(l,u,g,p,v,S)=>{r.p.set(l,u,g),r.k=p,r.h=v/.3/p,r.d=S/.16/p},n=V(I(_*3.2))*(1-V(I((_-.42)*4))),s=I((_-.3)*10),e=.5,a=-.75,c=.12+(1-n)*1.9;if(x<35){d((x%5-2)*.37,(Math.floor(x/5)-3)*.37,-.05,.35,.35,.03),r.g=.1;return}if(x<41){let l=x-35;d(-.15-l%2*.12,1-l*.24,0,1.2-l%3*.2,.07,.03),r.g=.15;return}if(x<55){let l=x-41,u=l/14*G;r.q.setFromAxisAngle(R.set(0,0,1),u+Math.PI/2),d(e+Math.cos(u)*.4,a+Math.sin(u)*.4,.02,.18*s+5e-4,.07,.04),r.g=1;return}if(x<60){let l=x-55;d(e+(l===4?0:(l%2-.5)*.2),a+(l===4?0:(Math.floor(l/2)-.5)*.2),.03,(l===4?.16:.13)*s+5e-4,l===4?.16:.13,.04),r.g=1;return}if(x<72){let l=x-60,u=l/12*G;r.q.setFromAxisAngle(R.set(0,0,1),u+Math.PI/2),d(e+Math.cos(u)*.4,a+Math.sin(u)*.4,c+.06,.22,.12,.12),r.g=.2;return}if(x<76){d(e,a,c+.22+(x-72)*.2,.2,.2,.2),r.g=.06;return}if(x<80){let l=x-76;d(e+(l%2-.5)*.2,a+(Math.floor(l/2)-.5)*.2,c+1.08,.2,.2,.2),r.g=.5;return}r.k=.001},(x,m,r)=>{if(r.q.identity(),r.g=0,x<8){r.p.set((x%2-.5)*.24,(Math.floor(x/2)%2-.5)*.24,(Math.floor(x/4)-.5)*.24),r.k=.22*(1+Math.sin(m*2.4)*.06),r.h=1/.3,r.d=1/.16,r.g=1;return}if(x<104){let _=x-8,d=Math.floor(_/24),n=_%24/24*G,s=(m*.28+d/4)%1,e=.45+s*2.5;r.p.set(Math.cos(n)*e,Math.sin(n)*e*.55,Math.sin(n)*e*.35),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(Math.sin(n)*.55,Math.cos(n))+Math.PI/2);let a=Math.sin(s*Math.PI);r.k=(.22+s*.25)*a+5e-4,r.h=.06/.3/.3,r.d=.06/.16/.3,r.g=.15+(1-s)*.75;return}if(x<128){let _=x-104,d=_/24*G+m*.15,n=2+j[_]*.9;r.p.set(Math.cos(d)*n,(j[_+30]-.5)*1.6,Math.sin(d)*n*.5),r.k=.08,r.h=1/.3,r.d=1/.16,r.g=_%4===0?.8:.1;return}r.k=.001},(()=>{let x=[];for(let r=0;r<5;r++)for(let _=0;_<5-r;_++)x.push([-.6+r*.3,(_+.5)*.17]);let m=(r,_)=>_.set(2.1*Math.sin(r),.45*Math.sin(2*r),.9*Math.sin(2*r)*.8);return(r,_,d)=>{let n=_*.45;if(m(n,K),m(n+.01,Q),Q.sub(K).normalize(),w.setFromUnitVectors(R.set(1,0,0),Q),r<35){let s,e,a,c=.16,l=0;if(r<30){let[u,g]=x[r%15],p=r<15?1:-1;s=u,a=g*p,e=g*.3}else s=-.5+(r-30)*.28,e=-.07,a=0,l=1;d.p.set(s,e,a).multiplyScalar(1.3).applyQuaternion(w).add(K),d.q.copy(w),d.k=c*1.3,d.h=.03/.3/d.k,d.d=.16*1.3/.16/d.k,d.g=l?1:.12;return}if(r<95){let s=r-35,e=n-.1-s*.05;m(e,d.p),d.q.identity();let a=1-s/60;d.k=.09*a+5e-4,d.h=1/.3,d.d=1/.16,d.g=a;return}d.k=.001}})(),(x,m,r,_)=>{r.q.identity(),r.g=0;let d=V(I(_*2.4)),n=Math.abs(Math.sin(I(_*2.4-1)*Math.PI*2))*.3*(1-I(_*2.4-1)),s=(1-d)*3.2+(d>=1?n:0),e=-1,a=_*2.4>=1;if(x<81){let c=(x%9-4)*.38,l=(Math.floor(x/9)-4)*.38,u=Math.hypot(c,l),g=m*.5%1;r.p.set(c,e+Math.sin(u*2-m)*.03,l),r.k=.35,r.h=.06/.3/.35,r.d=.35/.16/.35,r.g=a?Math.max(.03,.8*I(1-Math.abs(u-g*1.8)*3)*(1-g)):.03;return}if(w.setFromAxisAngle(K.set(0,1,0),Math.sin(m*.5)*.6),x<93){let c=x-81,l=c/10*G;c<10?(r.p.set(Math.cos(l)*.36,Math.sin(l)*.36,0),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),l+Math.PI/2)),r.k=.24,r.h=.14/.3/.24,r.d=.14/.16/.24):(r.p.set(0,0,(c-10.5)*.1),r.q.copy(w),r.k=.2,r.h=1/.3,r.d=.1/.16/.2),r.p.applyQuaternion(w).add(Q.set(0,e+1.05+s,0)),r.g=1;return}if(x<97){let c=x-93,l=.2-c*.045;r.p.set(0,e+.62-c*.16+s,0),r.q.copy(w),r.k=l,r.h=.16/.3/l,r.d=l*.6/.16/l,r.g=1;return}r.k=.001},(x,m,r)=>{if(w.setFromEuler(ct.set(0,.5+Math.sin(m*.25)*.35,0)),r.g=0,x<120){let _=x%5,d=Math.floor(x/5)%12,n=Math.floor(x/60),s=1-.015*(.5+.5*Math.sin(m*.7+d*.4))*j[x],e=j[x+7]*G,a=Math.cos(e)*(3+j[x+3]*2),c=(j[x+11]-.5)*5,l=Math.sin(e)*3,u=(_-2)*.29,g=(d-5.5)*.29,p=(n-.5)*.29;r.p.set(a+(u-a)*s,c+(g-c)*s,l+(p-l)*s).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(1,1,0).normalize(),(1-s)*3)),r.k=.27,r.h=1/.3,r.d=1/.16;let v=m*3%18-3;r.g=_===2?.4+.6*I(1-Math.abs(d-v)/2.2):.02;return}if(x<144){let _=x-120,d=_/24*G;r.p.set(Math.cos(d)*1.25,-1.95,Math.sin(d)*1.25).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(0,1,0),-d+Math.PI/2)),r.k=.3,r.h=.05/.3/.3,r.d=.1/.16/.3,r.g=.35;return}r.k=.001},(()=>{let x=[];for(let m=0;m<70;m++){let r=1-(m+.5)/35,_=Math.sqrt(1-r*r),d=m*2.39996;x.push([Math.cos(d)*_,r,Math.sin(d)*_])}return(m,r,_,d)=>{w.setFromEuler(ct.set(0,r*.12,0)),_.g=0;let n=V(I(.15+d*1.6)),s=(e,a,c)=>_.p.set(e,a,c).applyQuaternion(w);if(m<70){let[e,a,c]=x[m];s(e*.95,.95+a*.8,c*.95),_.q.copy(w),_.k=.22,_.h=1/.3,_.d=1/.16,_.g=m%9===0?1:.06;return}if(m<76){s(0,-.2+(m-70)*.2,0),_.q.copy(w),_.k=.2,_.h=1/.3,_.d=1/.16,_.g=.1;return}if(m<100){let e=(m-76)/24*G;s(Math.cos(e)*1.5,-.32,Math.sin(e)*1.5),_.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(0,1,0),-e+Math.PI/2)),_.k=.36,_.h=.04/.3/.36,_.d=.08/.16/.36,_.g=.2;return}if(m<160){let e=m-100,a=Math.floor(e/10),c=e%10,l=a/6*G+.3,u=(c+.5)/10,g=u<n,p=u*1.7,v=Math.cos(l+u*.6)*p,S=Math.sin(l+u*.6)*p,T=-.38-Math.sqrt(u)*1.2;s(v,T,S),_.q.copy(w),_.k=g?.17*(1-u*.5):.001,_.h=1/.3,_.d=1/.16,_.g=g&&Math.abs(u-n)<.15?1:.35;return}_.k=.001}})(),(x,m,r)=>{w.setFromEuler(ct.set(0,m*.08,0)),r.q.copy(w),r.g=0;let _=(s,e,a)=>r.p.set(s,e,a).applyQuaternion(w),d=[.3,1.5,2.6,3.9,5.1].map((s,e)=>[Math.cos(s)*(1.7+e%2*.35),Math.sin(s)*(1.7+e%2*.35)]);if(x<80){let s=x<8?0:x<24?1:x<48?2:3,e=[0,8,24,48][s],a=[8,16,24,32][s],c=(x-e)/a*G+s*.2,l=.55+s*.55;_(Math.cos(c)*l,-.6,Math.sin(c)*l),r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(0,1,0),-c+Math.PI/2)),r.k=.3,r.h=.04/.3/.3,r.d=.24/.16/.3,r.g=.04;return}if(x<84){let s=x-80;_((s%2-.5)*.24,-.45,(Math.floor(s/2)-.5)*.24),r.k=.22,r.h=1/.3,r.d=1/.16,r.g=1;return}let n=(s,e)=>{let[a,c]=d[s];return[a*e,-.45+Math.sin(e*Math.PI)*(1+s%3*.25)+e*-.1,c*e]};if(x<144){let s=x-84,e=Math.floor(s/12),a=(s%12+.5)/12,[c,l,u]=n(e,a);_(c,l,u),r.k=.1,r.h=1/.3,r.d=1/.16,r.g=.55;return}if(x<159){let s=x-144,e=s%5,a=(m*.35+e*.2+Math.floor(s/5)*.06)%1,[c,l,u]=n(e,a);_(c,l,u),r.k=.13*Math.sin(a*Math.PI)+5e-4,r.h=1/.3,r.d=1/.16,r.g=1;return}if(x<169){let s=x-159,e=s%5,[a,c]=d[e];_(a,-.5+Math.floor(s/5)*.2,c),r.k=.18,r.h=1/.3,r.d=1/.16,r.g=.6;return}r.k=.001},(()=>{let x=[];for(let r=0;r<18;r++){let _=r*2.39996,d=.6+1.6*Math.sqrt((r+.5)/18);x.push([Math.cos(_)*d,Math.sin(r*1.7)*.9,Math.sin(_)*d*.6])}let m=[];for(let r=0;r<18;r++){let _=x.map((d,n)=>[n,Math.hypot(d[0]-x[r][0],d[1]-x[r][1],d[2]-x[r][2])]).filter(([d])=>d>r).sort((d,n)=>d[1]-n[1]).slice(0,2);for(let[d]of _)m.push([r,d])}return(r,_,d)=>{w.setFromEuler(ct.set(.15,_*.1,0)),d.q.copy(w),d.g=0;let n=Math.floor(_*.8)%18,s=_*.8%1;if(r<18){d.p.set(...x[r]).applyQuaternion(w);let l=r===n?Math.sin(s*Math.PI):0;d.k=.27+l*.1,d.h=1/.3,d.d=1/.16,d.g=(r%4===0?.7:.12)+l*.6;return}let e=r-18,a=m.length;if(e<a*5){let[l,u]=m[Math.floor(e/5)],g=(e%5+.5)/5,p=x[l],v=x[u];Q.set(v[0]-p[0],v[1]-p[1],v[2]-p[2]);let S=Q.length();d.p.set(p[0]+Q.x*g,p[1]+Q.y*g,p[2]+Q.z*g).applyQuaternion(w),d.q.setFromUnitVectors(K.set(1,0,0),Q.normalize()).premultiply(w),d.k=S/5*.6,d.h=.05/.3/d.k,d.d=.05/.16/d.k,d.g=.45;return}let c=e-a*5;if(c<a){let[l,u]=m[c],g=(_*.4+c*.37)%1,p=x[l],v=x[u];d.p.set(p[0]+(v[0]-p[0])*g,p[1]+(v[1]-p[1])*g,p[2]+(v[2]-p[2])*g).applyQuaternion(w),d.k=.12*Math.sin(g*Math.PI)+5e-4,d.h=1/.3,d.d=1/.16,d.g=1;return}d.k=.001}})(),(x,m,r)=>{w.setFromEuler(ct.set(0,.55+Math.sin(m*.2)*.3,0)),r.q.copy(w),r.g=0;let _=(d,n,s,e,a,c)=>{r.p.set(d,n,s).applyQuaternion(w),r.k=e,r.h=a/.3/e,r.d=c/.16/e};if(x<64){let d=Math.floor(x/16),n=x%16,s=n%4,e=Math.floor(n/4),a=(d-1.5)*.85,c=s/4*G+Math.PI/4,l=(m*1.6-d*1.2)%6;_(a+Math.cos(c)*.09,-.95+e*.48+.22,Math.sin(c)*.09,.16,.46,.16),r.g=.04+.9*I(1-Math.abs(e-l)/1.2);return}if(x<68){_((x-64-1.5)*.85,1.05,0,.36,.12,.36),r.g=1;return}if(x<86){let d=x-68;_((d%6-2.5)*.62,1.22,(Math.floor(d/6)-1)*.36,.6,.12,.34),r.g=.08;return}if(x<92){let d=x-86,n=d%3,s=Math.floor(d/3);_((n-1)*1.05,1.36+s*.1,0,1-s*.3,.09,.9-s*.4),r.g=s?.6:.15;return}if(x<110){let d=x-92,n=Math.floor(d/6),s=d%6;_((s-2.5)*(.62+n*.06),-1.08-n*.12,0,.6+n*.06,.11,.9+n*.25),r.g=.05;return}r.k=.001},(()=>{let x=(r,_)=>Math.hypot(r,_-.55)<.62||_>-1.25&&_<.45&&Math.abs(r)<.2+(.45-_)*.13,m=[];for(let r=0;r<12;r++)for(let _=0;_<9;_++){let d=(_-4)*.34,n=(r-5.5)*.34;x(d,n)||m.push([d,n])}return(r,_,d)=>{w.setFromEuler(ct.set(0,Math.sin(_*.3)*.45,0)),d.q.copy(w),d.g=0;let n=(e,a,c)=>d.p.set(e,a,c).applyQuaternion(w);if(r<m.length){let[e,a]=m[r];n(e,a,0),d.k=.32,d.h=1/.3,d.d=.16/.16/.32,d.g=.03;return}let s=r-m.length;if(s<22){let e=s/22*G;if(Math.sin(e)<-.32&&Math.abs(Math.cos(e))<.4){d.k=.001;return}n(Math.cos(e)*.58,.55+Math.sin(e)*.58,.06),d.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),e+Math.PI/2)),d.k=.18,d.h=.07/.3/.18,d.d=.2/.16/.18,d.g=1;return}if(s<32){let e=s-22,a=e<5?-1:1,c=e%5/4,l=-1.2+c*1.5,u=a*(.22+(.45-l)*.13);n(u,l,.06),d.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),Math.PI/2-a*.13)),d.k=.34,d.h=.07/.3/.34,d.d=.2/.16/.34,d.g=1;return}if(s<47){let e=s-32,a=(e%3-1)*.3,c=.9-Math.floor(e/3)*.45,l=.5+.5*Math.sin(_*1.8-Math.floor(e/3)*.6);n(a,c,-.55),d.k=.26,d.h=1/.3,d.d=.1/.16/.26,d.g=.35+l*.65;return}d.k=.001}})(),(x,m,r)=>{w.setFromEuler(ct.set(0,-.45+Math.sin(m*.2)*.2,0)),r.q.copy(w),r.g=0;let _=(n,s,e)=>r.p.set(n,s,e).applyQuaternion(w),d=(n,s,e)=>{r.k=n,r.h=s/.3/n,r.d=e/.16/n};if(x<14){let n=x<7?-1:1;_(n*.72,-1.05+x%7*.36,0),d(.18,.34,.24),r.g=.2;return}if(x<19){_((x-16)*.36,1.5,0),d(.34,.18,.24),r.g=.2;return}if(x<37){let n=x-19,s=n%3,e=Math.floor(n/3),a=1.15+Math.sin(m*.6)*.12;Vt.setFromAxisAngle(K.set(0,1,0),a),Q.set(.21+s*.42,-1+e*.42,0).applyQuaternion(Vt).add(K.set(-.62,0,0)),_(Q.x,Q.y,Q.z),r.q.copy(w).multiply(Vt),d(.4,.4,.06),r.g=s===2&&e===3?1:.05;return}if(x<46){let n=x-37;_((n%3-1)*.42,-.4+Math.floor(n/3)*.6,-.4),d(.4,.56,.05),r.g=.75+.25*Math.sin(m*1.5+n);return}if(x<86){let n=x-46,s=Math.floor(n/8),e=n%8,a=.45+s*.22,c=(e-3.5)/3.5*a,l=.35+s*.42;_(c,-1.3,l),d(.36*(.6+a*.25),.04,.36),r.g=I(1-s/5)*(.6+.4*Math.sin(m*1.2-s))*I(1.3-Math.abs(c)/a);return}r.k=.001},(x,m,r)=>{if(w.setFromEuler(ct.set(.35+Math.sin(m*.3)*.1,Math.sin(m*.25)*.3,m*.15)),r.g=0,x<160){let _=x%32/32*G,d=Math.floor(x/32)/5*G,n=1.25,s=.38;Q.set(Math.cos(_),Math.sin(_),0),r.p.copy(Q).multiplyScalar(n+Math.cos(d)*s).add(K.set(0,0,Math.sin(d)*s)).applyQuaternion(w),Vt.setFromAxisAngle(R.set(0,0,1),_),r.q.copy(w).multiply(Vt).multiply(Kt.setFromAxisAngle(K.set(0,1,0),-d)),r.k=.27,r.h=.26/.3/.27,r.d=.08/.16/.27,r.g=Math.floor(x%32/4)%2===0&&x%32%8<3?1:.06;return}if(x<208){let _=x-160,d=_/48*G,n=1.82+Math.sin(d*4+m)*.04;r.p.set(Math.cos(d)*n,Math.sin(d)*n,Math.sin(d*4)*.08).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),d+Math.PI/2)),r.k=G*1.82/48*.75,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=.35;return}r.k=.001},(x,m,r)=>{let _=Math.sin(m*.7)*.12;w.setFromEuler(ct.set(0,Math.sin(m*.25)*.5,_)),r.g=0;let d=(s,e,a)=>r.p.set(s,e+.2,a).applyQuaternion(w),n=(s,e,a,c,l)=>{d((s+a)/2,(e+c)/2,0),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s))),r.k=Math.hypot(a-s,c-e)*1.08,r.h=l/.3/r.k,r.d=l/.16/r.k};if(x<14){let s=2.2-x*.14;n(0,s,0,s-.12,.03),r.g=.25;return}if(x<16){let s=(x-14)*Math.PI,e=.12;n(Math.cos(s)*e,.32+Math.sin(s)*e,Math.cos(s+Math.PI)*e,.32+Math.sin(s+Math.PI)*e,.09),r.g=.85;return}if(x<26){let s=x-16,e=.2-s*.13;n(0,e,0,e-.13,.15),r.g=.85;return}if(x<44){let s=x-26,e=Math.PI+s/18*Math.PI*1.15,a=Math.PI+(s+1)/18*Math.PI*1.15,c=.62,l=.62,u=-1.1;n(l+Math.cos(e)*c,u+Math.sin(e)*c,l+Math.cos(a)*c,u+Math.sin(a)*c,.15-s*.004),r.g=.85;return}if(x<47){let s=x-44,e=1.24+Math.cos(.15*Math.PI)*0,a=[1.3,-.62];n(a[0]-.05*s,a[1]-.06-s*.06,a[0]-.13-.05*s,a[1]-.2-s*.06,.08),r.g=.85;return}if(x<62){let s=x-47,e=s%5,a=Math.floor(s/5),c=Math.sin(m*.9)*.04;Vt.setFromAxisAngle(R.set(0,0,1),.3),Q.set((e-2)*.27,(a-1)*.27+c,0).applyQuaternion(Vt).add(K.set(1.05,-.4,.1)),r.p.copy(Q).applyQuaternion(w),r.q.copy(w).multiply(Vt),r.k=.26,r.h=1/.3,r.d=.16/.16/.26,r.g=.03;return}if(x<68){let s=x-62,e=s<3?-1:1,a=(s%3+.5)/3,c=Math.sin(m*.9)*.04;Vt.setFromAxisAngle(R.set(0,0,1),.3),Q.set(e*.68*(1-a),.38-a*.42+c,.1).applyQuaternion(Vt).add(K.set(1.05,-.4,.1)),r.p.copy(Q).applyQuaternion(w),r.q.copy(w).multiply(Vt).multiply(Kt.setFromAxisAngle(R.set(0,0,1),e*.55)),r.k=.27,r.h=.06/.3/.27,r.d=.08/.16/.27,r.g=1;return}r.k=.001},(()=>{let x=[[-.3,1.75],[.12,1.05],[-.22,.4],[.26,-.25],[-.06,-.9],[.3,-1.75]],m=r=>{for(let _=0;_<x.length-1;_++){let[d,n]=x[_],[s,e]=x[_+1];if(r<=n&&r>=e)return d+(s-d)*(n-r)/(n-e)}return r>0?x[0][0]:x[x.length-1][0]};return(r,_,d)=>{w.setFromEuler(ct.set(0,Math.sin(_*.3)*.4,0)),d.q.copy(w),d.g=0;let n=(e,a,c)=>d.p.set(e,a,c).applyQuaternion(w),s=.07+.04*Math.sin(_*.8);if(r<120){let e=r%10,a=Math.floor(r/10),c=(e-4.5)*.3,l=(a-5.5)*.28,u=m(l);if(Math.abs(c-u)<.1){d.k=.001;return}n(c+(c<u?-s:s),l,0),d.k=.28,d.h=.26/.3/.28,d.d=.16/.16/.28,d.g=.03;return}if(r<150){let e=r-120,a=1.6-e/30*3.2,c=a-3.2/30,l=m(a),u=m(c);n((l+u)/2,(a+c)/2,.02),d.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-a,u-l))),d.k=Math.hypot(u-l,c-a)*1.05,d.h=.07/.3/d.k,d.d=.18/.16/d.k,d.g=.6+.4*Math.sin(_*2-e*.3);return}d.k=.001}})(),(x,m,r)=>{w.setFromEuler(ct.set(.05,-.35+Math.sin(m*.25)*.3,0)),r.q.copy(w),r.g=0;let _=(d,n,s)=>r.p.set(d,n,s).applyQuaternion(w);if(x<36){let d=x%6,n=Math.floor(x/6),s=(d-2.5)*.48,e=(n-2.5)*.48;if(Math.hypot(s,e)<.62){r.k=.001;return}_(s,e,0),r.k=.46,r.h=1/.3,r.d=.3/.16/.46,r.g=.03;return}if(x<60){let d=x-36,n=d/24*G+m*.5;_(Math.cos(n)*.5,Math.sin(n)*.5,.12),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),n+Math.PI/2)),r.k=.14,r.h=.1/.3/.14,r.d=.14/.16/.14,r.g=d%6===0?.35:1;return}if(x<64){let d=(x-60)/4*G+m*.5;_(Math.cos(d)*.2,Math.sin(d)*.2,.16),r.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),d)),r.k=.36,r.h=.06/.3/.36,r.d=.08/.16/.36,r.g=1;return}if(x<76){let d=x-64,n=d<6?-1:1,s=.5+.5*Math.sin(m*.8);_(n*(1.45+s*.35),(d%6-2.5)*.4,-.02),r.k=.5,r.h=.12/.3/.5,r.d=.12/.16/.5,r.g=.85;return}if(x<104){let d=x-76,n=Math.floor(d/7),s=d%7/6,e=1.44,a,c,l,u;n<2?(a=(s-.5)*2*e,c=(n?1:-1)*1.56,l=.48,u=.18):(a=(n===2?-1:1)*1.56,c=(s-.5)*2*e,l=.18,u=.48),_(a,c,-.05),r.k=l,r.h=u/.3/l,r.d=.42/.16/l,r.g=.12;return}r.k=.001},(x,m,r)=>{w.setFromEuler(ct.set(.32,m*.2,0)),r.g=0;let _=.95,d=30;if(x<180){let s=x%d,e=Math.floor(x/d),a=s/d*G,c=-1.15+e*.38,l=e===5?_*.82:_;r.p.set(Math.cos(a)*l,c,Math.sin(a)*l).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(0,1,0),-a+Math.PI/2)),r.k=G*l/d*.34,r.h=.37/.3/r.k,r.d=.05/.16/r.k,r.g=e===0||e===5?.3:.06;return}let n=.12+.18*(.5+.5*Math.sin(m*.9));if(x<204){let s=(x-180)/24*G;r.p.set(Math.cos(s)*_*.9,1+n,Math.sin(s)*_*.9).applyQuaternion(w),r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(0,1,0),-s+Math.PI/2)),r.k=G*_*.9/24*1.02,r.h=.16/.3/r.k,r.d=.14/.16/r.k,r.g=1;return}if(x<213){let s=x-204,e=s%3,a=Math.floor(s/3);r.p.set((e-1)*.5,1.1+n,(a-1)*.5).applyQuaternion(w),r.q.copy(w),r.k=.5,r.h=.05/.3/.5,r.d=.5/.16/.5,r.g=.9;return}if(x<217){let s=(x-213)/4*G;r.p.set(Math.cos(s)*.08,1.24+n,Math.sin(s)*.08).applyQuaternion(w),r.q.copy(w),r.k=.16,r.h=.16/.3/.16,r.d=.16/.16/.16,r.g=1;return}r.k=.001},(x,m,r)=>{w.setFromEuler(ct.set(.12,-.3+Math.sin(m*.25)*.3,.04)),r.g=0;let _=1.35*(.78+.22*Math.sin(m*.6)),d=(n,s,e)=>r.p.set(n,s,e).applyQuaternion(w);if(x<64){let n=x<32?1:-1,s=x%32,e=s%4,a=Math.floor(s/4)/8*G+n*m*.6;d((e-1.5)*.56,n*(_+.16)+Math.cos(a)*.18,Math.sin(a)*.18),r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(1,0,0),a)),r.k=.55,r.h=.06/.3/.55,r.d=.16/.16/.55,r.g=.1;return}if(x<68){let n=x-64,s=n<2?1:-1,e=n%2?1:-1;d(e*1.18,s*(_+.16),0),r.q.copy(w),r.k=.1,r.h=.46/.3/.1,r.d=.46/.16/.1,r.g=1;return}if(x<116){let n=x-68,s=n%6,e=Math.floor(n/6),a=2*_/8;d((s-2.5)*.37,(e-3.5)*a,0),r.q.copy(w),r.k=.36,r.h=a*.96/.3/.36,r.d=.03/.16/.36,r.g=.03;return}if(x<123){let n=x-116,s=[1.7,1.5,1.8,1.3,1.6,1.1,.6],e=s[n],a=2*_/8;d(-1+e/2,(3-n)*a,.04),r.q.copy(w),r.k=e,r.h=.05/.3/e,r.d=.03/.16/e,r.g=n===6?1:.75;return}r.k=.001},(()=>{let x=[[0,1.35,0]],m=[];for(let r=0;r<4;r++)x.push([(r-1.5)*1.05,.25,0]),m.push([0,1+r]);for(let r=0;r<4;r++)for(let _=0;_<3;_++)x.push([(r-1.5)*1.05+(_-1)*.34,-.95,(_-1)*.12]),m.push([1+r,5+r*3+_]);return(r,_,d)=>{if(w.setFromEuler(ct.set(.08,Math.sin(_*.25)*.5,0)),d.q.copy(w),d.g=0,r<x.length){let[s,e,a]=x[r],c=r===0?0:r<5?1:2,l=[.42,.3,.2][c];d.p.set(s,e,a).applyQuaternion(w),d.k=l,d.h=1/.3,d.d=1/.16,d.g=c===0?1:c===1?.12:.2+.6*Math.max(0,Math.sin(_*1.4-2.2-r%3*.3));return}let n=r-x.length;if(n<m.length*2){let[s,e]=m[n%m.length],a=x[s],c=x[e],l=c[0]-a[0],u=c[1]-a[1],g=Math.hypot(l,u);if(n<m.length)d.p.set((a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2).applyQuaternion(w),d.q.copy(w).multiply(Vt.setFromAxisAngle(R.set(0,0,1),Math.atan2(u,l))),d.k=g,d.h=.035/.3/g,d.d=.035/.16/g,d.g=.3;else{let p=(_*.45+(e<5?0:.5))%1;d.p.set(a[0]+l*p,a[1]+u*p,a[2]+(c[2]-a[2])*p).applyQuaternion(w),d.k=.09,d.h=1/.3,d.d=1/.16,d.g=1}return}d.k=.001}})(),(x,m,r,_)=>{let d=Math.floor(x/60),n=x%60,s=n%10,e=Math.floor(n/10),a=.55+.3*V(I(_*1.8+.1));Vt.setFromAxisAngle(Q.set(0,1,0),m*.12*(d%2?-1:1)+d*.5),w.setFromAxisAngle(O.set(1,0,0),.5),r.p.set((s-4.5)*.33,0,(e-2.5)*.33).applyQuaternion(Vt),r.p.y+=(1.5-d)*a+Math.sin(m*.8+j[x]*6)*.02,r.p.applyQuaternion(w),r.q.copy(w).multiply(Vt),r.k=.29,r.h=.045/.3/.29,r.d=.29/.16/.29;let c=Math.max(0,Math.sin(m*.9+d*1.3-j[x]*.6));r.g=(s===0||s===9||e===0||e===5?.25:0)+c*c*c*.85},(()=>{let _=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},d=(a,c,l,u,g,p,v)=>{a.p.set((c+u)/2,(l+g)/2,v),a.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(g-l,u-c)),_(a,Math.hypot(u-c,g-l)+p,p,p)},n=[[[0,1.33,2.4,.24,.05],[-.95,1.33,.32,.1,1]],[[0,.62,2.4,.95,.3],[-.4,.75,1.2,.1,.95]],[[-.1,0,2.2,.06,.12],[-.2,-.12,2,.06,.12],[-.5,-.24,1.4,.06,.12]],[[-.85,-.47,.7,.2,.6]],[[-.82,-.95,.72,.6,.15],[0,-.95,.72,.6,.15],[.82,-.95,.72,.6,.15]],[[0,-1.47,2.4,.16,.05]]],s=[];n.forEach((a,c)=>a.forEach(l=>s.push([c,...l])));let e=n.map(a=>[a.reduce((c,l)=>c+l[0],0)/a.length,a.reduce((c,l)=>c+l[1],0)/a.length]);return(a,c,l)=>{let u=c/10%1;w.setFromEuler(ct.set(.06,-.25+Math.sin(c*.2)*.12,0)),l.q.identity(),l.g=0;let g=s.length;if(a<2*g){let[p,v,S,T,U,W]=s[a%g],[q,it]=e[p],st=a>=g,ot=-1.75+(v-q)*.28,ut=1.15-p*.47+(S-it)*.28;if(st)l.p.set(ot,ut,.02),_(l,T*.28,U*.28,.03),l.g=.04;else{let vt=V(I((u-.08-p*.1)/.09))*(1-V(I((u-.9)/.07)));if(vt<.005){l.k=.001;return}let Bt=.28+.72*vt;l.p.set(ot+(.6+v-ot)*vt,ut+(S-ut)*vt,.06+Math.sin(vt*Math.PI)*.7),_(l,T*Bt,U*Bt,.05),l.g=vt<.98?Math.max(W,.6):W}}else if(a===2*g)l.p.set(.6,0,-.03),_(l,2.65,3.3,.06);else if(a===2*g+1)l.p.set(-1.75,-.02,-.03),_(l,.95,3.1,.06);else if(a===2*g+2){let p=u>.7&&u<.9?.5+.5*Math.sin((u-.7)*40):0;l.p.set(.6+.95,1.85,.03),_(l,.6,.2,.06),l.g=.25+p*.75}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let m=[{x:-2.05,y:-1.35,w:1.25,h:.74,mx:-.2,my:0,ms:.3,lines:[[.25,.1,.45],[.25,-.08,.35]]},{x:2.1,y:-.25,w:1.05,h:1.45,mx:0,my:.3,ms:.36,lines:[[0,-.28,.6],[0,-.45,.45]]},{x:-1.85,y:1.45,w:1.55,h:.88,mx:-.24,my:.02,ms:.32,lines:[[.3,.12,.55],[.3,-.06,.45]]}],r=(_,d,n,s,e)=>{if(_<d){let u=_/d*G;return e.set(Math.cos(u)*s,Math.sin(u)*s,0),u+Math.PI/2}let a=_-d,c=a<n?-1:1,l=(a%n+.5)/n;return e.set(c*.42*s*(1-l),s*(-.28+.62*l),0),Math.atan2(.62,-c*.42)};return(_,d,n)=>{let s=d/8.5%1,e=Math.sin(d*.25)*.18;w.setFromEuler(ct.set(.05,e,0));let a=V(I((s-.9)/.08)),c=(u,g,p)=>{n.k=u,n.h=g/.3/u,n.d=p/.16/u};n.g=0;let l=0;if(_<28){l=r(_,20,4,.78,O),O.y+=.1,O.z=.35;let u=V(I(s/.22-j[_]*.35))*(1-a);Q.set((j[_]-.5)*7,(j[(_+7)%B]-.5)*5,-2-j[(_+3)%B]*2),n.p.copy(Q).lerp(O,u),c(_<20?.27:.25,.13,.1),n.g=1}else if(_<82){let u=_-28,g=m[Math.floor(u/18)],p=u%18,v=V(I((s-.22)/.12))*(1-a);if(v<.01){n.k=.001;return}if(p===0)n.p.set(g.x,g.y,-.25),c(g.w*v,g.h*v,.06);else if(p<3){let[S,T,U]=g.lines[p-1];n.p.set(g.x+S*g.w,g.y+T*g.h-(g.h>1,0),-.19),c(U*g.w*v,.06,.05),n.g=.15}else{let S=p-3;l=r(S,11,2,g.ms,O),O.x+=g.x+g.mx*g.w,O.y+=g.y+g.my*g.h,O.z=-.17;let T=S<11?Math.round(S*20/11):20+(S-11)*2;r(T,20,4,.78,Q),Q.y+=.1,Q.z=.35;let U=V(I((s-.36)/.2-j[_]*.2));if(U<.01){n.k=.001;return}n.p.copy(Q).lerp(O,U),n.p.z+=Math.sin(U*Math.PI)*.6;let W=S<11?G*g.ms/11*.9:g.ms*.36;c((S<11?.27:.25)+(W-(S<11?.27:.25))*U,.13-.055*U,.07),n.g=1}}else{n.k=.001;return}n.p.applyQuaternion(w),n.q.setFromAxisAngle(R.set(0,0,1),l).premultiply(w)}})(),(()=>{let _=[[.45,0],[1.1,.35],[1.75,0],[1.1,-.4]],d=-.95,n=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a,c,l,u,g,p)=>{e.p.set((a+l)/2,(c+u)/2,p),e.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(u-c,l-a)),n(e,Math.hypot(l-a,u-c)+g,g,g)};return(e,a,c)=>{let l=a/9.5%1,u=V(I((l-.42)/.06))*(1-V(I((l-.92)/.06)));if(c.q.identity(),c.g=0,e<10)if(e===0)c.p.set(-1.25,.05,0),n(c,1.35,1.8,.06);else if(e===1)c.p.set(-1.25,.05+.72,.04),n(c,1.35,.16,.08),c.g=.85;else if(e<7){let g=[.9,.7,.95,.6,.8][e-2];c.p.set(-1.25-.5+g/2,.05+.42-(e-2)*.17,.04),n(c,g,.05,.05),c.g=.08}else if(e===7)c.p.set(-1.25+.2,.05-.6,.04),n(c,.7,.09,.06),c.g=.15+u*.85;else{let g=V(I((l-.46)/.05))*(1-V(I((l-.92)/.06)));if(g<.01){c.k=.001;return}e===8?s(c,-1.25-.45,.05-.6,-1.25-.33,.05-.72,.05*g,.08):s(c,-1.25-.33,.05-.72,-1.25-.1,.05-.42,.05*g,.08),c.g=1}else if(e<50){let g=e-10,p=Math.floor(g/10),v=g%10,[S,T]=_[p];O.set(S,d+v*.085,T),Q.set(-1.25+(j[e]-.5)*.5,.05+(j[(e+5)%B]-.5)*.6,.05);let U=V(I((l-.12-(p*10+9-v)*.006)/.14)),W=p===0?V(I((l-.56-v*.012)/.16)):0,q=V(I((l-.9-j[e]*.04)/.06)),it=U*(1-W),st=it;q>0&&(it=(p===0?0:1)*(1-q),st=it),c.p.copy(O).lerp(Q,it),c.p.y+=Math.sin(it*Math.PI)*.9;let ot=1-V(I((st-.85)/.15))*.999;c.q.setFromAxisAngle(Q.set(0,1,0),j[e]*.6),n(c,.46*ot+.001,.07,.46),c.g=1}else{c.k=.001;return}}})(),(()=>{let x=[[-2.3,1.15],[-2.3,0],[-2.3,-1.15]],m=1.6,r=-.15,_=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},d=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),_(n,Math.hypot(a-s,c-e)+l,l,l)};return(n,s,e)=>{if(w.setFromEuler(ct.set(.08,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,n<15){let a=Math.floor(n/5),c=n%5,[l,u]=x[a],g=Math.sin(s*.8+a*2)*.05;e.p.set(l,u+g,0),a<2?c===0?(_(e,1,.63,.04),e.g=a?.3:.08):c===1?(e.p.y+=.18,e.p.z+=.03,_(e,1,.1,.04),e.g=.02):c===2?(e.p.x-=.27,e.p.z+=.03,_(e,.17,.13,.04),e.g=1):c===3?(e.p.y-=.17,e.p.z+=.03,_(e,.6,.05,.03),e.g=.5):a===1?(e.p.x+=.33,e.p.y-=.17,e.p.z+=.03,_(e,.16,.1,.03),e.g=1):e.k=.001:c===0?_(e,.48,.9,.05):c===1?(e.p.z+=.03,_(e,.4,.74,.03),e.g=.25+.15*Math.sin(s*2)):c===2?(e.p.z+=.06,_(e,.2,.2,.03),e.g=1):e.k=.001}else if(n<75){let a=n-15,c=Math.floor(a/20),l=a%20,[u,g]=x[c],p=(s*.3+l/20+c*.17)%1,v=u+.6,S=m-.75;e.p.set(v+(S-v)*p,g+(r-g)*V(p),.05+Math.sin(p*Math.PI)*.3),_(e,.1,.1,.1),e.g=.95,e.k*=.2+.8*Math.sin(p*Math.PI)}else if(n<85){let a=n-75,c=.65+.2*Math.sin(s*1.8);a===0?(e.p.set(m,r-.78,0),_(e,1.75,.1,.5)):a===1?(e.p.set(m,r-.66,0),_(e,1.55,.1,.45)):a<6?(e.p.set(m-.6+(a-2)*.4,r-.1,0),_(e,.15,1,.15),e.g=c):a===6?(e.p.set(m,r+.46,0),_(e,1.7,.12,.45)):a===7?(d(e,m-.85,r+.55,m,r+.95,.09,0),e.g=1):a===8?(d(e,m,r+.95,m+.85,r+.55,.09,0),e.g=1):(e.p.set(m,r+.68,.1),_(e,.18,.12,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=[[-2.35,1.3],[2.35,1.3],[-2.35,-1.3],[2.35,-1.3]],m=(_,d,n,s)=>{_.k=d,_.h=n/.3/d,_.d=s/.16/d},r=(_,d,n,s,e,a,c)=>{_.p.set((d+s)/2,(n+e)/2,c),_.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(e-n,s-d)),m(_,Math.hypot(s-d,e-n)+a,a,a)};return(_,d,n)=>{if(w.setFromEuler(ct.set(.1,Math.sin(d*.2)*.15,0)),n.q.identity(),n.g=0,_<6)_===0?(n.p.set(0,0,0),m(n,1.7,1.2,.06)):_===1?(n.p.set(0,.48,.04),m(n,1.7,.14,.06),n.g=.9):_===2?(n.p.set(-.38,.02,.05),m(n,.75,.6,.05),n.g=.3):(n.p.set(.42,.18-(_-3)*.17,.05),m(n,.6-(_-3)*.1,.06,.05),n.g=.12);else if(_<26){let s=_-6,e=Math.floor(s/5),a=s%5,[c,l]=x[e],u=Math.sin(d*.8+e*1.7)*.05;n.p.set(c,l+u,0),e===0?a===0?(m(n,.95,.6,.04),n.g=.15):a===1?(n.p.x-=.25,n.p.z+=.03,m(n,.16,.12,.04),n.g=1):a===2?(n.p.y-=.16,n.p.z+=.03,m(n,.6,.05,.03),n.g=.5):n.k=.001:e===1?a===0?(m(n,.9,.6,.05),n.g=.1):a<4?(n.p.x+=(a-2)*.22,n.p.z+=.04,m(n,.1,.1,.05),n.g=a-1===Math.floor(d*2.5)%3?1:.4):r(n,c-.25,l+u-.3,c-.38,l+u-.48,.09,0):e===2?a===0?(m(n,.9,.58,.05),n.g=.1):a<3?(r(n,c+(a===1?-1:1)*.42,l+u+.25,c,l+u-.02,.06,.04),n.g=.9):n.k=.001:a===0?(n.p.x-=.12,m(n,.65,.45,.35),n.g=.12):a===1?(n.p.x+=.37,n.p.y-=.06,m(n,.3,.33,.33),n.g=.5):a<4?(n.p.x+=a===2?-.28:.35,n.p.y-=.28,n.p.z+=.18,m(n,.16,.16,.06),n.g=.9):n.k=.001}else if(_<98){let s=_-26,e=Math.floor(s/18),a=s%18,[c,l]=x[e],u=Math.sign(c)*.85,g=Math.sign(l)*.35,p=c-Math.sign(c)*.55,v=l-Math.sign(l)*.1;if(a<10){let S=(a+.5)/10;n.p.set(u+(p-u)*S,g+(v-g)*S,0),m(n,.07,.03,.03),n.g=.15}else{let S=a<14?1:-1,T=(d*.35+a%4/4+e*.13)%1,U=S>0?T:1-T;n.p.set(u+(p-u)*U,g+(v-g)*U,.04),m(n,.11,.11,.11),n.g=1,n.k*=.3+.7*Math.sin(T*Math.PI)}}else{n.k=.001;return}n.p.applyQuaternion(w),n.q.premultiply(w)}})(),(()=>{let _=[[-.485,.395],[.955,.395],[-.485,-.555],[.955,-.555]],d=1.33,n=.85,s=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},e=[.1,.25,.2,.42,.38,.55,.5,.7,.66,.85,.92];return(a,c,l)=>{let u=c/12%1,g=V(I((u-.9)/.07));w.setFromEuler(ct.set(.12,-.25+Math.sin(c*.2)*.12,0)),l.q.identity(),l.g=0;let p=T=>{let U=1-V(I((u-.06-T*.07)/.16));return[_[T][0],_[T][1]+U*.9+g*.3,U*1.6+g*1.2,(1-U*.3)*(1-g)]},v=T=>V(I((u-.32-T*.07)/.2)),S=(T,U,W,q,it,st)=>{let[ot,ut,vt,Bt]=p(T);l.p.set(ot+U*Bt,ut+W*Bt,.05+st+vt),s(l,q*Bt+.001,it*Bt+.001,.03)};if(a===0)l.p.set(0,0,-.04),s(l,3.4,2.1,.06);else if(a===1)l.p.set(-3.4/2+.25,0,.01),s(l,.42,2.1-.1,.04),l.g=.05;else if(a<6){let T=a-2;l.p.set(-3.4/2+.25,.45-T*.24,.04),s(l,.26,.07,.03),l.g=T===Math.floor(c*.5)%4?.9:.15}else if(a===6)l.p.set(.25,2.1/2-.09,.01),s(l,3.4-.55,.1,.04),l.g=.05;else if(a===7)l.p.set(-3.4/2+.25,2.1/2-.16,.04),s(l,.16,.16,.04),l.g=1;else if(a<12){let[T,U,W,q]=p(a-8);l.p.set(T,U,.02+W),s(l,d*q+.001,n*q+.001,.04),l.g=.04}else if(a<17){let T=a-12,U=v(0);S(0,-.12-(1-U)*.3,.3-T*.15,(.8-T%2*.2)*U,.05,0),l.g=.15}else if(a<22){let T=a-17,U=v(0);S(0,.5,.3-T*.15,.1*U,.08,0),l.g=T%2?.2:1}else if(a<32){let T=a-22,U=I(v(1)*10-T),[W,q,it,st]=p(1);if(U<=0){l.k=.001;return}let ot=-.55+T*.11,ut=-.3+e[T]*.6,vt=ot+.11*U,Bt=ut+(e[T+1]-e[T])*.6*U;l.p.set(W+(ot+vt)/2*st,q+(ut+Bt)/2*st,.08+it),l.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(Bt-ut,vt-ot)),s(l,(Math.hypot(vt-ot,Bt-ut)+.04)*st,.045*st,.045),l.g=1}else if(a<36){let T=a-32;S(1,0,-.3+T*.2,1.15,.012,-.01),l.g=.05}else if(a<42){let T=a-36,U=(.2+T*37%5*.11)*v(2);S(2,-.5+T*.2,-.32+U/2,.12,U,0),l.g=T===3?.9:.25}else if(a<46){let T=a-42,U=v(3),W=-.55+T*.2,q=(.35+T%2*.1)*U;S(3,W+q/2,.27-T*.15,q,.08,0),l.g=.3}else if(a<48){let T=a-46,U=V(I((u-.62)/.06)),[W,q,it,st]=p(3);if(U<=0){l.k=.001;return}let ot=T===0?[.34,-.25,.42,-.33]:[.42,-.33,.58,-.12];l.p.set(W+(ot[0]+ot[2])/2*st,q+(ot[1]+ot[3])/2*st,.09+it),l.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(ot[3]-ot[1],ot[2]-ot[0])),s(l,(Math.hypot(ot[2]-ot[0],ot[3]-ot[1])+.06)*st*U,.06*st,.05),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let m=[-2.1,-.7],r=[2.1,.7],_=44,d=[.17,.33,.5,.67,.83],n=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a)=>a.set(m[0]+(r[0]-m[0])*e,m[1]+(r[1]-m[1])*e+.55*Math.sin(e*Math.PI*3),0);return(e,a,c)=>{let l=a/11%1,u=V(I((l-.92)/.06)),g=V(I((l-.45)/.3))*(1-u);if(w.setFromEuler(ct.set(.35,Math.sin(a*.2)*.12,0)),c.q.identity(),c.g=0,e<3){let p=[[0,0,.5,.92,.1,.05],[0,.04,.38,.66,.11,.3],[0,-.38,.12,.05,.11,.9]][e];c.p.set(m[0]-.45+p[0],m[1]+p[1],p[4]-.05),n(c,p[2],p[3],.06),c.g=p[5]}else if(e<6||e>=93&&e<96)c.p.set(r[0]+.45,r[1],0),c.q.setFromAxisAngle(R.set(0,0,1),(e<6?e-3:e-90)*(Math.PI/12)),n(c,.56,.56,.1),c.g=.6+.4*V(I((l-.72)/.06))*(1-u);else if(e<6+_){let p=e-6;s(p/_,O),s((p+1)/_,Q),c.p.copy(O).add(Q).multiplyScalar(.5),c.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(Q.y-O.y,Q.x-O.x)),n(c,O.distanceTo(Q)*.62,.085,.085),c.g=.12*(1-g*.5)}else if(e<6+_+10){let p=e-6-_,v=Math.floor(p/2),S=v===2;s(d[v],c.p),c.p.z=.04,c.q.setFromAxisAngle(R.set(0,0,1),p%2*(Math.PI/4));let T=S?I((l-.12)/.05)*(1-I((l-.55)/.08)):0,U=1+T*.5*Math.abs(Math.sin(a*4));n(c,.22*U,.22*U,.1),c.g=S?.2+T*.8:.15}else if(e<6+_+10+30){let p=e-6-_-10,v=p/30,S=(p+1)/30,T=I(g*30-p);if(T<=0){c.k=.001;return}let U=0,W=.95,q=m[0]+(r[0]-m[0])*v,it=m[1]+(r[1]-m[1])*v+W,st=m[0]+(r[0]-m[0])*(v+(S-v)*T),ot=m[1]+(r[1]-m[1])*(v+(S-v)*T)+W,ut=Math.sin(v*Math.PI);c.p.set((q+st)/2+U,(it+ot)/2-W*(1-ut)*0,.3+ut*.2),c.p.y-=W*(1-ut),c.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(ot-it,st-q)),n(c,Math.hypot(st-q,ot-it)*.75+.001,.1,.1);let vt=a*.6%1;c.g=.75+.25*(Math.abs(v-vt)<.05?1:0)}else if(e<93){let p=e-90,v=(a*1.5-p*.25)%1;c.p.set(m[0]-.05+p*.12,m[1]+.35+p*.05,0),n(c,.04,.12+p*.08,.04),c.g=v<.5?.9:.2}else{c.k=.001;return}c.p.applyQuaternion(w),c.q.premultiply(w)}})(),(()=>{let m=[1.6,0,-1.6],r=1.45,_=(d,n,s,e)=>{d.k=n,d.h=s/.3/n,d.d=e/.16/n};return(d,n,s)=>{let e=n/12%1,a=V(I((e-.92)/.06));if(w.setFromEuler(ct.set(.32,-.45+Math.sin(n*.2)*.1,0)),s.q.identity(),s.g=0,d<2)s.p.set(0,-.78,d?.3:-.3),_(s,5.8,.06,.06),s.g=.12;else if(d<16){let c=d-2,l=((c*.41-n*.7)%5.74+5.74)%5.74-2.87;s.p.set(l,-.84,0),_(s,.12,.05,.9),s.g=.03}else if(d<37){let c=d-16,l=Math.floor(c/7),u=c%7,g=V(I(l===0?e/.08:(e-(l===1?.2:.48))/.18));if(g<=0){s.k=.001;return}let p=l===0?1:I((e-(l===1?.38:.66))/.04),v=m[l]-(1-g)*4.6,S=1-a,T=-.25,U=l===0?1:p;if(u===0)s.p.set(v,T,0),_(s,r*S+.001,.72*S,.56),s.g=.06;else if(u===1)s.p.set(v,T+.39*S,0),_(s,(r-.08)*S+.001,.06*S,.5),s.g=.2+U*.6;else if(u===2)s.p.set(v,T+.1*S,.29),_(s,(r-.26)*S+.001,.2*S,.02),s.g=.1+U*.9;else if(u<5)s.p.set(v+(u===3?-.45:.45)*S,-.66,.29),s.q.setFromAxisAngle(R.set(0,0,1),-n*3*(1+(1-g)*3)),_(s,.24*S+.001,.24*S,.06),s.g=.3;else if(u===5){if(l===0){s.k=.001;return}let W=p>0&&p<1?1:I(1-(e-(l===1?.42:.7))/.1);s.p.set(v+r/2+.07,T-.18,0),_(s,.18*S*(.3+p*.7)+.001,.07*S,.07),s.g=.3+W*.7}else s.p.set(v,T-.34*S,0),_(s,(r-.1)*S+.001,.04,.5),s.g=U*.8}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let s=(c,l,u,g)=>{c.k=l,c.h=u/.3/l,c.d=g/.16/l},e=(c,l,u,g,p,v,S)=>{c.p.set((l+g)/2,(u+p)/2,S),c.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(p-u,g-l)),s(c,Math.hypot(g-l,p-u)+v,v,v)},a=(c,l)=>l.set(-.42+c%4*.28,.78-Math.floor(c/4)*.3,.05);return(c,l,u)=>{let g=l/9%1,p=V(I((g-.18)/.08))*(1-V(I((g-.3)/.03))),v=g>.3&&g<.34?.85:1,S=V(I((g-.33)/.1))*(1-V(I((g-.82)/.08)));if(w.setFromEuler(ct.set(.05,-.35+Math.sin(l*.25)*.15,.04)),u.q.identity(),u.g=0,c===0)u.p.set(0,0,-.06),s(u,1.25,2.45,.12),u.g=.05;else if(c===1)u.p.set(0,0,.005),s(u,1.1,2.2,.02),u.g=.03;else if(c===2)u.p.set(0,2.2/2-.07,.03),s(u,.3,.07,.03);else if(c===3)u.p.set(0,-2.2/2+.05,.03),s(u,.34,.025,.02),u.g=.4;else if(c<24){let T=c-4,U=T===9;a(T,u.p);let W=U?(1+p*.2)*v:1;U&&(u.p.z+=p*.18),s(u,.2*W,.2*W,.05),u.g=U?1:.08+T*7%5*.04}else if(c<28)u.p.set(-.42+(c-24)*.28,-.84,.06),s(u,.2,.2,.05),u.g=.12;else if(c===28)u.p.set(0,-.84,.025),s(u,1.1-.1,.3,.02),u.g=.06;else if(c===29){if(S<=0){u.k=.001;return}a(9,O),u.p.set(O.x*(1-S),O.y*(1-S),.12),s(u,.2+(1.1-.2)*S,.2+(2.2-.2)*S,.03),u.g=.08+(1-S)*.9}else if(c<35){let T=c-30,U=S>.98?V(I((g-.45-T*.04)/.08))*(1-V(I((g-.8)/.03))):0;if(U<=0){u.k=.001;return}let W=[[0,.9,1,.22,.85],[0,.45,.9,.45,.2],[0,-.1,.9,.45,.2],[0,-.55,.9,.3,.15],[0,-.88,.7,.16,1]][T];u.p.set(W[0]+(1-U)*.6,W[1],.16),s(u,W[2]*U+.001,W[3],.03),u.g=W[4]}else{u.k=.001;return}u.p.applyQuaternion(w),u.q.premultiply(w)}})(),(()=>{let _=[9,35],d=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},n=(s,e,a,c,l,u,g)=>{s.p.set((e+c)/2,(a+l)/2,g),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),d(s,Math.hypot(c-e,l-a)+u,u,u)};return(s,e,a)=>{let c=e/11%1,l=I((c-.05)/.7)*52,u=V(I((c-.92)/.06));if(w.setFromEuler(ct.set(.3,-.3+Math.sin(e*.2)*.12,0)),a.q.identity(),a.g=0,s<104){let g=s>=52,p=s%52,v=p%13,S=Math.floor(p/13),T=g?-.6:.7,U=l>p+.5,W=g||_.includes(p),q=U&&W?V(I(l-p-.5))*(1-u):0;a.p.set(-1+v*.21,T+.315-S*.21,q*.12);let it=Math.abs(l-p-.5)<.5&&c<.76?1:0;d(a,.17,.17,.05+q*.08),a.g=W&&q>0?.3+q*.7:.06+it*.25}else if(s<107){let g=[[0,0,.62,.48,.05],[0,.2,.62,.08,.25],[-.12,-.05,.28,.2,.12]][s-104];a.p.set(-1.75+g[0],.7+g[1],.02*(s-104)),d(a,g[2],g[3],.05),a.g=g[4]}else if(s<110){let g=[[0,0,.36,.66,.05],[0,.02,.28,.52,.2],[0,.12,.1,.1,1]][s-107];a.p.set(-1.75+g[0],-.6+g[1],.02*(s-107)),d(a,g[2],g[3],.06),a.g=g[4]}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},d=[[[-1,1,0,.1],[1,1,0,.1],[0,.1,0,-1]],[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],[[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]],[[-1,-1,-1,1],[-1,1,1,1],[1,1,1,0],[1,0,-1,0],[-.3,0,1,-1]],[[1,1,-1,1],[-1,1,-1,0],[-1,0,1,0],[1,0,1,-1],[1,-1,-1,-1]]].flatMap((n,s)=>n.map(e=>[s,...e]));return(n,s,e)=>{let a=s/10%1,c=V(I((a-.92)/.06)),l=V(I((a-.52)/.1))*(1-c);w.setFromEuler(ct.set(.1,-.3+Math.sin(s*.22)*.12,0)),e.q.identity(),e.g=0;let u=.78,g=1.12+(1-l)*.9,p=.2+(1-l)*1.2;if(n===0)e.p.set(0,0,-.04),m(e,2.2,2.7,.06),e.g=.03;else if(n===1)e.p.set(-.6,.75,.04),m(e,.6,.6,.08),e.g=1;else if(n<4)e.p.set(n===2?.25:.12,n===2?.92:.76,.02),m(e,n===2?.95:.7,.09,.03),e.g=.2;else if(n===4){let v=1+.05*Math.sin(s*3);e.p.set(0,.55,.04),m(e,.5*v,.18*v,.05),e.g=1}else if(n<15){let v=n-5,S=Math.floor(v/2),T=V(I((a-.15-S*.06)/.05))*(1-c);e.p.set(-.8+S*.3,.15,.04+T*.06),e.q.setFromAxisAngle(R.set(0,0,1),v%2*(Math.PI/4));let U=1+T*.25*(1-I((a-.2-S*.06)/.05));m(e,.17*U,.17*U,.05),e.g=.1+T*.9}else if(n<18)e.p.set(-.68+(n-15)*.68,-.5,.02),m(e,.56,.9,.04),e.g=.12+(n===16?.1:0);else if(n<21)e.p.set(-.25+(n===20?-.2:0),-1.08-(n-18)*.1,.02),m(e,1.5-(n-18)*.25,.04,.02),e.g=.1;else if(n===21){if(l<=0){e.k=.001;return}e.p.set(u,g,p),m(e,1,.4,.06),e.g=.9}else if(n<22+d.length){if(l<=0){e.k=.001;return}let[v,S,T,U,W]=d[n-22],q=u-.36+v*.18,it=.05,st=.1;r(e,q+S*it,g+T*st,q+U*it,g+W*st,.03,p+.04),e.g=.04}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let _=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},d=(s,e,a,c,l,u,g)=>{s.p.set((e+c)/2,(a+l)/2,g),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),_(s,Math.hypot(c-e,l-a)+u,u,u)},n=[[0,.62,.8,.22],[0,.12,.8,.6],[0,-.48,.8,.4]];return(s,e,a)=>{let c=e/14%1,l=1-V(I((c-.93)/.05)),u=I(c/.2),g=V(I((c-.24)/.1)),p=V(I((c-.36)/.12)),v=V(I((c-.76)/.06));if(w.setFromEuler(ct.set(.08,Math.sin(e*.22)*.18,0)),a.q.identity(),a.g=0,s<20){let S=s<10?-1:1,T=s%10,U=S*.72*p,W=l;if(T<4){let q=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]][T],it=I(u*4-T);if(it<=0){a.k=.001;return}let st=U+q[0]*.95/2*W,ot=q[1]*1.9/2*W,ut=st+(q[2]-q[0])*.95/2*W*it,vt=ot+(q[3]-q[1])*1.9/2*W*it;d(a,st,ot,ut,vt,.05,.07),a.g=.85-g*.5}else if(T===4){if(g<=0){a.k=.001;return}a.p.set(U,0,-.02),_(a,.95*W*g+.001,1.9*W,.1),a.g=.05}else if(T===5){if(g<=0){a.k=.001;return}a.p.set(U,0,.035),_(a,(.95-.1)*W*g+.001,(1.9-.14)*W,.02),a.g=.04+v*.25}else if(T<9){let q=n[T-6],it=I(u*3-(T-6));if(it<=0){a.k=.001;return}a.p.set(U+q[0],q[1]*W,.06),_(a,q[2]*W*it+.001,(.025+(q[3]-.025)*g)*W,.03),a.g=T===6?.3+g*.6:.4-g*.25+v*.2}else{if(p<=.5){a.k=.001;return}a.p.set(U,(1.9/2-.12)*W,.07),_(a,S<0?.26:.07,.06,.03)}}else if(s<26){let S=s-20,T=Math.floor(S/2),U=V(I((c-.52-T*.05)/.05))*(1-v);if(U<=0){a.k=.001;return}let W=[-.95,0,.95][T],q=1.25+(T===1?.2:0),it=.22*U;S%2===0?d(a,W-it*.8,q,W-it*.2,q-it*.6,.06,.3):d(a,W-it*.2,q-it*.6,W+it,q+it*.7,.06,.3),a.g=1}else if(s<29){if(v<=0){a.k=.001;return}a.p.set(0,1.25,.3+(1-v)*.8),a.q.setFromAxisAngle(R.set(0,0,1),(s-26)*(Math.PI/6)+e*.4);let S=.5*v*l;_(a,S+.001,S,.08),a.g=1}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let m=[[-2.15,.85],[2.15,.85],[-2.15,-.8],[2.15,-.8]],r=(d,n,s,e)=>{d.k=n,d.h=s/.3/n,d.d=e/.16/n},_=(d,n,s,e,a,c,l)=>{d.p.set((n+e)/2,(s+a)/2,l),d.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(a-s,e-n)),r(d,Math.hypot(e-n,a-s)+c,c,c)};return(d,n,s)=>{let e=n/11%1,a=1-V(I((e-.92)/.06)),c=e>.1?(e<.16?Math.sin(e*300)>0?1:.2:1)*a:0;w.setFromEuler(ct.set(.18,-.3+Math.sin(n*.2)*.15,0)),s.q.identity(),s.g=0;let l=u=>V(I((e-.24-u*.1)/.08))*a;if(d<10){let u=[[0,-.86,0,2.2,.06,1.3,.04],[0,-.2,0,1.6,1.25,.8,.05],[0,.47,0,1.78,.1,.95,.1],[0,-.55,.41,.36,.55,.02,.02],[0,.2,.42,.9,.16,.04,.1+c*.9],[-.5,0,.41,.34,.24,.02,0],[.5,0,.41,.34,.24,.02,0],[-.5,-.45,.41,.34,.24,.02,0],[.5,-.45,.41,.34,.24,.02,0],[.12,-.56,.43,.04,.04,.02,.9]][d];s.p.set(u[0],u[1],u[2]),r(s,u[3],u[4],u[5]),s.g=u[6],d>=5&&d<9&&(s.g=.1+.7*V(I((e-.18-(d-5)*.03)/.05))*a)}else if(d<24){let u=d<14?0:d<17?1:d<20?2:3,g=l(u),[p,v]=m[u];if(g<=0){s.k=.001;return}let S=(1-g)*1.2,T=g;if(u===0){let U=[[0,0,.9,.62,.08],[0,.25,.9,.1,.9],[-.1,.02,.6,.06,.25],[-.18,-.14,.44,.06,.25]][d-10];s.p.set(p+U[0]*T,v+U[1]*T,S+(d>10?.04:0)),r(s,U[2]*T+.001,U[3]*T,.05),s.g=U[4]}else if(u===1)d===14?(s.p.set(p,v,S),r(s,.9*T+.001,.58*T,.06),s.g=.1):(_(s,p+(d===15?-1:1)*.42*T,v+.27*T,p,v-.04*T,.06*T+.001,S+.05),s.g=.9);else if(u===2)d===17?(s.p.set(p,v+.12*T,S),s.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),r(s,.42*T+.001,.42*T,.1),s.g=1):d===18?(s.p.set(p,v+.12*T,S+.06),r(s,.14*T+.001,.14*T,.04),s.g=.05):(_(s,p,v-.1*T,p,v-.32*T,.07*T+.001,S),s.g=.9);else{let U=[[0,0,.92,.54,.1],[-.3,.12,.2,.2,1],[.15,.14,.45,.05,.3],[.1,-.1,.6,.05,.2]][d-20];s.p.set(p+U[0]*T,v+U[1]*T,S+(d>20?.04:0)),r(s,U[2]*T+.001,U[3]*T,.04),s.g=U[4]}}else if(d<56){let u=d-24,g=Math.floor(u/8),p=u%8,[v,S]=m[g],T=I((e-.3-g*.1)*14-p*.3)*a;if(T<=0){s.k=.001;return}let U=v-Math.sign(v)*.55,W=S,q=Math.sign(v)*.9,it=S*.35,st=(p+.5)/8;s.p.set(U+(q-U)*st,W+(it-W)*st,.1),r(s,.08*T+.001,.05,.05),s.g=.9}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let r=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},_=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),r(n,Math.hypot(a-s,c-e)+l,l,l)},d=(n,s,e,a,c)=>{let l=.9-n*.6;return c.set(-1.95+2.15*s,l*(1-s)+e*Math.sin(s*Math.PI)*.55*Math.sin(s*9+n*1.7+a*.6),e*Math.sin(s*Math.PI)*.45*Math.cos(s*7+n*2.1)),c};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.32)/.2))+V(I((a-.9)/.08)),l=I((a-.55)/.15),u=V(I((a-.7)/.05))*(1-V(I((a-.9)/.05)));if(w.setFromEuler(ct.set(.2,-.25+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,n<8){let g=n%4,p=n>=4,v=.9-g*.6;e.p.set(-2.3,v+(p?.2:-.05),0),r(e,p?.16:.26,p?.16:.26,p?.16:.2),e.g=p?.5:.15}else if(n<56){let g=n-8,p=Math.floor(g/12),v=g%12;d(p,v/12,c,s,O),d(p,(v+1)/12,c,s,Q),e.p.copy(O).add(Q).multiplyScalar(.5),K.copy(Q).sub(O).normalize(),e.q.setFromUnitVectors(R.set(1,0,0),K),r(e,O.distanceTo(Q)+.03,.05,.05),e.g=.12+(1-c)*.6}else if(n<66){let g=n-8-48,p=I(l*10-g);if(p<=0){e.k=.001;return}let v=.2+g*.17;e.p.set(v+.085*p,0,0),r(e,.17*p+.001,.07,.07),e.g=1}else if(n<69){let g=[[0,0,.52,.98,.1,.05],[0,.02,.42,.8,.12,.05+u*.9],[0,.42,.12,.04,.13,.3]][n-8-48-10];e.p.set(2.25+g[0],g[1],.02*(n-8-48-10)),r(e,g[2],g[3],g[4]),e.g=g[5]}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(_,d,n,s)=>{_.k=d,_.h=n/.3/d,_.d=s/.16/d},r=(_,d,n,s,e,a,c)=>{_.p.set((d+s)/2,(n+e)/2,c),_.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(e-n,s-d)),m(_,Math.hypot(s-d,e-n)+a,a,a)};return(_,d,n)=>{let s=d/11%1,e=1-V(I((s-.92)/.06)),a=l=>V(I((s-.1-l*.15)/.04))*e,c=V(I((s-.72)/.06))*e;if(w.setFromEuler(ct.set(.32,Math.sin(d*.2)*.2,0)),n.q.identity(),n.g=0,_===0)n.p.set(0,-.35,-.1),m(n,3.4,1.5,.16),n.g=.04;else if(_<5){let l=_-1;n.p.set(-1.2+l*.8,-.55,.02),m(n,.42,.62,.12),n.g=.08}else if(_<9){let l=_-5,u=-.6+a(l)*1.2;n.p.set(-1.2+l*.8,-.55+Math.sin(u)*.18,.12+Math.cos(u)*.18),n.q.setFromAxisAngle(O.set(1,0,0),u),m(n,.12,.08,.42),n.g=.2+a(l)*.8}else if(_<13){let l=_-9;n.p.set(-1.2+l*.8,0,.02),m(n,.16,.16,.1+a(l)*.08),n.g=.1+a(l)*.9}else if(_<16){n.p.set(0,.95,0),n.q.setFromAxisAngle(R.set(0,0,1),(_-13)*(Math.PI/6));let l=.55*(1+c*.12);m(n,l,l,.12+c*.1),n.g=.15+c*.85}else if(_<28){if(c<=0){n.k=.001;return}let l=_-16,u=l/12*Math.PI*2+d*.3,g=.5+c*.25+.05*Math.sin(d*4+l);r(n,Math.cos(u)*g,.95+Math.sin(u)*g,Math.cos(u)*(g+.18*c),.95+Math.sin(u)*(g+.18*c),.05,.02),n.g=1}else if(_===28)n.p.set(0,.45,-.05),m(n,.08,.5,.08),n.g=.1+c*.5;else{n.k=.001;return}n.p.applyQuaternion(w),n.q.premultiply(w)}})(),(()=>{let d=[-2.3,.35],n=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a,c,l,u,g,p)=>{e.p.set((a+l)/2,(c+u)/2,p),e.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(u-c,l-a)),n(e,Math.hypot(l-a,u-c)+g,g,g)};return(e,a,c)=>{let l=a/10%1,u=1-V(I((l-.92)/.06));if(w.setFromEuler(ct.set(.12,-.3+Math.sin(a*.2)*.12,0)),c.q.identity(),c.g=0,e===0)c.p.set(1.25,0,-.05),n(c,1.9,2.3,.08),c.g=.04;else if(e===1)c.p.set(1.25,2.3/2-.16,.01),n(c,1.9-.12,.16,.04),c.g=.9;else if(e<27){let g=e-2,p=Math.floor(g/5),v=g%5,S=.06+p*.13,T=V(I((l-S)/.1));if(l<S||u<=.02){c.k=.001;return}let U=I((T-.8)/.2),W=2.3/2-.5-p*.38,q=d[0]+(1.25-d[0])*T,it=d[1]+(W-d[1])*T+Math.sin(T*Math.PI)*.5,st=.06+Math.sin(T*Math.PI)*.4,ot=.7+(1.9-.3-.7)*U,ut=.45+(.28-.45)*U;if(v===0)c.p.set(q,it,st),n(c,ot*u+.001,ut,.04),c.g=.12+(1-U)*.1;else if(v<3){if(U>=1){c.k=.001;return}let vt=v===1?-1:1,Bt=1-U;s(c,q+vt*ot/2*.95,it+ut/2*.9,q,it-ut*.08,.05*Bt+.001,st+.03),c.g=.9}else{let vt=I((l-S-.1)/.03)*u;if(vt<=0){c.k=.001;return}let Bt=1.25+1.9/2-.32,te=.1*vt;v===3?s(c,Bt-te,it,Bt-te*.3,it-te*.8,.045,st+.04):s(c,Bt-te*.3,it-te*.8,Bt+te*1.2,it+te,.045,st+.04),c.g=1}}else if(e<31){let g=[[0,-.28,.62,.05,.4],[-.3,0,.05,.56,.4],[.3,0,.05,.56,.4],[0,0,.62,.56,.05]][e-27];c.p.set(-.55+g[0],-1+g[1],e===30?-.2:0),n(c,g[2],g[3],g[4]),c.g=.05}else{c.k=.001;return}c.p.applyQuaternion(w),c.q.premultiply(w)}})(),(()=>{let m=[.25,.55,.85],r=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},_=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),r(n,Math.hypot(a-s,c-e)+l,l,l)},d=(n,s)=>s.set(-2.3+4.1*n,-.65+.55*n+.28*Math.sin(n*Math.PI*2),0);return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.92)/.06)),l=V(I((a-.06)/.72)),u=V(I((a-.78)/.06))*c;if(w.setFromEuler(ct.set(.45,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,n<30)d(n/30,O),d((n+.6)/30,Q),e.p.copy(O).add(Q).multiplyScalar(.5),e.p.z=-.1,e.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(Q.y-O.y,Q.x-O.x)),r(e,O.distanceTo(Q),.05,.3),e.g=(n+.5)/30<l?.55:.08;else if(n<36){let g=Math.floor((n-30)/2),p=(n-30)%2,v=l>m[g]?c:0;d(m[g],e.p),e.p.y+=.32+(p?.24:0),e.p.z=.2,p?(r(e,.16,.16,.16),e.g=.1+v*.9):(r(e,.05,.5,.05),e.g=.1)}else if(n<39){let g=1-u*.9;d(Math.min(l,.98),e.p),e.p.y+=.22*g,e.p.z=.05,n===36?(r(e,.42*g+.001,.42*g,.42),e.g=.3):n===37?(e.p.z+=.02,r(e,.08*g+.001,.43*g,.44),e.g=1):(e.p.x+=.1*g,e.p.y-=.05*g,e.p.z+=.22,r(e,.14*g+.001,.1*g,.01),e.g=.6)}else if(n<43){let g=[[0,.1,.9,.85,.7,.05],[0,.6,1.05,.12,.8,.2],[0,-.12,.26,.4,.02,.1+u*.9],[0,-.34,.5,.05,.3,.1]][n-39];d(1,O),e.p.set(O.x+.35+g[0],O.y+.1+g[1],n===41?.36:0),r(e,g[2],g[3],g[4]),e.g=g[5]}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let _=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},d=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),_(n,Math.hypot(a-s,c-e)+l,l,l)};return(n,s,e)=>{let a=s/8%1,c=Math.floor(s/8*4)%6,l=6-c;if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,n<5){let u=[[0,0,1.4,1.7,.06,.04],[0,.72,1.4,.14,.07,.9],[-.38,.25,.42,.5,.08,.2],[.12,.25,.42,.5,.08,.2],[-.13,-.32,.9,.3,.08,.15]][n];e.p.set(-1.55+u[0],u[1],n?.04:-.03),_(e,u[2],u[3],u[4]),e.g=u[5]}else if(n<11){let u=n-5,g=u===0?[0,0,1.4,1.7,.3,.04]:u===1?[0,.72,1.4,.14,.31,.5]:[-.1,.4-(u-2)*.28,1-u*3%4*.12,.08,.31,.18];e.p.set(1.55+g[0],g[1],u?.12:-.03),_(e,g[2],g[3],g[4]),e.g=g[5]}else if(n<23){let u=n-11,g=u<6?-1:1,p=u%6,v=(g<0?-1.55:1.55)+g*.95;e.p.set(v,-.7+p*.22,.05),_(e,.22,.16,.16),e.g=p<l?.75:.05}else if(n<29){let u=n-23,g=u>=3,p=(s*.25+u%3/3)%1,v=g?1.55-.75-(1.55- -1.55-1.5)*p:-1.55+.75+(1.55- -1.55-1.5)*p,S=g?-.38:.38;e.p.set(v,S+Math.sin(p*Math.PI)*.15,.25),_(e,.34,.22,.03),e.g=g?.35:1,e.k*=.3+.7*Math.sin(p*Math.PI)}else if(n<31)e.p.set(0,n===29?.38:-.38,.1),_(e,1.55- -1.55-1.5,.02,.02),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let _=[Array.from({length:8},(s,e)=>{let a=e/8*Math.PI*2;return[Math.cos(a)*.27,.12+Math.sin(a)*.27,.22,.07,a+Math.PI/2]}),[[0,.12,.4,.4,Math.PI/4],[0,.12,.16,.16,Math.PI/4]],[[-.2,.02,.09,.42,0],[.2,.02,.09,.42,0],[0,.27,.49,.09,0],[0,.36,.25,.09,0]]],d=[[0,0,1.7,1.15,0],[0,-.38,.9,.07,0]],n=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e};return(s,e,a)=>{let c=e/11%1,l=1-V(I((c-.92)/.06)),u=V(I((c-.03)/.15)),g=V(I((c-.3)/.14)),p=V(I((c-.44)/.12)),v=V(I((c-.6)/.2));if(w.setFromEuler(ct.set(.15,.2+Math.sin(e*.2)*.15,0)),a.q.identity(),a.g=0,s<33){let S=Math.floor(s/11),T=s%11,U=S-1,W=S===1,q=-U*.18*u,it=T<2?d[T]:_[S][T-2];if(!it){a.k=.001;return}let st=U*1.85*u,ot=-Math.abs(U)*.12*u,ut=l;if(W?(ut*=1+.15*p,st-=.9*v):(ot-=2.4*g,st+=U*.5*g,ut*=1-g),ut<=.02){a.k=.001;return}let vt=Math.cos(q),Bt=Math.sin(q);a.p.set(st+(it[0]*vt-it[1]*Bt)*ut,ot+(it[0]*Bt+it[1]*vt)*ut,(T?.06:0)+(W?.1:0)),a.q.setFromAxisAngle(R.set(0,0,1),q+it[4]),n(a,it[2]*ut,it[3]*ut,T?.06:.05),a.g=T===0?.05:T===1?.15:W?.6+.4*p:.6}else if(s<39){let S=s-33,T=I(v*1.3-S*.06)*l;if(T<=.02){a.k=.001;return}a.p.set(-.9*v+(.75+S*.3)*T,.15-S*.1*T,-.12-S*.06),a.q.setFromAxisAngle(R.set(0,0,1),-.1*S*T),n(a,1*T,1.35*T,.04),a.g=S%2?.15:.5}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let m=[{at:[-1.9,.7,.3],p:[[0,0,.9,.7,0,.08],[0,.02,.75,.5,0,.25],[.22,.12,.12,.12,Math.PI/4,1]]},{at:[1.8,.8,-.25],p:[[0,0,.8,1.05,0,.12],[0,.3,.5,.05,0,.3],[0,.16,.56,.04,0,.3],[.18,-.26,.2,.2,Math.PI/4,1],[.18,-.42,.06,.2,0,.9]]},{at:[-1.6,-.75,-.2],p:[[0,0,1,.75,0,.1],[0,.15,.9,.025,0,.4],[0,-.05,.9,.025,0,.4],[0,-.25,.9,.025,0,.4],[-.18,0,.025,.7,0,.4]]},{at:[1.7,-.65,.28],p:[[0,0,.75,1,0,.2],[0,.3,.5,.1,0,.8],[0,.12,.5,.04,0,.3]]}],r=[[[0,0,1,1.25,0,.15,.22],[-.46,0,.08,1.25,0,1,.24],[.05,.3,.55,.1,0,.8,.24]],[[0,0,1.2,.8,0,.12,.04],[-.3,.2,.72,.05,-.588,1,.06],[.3,.2,.72,.05,.588,1,.06],[0,-.22,.4,.08,0,.6,.06]],[[0,0,.85,1.1,0,.1,.04],[-.05,.3,.5,.05,0,.35,.06],[-.05,.15,.5,.05,0,.35,.06],[.12,-.22,.7,.08,.8,1,.1]]],_=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},d=(n,s,e,a,c,l,u,g)=>{let p=Math.cos(c),v=Math.sin(c);n.p.set(s+(u[0]*p-u[1]*v)*l,e+(u[0]*v+u[1]*p)*l,a+g),n.q.setFromAxisAngle(R.set(0,0,1),c+u[4])};return(n,s,e)=>{let a=s/11%1,c=1-V(I((a-.92)/.06)),l=V(I((a-.04)/.14)),u=V(I((a-.24)/.18)),g=V(I((a-.45)/.1)),p=V(I((a-.6)/.15));if(w.setFromEuler(ct.set(.12,.26+Math.sin(s*.2)*.15,0)),e.q.identity(),e.g=0,n<24){let v=Math.floor(n/6),S=m[v],T=S.p[n%6],U=l*(1-g)*c;if(!T||U<=.02){e.k=.001;return}let W=1-u,q=S.at[0]*W,it=.05+(S.at[1]-.05)*W+.06*v*u,st=S.at[2]*W;d(e,q,it,v*.09*u,st,U,T,n%6?.04:0),_(e,T[2]*U,T[3]*U,.04),e.g=T[5]}else if(n<35){let v=n-24,S=v<3?0:v<7?1:2,T=r[S][S===0?v:S===1?v-3:v-7],U=(S===0?g:p)*c;if(U<=.02){e.k=.001;return}let W=S===0?-1.7*p:S===1?0:1.7*p,q=S===0?.05:-.05+.1*(1-p);d(e,W,q,S?.25*(1-p):0,0,U,T,0),_(e,T[2]*U,T[3]*U,T[6]),e.g=T[5]}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=[1,4],r=(d,n,s,e)=>{d.k=n,d.h=s/.3/n,d.d=e/.16/n},_=(d,n,s,e,a,c,l)=>{d.p.set((n+e)/2,(s+a)/2,l),d.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(a-s,e-n)),r(d,Math.hypot(e-n,a-s)+c,c,c)};return(d,n,s)=>{let e=n/11%1,a=1-V(I((e-.92)/.06)),c=I((e-.05)/.22),l=V(I((e-.3)/.14)),u=I((e-.7)/.18);if(w.setFromEuler(ct.set(.2,.3+Math.sin(n*.2)*.15,0)),s.q.identity(),s.g=0,a<=.02){s.k=.001;return}if(d<6){let g=-1.5+d*.6,p=m.includes(d);if(p&&l<=.01){s.k=.001;return}s.p.set(g,-.95+(p?1.2*(1-l):0),p?.6*(1-l):0),r(s,.56,.3,.5),s.g=p?1:.1}else if(d<8){let g=-1.5+m[d-6]*.6,p=I(c*3.6-m[d-6]*.6)*(1-l);if(p<=.02){s.k=.001;return}s.p.set(g,-.95,.27),r(s,.5,.25,.02),s.g=.4+.5*Math.abs(Math.sin(n*4))*p}else if(d===8)s.p.set(0,-.3,0),r(s,3.5,.95,.5),s.g=.07;else if(d===9)s.p.set(0,.1,.27),r(s,3.3,.12,.02),s.g=.6;else if(d===10){if(c<=0||c>=1){s.k=.001;return}s.p.set(-1.95+3.9*c,-.45,.32),r(s,.04,1.5,.04),s.g=1}else if(d<18){let g=d-11,p=g>>1,v=g%2,S=V(I((e-.5-p*.045)/.08));if(S<=.01){s.k=.001;return}let T=-1.2+p*.8;v?(s.p.set(T-.05,.55+.42*S-.12,.2),r(s,.36,.05,.02),s.g=1):(s.p.set(T,.18+.4*S,0),r(s,.62,.8*S,.4),s.g=.18)}else if(d<25){let g=Math.PI*(1-(d-18)/7),p=Math.PI*(1-(d-17)/7);_(s,2.55+Math.cos(g)*.5,0+Math.sin(g)*.5,2.55+Math.cos(p)*.5,Math.sin(p)*.5,.06,0),s.g=.25}else if(d===25){let g=u<=0?-1.3:-1.3+2.2*V(Math.min(1,u*1.4))-.35*Math.sin(Math.min(1,u)*Math.PI)*(u>.7?1:0),p=Math.PI/2-Math.min(1.3,Math.max(-1.3,g));_(s,2.55,0,2.55+Math.cos(p)*.42,Math.sin(p)*.42,.05,.05),s.g=1}else if(d===26)s.p.set(2.55,0,.05),r(s,.12,.12,.12),s.g=.8;else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let _=(d,n,s,e)=>{d.k=n,d.h=s/.3/n,d.d=e/.16/n};return(d,n,s)=>{let e=n/11%1,a=1-V(I((e-.93)/.05)),c=V(I((e-.1)/.1)),l=V(I((e-.3)/.1)),u=V(I((e-.45)/.1)),g=I((e-.58)/.14),p=V(I((e-.74)/.08)),v=e>.72&&e<.8?.5+.5*Math.sin(n*12):0;if(w.setFromEuler(ct.set(.12,.25+Math.sin(n*.2)*.15,0)),s.q.identity(),s.g=0,a<=.02){s.k=.001;return}if(d===0)s.p.set(-1.35,.95,.05),_(s,1.5,.5,.08),s.g=.3+.6*v;else if(d===1)s.p.set(-.9,.66,.05),s.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),_(s,.18,.18,.08),s.g=.3+.6*v;else if(d===2){if(c<=.01){s.k=.001;return}s.p.set(.45,-.25,0),_(s,2.1*c,1.3*c,.06),s.g=.06}else if(d<7){if(c<=.5){s.k=.001;return}let S=-.25+[.32,.02,.02,-.28][d-3];if(d===3)s.p.set(.45-.1,S,.05),_(s,1.5,.12,.04),s.g=.5+.5*p;else if(d===4){if(l>=.99){s.k=.001;return}s.p.set(.45-.1+1.8*l,S,.05+.3*l),_(s,1.5*(1-l)+.001,.12,.04),s.g=.1}else if(d===5){if(l<=.01){s.k=.001;return}s.p.set(.45-.1-1.2*(1-l),S,.05),_(s,1.5*l,.12,.04),s.g=.6+.4*p}else{let T=.2+1.1*u;s.p.set(.45-.85+T/2,S,.05),_(s,T,u>.01?.12:.03,.04),s.g=u>.01?.6+.4*p:.15}}else if(d<19){let S=d-7,T=Math.PI/2-S/12*Math.PI*2,U=Math.PI/2-(S+.8)/12*Math.PI*2,W=.42,q=g*12>S?1:0;s.p.set(2.25+Math.cos((T+U)/2)*W,.95+Math.sin((T+U)/2)*W,0),s.q.setFromAxisAngle(R.set(0,0,1),(T+U)/2+Math.PI/2),_(s,.18,.07,.07),s.g=.15+.85*q}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let d=[[0,.28,1.1,.12],[-.27,0,.5,.32],[.27,0,.5,.32],[0,-.28,1.1,.1]],n=new Ee().setFromAxisAngle(new at(0,0,1),Math.PI/4),s=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},e=(a,c,l,u,g,p,v)=>{a.p.set((c+u)/2,(l+g)/2,v),a.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(g-l,u-c)),s(a,Math.hypot(u-c,g-l)+p,p,p)};return(a,c,l)=>{let u=c/12%1,g=1-V(I((u-.93)/.05)),p=I((u-.04)/.16),v=V(I((u-.48)/.06)),S=V(I((u-.6)/.1)),T=u>.74?.55+.45*Math.sin(c*2.5):0;if(w.setFromEuler(ct.set(.15,.28+Math.sin(c*.2)*.15,0)),l.q.identity(),l.g=0,g<=.02){l.k=.001;return}if(a<8){let U=a>=4,W=U?1.55:-1.55,q=a%4;q===0?(l.p.set(W,-.4,0),s(l,.9,1.3,.7),l.g=U?.08:.08*(1-.6*S)):q<3?(l.p.set(W,-.4+(q===1?.25:-.05),.36),s(l,.7,.06,.02),l.g=.25):(l.p.set(W+.3,-.85,.36),s(l,.1,.1,.04),l.g=U?u>.6?.4+.6*Math.max(S,T):.15:.8*(1-S)+.1)}else if(a<13){let U=a-8,W=1-.7*S;if(U===0)l.p.set(-1.55,.95,-.03),s(l,1.25,.82,.05),l.g=.05;else{let q=d[U-1],it=p*4>U-1?1:0;l.p.set(-1.55+q[0],.95+q[1],.03),s(l,q[2],q[3],.04),l.g=(.15+.35*it)*W}}else if(a<18){let U=a-13;if(U===0){let W=V(I((u-.2)/.05));if(W<=.01){l.k=.001;return}l.p.set(1.55,.95,-.03),s(l,1.25*W,.82*W,.05),l.g=.05+.1*v}else{let W=d[U-1],q=V(I((u-.22-(U-1)*.055)/.09));if(q<=.01){l.k=.001;return}l.p.set(-1.55+W[0]+(1.55- -1.55)*q,.95+W[1]+Math.sin(q*Math.PI)*.75,.03+Math.sin(q*Math.PI)*.3),s(l,W[2],W[3],.04),l.g=.5+.4*v}}else if(a===18){if(p<=0||p>=1){l.k=.001;return}l.p.set(-1.55,.95+.4-.8*p,.1),s(l,1.3,.03,.03),l.g=1}else if(a<27){let U=a-19;if(!(u>.2&&u<.5?1:0)){l.k=.001;return}let q=(U+.5)/8,it=-1.55+(1.55- -1.55)*(q-.03),st=-1.55+(1.55- -1.55)*(q+.03),ot=ut=>.95+.6+Math.sin(ut*Math.PI)*.75;e(l,it,ot(q-.03),st,ot(q+.03),.04,0),l.g=.7}else if(a<29){if(v<=.01||u>.6){l.k=.001;return}let U=.18*v,W=1.55+.75,q=.95+.45;a===27?e(l,W-U,q,W-U*.3,q-U*.8,.06,.2):e(l,W-U*.3,q-U*.8,W+U*1.2,q+U,.06,.2),l.g=1}else if(a===29)l.p.set(0,-.5,0),s(l,.07,1.1,.07),l.g=.2;else if(a<32){let U=Math.PI*(1-S),W=a===31,q=W?.86:.42;l.p.set(Math.cos(U)*q,.05,-Math.sin(U)*q),l.q.setFromAxisAngle(Q.set(0,1,0),U),W?(l.q.multiply(n),s(l,.2,.2,.06)):s(l,.8,.24,.06),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let m=[.66,.22,-.22,-.66],r=(_,d,n,s)=>{_.k=d,_.h=n/.3/d,_.d=s/.16/d};return(_,d,n)=>{let s=d/13%1,e=1-V(I((s-.93)/.05)),a=s>.86&&s<.93?Math.sin((s-.86)/.07*Math.PI):0;if(w.setFromEuler(ct.set(.12,Math.sin(d*.2)*.16,0)),n.q.identity(),n.g=0,e<=.02){n.k=.001;return}if(_===0)n.p.set(0,0,-.05),r(n,3.9,2.1,.05),n.g=.05+.25*a;else if(_===1){let c=V(I((s-.1)/.05));if(c<=.01){n.k=.001;return}n.p.set(-1.78,m[1],.03),n.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),r(n,.13*c,.13*c,.05),n.g=.9}else if(_<30){let c=Math.floor((_-2)/7),l=(_-2)%7,u=m[c];if(l===0){let g=V(I((s-.04-c*.04)/.06));if(g<=.01){n.k=.001;return}let p=1.1*g;n.p.set(-1.6+p/2,u,.02),r(n,p,.12,.04),n.g=.3+.3*a}else if(l===1){let g=V(I((s-.24-c*.04)/.06));if(g<=.01){n.k=.001;return}let p=I((s-.42-c*.02)/.18);n.p.set(.05,u,.02),r(n,.46*g,.32*g,.12),n.g=.25+.55*p+.2*a}else if(l===2){let g=.42+c*.02;if(s<g||s>.6){n.k=.001;return}let p=(s-g)/.06%1,v=V(p);n.p.set(-.45+.45*v,u,.1),r(n,.2*(1-.6*v),.13*(1-.6*v),.03),n.g=.8}else{let g=.62+c*.06+(l===3?0:l===6?.03:.015),p=V(I((s-g)/.04));if(p<=.01){n.k=.001;return}l===3?(n.p.set(.75,u,.02),r(n,.16*p,.3*p,.05),n.g=.35+.45*p):l===4?(n.p.set(1.4,u+.04,.02),r(n,.5*p,.28*p,.03),n.g=.35+.45*p):l===5?(n.p.set(1.4,u-.13,.08),r(n,.58*p,.035,.18),n.g=.2):(n.p.set(.75,u-.02,.07),r(n,.08*p,.09*p,.03),n.g=1)}}else{n.k=.001;return}n.p.applyQuaternion(w),n.q.premultiply(w)}})(),(()=>{let e=[[-1.5,.67],[-.5,.67],[.5,-.33000000000000007],[1.45,-.33000000000000007]],a=e.slice(1).map((p,v)=>Math.hypot(p[0]-e[v][0],p[1]-e[v][1])),c=a.reduce((p,v)=>p+v,0),l=p=>{let v=p*c;for(let S=0;S<3;S++){if(v<=a[S]||S===2){let T=Math.min(1,v/a[S]);return[e[S][0]+(e[S+1][0]-e[S][0])*T,e[S][1]+(e[S+1][1]-e[S][1])*T]}v-=a[S]}},u=(p,v,S,T)=>{p.k=v,p.h=S/.3/v,p.d=T/.16/v},g=(p,v,S,T,U,W,q)=>{p.p.set((v+T)/2,(S+U)/2,q),p.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(U-S,T-v)),u(p,Math.hypot(T-v,U-S)+W,W,W)};return(p,v,S)=>{let T=v/12%1,U=1-V(I((T-.93)/.05)),W=I((T-.04)/.16),q=V(I((T-.48)/.04)),it=V(I((T-.52)/.18)),st=I((T-.7)/.03),ot=ut=>V(I((T-ut)/.05));if(w.setFromEuler(ct.set(.15,Math.sin(v*.2)*.16,0)),S.q.identity(),S.g=0,U<=.02){S.k=.001;return}if(p===0)S.p.set(-1.5,.45,0),u(S,.75,.12,.5),S.g=.12*(1-.5*it);else if(p===1)g(S,-1.5+.35,.45,-.5,.45,.09,0),S.g=.5-.3*it;else if(p===2){let ut=l(it);S.p.set(ut[0],ut[1],.05),u(S,.48,.3,.36),S.g=.75+.25*st}else if(p===3){if(W<=0||W>=1){S.k=.001;return}S.p.set(-1.5-.3+.6*W,.45+.2,.25),u(S,.05,.6,.05),S.g=1}else if(p===4)S.p.set(-.5,.45+.06,.28),u(S,.18,.08,.08),S.g=.2;else if(p===5){let ut=Math.PI/2+.5-1*q;g(S,-.5,.45+.08,-.5+Math.cos(ut)*.3,.45+.08+Math.sin(ut)*.3,.045,.28),S.g=.4+.6*q}else if(p===6||p===7){let ut=ot(p===6?.22:.28);if(ut<=.01){S.k=.001;return}let vt=p===6?-.5:.5,Bt=p===6?.45:-.55,te=p===6?.5:1.45-.35;g(S,vt,Bt,vt+(te-vt)*ut,Bt+(-.55-Bt)*ut,.09,0),S.g=.3+.5*st}else if(p<14){let ut=p-8,vt=ot(.22+ut*.022);if(vt<=.01){S.k=.001;return}let Bt=ut<4?[-.5+(.5- -.5)*(ut+.6)/4,.45+(-.55-.45)*(ut+.6)/4]:[.5+(1.45-.35-.5)*(ut-3.4)/2,-.55],te=ut<4?Math.atan2(-.55-.45,.5- -.5)+Math.PI/2:Math.PI/2;S.p.set(Bt[0],Bt[1],0),S.q.setFromAxisAngle(R.set(0,0,1),te),u(S,.3*vt,.07,.07),S.g=.25}else if(p<18){let ut=ot(p===14?.34:p===17?.42:.38);if(ut<=.01){S.k=.001;return}p===14?(S.p.set(1.45,-.55,0),u(S,.75*ut,.12,.5)):p<17?(S.p.set(1.45+(p===15?-.3:.3),-.55+.06+.25*ut,-.18),u(S,.08,.5*ut,.08)):(S.p.set(1.45,-.55+.58,-.05),u(S,.85*ut,.07,.45)),S.g=.12+.2*st}else if(p<24){let ut=p-18,vt=ot(.72+ut*.012);if(vt<=.01){S.k=.001;return}let Bt=Math.PI*(.15+.7*ut/5),te=Math.floor((T-.74)/.025)%6===ut&&T>.74;S.p.set(1.45+Math.cos(Bt)*.75,-.55+.15+Math.sin(Bt)*.75,0),u(S,.12*vt,.12*vt,.12),S.g=te?1:.3}else{S.k=.001;return}S.p.applyQuaternion(w),S.q.premultiply(w)}})(),(()=>{let m=[[-1.1,.45],[0,.45],[1.1,.45],[-1.1,-.45],[0,-.45],[1.1,-.45]],r=[0,1,3,4],_={1:[-.55,-1.35],3:[.55,-1.35]},d=[[-1.7,.98,.6,.98],[.6,.98,.6,-.98],[.6,-.98,-1.7,-.98],[-1.7,-.98,-1.7,.98]],n=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},s=(a,c,l,u,g,p,v)=>{a.p.set((c+u)/2,(l+g)/2,v),a.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(g-l,u-c)),n(a,Math.hypot(u-c,g-l)+p,p,p)},e=(a,c,l)=>V(I((a-c)/(l-c)));return(a,c,l)=>{let u=c/13%1,g=1-V(I((u-.93)/.05)),p=e(u,.46,.55),v=e(u,.62,.71),S=I((u-.7)/.03),T=I((u-.2)/.22),U=I((u-.77)/.1);if(w.setFromEuler(ct.set(.15,Math.sin(c*.2)*.16,0)),l.q.identity(),l.g=0,g<=.02){l.k=.001;return}if(a===0)l.p.set(0,0,-.12),n(l,3.5,2.2,.06),l.g=.05;else if(a<25){let W=Math.floor((a-1)/4),q=(a-1)%4,it=r.includes(W),st=_[W],ot=r.indexOf(W),ut=st&&T*4>ot+.5&&u<.7,vt=m[W][0],Bt=m[W][1],te=1;if(st){let he=p*(1-v);vt+=(st[0]-vt)*he,Bt+=(st[1]-Bt)*he,te=1-.2*he}let Jt=ut?.16:0,xe=st?.35*p*(1-v):0,Ge=it?u>.04?.35:.2:.1,Me=st&&S>0?1:0;if(q===0)l.p.set(vt,Bt-.1*te,xe),n(l,.42*te,.34*te,.2),l.g=ut?.75:Me?.95:Ge;else{let he=vt-.13*te,rn=vt+.13*te,Pi=Bt+.07*te,Xn=Bt+.27*te+Jt;if(q===1)s(l,he,Pi+Jt,he,Xn,.06*te,xe);else if(q===2){if(ut){l.k=.001;return}s(l,rn,Pi,rn,Xn,.06*te,xe)}else s(l,he,Xn,rn,Xn,.06*te,xe);l.g=Me?1:Ge+.1}}else if(a<29){let W=d[a-25],q=e(u,.04+(a-25)*.03,.08+(a-25)*.03);if(q<=.01){l.k=.001;return}s(l,W[0],W[1],W[0]+(W[2]-W[0])*q,W[1]+(W[3]-W[1])*q,.04,.05),l.g=.9}else if(a===29){let W=T>0&&T<1?T:U>0&&U<1?U:-1;if(W<0){l.k=.001;return}let q=Math.min(3,Math.floor(W*4)),it=m[r[q]],st=W*4%1;l.p.set(it[0]+.32,it[1]+.1+.08*Math.sin(st*Math.PI),.4),n(l,.1,.1,.1),l.g=1}else if(a===30){let W=p*(1-v);if(W<=.01){l.k=.001;return}l.p.set(0,-1.42,.2),n(l,2.3*W,.62,.05),l.g=.12}else if(a<33){let W=e(u,.88,.9);if(W<=.01){l.k=.001;return}let q=.95,it=1.15,st=.16*W;a===31?s(l,q-st,it,q-st*.3,it-st*.8,.07,.2):s(l,q-st*.3,it-st*.8,q+st*1.2,it+st,.07,.2),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let d=[1,4],n=[228,246,264,282,300,318].map(c=>c*Math.PI/180),s=140*Math.PI/180,e=(c,l,u,g)=>{c.k=l,c.h=u/.3/l,c.d=g/.16/l},a=(c,l,u)=>V(I((c-l)/(u-l)));return(c,l,u)=>{let g=l/12%1,p=1-V(I((g-.93)/.05)),v=g>.66&&g<.88?.55*Math.sin((g-.66)/.22*Math.PI):0,S=g>.86&&g<.93?Math.sin((g-.86)/.07*Math.PI):0,T=(U,W,q,it)=>{let st=Math.cos(v),ot=Math.sin(v),ut=U-0,vt=W-.5;u.p.set(0+ut*st-vt*ot,.5+ut*ot+vt*st,it),u.q.setFromAxisAngle(R.set(0,0,1),q+v)};if(w.setFromEuler(ct.set(.15,Math.sin(l*.2)*.18,0)),u.q.identity(),u.g=0,p<=.02){u.k=.001;return}if(c<16){let U=a(g,.02+c*.004,.06+c*.004);if(U<=.01){u.k=.001;return}let W=(c+.5)/16*Math.PI*2;T(0+Math.cos(W)*.5,.5+Math.sin(W)*.5,W+Math.PI/2,0),e(u,.23*U,.06,.06),u.g=.3+.5*S}else if(c<34){let U=Math.floor((c-16)/3),W=(c-16)%3,q=n[U],it=d.includes(U),st=it?1.15:.8,ot=a(g,.1+U*.04,.17+U*.04);if(ot<=.01){u.k=.001;return}let ut=Math.cos(q),vt=Math.sin(q),Bt=.6*(1-ot),te=0+ut*(.5+Bt),Jt=.5+vt*(.5+Bt),xe=it?a(g,.36,.4):a(g,.44+U*.015,.48+U*.015),Ge=Math.floor((g-.68)/.03),Me=g>.68&&g<.86&&Ge===U;if(W===0){let he=it?.3:.23;T(te+ut*.17,Jt+vt*.17,q+Math.PI/4,.02),e(u,he,he,.08),u.g=.2+.8*xe+.3*S}else if(W===1){let he=(.27+st)/2;T(te+ut*he,Jt+vt*he,q,.02),e(u,st-.27,.075,.075),u.g=Me?1:.25+.2*S}else{let he=st-.12;T(te+ut*he-vt*.08,Jt+vt*he+ut*.08,q,.02),e(u,.12,.15,.075),u.g=Me?1:.25+.2*S}}else if(c<36){let U=a(g,.06,.1),W=a(g,.58,.64);if(U<=.01){u.k=.001;return}let q=Math.cos(s),it=Math.sin(s),st=.5+.12+.12*(1-W);if(c===34)T(0+q*st,.5+it*st,s,.01),e(u,.22,.05,.05),u.g=.2+.7*W;else{let ot=st+.32;T(0+q*ot,.5+it*ot,s,.01),e(u,.46*U,.3*U,.05),u.g=.12+.88*W+.2*S}}else{u.k=.001;return}u.p.applyQuaternion(w),u.q.premultiply(w)}})(),(()=>{let m=[-.62,0,.62],r=[0,1],_=1,d=1.18,n=.62,s=(g,p,v,S)=>{g.k=p,g.h=v/.3/p,g.d=S/.16/p},e=(g,p,v,S,T,U,W)=>{g.p.set((p+S)/2,(v+T)/2,W),g.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(T-v,S-p)),s(g,Math.hypot(S-p,T-v)+U,U,U)},a=(g,p,v)=>V(I((g-p)/(v-p))),c=(g,p,v,S,T)=>e(g,p[0],p[1],p[0]+(p[2]-p[0])*v,p[1]+(p[3]-p[1])*v,S,T),l=[[-.97,.97,.35,.97],[.35,.97,.35,.27],[.35,.27,-.97,.27],[-.97,.27,-.97,.97]],u=[[-d,d,d,d],[d,d,d,-d],[d,-d,-d,-d],[-d,-d,-d,d]];return(g,p,v)=>{let S=p/12%1,T=1-V(I((S-.93)/.05)),U=a(S,.5,.6),W=a(S,.2,.3)*(1-a(S,.62,.67)),q=a(S,.66,.7),it=.5+.5*Math.sin(p*17);if(w.setFromEuler(ct.set(.15,Math.sin(p*.2)*.18,0)),v.q.identity(),v.g=0,T<=.02){v.k=.001;return}if(g<9){let st=m[g%3],ot=m[2-Math.floor(g/3)],ut=r.includes(g);if(v.p.set(st,ot,0),ut){let vt=a(S,.04+g*.05,.08+g*.05)*(1-(U>.5?1:0));v.q.setFromAxisAngle(Q.set(0,1,0),Math.PI*U),v.g=vt>.01?.12*it*(S<.3?1:.3):U>.5?.6+.4*(1-a(S,.62,.75)):.6}else g===4?v.g=S>.16&&S<.27?.15+.45*it:.6:v.g=.6;s(v,.5,.5,.14)}else if(g<14){let st=[[-_,_,_,_],[_,_,_,-_],[_,-_,-_,-_],[-_,-_,-_,n-.2],[-_,n+.2,-_,_]][g-9];c(v,st,1,.08,0),v.g=.2+.3*q}else if(g<18){if(W<=.01){v.k=.001;return}c(v,l[g-14],W,.09,.14),v.g=1}else if(g===18){let st=a(S,.34,.46);if(st<=.01||S>.5){v.k=.001;return}v.p.set(-.3+(-_+.3)*st,n,.3),s(v,.15,.15,.15),v.g=1}else if(g===19){let st=a(S,.44,.48);if(st<=.01){v.k=.001;return}let ot=S<.66?.5+.5*Math.sin(p*8):1;v.p.set(-_,n,.02),s(v,.07,.4*Math.max(st,.15),.07+.05*q),v.g=.4+.6*ot,q<.01&&(v.h*=.6)}else if(g<24){let st=a(S,.68+(g-20)*.02,.72+(g-20)*.02);if(st<=.01){v.k=.001;return}c(v,u[g-20],st,.08,-.05),v.g=.9}else if(g===24){if(S<.77){v.k=.001;return}let st=(S-.77)/.15*4%4,ot=Math.floor(st),ut=u[ot],vt=st-ot;v.p.set(ut[0]+(ut[2]-ut[0])*vt,ut[1]+(ut[3]-ut[1])*vt,.05),s(v,.17,.17,.17),v.g=1}else{v.k=.001;return}v.p.applyQuaternion(w),v.q.premultiply(w)}})(),(()=>{let m=[2,5],r=[[-1.4,.7,.25],[.2,.95,-.18],[1.3,.55,.12],[-.9,-.55,-.2],[.45,-.25,.3],[1.45,-.7,-.1]],_=[[-.75,.4],[0,.4],[.75,.4],[-.75,-.15],[0,-.15],[.75,-.15]],d={2:[-1.05,.42],5:[-1.05,-.05],0:[0,.42],1:[0,-.05],3:[1.05,.42],4:[1.05,-.05]},n=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a,c)=>V(I((e-a)/(c-a)));return(e,a,c)=>{let l=a/12%1,u=1-V(I((l-.93)/.05)),g=s(l,.28,.38),p=s(l,.42,.5),v=s(l,.54,.6);if(w.setFromEuler(ct.set(.12,Math.sin(a*.2)*.18,0)),c.q.identity(),c.g=0,u<=.02){c.k=.001;return}if(e<12){let S=e%6,T=e>=6,U=s(l,.04+S*.03,.08+S*.03);if(U<=.01){c.k=.001;return}let W=m.includes(S),q=s(l,.6+S*.015,.7+S*.015),it=r[S][0]+(_[S][0]-r[S][0])*g,st=r[S][1]+(_[S][1]-r[S][1])*g;it+=(d[S][0]-it)*q,st+=(d[S][1]-st)*q;let ot=W?.25*p*(1-q):0,ut=r[S][2]*(1-g);c.q.setFromAxisAngle(R.set(0,0,1),ut),T?(c.p.set(it-.02,st+.04,ot+.04),n(c,.28*U,.04,.02),c.g=W&&p>.5?.3:.6):(c.p.set(it,st,ot),n(c,.46*U,.36*U,.05),c.g=W?.25+.75*p:.25)}else if(e<14){let S=m[e-12],T=s(l,.6+S*.015,.7+S*.015);if(p<=.01){c.k=.001;return}let U=_[S][0]+(d[S][0]-_[S][0])*T,W=_[S][1]+(d[S][1]-_[S][1])*T;c.p.set(U,W+.14,.12+.25*(1-T)),n(c,.09*p,.09*p,.09),c.g=1}else if(e<20){if(v<=.01){c.k=.001;return}let S=(e-14)%3,T=e>=17,U=[-1.05,0,1.05][S];T?(c.p.set(U,.82,-.02),n(c,.6*v,.09,.05),c.g=S===0?.9:.35):(c.p.set(U,.18,-.1),n(c,.78,1.45*v,.03),c.g=.05)}else{c.k=.001;return}c.p.applyQuaternion(w),c.q.premultiply(w)}})(),(()=>{let m=[.72,.26,-.2,-.66],r=-.95,_=.95,d=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},n=(s,e,a)=>V(I((s-e)/(a-e)));return(s,e,a)=>{let c=e/12%1,l=1-V(I((c-.93)/.05)),u=n(c,.22,.28),g=n(c,.66,.84),p=n(c,.7,.75),v=n(c,.76,.82);if(w.setFromEuler(ct.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}if(s<8){let S=s%4,T=s>=4,U=n(c,.04+S*.04,.09+S*.04);if(U<=.01){a.k=.001;return}let W=m[S],q=r-.4*(1-U);T?(a.p.set(q-.43,W-.14,0),a.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),d(a,.11,.11,.08)):(a.p.set(q,W,0),d(a,.95,.3,.08)),a.g=.3}else if(s<20){let S=(s-8)%4,T=Math.floor((s-8)/4),U=n(c,.38+S*.06,.44+S*.06);if(U<=.01){a.k=.001;return}let W=m[S],q=_-.6*(1-U),it=.95,st=.4+.6*U;S===2&&(it=.95-.45*p+.25*v,st=st*(1-.7*p+.7*v)),T===0?(a.p.set(q+(.95-it)/2,W,0),d(a,it,.3,.08),a.g=st):T===1?(a.p.set(q+.43,W-.14,0),a.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),d(a,.11,.11,.08),a.g=st):(a.p.set(0,W,-.02),d(a,.9*U,.04,.04),a.g=.5)}else if(s===20){if(u<=.01){a.k=.001;return}a.p.set(0,1.2,0),d(a,1.1*u,.26,.08),a.g=.12}else if(s<24){let S=s-21,T=n(c,.28+S*.025,.31+S*.025);if(u<=.01){a.k=.001;return}a.p.set(-.3+S*.3,1.2,.06),d(a,.1,.1,.06),a.g=.15+.85*T}else if(s===24){let S=n(c,.62,.66);if(S<=.01){a.k=.001;return}a.p.set(0,-1.15,0),d(a,1.6*S,.05,.05),a.g=.3}else if(s===25){let S=n(c,.64,.67);if(S<=.01){a.k=.001;return}a.p.set(-.75+1.5*g,-1.15,.04),d(a,.16*S,.16*S,.12),a.g=1}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.05,.2)*(1-_(a,.84,.92)),u=_(a,.55,.64),g=_(a,.62,.72);if(n<25){let p=Math.floor(n/5),v=n%5,S=-(p-2)*.3*l,T=0,U=-.9,W=p*.02,q=1;if(p===2&&(U-=1.4*u,q=1-u,W=.1),q<=.02){e.k=.001;return}let it=T+Math.sin(-S)*.95,st=U+Math.cos(S)*.95,ot=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][v];d(e,it,st,S,ot[0],ot[1],W+(v?.05:0)),m(e,ot[2],ot[3],ot[4]);let ut=p===2&&a>.22&&a<.56?.5+.5*Math.sin(s*9):0;e.g=v===0?.08:v===4?p===2?.2+.8*ut:.3:.45}else if(n<30){if(g<=.01){e.k=.001;return}let p=n-25,v=.05+1.3*(1-g),S=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][p];d(e,0,v,0,S[0],S[1],.12+(p?.05:0)),m(e,S[2],S[3],S[4]),e.g=p===0?.12:p===4?1:.55}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/9%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(n<7){let l=-1.65+n*.5,u=n<4?1.05*_(a,.2+n*.07,.27+n*.07):0,g=l+.07,p=Math.cos(-u),v=Math.sin(-u),S=-.07,T=.42;e.p.set(g+S*p-T*v,-.5+S*v+T*p,0),e.q.setFromAxisAngle(R.set(0,0,1),-u),m(e,.14,.84,.36),e.g=n<4?.12:.3+.2*_(a,.5,.6),n===3&&(e.k*=1)}else if(n===7){let l=_(a,.24,.34);if(l<=.01){e.k=.001;return}e.p.set(.25,-.5+.28*l,0),m(e,.22,.56*l,.42),e.g=1}else if(n===8)e.p.set(0,-.53,0),m(e,3.7,.04,.5),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.2,-.4,.4,1.2],u=Math.floor(a*4.4)%4;if(n===0)e.p.set(0,.95,0),m(e,3.2,.07,.07),e.g=.3;else if(n<21){let g=(n-1)%4,p=Math.floor((n-1)/4),v=.12*Math.sin(s*1.2+g*1.3),S=l[g],T=.95,U=S+Math.sin(v)*.62,W=T-Math.cos(v)*.62,q=u===g?1:0;if(p===0)r(e,S,T,S+Math.sin(v)*.25,T-Math.cos(v)*.25,.03,0),e.g=.3;else if(p===1)d(e,U,W,v,0,0,0),m(e,.62,.78,.05),e.g=.07;else{let it=[[[0,0,.4,.26],[-.1,0,.1,.12],[.08,.04,.14,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[0,-.04,.2,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[.07,-.12,.1,.1]],[[0,.03,.44,.16],[-.12,-.08,.1,.1],[.12,-.08,.1,.1]]][g][p-2];d(e,U,W,v+(g===2&&p===4?Math.PI/4:0),it[0],it[1],.05),m(e,it[2],it[3],.05),e.g=p===2?.2+.8*q:.4+.6*q}}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=-1.5,u=.2,g=.4,p=-.35,v=1.4,S=.6,T=_(a,.12,.26),U=_(a,.44,.56),W=_(a,.56,.66),q=_(a,.72,.76),it=a>.1&&a<.2||a>.42&&a<.52;if(n===0)e.p.set(l,u+.1,0),m(e,.36,.4,.3),e.g=it?.9:.3;else if(n===1)e.p.set(l,u-.12,0),m(e,.56,.07,.36),e.g=.3;else if(n===2)e.p.set(l+(it?.06*Math.sin(s*30):0),u-.2,.05),m(e,.09,.09,.09),e.g=.6;else if(n<7){let st=n>=5,ot=st?v:g,ut=st?S:p,vt=n%2===0,Bt=st?_(a,.64,.68):a>.26&&a<.4?.15:q;e.p.set(ot,vt?ut+.42:ut,0),m(e,vt?.24:.36,vt?.24:.56,.24),e.g=.2+.8*Bt}else if(n<10){let st=n===7?T:n===8?U:W;if(st<=.01||st>=.99){e.k=.001;return}let ot=n===9?g:l,ut=n===9?p+.4:u,vt=n===9?v:g,Bt=n===9?S+.2:p+.3;e.p.set(ot+(vt-ot)*st,ut+(Bt-ut)*st+.3*Math.sin(st*Math.PI),.15),m(e,.12,.12,.12),e.g=1}else if(n<18){if(!it){e.k=.001;return}let st=(n-10)/8*Math.PI*2,ot=.45+.35*(s*1.5%1);e.p.set(l+Math.cos(st)*ot,u+Math.sin(st)*ot,0),e.q.setFromAxisAngle(R.set(0,0,1),st+Math.PI/2),m(e,.14,.04,.04),e.g=.7}else if(n<20){if(q<=.01){e.k=.001;return}let st=g+.55,ot=p+.75,ut=.15*q;n===18?r(e,st-ut,ot,st-ut*.3,ot-ut*.8,.06,.1):r(e,st-ut*.3,ot-ut*.8,st+ut*1.2,ot+ut,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/11%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[.75,0,-.75],u=[.7,.44,.18,-.08,-.34,-.6],g=[3,0,5,1,4,2];if(n<3)e.p.set(-1.6,l[n],0),m(e,.5,.5,.3),e.g=.15+.3*(a>.1&&a<.45&&Math.floor(a*20)%3===n?1:0);else if(n===3)e.p.set(.6,.05,-.05),m(e,1.75,1.85,.05),e.g=.05;else if(n<10){let p=n-4,v=_(a,.1+p*.05,.18+p*.05),S=_(a,.5,.64);if(v<=.01){e.k=.001;return}let T=g.indexOf(p),U=u[p],W=u[T],q=U+(W-U)*S,it=-1.6,st=l[p%3];e.p.set(it+(.6-it)*v,st+(q-st)*v,.04+.2*Math.sin(v*Math.PI)),m(e,1.45*(.4+.6*v),.17,.05),e.g=T===0&&S>.5?1:.3}else if(n<13)e.p.set(-1.6+.12*(n-11),l[n-10]+.1,.17),m(e,.08,.08,.04),e.g=.6;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=new Ee,r=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},_=(s,e,a,c,l,u,g)=>{s.p.set((e+c)/2,(a+l)/2,g),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),r(s,Math.hypot(c-e,l-a)+u,u,u)},d=(s,e,a)=>V(I((s-e)/(a-e))),n=(s,e,a,c,l,u,g)=>{let p=Math.cos(c),v=Math.sin(c);s.p.set(e+l*p-u*v,a+l*v+u*p,g),s.q.setFromAxisAngle(R.set(0,0,1),c)};return(s,e,a)=>{let c=e/12%1,l=1-V(I((c-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}let u=[.75,.45,.15,-.15,-.45,-.75],g=[[-1.6,1.1],[1.5,1],[-1.4,-1],[1.6,-.9],[-.2,1.3],[.2,-1.3]];if(s<12){let p=s%6,v=s>=6,S=d(c,.04+p*.03,.14+p*.03);if(S<=.01){a.k=.001;return}let T=v?-.95:0,U=g[p][0]+(T-g[p][0])*S,W=g[p][1]+(u[p]-g[p][1])*S;if(a.p.set(U,W,0),a.q.setFromAxisAngle(R.set(0,0,1),(1-S)*(p%2?.6:-.6)),v){let q=p===2?d(c,.72,.8):0;a.q.multiply(m.setFromAxisAngle(O.set(1,0,0),Math.PI*q)),r(a,.42,.22,.06),a.g=q>.5?1:.35}else r(a,1.3,.22,.05),a.g=.12}else if(s<18){let p=s-12,v=d(c,.3+p*.025,.34+p*.025);if(v<=.01){a.k=.001;return}a.p.set(.9,u[p],.05),r(a,.16*v,.16*v,.16),a.g=.5}else if(s<20){let p=d(c,.5,.56),v=c>.56&&c<.68;if(p<=.01){a.k=.001;return}a.p.set(1.55+(v?.04*Math.sin(e*28):0),s===18?.95:.76,0),r(a,s===18?.3*p:.44*p,s===18?.32:.06,.26),a.g=.3+.7*(v||c>.68?1:0)}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a>.2&&a<.26?1-(a-.2)/.06:0,u=_(a,.24,.3);if(n<6)n===0?(e.p.set(-1.35,0,0),m(e,.95,1.3,.04),e.g=.14):(e.p.set(-1.4+(n===1?0:.06),.42-(n-1)*.2,.03),m(e,n===1?.5:.7,.06,.02),e.g=.5);else if(n===6)e.p.set(.2,0,0),m(e,.82,1.5,.1),e.g=.1;else if(n===7)e.p.set(.2,.02,.06),m(e,.68,1.28,.02),e.g=.05+l;else if(n===8){if(u<=.01){e.k=.001;return}e.p.set(.2,.05,.08),m(e,.42*u,.58*u,.02),e.g=.35}else if(n<12){let g=n-9,p=_(a,.36+g*.08,.44+g*.08);if(p<=.01){e.k=.001;return}e.p.set(.2+(1.4-.2)*p,.05+(.5-g*.48-.05)*p,.1+.3*Math.sin(p*Math.PI)),m(e,.75*p,.26,.06),e.g=.6+.4*p}else if(n<14){let g=_(a,.66,.7);if(g<=.01){e.k=.001;return}let p=1.95,v=.95,S=.15*g;n===12?r(e,p-S,v,p-S*.3,v-S*.8,.06,.1):r(e,p-S*.3,v-S*.8,p+S*1.2,v+S,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/12%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(n<18){let l=Math.floor(n/6),u=n%6,g=Math.floor(s*7+n*5.3)%9===0;e.p.set(-1.75+u*.32+l*.08,-.45-l*.3,g?-.05:.02),m(e,.26,.24,.12),e.g=g?.55:.12}else if(n===18)e.p.set(-1,-.75,-.08),m(e,2.1,1.05,.06),e.g=.05;else if(n<28){let l=n-19,u=a*3%1;if(l===8){let p=V(I(u/.6));e.p.set(1+.9*p,-.7+8*.09+(-0-8*.09)*p+.4*Math.sin(p*Math.PI),0),m(e,.8,.05,.6),e.g=.3}else e.p.set(1,-.7+l*.09,0),m(e,.8,.05,.6),e.g=.12+.02*l}else if(n<31)e.p.set(1.9,-.7+(n-28)*.09,0),m(e,.8,.05,.6),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.8,.55],[.8,.55],[-.8,-.65],[.8,-.65]],u=Math.floor(a*4.4)%4,g=[[.8,1],[.42,1.15],[.8,1],[.8,1]];if(n<4)e.p.set(l[n][0],l[n][1],0),m(e,g[n][0],g[n][1],.04),e.g=.1;else if(n<16){let p=(n-4)%4,v=Math.floor((n-4)/4),S=u===p&&v===1,T=g[p][0]*.7;p===3&&v===2?(e.p.set(l[p][0]+.18,l[p][1]-.3,.04),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),m(e,.16,.16,.05),e.g=u===3?1:.4):p===2&&v===2?(e.p.set(l[p][0]+.22,l[p][1]-.3,.04),m(e,.14,.14,.05),e.g=u===2?1:.4):(e.p.set(l[p][0],l[p][1]+.25-v*.25,.03),m(e,T,.07,.02),e.g=S?1:.4)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/11%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.26,.32),u=_(a,.32,.42),g=_(a,.48,.58),p=_(a,.6,.68);if(n<5)if(n===0)e.p.set(-1.15,.15,0),m(e,.95,1.25,.04),e.g=.1;else{let v=.5-(n-1)*.24,S=n===2;e.p.set(-1.15,v,.03),m(e,.7,.09,.02),e.g=S?l>.5?1:.15+.6*(.5+.5*Math.sin(s*9)):.4}else if(n===5){let v=_(a,.18,.26)*(1-_(a,.34,.4));if(v<=.01){e.k=.001;return}e.p.set(-1.15+.6-.2*v,.26+.3*(1-v),.2),e.q.setFromAxisAngle(R.set(0,0,1),-.8),m(e,.5,.06,.06),e.g=.8}else if(n===6)e.p.set(0,-.85,0),m(e,.5,.3,.3),e.g=.15+.75*u;else if(n<9){let v=n===7?u:p;if(v<=.01||v>=.99){e.k=.001;return}let S=n===7?-1.15:0,T=n===7?.26:-.85,U=n===7?0:1.15,W=n===7?-.85:.26;e.p.set(S+(U-S)*v,T+(W-T)*v,.2),m(e,.11,.11,.11),e.g=1}else if(n<14){if(g<=.01){e.k=.001;return}let v=1.15+1.2*(1-g);n===9?(e.p.set(v,.15,0),m(e,.95,1.25,.04),e.g=.1):(e.p.set(v,.5-(n-10)*.24,.03),m(e,.7,.09,.02),e.g=n===11?.15+.85*p:.4)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.24),u=a>.24&&a<.3?1:0,g=-1.4,p=1.15;if(n===0)e.p.set(g,0,0),m(e,.8,.8,.5),e.g=.15;else if(n===1)e.p.set(g,.1,.26),m(e,.5,.08,.04),e.g=.9;else if(n===2)e.p.set(p,0,0),m(e,1.1,1.5,.5),e.g=.08;else if(n<6){let v=n-3,S=a>.3&&Math.floor((a-.3)*12)%3===v;e.p.set(p+.05,.4-v*.32,.26),m(e,.65,.12,.04),e.g=S?1:.25}else if(n===6)e.p.set(p-.56,-.2,0),m(e,.06,.24,.24),e.g=u?1:.3;else if(n<13){let v=n-6,S=g+.4+(p-.6-g-.4)*l,T=g+.4+(S-g-.4)*((v-1)/6),U=g+.4+(S-g-.4)*(v/6),W=q=>-.2-.35*Math.sin((q-g-.4)/(p-.6-g-.4)*Math.PI)*l;r(e,T,W(T),U,W(U),.06,0),e.g=.3}else if(n===13)e.p.set(g+.4+(p-.66-g-.4)*l,-.2,0),m(e,.16,.14,.14),e.g=.5;else if(n<17){if(a<.3){e.k=.001;return}let v=((a-.3)*3+(n-14)/3)%1,S=g+.4+(p-.6-g-.4)*v;e.p.set(S,-.2-.35*Math.sin(v*Math.PI),.08),m(e,.1,.1,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/12%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.22,.3),u=_(a,.34,.42),g=a>.46;if(n<5){if(_(a,.04+n*.03,.08+n*.03)<=.01){e.k=.001;return}e.p.set(-1.7,-.3+n*.12,0),m(e,.6,.06,.8),e.g=.2}else if(n===5){if(l<=.01){e.k=.001;return}r(e,-1.35,0,-1.35+.95*l,0,.06,0),e.g=.6}else if(n<8){if(u<=.01){e.k=.001;return}e.p.set(-.3,n===6?.25:-.25,0),m(e,.14,.42*u,.3),e.g=.5}else if(n<10){if(u<=.01){e.k=.001;return}let p=n===8;r(e,-.2,p?.12:-.12,-.2+2*u,p?.6:-.6,.05,-.05),e.g=p?.9:.2}else if(n<16){if(!g){e.k=.001;return}let p=n-10,v=((a-.46)*4+p/6)%1,S=p===0||p===3&&a<.7,T,U;if(v<.4)T=-1.35+1.15*v/.4,U=0;else{let W=(v-.4)/.6;T=-.2+2*W,U=(S?-.6:.6)*W}e.p.set(T,U,.1),m(e,.22,.16,.05),e.g=v>.4&&!S?1:.3}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.5,.62),u=_(a,.6,.66);if(n<5)n===0?(e.p.set(-1.2,0,0),m(e,.95,1.25,.05),e.g=.1+.5*u):n<4?(e.p.set(-1.25,.35-(n-1)*.25,.04),m(e,.6,.07,.02),e.g=.4+.6*u):(e.p.set(-.85,.48,.05),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),m(e,.14,.14,.05),e.g=.9);else if(n<8){let g=n-5,p=_(a,.08+g*.14,.24+g*.14);if(p<=.01||p>=.99){e.k=.001;return}e.p.set(-.6+2.3*p,.1*g-.1+.5*Math.sin(p*Math.PI),.1),e.q.setFromAxisAngle(R.set(0,0,1),.2*Math.sin(p*6)),m(e,.4,.26,.05),e.g=.45}else if(n===8){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(1.7-2.6*l,.2+.5*Math.sin(l*Math.PI),.1),e.q.setFromAxisAngle(Q.set(0,1,0),s*6),m(e,.28,.28,.07),e.g=1}else if(n<11){if(u<=.01){e.k=.001;return}let g=-.55,p=-.45,v=.2*u;n===9?r(e,g-v,p,g-v*.3,p-v*.8,.07,.12):r(e,g-v*.3,p-v*.8,g+v*1.2,p+v,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.max(0,Math.sin(s*1.6))*.25*(Math.sin(s*.55)>-.2?1:0);if(n===0)e.p.set(-.9,-.4,0),m(e,1.1,.34,.6),e.g=.1;else if(n===1)e.p.set(-.9,-.1+l,.05),e.q.setFromAxisAngle(R.set(0,0,1),l*.6),m(e,1.15,.16,.24),e.g=.3+l;else if(n<4)e.p.set(-.9+(n===2?-.42:.42),-.16+l*(n===2?.6:1.4),.05),m(e,.22,.2,.28),e.g=.3;else if(n<14){let u=n-4,g=_(a,.05+u*.08,.09+u*.08);if(g<=.01){e.k=.001;return}e.p.set(1.1+(u%2?.04:-.03),-.55+u*.1+.6*(1-g),0),e.q.setFromAxisAngle(R.set(0,0,1),(u%3-1)*.06),m(e,.85,.06,.62),e.g=.12+.03*u}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/11%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=I((a-.08)/.5),u=_(a,.64,.72),g=_(a,.72,.78),p=[-1.4,-.45,.5,1.45],v=S=>(l*4>S+.3?1:0)*(1-g);if(n===0)e.p.set(0,0,-.05),m(e,3.3,.04,.04),e.g=.25;else if(n===1)e.p.set(p[0],0,0),m(e,.16,.16,.16),e.g=.2+.8*v(0);else if(n===2)e.p.set(p[1],0,0),m(e,.26,.26,.26),e.g=.2+.8*v(1);else if(n<5)e.p.set(p[2]+(n===4?.12:0),n===4?.1:0,n===4?.06:0),m(e,n===4?.22:.44,n===4?.28:.3,.06),e.g=(n===4?.3:.15)+.7*v(2);else if(n<7)e.p.set(p[3],n===5?.02:.42,0),m(e,n===5?.34:.24,n===5?.52:.24,.24),e.g=.2+.8*v(3);else if(n===7){if(l<=0||l>=1||g>0){e.k=.001;return}e.p.set(-1.6+3.2*l,0,.12),m(e,.1,.1,.1),e.g=1}else if(n===8){if(u<=.01){e.k=.001;return}e.p.set(0,1.2-1.05*u,.1),e.q.setFromAxisAngle(Q.set(0,1,0),s*5),m(e,.26,.26,.07),e.g=1}else if(n<11){if(g<=.01){e.k=.001;return}let S=0,T=.55,U=.2*g;n===9?r(e,S-U,T,S-U*.3,T-U*.8,.07,.12):r(e,S-U*.3,T-U*.8,S+U*1.2,T+U,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=I((a-.05)/.5),u=Math.exp(-l*4),g=.55,p=a<.05?0:g+(0-g)*u*Math.cos(l*14),v=_(a,.5,.58);if(n<9){let S=Math.PI-(n+.5)/9*Math.PI,T=1.15;e.p.set(Math.cos(S)*T,-.4+Math.sin(S)*T,0),e.q.setFromAxisAngle(R.set(0,0,1),S+Math.PI/2),m(e,.34,.12+.03*n,.12),e.g=.1+.04*n+(n===Math.round(g*9-.5)?.8*v:0)}else if(n===9){let S=Math.PI-p*Math.PI;r(e,0,-.4,Math.cos(S)*.95,-.4+Math.sin(S)*.95,.06,.08),e.g=.9}else if(n===10)e.p.set(0,-.4,.1),m(e,.22,.22,.2),e.g=.6;else if(n===11)e.p.set(0,-.55,0),m(e,2.7,.06,.3),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/11%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[.7,0,-.7],u=[4,3,2],g=_(a,.55,.68);if(n<3)e.p.set(-.15,l[n]-.22,0),m(e,2.3,.05,.4),e.g=.2;else if(n<6)e.p.set(-1.5,l[n-3],0),m(e,.18,.36,.1),e.g=.2+.35*(n-3);else if(n<15){let p=n-6,v=0;for(;p>=u[v];)p-=u[v],v++;let S=_(a,.06+(n-6)*.035,.12+(n-6)*.035);if(S<=.01){e.k=.001;return}let T=-1+p*.42,U=l[v],W=0;T=T+2.5*(1-S);let q=v===1&&p===1;q&&(T+=(1.65-T)*g,U+=.35*Math.sin(g*Math.PI)-0*g,W=.2*g),e.p.set(T,U,W),m(e,.3,.4,.05),e.g=q?.3+.7*g:.15+.12*v}else if(n===15){let p=_(a,.72,.78);if(p<=.01){e.k=.001;return}e.p.set(-1,l[2]+.38+.05*Math.sin(s*4),.05),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),m(e,.13*p,.13*p,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/12%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.95,.55],[.95,.55],[-.95,-.6],[.95,-.6]],u=_(a,.04,.16),g=S=>_(a,.22+S*.05,.27+S*.05),p=_(a,.42,.52),v=_(a,.6,.66);if(n<4){let S=(n-1.5)*.28*u;d(e,l[0][0],l[0][1]-.5,S,0,.5,n*.02),m(e,.5,.66,.04),e.g=.12+.05*n}else if(n===4)e.p.set(l[1][0],l[1][1],0),m(e,1,.75,.05),e.g=.1;else if(n<8){let S=n-5,T=g(S);if(T<=.01){e.k=.001;return}let U=.7*T;e.p.set(l[1][0]-.35+U/2,l[1][1]+.2-S*.2,.04),m(e,U,.07,.02),e.g=.6}else if(n<10){let S=n===8,T=l[2][0]+(S?-.45-.2*(1-p):.45+.2*(1-p));e.p.set(T,l[2][1],0),m(e,.5,.5,.3),e.g=.15+.4*p}else if(n<12){let S=n===10,T=l[2][0]+(S?-.13-.2*(1-p):.13+.2*(1-p));e.p.set(T,l[2][1]+(S?.06:-.06),0),m(e,.3,.08,.12),e.g=p>.95?1:.4}else if(n===12)e.p.set(l[3][0]-.3,l[3][1]-.2,0),m(e,.5,.18,.3),e.g=.15;else if(n===13){let S=.7-1.4*v;d(e,l[3][0]-.3,l[3][1]-.12,S,0,.3,.05),m(e,.07,.6,.07),e.g=.3+.7*v}else if(n<16){if(v<.99){e.k=.001;return}let S=((a-.66)*4+(n-14)*.5)%1;e.p.set(l[3][0]+.1+.8*S,l[3][1]+.4*Math.sin(S*Math.PI),.1),m(e,.3,.2,.04),e.g=.7*(1-S)+.2}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[.42,.14,-.14,-.42],u=_(a,.62,.7),g=_(a,.7,.76);if(n===0)e.p.set(-.35,0,-.04),m(e,2.3,1.45,.06),e.g=.06;else if(n===1)e.p.set(-1.15,.12,0),m(e,.42,.5,.04),e.g=.3;else if(n<26){let p=n-2,v=Math.floor(p/6),S=p%6,T=_(a,.14+v*.1,.2+v*.1),U=-.7+S*.24+0,W=.17*(1-T)+.09*T,q=.1*(1-T)+.09*T;e.p.set(U,l[v],.03),m(e,W,q,.04+.04*T),e.g=T>.5?.25:.55}else if(n===26){if(u<=.01){e.k=.001;return}e.p.set(1.25,-.25+.6*(1-u),.1),m(e,.55,.45,.3),e.g=.6+.4*g}else if(n<30){if(u<=.01){e.k=.001;return}let p=-.25+.6*(1-u)+.22,v=.16*(1-g),S=1.25,T=p+.32+v;n===27?r(e,S-.17,p+0+v*.3,S-.17,T,.07,.1):n===28?r(e,S+.17,p+v,S+.17,T,.07,.1):r(e,S-.17,T,S+.17,T,.07,.1),e.g=.6+.4*g}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.2,.5);if(n<2)e.p.set(n?1.3:-1.3,-.35,0),m(e,.75,.9,.5),e.g=n?.15:.1+.3*l;else if(n===2)e.p.set(0,-.83,0),m(e,3.5,.06,.6),e.g=.2;else if(n===3)e.p.set(1.3,.25,.27),m(e,.42,.2,.04),e.g=.6;else if(n<7){let u=1.3-2.6*l,g=.5+.35*Math.sin(l*Math.PI),p=n-4;p===0?(e.p.set(u-.22,g,.1),m(e,.26,.26,.08)):p===1?(e.p.set(u+.1,g,.1),m(e,.48,.07,.07)):(e.p.set(u+.28,g-.09,.1),m(e,.07,.14,.07)),e.g=l>.98?1:.5}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=(u,g)=>[Math.cos(u)*g,-.25+Math.sin(u)*g*.38,Math.sin(u)*g*.7];if(n<12){let u=n/12*Math.PI*2+s*.15,g=(n+1)/12*Math.PI*2+s*.15,p=l(u,.95),v=l(g,.95);r(e,p[0],p[1],v[0],v[1],.07,(p[2]+v[2])/2),e.g=.3}else if(n<18){let u=n-12,g=u/6*Math.PI*2+s*.15,p=l(g,1.45),v=Math.floor(a*6.6)%6===u;e.p.set(p[0],p[1]+.12,p[2]),m(e,.3,.42,.3),e.g=v?1:.3}else if(n===18)e.p.set(0,-.25,0),m(e,.22,.22,.22),e.g=.9;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*2%1,u=1.8-1.45*_(l,0,.4)+1.3*_(l,.45,.72),g=l>.38&&l<.5;if(n<3){if(l>.8){e.k=.001;return}n===0?(e.p.set(u,.1,0),m(e,.52,.34,.05),e.g=.25):(r(e,u+(n===1?-.24:.24),.25,u,.08,.04,.04),e.g=.5)}else if(n===3)e.p.set(.12,.1,0),m(e,.1,1.3,.4),e.g=g?1:.45;else if(n===4)e.p.set(-1.25,0,0),m(e,.95,1.2,.06),e.g=.08;else if(n<10){let p=n-5,v=.7*_(a,.05+p*.12,.13+p*.12);if(v<=.01){e.k=.001;return}e.p.set(-1.6+v/2,.4-p*.2,.04),m(e,v,.06,.02),e.g=.55}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.45),u=_(a,.55,.85);if(n<2)r(e,n?.32:-.32,-1.05,n?.32:-.32,.75,.06,0),e.g=.25;else if(n<6){let g=-.8+(n-2)*.45;r(e,-.32,g,.32,g,.05,0),e.g=.2}else if(n===6)e.p.set(0,1.05,0),m(e,.8,.38,.4),e.g=.15+.85*(l>.98?1:0);else if(n<9){if(l<=.01||l>=.99){e.k=.001;return}let g=-1+1.75*l;n===7?(e.p.set(0,g,.2),m(e,.34,.24,.06)):(e.p.set(-.1,g-.15,.2),m(e,.08,.08,.06)),e.g=.55}else if(n<11){if(u<=.01||u>=.99){e.k=.001;return}let g=.85-1.85*u;n===9?(e.p.set(.9,g,.2),m(e,.34,.24,.06)):(e.p.set(1,g-.15,.2),m(e,.08,.08,.06)),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=p=>_(a,.15+p*.1,.2+p*.1),u=_(a,.5,.56),g=_(a,.6,.7)*(1-_(a,.84,.92));if(n<3)n===0?r(e,-.65,-.85,-.65,.85,.08,0):n===1?r(e,.6,-.85,.6,.85,.08,0):r(e,-.65,.85,.6,.85,.08,0),e.g=.3;else if(n===3){let p=-1.1*g;e.p.set(-.62+.6*Math.cos(p),-.02,-.6*Math.sin(p)),e.q.setFromAxisAngle(Q.set(0,1,0),p),m(e,1.2,1.62,.07),e.g=.08}else if(n<6)e.p.set(.42,n===4?.22:-.22,.1+(1-g)*0),m(e,.16,.2,.12),e.g=n===4?1:.3+.7*u;else if(n===6)e.p.set(1.55,-.05,0),m(e,.5,.88,.07),e.g=.1;else if(n<10){let p=n-7,v=l(p);e.p.set(1.43+p*.12,.05,.05),m(e,.08,.08,.04),e.g=.2+.8*v}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-1.9,1.2],[1.9,1.1],[-1.8,-1.2],[1.9,-1.1]],u=[[-.8,.9],[.8,.9],[-.8,-.9],[.8,-.9]];if(n===0)e.p.set(0,0,-.05),m(e,1.5,1.85,.05),e.g=.07;else if(n===1)e.p.set(0,-.6,.05),m(e,.22,.22,.22),e.g=1;else if(n<6){let g=n-2,p=1.05*_(a,.1+g*.1,.18+g*.1);if(p<=.01){e.k=.001;return}e.p.set(0,.6-g*.27,.04),m(e,p,.12,.03),e.g=.55}else if(n<10){let g=n-6,p=(a*1.5+g/4)%1,v=p<.5?V(p*2):V((1-p)*2);e.p.set(l[g][0]+(u[g][0]-l[g][0])*v,l[g][1]+(u[g][1]-l[g][1])*v,.05),m(e,.14,.14,.14),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.25,.45),u=_(a,.55,.68),g=a<.5&&Math.sin(s*10)>0;if(n<8){let p=n<4?n:n+1,v=Math.floor(p/3),S=p%3;e.p.set(-1.4+S*.46,.4-v*.46,0),m(e,.42,.42,.12),e.g=.18}else if(n===8)e.p.set(-.94,.95,0),m(e,.2,.2,.2),e.g=g?1:.2;else if(n===9){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(-.7+2*l,.3+.4*Math.sin(l*Math.PI),.15),m(e,.36,.24,.05),e.g=.6}else if(n<12)e.p.set(1.45,n===10?.58:.1,0),m(e,n===10?.26:.38,n===10?.26:.6,.26),e.g=.25+.5*(l>.98?1:0);else if(n===12){if(u<=.01){e.k=.001;return}e.p.set(-.94,-.06-1*(1-u),.02),m(e,.42,.42,.14),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.5),u=_(a,.5,.6),g=a>.6&&a<.75?1:0;if(n===0)e.p.set(.45,-.55,0),m(e,1.3,.85,.8),e.g=.12+.6*g;else if(n===1)e.p.set(.45,-.12,0),m(e,.6,.03,.08),e.g=0;else if(n<4){if(u>=.99){e.k=.001;return}let p=-1.6+2.05*l,v=0+.8*Math.sin(l*Math.PI*.5)+.05*(l>=1?1:0)-.9*u;e.p.set(p,v,0),e.q.setFromAxisAngle(R.set(0,0,1),l>=1?Math.PI/2:0),n===2?(m(e,.5,.34,.05),e.g=.3):(e.p.z=.05,m(e,.1,.1,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],u=a*5,g=Math.floor(u)%4,p=u%1,v=V(I((p-.8)/.2)),S=l[g]+(l[(g+1)%4]-l[g])*v;if(n<4)e.p.set(l[n],.25,0),m(e,.72,.36,.14),e.g=Math.abs(S-l[n])<.2?.55:.15;else if(n<8){let T=n-4,U=.44,W=.27;T===0?r(e,S-U,.25+W,S+U,.25+W,.05,.08):T===1?r(e,S-U,.25-W,S+U,.25-W,.05,.08):T===2?r(e,S-U,.25-W,S-U,.25+W,.05,.08):r(e,S+U,.25-W,S+U,.25+W,.05,.08),e.g=1}else if(n===8)e.p.set(-.9,-.6,p>.75?-.06:0),m(e,.8,.38,.18),e.g=p>.75?.6:.2;else if(n===9)r(e,-1.1,-.6,-.72,-.6,.05,.12),e.g=.7;else if(n===10)r(e,-.72,-.72,-.72,-.48,.05,.12),e.g=.7;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(n===0)r(e,-2,-.55,2,-.55,.05,0),e.g=.2;else if(n<4)n===1?r(e,-.05,-.55,-.05,.75,.08,0):n===2?r(e,.65,-.55,.65,.75,.08,0):r(e,-.05,.75,.65,.75,.08,0),e.g=.4;else if(n<16){let l=(n-4)%4,u=Math.floor((n-4)/4),g=(a*1.1+l/4)%1,p=-2+4*g,v=p>.75;if(u===0)e.p.set(p,-.15,0),m(e,.42,.62,.04),e.g=v?.85:.15;else{if(!v){e.k=.001;return}let S=p,T=.45,U=.12;u===1?r(e,S-U,T,S-U*.3,T-U*.8,.05,.05):r(e,S-U*.3,T-U*.8,S+U*1.2,T+U,.05,.05),e.g=1}}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.45,.6);if(n<2){if(!(n===0?a<.25||a>.7:a>.2&&a<.45)){e.k=.001;return}e.p.set(n?1.35:-1.35,n?.6:.85,0),m(e,.6,.36,.08),e.g=n?.6:.3}else if(n<6){let u=n-2,g=u===2;e.p.set(g?.4*(1-l):0,-.95+u*.42,0),e.q.setFromAxisAngle(R.set(0,0,1),g?.25*(1-l):0),m(e,.62,.38,.4),e.g=g&&l>.95?1:.2}else if(n===6)e.p.set(.98-.25*l,-.11,0),m(e,.5,.12,.12),e.g=.5;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*1.6%1,u=1.9-.95*_(l,0,.4)+1*_(l,.45,.7),g=l>.38&&l<.48;if(n===0)e.p.set(-.3,0,-.03),m(e,1.7,1.05,.06),e.g=.06;else if(n<16){let p=n-1,v=Math.floor(p/5),S=p%5;e.p.set(-.85+S*.24,.27-v*.27,.03),m(e,.16,.14,.04),e.g=.75}else if(n===16)e.p.set(.35,.3,.05),m(e,.2,.18,.12),e.g=g?1:.55;else if(n<19){if(l>.8){e.k=.001;return}n===17?(e.p.set(u,0,.12),m(e,.6,.3,.06)):(e.p.set(u+.2,-.2,.12),m(e,.1,.12,.06)),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=-1.25+6*.27,u=-.4,g=_(a,.2,.4)*(1-_(a,.85,.92));if(n<2)e.p.set(0,n?-.4:.4,-.03),m(e,3,.4,.04),e.g=.07;else if(n<22){let p=n-2,v=Math.floor(p/10),S=p%10,T=v===1&&S===6;e.p.set(-1.25+S*.27,v?-.4+(T?.04:0):.4,.02),m(e,.17,T?.26:.18,.04),e.g=T?a>.4&&Math.sin(s*8)>0?1:.6:.4}else if(n<30){if(g<=.01){e.k=.001;return}let p=l+1.2*(1-g),v=u,S=n-22,T=S/8*Math.PI*2,U=(S+1)/8*Math.PI*2;r(e,p+Math.cos(T)*.3,v+Math.sin(T)*.3,p+Math.cos(U)*.3,v+Math.sin(U)*.3,.05,.12),e.g=.9}else if(n===30){if(g<=.01){e.k=.001;return}let p=l+1.2*(1-g);r(e,p+.22,u-.22,p+.55,u-.6,.08,.12),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.4),u=l>.98,g=-.7,p=.15;if(n<8){let v=n/8*Math.PI*2+Math.PI/8,S=(n+1)/8*Math.PI*2+Math.PI/8;r(e,g+Math.cos(v)*.85,p+Math.sin(v)*.85,g+Math.cos(S)*.85,p+Math.sin(S)*.85,.1,.02),e.g=u?1:.35}else if(n<10)e.p.set(g,p,0),e.q.setFromAxisAngle(R.set(0,0,1),n===8?0:Math.PI/4),m(e,1.15,1.15,.06),e.g=.1;else if(n===10)e.p.set(g,p,.06),m(e,.8,.14,.04),e.g=u?.9:.3;else if(n===11)r(e,g,p-.85,g,-1.2,.08,-.05),e.g=.2;else if(n===12){let v=2-1.55*l;e.p.set(v,-.95,.1),e.q.setFromAxisAngle(R.set(0,0,1),(1-l)*9),m(e,.34,.34,.08),e.g=1}else if(n===13)r(e,-1.6,-1.15,2.2,-1.15,.04,0),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.25),u=-1.4+3*.5,g=-.7+2*.45;if(n<20){let p=Math.floor(n/5),v=n%5,S=v===3&&p===2;e.p.set(-1.4+v*.5,-.7+p*.45,0),m(e,.42,.38,.05),e.g=S&&l>.98?1:.12}else if(n<22){let p=g+.3+1.6*(1-l);n===20?(e.p.set(u,p+.32,.15),m(e,.2,.2,.2)):r(e,u,p,u,p+.26,.04,.15),e.g=.9}else if(n<25){let p=n-22,v=_(a,.35+p*.08,.4+p*.08);e.p.set(1.3,-.6+p*.32,0),m(e,.3+p*.14,.18,.2),e.g=.15+.75*v}else if(n===25){let p=_(a,.62,.7);if(p<=.01){e.k=.001;return}e.p.set(1.45,.75,0),m(e,.6*p,.38,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=1.75*_(a,.15,.35)*(1-_(a,.58,.78)),u=l>1.7;if(n<12){let g=Math.floor(n/4),p=n%4;e.p.set(.35+p*.5+g%2*.25,-.45+g*.32,0),m(e,.46,.28,.4),e.g=n===5&&u?1:.15}else if(n===12){if(l<=.02){e.k=.001;return}r(e,-1.85,-.13,-1.85+l,-.13,.05,0),e.g=.45}else if(n===13)e.p.set(-1.95,-.13,0),m(e,.3,.3,.3),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.3,0,1.3],u=_(a,.15,.3),g=_(a,.4,.55),p=_(a,.6,.66);if(n===0)r(e,-1.8,-.45,1.8,-.45,.05,0),e.g=.2;else if(n<4){let v=n-1,S=v===0?1:v===1?u>.98?1:0:g>.98?1:0;e.p.set(l[v],-.62,0),m(e,.64,.28,.4),e.g=.15+.85*S}else if(n===4){let v=l[0]+1.3*u+1.3*g;e.p.set(v,0,.05),m(e,.48,.6,.05),e.g=.3}else if(n<7){if(p<=.01){e.k=.001;return}let v=.2*p;n===5?r(e,1.3-v,.75,1.3-v*.3,.75-v*.8,.07,.12):r(e,1.3-v*.3,.75-v*.8,1.3+v*1.2,.75+v,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*1.5%1,u=-.95+1.9*(l<.5?V(l*2):V((1-l)*2));if(n<2)e.p.set(n?1.35:-1.35,0,0),m(e,.7,.9,.6),e.g=.15+.4*(Math.abs(u-(n?.95:-.95))<.05?1:0);else if(n<4)r(e,-1,n===2?.17:-.17,1,n===2?.17:-.17,.05,0),e.g=.35;else if(n<9){let g=-.8+(n-4)*.4;e.p.set(g,0,0),m(e,.04,.4,.4),e.g=.2}else if(n===9)e.p.set(u,0,.02),m(e,.42,.18,.18),e.g=.3;else if(n===10)e.p.set(u,0,.02),m(e,.08,.2,.2),e.g=1;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.3,.5),u=[0,2,5];if(n===0)e.p.set(0,0,-.03),m(e,1.7,2.1,.05),e.g=.07;else if(n<9){let g=n-1,p=u.includes(g),v=p?1.3:1.3*(1-l);if(v<=.02){e.k=.001;return}e.p.set(0,.84-g*.24,.03),m(e,v,.13,.03),e.g=p?.35+.65*l:.3}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-1.55,-.5],[-.5,.05],[.5,-.35],[1.55,.2]],u=I((a-.05)/.6)*3,g=Math.min(2,Math.floor(u)),p=u-g;if(n<3)r(e,l[n][0],l[n][1],l[n+1][0],l[n+1][1],.06,0),e.g=.3;else if(n<7){let v=n-3;e.p.set(l[v][0],l[v][1],0),m(e,.26,.26,.26),e.g=u>=v?.9:.2}else if(n===7)r(e,-.5,.05,-.5,1.1,.04,-.05),e.g=.1;else if(n===8)e.p.set(-.5,.65,.05),m(e,.55,.1,.14),e.g=1;else if(n===9){if(a>.7){e.k=.001;return}let v=l[g],S=l[g+1];e.p.set(v[0]+(S[0]-v[0])*p,v[1]+(S[1]-v[1])*p+.25,.1),m(e,.16,.16,.16),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-1.45,.75],[1.45,.75],[-1.45,-.75],[1.45,-.75]],u=Math.floor(a*4.4)%4,g=a*4.4%1;if(n===0)e.p.set(0,0,0),m(e,.6,.6,.6),e.g=.35;else if(n<5){let p=n-1;r(e,0,0,l[p][0]*.82,l[p][1]*.82,.04,-.05),e.g=p===u?.5:.12}else if(n<9){let p=n-5;e.p.set(l[p][0],l[p][1],0),m(e,.42,.42,.3),e.g=p===u&&g>.5?1:.15}else if(n===9){let p=V(I(g/.5));e.p.set(l[u][0]*p,l[u][1]*p,.1),m(e,.12,.12,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.05,.55),u=_(a,.55,.65),g=a>.62&&a<.72?1:0;if(n<13){let p=-1.7+n*.25;r(e,p,-.1,p,n%3?0:.08,.03,0),e.g=.25}else if(n===13)r(e,-1.75,-.1,1.3,-.1,.04,0),e.g=.2;else if(n===14)e.p.set(1.55,-.8,0),m(e,.7,.6,.6),e.g=.12;else if(n===15)e.p.set(1.55,-.48,0),m(e,.76,.06,.66),e.g=.2+.8*g;else if(n===16){if(u>=.99){e.k=.001;return}e.p.set(-1.6+3.15*l,.3-1*u,0),m(e,.42*(1-.5*u),.5*(1-.5*u),.04),e.g=.4}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.floor(a*4.4)%4,u=[[.6,.35],[1.3,.35],[.6,-.35],[1.3,-.35]];if(n===0)e.p.set(-.9,0,-.03),m(e,1.05,1.35,.05),e.g=.07;else if(n<5){let g=n-1;e.p.set(-.9,.42-g*.28,.03),m(e,.75,.1,.03),e.g=g===l?1:.35}else if(n<9){let g=n-5;e.p.set(u[g][0],u[g][1],g===l?-.08:0),m(e,.56,.5,.2),e.g=g===l?1:.15}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.4,.6)*(1-_(a,.8,.88));if(n<4)n===0?r(e,-1.3,.85,.9,.85,.06,0):n===1?r(e,-1.3,-.85,.9,-.85,.06,0):r(e,n===2?-1.3:.9,-.85,n===2?-1.3:.9,.85,.06,0),e.g=.3;else if(n===4)e.p.set(-.2,.68,0),m(e,2.2,.28,.04),e.g=.12;else if(n<10){let u=n-5,g=_(a,.05+u*.06,.15+u*.06);if(g<=.01){e.k=.001;return}e.p.set(-.95+u*.33,.6-1.25*g,0),e.q.setFromAxisAngle(R.set(0,0,1),(1-g)*3),m(e,.16,.16,.16),e.g=.6}else if(n===10)e.p.set(1.75,.2,0),m(e,.3,.3,.3),e.g=.1;else if(n===11){if(l<=.01){e.k=.001;return}r(e,1.6,.2,1.6-.62*l,.2,.04,0),e.g=.1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(n<4)e.p.set(-.1,.6-n*.4,0),m(e,1.7,.14,.04),e.g=n===3?.5:.25;else if(n<8)e.p.set(-1.2,.6-(n-4)*.4,0),m(e,.22,.22,.1),e.g=.15;else if(n<11){let l=n-8,u=_(a,.1+l*.12,.18+l*.12);if(u<=.01){e.k=.001;return}let g=.6-l*.4;r(e,-1.35,g,-1.35+2.4*u,g,.05,.06),e.g=.35}else if(n<13){let l=_(a,.5,.56);if(l<=.01){e.k=.001;return}let u=.14*l;n===11?r(e,-1.2-u,-.6,-1.2-u*.3,-.6-u*.8,.07,.12):r(e,-1.2-u*.3,-.6-u*.8,-1.2+u*1.2,-.6+u,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.3,.7),u=-1.5+3.1*l,g=_(a,.82,.9);if(n===0)e.p.set(0,-.5,0),m(e,3.1,.08,.9),e.g=.2;else if(n===1){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(u,-.2,0),m(e,.08,.5,.9),e.g=.9}else if(n<8){let p=n-2,v=-1.1+p*.42,S=Math.max(v,u+.14),T=-.36;if(a>.8?(S=v,T=-.36+1.2*(1-g)):S>1.55&&(T-=(S-1.55)*3),T<-1.4){e.k=.001;return}e.p.set(Math.min(S,1.9),T,0),m(e,.2,.2,.2),e.g=.5}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.3,.45);if(n<4)n===0?r(e,-1.2,.8,1,.8,.09,0):n===1?r(e,-1.2,-.8,1,-.8,.09,0):r(e,n===2?-1.2:1,-.8,n===2?-1.2:1,.8,.09,0),e.g=.35;else if(n===4)e.p.set(-.1,0,-.04),m(e,2.1,1.5,.04),e.g=.06;else if(n<7)n===5?r(e,-1,-.65,-.3,.2,.07,.02):r(e,-.3,.2,.6,-.65,.07,.02),e.g=.4;else if(n===7)e.p.set(.55,.4,.02),m(e,.22,.22,.05),e.g=.6;else if(n===8){if(l<=.01){e.k=.001;return}e.p.set(1+.6*(1-l),-.8-.5*(1-l),.12+.4*(1-l)),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+(1-l)*4),m(e,.36,.36,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.15,.6),u=.14*Math.sin(s*2.2)*(1-l),g=-u*4;if(n===0)d(e,0,0,u,0,0,0),m(e,3,.42,.42),e.g=.12;else if(n===1)d(e,0,0,u,0,0,.22),m(e,.9,.22,.04),e.g=.05;else if(n<4)d(e,0,0,u,n===2?-.16:.16,0,.23),m(e,.03,.24,.04),e.g=.5;else if(n===4)d(e,0,0,u,I(g,-.36,.36),0,.25),m(e,.18,.15,.04),e.g=.4+.6*l;else if(n<7)d(e,0,0,u,n===5?-1.1:1.1,0,.22),m(e,.24,.24,.04),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*2%1,u=l<.3?-.7*V(l/.3):-.7+.7*V(I((l-.3)/.12)),g=l>.42&&l<.7?(l-.42)/.28:-1,p=1.2,v=.25,S=.7+u;if(n===0)e.p.set(-.3,-.75,0),m(e,.9,.3,.7),e.g=g>=0&&g<.2?1:.25;else if(n===1){let T=p-Math.cos(S)*1.35,U=v-Math.sin(S)*1.35;r(e,p,v,T,U,.08,.05),e.g=.35}else if(n===2){let T=p-Math.cos(S)*1.45,U=v-Math.sin(S)*1.45;e.p.set(T,U,.05),e.q.setFromAxisAngle(R.set(0,0,1),S),m(e,.3,.6,.3),e.g=.5}else if(n<14){if(g<0){e.k=.001;return}let T=n-3,U=T/11*Math.PI*2,W=.5+1.1*g;e.p.set(-.3+Math.cos(U)*W,-.75+Math.sin(U)*W*.35,Math.sin(U)*W*.5),m(e,.12,.05,.05),e.g=1-g*.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.2,.45),u=_(a,.45,.6);if(n<5){let g=n-u;if(n===0&&u>.98){e.k=.001;return}e.p.set(-.2+g*.12,-.55+g*.16,g*.05),m(e,1.3,.05,1),e.g=.1+.05*n}else if(n===5){if(l<=.01){e.k=.001;return}let g=5-u;e.p.set(-.2+g*.12+1.8*(1-l),-.55+g*.16+.5*Math.sin((1-l)*Math.PI),g*.05),m(e,1.3,.05,1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.floor(a*3.3)%3,u=[-1.25,0,1.25];if(n<3)e.p.set(u[n],0,-.06),m(e,1.05,1.05,.06),e.g=n===l?.25:.07;else if(n<7){let g=n-3,p=u[0],v=g<2?-1:1,S=g%2===0;r(e,p+v*.35,0,p+v*.15,S?.22:-.22,.06,.04),e.g=l===0?1:.35}else if(n<12){let g=n-7,p=g/5*Math.PI*2;e.p.set(u[1]+Math.cos(p)*.3,Math.sin(p)*.3,.04),m(e,.14,.14,.08),e.g=l===1?1:.35}else if(n<15){let g=n-12,p=.2+g*.18+(l===2?.08*Math.sin(s*4+g):0);e.p.set(u[2]-.25+g*.25,-.35+p/2,.04),m(e,.16,p,.1),e.g=l===2?1:.35}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.floor(a*3.3)%3,u=[-1.25,0,1.25];if(n<3)e.p.set(u[n],0,-.06),m(e,1.05,1.05,.06),e.g=n===l?.25:.07;else if(n<6){let g=n-3;e.p.set(u[0],.25-g*.25,.04),m(e,.62,.18,.2),e.g=.25}else if(n<9){let g=n-6,p=l===0&&Math.sin(s*7+g*2)>0;e.p.set(u[0]+.2,.25-g*.25,.16),m(e,.06,.06,.04),e.g=p?1:.3}else if(n<13){let g=n-9,p=[[-.3,.3],[.3,.3],[.3,0],[0,-.35],[-.3,0],[-.3,.3]],v=p[g],S=p[g+1];r(e,u[1]+v[0],v[1],u[1]+S[0],S[1],.07,.04),e.g=l===1?1:.35}else if(n<21){let g=n-13,p=g/8*Math.PI*2+(l===2?s*1.5:0);d(e,u[2],0,p,.3,0,.04),m(e,.14,.12,.1),e.g=l===2?1:.35}else if(n===21)e.p.set(u[2],0,.04),m(e,.38,.38,.1),e.g=l===2?.6:.25;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(n===0)e.p.set(-.4,-.1,-.05),m(e,1.3,1.9,.5),e.g=.08;else if(n<13){let l=n-1,u=Math.floor(l/3),g=l%3,p=Math.floor(s*1.3+l*2.7)%4===0;e.p.set(-.75+g*.35,.55-u*.38,.22),m(e,.22,.24,.04),e.g=p?1:.2}else if(n===13)e.p.set(-.4,-.88,.22),m(e,.3,.34,.04),e.g=.4;else if(n===14)r(e,-.4,.85,-.4,1.35,.04,0),e.g=.4;else if(n===15)e.p.set(-.25,1.24+.02*Math.sin(s*3),0),e.q.setFromAxisAngle(Q.set(0,1,0),.3*Math.sin(s*3)),m(e,.3,.18,.03),e.g=.8;else if(n===16){let l=_(a,.3,.45);e.p.set(1.2,.1,0),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+l*Math.PI/2),m(e,.6,.6,.12),e.g=.2+.8*l}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.35,.45],[-.2,.75],[.1,.82],[.35,.62],[.32,.35],[.05,.15],[0,-.15]];if(n<6)r(e,l[n][0]-.9,l[n][1],l[n+1][0]-.9,l[n+1][1],.11,0),e.g=.55;else if(n===6)e.p.set(-.9,-.5,0),m(e,.18,.18,.18),e.g=.5+.5*Math.sin(s*3);else if(n<9){let u=n===7?-1:1;e.p.set(1+u*.38,-.25,0),e.q.setFromAxisAngle(R.set(0,0,1),u*.18),m(e,.75,.06,.95),e.g=.2}else if(n<13){let u=n-9,g=u<2?-1:1;e.p.set(1+g*.38,-.15-.002,-.2+u%2*.3),e.q.setFromAxisAngle(R.set(0,0,1),g*.18),m(e,.5,.03,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.25,.5),u=_(a,.85,.93);if(n<5){let g=n,p=g===3,v=p?l*(1-u):0,S=-.8+g*.62,T=-.2,U=0;p?(S=S+(-.8-.62-S)*v,T+=.7*Math.sin(v*Math.PI),U=.3*v):g<3&&(S+=.62*l*(1-u)),e.p.set(S,T,U),m(e,.5,.66,.06),e.g=p?.5:.15}else if(n<7){let g=l*(1-u),p=-.8+3*.62+(-.8-.62-(-.8+3*.62))*g,v=-.2+.7*Math.sin(g*Math.PI);n===5?r(e,p+.18,v+.3,p+.18,v+.72,.04,.35*g+.05):(e.p.set(p+.32,v+.62,.35*g+.05),m(e,.26,.17,.03)),e.g=1}else if(n===7)r(e,-1.6,-.6,2,-.6,.04,0),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],u=I((a-.05)/.7)*3,g=p=>u>=p?1:0;if(n<4)e.p.set(l[n],-.45,0),m(e,.62,.62,.2),e.g=.1+.25*g(n);else if(n===4)e.p.set(l[0],-.45,.12),m(e,.14,.14,.08),e.g=.3+.7*g(0);else if(n<12){let p=n-5,v=p/7*Math.PI*2,S=(p+1)/7*Math.PI*2;r(e,l[1]+Math.cos(v)*.17,-.45+Math.sin(v)*.17,l[1]+Math.cos(S)*.17,-.45+Math.sin(S)*.17,.05,.12),e.g=.3+.7*g(1)}else if(n<14){let p=n===12?1:-1;r(e,l[2]-.18,-.45-.18*p,l[2]+.18,-.45+.18*p,.07,.12),e.g=.3+.7*g(2)}else if(n<16)n===14?r(e,l[3]-.02-.15,-.45,l[3]-.02-.15*.3,-.45-.15*.8,.07,.12):r(e,l[3]-.02-.15*.3,-.45-.15*.8,l[3]-.02+.15*1.2,-.45+.15,.07,.12),e.g=.3+.7*g(3);else if(n===16){if(a>.82){e.k=.001;return}let p=Math.min(2,Math.floor(u)),v=u-p,S=l[p]+(l[p+1]-l[p])*V(I(v*1.6));e.p.set(S,.3,.05),m(e,.5,.32,.05),e.g=.45}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=s*.7;if(n===0)e.p.set(0,0,0),m(e,1.1,.8,.12),e.g=.1;else if(n<4)e.p.set(-.1,.22-(n-1)*.2,.08),m(e,n===1?.8:.6,.07,.03),e.g=.45;else if(n<13){let u=Math.floor((n-4)/3),g=(n-4)%3,p=l+u/3*Math.PI*2,v=Math.cos(p)*1.5,S=Math.sin(p)*.55,T=Math.sin(p)*.9,U=.3+.7*I(Math.sin(p)*-1+.2);if(u===0)g===0?r(e,v-.2,S-.2,v+.12,S+.12,.07,T):g===1?(e.p.set(v+.16,S+.16,T),m(e,.16,.16,.08)):(e.p.set(v-.22,S-.22,T),m(e,.1,.1,.08));else if(u===1){let W=g*1.8,q=W+1.4;r(e,v+Math.cos(W)*.18,S+Math.sin(W)*.18,v+Math.cos(q)*.18,S+Math.sin(q)*.18,.06,T)}else if(g===0)r(e,v-.15,S,v-.05,S-.12,.06,T);else if(g===1)r(e,v-.05,S-.12,v+.18,S+.15,.06,T);else{e.k=.001;return}e.g=U}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=u=>_(a,.08+u*.13,.16+u*.13);if(n===0)e.p.set(0,-.05,0),m(e,1.4,1.85,.06),e.g=.07;else if(n===1)e.p.set(0,.92,.04),m(e,.6,.18,.12),e.g=.5;else if(n<5){let u=n-2,g=.95*l(u);if(g<=.01){e.k=.001;return}e.p.set(-.45+g/2,.55-u*.3,.04),m(e,g,.09,.02),e.g=.55}else if(n<8){let u=n-5;e.p.set(-.55,.55-u*.3,.05),m(e,.1,.1,.05),e.g=.2+.8*l(u)}else if(n<12){let u=l(3);if(u<=.01){e.k=.001;return}let g=n-8,p=-.5,v=.85*u,S=.45*u;g===0?r(e,-v/2,p+S/2,v/2,p+S/2,.04,.05):g===1?r(e,-v/2,p-S/2,v/2,p-S/2,.04,.05):r(e,g===2?-v/2:v/2,p-S/2,g===2?-v/2:v/2,p+S/2,.04,.05),e.g=.8}else if(n<14){if(l(3)<=.01){e.k=.001;return}n===12?r(e,-.3,-.65,-.05,-.38,.04,.05):r(e,-.05,-.38,.25,-.65,.04,.05),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=new Ee,r=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},_=(s,e,a,c,l,u,g)=>{s.p.set((e+c)/2,(a+l)/2,g),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),r(s,Math.hypot(c-e,l-a)+u,u,u)},d=(s,e,a)=>V(I((s-e)/(a-e))),n=(s,e,a,c,l,u,g)=>{let p=Math.cos(c),v=Math.sin(c);s.p.set(e+l*p-u*v,a+l*v+u*p,g),s.q.setFromAxisAngle(R.set(0,0,1),c)};return(s,e,a)=>{let c=e/10%1,l=1-V(I((c-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}let u=v=>d(c,.05+v*.07,.11+v*.07),g=d(c,.4,.5),p=d(c,.5,.85);if(s<5){if(g>.98){a.k=.001;return}if(s===0)a.p.set(0,0,0),r(a,1.2*(1-.7*g),1.5*(1-.7*g),.04),a.g=.12;else{let v=s-1,S=.9*u(v)*(1-g);if(S<=.01){a.k=.001;return}a.p.set(-.45+S/2,.45-v*.28,.03),r(a,S,.08,.02),a.g=.55}}else if(s<8){if(g<.98){a.k=.001;return}let v=1.9*p,S=.9*Math.sin(p*Math.PI*.8)-.1,T=.5*Math.cos(p*Math.PI*.8),U=[[.45,0],[-.35,.22],[-.2,0],[-.35,-.12]];s===5?(n(a,v,S,T,.05,.11,.05),r(a,.8,.04,.04),a.q.multiply(m.setFromAxisAngle(R.set(0,0,1),-.27))):s===6?(n(a,v,S,T,.05,-.05,.05),r(a,.7,.04,.04),a.q.multiply(m.setFromAxisAngle(R.set(0,0,1),.15))):(n(a,v,S,T,-.05,.03,0),r(a,.62,.2,.03)),a.g=.6+.4*p}else if(s<14){if(g<.98||p<.05){a.k=.001;return}let v=s-8,S=p-v*.05;if(S<=0){a.k=.001;return}a.p.set(1.9*S,.9*Math.sin(S*Math.PI*.8)-.1,0),r(a,.06,.06,.06),a.g=.9-v*.12}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let m=[-.746,-.972,-.596,-.972,-.446,-.972,-.296,-.972,-.146,-.972,.004,-.972,.154,-.972,.304,-.972,.454,-.972,.604,-.972,.754,-.972,-1.046,-.822,-.896,-.822,-.746,-.822,-.596,-.822,-.446,-.822,-.296,-.822,-.146,-.822,.004,-.822,.154,-.822,.304,-.822,.454,-.822,.604,-.822,.754,-.822,-1.196,-.672,-1.046,-.672,-.896,-.672,-.746,-.672,-.596,-.672,-.446,-.672,-.296,-.672,-.146,-.672,.004,-.672,.154,-.672,.304,-.672,.454,-.672,.604,-.672,.754,-.672,-1.346,-.522,-1.196,-.522,-1.046,-.522,-.896,-.522,-.746,-.522,-.596,-.522,-.446,-.522,-.296,-.522,-.146,-.522,.004,-.522,.154,-.522,.304,-.522,.454,-.522,.604,-.522,.754,-.522,.904,-.522,-1.346,-.372,-1.196,-.372,-1.046,-.372,-.896,-.372,-.746,-.372,-.596,-.372,-.446,-.372,-.296,-.372,-.146,-.372,.004,-.372,.154,-.372,.304,-.372,.454,-.372,.604,-.372,.754,-.372,.904,-.372,-1.496,-.222,-1.346,-.222,-1.196,-.222,-1.046,-.222,-.896,-.222,-.746,-.222,-.596,-.222,-.446,-.222,-.296,-.222,-.146,-.222,.004,-.222,.154,-.222,.304,-.222,.454,-.222,.604,-.222,.754,-.222,.904,-.222,1.054,-.222,1.204,-.222,.154,-.072,.304,-.072,.454,-.072,.604,-.072,.754,-.072,.904,-.072,1.054,-.072,1.204,-.072,.454,.078,.604,.078,.754,.078,.904,.078,1.054,.078,1.204,.078,.604,.228,.754,.228,.904,.228,1.054,.228,1.204,.228,.754,.378,.904,.378,1.054,.378,1.204,.378,1.354,.378,1.504,.378,.904,.528,1.054,.528,1.204,.528,1.354,.528,1.504,.528,1.054,.678,1.204,.678,1.354,.678,1.504,.678,1.204,.828,1.354,.828,1.504,.828,1.354,.978],r=127,_=1.34,d=.972,n=[],s=0;for(let u=0;u<r;u++)n[u]=Math.hypot(m[2*u]-_,m[2*u+1]-d),s=Math.max(s,n[u]);let e=(u,g,p,v)=>{u.k=g,u.h=p/.3/g,u.d=v/.16/g},a=(u,g,p,v,S,T,U)=>{u.p.set((g+v)/2,(p+S)/2,U),u.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S-p,v-g)),e(u,Math.hypot(v-g,S-p)+T,T,T)},c=(u,g,p)=>V(I((u-g)/(p-g))),l=(u,g,p,v,S,T,U)=>{let W=Math.cos(v),q=Math.sin(v);u.p.set(g+S*W-T*q,p+S*q+T*W,U),u.q.setFromAxisAngle(R.set(0,0,1),v)};return(u,g,p)=>{let v=g/10%1,S=1-V(I((v-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(g*.2)*.18,0)),p.q.identity(),p.g=0,S<=.02){p.k=.001;return}let T=I(v/.45),U=c(v,.4,.55),W=(v-.55)*2.2%1;if(u<r){let q=V(I(T*1.6-n[u]/s*.6));if(q<=.01){p.k=.001;return}let it=Math.max(0,1-n[u]/(.15*3));p.p.set(m[2*u],m[2*u+1],-.15+.15*q+.05*it*Math.sin(g*2-n[u]*4)),e(p,.15*.82*q,.15*.82*q,.06+.1*it),p.g=.12+.5*it*U}else if(u===r){if(U<=.01){p.k=.001;return}let q=d+.45+.6*(1-U)-.06*Math.abs(Math.sin(U*Math.PI*2))*(1-U);p.p.set(_,q,.35),e(p,.24,.24,.24),p.g=1}else if(u===r+1){if(U<=.01){p.k=.001;return}a(p,_,d+.05,_,d+.33+.6*(1-U),.06,.3),p.g=.9}else if(u<r+18){if(v<.55){p.k=.001;return}let q=u-r-2,it=.12+W*.6,st=q/16*Math.PI*2,ot=(q+1)/16*Math.PI*2;a(p,_+Math.cos(st)*it,d+Math.sin(st)*it,_+Math.cos(ot)*it,d+Math.sin(ot)*it,.035,.05),p.g=.9*(1-W)}else{p.k=.001;return}p.p.applyQuaternion(w),p.q.premultiply(w)}})(),(()=>{let m=[.012,-1.181,.105,-1.181,-.081,-1.088,.012,-1.088,.105,-1.088,-.081,-.995,.012,-.995,.105,-.995,.198,-.995,-.174,-.902,-.081,-.902,.012,-.902,.105,-.902,.198,-.902,-.174,-.809,-.081,-.809,.012,-.809,.105,-.809,.198,-.809,-.267,-.716,-.174,-.716,-.081,-.716,.012,-.716,.105,-.716,.198,-.716,.291,-.716,-.267,-.623,-.174,-.623,-.081,-.623,.012,-.623,.105,-.623,.198,-.623,.291,-.623,-.36,-.53,-.267,-.53,-.174,-.53,-.081,-.53,.012,-.53,.105,-.53,.198,-.53,.291,-.53,-.36,-.437,-.267,-.437,-.174,-.437,-.081,-.437,.012,-.437,.105,-.437,.198,-.437,.291,-.437,-.36,-.344,-.267,-.344,-.174,-.344,-.081,-.344,.012,-.344,.105,-.344,.198,-.344,.291,-.344,-.453,-.251,-.36,-.251,-.267,-.251,-.174,-.251,-.081,-.251,.012,-.251,.105,-.251,.198,-.251,.291,-.251,-.453,-.158,-.36,-.158,-.267,-.158,-.174,-.158,-.081,-.158,.012,-.158,.105,-.158,.198,-.158,.291,-.158,-.453,-.065,-.36,-.065,-.267,-.065,-.174,-.065,-.081,-.065,.012,-.065,.105,-.065,.198,-.065,.291,-.065,-.453,.028,-.36,.028,-.267,.028,-.174,.028,-.081,.028,.012,.028,.105,.028,.198,.028,.291,.028,-.453,.121,-.36,.121,-.267,.121,-.174,.121,-.081,.121,.012,.121,.105,.121,.198,.121,.291,.121,-.453,.214,-.36,.214,-.267,.214,-.174,.214,-.081,.214,.012,.214,.105,.214,.198,.214,.291,.214,-.453,.307,-.36,.307,-.267,.307,-.174,.307,-.081,.307,.012,.307,.105,.307,.198,.307,.291,.307,-.453,.4,-.36,.4,-.267,.4,-.174,.4,-.081,.4,.012,.4,.105,.4,.198,.4,.291,.4,-.453,.493,-.36,.493,-.267,.493,-.174,.493,-.081,.493,.012,.493,.105,.493,.198,.493,.291,.493,.384,.493,.477,.493,-.453,.586,-.36,.586,-.267,.586,-.174,.586,-.081,.586,.012,.586,.105,.586,.198,.586,.291,.586,.384,.586,.477,.586,-.453,.679,-.36,.679,-.267,.679,-.174,.679,-.081,.679,.012,.679,.105,.679,.198,.679,.291,.679,.384,.679,-.36,.772,-.267,.772,-.174,.772,-.081,.772,.012,.772,.105,.772,.198,.772,.291,.772,-.36,.865,-.267,.865,-.174,.865,-.081,.865,.012,.865,.105,.865,.198,.865,.291,.865,-.267,.958,-.174,.958,-.081,.958,.012,.958,.105,.958,.198,.958,-.081,1.051,.012,1.051,.384,1.051,.291,1.144,.384,1.144,.477,1.144,.57,1.144,.291,1.237,.384,1.237,.477,1.237],r=193,_=-.208,d=.754,n=[],s=0;for(let u=0;u<r;u++)n[u]=Math.hypot(m[2*u]-_,m[2*u+1]-d),s=Math.max(s,n[u]);let e=(u,g,p,v)=>{u.k=g,u.h=p/.3/g,u.d=v/.16/g},a=(u,g,p,v,S,T,U)=>{u.p.set((g+v)/2,(p+S)/2,U),u.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S-p,v-g)),e(u,Math.hypot(v-g,S-p)+T,T,T)},c=(u,g,p)=>V(I((u-g)/(p-g))),l=(u,g,p,v,S,T,U)=>{let W=Math.cos(v),q=Math.sin(v);u.p.set(g+S*W-T*q,p+S*q+T*W,U),u.q.setFromAxisAngle(R.set(0,0,1),v)};return(u,g,p)=>{let v=g/10%1,S=1-V(I((v-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(g*.2)*.18,0)),p.q.identity(),p.g=0,S<=.02){p.k=.001;return}let T=I(v/.45),U=c(v,.4,.55),W=(v-.55)*2.2%1;if(u<r){let q=V(I(T*1.6-n[u]/s*.6));if(q<=.01){p.k=.001;return}let it=Math.max(0,1-n[u]/(.093*3));p.p.set(m[2*u],m[2*u+1],-.15+.15*q+.05*it*Math.sin(g*2-n[u]*4)),e(p,.093*.82*q,.093*.82*q,.06+.1*it),p.g=.12+.5*it*U}else if(u===r){if(U<=.01){p.k=.001;return}let q=d+.45+.6*(1-U)-.06*Math.abs(Math.sin(U*Math.PI*2))*(1-U);p.p.set(_,q,.35),e(p,.24,.24,.24),p.g=1}else if(u===r+1){if(U<=.01){p.k=.001;return}a(p,_,d+.05,_,d+.33+.6*(1-U),.06,.3),p.g=.9}else if(u<r+18){if(v<.55){p.k=.001;return}let q=u-r-2,it=.12+W*.6,st=q/16*Math.PI*2,ot=(q+1)/16*Math.PI*2;a(p,_+Math.cos(st)*it,d+Math.sin(st)*it,_+Math.cos(ot)*it,d+Math.sin(ot)*it,.035,.05),p.g=.9*(1-W)}else{p.k=.001;return}p.p.applyQuaternion(w),p.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.6),u=-1.6,g=1.6,p=v=>[u+(g-u)*v,-.4+1.3*Math.sin(v*Math.PI)];if(n<2)e.p.set(n?g:u,-.55,0),m(e,n?.42:.5,n?.42:.5,.4),e.g=n?.15+.85*(l>.98?1:0):.6;else if(n<16){let v=n-2,S=p((v+.5)/14);e.p.set(S[0],S[1],0),m(e,.07,.07,.07),e.g=(v+.5)/14<l?.7:.2}else if(n===16){if(l<=.01||l>=.99){e.k=.001;return}let v=p(l);e.p.set(v[0],v[1],.08),m(e,.18,.18,.18),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.5)*(1-_(a,.86,.94)),u=Math.abs(Math.sin(s*6))*.04*(l>.02&&l<.98?1:0);if(n===0)e.p.set(0,.05,-.1),m(e,.9,1,.5),e.g=.1;else if(n===1)e.p.set(0,-.25,.16),m(e,.26,.4,.04),e.g=.3+.5*(l>.98?1:0);else if(n===2)r(e,.3,.55,.3,1,.04,0),e.g=.4;else if(n===3)e.p.set(.44,.92+.02*Math.sin(s*3),0),m(e,.26,.15,.03),e.g=1;else if(n<8){let g=n-4,p=g<2?-1:1,v=g%2===0,S=p*(1.7-1.2*l);e.p.set(S,v?-.1+u:-.4+u,.2),m(e,v?.2:.26,v?.2:.42,.2),e.g=p<0?.55:.3}else if(n===8)r(e,-2,-.65,2,-.65,.04,0),e.g=.18;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=g=>_(a,.1+g*.1,.22+g*.1),u=(g,p,v,S)=>{let T=[[-.12,.12],[.12,.12],[-.12,-.12],[.12,-.12]][S];g.p.set(p+T[0],v+T[1],.04),m(g,.16,.16,.06)};if(n<5){let g=n,p=-1.7+.9*g;e.p.set(p,0,0),m(e,.6,.6,.12),e.g=g===0?.3:.08}else if(n<25){let g=Math.floor((n-5)/4),p=(n-5)%4,v=g===0?1:l(g-1);if(v<=.01){e.k=.001;return}let S=-1.7+.9*g*v;u(e,S,0+.3*Math.sin(v*Math.PI)*(g?1:0),p),e.g=p===1?1:.5}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.55,.38],[.55,.38],[-.55,-.38],[.55,-.38]],u=Math.floor(a*4.4)%4,g=_(a,.55,.65)*(1-_(a,.88,.94));if(n<4)e.p.set(l[n][0],l[n][1],0),m(e,1,.68,.06),e.g=.08;else if(n<12){let p=Math.floor((n-4)/2),v=(n-4)%2===0;e.p.set(l[p][0],l[p][1]+(v?.08:-.2),.04),m(e,v?.2:.42,.2,.08),e.g=p===u?.7:.3}else if(n<16){let p=n-12,v=l[u],S=.52,T=.36;p===0?r(e,v[0]-S,v[1]+T,v[0]+S,v[1]+T,.05,.06):p===1?r(e,v[0]-S,v[1]-T,v[0]+S,v[1]-T,.05,.06):r(e,p===2?v[0]-S:v[0]+S,v[1]-T,p===2?v[0]-S:v[0]+S,v[1]+T,.05,.06),e.g=1}else if(n<19){if(g<=.01){e.k=.001;return}let p=1.55+.8*(1-g);n===16?(e.p.set(p,0,0),m(e,.5,.7,.04),e.g=.15):(e.p.set(p,.12-(n-17)*.2,.03),m(e,.32,.06,.02),e.g=.6)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=I(a/.7)*10,u=Math.floor(n/20),g=n%20;if(u<10){let p=.26+u*.15,v=I(l-u);if(v<=.01){e.k=.001;return}let S=g/20*Math.PI*2,T=(g+1)/20*Math.PI*2,U=p*(.85+.15*v),W=q=>1+.05*Math.sin(q*3+u);r(e,Math.cos(S)*U*W(S),Math.sin(S)*U*W(S)*.95,Math.cos(T)*U*W(T),Math.sin(T)*U*W(T)*.95,.065+.025*(u===9?1:0),-u*.02),e.g=u===9?.4+.6*v:.2+.03*u}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.15,.45),u=_(a,.45,.55),g=1-l*(1-_(a,.85,.93)),p=[[-1.4,.7,.5],[1.3,.8,-.4],[-1.2,-.8,-.3],[1.4,-.6,.6]];if(n<4){let v=n,S=p[v][0]*g,T=-.3+v*.12+(p[v][1]-(-.3+v*.12))*g;e.p.set(S,T,v*.03),e.q.setFromAxisAngle(R.set(0,0,1),p[v][2]*g),m(e,1.1,.08,.75),e.g=v===3?.2+.8*u*(1-g):.15+.05*v}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.15,.4)*(1-_(a,.8,.92)),u=[[-1.5,.7],[1.4,.8],[-1.3,-.8],[1.5,-.6],[0,1.1]];if(n<5){let g=u[n][0]*(1-l),p=u[n][1]*(1-l);e.p.set(g,p,0),e.q.setFromAxisAngle(R.set(0,0,1),(1-l)*(n-2)*.3),m(e,.45+.35*l,.45+.35*l,.4),e.g=l>.95?1:.18}else if(n<10){if(l>.9){e.k=.001;return}let g=u[n-5],p=u[(n-3)%5];r(e,g[0]*(1-l),g[1]*(1-l),p[0]*(1-l),p[1]*(1-l),.03,-.1),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*2%1,u=-1.8+1.2*_(l,0,.4)-1*_(l,.45,.72),g=l>.38&&l<.5;if(n===0)e.p.set(1.1,0,0),m(e,.95,1.2,.05),e.g=.1;else if(n<4)e.p.set(1.1,.35-(n-1)*.25,.04),m(e,.6,.07,.02),e.g=.45;else if(n===4)e.p.set(-.3,0,.05),e.q.setFromAxisAngle(R.set(0,0,1),.4),m(e,.14,1.4,.3),e.g=g?1:.8;else if(n===5){if(l>.8){e.k=.001;return}e.p.set(u,0,.05),e.q.setFromAxisAngle(Q.set(0,1,0),s*5),m(e,.34,.34,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=(n,s,e,a)=>{n.k=s,n.h=e/.3/s,n.d=a/.16/s},r=(n,s,e,a,c,l,u)=>{n.p.set((s+a)/2,(e+c)/2,u),n.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),m(n,Math.hypot(a-s,c-e)+l,l,l)},_=(n,s,e)=>V(I((n-s)/(e-s))),d=(n,s,e,a,c,l,u)=>{let g=Math.cos(a),p=Math.sin(a);n.p.set(s+c*g-l*p,e+c*p+l*g,u),n.q.setFromAxisAngle(R.set(0,0,1),a)};return(n,s,e)=>{let a=s/10%1,c=1-V(I((a-.93)/.05));if(w.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=g=>_(a,.08+g*.17,.22+g*.17),u=_(a,.62,.7);if(n<3)e.p.set(0,.55-n*.55,-.04),m(e,2.4,.28,.06),e.g=.06;else if(n<6){let g=n-3,p=2.3*l(g);if(p<=.01){e.k=.001;return}e.p.set(-1.15+p/2,.55-g*.55,.02),m(e,p,.2,.08),e.g=l(g)>.98?.7:.35}else if(n===6){if(u<=.01){e.k=.001;return}e.p.set(1.38,-.55,.1),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+s*2),m(e,.16*u,.16*u,.1),e.g=1}else if(n<9){if(u<=.01||u>=.99){e.k=.001;return}let g=s*9+(n-7)*Math.PI;e.p.set(1.38+Math.cos(g)*.25,-.55+Math.sin(g)*.25,.1),m(e,.05,.05,.05),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(x,m,r)=>{r.p.set(0,0,0),r.q.identity(),r.k=.001,r.g=0},(x,m,r)=>{w.setFromEuler(ct.set(.12,-.35+Math.sin(m*.15)*.1,0)),r.q.copy(w),r.g=0;let _=(s,e,a)=>r.p.set(s,e,a).applyQuaternion(w),d=(s,e,a)=>{r.k=s,r.h=e/.3/s,r.d=a/.16/s},n=s=>r.q.copy(w).multiply(Vt.setFromAxisAngle(K.set(0,1,0),-s));if(x<96){let s=Math.floor(x/8),e=x%8/8*G+s*.2,a=.62-s*.024,c=-1.45+s*.2;_(Math.cos(e)*a,c,Math.sin(e)*a),n(e+Math.PI/2),d(.46-s*.012,.19,.08),r.g=s===3||s===4||s===8||s===9?.55:.04;return}if(x<108){let s=x-96,e=s/12*G;_(Math.cos(e)*.36,1.08,Math.sin(e)*.36),n(e+Math.PI/2),d(.18,.28,.04),r.g=.85+.15*Math.sin(m*2+s);return}if(x<116){let s=x-108,e=s/8*G;_(Math.cos(e)*.26,1.34,Math.sin(e)*.26),n(e+Math.PI/2),r.q.multiply(Vt.setFromAxisAngle(K.set(1,0,0),.6)),d(.24,.2,.05),r.g=.1;return}if(x<196){let s=x-116,e=s%16,a=Math.floor(s/16),c=m*.5,l=.45+e*.19,u=(a-2)*.045*l;_(Math.cos(c)*l-Math.sin(c)*u,1.08-e*.02,Math.sin(c)*l+Math.cos(c)*u),n(c),d(.15,.05+l*.03,.04),r.g=.55+.45*I(1-e/14)-Math.abs(a-2)*.12;return}if(x<232){let s=x-196,e=Math.floor(s/12),a=s%12/12*G+e*.26,c=.85+e*.38;_(Math.cos(a)*c,-1.6-e*.05,Math.sin(a)*c),n(a+Math.PI/2),d(.42+e*.1,.06,.3),r.g=.03;return}r.k=.001}],se=Object.fromEntries([[9,["squareup","dominoes"]],[10,["meetroom","sorter","sources","inboxtray","parcel","cardfan","tagrail","escalate","snapbill","docquartet","socket","dunning","putoff","tonedial","masked","handkey","roundtable","pushback","upline","twostep","selfload","patchnote","slotbox","focusring","pagegate","fixblock","lockedrows","oddletter","haltcoin","gridpin","gentleprobe","threestages","tubecapsule","fewfields","onepath","spokes4","expiry","rightsboard","crumbs","strikelist","sweepbar","cornerseal","spiritlevel","gavel","newleaf","buildtrio","runtrio","officeblock","askbook","urgentflag","ticketflow","orbitcare","clipboardfill","paperplane","uaemap","bahrainmap","longarc","meetup","copyrow","callgrid","treerings","neatstack","merge5","nocoin","finishbar"]],[11,["openday","switches","directions","filesdeck","rebuild","askagain","grouppanel","relearn","sequence","ageshelf"]],[12,["move","switchtrack","keyring","quarantine","planboard","replydeck","datelist","keypile","twolane","paysteps"]],[13,["teamboard","lockboard"]],[14,["buildstages"]]].flatMap(([x,m])=>m.map(r=>[r,x]))),_t={p:new at,q:new Ee,k:0,g:0,h:1,d:1},Dt=(x,m)=>(r,_,d,n)=>{let s=_/m%1,e=_-s*m,a=.915;if(s>a){x(r,e+a*m,d,n);return}x(r,_,d,n);let c=1-V(I(s/.4));d.k>=.01||c<.01||(_t.h=_t.d=1,x(r,e+a*m,_t,n),!(_t.k<.01)&&(d.p.copy(_t.p),d.q.copy(_t.q),d.h=_t.h,d.d=_t.d,d.k=_t.k*Math.sqrt(c),d.g=_t.g*c))},Ht=x=>(m,r,_,d)=>{x(m,r,_,d),_.k<.003&&(_.h=_.d=1)},Qt={spin:0,warm:0,core:0,full:0,up:0},kt=Object.fromEntries([["sevenrings",{pose:[.25,.3,0],bulk:.95}],["tower",{pose:[.42,.7,0],bulk:.92,spin:.09}],["report",{pose:[.3,.12,-.06],bulk:.95}],["lens",{pose:[-.12,.42,.04],bulk:.9}],["server",{pose:[.34,.2,-.16],bulk:.74}],["shield",{pose:[.12,.2,0],bulk:.95,spin:.1,warm:.8,core:1}],["loop",{pose:[.18,-.4,.1],bulk:.86}],["stair",{pose:[.36,.1,0],bulk:.88,spin:.12,warm:.5}],["rings",{pose:[.16,-.65,.1],bulk:.8}],["sea",{pose:[.05,0,0],bulk:1,full:1}],["tap",{pose:[.1,0,0],bulk:1.15}],["lookup",{pose:[.1,0,0],bulk:.96}],["reflow",{pose:[.12,-.3,0],bulk:.95}],["key",{pose:[.2,-.45,.5],bulk:.88}],["bridge",{pose:[.26,.6,0],bulk:.82,up:.055}],["bubble",{pose:[.08,-.42,.02],bulk:.8,up:.055}],["cells",{pose:[.12,-.42,.02],bulk:.92}],["piles",{pose:[.3,.4,0],bulk:.92}],["block",{pose:[.45,.6,0],bulk:.95,spin:.1}],["flow",{pose:[.18,-.35,0],bulk:.76}],["lock",{pose:[.12,.5,0],bulk:1}],["gulf",{pose:[-.74,-.1,0],bulk:1}],["icons",{pose:[.1,-.45,.04],bulk:.95}],["scale",{pose:[.14,.3,0],bulk:.86,spin:.08}],["waves",{pose:[.42,.2,0],bulk:.94}],["devices",{pose:[.5,.3,0],bulk:1,spin:.12}],["seal",{pose:[.18,-.38,.05],bulk:.86}],["double",{pose:[.3,.6,0],bulk:.95}],["fan",{pose:[.1,-.3,.02],bulk:.95}],["squareup",{pose:[.14,.42,0],bulk:1.25}],["mirror",{pose:[.06,-.22,0],bulk:.9}],["book",{pose:[.62,-.35,.05],bulk:1}],["watch",{pose:[.1,-.35,.03],bulk:.92}],["chart",{pose:[.25,.5,0],bulk:.95}],["ledger",{pose:[.16,.42,0],bulk:.95}],["spread",{pose:[.15,0,0],bulk:.92}],["meetroom",{pose:[.14,-.72,.02],bulk:.8}],["frame",{pose:[.12,-.4,.02],bulk:.95}],["sorter",{pose:[.1,.3,0],bulk:.95}],["proof",{pose:[.1,-.35,.02],bulk:.92}],["tree",{pose:[.1,-.3,0],bulk:.9}],["graph",{pose:[.1,-.35,0],bulk:.92}],["orb",{pose:[.2,.3,0],bulk:.95,spin:.06}],["sources",{pose:[.12,-.6,.02],bulk:.9}],["radar",{pose:[.55,.25,0],bulk:.95}],["helix",{pose:[.25,.5,0],bulk:.95}],["rack",{pose:[.12,-.5,0],bulk:.95}],["year",{pose:[.1,.35,.02],bulk:.92}],["globe",{pose:[.25,-.3,0],bulk:.92}],["box",{pose:[.5,-.6,0],bulk:.9}],["tunnel",{pose:[0,-.25,0],bulk:.95}],["envelope",{pose:[.12,-.35,.02],bulk:.95}],["sort",{pose:[.15,.45,0],bulk:.92}],["pigeon",{pose:[.12,-.4,0],bulk:.92}],["stream",{pose:[.25,.35,0],bulk:.92}],["drawer",{pose:[.3,-.55,0],bulk:.95}],["cloud",{pose:[.15,-.3,0],bulk:.95}],["apart",{pose:[.25,.4,0],bulk:.92}],["orbit",{pose:[.1,-.3,0],bulk:.9}],["grow",{pose:[.45,.6,0],bulk:.92}],["nest",{pose:[.1,-.3,0],bulk:.9}],["scan",{pose:[.1,-.35,.02],bulk:.95}],["gaps",{pose:[.15,.75,0],bulk:.9}],["layers",{pose:[.45,-.5,0],bulk:.92}],["findings",{pose:[.1,.35,0],bulk:.92}],["fence",{pose:[.5,-.3,0],bulk:.92}],["vault",{pose:[.12,-.4,.02],bulk:.92}],["twin",{pose:[.1,.3,0],bulk:.95}],["code",{pose:[.08,-.35,.03],bulk:.88}],["crowd",{pose:[.55,.3,0],bulk:.95}],["gate",{pose:[.12,-.55,0],bulk:.92}],["mend",{pose:[.1,-.3,0],bulk:.9}],["alarm",{pose:[.1,.35,.02],bulk:.95}],["dome",{pose:[.35,-.3,0],bulk:.92}],["purge",{pose:[.12,.45,0],bulk:.92}],["barrier",{pose:[.4,-.95,0],bulk:.9}],["compass",{pose:[.45,-.3,0],bulk:.92}],["tangle",{pose:[.15,.4,0],bulk:.92}],["process",{pose:[.1,-.3,0],bulk:.92}],["coins",{pose:[.25,.35,0],bulk:.92}],["sign",{pose:[.3,-.5,0],bulk:.92}],["kit",{pose:[.3,-.4,0],bulk:.92}],["funnel",{pose:[.1,.35,0],bulk:.92}],["quad",{pose:[.15,-.35,0],bulk:.92}],["expand",{pose:[.2,.4,0],bulk:.9}],["checklist",{pose:[.08,-.35,.02],bulk:.92}],["thread",{pose:[.08,-.35,.02],bulk:.88}],["flood",{pose:[.15,.3,0],bulk:.92}],["router",{pose:[.1,-.3,0],bulk:.98}],["hub",{pose:[.5,.3,0],bulk:.95}],["verified",{pose:[.05,-.3,0],bulk:.9}],["split",{pose:[.25,-.35,0],bulk:.92}],["hourglass",{pose:[.12,.3,0],bulk:.88}],["folder",{pose:[.3,-.45,0],bulk:1.15}],["payback",{pose:[.2,.25,0],bulk:1.12}],["scales",{pose:[.1,-.3,0],bulk:.9}],["gallery",{pose:[.12,-.2,0],bulk:.85}],["stamp",{pose:[.3,-.45,0],bulk:1.05}],["signal",{pose:[.2,-.3,0],bulk:.9}],["plane",{pose:[.15,.3,0],bulk:.9}],["pin",{pose:[.45,-.4,0],bulk:.95}],["monolith",{pose:[.1,0,0],bulk:.9}],["roots",{pose:[.12,0,0],bulk:.9}],["radiate",{pose:[.4,0,0],bulk:.95}],["constellation",{pose:[.1,0,0],bulk:1.15}],["pillars",{pose:[.15,0,0],bulk:.95}],["keyhole",{pose:[.05,0,0],bulk:.95}],["doorway",{pose:[.25,0,0],bulk:.95}],["lifebuoy",{pose:[0,0,0],bulk:.95}],["lure",{pose:[.2,0,0],bulk:1.18}],["crack",{pose:[.05,0,0],bulk:.95}],["safe",{pose:[.1,0,0],bulk:.95}],["jar",{pose:[.15,0,0],bulk:.95}],["scroll",{pose:[.1,0,0],bulk:.95}],["linktree",{pose:[.1,0,0],bulk:1.05}],["stack",{pose:[.1,0,0],bulk:.95}],["editor",{pose:[.1,0,0],bulk:.68}],["brandmark",{pose:[.1,0,0],bulk:.95}],["refund",{pose:[.32,-.35,0],bulk:.95,warm:.5}],["paystreams",{pose:[.1,0,0],bulk:.84}],["plugs",{pose:[.1,0,0],bulk:.88}],["dash",{pose:[.1,-.2,0],bulk:1.12}],["route",{pose:[.1,0,0],bulk:.86}],["carriages",{pose:[.1,0,0],bulk:.82}],["homephone",{pose:[.1,0,0],bulk:1.3}],["weeks",{pose:[.1,0,0],bulk:1.05}],["listing",{pose:[.1,0,0],bulk:.9}],["buildstages",{pose:[.1,0,0],bulk:1.3}],["openday",{pose:[.1,0,0],bulk:.8,up:.05}],["untangle",{pose:[.1,0,0],bulk:.9}],["switches",{pose:[.1,0,0],bulk:.9}],["inboxtray",{pose:[.1,0,0],bulk:.9}],["parcel",{pose:[.1,0,0],bulk:.9}],["sync",{pose:[.1,0,0],bulk:1.08}],["directions",{pose:[.1,0,0],bulk:.95}],["filesdeck",{pose:[.1,0,0],bulk:.9}],["rebuild",{pose:[.1,0,0],bulk:1}],["askagain",{pose:[.1,0,0],bulk:1.1}],["move",{pose:[.1,0,0],bulk:.8,up:.055}],["teamboard",{pose:[.1,0,0],bulk:1.1,up:.055}],["switchtrack",{pose:[.1,0,0],bulk:1.2,up:.055}],["lockboard",{pose:[.1,0,0],bulk:1.05,up:.055}],["keyring",{pose:[.1,0,0],bulk:1.4,up:.055}],["quarantine",{pose:[.1,0,0],bulk:1.2,up:.055}],["planboard",{pose:[.1,0,0],bulk:1.35,up:.055}],["replydeck",{pose:[.1,0,0],bulk:1.35,up:.055}],["cardfan",{pose:[.08,-.3,.02],bulk:1}],["dominoes",{pose:[.15,.3,0],bulk:1}],["tagrail",{pose:[.1,-.3,0],bulk:.95}],["escalate",{pose:[.12,.3,0],bulk:1.25}],["grouppanel",{pose:[.1,-.3,0],bulk:1}],["datelist",{pose:[.1,0,0],bulk:1.2,up:.055}],["snapbill",{pose:[.08,-.3,.02],bulk:1.15}],["keypile",{pose:[.15,.3,0],bulk:1}],["docquartet",{pose:[.1,-.3,0],bulk:.95}],["relearn",{pose:[.12,.3,0],bulk:1.25}],["socket",{pose:[.1,-.3,0],bulk:1}],["twolane",{pose:[.1,0,0],bulk:1.2,up:.055}],["dunning",{pose:[.08,-.3,.02],bulk:1.15}],["putoff",{pose:[.15,.3,0],bulk:1}],["sequence",{pose:[.1,-.3,0],bulk:.95}],["tonedial",{pose:[.12,.3,0],bulk:1}],["ageshelf",{pose:[.1,-.3,0],bulk:1}],["paysteps",{pose:[.1,0,0],bulk:1.2,up:.055}],["masked",{pose:[.08,-.3,.02],bulk:1.1}],["handkey",{pose:[.15,.3,0],bulk:1.35}],["roundtable",{pose:[.1,-.3,0],bulk:1.35}],["pushback",{pose:[.15,.3,0],bulk:1.35}],["upline",{pose:[.1,-.3,0],bulk:1.35}],["twostep",{pose:[.15,.3,0],bulk:1.35}],["selfload",{pose:[.1,-.3,0],bulk:1.35}],["patchnote",{pose:[.15,.3,0],bulk:1.35}],["slotbox",{pose:[.1,-.3,0],bulk:1.35}],["focusring",{pose:[.15,.3,0],bulk:1.35}],["pagegate",{pose:[.1,-.3,0],bulk:1.2}],["fixblock",{pose:[.15,.3,0],bulk:1.35}],["lockedrows",{pose:[.15,.3,0],bulk:1.35}],["oddletter",{pose:[.1,-.3,0],bulk:1.2}],["haltcoin",{pose:[.15,.3,0],bulk:1.35}],["gridpin",{pose:[.15,.3,0],bulk:1.35}],["gentleprobe",{pose:[.1,-.3,0],bulk:1.2}],["threestages",{pose:[.15,.3,0],bulk:1.2}],["tubecapsule",{pose:[.1,-.3,0],bulk:1.2}],["fewfields",{pose:[.15,.3,0],bulk:1.35}],["onepath",{pose:[.1,-.3,0],bulk:1.35}],["spokes4",{pose:[.15,.3,0],bulk:1.35}],["expiry",{pose:[.1,-.3,0],bulk:1.2}],["rightsboard",{pose:[.15,.3,0],bulk:1.35}],["crumbs",{pose:[.15,.3,0],bulk:1.35}],["strikelist",{pose:[.1,-.3,0],bulk:1.35}],["sweepbar",{pose:[.15,.3,0],bulk:1.2}],["cornerseal",{pose:[.15,.3,0],bulk:1.35}],["spiritlevel",{pose:[.1,-.3,0],bulk:1.2}],["gavel",{pose:[.15,.3,0],bulk:1.35}],["newleaf",{pose:[.1,-.3,0],bulk:1.35}],["buildtrio",{pose:[.15,.3,0],bulk:1.35}],["runtrio",{pose:[.1,-.3,0],bulk:1.35}],["officeblock",{pose:[.15,.3,0],bulk:1.35}],["askbook",{pose:[.1,-.3,0],bulk:1.35}],["urgentflag",{pose:[.15,.3,0],bulk:1.35}],["ticketflow",{pose:[.1,-.3,0],bulk:1.3,up:.055}],["orbitcare",{pose:[.1,-.3,0],bulk:1.35}],["clipboardfill",{pose:[.15,.3,0],bulk:1.35}],["paperplane",{pose:[.08,-.3,.02],bulk:1.15}],["uaemap",{pose:[.15,.3,0],bulk:1.25}],["bahrainmap",{pose:[.1,-.3,0],bulk:1.45}],["longarc",{pose:[.1,-.3,0],bulk:1.35}],["meetup",{pose:[.15,.3,0],bulk:1.35}],["copyrow",{pose:[.1,-.3,0],bulk:1.35}],["callgrid",{pose:[.15,.3,0],bulk:1.35}],["treerings",{pose:[.1,-.3,0],bulk:1.3}],["neatstack",{pose:[.1,-.3,0],bulk:1.35}],["merge5",{pose:[.15,.3,0],bulk:1.35}],["nocoin",{pose:[.15,.3,0],bulk:1.35}],["finishbar",{pose:[.15,.3,0],bulk:1.35}],["quiet",{pose:[0,0,0],bulk:1}],["beacon",{pose:[.12,-.3,0],bulk:.95}]].map(([x,m],r)=>[x,{...Qt,...m,place:Ht(se[x]?Dt(qt[r],se[x]):qt[r])}])),w=new Ee,Vt=new Ee,Kt=new Ee,ct=new vn,Ut={p:new at,q:new Ee,k:1,g:0,h:1,d:1,c:null,col:new zt},jt={p:new at,q:new Ee,k:1,g:0,h:1,d:1,c:null,col:new zt},De=new at,we=new zt,Re=new Di(new zn(ol*.86,ol*.86,.05),new Ui({color:"#ffffff",metalness:.9,roughness:.42}),kr.length);Re.frustumCulled=Re.visible=!1;let be=new zt("#143168"),_n=new zt("#ff9d2e").multiplyScalar(1.9);kr.forEach((x,m)=>Re.setColorAt(m,we.copy(be).multiplyScalar(.55+x.luck*.6).lerp(_n,x.light))),D.add(Re);let Fe=-1,cn=x=>{Re.visible=x>.01,!(Math.abs(x-Fe)<5e-4)&&(Fe=x,kr.forEach((m,r)=>{let _=V(I(x*2.6-m.far/5.6*1.3-m.luck*.3));Ut.q.setFromEuler(ct.set((m.luck-.5)*.3,(m.luck*7%1-.5)*.3,0)),Re.setMatrixAt(r,gt.compose(Ut.p.set(m.x,m.y,(_-1)*.8),Ut.q,De.setScalar(Math.max(1e-4,_))))}),Re.instanceMatrix.needsUpdate=!0)},hn=[...document.querySelectorAll(".places li")],sn=document.querySelector(".plinth"),rt=(x,m)=>{x&&!wt&&(x-=I(1-sn.getBoundingClientRect().top/pt-.3)*4),hn.forEach((r,_)=>{let d=I(I(x)*4-3)*(_?I((m*5-(_-1)*.22-.5)*2):1);(d||r.style.opacity!=="0")&&(r.style.opacity=d),d&&(Ut.p.set(Ti[_].x,Ti[_].y,_?.2:.75).applyMatrix4(D.matrixWorld).project(o),r.style.transform=`translate(${(Ut.p.x+1)/2*St}px,${(1-Ut.p.y)/2*pt}px)`)})},Ze=new Pe(new Sn(26,20),new Ie({transparent:!0,depthWrite:!1,blending:Bi,uniforms:{warm:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float warm;
        void main(){
          float l=pow(max(0.,1.-length(p)),2.);
          float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/255.;
          gl_FragColor=vec4(mix(vec3(.004,.022,.085),vec3(.03,.024,.05),warm)*l+grain,1.);
        }`}));Ze.position.z=-6,t.add(Ze);let ve=innerWidth<700?350:900,_e=new Float32Array(ve*3);for(let x=0;x<ve;x++){let m=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*9;_e[x*3]=Math.cos(m)*r,_e[x*3+1]=(Math.random()-.5)*16,_e[x*3+2]=Math.sin(m)*r}let Lt=new ir(new un().setAttribute("position",new gn(_e,3)),new Ms({color:"#8fb0ee",size:.018,transparent:!0,opacity:.55,depthWrite:!1}));t.add(Lt);let ke=new Ce(1,1,{type:Be,samples:4}),Yt=new Uo(h,ke);Yt.addPass(new Oo(t,o));let ie=new Fs(new $t(1,1),.14,.5,1.1);Yt.addPass(ie),Yt.addPass(new zo);let J=(()=>{let r=[-.6,.2],_=3.2/16,d=2/12,n=.82,s=1.776,e=[1.72,-.06],a=.22,c=new zt("#0b0d12"),l=new zt("#15181e"),u=new zt("#8c929c"),g=new zt("#a3a9b2"),p=new zt("#262b33"),v=new Ee().setFromAxisAngle(new at(1,0,0),-1.25),S=new at(r[0],r[1]-2/2-.11,0),T=Array.from({length:192},(Zt,Xt)=>Math.abs(Math.sin(Xt*91.7+3.1)*15731.743)%1),U=(Zt,Xt)=>V(I((Xt-.12-T[Zt]*.2)/.07)),W=(Zt,Xt,ne,Se)=>{Zt.k=Xt,Zt.h=ne/.3/Xt,Zt.d=Se/.16/Xt},q=[],it=r[1]+2/2,st=r[1]-2/2,ot=r[0]-3.2/2,ut=r[0]+3.2/2,vt=.11;for(let Zt=0;Zt<16;Zt++)q.push([ot+(Zt+.5)*_,it+vt/2,0,_,vt,.06,c,0]),q.push([ot+(Zt+.5)*_,st-vt/2,0,_,vt,.06,c,0]);for(let Zt=0;Zt<12;Zt++)q.push([ot-vt/2,it-(Zt+.5)*d,0,vt,d,.06,c,0]),q.push([ut+vt/2,it-(Zt+.5)*d,0,vt,d,.06,c,0]);for(let[Zt,Xt]of[[ot-vt/2,it+vt/2],[ut+vt/2,it+vt/2],[ot-vt/2,st-vt/2],[ut+vt/2,st-vt/2]])q.push([Zt,Xt,0,vt,vt,.06,c,0]);let Bt=3.2+.3,te=1.3;for(let Zt=0;Zt<6;Zt++)for(let Xt=0;Xt<16;Xt++)q.push([-1.5+(Xt+.5)*.1875,(Zt+.5)*.085+.1,.025,.165,.07,.03,l,1]);for(let Zt=0;Zt<4;Zt++)for(let Xt=0;Xt<9;Xt++){let ne=Zt>=2&&Xt>=3&&Xt<=5;q.push([-Bt/2+(Xt+.5)*(Bt/9),(Zt+.5)*(te/4),-.02,Bt/9+.002,te/4+.002,.05,ne?g:u,1])}let Jt=(Zt,Xt,ne,Se)=>Se.set(Zt,-Xt,ne).applyQuaternion(v).add(S),xe=Array.from({length:192},(Zt,Xt)=>Xt*67%192),Ge=new zt,Me=new zt,he=new at,rn=(Zt,Xt)=>(ne,Se,Ne,qe)=>{Pi(Zt,ne,Ne,qe),Ne.p.x*=Xt},Pi=(Zt,Xt,ne,Se)=>{if(ne.q.identity(),ne.g=0,Xt<192){let qe=Xt%16,fe=Math.floor(Xt/16),Ue=U(Xt,Se),[Ii,Ds,Ur,Us,Xi,Yo,fi,Or]=q[xe[Xt]];he.set(ot+(qe+.5)*_,it-(fe+.5)*d,.06),Or?Jt(Ii,Ds,Ur,ne.p):ne.p.set(Ii,Ds,Ur),ne.p.lerpVectors(he,ne.p,Ue),ne.p.z+=Math.sin(Ue*Math.PI)*(.5+T[Xt]*.6),Or&&Ue>0&&ne.q.slerpQuaternions(ne.q.identity(),v,Ue),W(ne,ye(_-.012,Us,Ue),ye(d-.012,Xi,Ue),ye(.05,Yo,Ue)),ne.c=Ge.copy(Zt[Xt]).lerp(Me.copy(fi),Ue);return}let Ne=V(I((Se-.4)/.16));if(Xt===192){ne.p.set(r[0],r[1],-.045),W(ne,3.2+.26,2+.26,.04),ne.c=p;return}if(Xt===193){ne.p.set(e[0]+(1-Ne)*1.2,e[1],a),W(ne,(n+.09)*Math.max(.001,Ne),(s+.12)*Math.max(.001,Ne),.09),ne.c=c;return}ne.p.set(r[0],r[1],-.2),ne.k=.001},Xn=new xi(new Uint8Array([0,0,0,255]),1,1);Xn.needsUpdate=!0;let cl=new xi(new Uint8Array(T.flatMap(Zt=>[Math.round(Zt*255),0,0,255])),16,12);cl.needsUpdate=!0;let hl=(Zt,Xt,ne,Se)=>new Ie({transparent:!0,depthWrite:!1,uniforms:{t0:{value:Xn},t1:{value:Xn},t2:{value:Xn},lags:{value:cl},h:{value:new at(1,0,0)},view:{value:Zt},scroll:{value:0},reveal:{value:1},alpha:{value:0},grid:{value:new $t(...Se)},size:{value:new $t(...Xt)},radius:{value:ne}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t0,t1,t2,lags;uniform vec3 h;uniform float view,scroll,reveal,alpha,radius;uniform vec2 grid,size;
        vec3 page(float y){
          if(y<h.x)return texture2D(t0,vec2(v.x,1.-y/h.x)).rgb;
          y-=h.x;if(y<h.y||h.z==0.)return texture2D(t1,vec2(v.x,1.-clamp(y/h.y,0.,1.))).rgb;
          y-=h.y;return texture2D(t2,vec2(v.x,1.-clamp(y/h.z,0.,1.))).rgb;
        }
        void main(){
          vec2 q=abs(v-.5)*size-(size*.5-radius);
          if(length(max(q,0.))>radius)discard;
          float total=h.x+h.y+h.z;
          vec3 c=page(scroll*max(0.,total-view)+(1.-v.y)*view);
          vec2 cell=floor(vec2(v.x,1.-v.y)*grid);
          float r=clamp((reveal-.12-texture2D(lags,(cell+.5)/grid).r*.2)/.07,0.,1.);
          r=r*r*(3.-2.*r);
          c+=vec3(1.,.78,.42)*(1.-abs(r*2.-1.))*.3;
          gl_FragColor=vec4(c,r*alpha);
        }`}),qo=[];for(let Zt of document.querySelectorAll('[data-scene^="case-"]')){let Xt=Zt.dataset.scene,ne=Array.from({length:192},(fe,Ue)=>new zt(`#${Zt.dataset.mosaic.slice(Ue*6,Ue*6+6)}`)),Se=Zt.classList.contains("right")?-1:1;kt[Xt]={...Qt,pose:[.14,-.42*Se,0],bulk:1.2,flip:!0,place:Ht(rn(ne,Se))};let Ne=new Pe(new Sn(3.2,2),hl(2/3.2,[3.2,2],.008,[16,12]));Ne.position.set(r[0]*Se,r[1],.03);let qe=new Pe(new Sn(n,s),hl(s/n,[n,s],.08,[1,1]));for(let fe of[Ne,qe])fe.layers.set(1),fe.visible=!1,D.add(fe);qo.push({el:Zt,shape:kt[Xt],laptop:Ne,phone:qe,side:Se,asked:!1})}let hh=new Ee,uh=new at(0,1,0);kt.clientele={...Qt,pose:[.32,0,0],bulk:1,full:1,flip:!0,place:Ht((Zt,Xt,ne)=>{let Se=Zt%80,Ne=Math.floor(Zt/80),qe=Se/80*Math.PI*2+Xt*.04*(Ne===1?-1:1),fe=3.3+Ne*.36;ne.p.set(Math.sin(qe)*fe,-2.05,Math.cos(qe)*fe-1.6),ne.q.copy(hh.setFromAxisAngle(uh,qe)),W(ne,.22,.035,.28),ne.g=Math.abs(Math.sin(Zt*12.9898)*43758.5453)%1>.88?1:0,ne.c=null})};let ul=(Zt,Xt)=>{let ne=new cr;Promise.all(Xt.split(" ").map(Se=>ne.loadAsync(Se))).then(Se=>{let Ne=Zt.uniforms,qe=[0,0,0];Se.slice(0,3).forEach((fe,Ue)=>{fe.colorSpace=Je,fe.anisotropy=h.capabilities.getMaxAnisotropy(),qe[Ue]=fe.image.height/fe.image.width,Ne[`t${Ue}`].value=fe}),Ne.h.value.set(...qe),Zt.userData.ready=!0},Se=>console.warn("A project picture did not load.",Se))},Ns=new Di(Z,new Fn({colorWrite:!1}),B);Ns.instanceMatrix=$.instanceMatrix,Ns.frustumCulled=!1,Ns.layers.set(1),Ns.renderOrder=-1,D.add(Ns);let Wo=!1,fh=(Zt,Xt,ne,Se,Ne)=>{Wo=!1;for(let fe of qo){let Ue=(Zt===fe.shape?1-ne:0)+(Xt===fe.shape?ne:0),Ii=Zt===fe.shape?Se:Ne,Ds=dt.indexOf(fe.el);!fe.asked&&Ds>=0&&Math.abs(Ds-Ct)<1.6&&(fe.asked=!0,ul(fe.laptop.material,fe.el.dataset.desk),ul(fe.phone.material,fe.el.dataset.phone));let Ur=V(I((Ii-.4)/.56)),Us=V(I((Ii-.4)/.16)),Xi=Zt===fe.shape&&Xt!==fe.shape?ne:0,Yo=Xi?Math.min(Ii,.39-.27*I(Xi*2.4)):Ii;for(let[fi,Or,ph]of[[fe.laptop,Yo,1],[fe.phone,1,Us*(1-I(Xi*4))]]){let Br=fi.material.uniforms,fl=fi.material.userData.ready?Math.min(1,(fi.material.userData.fade??0)+.04):0;fi.material.userData.fade=fl,Br.alpha.value=(Xi?1:Ue)*ph*fl,Br.reveal.value=Or,Br.scroll.value=Ur,fi.visible=Br.alpha.value>.002,Wo||=fi.visible}fe.phone.position.set((e[0]+(1-Us)*1.2)*fe.side,e[1],a+.05),fe.phone.scale.setScalar(Math.max(.001,Us))}let qe=qo.reduce((fe,Ue)=>fe+((Zt===Ue.shape?1-ne:0)+(Xt===Ue.shape?ne:0))*(1-I(((Zt===Ue.shape?Se:Ne)-.12)/.27)),0);tt.metalness=1-.72*I(qe),tt.roughness=.17+.33*I(qe),Xo.enabled=Wo};class dh extends ln{constructor(){super(),this.needsSwap=!0,this.target=new Ce(1,1,{samples:4}),this.quad=new qn(new Ie({uniforms:{base:{value:null},over:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D base,over;
            vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
            void main(){vec4 b=texture2D(base,v),o=texture2D(over,v);gl_FragColor=vec4(mix(b.rgb,srgb(o.rgb/max(o.a,1e-4)),o.a),1.);}`}))}setSize(Xt,ne){this.target.setSize(Xt,ne)}render(Xt,ne,Se){let Ne=t.background,qe=Xt.getClearColor(new zt),fe=Xt.getClearAlpha();t.background=null,o.layers.set(1),Xt.setRenderTarget(this.target),Xt.setClearColor(0,0),Xt.clear(),Xt.render(t,o),o.layers.set(0),t.background=Ne,Xt.setClearColor(qe,fe),this.quad.material.uniforms.base.value=Se.texture,this.quad.material.uniforms.over.value=this.target.texture,Xt.setRenderTarget(this.renderToScreen?null:ne),this.quad.render(Xt)}}let Xo=new dh;return Xo.enabled=!1,Yt.addPass(Xo),fh})(),z=[1,1.25,1.5,1.5,2],ht=[!1,!1,!1,!0,!0],St=1,pt=1,wt=!0,It=innerWidth*innerHeight>15e5?3:4,xt=()=>{St=ll.clientWidth,pt=ll.clientHeight,wt=St>900;let x=I(devicePixelRatio,wt?1.5:1,wt?2:1.75),m=Math.max(1,Math.min(x,z[It]));ie.enabled=ht[It],h.setPixelRatio(m),h.setSize(St,pt,!1),Yt.setPixelRatio(m),Yt.setSize(St,pt),o.aspect=St/pt,o.updateProjectionMatrix()};addEventListener("resize",xt),xt();let dt,Pt,et=[],yt=[],mt=()=>{dt=[...document.querySelectorAll("main:not([hidden]) [data-scene], .foot")],Pt=dt.map(()=>0),et=dt.map(()=>0),yt=dt.map(()=>!1)};mt();let Ft=()=>{let x=scrollY,m=0;return dt.forEach((r,_)=>{let d=r.offsetTop,n=d+r.offsetHeight-innerHeight;x>=d&&(m=_),Pt[_]=I((x-d)/Math.max(1,n-d));let s=dt[_+1]?.offsetTop;s&&x>n&&x<s&&(m=_+V(I((x-n)/(s-n))))}),m},Et={x:0,y:0,tx:0,ty:0};matchMedia("(pointer: fine)").matches&&addEventListener("pointermove",x=>{Et.tx=x.clientX/innerWidth-.5,Et.ty=x.clientY/innerHeight-.5});let Ct=Ft(),Gt=[...Pt],ae=0,Tt=0,Wt=0,le=performance.now(),Nt=le;addEventListener("pagechange",()=>{mt(),Ct=Ft(),Gt=[...Pt],Tn=!0});let pe=()=>({p:new at,q:new Ee,k:0,g:0,h:1,d:1,col:new zt}),Le=(x,m)=>{x.p.copy(m.p),x.q.copy(m.q),x.k=m.k,x.g=m.g,x.h=m.h,x.d=m.d,x.col.copy(m.col)},En=Array.from({length:B},pe),ks=Array.from({length:B},pe),Qe={x:0,y:0,z:0,size:1,slide:0,rise:0,core:0,land:0},Vo=document.querySelector(".view"),Ri={...Qe},Ve="",Tn=!1,wn=1,Ci=0,Nn=new je(32,1,.1,80),Wn=new at,ci=new Map,hi=new Map,ui=x=>{if(ci.has(x))return ci.get(x);let m=kt[x],r=pe(),_=m.spin?4:1,d=new vn,n=new ge;Nn.aspect=St/pt,Nn.position.set(0,.25,11.4),Nn.lookAt(0,0,0),Nn.updateProjectionMatrix(),Nn.updateMatrixWorld(),n.multiplyMatrices(Nn.projectionMatrix,Nn.matrixWorldInverse);let s=[.45,.9],e=s.map(()=>[]),a=Array.from({length:_},(p,v)=>new ge().makeRotationFromEuler(d.set(m.pose[0],m.pose[1]+v/_*G,m.pose[2]))),c=pt/2/Math.tan(32/2*(Math.PI/180));for(let p of[.6,1])for(let v=0;v<12;v+=.5){let S=s.map(()=>({x0:1e9,x1:-1e9,y0:1e9,y1:-1e9}));for(let T=0;T<B;T++){if(r.h=r.d=1,m.place(T,v,r,p),r.k<.01)continue;let U=r.k*Math.sqrt(.25+.0225*r.h*r.h+.0064*r.d*r.d);for(let W of a){let{x:q,y:it,z:st}=Wn.copy(r.p).applyMatrix4(W);s.forEach((ot,ut)=>{Wn.set(q*ot,it*ot+D.position.y,st*ot).applyMatrix4(n);let vt=S[ut],Bt=(Wn.x+1)/2*St,te=(1-Wn.y)/2*pt,Jt=U*ot*c/(11.4-st*ot);vt.x0=Math.min(vt.x0,Bt-Jt),vt.x1=Math.max(vt.x1,Bt+Jt),vt.y0=Math.min(vt.y0,te-Jt),vt.y1=Math.max(vt.y1,te+Jt)})}}S.forEach((T,U)=>T.x1>T.x0&&e[U].push(T))}let l=(p,v,S)=>{let T=p.map(U=>U[v]).sort((U,W)=>U-W);return T[Math.round((S?.2:.8)*(T.length-1))]},u=e.map(p=>({x0:l(p,"x0",!0),x1:l(p,"x1"),y0:l(p,"y0",!0),y1:l(p,"y1")})),g={sizes:s,boxes:u};return ci.set(x,g),g},Lr=(x,m)=>{let r=(m-x.sizes[0])/(x.sizes[1]-x.sizes[0]),[_,d]=x.boxes;return{x0:ye(_.x0,d.x0,r),x1:ye(_.x1,d.x1,r),y0:ye(_.y0,d.y0,r),y1:ye(_.y1,d.y1,r)}},Ls=x=>{if(hi.has(x))return hi.get(x);let m=x.dataset.scene,r=kt[m],_=x.querySelector(":scope > .hold"),d=null;if(r&&_&&!r.flip&&r!==kt.gulf){let n=x.getBoundingClientRect().top,s=document.querySelector(".top").offsetHeight,e=pt;for(let U of _.children){let W=U.getBoundingClientRect();W.height&&(e=Math.min(e,W.top-n))}let a=s+22,c=e-20,l=c-a,u=ui(m),[g,p]=u.boxes;if(!(g.x1>g.x0&&p.x1>p.x0&&l>0))return hi.set(x,null),null;let v=r.full?St*3:St-20,S=.6;for(let U=0;U<3;U++){let W=Lr(u,S);S*=Math.min(l*.92/(W.y1-W.y0),v/(W.x1-W.x0))}S=Math.min(S,r.bulk*1.1);let T=Lr(u,S);d={size:S,rise:((T.y0+T.y1)/2-(a+c)/2)/pt,slide:r.full?0:(St/2-(T.x0+T.x1)/2)/St},Object.values(d).every(Number.isFinite)||(d=null)}return hi.set(x,d),d},Nr=()=>{if(wt)return;let x=[...new Set(dt.map(r=>r.dataset.scene).filter(r=>kt[r]&&!ci.has(r)))],m=()=>{let r=x.shift();r&&(ui(r),(window.requestIdleCallback??setTimeout)(m))};(window.requestIdleCallback??setTimeout)(m)},Wi=()=>{hi.clear(),Nr()};addEventListener("resize",()=>{ci.clear(),Wi()}),addEventListener("pagechange",Wi),addEventListener("load",Wi),document.fonts?.ready.then(Wi);let Go=(x,m,r)=>{let _=document.documentElement.dataset.menu??"";(_!==Ve||Tn)&&(_!==Ve&&(Ci=wi?.9:0),Ve=_,Tn=!1,En.forEach((ot,ut)=>Le(ks[ut],ot)),Ri={...Qe},wn=wi?1:0),wn=Math.min(1,wn+r/1.1),Ci=Math.min(.9,Ci+r/2.2);let d=dt.length-1,n=Math.min(d,Math.floor(Ct)),s=Math.min(d,n+1),e=Ve?0:Ct-n,a=V(e),c=kt[Ve||dt[n].dataset.scene],l=kt[Ve||dt[s].dataset.scene],u=Ve?Ci:Gt[n],g=Ve?0:Gt[s],p=(ot,ut)=>ut.full?0:ot.classList.contains("right")?-.22:.238,v=Ve||wt?0:ye(+(dt[n].dataset.tight??0),+(dt[s].dataset.tight??0),a),S=ot=>ye(c[ot],l[ot],a),T=ot=>V(I(Math.max(c[ot]&&1-e*1.6,l[ot]&&1-(1-e)*1.6)));for(let ot=0;ot<B;ot++){Ut.h=Ut.d=jt.h=jt.d=1,Ut.c=jt.c=null,c.place(ot,Wt,Ut,u),Ut.col.copy(Ut.c??we.copy(nt).lerp(lt,Ut.g));let ut=V(I(e*1.5-j[ot]*.5));if(ut>0){l.place(ot,Wt,jt,g),Ut.p.lerp(jt.p,ut),Ut.q.slerp(jt.q,ut),Ut.k=ye(Ut.k,jt.k,ut),Ut.g=ye(Ut.g,jt.g,ut),Ut.h=ye(Ut.h,jt.h,ut),Ut.d=ye(Ut.d,jt.d,ut),jt.col.copy(jt.c??we.copy(nt).lerp(lt,jt.g));let vt=Math.sin(ut*Math.PI);c.flip&&l.flip&&!Ve&&ot<192?(ut>=.5&&Ut.col.copy(jt.col),Ut.p.z+=vt*.35,Ut.q.multiply(w.setFromAxisAngle(Q.set(0,1,0),ut*Math.PI))):(Ut.col.lerp(jt.col,ut),Ut.p.multiplyScalar(1+vt*(.12+j[ot*7%B]*.4)),Ut.q.multiply(w.setFromAxisAngle(O.set(.6,.8,0),vt*(j[ot]-.5)*3)))}if(wn<1){let vt=V(I(wn*1.5-j[ot]*.5)),Bt=ks[ot],te=Math.sin(vt*Math.PI);Ut.p.lerpVectors(Bt.p,Ut.p,vt).multiplyScalar(1+te*(.1+j[ot*7%B]*.35)),Ut.q.copy(Vt.copy(Bt.q).slerp(Ut.q,vt)).multiply(w.setFromAxisAngle(O.set(.6,.8,0),te*(j[ot]-.5)*2.5));for(let Jt of["k","g","h","d"])Ut[Jt]=ye(Bt[Jt],Ut[Jt],vt);Ut.col.lerpColors(Bt.col,Ut.col,vt)}if(Le(En[ot],Ut),m<1){let vt=1-V(I(m*1.5-j[ot]*.5));Ut.p.multiplyScalar(1+vt*(1.5+j[ot]*4)),Ut.k*=1-vt}$.setMatrixAt(ot,gt.compose(Ut.p,Ut.q,De.set(Ut.k,Ut.k*Ut.h,Ut.k*Ut.d))),$.setColorAt(ot,Ut.col)}$.instanceMatrix.needsUpdate=$.instanceColor.needsUpdate=!0,J(c,l,a,u,g);let U=ot=>ye(c.pose[ot],l.pose[ot],a),W=S("spin")*Wt,q=Ve&&!wt?Vo.getBoundingClientRect():null,it={x:U(0),y:U(1)+W,z:U(2),size:q?c.bulk*Math.min(q.height*1.1,q.width*1.05)/pt:Ve?c.bulk*Math.min(.74,.4*St/pt):ye(x,1,S("full"))*S("bulk")*(1-v*.3),slide:q?(q.left+q.width/2)/St-.5:Ve?.325:wt?ye(p(dt[n],c),p(dt[s],l),a):0,rise:q?.5-(q.top+q.height/2)/pt:wt?0:ye(.22,.12,S("full"))+S("up")+v*.065,core:T("core"),land:Ve?0:ye(+(c===kt.gulf),+(l===kt.gulf),a)};if(!Ve&&!wt){let ot=Ls(dt[n]),ut=Ls(dt[s]);if(ot||ut)for(let vt of["size","rise","slide"])it[vt]=ye(ot?ot[vt]:it[vt],ut?ut[vt]:it[vt],a)}if(it.land>0){let ot=I(1-sn.getBoundingClientRect().top/pt),ut=pt/6.54,vt=wt?Math.min(1.06,St/1340/(pt/810))*Math.min(1,(1-ot)*1.4):.7*St/390/(pt/844),Bt={size:vt,slide:.45-2.5*ut*vt/St,rise:wt?ot/2-.02:ot*.3-.12};for(let te in Bt)it[te]=ye(it[te],Bt[te],it.land)}Ri.y+=Math.round((it.y-Ri.y)/G)*G;let st=V(wn);Ze.material.uniforms.warm.value=ye(Ze.material.uniforms.warm.value,S("warm"),wi?1:.12);for(let ot in it)Qe[ot]=ye(Ri[ot],it[ot],st);Y.visible=Qe.core>.01,Y.scale.setScalar(Math.max(.001,Qe.core)*(1+Math.sin(Wt*1.6)*.03)),D.rotation.set(Qe.x+Et.y*.22,Qe.y+Et.x*.45+Math.sin(Wt*.25)*.06,Qe.z),D.scale.setScalar(Qe.size),o.setViewOffset(St,pt,-St*Qe.slide,pt*Qe.rise,St,pt),cn(Qe.land)},Dr=x=>{requestAnimationFrame(Dr);let m=x-le,r=Math.min(.05,m/1e3);wn<1?Tt=ae=0:x-Nt>900&&m<400&&(Tt++,ae+=m,Tt===20&&(It>0&&ae/Tt>21&&(It=Math.max(0,It-(ae/Tt>34?2:1)),xt()),Tt=ae=0)),le=x,wi||(Wt+=r);let _=Ft();dt.forEach((e,a)=>{if(!e.dataset.scene)return;let c=Math.abs(e.getBoundingClientRect().top);if(!e.dataset.scene.startsWith("case-")){if(!document.documentElement.classList.contains("snap")||e.classList.contains("tall"))return;c<innerHeight*.35?et[a]=wi?1:Math.min(1,et[a]+r/2.2):c>innerHeight*.98&&(et[a]=0),Pt[a]=et[a];return}c<innerHeight*.35?et[a]=wi?1:Math.min(1,Math.max(et[a],.1)+r*(et[a]<.4?.22:.11)):c>innerHeight*.98&&et[a]>.4&&(et[a]=.4),Pt[a]=et[a],yt[a]||=et[a]>.9,e.classList.toggle("read",yt[a]),c<innerHeight*.6?e.classList.add("seen"):c>innerHeight*.98&&e.classList.remove("seen")});let d=wi?1:1-Math.exp(-r*7);Ct=ye(Ct,_,d),Pt.forEach((e,a)=>{Gt[a]=ye(Gt[a],e,d)}),Et.x=ye(Et.x,Et.tx,d*.5),Et.y=ye(Et.y,Et.ty,d*.5);let n=wi?1:1-Math.pow(1-I((x-Nt)/2600),3),s=wt?1:I(St/430,.72,1.15)*.6;Go(s,n,r),Lt.rotation.y=Wt*.012+Ct*.2,Lt.position.y=Ct*.25,o.position.set(Et.x*.6,.25-Et.y*.5,ye(12.5,11.4,n)),o.lookAt(0,0,0),Re.visible&&(D.updateMatrixWorld(),o.updateMatrixWorld()),rt(Qe.land,Gt[dt.length-1]),Yt.render(r)};requestAnimationFrame(Dr)}try{rm()}catch(h){console.warn("3D is not available here; showing the plain page.",h),document.documentElement.classList.add("flat")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
