(()=>{var ql=0,A0=1,Wl=2;var dr=1,Xl=2,Ss=3,Si=0,on=1,fn=2,ri=0,bs=1,Di=2,E0=3,T0=4,Yl=5;var Ui=100,Zl=101,Ql=102,Jl=103,$l=104,Kl=200,jl=201,tc=202,ec=203,w0=204,R0=205,nc=206,ic=207,sc=208,rc=209,ac=210,oc=211,lc=212,cc=213,hc=214,ma=0,ga=1,Ma=2,ls=3,_a=4,xa=5,ya=6,va=7,C0=0,uc=1,fc=2,Vn=0,pr=1,mr=2,gr=3,Oi=4,Mr=5,_r=6,xr=7;var P0=300,Bi=301,As=302,Wa=303,Xa=304,Sa=1e3,On=1001,ba=1002,Ye=1003,dc=1004;var yr=1005;var an=1006,Ya=1007;var ai=1008;var dn=1009,I0=1010,F0=1011,Es=1012,Za=1013,kn=1014,En=1015,He=1016,Qa=1017,Ja=1018,zi=1020,k0=35902,L0=35899,N0=1021,D0=1022,Ln=1023,ei=1026,oi=1027,$a=1028,Ka=1029,bi=1030,ja=1031;var to=1033,vr=33776,Sr=33777,br=33778,Ar=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Er=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,Mo=37813,_o=37814,xo=37815,yo=37816,vo=37817,So=37818,bo=37819,Ao=37820,Eo=37821,To=36492,wo=36494,Ro=36495,Co=36283,Po=36284,Tr=36285,Io=36286;var Zs=2300,Aa=2301,fa=2302,g0=2303,M0=2400,_0=2401,x0=2402;var pc=3200;var Fo=0,mc=1,li="",Je="srgb",Qs="srgb-linear",Js="linear",ge="srgb";var da=7680;var gc=519,Mc=512,_c=513,xc=514,U0=515,yc=516,vc=517,O0=518,B0=519,Sc=35044;var z0="300 es",Sn=2e3,cs=2001;function Mh(h){for(let t=h.length-1;t>=0;--t)if(h[t]>=65535)return!0;return!1}function _h(h){return ArrayBuffer.isView(h)&&!(h instanceof DataView)}function hs(h){return document.createElementNS("http://www.w3.org/1999/xhtml",h)}function bc(){let h=hs("canvas");return h.style.display="block",h}var ml={},us=null;function H0(...h){let t="THREE."+h.shift();us?us("log",t,...h):console.log(t,...h)}function Ac(h){let t=h[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=h[1];n&&n.isStackTrace?h[0]+=" "+n.getLocation():h[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return h}function ee(...h){h=Ac(h);let t="THREE."+h.shift();if(us)us("warn",t,...h);else{let n=h[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...h)}}function oe(...h){h=Ac(h);let t="THREE."+h.shift();if(us)us("error",t,...h);else{let n=h[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...h)}}function Ws(...h){let t=h.join(" ");t in ml||(ml[t]=!0,ee(...h))}function Ec(h,t,n){return new Promise(function(o,f){function M(){switch(h.clientWaitSync(t,h.SYNC_FLUSH_COMMANDS_BIT,0)){case h.WAIT_FAILED:f();break;case h.TIMEOUT_EXPIRED:setTimeout(M,n);break;default:o()}}setTimeout(M,n)})}var Tc={[ma]:ma,[Ma]:ya,[_a]:_a,[ls]:xa,[ga]:ga,[ya]:Ma,[va]:va,[xa]:ls},Bn=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[t]===void 0&&(o[t]=[]),o[t].indexOf(n)===-1&&o[t].push(n)}hasEventListener(t,n){let o=this._listeners;return o===void 0?!1:o[t]!==void 0&&o[t].indexOf(n)!==-1}removeEventListener(t,n){let o=this._listeners;if(o===void 0)return;let f=o[t];if(f!==void 0){let M=f.indexOf(n);M!==-1&&f.splice(M,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let o=n[t.type];if(o!==void 0){t.target=this;let f=o.slice(0);for(let M=0,y=f.length;M<y;M++)f[M].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gl=1234567,Xs=Math.PI/180,fs=180/Math.PI;function Ts(){let h=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Ke[h&255]+Ke[h>>8&255]+Ke[h>>16&255]+Ke[h>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[n&63|128]+Ke[n>>8&255]+"-"+Ke[n>>16&255]+Ke[n>>24&255]+Ke[o&255]+Ke[o>>8&255]+Ke[o>>16&255]+Ke[o>>24&255]).toLowerCase()}function fe(h,t,n){return Math.max(t,Math.min(n,h))}function V0(h,t){return(h%t+t)%t}function xh(h,t,n,o,f){return o+(h-t)*(f-o)/(n-t)}function yh(h,t,n){return h!==t?(n-h)/(t-h):0}function Ys(h,t,n){return(1-n)*h+n*t}function vh(h,t,n,o){return Ys(h,t,1-Math.exp(-n*o))}function Sh(h,t=1){return t-Math.abs(V0(h,t*2)-t)}function bh(h,t,n){return h<=t?0:h>=n?1:(h=(h-t)/(n-t),h*h*(3-2*h))}function Ah(h,t,n){return h<=t?0:h>=n?1:(h=(h-t)/(n-t),h*h*h*(h*(h*6-15)+10))}function Eh(h,t){return h+Math.floor(Math.random()*(t-h+1))}function Th(h,t){return h+Math.random()*(t-h)}function wh(h){return h*(.5-Math.random())}function Rh(h){h!==void 0&&(gl=h);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ch(h){return h*Xs}function Ph(h){return h*fs}function Ih(h){return h>0&&Number.isInteger(h)&&2**Math.round(Math.log2(h))===h}function Fh(h){return Math.pow(2,Math.ceil(Math.log(h)/Math.LN2))}function G0(h){return Math.pow(2,Math.floor(Math.log(h)/Math.LN2))}function kh(h,t,n,o,f){let M=Math.cos,y=Math.sin,b=M(n/2),E=y(n/2),A=M((t+o)/2),C=y((t+o)/2),N=M((t-o)/2),P=y((t-o)/2),k=M((o-t)/2),H=y((o-t)/2);switch(f){case"XYX":h.set(b*C,E*N,E*P,b*A);break;case"YZY":h.set(E*P,b*C,E*N,b*A);break;case"ZXZ":h.set(E*N,E*P,b*C,b*A);break;case"XZX":h.set(b*C,E*H,E*k,b*A);break;case"YXY":h.set(E*k,b*C,E*H,b*A);break;case"ZYZ":h.set(E*H,E*k,b*C,b*A);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+f)}}function q0(h){switch(h.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wc(h,t){if(t.constructor===Float32Array)return h;let n=q0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(h/n,-1)}function Rc(h,t){if(t.constructor===Float32Array)return h;let n=q0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(h*n)}var W0={DEG2RAD:Xs,RAD2DEG:fs,generateUUID:Ts,clamp:fe,euclideanModulo:V0,mapLinear:xh,inverseLerp:yh,lerp:Ys,damp:vh,pingpong:Sh,smoothstep:bh,smootherstep:Ah,randInt:Eh,randFloat:Th,randFloatSpread:wh,seededRandom:Rh,degToRad:Ch,radToDeg:Ph,isPowerOfTwo:Ih,ceilPowerOfTwo:Fh,floorPowerOfTwo:G0,setQuaternionFromProperEuler:kh,normalize:Rc,denormalize:wc},Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,o=this.y,f=t.elements;return this.x=f[0]*n+f[3]*o+f[6],this.y=f[1]*n+f[4]*o+f[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=fe(this.x,t.x,n.x),this.y=fe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=fe(this.x,t,n),this.y=fe(this.y,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(fe(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(fe(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y;return n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let o=Math.cos(n),f=Math.sin(n),M=this.x-t.x,y=this.y-t.y;return this.x=M*o-y*f+t.x,this.y=M*f+y*o+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class{constructor(t=0,n=0,o=0,f=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=o,this._w=f}static slerpFlat(t,n,o,f,M,y,b){let E=o[f+0],A=o[f+1],C=o[f+2],N=o[f+3],P=M[y+0],k=M[y+1],H=M[y+2],X=M[y+3];if(N!==X||E!==P||A!==k||C!==H){let D=E*P+A*k+C*H+N*X;D<0&&(P=-P,k=-k,H=-H,X=-X,D=-D);let L=1-b;if(D<.9995){let B=Math.acos(D),q=Math.sin(B);L=Math.sin(L*B)/q,b=Math.sin(b*B)/q,E=E*L+P*b,A=A*L+k*b,C=C*L+H*b,N=N*L+X*b}else{E=E*L+P*b,A=A*L+k*b,C=C*L+H*b,N=N*L+X*b;let B=1/Math.sqrt(E*E+A*A+C*C+N*N);E*=B,A*=B,C*=B,N*=B}}t[n]=E,t[n+1]=A,t[n+2]=C,t[n+3]=N}static multiplyQuaternionsFlat(t,n,o,f,M,y){let b=o[f],E=o[f+1],A=o[f+2],C=o[f+3],N=M[y],P=M[y+1],k=M[y+2],H=M[y+3];return t[n]=b*H+C*N+E*k-A*P,t[n+1]=E*H+C*P+A*N-b*k,t[n+2]=A*H+C*k+b*P-E*N,t[n+3]=C*H-b*N-E*P-A*k,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,o,f){return this._x=t,this._y=n,this._z=o,this._w=f,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let o=t._x,f=t._y,M=t._z,y=t._order,b=Math.cos,E=Math.sin,A=b(o/2),C=b(f/2),N=b(M/2),P=E(o/2),k=E(f/2),H=E(M/2);switch(y){case"XYZ":this._x=P*C*N+A*k*H,this._y=A*k*N-P*C*H,this._z=A*C*H+P*k*N,this._w=A*C*N-P*k*H;break;case"YXZ":this._x=P*C*N+A*k*H,this._y=A*k*N-P*C*H,this._z=A*C*H-P*k*N,this._w=A*C*N+P*k*H;break;case"ZXY":this._x=P*C*N-A*k*H,this._y=A*k*N+P*C*H,this._z=A*C*H+P*k*N,this._w=A*C*N-P*k*H;break;case"ZYX":this._x=P*C*N-A*k*H,this._y=A*k*N+P*C*H,this._z=A*C*H-P*k*N,this._w=A*C*N+P*k*H;break;case"YZX":this._x=P*C*N+A*k*H,this._y=A*k*N+P*C*H,this._z=A*C*H-P*k*N,this._w=A*C*N-P*k*H;break;case"XZY":this._x=P*C*N-A*k*H,this._y=A*k*N-P*C*H,this._z=A*C*H+P*k*N,this._w=A*C*N+P*k*H;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+y)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let o=n/2,f=Math.sin(o);return this._x=t.x*f,this._y=t.y*f,this._z=t.z*f,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,o=n[0],f=n[4],M=n[8],y=n[1],b=n[5],E=n[9],A=n[2],C=n[6],N=n[10],P=o+b+N;if(P>0){let k=.5/Math.sqrt(P+1);this._w=.25/k,this._x=(C-E)*k,this._y=(M-A)*k,this._z=(y-f)*k}else if(o>b&&o>N){let k=2*Math.sqrt(1+o-b-N);this._w=(C-E)/k,this._x=.25*k,this._y=(f+y)/k,this._z=(M+A)/k}else if(b>N){let k=2*Math.sqrt(1+b-o-N);this._w=(M-A)/k,this._x=(f+y)/k,this._y=.25*k,this._z=(E+C)/k}else{let k=2*Math.sqrt(1+N-o-b);this._w=(y-f)/k,this._x=(M+A)/k,this._y=(E+C)/k,this._z=.25*k}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let o=t.dot(n)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,n){let o=this.angleTo(t);if(o===0)return this;let f=Math.min(1,n/o);return this.slerp(t,f),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let o=t._x,f=t._y,M=t._z,y=t._w,b=n._x,E=n._y,A=n._z,C=n._w;return this._x=o*C+y*b+f*A-M*E,this._y=f*C+y*E+M*b-o*A,this._z=M*C+y*A+o*E-f*b,this._w=y*C-o*b-f*E-M*A,this._onChangeCallback(),this}slerp(t,n){let o=t._x,f=t._y,M=t._z,y=t._w,b=this.dot(t);b<0&&(o=-o,f=-f,M=-M,y=-y,b=-b);let E=1-n;if(b<.9995){let A=Math.acos(b),C=Math.sin(A);E=Math.sin(E*A)/C,n=Math.sin(n*A)/C,this._x=this._x*E+o*n,this._y=this._y*E+f*n,this._z=this._z*E+M*n,this._w=this._w*E+y*n,this._onChangeCallback()}else this._x=this._x*E+o*n,this._y=this._y*E+f*n,this._z=this._z*E+M*n,this._w=this._w*E+y*n,this.normalize();return this}slerpQuaternions(t,n,o){return this.copy(t).slerp(n,o)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),o=Math.random(),f=Math.sqrt(1-o),M=Math.sqrt(o);return this.set(f*Math.sin(t),f*Math.cos(t),M*Math.sin(n),M*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,o=0){this.x=t,this.y=n,this.z=o}set(t,n,o){return o===void 0&&(o=this.z),this.x=t,this.y=n,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ml.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,o=this.y,f=this.z,M=t.elements;return this.x=M[0]*n+M[3]*o+M[6]*f,this.y=M[1]*n+M[4]*o+M[7]*f,this.z=M[2]*n+M[5]*o+M[8]*f,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,o=this.y,f=this.z,M=t.elements,y=1/(M[3]*n+M[7]*o+M[11]*f+M[15]);return this.x=(M[0]*n+M[4]*o+M[8]*f+M[12])*y,this.y=(M[1]*n+M[5]*o+M[9]*f+M[13])*y,this.z=(M[2]*n+M[6]*o+M[10]*f+M[14])*y,this}applyQuaternion(t){let n=this.x,o=this.y,f=this.z,M=t.x,y=t.y,b=t.z,E=t.w,A=2*(y*f-b*o),C=2*(b*n-M*f),N=2*(M*o-y*n);return this.x=n+E*A+y*N-b*C,this.y=o+E*C+b*A-M*N,this.z=f+E*N+M*C-y*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,o=this.y,f=this.z,M=t.elements;return this.x=M[0]*n+M[4]*o+M[8]*f,this.y=M[1]*n+M[5]*o+M[9]*f,this.z=M[2]*n+M[6]*o+M[10]*f,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=fe(this.x,t.x,n.x),this.y=fe(this.y,t.y,n.y),this.z=fe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=fe(this.x,t,n),this.y=fe(this.y,t,n),this.z=fe(this.z,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(fe(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let o=t.x,f=t.y,M=t.z,y=n.x,b=n.y,E=n.z;return this.x=f*E-M*b,this.y=M*y-o*E,this.z=o*b-f*y,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let o=t.dot(this)/n;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(fe(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y,f=this.z-t.z;return n*n+o*o+f*f}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,o){let f=Math.sin(n)*t;return this.x=f*Math.sin(o),this.y=Math.cos(n)*t,this.z=f*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,o){return this.x=t*Math.sin(n),this.y=o,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),f=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=o,this.z=f,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,o=Math.sqrt(1-n*n);return this.x=o*Math.cos(t),this.y=n,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new ot,Ml=new Ee,le=class{static{this.prototype.isMatrix3=!0}constructor(t,n,o,f,M,y,b,E,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,o,f,M,y,b,E,A)}set(t,n,o,f,M,y,b,E,A){let C=this.elements;return C[0]=t,C[1]=f,C[2]=b,C[3]=n,C[4]=M,C[5]=E,C[6]=o,C[7]=y,C[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],this}extractBasis(t,n,o){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,f=n.elements,M=this.elements,y=o[0],b=o[3],E=o[6],A=o[1],C=o[4],N=o[7],P=o[2],k=o[5],H=o[8],X=f[0],D=f[3],L=f[6],B=f[1],q=f[4],Z=f[7],et=f[2],K=f[5],U=f[8];return M[0]=y*X+b*B+E*et,M[3]=y*D+b*q+E*K,M[6]=y*L+b*Z+E*U,M[1]=A*X+C*B+N*et,M[4]=A*D+C*q+N*K,M[7]=A*L+C*Z+N*U,M[2]=P*X+k*B+H*et,M[5]=P*D+k*q+H*K,M[8]=P*L+k*Z+H*U,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[1],f=t[2],M=t[3],y=t[4],b=t[5],E=t[6],A=t[7],C=t[8];return n*y*C-n*b*A-o*M*C+o*b*E+f*M*A-f*y*E}invert(){let t=this.elements,n=t[0],o=t[1],f=t[2],M=t[3],y=t[4],b=t[5],E=t[6],A=t[7],C=t[8],N=C*y-b*A,P=b*E-C*M,k=A*M-y*E,H=n*N+o*P+f*k;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let X=1/H;return t[0]=N*X,t[1]=(f*A-C*o)*X,t[2]=(b*o-f*y)*X,t[3]=P*X,t[4]=(C*n-f*E)*X,t[5]=(f*M-b*n)*X,t[6]=k*X,t[7]=(o*E-A*n)*X,t[8]=(y*n-o*M)*X,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,o,f,M,y,b){let E=Math.cos(M),A=Math.sin(M);return this.set(o*E,o*A,-o*(E*y+A*b)+y+t,-f*A,f*E,-f*(-A*y+E*b)+b+n,0,0,1),this}scale(t,n){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(t,n)),this}rotate(t){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-t)),this}translate(t,n){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,o,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,o=t.elements;for(let f=0;f<9;f++)if(n[f]!==o[f])return!1;return!0}fromArray(t,n=0){for(let o=0;o<9;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new le,_l=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){let h={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(f,M,y){return this.enabled===!1||M===y||!M||!y||(this.spaces[M].transfer===ge&&(f.r=ti(f.r),f.g=ti(f.g),f.b=ti(f.b)),this.spaces[M].primaries!==this.spaces[y].primaries&&(f.applyMatrix3(this.spaces[M].toXYZ),f.applyMatrix3(this.spaces[y].fromXYZ)),this.spaces[y].transfer===ge&&(f.r=os(f.r),f.g=os(f.g),f.b=os(f.b))),f},workingToColorSpace:function(f,M){return this.convert(f,this.workingColorSpace,M)},colorSpaceToWorking:function(f,M){return this.convert(f,M,this.workingColorSpace)},getPrimaries:function(f){return this.spaces[f].primaries},getTransfer:function(f){return f===li?Js:this.spaces[f].transfer},getToneMappingMode:function(f){return this.spaces[f].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(f,M=this.workingColorSpace){return f.fromArray(this.spaces[M].luminanceCoefficients)},define:function(f){Object.assign(this.spaces,f)},_getMatrix:function(f,M,y){return f.copy(this.spaces[y].fromXYZ).multiply(this.spaces[M].toXYZ)},_getDrawingBufferColorSpace:function(f){return this.spaces[f].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(f=this.workingColorSpace){return this.spaces[f].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],o=[.3127,.329];return h.define({[Qs]:{primaries:t,whitePoint:o,transfer:Js,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:o,transfer:ge,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),h}var he=Lh();function ti(h){return h<.04045?h*.0773993808:Math.pow(h*.9478672986+.0521327014,2.4)}function os(h){return h<.0031308?h*12.92:1.055*Math.pow(h,.41666)-.055}var Xi,Ea=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let o;if(t instanceof HTMLCanvasElement)o=t;else{Xi===void 0&&(Xi=hs("canvas")),Xi.width=t.width,Xi.height=t.height;let f=Xi.getContext("2d");t instanceof ImageData?f.putImageData(t,0,0):f.drawImage(t,0,0,t.width,t.height),o=Xi}return o.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=hs("canvas");n.width=t.width,n.height=t.height;let o=n.getContext("2d");o.drawImage(t,0,0,t.width,t.height);let f=o.getImageData(0,0,t.width,t.height),M=f.data;for(let y=0;y<M.length;y++)M[y]=ti(M[y]/255)*255;return o.putImageData(f,0,0),n}else if(t.data){let n=t.data.slice(0);for(let o=0;o<n.length;o++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[o]=Math.floor(ti(n[o]/255)*255):n[o]=ti(n[o]);return{data:n,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nh=0,ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let o={uuid:this.uuid,url:""},f=this.data;if(f!==null){let M;if(Array.isArray(f)){M=[];for(let y=0,b=f.length;y<b;y++)f[y].isDataTexture?M.push(Ko(f[y].image)):M.push(Ko(f[y]))}else M=Ko(f);o.url=M}return n||(t.images[this.uuid]=o),o}};function Ko(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap?Ea.getDataURL(h):h.data?{data:Array.from(h.data),width:h.width,height:h.height,type:h.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Dh=0,jo=new ot,en=class h extends Bn{constructor(t=h.DEFAULT_IMAGE,n=h.DEFAULT_MAPPING,o=On,f=On,M=an,y=ai,b=Ln,E=dn,A=h.DEFAULT_ANISOTROPY,C=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Ts(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=o,this.wrapT=f,this.magFilter=M,this.minFilter=y,this.anisotropy=A,this.format=b,this.internalFormat=null,this.type=E,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=C,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let o=t[n];if(o===void 0){ee(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let f=this[n];if(f===void 0){ee(`Texture.setValues(): property '${n}' does not exist.`);continue}f&&o&&f.isVector2&&o.isVector2||f&&o&&f.isVector3&&o.isVector3||f&&o&&f.isMatrix3&&o.isMatrix3?f.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),n||(t.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==P0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=P0;en.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,o=0,f=1){this.x=t,this.y=n,this.z=o,this.w=f}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,o,f){return this.x=t,this.y=n,this.z=o,this.w=f,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,o=this.y,f=this.z,M=this.w,y=t.elements;return this.x=y[0]*n+y[4]*o+y[8]*f+y[12]*M,this.y=y[1]*n+y[5]*o+y[9]*f+y[13]*M,this.z=y[2]*n+y[6]*o+y[10]*f+y[14]*M,this.w=y[3]*n+y[7]*o+y[11]*f+y[15]*M,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,o,f,M,E=t.elements,A=E[0],C=E[4],N=E[8],P=E[1],k=E[5],H=E[9],X=E[2],D=E[6],L=E[10];if(Math.abs(C-P)<.01&&Math.abs(N-X)<.01&&Math.abs(H-D)<.01){if(Math.abs(C+P)<.1&&Math.abs(N+X)<.1&&Math.abs(H+D)<.1&&Math.abs(A+k+L-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let q=(A+1)/2,Z=(k+1)/2,et=(L+1)/2,K=(C+P)/4,U=(N+X)/4,Y=(H+D)/4;return q>Z&&q>et?q<.01?(o=0,f=.707106781,M=.707106781):(o=Math.sqrt(q),f=K/o,M=U/o):Z>et?Z<.01?(o=.707106781,f=0,M=.707106781):(f=Math.sqrt(Z),o=K/f,M=Y/f):et<.01?(o=.707106781,f=.707106781,M=0):(M=Math.sqrt(et),o=U/M,f=Y/M),this.set(o,f,M,n),this}let B=Math.sqrt((D-H)*(D-H)+(N-X)*(N-X)+(P-C)*(P-C));return Math.abs(B)<.001&&(B=1),this.x=(D-H)/B,this.y=(N-X)/B,this.z=(P-C)/B,this.w=Math.acos((A+k+L-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=fe(this.x,t.x,n.x),this.y=fe(this.y,t.y,n.y),this.z=fe(this.z,t.z,n.z),this.w=fe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=fe(this.x,t,n),this.y=fe(this.y,t,n),this.z=fe(this.z,t,n),this.w=fe(this.w,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(fe(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this.w=t.w+(n.w-t.w)*o,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Bn{constructor(t=1,n=1,o={}){super(),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},o),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=o.depth,this.scissor=new Te(0,0,t,n),this.scissorTest=!1,this.viewport=new Te(0,0,t,n),this.textures=[];let f=o.count;for(let M=0;M<f;M++)this.textures[M]=new en({width:t,height:n,depth:o.depth}),this.textures[M].isRenderTargetTexture=!0,this.textures[M].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,o=1){if(this.width!==t||this.height!==n||this.depth!==o){this.width=t,this.height=n,this.depth=o;for(let f=0,M=this.textures.length;f<M;f++)this.textures[f].image.width=t,this.textures[f].image.height=n,this.textures[f].image.depth=o,this.textures[f].isData3DTexture!==!0&&(this.textures[f].isArrayTexture=this.textures[f].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let f=Object.assign({},t.textures[n].image);this.textures[n].source=new ds(f)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends Ta{constructor(t=1,n=1,o={}){super(t,n,o),this.isWebGLRenderTarget=!0}},$s=class extends en{constructor(t=null,n=1,o=1,f=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:o,depth:f},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends en{constructor(t=null,n=1,o=1,f=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:o,depth:f},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class h{static{this.prototype.isMatrix4=!0}constructor(t,n,o,f,M,y,b,E,A,C,N,P,k,H,X,D){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,o,f,M,y,b,E,A,C,N,P,k,H,X,D)}set(t,n,o,f,M,y,b,E,A,C,N,P,k,H,X,D){let L=this.elements;return L[0]=t,L[4]=n,L[8]=o,L[12]=f,L[1]=M,L[5]=y,L[9]=b,L[13]=E,L[2]=A,L[6]=C,L[10]=N,L[14]=P,L[3]=k,L[7]=H,L[11]=X,L[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h().fromArray(this.elements)}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],n[9]=o[9],n[10]=o[10],n[11]=o[11],n[12]=o[12],n[13]=o[13],n[14]=o[14],n[15]=o[15],this}copyPosition(t){let n=this.elements,o=t.elements;return n[12]=o[12],n[13]=o[13],n[14]=o[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,o){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),o.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this)}makeBasis(t,n,o){return this.set(t.x,n.x,o.x,0,t.y,n.y,o.y,0,t.z,n.z,o.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,o=t.elements,f=1/Yi.setFromMatrixColumn(t,0).length(),M=1/Yi.setFromMatrixColumn(t,1).length(),y=1/Yi.setFromMatrixColumn(t,2).length();return n[0]=o[0]*f,n[1]=o[1]*f,n[2]=o[2]*f,n[3]=0,n[4]=o[4]*M,n[5]=o[5]*M,n[6]=o[6]*M,n[7]=0,n[8]=o[8]*y,n[9]=o[9]*y,n[10]=o[10]*y,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,o=t.x,f=t.y,M=t.z,y=Math.cos(o),b=Math.sin(o),E=Math.cos(f),A=Math.sin(f),C=Math.cos(M),N=Math.sin(M);if(t.order==="XYZ"){let P=y*C,k=y*N,H=b*C,X=b*N;n[0]=E*C,n[4]=-E*N,n[8]=A,n[1]=k+H*A,n[5]=P-X*A,n[9]=-b*E,n[2]=X-P*A,n[6]=H+k*A,n[10]=y*E}else if(t.order==="YXZ"){let P=E*C,k=E*N,H=A*C,X=A*N;n[0]=P+X*b,n[4]=H*b-k,n[8]=y*A,n[1]=y*N,n[5]=y*C,n[9]=-b,n[2]=k*b-H,n[6]=X+P*b,n[10]=y*E}else if(t.order==="ZXY"){let P=E*C,k=E*N,H=A*C,X=A*N;n[0]=P-X*b,n[4]=-y*N,n[8]=H+k*b,n[1]=k+H*b,n[5]=y*C,n[9]=X-P*b,n[2]=-y*A,n[6]=b,n[10]=y*E}else if(t.order==="ZYX"){let P=y*C,k=y*N,H=b*C,X=b*N;n[0]=E*C,n[4]=H*A-k,n[8]=P*A+X,n[1]=E*N,n[5]=X*A+P,n[9]=k*A-H,n[2]=-A,n[6]=b*E,n[10]=y*E}else if(t.order==="YZX"){let P=y*E,k=y*A,H=b*E,X=b*A;n[0]=E*C,n[4]=X-P*N,n[8]=H*N+k,n[1]=N,n[5]=y*C,n[9]=-b*C,n[2]=-A*C,n[6]=k*N+H,n[10]=P-X*N}else if(t.order==="XZY"){let P=y*E,k=y*A,H=b*E,X=b*A;n[0]=E*C,n[4]=-N,n[8]=A*C,n[1]=P*N+X,n[5]=y*C,n[9]=k*N-H,n[2]=H*N-k,n[6]=b*C,n[10]=X*N+P}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uh,t,Oh)}lookAt(t,n,o){let f=this.elements;return pn.subVectors(t,n),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ui.crossVectors(o,pn),ui.lengthSq()===0&&(Math.abs(o.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ui.crossVectors(o,pn)),ui.normalize(),Gr.crossVectors(pn,ui),f[0]=ui.x,f[4]=Gr.x,f[8]=pn.x,f[1]=ui.y,f[5]=Gr.y,f[9]=pn.y,f[2]=ui.z,f[6]=Gr.z,f[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,f=n.elements,M=this.elements,y=o[0],b=o[4],E=o[8],A=o[12],C=o[1],N=o[5],P=o[9],k=o[13],H=o[2],X=o[6],D=o[10],L=o[14],B=o[3],q=o[7],Z=o[11],et=o[15],K=f[0],U=f[4],Y=f[8],ct=f[12],it=f[1],O=f[5],J=f[9],R=f[13],j=f[2],gt=f[6],ft=f[10],nt=f[14],Rt=f[3],Mt=f[7],bt=f[11],Et=f[15];return M[0]=y*K+b*it+E*j+A*Rt,M[4]=y*U+b*O+E*gt+A*Mt,M[8]=y*Y+b*J+E*ft+A*bt,M[12]=y*ct+b*R+E*nt+A*Et,M[1]=C*K+N*it+P*j+k*Rt,M[5]=C*U+N*O+P*gt+k*Mt,M[9]=C*Y+N*J+P*ft+k*bt,M[13]=C*ct+N*R+P*nt+k*Et,M[2]=H*K+X*it+D*j+L*Rt,M[6]=H*U+X*O+D*gt+L*Mt,M[10]=H*Y+X*J+D*ft+L*bt,M[14]=H*ct+X*R+D*nt+L*Et,M[3]=B*K+q*it+Z*j+et*Rt,M[7]=B*U+q*O+Z*gt+et*Mt,M[11]=B*Y+q*J+Z*ft+et*bt,M[15]=B*ct+q*R+Z*nt+et*Et,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[4],f=t[8],M=t[12],y=t[1],b=t[5],E=t[9],A=t[13],C=t[2],N=t[6],P=t[10],k=t[14],H=t[3],X=t[7],D=t[11],L=t[15],B=E*k-A*P,q=b*k-A*N,Z=b*P-E*N,et=y*k-A*C,K=y*P-E*C,U=y*N-b*C;return n*(X*B-D*q+L*Z)-o*(H*B-D*et+L*K)+f*(H*q-X*et+L*U)-M*(H*Z-X*K+D*U)}determinantAffine(){let t=this.elements,n=t[0],o=t[4],f=t[8],M=t[1],y=t[5],b=t[9],E=t[2],A=t[6],C=t[10];return n*(y*C-b*A)-o*(M*C-b*E)+f*(M*A-y*E)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,o){let f=this.elements;return t.isVector3?(f[12]=t.x,f[13]=t.y,f[14]=t.z):(f[12]=t,f[13]=n,f[14]=o),this}invert(){let t=this.elements,n=t[0],o=t[1],f=t[2],M=t[3],y=t[4],b=t[5],E=t[6],A=t[7],C=t[8],N=t[9],P=t[10],k=t[11],H=t[12],X=t[13],D=t[14],L=t[15],B=n*b-o*y,q=n*E-f*y,Z=n*A-M*y,et=o*E-f*b,K=o*A-M*b,U=f*A-M*E,Y=C*X-N*H,ct=C*D-P*H,it=C*L-k*H,O=N*D-P*X,J=N*L-k*X,R=P*L-k*D,j=B*R-q*J+Z*O+et*it-K*ct+U*Y;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let gt=1/j;return t[0]=(b*R-E*J+A*O)*gt,t[1]=(f*J-o*R-M*O)*gt,t[2]=(X*U-D*K+L*et)*gt,t[3]=(P*K-N*U-k*et)*gt,t[4]=(E*it-y*R-A*ct)*gt,t[5]=(n*R-f*it+M*ct)*gt,t[6]=(D*Z-H*U-L*q)*gt,t[7]=(C*U-P*Z+k*q)*gt,t[8]=(y*J-b*it+A*Y)*gt,t[9]=(o*it-n*J-M*Y)*gt,t[10]=(H*K-X*Z+L*B)*gt,t[11]=(N*Z-C*K-k*B)*gt,t[12]=(b*ct-y*O-E*Y)*gt,t[13]=(n*O-o*ct+f*Y)*gt,t[14]=(X*q-H*et-D*B)*gt,t[15]=(C*et-N*q+P*B)*gt,this}scale(t){let n=this.elements,o=t.x,f=t.y,M=t.z;return n[0]*=o,n[4]*=f,n[8]*=M,n[1]*=o,n[5]*=f,n[9]*=M,n[2]*=o,n[6]*=f,n[10]*=M,n[3]*=o,n[7]*=f,n[11]*=M,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],f=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,o,f))}makeTranslation(t,n,o){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,o,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),o=Math.sin(t);return this.set(1,0,0,0,0,n,-o,0,0,o,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,0,o,0,0,1,0,0,-o,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,0,o,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let o=Math.cos(n),f=Math.sin(n),M=1-o,y=t.x,b=t.y,E=t.z,A=M*y,C=M*b;return this.set(A*y+o,A*b-f*E,A*E+f*b,0,A*b+f*E,C*b+o,C*E-f*y,0,A*E-f*b,C*E+f*y,M*E*E+o,0,0,0,0,1),this}makeScale(t,n,o){return this.set(t,0,0,0,0,n,0,0,0,0,o,0,0,0,0,1),this}makeShear(t,n,o,f,M,y){return this.set(1,o,M,0,t,1,y,0,n,f,1,0,0,0,0,1),this}compose(t,n,o){let f=this.elements,M=n._x,y=n._y,b=n._z,E=n._w,A=M+M,C=y+y,N=b+b,P=M*A,k=M*C,H=M*N,X=y*C,D=y*N,L=b*N,B=E*A,q=E*C,Z=E*N,et=o.x,K=o.y,U=o.z;return f[0]=(1-(X+L))*et,f[1]=(k+Z)*et,f[2]=(H-q)*et,f[3]=0,f[4]=(k-Z)*K,f[5]=(1-(P+L))*K,f[6]=(D+B)*K,f[7]=0,f[8]=(H+q)*U,f[9]=(D-B)*U,f[10]=(1-(P+X))*U,f[11]=0,f[12]=t.x,f[13]=t.y,f[14]=t.z,f[15]=1,this}decompose(t,n,o){let f=this.elements;t.x=f[12],t.y=f[13],t.z=f[14];let M=this.determinantAffine();if(M===0)return o.set(1,1,1),n.identity(),this;let y=Yi.set(f[0],f[1],f[2]).length(),b=Yi.set(f[4],f[5],f[6]).length(),E=Yi.set(f[8],f[9],f[10]).length();M<0&&(y=-y),Rn.copy(this);let A=1/y,C=1/b,N=1/E;return Rn.elements[0]*=A,Rn.elements[1]*=A,Rn.elements[2]*=A,Rn.elements[4]*=C,Rn.elements[5]*=C,Rn.elements[6]*=C,Rn.elements[8]*=N,Rn.elements[9]*=N,Rn.elements[10]*=N,n.setFromRotationMatrix(Rn),o.x=y,o.y=b,o.z=E,this}makePerspective(t,n,o,f,M,y,b=Sn,E=!1){let A=this.elements,C=2*M/(n-t),N=2*M/(o-f),P=(n+t)/(n-t),k=(o+f)/(o-f),H,X;if(E)H=M/(y-M),X=y*M/(y-M);else if(b===Sn)H=-(y+M)/(y-M),X=-2*y*M/(y-M);else if(b===cs)H=-y/(y-M),X=-y*M/(y-M);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+b);return A[0]=C,A[4]=0,A[8]=P,A[12]=0,A[1]=0,A[5]=N,A[9]=k,A[13]=0,A[2]=0,A[6]=0,A[10]=H,A[14]=X,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,n,o,f,M,y,b=Sn,E=!1){let A=this.elements,C=2/(n-t),N=2/(o-f),P=-(n+t)/(n-t),k=-(o+f)/(o-f),H,X;if(E)H=1/(y-M),X=y/(y-M);else if(b===Sn)H=-2/(y-M),X=-(y+M)/(y-M);else if(b===cs)H=-1/(y-M),X=-M/(y-M);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+b);return A[0]=C,A[4]=0,A[8]=0,A[12]=P,A[1]=0,A[5]=N,A[9]=0,A[13]=k,A[2]=0,A[6]=0,A[10]=H,A[14]=X,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let n=this.elements,o=t.elements;for(let f=0;f<16;f++)if(n[f]!==o[f])return!1;return!0}fromArray(t,n=0){for(let o=0;o<16;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t[n+9]=o[9],t[n+10]=o[10],t[n+11]=o[11],t[n+12]=o[12],t[n+13]=o[13],t[n+14]=o[14],t[n+15]=o[15],t}},Yi=new ot,Rn=new Me,Uh=new ot(0,0,0),Oh=new ot(1,1,1),ui=new ot,Gr=new ot,pn=new ot,yl=new Me,vl=new Ee,bn=class h{constructor(t=0,n=0,o=0,f=h.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=o,this._order=f}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,o,f=this._order){return this._x=t,this._y=n,this._z=o,this._order=f,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,o=!0){let f=t.elements,M=f[0],y=f[4],b=f[8],E=f[1],A=f[5],C=f[9],N=f[2],P=f[6],k=f[10];switch(n){case"XYZ":this._y=Math.asin(fe(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(-C,k),this._z=Math.atan2(-y,M)):(this._x=Math.atan2(P,A),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(C,-1,1)),Math.abs(C)<.9999999?(this._y=Math.atan2(b,k),this._z=Math.atan2(E,A)):(this._y=Math.atan2(-N,M),this._z=0);break;case"ZXY":this._x=Math.asin(fe(P,-1,1)),Math.abs(P)<.9999999?(this._y=Math.atan2(-N,k),this._z=Math.atan2(-y,A)):(this._y=0,this._z=Math.atan2(E,M));break;case"ZYX":this._y=Math.asin(-fe(N,-1,1)),Math.abs(N)<.9999999?(this._x=Math.atan2(P,k),this._z=Math.atan2(E,M)):(this._x=0,this._z=Math.atan2(-y,A));break;case"YZX":this._z=Math.asin(fe(E,-1,1)),Math.abs(E)<.9999999?(this._x=Math.atan2(-C,A),this._y=Math.atan2(-N,M)):(this._x=0,this._y=Math.atan2(b,k));break;case"XZY":this._z=Math.asin(-fe(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(P,A),this._y=Math.atan2(b,M)):(this._x=Math.atan2(-C,k),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,o===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,o){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,n,o)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bh=0,Sl=new ot,Zi=new Ee,Zn=new Me,qr=new ot,Bs=new ot,zh=new ot,Hh=new Ee,bl=new ot(1,0,0),Al=new ot(0,1,0),El=new ot(0,0,1),Tl={type:"added"},Vh={type:"removed"},Qi={type:"childadded",child:null},t0={type:"childremoved",child:null},nn=class h extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let t=new ot,n=new bn,o=new Ee,f=new ot(1,1,1);function M(){o.setFromEuler(n,!1)}function y(){n.setFromQuaternion(o,void 0,!1)}n._onChange(M),o._onChange(y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:f},modelViewMatrix:{value:new Me},normalMatrix:{value:new le}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Zi.setFromAxisAngle(t,n),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,n){return Zi.setFromAxisAngle(t,n),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,n){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,n,o){t.isVector3?qr.copy(t):qr.set(t,n,o);let f=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Bs,qr,this.up):Zn.lookAt(qr,Bs,this.up),this.quaternion.setFromRotationMatrix(Zn),f&&(Zn.extractRotation(f.matrixWorld),Zi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Vh),t0.child=t,this.dispatchEvent(t0),t0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let o=0,f=this.children.length;o<f;o++){let y=this.children[o].getObjectByProperty(t,n);if(y!==void 0)return y}}getObjectsByProperty(t,n,o=[]){this[t]===n&&o.push(this);let f=this.children;for(let M=0,y=f.length;M<y;M++)f[M].getObjectsByProperty(t,n,o);return o}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,zh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Hh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let o=0,f=n.length;o<f;o++)n[o].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let o=0,f=n.length;o<f;o++)n[o].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,o=t.y,f=t.z,M=this.matrix.elements;M[12]+=n-M[0]*n-M[4]*o-M[8]*f,M[13]+=o-M[1]*n-M[5]*o-M[9]*f,M[14]+=f-M[2]*n-M[6]*o-M[10]*f}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let o=0,f=n.length;o<f;o++)n[o].updateMatrixWorld(t)}updateWorldMatrix(t,n,o=!1){let f=this.parent;if(t===!0&&f!==null&&f.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||o)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,o=!0),n===!0){let M=this.children;for(let y=0,b=M.length;y<b;y++)M[y].updateWorldMatrix(!1,!0,o)}}toJSON(t){let n=t===void 0||typeof t=="string",o={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let f={};f.uuid=this.uuid,f.type=this.type,f.name=this.name,f.castShadow=this.castShadow,f.receiveShadow=this.receiveShadow,f.visible=this.visible,f.frustumCulled=this.frustumCulled,f.renderOrder=this.renderOrder,f.static=this.static,f.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(f.userData=this.userData),f.layers=this.layers.mask,f.matrix=this.matrix.toArray(),f.up=this.up.toArray(),this.pivot!==null&&(f.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(f.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(f.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(f.type="InstancedMesh",f.count=this.count,f.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(f.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(f.type="BatchedMesh",f.perObjectFrustumCulled=this.perObjectFrustumCulled,f.sortObjects=this.sortObjects,f.drawRanges=this._drawRanges,f.reservedRanges=this._reservedRanges,f.geometryInfo=this._geometryInfo.map(b=>({...b,boundingBox:b.boundingBox?b.boundingBox.toJSON():void 0,boundingSphere:b.boundingSphere?b.boundingSphere.toJSON():void 0})),f.instanceInfo=this._instanceInfo.map(b=>({...b})),f.availableInstanceIds=this._availableInstanceIds.slice(),f.availableGeometryIds=this._availableGeometryIds.slice(),f.nextIndexStart=this._nextIndexStart,f.nextVertexStart=this._nextVertexStart,f.geometryCount=this._geometryCount,f.maxInstanceCount=this._maxInstanceCount,f.maxVertexCount=this._maxVertexCount,f.maxIndexCount=this._maxIndexCount,f.geometryInitialized=this._geometryInitialized,f.matricesTexture=this._matricesTexture.toJSON(t),f.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(f.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(f.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(f.boundingBox=this.boundingBox.toJSON()));function M(b,E){return b[E.uuid]===void 0&&(b[E.uuid]=E.toJSON(t)),E.uuid}if(this.isScene)this.background&&(this.background.isColor?f.background=this.background.toJSON():this.background.isTexture&&(f.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(f.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){f.geometry=M(t.geometries,this.geometry);let b=this.geometry.parameters;if(b!==void 0&&b.shapes!==void 0){let E=b.shapes;if(Array.isArray(E))for(let A=0,C=E.length;A<C;A++){let N=E[A];M(t.shapes,N)}else M(t.shapes,E)}}if(this.isSkinnedMesh&&(f.bindMode=this.bindMode,f.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(M(t.skeletons,this.skeleton),f.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let b=[];for(let E=0,A=this.material.length;E<A;E++)b.push(M(t.materials,this.material[E]));f.material=b}else f.material=M(t.materials,this.material);if(this.children.length>0){f.children=[];for(let b=0;b<this.children.length;b++)f.children.push(this.children[b].toJSON(t).object)}if(this.animations.length>0){f.animations=[];for(let b=0;b<this.animations.length;b++){let E=this.animations[b];f.animations.push(M(t.animations,E))}}if(n){let b=y(t.geometries),E=y(t.materials),A=y(t.textures),C=y(t.images),N=y(t.shapes),P=y(t.skeletons),k=y(t.animations),H=y(t.nodes);b.length>0&&(o.geometries=b),E.length>0&&(o.materials=E),A.length>0&&(o.textures=A),C.length>0&&(o.images=C),N.length>0&&(o.shapes=N),P.length>0&&(o.skeletons=P),k.length>0&&(o.animations=k),H.length>0&&(o.nodes=H)}return o.object=f,o;function y(b){let E=[];for(let A in b){let C=b[A];delete C.metadata,E.push(C)}return E}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let o=0;o<t.children.length;o++){let f=t.children[o];this.add(f.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new ot(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gh={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let o of t.hand.values())this._getHandJoint(n,o)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,o){let f=null,M=null,y=null,b=this._targetRay,E=this._grip,A=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(A&&t.hand){y=!0;for(let X of t.hand.values()){let D=n.getJointPose(X,o),L=this._getHandJoint(A,X);D!==null&&(L.matrix.fromArray(D.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.matrixWorldNeedsUpdate=!0,L.jointRadius=D.radius),L.visible=D!==null}let C=A.joints["index-finger-tip"],N=A.joints["thumb-tip"],P=C.position.distanceTo(N.position),k=.02,H=.005;A.inputState.pinching&&P>k+H?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&P<=k-H&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else E!==null&&t.gripSpace&&(M=n.getPose(t.gripSpace,o),M!==null&&(E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,M.linearVelocity?(E.hasLinearVelocity=!0,E.linearVelocity.copy(M.linearVelocity)):E.hasLinearVelocity=!1,M.angularVelocity?(E.hasAngularVelocity=!0,E.angularVelocity.copy(M.angularVelocity)):E.hasAngularVelocity=!1,E.eventsEnabled&&E.dispatchEvent({type:"gripUpdated",data:t,target:this})));b!==null&&(f=n.getPose(t.targetRaySpace,o),f===null&&M!==null&&(f=M),f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,f.linearVelocity?(b.hasLinearVelocity=!0,b.linearVelocity.copy(f.linearVelocity)):b.hasLinearVelocity=!1,f.angularVelocity?(b.hasAngularVelocity=!0,b.angularVelocity.copy(f.angularVelocity)):b.hasAngularVelocity=!1,this.dispatchEvent(Gh)))}return b!==null&&(b.visible=f!==null),E!==null&&(E.visible=M!==null),A!==null&&(A.visible=y!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let o=new jn;o.matrixAutoUpdate=!1,o.visible=!1,t.joints[n.jointName]=o,t.add(o)}return t.joints[n.jointName]}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function e0(h,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?h+(t-h)*6*n:n<1/2?t:n<2/3?h+(t-h)*6*(2/3-n):h}var Vt=class{constructor(t,n,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,o)}set(t,n,o){if(n===void 0&&o===void 0){let f=t;f&&f.isColor?this.copy(f):typeof f=="number"?this.setHex(f):typeof f=="string"&&this.setStyle(f)}else this.setRGB(t,n,o);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,o,f=he.workingColorSpace){return this.r=t,this.g=n,this.b=o,he.colorSpaceToWorking(this,f),this}setHSL(t,n,o,f=he.workingColorSpace){if(t=V0(t,1),n=fe(n,0,1),o=fe(o,0,1),n===0)this.r=this.g=this.b=o;else{let M=o<=.5?o*(1+n):o+n-o*n,y=2*o-M;this.r=e0(y,M,t+1/3),this.g=e0(y,M,t),this.b=e0(y,M,t-1/3)}return he.colorSpaceToWorking(this,f),this}setStyle(t,n=Je){function o(M){M!==void 0&&parseFloat(M)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let f;if(f=/^(\w+)\(([^\)]*)\)/.exec(t)){let M,y=f[1],b=f[2];switch(y){case"rgb":case"rgba":if(M=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(M[4]),this.setRGB(Math.min(255,parseInt(M[1],10))/255,Math.min(255,parseInt(M[2],10))/255,Math.min(255,parseInt(M[3],10))/255,n);if(M=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(M[4]),this.setRGB(Math.min(100,parseFloat(M[1]))/100,Math.min(100,parseFloat(M[2]))/100,Math.min(100,parseFloat(M[3]))/100,n);break;case"hsl":case"hsla":if(M=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(M[4]),this.setHSL(parseFloat(M[1])/360,parseFloat(M[2])/100,parseFloat(M[3])/100,n);break;default:ee("Color: Unknown color model "+t)}}else if(f=/^\#([A-Fa-f\d]+)$/.exec(t)){let M=f[1],y=M.length;if(y===3)return this.setRGB(parseInt(M.charAt(0),16)/15,parseInt(M.charAt(1),16)/15,parseInt(M.charAt(2),16)/15,n);if(y===6)return this.setHex(parseInt(M,16),n);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Je){let o=Cc[t.toLowerCase()];return o!==void 0?this.setHex(o,n):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return he.workingToColorSpace(je.copy(this),t),Math.round(fe(je.r*255,0,255))*65536+Math.round(fe(je.g*255,0,255))*256+Math.round(fe(je.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(je.copy(this),n);let o=je.r,f=je.g,M=je.b,y=Math.max(o,f,M),b=Math.min(o,f,M),E,A,C=(b+y)/2;if(b===y)E=0,A=0;else{let N=y-b;switch(A=C<=.5?N/(y+b):N/(2-y-b),y){case o:E=(f-M)/N+(f<M?6:0);break;case f:E=(M-o)/N+2;break;case M:E=(o-f)/N+4;break}E/=6}return t.h=E,t.s=A,t.l=C,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(je.copy(this),n),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Je){he.workingToColorSpace(je.copy(this),t);let n=je.r,o=je.g,f=je.b;return t!==Je?`color(${t} ${n.toFixed(3)} ${o.toFixed(3)} ${f.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(o*255)},${Math.round(f*255)})`}offsetHSL(t,n,o){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+n,fi.l+o)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,o){return this.r=t.r+(n.r-t.r)*o,this.g=t.g+(n.g-t.g)*o,this.b=t.b+(n.b-t.b)*o,this}lerpHSL(t,n){this.getHSL(fi),t.getHSL(Wr);let o=Ys(fi.h,Wr.h,n),f=Ys(fi.s,Wr.s,n),M=Ys(fi.l,Wr.l,n);return this.setHSL(o,f,M),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,o=this.g,f=this.b,M=t.elements;return this.r=M[0]*n+M[3]*o+M[6]*f,this.g=M[1]*n+M[4]*o+M[7]*f,this.b=M[2]*n+M[5]*o+M[8]*f,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Vt;Vt.NAMES=Cc;var js=class h{constructor(t,n=1,o=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=n,this.far=o}clone(){return new h(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Cn=new ot,Qn=new ot,n0=new ot,Jn=new ot,Ji=new ot,$i=new ot,wl=new ot,i0=new ot,s0=new ot,r0=new ot,a0=new Te,o0=new Te,l0=new Te,gi=class h{constructor(t=new ot,n=new ot,o=new ot){this.a=t,this.b=n,this.c=o}static getNormal(t,n,o,f){f.subVectors(o,n),Cn.subVectors(t,n),f.cross(Cn);let M=f.lengthSq();return M>0?f.multiplyScalar(1/Math.sqrt(M)):f.set(0,0,0)}static getBarycoord(t,n,o,f,M){Cn.subVectors(f,n),Qn.subVectors(o,n),n0.subVectors(t,n);let y=Cn.dot(Cn),b=Cn.dot(Qn),E=Cn.dot(n0),A=Qn.dot(Qn),C=Qn.dot(n0),N=y*A-b*b;if(N===0)return M.set(0,0,0),null;let P=1/N,k=(A*E-b*C)*P,H=(y*C-b*E)*P;return M.set(1-k-H,H,k)}static containsPoint(t,n,o,f){return this.getBarycoord(t,n,o,f,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,n,o,f,M,y,b,E){return this.getBarycoord(t,n,o,f,Jn)===null?(E.x=0,E.y=0,"z"in E&&(E.z=0),"w"in E&&(E.w=0),null):(E.setScalar(0),E.addScaledVector(M,Jn.x),E.addScaledVector(y,Jn.y),E.addScaledVector(b,Jn.z),E)}static getInterpolatedAttribute(t,n,o,f,M,y){return a0.setScalar(0),o0.setScalar(0),l0.setScalar(0),a0.fromBufferAttribute(t,n),o0.fromBufferAttribute(t,o),l0.fromBufferAttribute(t,f),y.setScalar(0),y.addScaledVector(a0,M.x),y.addScaledVector(o0,M.y),y.addScaledVector(l0,M.z),y}static isFrontFacing(t,n,o,f){return Cn.subVectors(o,n),Qn.subVectors(t,n),Cn.cross(Qn).dot(f)<0}set(t,n,o){return this.a.copy(t),this.b.copy(n),this.c.copy(o),this}setFromPointsAndIndices(t,n,o,f){return this.a.copy(t[n]),this.b.copy(t[o]),this.c.copy(t[f]),this}setFromAttributeAndIndices(t,n,o,f){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,o),this.c.fromBufferAttribute(t,f),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Cn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return h.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return h.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,o,f,M){return h.getInterpolation(t,this.a,this.b,this.c,n,o,f,M)}containsPoint(t){return h.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return h.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let o=this.a,f=this.b,M=this.c,y,b;Ji.subVectors(f,o),$i.subVectors(M,o),i0.subVectors(t,o);let E=Ji.dot(i0),A=$i.dot(i0);if(E<=0&&A<=0)return n.copy(o);s0.subVectors(t,f);let C=Ji.dot(s0),N=$i.dot(s0);if(C>=0&&N<=C)return n.copy(f);let P=E*N-C*A;if(P<=0&&E>=0&&C<=0&&E-C>0)return y=E/(E-C),n.copy(o).addScaledVector(Ji,y);r0.subVectors(t,M);let k=Ji.dot(r0),H=$i.dot(r0);if(H>=0&&k<=H)return n.copy(M);let X=k*A-E*H;if(X<=0&&A>=0&&H<=0)return b=A/(A-H),n.copy(o).addScaledVector($i,b);let D=C*H-k*N;if(D<=0&&N-C>=0&&k-H>=0)return wl.subVectors(M,f),b=(N-C)/(N-C+(k-H)),n.copy(f).addScaledVector(wl,b);let L=1/(D+X+P);return y=X*L,b=P*L,n.copy(o).addScaledVector(Ji,y).addScaledVector($i,b)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new ot(1/0,1/0,1/0),n=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n+=3)this.expandByPoint(Pn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,o=t.count;n<o;n++)this.expandByPoint(Pn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let o=Pn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(o),this.max.copy(t).add(o),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let o=t.geometry;if(o!==void 0){let M=o.getAttribute("position");if(n===!0&&M!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let y=0,b=M.count;y<b;y++)t.isMesh===!0?t.getVertexPosition(y,Pn):Pn.fromBufferAttribute(M,y),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),Xr.copy(o.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let f=t.children;for(let M=0,y=f.length;M<y;M++)this.expandByObject(f[M],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,o;return t.normal.x>0?(n=t.normal.x*this.min.x,o=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,o=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,o+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,o+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,o+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,o+=t.normal.z*this.min.z),n<=-t.constant&&o>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Yr.subVectors(this.max,zs),Ki.subVectors(t.a,zs),ji.subVectors(t.b,zs),ts.subVectors(t.c,zs),di.subVectors(ji,Ki),pi.subVectors(ts,ji),Ci.subVectors(Ki,ts);let n=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return!c0(n,Ki,ji,ts,Yr)||(n=[1,0,0,0,1,0,0,0,1],!c0(n,Ki,ji,ts,Yr))?!1:(Zr.crossVectors(di,pi),n=[Zr.x,Zr.y,Zr.z],c0(n,Ki,ji,ts,Yr))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Pn=new ot,Xr=new zn,Ki=new ot,ji=new ot,ts=new ot,di=new ot,pi=new ot,Ci=new ot,zs=new ot,Yr=new ot,Zr=new ot,Pi=new ot;function c0(h,t,n,o,f){for(let M=0,y=h.length-3;M<=y;M+=3){Pi.fromArray(h,M);let b=f.x*Math.abs(Pi.x)+f.y*Math.abs(Pi.y)+f.z*Math.abs(Pi.z),E=t.dot(Pi),A=n.dot(Pi),C=o.dot(Pi);if(Math.max(-Math.max(E,A,C),Math.min(E,A,C))>b)return!1}return!0}var Be=new ot,Qr=new Kt,qh=0,gn=class extends Bn{constructor(t,n,o=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=o,this.usage=Sc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?q0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,o){t*=this.itemSize,o*=n.itemSize;for(let f=0,M=this.itemSize;f<M;f++)this.array[t+f]=n.array[o+f];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,o=this.count;n<o;n++)Qr.fromBufferAttribute(this,n),Qr.applyMatrix3(t),this.setXY(n,Qr.x,Qr.y);else if(this.itemSize===3)for(let n=0,o=this.count;n<o;n++)Be.fromBufferAttribute(this,n),Be.applyMatrix3(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let n=0,o=this.count;n<o;n++)Be.fromBufferAttribute(this,n),Be.applyMatrix4(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let n=0,o=this.count;n<o;n++)Be.fromBufferAttribute(this,n),Be.applyNormalMatrix(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let n=0,o=this.count;n<o;n++)Be.fromBufferAttribute(this,n),Be.transformDirection(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let o=this.array[t*this.itemSize+n];return this.normalized&&(o=this._denormalize(o)),o}setComponent(t,n,o){return this.normalized&&(o=this._normalize(o)),this.array[t*this.itemSize+n]=o,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=o,this}setXYZ(t,n,o,f){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),f=this._normalize(f)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=f,this}setXYZW(t,n,o,f,M){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),f=this._normalize(f),M=this._normalize(M)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=f,this.array[t+3]=M,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):wc(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):Rc(t,this.array)}};var tr=class extends gn{constructor(t,n,o){super(new Uint16Array(t),n,o)}};var er=class extends gn{constructor(t,n,o){super(new Uint32Array(t),n,o)}};var Xe=class extends gn{constructor(t,n,o){super(new Float32Array(t),n,o)}},Wh=new zn,Hs=new ot,h0=new ot,ni=class{constructor(t=new ot,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let o=this.center;n!==void 0?o.copy(n):Wh.setFromPoints(t).getCenter(o);let f=0;for(let M=0,y=t.length;M<y;M++)f=Math.max(f,o.distanceToSquared(t[M]));return this.radius=Math.sqrt(f),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let o=this.center.distanceToSquared(t);return n.copy(t),o>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let n=Hs.lengthSq();if(n>this.radius*this.radius){let o=Math.sqrt(n),f=(o-this.radius)*.5;this.center.addScaledVector(Hs,f/o),this.radius+=f}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(h0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(h0)),this.expandByPoint(Hs.copy(t.center).sub(h0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xh=0,vn=new Me,u0=new nn,es=new ot,mn=new zn,Vs=new zn,We=new ot,un=class h extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,o=0){this.groups.push({start:t,count:n,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let M=new le().getNormalMatrix(t);o.applyNormalMatrix(M),o.needsUpdate=!0}let f=this.attributes.tangent;return f!==void 0&&(f.transformDirection(t),f.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,n,o){return vn.makeTranslation(t,n,o),this.applyMatrix4(vn),this}scale(t,n,o){return vn.makeScale(t,n,o),this.applyMatrix4(vn),this}lookAt(t){return u0.lookAt(t),u0.updateMatrix(),this.applyMatrix4(u0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let o=[];for(let f=0,M=t.length;f<M;f++){let y=t[f];o.push(y.x,y.y,y.z||0)}this.setAttribute("position",new Xe(o,3))}else{let o=Math.min(t.length,n.count);for(let f=0;f<o;f++){let M=t[f];n.setXYZ(f,M.x,M.y,M.z||0)}t.length>n.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let o=0,f=n.length;o<f;o++){let M=n[o];mn.setFromBufferAttribute(M),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let o=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),n)for(let M=0,y=n.length;M<y;M++){let b=n[M];Vs.setFromBufferAttribute(b),this.morphTargetsRelative?(We.addVectors(mn.min,Vs.min),mn.expandByPoint(We),We.addVectors(mn.max,Vs.max),mn.expandByPoint(We)):(mn.expandByPoint(Vs.min),mn.expandByPoint(Vs.max))}mn.getCenter(o);let f=0;for(let M=0,y=t.count;M<y;M++)We.fromBufferAttribute(t,M),f=Math.max(f,o.distanceToSquared(We));if(n)for(let M=0,y=n.length;M<y;M++){let b=n[M],E=this.morphTargetsRelative;for(let A=0,C=b.count;A<C;A++)We.fromBufferAttribute(b,A),E&&(es.fromBufferAttribute(t,A),We.add(es)),f=Math.max(f,o.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(f),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=n.position,f=n.normal,M=n.uv,y=this.getAttribute("tangent");(y===void 0||y.count!==o.count)&&(y=new gn(new Float32Array(4*o.count),4),this.setAttribute("tangent",y));let b=[],E=[],A=new Uint8Array(o.count);for(let ct=0;ct<o.count;ct++)b[ct]=new ot,E[ct]=new ot;let C=new ot,N=new ot,P=new ot,k=new Kt,H=new Kt,X=new Kt,D=new ot,L=new ot;function B(ct,it,O){A[ct]=A[it]=A[O]=1,C.fromBufferAttribute(o,ct),N.fromBufferAttribute(o,it),P.fromBufferAttribute(o,O),k.fromBufferAttribute(M,ct),H.fromBufferAttribute(M,it),X.fromBufferAttribute(M,O),N.sub(C),P.sub(C),H.sub(k),X.sub(k);let J=1/(H.x*X.y-X.x*H.y);isFinite(J)&&(D.copy(N).multiplyScalar(X.y).addScaledVector(P,-H.y).multiplyScalar(J),L.copy(P).multiplyScalar(H.x).addScaledVector(N,-X.x).multiplyScalar(J),b[ct].add(D),b[it].add(D),b[O].add(D),E[ct].add(L),E[it].add(L),E[O].add(L))}let q=this.groups;q.length===0&&(q=[{start:0,count:t.count}]);for(let ct=0,it=q.length;ct<it;++ct){let O=q[ct],J=O.start,R=O.count;for(let j=J,gt=J+R;j<gt;j+=3)B(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let Z=new ot,et=new ot,K=new ot,U=new ot;function Y(ct){K.fromBufferAttribute(f,ct),U.copy(K);let it=b[ct];Z.copy(it),Z.sub(K.multiplyScalar(K.dot(it))).normalize(),et.crossVectors(U,it);let J=et.dot(E[ct])<0?-1:1;y.setXYZW(ct,Z.x,Z.y,Z.z,J)}for(let ct=0,it=o.count;ct<it;++ct)A[ct]&&Y(ct);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let o=this.getAttribute("normal");if(o===void 0||o.count!==n.count)o=new gn(new Float32Array(n.count*3),3),this.setAttribute("normal",o);else for(let P=0,k=o.count;P<k;P++)o.setXYZ(P,0,0,0);let f=new ot,M=new ot,y=new ot,b=new ot,E=new ot,A=new ot,C=new ot,N=new ot;if(t)for(let P=0,k=t.count;P<k;P+=3){let H=t.getX(P+0),X=t.getX(P+1),D=t.getX(P+2);f.fromBufferAttribute(n,H),M.fromBufferAttribute(n,X),y.fromBufferAttribute(n,D),C.subVectors(y,M),N.subVectors(f,M),C.cross(N),b.fromBufferAttribute(o,H),E.fromBufferAttribute(o,X),A.fromBufferAttribute(o,D),b.add(C),E.add(C),A.add(C),o.setXYZ(H,b.x,b.y,b.z),o.setXYZ(X,E.x,E.y,E.z),o.setXYZ(D,A.x,A.y,A.z)}else for(let P=0,k=n.count;P<k;P+=3)f.fromBufferAttribute(n,P+0),M.fromBufferAttribute(n,P+1),y.fromBufferAttribute(n,P+2),C.subVectors(y,M),N.subVectors(f,M),C.cross(N),o.setXYZ(P+0,C.x,C.y,C.z),o.setXYZ(P+1,C.x,C.y,C.z),o.setXYZ(P+2,C.x,C.y,C.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,o=t.count;n<o;n++)We.fromBufferAttribute(t,n),We.normalize(),t.setXYZ(n,We.x,We.y,We.z)}toNonIndexed(){function t(b,E){let A=b.array,C=b.itemSize,N=b.normalized,P=new A.constructor(E.length*C),k=0,H=0;for(let X=0,D=E.length;X<D;X++){b.isInterleavedBufferAttribute?k=E[X]*b.data.stride+b.offset:k=E[X]*C;for(let L=0;L<C;L++)P[H++]=A[k++]}return new gn(P,C,N)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new h,o=this.index.array,f=this.attributes;for(let b in f){let E=f[b],A=t(E,o);n.setAttribute(b,A)}let M=this.morphAttributes;for(let b in M){let E=[],A=M[b];for(let C=0,N=A.length;C<N;C++){let P=A[C],k=t(P,o);E.push(k)}n.morphAttributes[b]=E}n.morphTargetsRelative=this.morphTargetsRelative;let y=this.groups;for(let b=0,E=y.length;b<E;b++){let A=y[b];n.addGroup(A.start,A.count,A.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let E=this.parameters;for(let A in E)E[A]!==void 0&&(t[A]=E[A]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let o=this.attributes;for(let E in o){let A=o[E];t.data.attributes[E]=A.toJSON(t.data)}let f={},M=!1;for(let E in this.morphAttributes){let A=this.morphAttributes[E],C=[];for(let N=0,P=A.length;N<P;N++){let k=A[N];C.push(k.toJSON(t.data))}C.length>0&&(f[E]=C,M=!0)}M&&(t.data.morphAttributes=f,t.data.morphTargetsRelative=this.morphTargetsRelative);let y=this.groups;y.length>0&&(t.data.groups=JSON.parse(JSON.stringify(y)));let b=this.boundingSphere;return b!==null&&(t.data.boundingSphere=b.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let o=t.index;o!==null&&this.setIndex(o.clone());let f=t.attributes;for(let A in f){let C=f[A];this.setAttribute(A,C.clone(n))}let M=t.morphAttributes;for(let A in M){let C=[],N=M[A];for(let P=0,k=N.length;P<k;P++)C.push(N[P].clone(n));this.morphAttributes[A]=C}this.morphTargetsRelative=t.morphTargetsRelative;let y=t.groups;for(let A=0,C=y.length;A<C;A++){let N=y[A];this.addGroup(N.start,N.count,N.materialIndex)}let b=t.boundingBox;b!==null&&(this.boundingBox=b.clone());let E=t.boundingSphere;return E!==null&&(this.boundingSphere=E.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var f0=new ot,Yh=new ot,Zh=new le,In=class{constructor(t=new ot(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,o,f){return this.normal.set(t,n,o),this.constant=f,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,o){let f=f0.subVectors(o,n).cross(Yh.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(f,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,o=!0){let f=t.delta(f0),M=this.normal.dot(f);if(M===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let y=-(t.start.dot(this.normal)+this.constant)/M;return o===!0&&(y<0||y>1)?null:n.copy(t.start).addScaledVector(f,y)}intersectsLine(t){let n=this.distanceToPoint(t.start),o=this.distanceToPoint(t.end);return n<0&&o>0||o<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let o=n||Zh.getNormalMatrix(t),f=this.coplanarPoint(f0).applyMatrix4(t),M=this.normal.applyMatrix3(o).normalize();return this.constant=-f.dot(M),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qh=0,ii=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=bs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=w0,this.blendDst=R0,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let o=t[n];if(o===void 0){ee(`Material: parameter '${n}' has value of undefined.`);continue}let f=this[n];if(f===void 0){ee(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}f&&f.isColor?f.set(o):f&&f.isVector2&&o&&o.isVector2||f&&f.isEuler&&o&&o.isEuler||f&&f.isVector3&&o&&o.isVector3?f.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,o.blending=this.blending,o.side=this.side,o.shadowSide=this.shadowSide,o.vertexColors=this.vertexColors,o.opacity=this.opacity,o.transparent=this.transparent,o.blendSrc=this.blendSrc,o.blendDst=this.blendDst,o.blendEquation=this.blendEquation,o.blendSrcAlpha=this.blendSrcAlpha,o.blendDstAlpha=this.blendDstAlpha,o.blendEquationAlpha=this.blendEquationAlpha,o.blendColor=this.blendColor.getHex(),o.blendAlpha=this.blendAlpha,o.depthFunc=this.depthFunc,o.depthTest=this.depthTest,o.depthWrite=this.depthWrite,o.colorWrite=this.colorWrite,o.clipIntersection=this.clipIntersection,o.clipShadows=this.clipShadows,o.stencilWriteMask=this.stencilWriteMask,o.stencilFunc=this.stencilFunc,o.stencilRef=this.stencilRef,o.stencilFuncMask=this.stencilFuncMask,o.stencilFail=this.stencilFail,o.stencilZFail=this.stencilZFail,o.stencilZPass=this.stencilZPass,o.stencilWrite=this.stencilWrite,o.polygonOffset=this.polygonOffset,o.polygonOffsetFactor=this.polygonOffsetFactor,o.polygonOffsetUnits=this.polygonOffsetUnits,o.dithering=this.dithering,o.alphaTest=this.alphaTest,o.alphaHash=this.alphaHash,o.alphaToCoverage=this.alphaToCoverage,o.premultipliedAlpha=this.premultipliedAlpha,o.forceSinglePass=this.forceSinglePass,o.allowOverride=this.allowOverride,o.visible=this.visible,o.toneMapped=this.toneMapped,o.name=this.name,this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(o.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(o.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(o.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(o.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(t).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(t).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(t).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(t).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(t).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(o.clippingPlanes=this.clippingPlanes.map(M=>M.toJSON())),this.rotation!==void 0&&(o.rotation=this.rotation),this.depthPacking!==void 0&&(o.depthPacking=this.depthPacking),this.linewidth!==void 0&&(o.linewidth=this.linewidth),this.linecap!==void 0&&(o.linecap=this.linecap),this.linejoin!==void 0&&(o.linejoin=this.linejoin),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.wireframe!==void 0&&(o.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(o.flatShading=this.flatShading),this.fog!==void 0&&(o.fog=this.fog),Object.keys(this.userData).length>0&&(o.userData=this.userData);function f(M){let y=[];for(let b in M){let E=M[b];delete E.metadata,y.push(E)}return y}if(n){let M=f(t.textures),y=f(t.images);M.length>0&&(o.textures=M),y.length>0&&(o.images=y)}return o}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(o=>new In().fromJSON(o))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let o=t.normalScale;Array.isArray(o)===!1&&(o=[o,o]),this.normalScale=new Kt().fromArray(o)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,o=null;if(n!==null){let f=n.length;o=new Array(f);for(let M=0;M!==f;++M)o[M]=n[M].clone()}return this.clippingPlanes=o,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new ot,d0=new ot,Jr=new ot,$r=new ot,nr=class{constructor(t=new ot,n=new ot(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let o=n.dot(this.direction);return o<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Kn.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,n),Kn.distanceToSquared(t))}distanceSqToSegment(t,n,o,f){d0.copy(t).add(n).multiplyScalar(.5),Jr.copy(n).sub(t).normalize(),$r.copy(this.origin).sub(d0);let M=t.distanceTo(n)*.5,y=-this.direction.dot(Jr),b=$r.dot(this.direction),E=-$r.dot(Jr),A=$r.lengthSq(),C=Math.abs(1-y*y),N,P,k,H;if(C>0)if(N=y*E-b,P=y*b-E,H=M*C,N>=0)if(P>=-H)if(P<=H){let X=1/C;N*=X,P*=X,k=N*(N+y*P+2*b)+P*(y*N+P+2*E)+A}else P=M,N=Math.max(0,-(y*P+b)),k=-N*N+P*(P+2*E)+A;else P=-M,N=Math.max(0,-(y*P+b)),k=-N*N+P*(P+2*E)+A;else P<=-H?(N=Math.max(0,-(-y*M+b)),P=N>0?-M:Math.min(Math.max(-M,-E),M),k=-N*N+P*(P+2*E)+A):P<=H?(N=0,P=Math.min(Math.max(-M,-E),M),k=P*(P+2*E)+A):(N=Math.max(0,-(y*M+b)),P=N>0?M:Math.min(Math.max(-M,-E),M),k=-N*N+P*(P+2*E)+A);else P=y>0?-M:M,N=Math.max(0,-(y*P+b)),k=-N*N+P*(P+2*E)+A;return o&&o.copy(this.origin).addScaledVector(this.direction,N),f&&f.copy(d0).addScaledVector(Jr,P),k}intersectSphere(t,n){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let o=Kn.dot(this.direction),f=Kn.dot(Kn)-o*o,M=t.radius*t.radius;if(f>M)return null;let y=Math.sqrt(M-f),b=o-y,E=o+y;return E<0?null:b<0?this.at(E,n):this.at(b,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(t.normal)+t.constant)/n;return o>=0?o:null}intersectPlane(t,n){let o=this.distanceToPlane(t);return o===null?null:this.at(o,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let o,f,M,y,b,E,A=1/this.direction.x,C=1/this.direction.y,N=1/this.direction.z,P=this.origin;return A>=0?(o=(t.min.x-P.x)*A,f=(t.max.x-P.x)*A):(o=(t.max.x-P.x)*A,f=(t.min.x-P.x)*A),C>=0?(M=(t.min.y-P.y)*C,y=(t.max.y-P.y)*C):(M=(t.max.y-P.y)*C,y=(t.min.y-P.y)*C),o>y||M>f||((M>o||isNaN(o))&&(o=M),(y<f||isNaN(f))&&(f=y),N>=0?(b=(t.min.z-P.z)*N,E=(t.max.z-P.z)*N):(b=(t.max.z-P.z)*N,E=(t.min.z-P.z)*N),o>E||b>f)||((b>o||o!==o)&&(o=b),(E<f||f!==f)&&(f=E),f<0)?null:this.at(o>=0?o:f,n)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,n,o,f,M){let y=this.origin,b=this.direction,E=b.x,A=b.y,C=b.z,N=t.x-y.x,P=t.y-y.y,k=t.z-y.z,H=n.x-y.x,X=n.y-y.y,D=n.z-y.z,L=o.x-y.x,B=o.y-y.y,q=o.z-y.z,Z=Math.abs(E),et=Math.abs(A),K=Math.abs(C),U,Y,ct,it,O,J,R,j,gt,ft,nt,Rt;if(Z>=et&&Z>=K?(ct=E,J=N,gt=H,Rt=L,E>=0?(U=A,Y=C,it=P,O=k,R=X,j=D,ft=B,nt=q):(U=C,Y=A,it=k,O=P,R=D,j=X,ft=q,nt=B)):et>=K?(ct=A,J=P,gt=X,Rt=B,A>=0?(U=C,Y=E,it=k,O=N,R=D,j=H,ft=q,nt=L):(U=E,Y=C,it=N,O=k,R=H,j=D,ft=L,nt=q)):(ct=C,J=k,gt=D,Rt=q,C>=0?(U=E,Y=A,it=N,O=P,R=H,j=X,ft=L,nt=B):(U=A,Y=E,it=P,O=N,R=X,j=H,ft=B,nt=L)),ct===0)return null;let Mt=U/ct,bt=Y/ct,Et=1/ct,Wt=it-Mt*J,ae=O-bt*J,_t=R-Mt*gt,Ot=j-bt*gt,Gt=ft-Mt*Rt,$t=nt-bt*Rt,Nt=Gt*Ot-$t*_t,w=Wt*$t-ae*Gt,qt=_t*ae-Ot*Wt;if(f){if(Nt<0||w<0||qt<0)return null}else if((Nt<0||w<0||qt<0)&&(Nt>0||w>0||qt>0))return null;let jt=Nt+w+qt;if(jt===0)return null;let ht=Et*(Nt*J+w*gt+qt*Rt);return(jt>0?ht<0:ht>0)?null:this.at(ht/jt,M)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rl=new Me,Ii=new nr,Kr=new ni,Cl=new ot,jr=new ot,ta=new ot,ea=new ot,p0=new ot,na=new ot,Pl=new ot,ia=new ot,Ie=class extends nn{constructor(t=new un,n=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let f=n[o[0]];if(f!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let M=0,y=f.length;M<y;M++){let b=f[M].name||String(M);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=M}}}}getVertexPosition(t,n){let o=this.geometry,f=o.attributes.position,M=o.morphAttributes.position,y=o.morphTargetsRelative;n.fromBufferAttribute(f,t);let b=this.morphTargetInfluences;if(M&&b){na.set(0,0,0);for(let E=0,A=M.length;E<A;E++){let C=b[E],N=M[E];C!==0&&(p0.fromBufferAttribute(N,t),y?na.addScaledVector(p0,C):na.addScaledVector(p0.sub(n),C))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,f=this.material,M=this.matrixWorld;f!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Kr.copy(o.boundingSphere),Kr.applyMatrix4(M),Ii.copy(t.ray).recast(t.near),!(Kr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Kr,Cl)===null||Ii.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Rl.copy(M).invert(),Ii.copy(t.ray).applyMatrix4(Rl),!(o.boundingBox!==null&&Ii.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(t,n,Ii)))}_computeIntersections(t,n,o){let f,M=this.geometry,y=this.material,b=M.index,E=M.attributes.position,A=M.attributes.uv,C=M.attributes.uv1,N=M.attributes.normal,P=M.groups,k=M.drawRange;if(b!==null)if(Array.isArray(y))for(let H=0,X=P.length;H<X;H++){let D=P[H],L=y[D.materialIndex],B=Math.max(D.start,k.start),q=Math.min(b.count,Math.min(D.start+D.count,k.start+k.count));for(let Z=B,et=q;Z<et;Z+=3){let K=b.getX(Z),U=b.getX(Z+1),Y=b.getX(Z+2);f=sa(this,L,t,o,A,C,N,K,U,Y),f&&(f.faceIndex=Math.floor(Z/3),f.face.materialIndex=D.materialIndex,n.push(f))}}else{let H=Math.max(0,k.start),X=Math.min(b.count,k.start+k.count);for(let D=H,L=X;D<L;D+=3){let B=b.getX(D),q=b.getX(D+1),Z=b.getX(D+2);f=sa(this,y,t,o,A,C,N,B,q,Z),f&&(f.faceIndex=Math.floor(D/3),n.push(f))}}else if(E!==void 0)if(Array.isArray(y))for(let H=0,X=P.length;H<X;H++){let D=P[H],L=y[D.materialIndex],B=Math.max(D.start,k.start),q=Math.min(E.count,Math.min(D.start+D.count,k.start+k.count));for(let Z=B,et=q;Z<et;Z+=3){let K=Z,U=Z+1,Y=Z+2;f=sa(this,L,t,o,A,C,N,K,U,Y),f&&(f.faceIndex=Math.floor(Z/3),f.face.materialIndex=D.materialIndex,n.push(f))}}else{let H=Math.max(0,k.start),X=Math.min(E.count,k.start+k.count);for(let D=H,L=X;D<L;D+=3){let B=D,q=D+1,Z=D+2;f=sa(this,y,t,o,A,C,N,B,q,Z),f&&(f.faceIndex=Math.floor(D/3),n.push(f))}}}};function Jh(h,t,n,o,f,M,y,b){let E;if(t.side===on?E=o.intersectTriangle(y,M,f,!0,b):E=o.intersectTriangle(f,M,y,t.side===Si,b),E===null)return null;ia.copy(b),ia.applyMatrix4(h.matrixWorld);let A=n.ray.origin.distanceTo(ia);return A<n.near||A>n.far?null:{distance:A,point:ia.clone(),object:h}}function sa(h,t,n,o,f,M,y,b,E,A){h.getVertexPosition(b,jr),h.getVertexPosition(E,ta),h.getVertexPosition(A,ea);let C=Jh(h,t,n,o,jr,ta,ea,Pl);if(C){let N=new ot;gi.getBarycoord(Pl,jr,ta,ea,N),f&&(C.uv=gi.getInterpolatedAttribute(f,b,E,A,N,new Kt)),M&&(C.uv1=gi.getInterpolatedAttribute(M,b,E,A,N,new Kt)),y&&(C.normal=gi.getInterpolatedAttribute(y,b,E,A,N,new ot),C.normal.dot(o.direction)>0&&C.normal.multiplyScalar(-1));let P={a:b,b:E,c:A,normal:new ot,materialIndex:0};gi.getNormal(jr,ta,ea,P.normal),C.face=P,C.barycoord=N}return C}var Mi=class extends en{constructor(t=null,n=1,o=1,f,M,y,b,E,A=Ye,C=Ye,N,P){super(null,y,b,E,A,C,f,M,N,P),this.isDataTexture=!0,this.image={data:t,width:n,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends gn{constructor(t,n,o,f=1){super(t,n,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=f}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new Me,Il=new Me,ra=[],Fl=new zn,$h=new Me,Gs=new Ie,qs=new ni,ki=class extends Ie{constructor(t,n,o){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(o*16),16),this.instanceColor=null,this.morphTexture=null,this.count=o,this.boundingBox=null,this.boundingSphere=null;for(let f=0;f<o;f++)this.setMatrixAt(f,$h)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,ns),Fl.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Fl)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,ns),qs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(qs)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let o=n.morphTargetInfluences,f=this.morphTexture.source.data.data,M=o.length+1,y=t*M+1;for(let b=0;b<o.length;b++)o[b]=f[y+b]}raycast(t,n){let o=this.matrixWorld,f=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(o),t.ray.intersectsSphere(qs)!==!1))for(let M=0;M<f;M++){this.getMatrixAt(M,ns),Il.multiplyMatrices(o,ns),Gs.matrixWorld=Il,Gs.raycast(t,ra);for(let y=0,b=ra.length;y<b;y++){let E=ra[y];E.instanceId=M,E.object=this,n.push(E)}ra.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let o=n.morphTargetInfluences,f=o.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(f*this.count),f,this.count,$a,En));let M=this.morphTexture.source.data.data,y=0;for(let A=0;A<o.length;A++)y+=o[A];let b=this.geometry.morphTargetsRelative?1:1-y,E=f*t;return M[E]=b,M.set(o,E+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fi=new ni,Kh=new Kt(.5,.5),aa=new ot,_i=class{constructor(t=new In,n=new In,o=new In,f=new In,M=new In,y=new In){this.planes=[t,n,o,f,M,y]}set(t,n,o,f,M,y){let b=this.planes;return b[0].copy(t),b[1].copy(n),b[2].copy(o),b[3].copy(f),b[4].copy(M),b[5].copy(y),this}copy(t){let n=this.planes;for(let o=0;o<6;o++)n[o].copy(t.planes[o]);return this}setFromProjectionMatrix(t,n=Sn,o=!1){let f=this.planes,M=t.elements,y=M[0],b=M[1],E=M[2],A=M[3],C=M[4],N=M[5],P=M[6],k=M[7],H=M[8],X=M[9],D=M[10],L=M[11],B=M[12],q=M[13],Z=M[14],et=M[15];if(f[0].setComponents(A-y,k-C,L-H,et-B).normalize(),f[1].setComponents(A+y,k+C,L+H,et+B).normalize(),f[2].setComponents(A+b,k+N,L+X,et+q).normalize(),f[3].setComponents(A-b,k-N,L-X,et-q).normalize(),o)f[4].setComponents(E,P,D,Z).normalize(),f[5].setComponents(A-E,k-P,L-D,et-Z).normalize();else if(f[4].setComponents(A-E,k-P,L-D,et-Z).normalize(),n===Sn)f[5].setComponents(A+E,k+P,L+D,et+Z).normalize();else if(n===cs)f[5].setComponents(E,P,D,Z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Fi.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);let n=Kh.distanceTo(t.center);return Fi.radius=.7071067811865476+n,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let n=this.planes,o=t.center,f=-t.radius;for(let M=0;M<6;M++)if(n[M].distanceToPoint(o)<f)return!1;return!0}intersectsBox(t){let n=this.planes;for(let o=0;o<6;o++){let f=n[o];if(aa.x=f.normal.x>0?t.max.x:t.min.x,aa.y=f.normal.y>0?t.max.y:t.min.y,aa.z=f.normal.z>0?t.max.z:t.min.z,f.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let o=0;o<6;o++)if(n[o].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kl=new Me,Ra=class h{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,o=this._frustums;for(let f=0;f<n.length;f++){let M=n[f];kl.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),o[f]===void 0&&(o[f]=new _i),o[f].setFromProjectionMatrix(kl,M.coordinateSystem,M.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,o=t._frustums;for(let f=0;f<t._count;f++)n[f]===void 0&&(n[f]=new _i),n[f].copy(o[f]);return this._count=t._count,this}clone(){return new h().copy(this)}};var gs=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ll=new Me,y0=new nr,oa=new ni,la=new ot,sr=class extends nn{constructor(t=new un,n=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,f=this.matrixWorld,M=t.params.Points.threshold,y=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),oa.copy(o.boundingSphere),oa.applyMatrix4(f),oa.radius+=M,t.ray.intersectsSphere(oa)===!1)return;Ll.copy(f).invert(),y0.copy(t.ray).applyMatrix4(Ll);let b=M/((this.scale.x+this.scale.y+this.scale.z)/3),E=b*b,A=o.index,N=o.attributes.position;if(A!==null){let P=Math.max(0,y.start),k=Math.min(A.count,y.start+y.count);for(let H=P,X=k;H<X;H++){let D=A.getX(H);la.fromBufferAttribute(N,D),Nl(la,D,E,f,t,n,this)}}else{let P=Math.max(0,y.start),k=Math.min(N.count,y.start+y.count);for(let H=P,X=k;H<X;H++)la.fromBufferAttribute(N,H),Nl(la,H,E,f,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let f=n[o[0]];if(f!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let M=0,y=f.length;M<y;M++){let b=f[M].name||String(M);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=M}}}}};function Nl(h,t,n,o,f,M,y){let b=y0.distanceSqToPoint(h);if(b<n){let E=new ot;y0.closestPointToPoint(h,E),E.applyMatrix4(o);let A=f.ray.origin.distanceTo(E);if(A<f.near||A>f.far)return;M.push({distance:A,distanceToRay:Math.sqrt(b),point:E,index:t,face:null,faceIndex:null,barycoord:null,object:y})}}var rr=class extends en{constructor(t=[],n=Bi,o,f,M,y,b,E,A,C){super(t,n,o,f,M,y,b,E,A,C),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends en{constructor(t,n,o,f,M,y,b,E,A){super(t,n,o,f,M,y,b,E,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends en{constructor(t,n,o=kn,f,M,y,b=Ye,E=Ye,A,C=ei,N=1){if(C!==ei&&C!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let P={width:t,height:n,depth:N};super(P,f,M,y,b,E,C,o,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},ar=class extends si{constructor(t,n=kn,o=Bi,f,M,y=Ye,b=Ye,E,A=ei){let C={width:t,height:t,depth:1},N=[C,C,C,C,C,C];super(t,t,n,o,f,M,y,b,E,A),this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},or=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class h extends un{constructor(t=1,n=1,o=1,f=1,M=1,y=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:o,widthSegments:f,heightSegments:M,depthSegments:y};let b=this;f=Math.floor(f),M=Math.floor(M),y=Math.floor(y);let E=[],A=[],C=[],N=[],P=0,k=0;H("z","y","x",-1,-1,o,n,t,y,M,0),H("z","y","x",1,-1,o,n,-t,y,M,1),H("x","z","y",1,1,t,o,n,f,y,2),H("x","z","y",1,-1,t,o,-n,f,y,3),H("x","y","z",1,-1,t,n,o,f,M,4),H("x","y","z",-1,-1,t,n,-o,f,M,5),this.setIndex(E),this.setAttribute("position",new Xe(A,3)),this.setAttribute("normal",new Xe(C,3)),this.setAttribute("uv",new Xe(N,2));function H(X,D,L,B,q,Z,et,K,U,Y,ct){let it=Z/U,O=et/Y,J=Z/2,R=et/2,j=K/2,gt=U+1,ft=Y+1,nt=0,Rt=0,Mt=new ot;for(let bt=0;bt<ft;bt++){let Et=bt*O-R;for(let Wt=0;Wt<gt;Wt++){let ae=Wt*it-J;Mt[X]=ae*B,Mt[D]=Et*q,Mt[L]=j,A.push(Mt.x,Mt.y,Mt.z),Mt[X]=0,Mt[D]=0,Mt[L]=K>0?1:-1,C.push(Mt.x,Mt.y,Mt.z),N.push(Wt/U),N.push(1-bt/Y),nt+=1}}for(let bt=0;bt<Y;bt++)for(let Et=0;Et<U;Et++){let Wt=P+Et+gt*bt,ae=P+Et+gt*(bt+1),_t=P+(Et+1)+gt*(bt+1),Ot=P+(Et+1)+gt*bt;E.push(Wt,ae,Ot),E.push(ae,_t,Ot),Rt+=6}b.addGroup(k,Rt,ct),k+=Rt,P+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ca=class h extends un{constructor(t=[],n=[],o=1,f=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:o,detail:f};let M=[],y=[];b(f),A(o),C(),this.setAttribute("position",new Xe(M,3)),this.setAttribute("normal",new Xe(M.slice(),3)),this.setAttribute("uv",new Xe(y,2)),f===0?this.computeVertexNormals():this.normalizeNormals();function b(B){let q=new ot,Z=new ot,et=new ot;for(let K=0;K<n.length;K+=3)k(n[K+0],q),k(n[K+1],Z),k(n[K+2],et),E(q,Z,et,B)}function E(B,q,Z,et){let K=et+1,U=[];for(let Y=0;Y<=K;Y++){U[Y]=[];let ct=B.clone().lerp(Z,Y/K),it=q.clone().lerp(Z,Y/K),O=K-Y;for(let J=0;J<=O;J++)J===0&&Y===K?U[Y][J]=ct:U[Y][J]=ct.clone().lerp(it,J/O)}for(let Y=0;Y<K;Y++)for(let ct=0;ct<2*(K-Y)-1;ct++){let it=Math.floor(ct/2);ct%2===0?(P(U[Y][it+1]),P(U[Y+1][it]),P(U[Y][it])):(P(U[Y][it+1]),P(U[Y+1][it+1]),P(U[Y+1][it]))}}function A(B){let q=new ot;for(let Z=0;Z<M.length;Z+=3)q.x=M[Z+0],q.y=M[Z+1],q.z=M[Z+2],q.normalize().multiplyScalar(B),M[Z+0]=q.x,M[Z+1]=q.y,M[Z+2]=q.z}function C(){let B=new ot;for(let q=0;q<M.length;q+=3){B.x=M[q+0],B.y=M[q+1],B.z=M[q+2];let Z=D(B)/2/Math.PI+.5,et=L(B)/Math.PI+.5;y.push(Z,1-et)}H(),N()}function N(){for(let B=0;B<y.length;B+=6){let q=y[B+0],Z=y[B+2],et=y[B+4],K=Math.max(q,Z,et),U=Math.min(q,Z,et);K>.9&&U<.1&&(q<.2&&(y[B+0]+=1),Z<.2&&(y[B+2]+=1),et<.2&&(y[B+4]+=1))}}function P(B){M.push(B.x,B.y,B.z)}function k(B,q){let Z=B*3;q.x=t[Z+0],q.y=t[Z+1],q.z=t[Z+2]}function H(){let B=new ot,q=new ot,Z=new ot,et=new ot,K=new Kt,U=new Kt,Y=new Kt;for(let ct=0,it=0;ct<M.length;ct+=9,it+=6){B.set(M[ct+0],M[ct+1],M[ct+2]),q.set(M[ct+3],M[ct+4],M[ct+5]),Z.set(M[ct+6],M[ct+7],M[ct+8]),K.set(y[it+0],y[it+1]),U.set(y[it+2],y[it+3]),Y.set(y[it+4],y[it+5]),et.copy(B).add(q).add(Z).divideScalar(3);let O=D(et);X(K,it+0,B,O),X(U,it+2,q,O),X(Y,it+4,Z,O)}}function X(B,q,Z,et){et<0&&B.x===1&&(y[q]=B.x-1),Z.x===0&&Z.z===0&&(y[q]=et/2/Math.PI+.5)}function D(B){return Math.atan2(B.z,-B.x)}function L(B){return Math.atan2(-B.y,Math.sqrt(B.x*B.x+B.z*B.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.vertices,t.indices,t.radius,t.detail)}};var lr=class h extends Ca{constructor(t=1,n=0){let o=(1+Math.sqrt(5))/2,f=[-1,o,0,1,o,0,-1,-o,0,1,-o,0,0,-1,o,0,1,o,0,-1,-o,0,1,-o,o,0,-1,o,0,1,-o,0,-1,-o,0,1],M=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(f,M,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new h(t.radius,t.detail)}};var An=class h extends un{constructor(t=1,n=1,o=1,f=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:o,heightSegments:f};let M=t/2,y=n/2,b=Math.floor(o),E=Math.floor(f),A=b+1,C=E+1,N=t/b,P=n/E,k=[],H=[],X=[],D=[];for(let L=0;L<C;L++){let B=L*P-y;for(let q=0;q<A;q++){let Z=q*N-M;H.push(Z,-B,0),X.push(0,0,1),D.push(q/b),D.push(1-L/E)}}for(let L=0;L<E;L++)for(let B=0;B<b;B++){let q=B+A*L,Z=B+A*(L+1),et=B+1+A*(L+1),K=B+1+A*L;k.push(q,Z,K),k.push(Z,et,K)}this.setIndex(k),this.setAttribute("position",new Xe(H,3)),this.setAttribute("normal",new Xe(X,3)),this.setAttribute("uv",new Xe(D,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.width,t.height,t.widthSegments,t.heightSegments)}};function Hi(h){let t={};for(let n in h){t[n]={};for(let o in h[n]){let f=h[n][o];if(Dl(f))f.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][o]=null):t[n][o]=f.clone();else if(Array.isArray(f))if(Dl(f[0])){let M=[];for(let y=0,b=f.length;y<b;y++)M[y]=f[y].clone();t[n][o]=M}else t[n][o]=f.slice();else t[n][o]=f}}return t}function sn(h){let t={};for(let n=0;n<h.length;n++){let o=Hi(h[n]);for(let f in o)t[f]=o[f]}return t}function Dl(h){return h&&(h.isColor||h.isMatrix3||h.isMatrix4||h.isVector2||h.isVector3||h.isVector4||h.isTexture||h.isQuaternion)}function jh(h){let t=[];for(let n=0;n<h.length;n++)t.push(h[n].clone());return t}function X0(h){let t=h.getRenderTarget();return t===null?h.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var ci={clone:Hi,merge:sn},tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let f in this.uniforms){let y=this.uniforms[f].value;y&&y.isTexture?n.uniforms[f]={type:"t",value:y.toJSON(t).uuid}:y&&y.isColor?n.uniforms[f]={type:"c",value:y.getHex()}:y&&y.isVector2?n.uniforms[f]={type:"v2",value:y.toArray()}:y&&y.isVector3?n.uniforms[f]={type:"v3",value:y.toArray()}:y&&y.isVector4?n.uniforms[f]={type:"v4",value:y.toArray()}:y&&y.isMatrix3?n.uniforms[f]={type:"m3",value:y.toArray()}:y&&y.isMatrix4?n.uniforms[f]={type:"m4",value:y.toArray()}:n.uniforms[f]={value:y}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let o={};for(let f in this.extensions)this.extensions[f]===!0&&(o[f]=!0);return Object.keys(o).length>0&&(n.extensions=o),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let o in t.uniforms){let f=t.uniforms[o];switch(this.uniforms[o]={},f.type){case"t":this.uniforms[o].value=n[f.value]||null;break;case"c":this.uniforms[o].value=new Vt().setHex(f.value);break;case"v2":this.uniforms[o].value=new Kt().fromArray(f.value);break;case"v3":this.uniforms[o].value=new ot().fromArray(f.value);break;case"v4":this.uniforms[o].value=new Te().fromArray(f.value);break;case"m3":this.uniforms[o].value=new le().fromArray(f.value);break;case"m4":this.uniforms[o].value=new Me().fromArray(f.value);break;default:this.uniforms[o].value=f.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let o in t.extensions)this.extensions[o]=t.extensions[o];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_s=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pa=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(h,t){return!h||h.constructor===t?h:typeof t.BYTES_PER_ELEMENT=="number"?new t(h):Array.prototype.slice.call(h)}function ca(h){return h!==void 0&&h.inTangents!==void 0&&h.outTangents!==void 0}var xi=class{constructor(t,n,o,f){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=f!==void 0?f:new n.constructor(o),this.sampleValues=n,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,o=this._cachedIndex,f=n[o],M=n[o-1];n:{t:{let y;e:{i:if(!(t<f)){for(let b=o+2;;){if(f===void 0){if(t<M)break i;return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===b)break;if(M=f,f=n[++o],t<f)break t}y=n.length;break e}if(!(t>=M)){let b=n[1];t<b&&(o=2,M=b);for(let E=o-2;;){if(M===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===E)break;if(f=M,M=n[--o-1],t>=M)break t}y=o,o=0;break e}break n}for(;o<y;){let b=o+y>>>1;t<n[b]?y=b:o=b+1}if(f=n[o],M=n[o-1],M===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(f===void 0)return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,M,f)}return this.interpolate_(o,M,t,f)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,o=this.sampleValues,f=this.valueSize,M=t*f;for(let y=0;y!==f;++y)n[y]=o[M+y];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends xi{constructor(t,n,o,f){super(t,n,o,f),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M0,endingEnd:M0}}intervalChanged_(t,n,o){let f=this.parameterPositions,M=t-2,y=t+1,b=f[M],E=f[y];if(b===void 0)switch(this.getSettings_().endingStart){case _0:M=t,b=2*n-o;break;case x0:M=f.length-2,b=n+f[M]-f[M+1];break;default:M=t,b=o}if(E===void 0)switch(this.getSettings_().endingEnd){case _0:y=t,E=2*o-n;break;case x0:y=1,E=o+f[1]-f[0];break;default:y=t-1,E=n}let A=(o-n)*.5,C=this.valueSize;this._weightPrev=A/(n-b),this._weightNext=A/(E-o),this._offsetPrev=M*C,this._offsetNext=y*C}interpolate_(t,n,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=t*b,A=E-b,C=this._offsetPrev,N=this._offsetNext,P=this._weightPrev,k=this._weightNext,H=(o-n)/(f-n),X=H*H,D=X*H,L=-P*D+2*P*X-P*H,B=(1+P)*D+(-1.5-2*P)*X+(-.5+P)*H+1,q=(-1-k)*D+(1.5+k)*X+.5*H,Z=k*D-k*X;for(let et=0;et!==b;++et)M[et]=L*y[C+et]+B*y[A+et]+q*y[E+et]+Z*y[N+et];return M}},ka=class extends xi{constructor(t,n,o,f){super(t,n,o,f)}interpolate_(t,n,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=t*b,A=E-b,C=(o-n)/(f-n),N=1-C;for(let P=0;P!==b;++P)M[P]=y[A+P]*N+y[E+P]*C;return M}},La=class extends xi{constructor(t,n,o,f){super(t,n,o,f)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends xi{interpolate_(t,n,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=t*b,A=E-b,C=this.inTangents,N=this.outTangents;if(!C||!N){let H=(o-n)/(f-n),X=1-H;for(let D=0;D!==b;++D)M[D]=y[A+D]*X+y[E+D]*H;return M}let P=b*2,k=t-1;for(let H=0;H!==b;++H){let X=y[A+H],D=y[E+H],L=k*P+H*2,B=N[L],q=N[L+1],Z=t*P+H*2,et=C[Z],K=C[Z+1],U=iu(o,n,B,et,f);M[H]=Pc(U,X,q,K,D)}return M}};function Pc(h,t,n,o,f){let M=1-h;return M*M*M*t+3*M*M*h*n+3*M*h*h*o+h*h*h*f}function nu(h,t,n,o,f){let M=1-h;return 3*M*M*(n-t)+6*M*h*(o-n)+3*h*h*(f-o)}function iu(h,t,n,o,f){let M=(h-t)/(f-t);for(let y=0;y<8;y++){let b=Pc(M,t,n,o,f)-h;if(Math.abs(b)<1e-10)break;let E=nu(M,t,n,o,f);if(Math.abs(E)<1e-10)break;M=Math.max(0,Math.min(1,M-b/E))}return M}var Mn=class{constructor(t,n,o,f){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(n,this.TimeBufferType),this.values=is(o,this.ValueBufferType),this.setInterpolation(f||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,o;if(n.toJSON!==this.toJSON)o=n.toJSON(t);else{o={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let f=t.getInterpolation();f!==t.DefaultInterpolation&&(o.interpolation=f),ca(t.settings)&&(o.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return o.type=t.ValueTypeName,o}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Zs:n=this.InterpolantFactoryMethodDiscrete;break;case Aa:n=this.InterpolantFactoryMethodLinear;break;case fa:n=this.InterpolantFactoryMethodSmooth;break;case g0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(o);return ee("KeyframeTrack:",o),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return g0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let o=0,f=n.length;o!==f;++o)n[o]+=t;ca(this.settings)&&(Ul(this.settings.inTangents,t),Ul(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let o=0,f=n.length;o!==f;++o)n[o]*=t;ca(this.settings)&&(Ol(this.settings.inTangents,t),Ol(this.settings.outTangents,t))}return this}trim(t,n){let o=this.times,f=o.length,M=0,y=f-1;for(;M!==f&&o[M]<t;)++M;for(;y!==-1&&o[y]>n;)--y;if(++y,M!==0||y!==f){M>=y&&(y=Math.max(y,1),M=y-1);let b=this.getValueSize();this.times=o.slice(M,y),this.values=this.values.slice(M*b,y*b)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let o=this.times,f=this.values,M=o.length;M===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let y=null;for(let b=0;b!==M;b++){let E=o[b];if(typeof E=="number"&&isNaN(E)){oe("KeyframeTrack: Time is not a valid number.",this,b,E),t=!1;break}if(y!==null&&y>E){oe("KeyframeTrack: Out of order keys.",this,b,E,y),t=!1;break}y=E}if(f!==void 0&&_h(f))for(let b=0,E=f.length;b!==E;++b){let A=f[b];if(isNaN(A)){oe("KeyframeTrack: Value is not a valid number.",this,b,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),o=this.getValueSize(),f=this.getInterpolation()===fa,M=t.length-1,y=1;for(let b=1;b<M;++b){let E=!1,A=t[b],C=t[b+1];if(A!==C&&(b!==1||A!==t[0]))if(f)E=!0;else{let N=b*o,P=N-o,k=N+o;for(let H=0;H!==o;++H){let X=n[N+H];if(X!==n[P+H]||X!==n[k+H]){E=!0;break}}}if(E){if(b!==y){t[y]=t[b];let N=b*o,P=y*o;for(let k=0;k!==o;++k)n[P+k]=n[N+k]}++y}}if(M>0){t[y]=t[M];for(let b=M*o,E=y*o,A=0;A!==o;++A)n[E+A]=n[b+A];++y}return y!==t.length?(this.times=t.slice(0,y),this.values=n.slice(0,y*o)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),o=this.constructor,f=new o(this.name,t,n);return f.createInterpolant=this.createInterpolant,ca(this.settings)&&(f.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),f}};function Ul(h,t){for(let n=0,o=h.length;n!==o;n+=2)h[n]+=t}function Ol(h,t){for(let n=0,o=h.length;n!==o;n+=2)h[n]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Aa;var yi=class extends Mn{constructor(t,n,o){super(t,n,o)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Zs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Mn{constructor(t,n,o,f){super(t,n,o,f)}};Da.prototype.ValueTypeName="color";var Ua=class extends Mn{constructor(t,n,o,f){super(t,n,o,f)}};Ua.prototype.ValueTypeName="number";var Oa=class extends xi{constructor(t,n,o,f){super(t,n,o,f)}interpolate_(t,n,o,f){let M=this.resultBuffer,y=this.sampleValues,b=this.valueSize,E=(o-n)/(f-n),A=t*b;for(let C=A+b;A!==C;A+=4)Ee.slerpFlat(M,0,y,A-b,y,A,E);return M}},cr=class extends Mn{constructor(t,n,o,f){super(t,n,o,f)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Mn{constructor(t,n,o){super(t,n,o)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Zs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Mn{constructor(t,n,o,f){super(t,n,o,f)}};Ba.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(h,t){this.enabled!==!1&&(Bl(h)||(this.files[h]=t))},get:function(h){if(this.enabled!==!1&&!Bl(h))return this.files[h]},remove:function(h){delete this.files[h]},clear:function(){this.files={}}};function Bl(h){try{let t=h.slice(h.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var za=class{constructor(t,n,o){let f=this,M=!1,y=0,b=0,E,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=o,this._abortController=null,this.itemStart=function(C){b++,M===!1&&f.onStart!==void 0&&f.onStart(C,y,b),M=!0},this.itemEnd=function(C){y++,f.onProgress!==void 0&&f.onProgress(C,y,b),y===b&&(M=!1,f.onLoad!==void 0&&f.onLoad())},this.itemError=function(C){f.onError!==void 0&&f.onError(C)},this.resolveURL=function(C){return C=C.normalize("NFC"),E?E(C):C},this.setURLModifier=function(C){return E=C,this},this.addHandler=function(C,N){return A.push(C,N),this},this.removeHandler=function(C){let N=A.indexOf(C);return N!==-1&&A.splice(N,2),this},this.getHandler=function(C){for(let N=0,P=A.length;N<P;N+=2){let k=A[N],H=A[N+1];if(k.global&&(k.lastIndex=0),k.test(C))return H}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ic=new za,xs=class{constructor(t){this.manager=t!==void 0?t:Ic,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let o=this;return new Promise(function(f,M){o.load(t,f,n,M)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=new WeakMap,Ha=class extends xs{constructor(t){super(t)}load(t,n,o,f){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let M=this,y=pa.get(`image:${t}`);if(y!==void 0){if(y.complete===!0)M.manager.itemStart(t),setTimeout(function(){n&&n(y),M.manager.itemEnd(t)},0);else{let N=ss.get(y);N===void 0&&(N=[],ss.set(y,N)),N.push({onLoad:n,onError:f})}return y}let b=hs("img");function E(){C(),n&&n(this);let N=ss.get(this)||[];for(let P=0;P<N.length;P++){let k=N[P];k.onLoad&&k.onLoad(this)}ss.delete(this),M.manager.itemEnd(t)}function A(N){C(),f&&f(N),pa.remove(`image:${t}`);let P=ss.get(this)||[];for(let k=0;k<P.length;k++){let H=P[k];H.onError&&H.onError(N)}ss.delete(this),M.manager.itemError(t),M.manager.itemEnd(t)}function C(){b.removeEventListener("load",E,!1),b.removeEventListener("error",A,!1)}return b.addEventListener("load",E,!1),b.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(b.crossOrigin=this.crossOrigin),pa.add(`image:${t}`,b),M.manager.itemStart(t),b.fetchPriority=this.priority,b.src=t,b}};var hr=class extends xs{constructor(t){super(t)}load(t,n,o,f){let M=new en,y=new Ha(this.manager);return y.setPriority(this.priority),y.setCache(this.cache),y.setCrossOrigin(this.crossOrigin),y.setPath(this.path),y.load(t,function(b){M.image=b,M.needsUpdate=!0,n!==void 0&&n(M)},o,f),M}},Va=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var m0=new Me,zl=new ot,Hl=new ot,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;zl.setFromMatrixPosition(t.matrixWorld),n.position.copy(zl),Hl.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Hl),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,o,f){m0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o.setFromProjectionMatrix(m0,t.coordinateSystem,t.reversedDepth);let M=this._frameExtents,y=f?f.z/M.x:1,b=f?f.w/M.y:1,E=f?f.x/M.x:0,A=f?f.y/M.y:0;t.coordinateSystem===cs||t.reversedDepth?n.set(.5*y,0,0,.5*y+E,0,.5*b,0,.5*b+A,0,0,1,0,0,0,0,1):n.set(.5*y,0,0,.5*y+E,0,.5*b,0,.5*b+A,0,0,.5,.5,0,0,0,1),n.multiply(m0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new ot,ua=new Ee,Un=new ot,ur=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Un.set(1,1,1)).invert()}updateWorldMatrix(t,n,o=!1){super.updateWorldMatrix(t,n,o),this.matrixWorld.decompose(ha,ua,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mi=new ot,Vl=new Kt,Gl=new Kt,tn=class extends ur{constructor(t=50,n=1,o=.1,f=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=o,this.far=f,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,o){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,n){return this.getViewBounds(t,Vl,Gl),n.subVectors(Gl,Vl)}setViewOffset(t,n,o,f,M,y){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=f,this.view.width=M,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Xs*.5*this.fov)/this.zoom,o=2*n,f=this.aspect*o,M=-.5*f,y=this.view;if(this.view!==null&&this.view.enabled){let E=y.fullWidth,A=y.fullHeight;M+=y.offsetX*f/E,n-=y.offsetY*o/A,f*=y.width/E,o*=y.height/A}let b=this.filmOffset;b!==0&&(M+=t*b/this.getFilmWidth()),this.projectionMatrix.makePerspective(M,M+f,n,n-o,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Ni=class extends ur{constructor(t=-1,n=1,o=1,f=-1,M=.1,y=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=o,this.bottom=f,this.near=M,this.far=y,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,o,f,M,y){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=f,this.view.width=M,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,f=(this.top+this.bottom)/2,M=o-t,y=o+t,b=f+n,E=f-n;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,C=(this.top-this.bottom)/this.view.fullHeight/this.zoom;M+=A*this.view.offsetX,y=M+A*this.view.width,b-=C*this.view.offsetY,E=b-C*this.view.height}this.projectionMatrix.makeOrthographic(M,y,b,E,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},v0=class extends Ga{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends Va{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new v0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var rs=-90,as=1,vs=class extends nn{constructor(t,n,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let f=new tn(rs,as,t,n);f.layers=this.layers,this.add(f);let M=new tn(rs,as,t,n);M.layers=this.layers,this.add(M);let y=new tn(rs,as,t,n);y.layers=this.layers,this.add(y);let b=new tn(rs,as,t,n);b.layers=this.layers,this.add(b);let E=new tn(rs,as,t,n);E.layers=this.layers,this.add(E);let A=new tn(rs,as,t,n);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[o,f,M,y,b,E]=n;for(let A of n)this.remove(A);if(t===Sn)o.up.set(0,1,0),o.lookAt(1,0,0),f.up.set(0,1,0),f.lookAt(-1,0,0),M.up.set(0,0,-1),M.lookAt(0,1,0),y.up.set(0,0,1),y.lookAt(0,-1,0),b.up.set(0,1,0),b.lookAt(0,0,1),E.up.set(0,1,0),E.lookAt(0,0,-1);else if(t===cs)o.up.set(0,-1,0),o.lookAt(-1,0,0),f.up.set(0,-1,0),f.lookAt(1,0,0),M.up.set(0,0,1),M.lookAt(0,1,0),y.up.set(0,0,-1),y.lookAt(0,-1,0),b.up.set(0,-1,0),b.lookAt(0,0,1),E.up.set(0,-1,0),E.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of n)this.add(A),A.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:f}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[M,y,b,E,A,C]=this.children,N=t.getRenderTarget(),P=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),H=t.xr.enabled;t.xr.enabled=!1;let X=o.texture.mipmapsAutoUpdate;o.texture.mipmapsAutoUpdate=!1;let D=!1;t.isWebGLRenderer===!0?D=t.state.buffers.depth.getReversed():D=t.reversedDepthBuffer,t.setRenderTarget(o,0,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,M),t.setRenderTarget(o,1,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,y),t.setRenderTarget(o,2,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,b),t.setRenderTarget(o,3,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,E),t.setRenderTarget(o,4,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,A),o.texture.mipmapsAutoUpdate=X,t.setRenderTarget(o,5,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,C),t.setRenderTarget(N,P,k),t.xr.enabled=H,o.texture.needsPMREMUpdate=!0}},qa=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=su.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function su(){this._document.hidden===!1&&this.reset()}var Y0="\\[\\]\\.:\\/",ru=new RegExp("["+Y0+"]","g"),Z0="[^"+Y0+"]",au="[^"+Y0.replace("\\.","")+"]",ou=/((?:WC+[\/:])*)/.source.replace("WC",Z0),lu=/(WCOD+)?/.source.replace("WCOD",au),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Z0),hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Z0),uu=new RegExp("^"+ou+lu+cu+hu+"$"),fu=["material","materials","bones","map"],S0=class{constructor(t,n,o){let f=o||Ae.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,f)}getValue(t,n){this.bind();let o=this._targetGroup.nCachedObjects_,f=this._bindings[o];f!==void 0&&f.getValue(t,n)}setValue(t,n){let o=this._bindings;for(let f=this._targetGroup.nCachedObjects_,M=o.length;f!==M;++f)o[f].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].unbind()}},Ae=class h{constructor(t,n,o){this.path=n,this.parsedPath=o||h.parseTrackName(n),this.node=h.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,o){return t&&t.isAnimationObjectGroup?new h.Composite(t,n,o):new h(t,n,o)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ru,"")}static parseTrackName(t){let n=uu.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let o={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},f=o.nodeName&&o.nodeName.lastIndexOf(".");if(f!==void 0&&f!==-1){let M=o.nodeName.substring(f+1);fu.indexOf(M)!==-1&&(o.nodeName=o.nodeName.substring(0,f),o.objectName=M)}if(o.propertyName===null||o.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return o}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let o=t.skeleton.getBoneByName(n);if(o!==void 0)return o}if(t.children){let o=function(M){for(let y=0;y<M.length;y++){let b=M[y];if(b.name===n||b.uuid===n)return b;let E=o(b.children);if(E)return E}return null},f=o(t.children);if(f)return f}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)t[n++]=o[f]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)o[f]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)o[f]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let o=this.resolvedProperty;for(let f=0,M=o.length;f!==M;++f)o[f]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,o=n.objectName,f=n.propertyName,M=n.propertyIndex;if(t||(t=h.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let A=n.objectIndex;switch(o){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let C=0;C<t.length;C++)if(t[C].name===A){A=C;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[o]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[o]}if(A!==void 0){if(t[A]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let y=t[f];if(y===void 0){let A=n.nodeName;oe("PropertyBinding: Trying to update property for track: "+A+"."+f+" but it wasn't found.",t);return}let b=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?b=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(b=this.Versioning.MatrixWorldNeedsUpdate);let E=this.BindingType.Direct;if(M!==void 0){if(f==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[M]!==void 0&&(M=t.morphTargetDictionary[M])}E=this.BindingType.ArrayElement,this.resolvedProperty=y,this.propertyIndex=M}else y.fromArray!==void 0&&y.toArray!==void 0?(E=this.BindingType.HasFromToArray,this.resolvedProperty=y):Array.isArray(y)?(E=this.BindingType.EntireArray,this.resolvedProperty=y):this.propertyName=f;this.getValue=this.GetterByBindingType[E],this.setValue=this.SetterByBindingTypeAndVersioning[E][b]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=S0;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lm=new Float32Array(1);var b0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,o,f){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,o,f)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let o=0;o<4;o++)this.elements[o]=t[o+n];return this}set(t,n,o,f){let M=this.elements;return M[0]=t,M[2]=n,M[1]=o,M[3]=f,this}};function Q0(h,t,n,o){let f=du(o);switch(n){case N0:return h*t;case $a:return h*t/f.components*f.byteLength;case Ka:return h*t/f.components*f.byteLength;case bi:return h*t*2/f.components*f.byteLength;case ja:return h*t*2/f.components*f.byteLength;case D0:return h*t*3/f.components*f.byteLength;case Ln:return h*t*4/f.components*f.byteLength;case to:return h*t*4/f.components*f.byteLength;case vr:case Sr:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*8;case br:case Ar:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(h,16)*Math.max(t,8)/4;case eo:case io:return Math.max(h,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*8;case oo:case Er:case ho:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((h+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((h+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((h+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((h+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((h+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((h+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((h+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((h+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((h+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((h+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((h+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((h+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((h+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((h+11)/12)*Math.floor((t+11)/12)*16;case To:case wo:case Ro:return Math.ceil(h/4)*Math.ceil(t/4)*16;case Co:case Po:return Math.ceil(h/4)*Math.ceil(t/4)*8;case Tr:case Io:return Math.ceil(h/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function du(h){switch(h){case dn:case I0:return{byteLength:1,components:1};case Es:case F0:case He:return{byteLength:2,components:1};case Qa:case Ja:return{byteLength:2,components:4};case kn:case Za:case En:return{byteLength:4,components:1};case k0:case L0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${h}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jc(){let h=null,t=!1,n=null,o=null;function f(M,y){o=h.requestAnimationFrame(f),n(M,y)}return{start:function(){t!==!0&&n!==null&&h!==null&&(o=h.requestAnimationFrame(f),t=!0)},stop:function(){h!==null&&h.cancelAnimationFrame(o),t=!1},setAnimationLoop:function(M){n=M},setContext:function(M){h=M}}}function mu(h){let t=new WeakMap;function n(b,E){let A=b.array,C=b.usage,N=A.byteLength,P=h.createBuffer();h.bindBuffer(E,P),h.bufferData(E,A,C),b.onUploadCallback();let k;if(A instanceof Float32Array)k=h.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)k=h.HALF_FLOAT;else if(A instanceof Uint16Array)b.isFloat16BufferAttribute?k=h.HALF_FLOAT:k=h.UNSIGNED_SHORT;else if(A instanceof Int16Array)k=h.SHORT;else if(A instanceof Uint32Array)k=h.UNSIGNED_INT;else if(A instanceof Int32Array)k=h.INT;else if(A instanceof Int8Array)k=h.BYTE;else if(A instanceof Uint8Array)k=h.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)k=h.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:P,type:k,bytesPerElement:A.BYTES_PER_ELEMENT,version:b.version,size:N}}function o(b,E,A){let C=E.array,N=E.updateRanges;if(h.bindBuffer(A,b),N.length===0)h.bufferSubData(A,0,C);else{N.sort((k,H)=>k.start-H.start);let P=0;for(let k=1;k<N.length;k++){let H=N[P],X=N[k];X.start<=H.start+H.count+1?H.count=Math.max(H.count,X.start+X.count-H.start):(++P,N[P]=X)}N.length=P+1;for(let k=0,H=N.length;k<H;k++){let X=N[k];h.bufferSubData(A,X.start*C.BYTES_PER_ELEMENT,C,X.start,X.count)}E.clearUpdateRanges()}E.onUploadCallback()}function f(b){return b.isInterleavedBufferAttribute&&(b=b.data),t.get(b)}function M(b){b.isInterleavedBufferAttribute&&(b=b.data);let E=t.get(b);E&&(h.deleteBuffer(E.buffer),t.delete(b))}function y(b,E){if(b.isInterleavedBufferAttribute&&(b=b.data),b.isGLBufferAttribute){let C=t.get(b);(!C||C.version<b.version)&&t.set(b,{buffer:b.buffer,type:b.type,bytesPerElement:b.elementSize,version:b.version});return}let A=t.get(b);if(A===void 0)t.set(b,n(b,E));else if(A.version<b.version){if(A.size!==b.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(A.buffer,b,E),A.version=b.version}}return{get:f,remove:M,update:y}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mu=`#ifdef USE_ALPHAHASH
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
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bu=`#define PI 3.141592653589793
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
} // validated`,zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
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
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,pf=`uniform sampler2D dfgLUT;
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
}`,mf=`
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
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
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ed=`float getShadowMask() {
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
}`,nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,id=`#ifdef USE_SKINNING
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
#endif`,sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Md=`uniform sampler2D t2D;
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
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`uniform float backgroundBlurriness;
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`#include <common>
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
}`,bd=`#if DEPTH_PACKING == 3200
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
}`,Ad=`#define DISTANCE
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
}`,Ed=`#define DISTANCE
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`uniform float scale;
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
}`,Cd=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Id=`uniform vec3 diffuse;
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
}`,Fd=`#define LAMBERT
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
}`,kd=`#define LAMBERT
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
}`,Ld=`#define MATCAP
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
}`,Nd=`#define MATCAP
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
}`,Dd=`#define NORMAL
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
}`,Ud=`#define NORMAL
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
}`,Od=`#define PHONG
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
}`,Bd=`#define PHONG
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
}`,zd=`#define STANDARD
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
}`,Hd=`#define STANDARD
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
}`,Vd=`#define TOON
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
}`,Gd=`#define TOON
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
}`,qd=`uniform float size;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Xd=`#include <common>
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
}`,Yd=`uniform vec3 color;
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
}`,Zd=`uniform float rotation;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:gu,alphahash_pars_fragment:Mu,alphamap_fragment:_u,alphamap_pars_fragment:xu,alphatest_fragment:yu,alphatest_pars_fragment:vu,aomap_fragment:Su,aomap_pars_fragment:bu,batching_pars_vertex:Au,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:wu,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Iu,clipping_planes_pars_fragment:Fu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Lu,color_fragment:Nu,color_pars_fragment:Du,color_pars_vertex:Uu,color_vertex:Ou,common:Bu,defaultnormal_vertex:zu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Vu,emissivemap_fragment:Gu,emissivemap_pars_fragment:qu,colorspace_fragment:Wu,colorspace_pars_fragment:Xu,envmap_fragment:Yu,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Qu,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:lf,envmap_vertex:$u,fog_vertex:Ku,fog_pars_vertex:ju,fog_fragment:tf,fog_pars_fragment:ef,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:rf,lights_lambert_pars_fragment:af,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:ff,lights_physical_fragment:df,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:Mf,lightprobes_pars_fragment:_f,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:Sf,map_fragment:bf,map_pars_fragment:Af,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Cf,morphcolor_vertex:Pf,morphnormal_vertex:If,morphtarget_pars_vertex:Ff,morphtarget_vertex:kf,normal_fragment_begin:Lf,normal_fragment_maps:Nf,normal_pars_fragment:Df,normal_pars_vertex:Uf,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Gf,opaque_fragment:qf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:Yf,dithering_fragment:Zf,dithering_pars_fragment:Qf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:jf,shadowmap_vertex:td,shadowmask_pars_fragment:ed,skinbase_vertex:nd,skinning_pars_vertex:id,skinning_vertex:sd,skinnormal_vertex:rd,specularmap_fragment:ad,specularmap_pars_fragment:od,tonemapping_fragment:ld,tonemapping_pars_fragment:cd,transmission_fragment:hd,transmission_pars_fragment:ud,uv_pars_fragment:fd,uv_pars_vertex:dd,uv_vertex:pd,worldpos_vertex:md,background_vert:gd,background_frag:Md,backgroundCube_vert:_d,backgroundCube_frag:xd,cube_vert:yd,cube_frag:vd,depth_vert:Sd,depth_frag:bd,distance_vert:Ad,distance_frag:Ed,equirect_vert:Td,equirect_frag:wd,linedashed_vert:Rd,linedashed_frag:Cd,meshbasic_vert:Pd,meshbasic_frag:Id,meshlambert_vert:Fd,meshlambert_frag:kd,meshmatcap_vert:Ld,meshmatcap_frag:Nd,meshnormal_vert:Dd,meshnormal_frag:Ud,meshphong_vert:Od,meshphong_frag:Bd,meshphysical_vert:zd,meshphysical_frag:Hd,meshtoon_vert:Vd,meshtoon_frag:Gd,points_vert:qd,points_frag:Wd,shadow_vert:Xd,shadow_frag:Yd,sprite_vert:Zd,sprite_frag:Qd},zt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},qn={basic:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:sn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:sn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:sn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:sn([zt.points,zt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:sn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:sn([zt.common,zt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:sn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:sn([zt.sprite,zt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:sn([zt.common,zt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:sn([zt.lights,zt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};qn.physical={uniforms:sn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var ko={r:0,b:0,g:0},Jd=new Me,th=new le;th.set(-1,0,0,0,1,0,0,0,1);function $d(h,t,n,o,f,M){let y=new Vt(0),b=f===!0?0:1,E,A,C=null,N=0,P=null;function k(B){let q=B.isScene===!0?B.background:null;if(q&&q.isTexture){let Z=B.backgroundBlurriness>0;q=t.get(q,Z)}return q}function H(B){let q=!1,Z=k(B);Z===null?D(y,b):Z&&Z.isColor&&(D(Z,1),q=!0);let et=h.xr.getEnvironmentBlendMode();et==="additive"?n.buffers.color.setClear(0,0,0,1,M):et==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,M),(h.autoClear||q)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),h.clear(h.autoClearColor,h.autoClearDepth,h.autoClearStencil))}function X(B,q){let Z=k(q);Z&&Z.isCubeTexture?(A===void 0&&(A=new Ie(new Hn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Hi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(et,K,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(A)),A.material.uniforms.envMap.value=Z,A.material.uniforms.backgroundBlurriness.value=q.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Jd.makeRotationFromEuler(q.backgroundRotation)).transpose(),Z.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(th),A.material.toneMapped=he.getTransfer(Z.colorSpace)!==ge,(C!==Z||N!==Z.version||P!==h.toneMapping)&&(A.material.needsUpdate=!0,C=Z,N=Z.version,P=h.toneMapping),A.layers.enableAll(),B.unshift(A,A.geometry,A.material,0,0,null)):Z&&Z.isTexture&&(E===void 0&&(E=new Ie(new An(2,2),new Fe({name:"BackgroundMaterial",uniforms:Hi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(E)),E.material.uniforms.t2D.value=Z,E.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,E.material.toneMapped=he.getTransfer(Z.colorSpace)!==ge,Z.matrixAutoUpdate===!0&&Z.updateMatrix(),E.material.uniforms.uvTransform.value.copy(Z.matrix),(C!==Z||N!==Z.version||P!==h.toneMapping)&&(E.material.needsUpdate=!0,C=Z,N=Z.version,P=h.toneMapping),E.layers.enableAll(),B.unshift(E,E.geometry,E.material,0,0,null))}function D(B,q){B.getRGB(ko,X0(h)),n.buffers.color.setClear(ko.r,ko.g,ko.b,q,M)}function L(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0)}return{getClearColor:function(){return y},setClearColor:function(B,q=1){y.set(B),b=q,D(y,b)},getClearAlpha:function(){return b},setClearAlpha:function(B){b=B,D(y,b)},render:H,addToRenderList:X,dispose:L}}function Kd(h,t){let n=h.getParameter(h.MAX_VERTEX_ATTRIBS),o={},f=P(null),M=f,y=!1;function b(O,J,R,j,gt){let ft=!1,nt=N(O,j,R,J);M!==nt&&(M=nt,A(M.object)),ft=k(O,j,R,gt),ft&&H(O,j,R,gt),gt!==null&&t.update(gt,h.ELEMENT_ARRAY_BUFFER),(ft||y)&&(y=!1,Z(O,J,R,j),gt!==null&&h.bindBuffer(h.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function E(){return h.createVertexArray()}function A(O){return h.bindVertexArray(O)}function C(O){return h.deleteVertexArray(O)}function N(O,J,R,j){let gt=j.wireframe===!0,ft=o[J.id];ft===void 0&&(ft={},o[J.id]=ft);let nt=O.isInstancedMesh===!0?O.id:0,Rt=ft[nt];Rt===void 0&&(Rt={},ft[nt]=Rt);let Mt=Rt[R.id];Mt===void 0&&(Mt={},Rt[R.id]=Mt);let bt=Mt[gt];return bt===void 0&&(bt=P(E()),Mt[gt]=bt),bt}function P(O){let J=[],R=[],j=[];for(let gt=0;gt<n;gt++)J[gt]=0,R[gt]=0,j[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:R,attributeDivisors:j,object:O,attributes:{},index:null}}function k(O,J,R,j){let gt=M.attributes,ft=J.attributes,nt=0,Rt=R.getAttributes();for(let Mt in Rt)if(Rt[Mt].location>=0){let Et=gt[Mt],Wt=ft[Mt];if(Wt===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(Wt=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(Wt=O.instanceColor)),Et===void 0||Et.attribute!==Wt||Wt&&Et.data!==Wt.data)return!0;nt++}return M.attributesNum!==nt||M.index!==j}function H(O,J,R,j){let gt={},ft=J.attributes,nt=0,Rt=R.getAttributes();for(let Mt in Rt)if(Rt[Mt].location>=0){let Et=ft[Mt];Et===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(Et=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(Et=O.instanceColor));let Wt={};Wt.attribute=Et,Et&&Et.data&&(Wt.data=Et.data),gt[Mt]=Wt,nt++}M.attributes=gt,M.attributesNum=nt,M.index=j}function X(){let O=M.newAttributes;for(let J=0,R=O.length;J<R;J++)O[J]=0}function D(O){L(O,0)}function L(O,J){let R=M.newAttributes,j=M.enabledAttributes,gt=M.attributeDivisors;R[O]=1,j[O]===0&&(h.enableVertexAttribArray(O),j[O]=1),gt[O]!==J&&(h.vertexAttribDivisor(O,J),gt[O]=J)}function B(){let O=M.newAttributes,J=M.enabledAttributes;for(let R=0,j=J.length;R<j;R++)J[R]!==O[R]&&(h.disableVertexAttribArray(R),J[R]=0)}function q(O,J,R,j,gt,ft,nt){nt===!0?h.vertexAttribIPointer(O,J,R,gt,ft):h.vertexAttribPointer(O,J,R,j,gt,ft)}function Z(O,J,R,j){X();let gt=j.attributes,ft=R.getAttributes(),nt=J.defaultAttributeValues;for(let Rt in ft){let Mt=ft[Rt];if(Mt.location>=0){let bt=gt[Rt];if(bt===void 0&&(Rt==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),Rt==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),bt!==void 0){let Et=bt.normalized,Wt=bt.itemSize,ae=t.get(bt);if(ae===void 0)continue;let _t=ae.buffer,Ot=ae.type,Gt=ae.bytesPerElement,$t=Ot===h.INT||Ot===h.UNSIGNED_INT||bt.gpuType===Za;if(bt.isInterleavedBufferAttribute){let Nt=bt.data,w=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,qt=bt.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let jt=0;jt<Mt.locationSize;jt++)L(Mt.location+jt,Nt.meshPerAttribute);O.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let jt=0;jt<Mt.locationSize;jt++)D(Mt.location+jt);h.bindBuffer(h.ARRAY_BUFFER,_t);for(let jt=0;jt<Mt.locationSize;jt++)q(Mt.location+jt,Wt/Mt.locationSize,Ot,Et,w*Gt,(qt+Wt/Mt.locationSize*jt)*Gt,$t)}else{if(bt.isInstancedBufferAttribute){for(let Nt=0;Nt<Mt.locationSize;Nt++)L(Mt.location+Nt,bt.meshPerAttribute);O.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Nt=0;Nt<Mt.locationSize;Nt++)D(Mt.location+Nt);h.bindBuffer(h.ARRAY_BUFFER,_t);for(let Nt=0;Nt<Mt.locationSize;Nt++)q(Mt.location+Nt,Wt/Mt.locationSize,Ot,Et,Wt*Gt,Wt/Mt.locationSize*Nt*Gt,$t)}}else if(nt!==void 0){let Et=nt[Rt];if(Et!==void 0)switch(Et.length){case 2:h.vertexAttrib2fv(Mt.location,Et);break;case 3:h.vertexAttrib3fv(Mt.location,Et);break;case 4:h.vertexAttrib4fv(Mt.location,Et);break;default:h.vertexAttrib1fv(Mt.location,Et)}}}}B()}function et(){ct();for(let O in o){let J=o[O];for(let R in J){let j=J[R];for(let gt in j){let ft=j[gt];for(let nt in ft)C(ft[nt].object),delete ft[nt];delete j[gt]}}delete o[O]}}function K(O){if(o[O.id]===void 0)return;let J=o[O.id];for(let R in J){let j=J[R];for(let gt in j){let ft=j[gt];for(let nt in ft)C(ft[nt].object),delete ft[nt];delete j[gt]}}delete o[O.id]}function U(O){for(let J in o){let R=o[J];for(let j in R){let gt=R[j];if(gt[O.id]===void 0)continue;let ft=gt[O.id];for(let nt in ft)C(ft[nt].object),delete ft[nt];delete gt[O.id]}}}function Y(O){for(let J in o){let R=o[J],j=O.isInstancedMesh===!0?O.id:0,gt=R[j];if(gt!==void 0){for(let ft in gt){let nt=gt[ft];for(let Rt in nt)C(nt[Rt].object),delete nt[Rt];delete gt[ft]}delete R[j],Object.keys(R).length===0&&delete o[J]}}}function ct(){it(),y=!0,M!==f&&(M=f,A(M.object))}function it(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:b,reset:ct,resetDefaultState:it,dispose:et,releaseStatesOfGeometry:K,releaseStatesOfObject:Y,releaseStatesOfProgram:U,initAttributes:X,enableAttribute:D,disableUnusedAttributes:B}}function jd(h,t,n){let o;function f(E){o=E}function M(E,A){h.drawArrays(o,E,A),n.update(A,o,1)}function y(E,A,C){C!==0&&(h.drawArraysInstanced(o,E,A,C),n.update(A,o,C))}function b(E,A,C){if(C===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,E,0,A,0,C);let P=0;for(let k=0;k<C;k++)P+=A[k];n.update(P,o,1)}this.setMode=f,this.render=M,this.renderInstances=y,this.renderMultiDraw=b}function tp(h,t,n,o){let f;function M(){if(f!==void 0)return f;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");f=h.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function y(U){return!(U!==Ln&&o.convert(U)!==h.getParameter(h.IMPLEMENTATION_COLOR_READ_FORMAT))}function b(U){let Y=U===He&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==dn&&U!==En&&!Y&&o.convert(U)!==h.getParameter(h.IMPLEMENTATION_COLOR_READ_TYPE))}function E(U){if(U==="highp"){if(h.getShaderPrecisionFormat(h.VERTEX_SHADER,h.HIGH_FLOAT).precision>0&&h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&h.getShaderPrecisionFormat(h.VERTEX_SHADER,h.MEDIUM_FLOAT).precision>0&&h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=n.precision!==void 0?n.precision:"highp",C=E(A);C!==A&&(ee("WebGLRenderer:",A,"not supported, using",C,"instead."),A=C);let N=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),P=n.logarithmicDepthBuffer===!0&&N===!1;n.reversedDepthBuffer===!0&&N===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&N===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let k=h.getParameter(h.MAX_TEXTURE_IMAGE_UNITS),H=h.getParameter(h.MAX_VERTEX_TEXTURE_IMAGE_UNITS),X=h.getParameter(h.MAX_TEXTURE_SIZE),D=h.getParameter(h.MAX_CUBE_MAP_TEXTURE_SIZE),L=h.getParameter(h.MAX_VERTEX_ATTRIBS),B=h.getParameter(h.MAX_VERTEX_UNIFORM_VECTORS),q=h.getParameter(h.MAX_VARYING_VECTORS),Z=h.getParameter(h.MAX_FRAGMENT_UNIFORM_VECTORS),et=h.getParameter(h.MAX_SAMPLES),K=h.getParameter(h.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:M,getMaxPrecision:E,textureFormatReadable:y,textureTypeReadable:b,precision:A,logarithmicDepthBuffer:P,reversedDepthBuffer:N,maxTextures:k,maxVertexTextures:H,maxTextureSize:X,maxCubemapSize:D,maxAttributes:L,maxVertexUniforms:B,maxVaryings:q,maxFragmentUniforms:Z,maxSamples:et,samples:K}}function ep(h){let t=this,n=null,o=0,f=!1,M=!1,y=new In,b=new le,E={value:null,needsUpdate:!1};this.uniform=E,this.numPlanes=0,this.numIntersection=0,this.init=function(N,P){let k=N.length!==0||P||o!==0||f;return f=P,o=N.length,k},this.beginShadows=function(){M=!0,C(null)},this.endShadows=function(){M=!1},this.setGlobalState=function(N,P){n=C(N,P,0)},this.setState=function(N,P,k){let H=N.clippingPlanes,X=N.clipIntersection,D=N.clipShadows,L=h.get(N);if(!f||H===null||H.length===0||M&&!D)M?C(null):A();else{let B=M?0:o,q=B*4,Z=L.clippingState||null;E.value=Z,Z=C(H,P,q,k);for(let et=0;et!==q;++et)Z[et]=n[et];L.clippingState=Z,this.numIntersection=X?this.numPlanes:0,this.numPlanes+=B}};function A(){E.value!==n&&(E.value=n,E.needsUpdate=o>0),t.numPlanes=o,t.numIntersection=0}function C(N,P,k,H){let X=N!==null?N.length:0,D=null;if(X!==0){if(D=E.value,H!==!0||D===null){let L=k+X*4,B=P.matrixWorldInverse;b.getNormalMatrix(B),(D===null||D.length<L)&&(D=new Float32Array(L));for(let q=0,Z=k;q!==X;++q,Z+=4)y.copy(N[q]).applyMatrix4(B,b),y.normal.toArray(D,Z),D[Z+3]=y.constant}E.value=D,E.needsUpdate=!0}return t.numPlanes=X,t.numIntersection=0,D}}var Cr=class extends Pe{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let o={width:t,height:t,depth:1},f=[o,o,o,o,o,o];this.texture=new rr(f),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},f=new Hn(5,5,5),M=new Fe({name:"CubemapFromEquirect",uniforms:Hi(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:on,blending:ri});M.uniforms.tEquirect.value=n;let y=new Ie(f,M),b=n.minFilter;return n.minFilter===ai&&(n.minFilter=an),new vs(1,10,this).update(t,y),n.minFilter=b,y.geometry.dispose(),y.material.dispose(),this}clear(t,n=!0,o=!0,f=!0){let M=t.getRenderTarget();for(let y=0;y<6;y++)t.setRenderTarget(this,y),t.clear(n,o,f);t.setRenderTarget(M)}},Fc=256,np=3,ip=20,eh=256,nh=16,sp=3,rp=new ot,ap=new Vt,Rs=class h{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Ie(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,o=.1,f=100,M={}){let{size:y=256,position:b=rp}=M,E=this._renderer;this._setSize(y);let A=this._allocateTarget(),C=this._getSourceTarget(!0);n>0&&(C.texture.mipmapsAutoUpdate=!1);let N=E.autoClear,P=E.autoClearColor,k=E.autoClearDepth,H=E.autoClearStencil,X=t.background;E.autoClear=!0,E.autoClearColor=!0,E.autoClearDepth=!0,E.autoClearStencil=!0,X===null&&(t.background=E.getClearColor(ap));let D=new vs(o,f,C);return D.position.copy(b),D.update(E,t),E.autoClear=N,E.autoClearColor=P,E.autoClearDepth=k,E.autoClearStencil=H,t.background=X,n>0&&(C.texture.mipmapsAutoUpdate=!0,this._blur(A,n)),this._applyPMREM(A),A}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Fc,G0(t))}_fromTexture(t,n){t.mapping===Bi||t.mapping===As?this._setSize(t.image.length===0?Fc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let o=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(o),o}_allocateTarget(){let t=this._cubeSize,n=kc(t,!1,!1),o=Math.log2(t)-np;for(let f=0;f<=o;f++)n.texture.mipmaps.push({width:t>>f,height:t>>f});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,o=this._sourceTarget;return(o===null||o.width!==n||t&&o.depthBuffer===!1)&&(o!==null&&o.dispose(),this._sourceTarget=kc(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,o){let f=this._boxMesh,M=this._cubeCamera;f.material=o,M.renderTarget=t,M.activeMipmapLevel=n;let y=t.width>>n;t.viewport.set(0,0,y,y),M.update(this._renderer,f),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Bi||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lc()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=op(),this._integrationMaterial=lp());let n=this._cubeSize,o=t.texture.mipmaps.length-1,f=this._ggxMaterial.uniforms;f.envMap.value=this._sourceTarget.texture;let M=this._integrationMaterial.uniforms;M.envMap.value=this._sourceTarget.texture,M.sourceLod.value=Math.log2(n/nh);for(let y=0;y<=o;y++){let b=h.lodToRoughness(y,o);if(y>o-sp)M.roughness.value=b,this._renderCube(t,y,this._integrationMaterial);else{let E=b>0?Math.log2(n)+.5*Math.log2(6/(eh*Math.pow(b,4)))+.5:0;f.roughness.value=b,f.lodBias.value=E,this._renderCube(t,y,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=cp());let o=this._blurMaterial,f=o.uniforms,M=this._sourceTarget;f.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,f.envMap.value=M.texture,this._renderCube(t,0,o),f.envMap.value=t.texture,this._renderCube(M,0,o)}};function kc(h,t,n){return new Cr(h,{minFilter:ai,generateMipmaps:t,type:He,colorSpace:Qs,depthBuffer:n})}function Pr(h,t,n){return new Fe({name:h,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:n,side:on,blending:ri,depthTest:!1,depthWrite:!1})}function op(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eh}u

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
	`)}function lp(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nh}},`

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
	`)}function cp(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ip}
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
	`)}function Lc(){return Pr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nc(){return Pr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hp(h){let t=new WeakMap,n=new WeakMap,o=null;function f(P,k=!1){return P==null?null:k?y(P):M(P)}function M(P){if(P&&P.isTexture){let k=P.mapping;if(k===Wa||k===Xa)if(t.has(P)){let H=t.get(P).texture;return b(H,P.mapping)}else{let H=P.image;if(H&&H.height>0){let X=new Cr(H.height);return X.fromEquirectangularTexture(h,P),t.set(P,X),P.addEventListener("dispose",A),b(X.texture,P.mapping)}else return null}}return P}function y(P){if(P&&P.isTexture&&P.isPMREMTexture!==!0){let k=P.mapping,H=k===Wa||k===Xa,X=k===Bi||k===As;if(H||X){let D=n.get(P),L=D!==void 0?D.texture.pmremVersion:0;if(P.isRenderTargetTexture&&P.pmremVersion!==L)return o===null&&(o=new Rs(h)),D=H?o.fromEquirectangular(P,D):o.fromCubemap(P,D),D.texture.pmremVersion=P.pmremVersion,n.set(P,D),D.texture;if(D!==void 0)return D.texture;{let B=P.image;return H&&B&&B.height>0||X&&B&&E(B)?(o===null&&(o=new Rs(h)),D=H?o.fromEquirectangular(P):o.fromCubemap(P),D.texture.pmremVersion=P.pmremVersion,n.set(P,D),P.addEventListener("dispose",C),D.texture):null}}}return P}function b(P,k){return k===Wa?P.mapping=Bi:k===Xa&&(P.mapping=As),P}function E(P){let k=0,H=6;for(let X=0;X<H;X++)P[X]!==void 0&&k++;return k===H}function A(P){let k=P.target;k.removeEventListener("dispose",A);let H=t.get(k);H!==void 0&&(t.delete(k),H.dispose())}function C(P){let k=P.target;k.removeEventListener("dispose",C);let H=n.get(k);H!==void 0&&(n.delete(k),H.dispose())}function N(){t=new WeakMap,n=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:f,dispose:N}}function up(h){let t={};function n(o){if(t[o]!==void 0)return t[o];let f=h.getExtension(o);return t[o]=f,f}return{has:function(o){return n(o)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(o){let f=n(o);return f===null&&Ws("WebGLRenderer: "+o+" extension not supported."),f}}}function fp(h,t,n,o){let f={},M=new WeakMap,y=new FinalizationRegistry(H=>delete f[H]);function b(H){E(H.target)}function E(H){H.index!==null&&t.remove(H.index);for(let D in H.attributes)t.remove(H.attributes[D]);H.removeEventListener("dispose",b),delete f[H.id],y.unregister(H);let X=M.get(H);X&&(t.remove(X),M.delete(H)),o.releaseStatesOfGeometry(H),H.isInstancedBufferGeometry===!0&&delete H._maxInstanceCount,n.memory.geometries--}function A(H,X){return f[X.id]!==void 0||(X.addEventListener("dispose",b),f[X.id]=new WeakRef(X),y.register(X,X.id,X),n.memory.geometries++),X}function C(H){let X=H.attributes;for(let D in X)t.update(X[D],h.ARRAY_BUFFER)}function N(H){let X=H.index,D=H.attributes.position,L=0;if(D===void 0)return;let B=X!==null?X.array.length:D.array.length/3-1,q=D.count>=65535?er:tr,Z=new q(Math.ceil(B/3)*6,1),et=Z.array;if(X!==null){let U=X.array;L=X.version;for(let Y=0,ct=0;Y<B;Y+=3){let it=U[Y+0],O=U[Y+1],J=U[Y+2];et[ct++]=it,et[ct++]=O,et[ct++]=O,et[ct++]=J,et[ct++]=J,et[ct++]=it}}else{L=D.version;for(let U=0,Y=0;U<B;U+=3){let ct=U+0,it=U+1,O=U+2;et[Y++]=ct,et[Y++]=it,et[Y++]=it,et[Y++]=O,et[Y++]=O,et[Y++]=ct}}Z.version=L;let K=M.get(H);K&&t.remove(K),M.set(H,Z)}function P(H){let X=M.get(H);if(X){let D=H.index;D!==null&&X.version<D.version&&N(H)}else N(H);return M.get(H)}function k(){for(let H in f){let X=f[H].deref();X!==void 0&&E(X)}}return{get:A,update:C,getWireframeAttribute:P,dispose:k}}function dp(h,t,n){let o;function f(N){o=N}let M,y;function b(N){M=N.type,y=N.bytesPerElement}function E(N,P){h.drawElements(o,P,M,N*y),n.update(P,o,1)}function A(N,P,k){k!==0&&(h.drawElementsInstanced(o,P,M,N*y,k),n.update(P,o,k))}function C(N,P,k){if(k===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,P,0,M,N,0,k);let X=0;for(let D=0;D<k;D++)X+=P[D];n.update(X,o,1)}this.setMode=f,this.setIndex=b,this.render=E,this.renderInstances=A,this.renderMultiDraw=C}function pp(h){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function o(M,y,b){switch(n.calls++,y){case h.TRIANGLES:n.triangles+=b*(M/3);break;case h.LINES:n.lines+=b*(M/2);break;case h.LINE_STRIP:n.lines+=b*(M-1);break;case h.LINE_LOOP:n.lines+=b*M;break;case h.POINTS:n.points+=b*M;break;default:oe("WebGLInfo: Unknown draw mode:",y);break}}function f(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:f,update:o}}function mp(h,t,n){let o=new WeakMap,f=new Te;function M(y,b,E){let A=y.morphTargetInfluences,C=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=C!==void 0?C.length:0,P=o.get(b);if(P===void 0||P.count!==N){let ct=function(){U.dispose(),o.delete(b),b.removeEventListener("dispose",ct)};P!==void 0&&P.texture.dispose();let k=b.morphAttributes.position!==void 0,H=b.morphAttributes.normal!==void 0,X=b.morphAttributes.color!==void 0,D=b.morphAttributes.position||[],L=b.morphAttributes.normal||[],B=b.morphAttributes.color||[],q=0;k===!0&&(q=1),H===!0&&(q=2),X===!0&&(q=3);let Z=b.attributes.position.count*q,et=1;Z>t.maxTextureSize&&(et=Math.ceil(Z/t.maxTextureSize),Z=t.maxTextureSize);let K=new Float32Array(Z*et*4*N),U=new $s(K,Z,et,N);U.type=En,U.needsUpdate=!0;let Y=q*4;for(let it=0;it<N;it++){let O=D[it],J=L[it],R=B[it],j=Z*et*4*it;for(let gt=0;gt<O.count;gt++){let ft=gt*Y;k===!0&&(f.fromBufferAttribute(O,gt),K[j+ft+0]=f.x,K[j+ft+1]=f.y,K[j+ft+2]=f.z,K[j+ft+3]=0),H===!0&&(f.fromBufferAttribute(J,gt),K[j+ft+4]=f.x,K[j+ft+5]=f.y,K[j+ft+6]=f.z,K[j+ft+7]=0),X===!0&&(f.fromBufferAttribute(R,gt),K[j+ft+8]=f.x,K[j+ft+9]=f.y,K[j+ft+10]=f.z,K[j+ft+11]=R.itemSize===4?f.w:1)}}P={count:N,texture:U,size:new Kt(Z,et)},o.set(b,P),b.addEventListener("dispose",ct)}if(y.isInstancedMesh===!0&&y.morphTexture!==null)E.getUniforms().setValue(h,"morphTexture",y.morphTexture,n);else{let k=0;for(let X=0;X<A.length;X++)k+=A[X];let H=b.morphTargetsRelative?1:1-k;E.getUniforms().setValue(h,"morphTargetBaseInfluence",H),E.getUniforms().setValue(h,"morphTargetInfluences",A)}E.getUniforms().setValue(h,"morphTargetsTexture",P.texture,n),E.getUniforms().setValue(h,"morphTargetsTextureSize",P.size)}return{update:M}}function gp(h,t,n,o,f){let M=new WeakMap;function y(A){let C=f.render.frame,N=A.geometry,P=t.get(A,N);if(M.get(P)!==C&&(t.update(P),M.set(P,C)),A.isInstancedMesh&&(A.hasEventListener("dispose",E)===!1&&A.addEventListener("dispose",E),M.get(A)!==C&&(n.update(A.instanceMatrix,h.ARRAY_BUFFER),A.instanceColor!==null&&n.update(A.instanceColor,h.ARRAY_BUFFER),M.set(A,C))),A.isSkinnedMesh){let k=A.skeleton;M.get(k)!==C&&(k.update(),M.set(k,C))}return P}function b(){M=new WeakMap}function E(A){let C=A.target;C.removeEventListener("dispose",E),o.releaseStatesOfObject(C),n.remove(C.instanceMatrix),C.instanceColor!==null&&n.remove(C.instanceColor)}return{update:y,dispose:b}}var Mp={[pr]:"LINEAR_TONE_MAPPING",[mr]:"REINHARD_TONE_MAPPING",[gr]:"CINEON_TONE_MAPPING",[Oi]:"ACES_FILMIC_TONE_MAPPING",[_r]:"AGX_TONE_MAPPING",[xr]:"NEUTRAL_TONE_MAPPING",[Mr]:"CUSTOM_TONE_MAPPING"};function _p(h,t,n,o,f,M){let y=new Pe(t,n,{type:h,depthBuffer:f,stencilBuffer:M,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),b=null,E=null,A=null,C=new un;C.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),C.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let N=new _s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),P=new Ie(C,N),k=new Ni(-1,1,1,-1,0,1),H=null,X=null,D=!1,L,B=null,q=[],Z=!1;this.setSize=function(et,K){y.setSize(et,K),b!==null&&b.setSize(et,K),E!==null&&E.setSize(et,K);for(let U=0;U<q.length;U++){let Y=q[U];Y.setSize&&Y.setSize(et,K)}},this.setEffects=function(et){q=et,Z=q.length>0&&q[0].isRenderPass===!0;let K=y.width,U=y.height;q.length>0&&b===null&&(b=new Pe(K,U,{type:He,depthBuffer:!1,stencilBuffer:!1}),E=new Pe(K,U,{type:He,depthBuffer:!1,stencilBuffer:!1}));let Y=f===!0&&q.some(ct=>ct.needsDepthTexture===!0);Y!==(y.depthTexture!==null)&&(Y===!0&&A===null&&(A=new si(K,U),M===!0&&(A.format=oi,A.type=zi)),y.dispose(),y.depthTexture=Y?A:null,y.resolveDepthBuffer=Y,y.storeMultisampledDepthBuffer=Y);for(let ct=0;ct<q.length;ct++){let it=q[ct];it.setSize&&it.setSize(K,U),Y&&it.needsDepthTexture===!0&&it.setDepthTexture&&it.setDepthTexture(A)}},this.begin=function(et,K){if(D||et.toneMapping===Vn&&q.length===0)return!1;if(B=K,K!==null){let U=K.width,Y=K.height;(y.width!==U||y.height!==Y)&&this.setSize(U,Y)}return Z===!1&&et.setRenderTarget(y),L=et.toneMapping,et.toneMapping=Vn,!0},this.hasRenderPass=function(){return Z},this.end=function(et,K){et.toneMapping=L,D=!0;let U=y,Y=b;for(let ct=0;ct<q.length;ct++){let it=q[ct];it.enabled!==!1&&(it.render(et,Y,U,K),it.needsSwap!==!1&&(U=Y,Y=Y===b?E:b))}if(H!==et.outputColorSpace||X!==et.toneMapping){H=et.outputColorSpace,X=et.toneMapping,N.defines={},he.getTransfer(H)===ge&&(N.defines.SRGB_TRANSFER="");let ct=Mp[X];ct&&(N.defines[ct]=""),N.needsUpdate=!0}N.uniforms.tDiffuse.value=U.texture,et.setRenderTarget(B),et.render(P,k),B=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){y.dispose(),b!==null&&b.dispose(),E!==null&&E.dispose(),C.dispose(),N.dispose()}}var ih=new en,sh=new si(1,1),rh=new ar(1),ah=new $s,oh=new wa,lh=new rr,Dc=[],Uc=[],Oc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function Cs(h,t,n){let o=h[0];if(o<=0||o>0)return h;let f=t*n,M=Dc[f];if(M===void 0&&(M=new Float32Array(f),Dc[f]=M),t!==0){o.toArray(M,0);for(let y=1,b=0;y!==t;++y)b+=n,h[y].toArray(M,b)}return M}function Ve(h,t){if(h.length!==t.length)return!1;for(let n=0,o=h.length;n<o;n++)if(h[n]!==t[n])return!1;return!0}function Ge(h,t){for(let n=0,o=t.length;n<o;n++)h[n]=t[n]}function Do(h,t){let n=Uc[t];n===void 0&&(n=new Int32Array(t),Uc[t]=n);for(let o=0;o!==t;++o)n[o]=h.allocateTextureUnit();return n}function xp(h,t){let n=this.cache;n[0]!==t&&(h.uniform1f(this.addr,t),n[0]=t)}function yp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(h.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ve(n,t))return;h.uniform2fv(this.addr,t),Ge(n,t)}}function vp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(h.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(h.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ve(n,t))return;h.uniform3fv(this.addr,t),Ge(n,t)}}function Sp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(h.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ve(n,t))return;h.uniform4fv(this.addr,t),Ge(n,t)}}function bp(h,t){let n=this.cache,o=t.elements;if(o===void 0){if(Ve(n,t))return;h.uniformMatrix2fv(this.addr,!1,t),Ge(n,t)}else{if(Ve(n,o))return;zc.set(o),h.uniformMatrix2fv(this.addr,!1,zc),Ge(n,o)}}function Ap(h,t){let n=this.cache,o=t.elements;if(o===void 0){if(Ve(n,t))return;h.uniformMatrix3fv(this.addr,!1,t),Ge(n,t)}else{if(Ve(n,o))return;Bc.set(o),h.uniformMatrix3fv(this.addr,!1,Bc),Ge(n,o)}}function Ep(h,t){let n=this.cache,o=t.elements;if(o===void 0){if(Ve(n,t))return;h.uniformMatrix4fv(this.addr,!1,t),Ge(n,t)}else{if(Ve(n,o))return;Oc.set(o),h.uniformMatrix4fv(this.addr,!1,Oc),Ge(n,o)}}function Tp(h,t){let n=this.cache;n[0]!==t&&(h.uniform1i(this.addr,t),n[0]=t)}function wp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(h.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ve(n,t))return;h.uniform2iv(this.addr,t),Ge(n,t)}}function Rp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(h.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ve(n,t))return;h.uniform3iv(this.addr,t),Ge(n,t)}}function Cp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(h.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ve(n,t))return;h.uniform4iv(this.addr,t),Ge(n,t)}}function Pp(h,t){let n=this.cache;n[0]!==t&&(h.uniform1ui(this.addr,t),n[0]=t)}function Ip(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(h.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ve(n,t))return;h.uniform2uiv(this.addr,t),Ge(n,t)}}function Fp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(h.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ve(n,t))return;h.uniform3uiv(this.addr,t),Ge(n,t)}}function kp(h,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(h.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ve(n,t))return;h.uniform4uiv(this.addr,t),Ge(n,t)}}function Uo(h){return h.version===0&&(h.compareFunction=B0,h.needsUpdate=!0),h}function Lp(h,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f);let M;this.type===h.SAMPLER_2D_SHADOW?M=Uo(sh):M=ih,n.setTexture2D(t||M,f)}function Np(h,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f),n.setTexture3D(t||oh,f)}function Dp(h,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f);let M;this.type===h.SAMPLER_CUBE_SHADOW?M=Uo(rh):M=lh,n.setTextureCube(t||M,f)}function Up(h,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(h.uniform1i(this.addr,f),o[0]=f),n.setTexture2DArray(t||ah,f)}function Op(h){switch(h){case 5126:return xp;case 35664:return yp;case 35665:return vp;case 35666:return Sp;case 35674:return bp;case 35675:return Ap;case 35676:return Ep;case 5124:case 35670:return Tp;case 35667:case 35671:return wp;case 35668:case 35672:return Rp;case 35669:case 35673:return Cp;case 5125:return Pp;case 36294:return Ip;case 36295:return Fp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Up}}function Bp(h,t){h.uniform1fv(this.addr,t)}function zp(h,t){let n=Cs(t,this.size,2);h.uniform2fv(this.addr,n)}function Hp(h,t){let n=Cs(t,this.size,3);h.uniform3fv(this.addr,n)}function Vp(h,t){let n=Cs(t,this.size,4);h.uniform4fv(this.addr,n)}function Gp(h,t){let n=Cs(t,this.size,4);h.uniformMatrix2fv(this.addr,!1,n)}function qp(h,t){let n=Cs(t,this.size,9);h.uniformMatrix3fv(this.addr,!1,n)}function Wp(h,t){let n=Cs(t,this.size,16);h.uniformMatrix4fv(this.addr,!1,n)}function Xp(h,t){h.uniform1iv(this.addr,t)}function Yp(h,t){h.uniform2iv(this.addr,t)}function Zp(h,t){h.uniform3iv(this.addr,t)}function Qp(h,t){h.uniform4iv(this.addr,t)}function Jp(h,t){h.uniform1uiv(this.addr,t)}function $p(h,t){h.uniform2uiv(this.addr,t)}function Kp(h,t){h.uniform3uiv(this.addr,t)}function jp(h,t){h.uniform4uiv(this.addr,t)}function t1(h,t,n){let o=this.cache,f=t.length,M=Do(n,f);Ve(o,M)||(h.uniform1iv(this.addr,M),Ge(o,M));let y;this.type===h.SAMPLER_2D_SHADOW?y=Uo(sh):y=ih;for(let b=0;b!==f;++b)n.setTexture2D(t[b]||y,M[b])}function e1(h,t,n){let o=this.cache,f=t.length,M=Do(n,f);Ve(o,M)||(h.uniform1iv(this.addr,M),Ge(o,M));for(let y=0;y!==f;++y)n.setTexture3D(t[y]||oh,M[y])}function n1(h,t,n){let o=this.cache,f=t.length,M=Do(n,f);Ve(o,M)||(h.uniform1iv(this.addr,M),Ge(o,M));let y;this.type===h.SAMPLER_CUBE_SHADOW?y=Uo(rh):y=lh;for(let b=0;b!==f;++b)n.setTextureCube(t[b]||y,M[b])}function i1(h,t,n){let o=this.cache,f=t.length,M=Do(n,f);Ve(o,M)||(h.uniform1iv(this.addr,M),Ge(o,M));for(let y=0;y!==f;++y)n.setTexture2DArray(t[y]||ah,M[y])}function s1(h){switch(h){case 5126:return Bp;case 35664:return zp;case 35665:return Hp;case 35666:return Vp;case 35674:return Gp;case 35675:return qp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return Qp;case 5125:return Jp;case 36294:return $p;case 36295:return Kp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var K0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.setValue=Op(n.type)}},j0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=s1(n.type)}},tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,o){let f=this.seq;for(let M=0,y=f.length;M!==y;++M){let b=f[M];b.setValue(t,n[b.id],o)}}},J0=/(\w+)(\])?(\[|\.)?/g;function Hc(h,t){h.seq.push(t),h.map[t.id]=t}function r1(h,t,n){let o=h.name,f=o.length;for(J0.lastIndex=0;;){let M=J0.exec(o),y=J0.lastIndex,b=M[1],E=M[2]==="]",A=M[3];if(E&&(b=b|0),A===void 0||A==="["&&y+2===f){Hc(n,A===void 0?new K0(b,h,t):new j0(b,h,t));break}else{let N=n.map[b];N===void 0&&(N=new tl(b),Hc(n,N)),n=N}}}var ws=class{constructor(t,n){this.seq=[],this.map={};let o=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let y=0;y<o;++y){let b=t.getActiveUniform(n,y),E=t.getUniformLocation(n,b.name);r1(b,E,this)}let f=[],M=[];for(let y of this.seq)y.type===t.SAMPLER_2D_SHADOW||y.type===t.SAMPLER_CUBE_SHADOW||y.type===t.SAMPLER_2D_ARRAY_SHADOW?f.push(y):M.push(y);f.length>0&&(this.seq=f.concat(M))}setValue(t,n,o,f){let M=this.map[n];M!==void 0&&M.setValue(t,o,f)}setOptional(t,n,o){let f=n[o];f!==void 0&&this.setValue(t,o,f)}static upload(t,n,o,f){for(let M=0,y=n.length;M!==y;++M){let b=n[M],E=o[b.id];E.needsUpdate!==!1&&b.setValue(t,E.value,f)}}static seqWithValue(t,n){let o=[];for(let f=0,M=t.length;f!==M;++f){let y=t[f];y.id in n&&o.push(y)}return o}};function Vc(h,t,n){let o=h.createShader(t);return h.shaderSource(o,n),h.compileShader(o),o}var a1=37297,o1=0;function l1(h,t){let n=h.split(`
`),o=[],f=Math.max(t-6,0),M=Math.min(t+6,n.length);for(let y=f;y<M;y++){let b=y+1;o.push(`${b===t?">":" "} ${b}: ${n[y]}`)}return o.join(`
`)}var Gc=new le;function c1(h){he._getMatrix(Gc,he.workingColorSpace,h);let t=`mat3( ${Gc.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(h)){case Js:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",h),[t,"LinearTransferOETF"]}}function qc(h,t,n){let o=h.getShaderParameter(t,h.COMPILE_STATUS),M=(h.getShaderInfoLog(t)||"").trim();if(o&&M==="")return"";let y=/ERROR: 0:(\d+)/.exec(M);if(y){let b=parseInt(y[1]);return n.toUpperCase()+`

`+M+`

`+l1(h.getShaderSource(t),b)}else return M}function h1(h,t){let n=c1(t);return[`vec4 ${h}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u1={[pr]:"Linear",[mr]:"Reinhard",[gr]:"Cineon",[Oi]:"ACESFilmic",[_r]:"AgX",[xr]:"Neutral",[Mr]:"Custom"};function f1(h,t){let n=u1[t];return n===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+h+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+h+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lo=new ot;function d1(){he.getLuminanceCoefficients(Lo);let h=Lo.x.toFixed(4),t=Lo.y.toFixed(4),n=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${h}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(h){return[h.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",h.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function m1(h){let t=[];for(let n in h){let o=h[n];o!==!1&&t.push("#define "+n+" "+o)}return t.join(`
`)}function g1(h,t){let n={},o=h.getProgramParameter(t,h.ACTIVE_ATTRIBUTES);for(let f=0;f<o;f++){let M=h.getActiveAttrib(t,f),y=M.name,b=1;M.type===h.FLOAT_MAT2&&(b=2),M.type===h.FLOAT_MAT3&&(b=3),M.type===h.FLOAT_MAT4&&(b=4),n[y]={type:M.type,location:h.getAttribLocation(t,y),locationSize:b}}return n}function Rr(h){return h!==""}function Wc(h,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return h.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xc(h,t){return h.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M1=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(h){return h.replace(M1,_1)}function _1(h,t){let n=ce[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return el(n)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(h){return h.replace(x1,y1)}function y1(h,t,n,o){let f="";for(let M=parseInt(t);M<parseInt(n);M++)f+=o.replace(/\[\s*i\s*\]/g,"[ "+M+" ]").replace(/UNROLLED_LOOP_INDEX/g,M);return f}function Zc(h){let t=`precision ${h.precision} float;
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
#define LOW_PRECISION`),t}var v1={[dr]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function S1(h){return v1[h.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b1={[As]:"ENVMAP_MODE_REFRACTION"};function A1(h){return h.envMap===!1?"ENVMAP_MODE_REFLECTION":b1[h.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E1={[C0]:"ENVMAP_BLENDING_MULTIPLY",[uc]:"ENVMAP_BLENDING_MIX",[fc]:"ENVMAP_BLENDING_ADD"};function T1(h){return h.envMap===!1?"ENVMAP_BLENDING_NONE":E1[h.combine]||"ENVMAP_BLENDING_NONE"}function w1(h,t,n,o){let f=h.getContext(),M=n.defines,y=n.vertexShader,b=n.fragmentShader,E=S1(n),A=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",C=A1(n),N=T1(n),P=p1(n),k=m1(M),H=f.createProgram(),X,D,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(X=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k].filter(Rr).join(`
`),X.length>0&&(X+=`
`),D=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k].filter(Rr).join(`
`),D.length>0&&(D+=`
`)):(X=[Zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+C:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+E:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),D=[Zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+A:"",n.envMap?"#define "+C:"",n.envMap?"#define "+N:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+E:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Vn?"#define TONE_MAPPING":"",n.toneMapping!==Vn?ce.tonemapping_pars_fragment:"",n.toneMapping!==Vn?f1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,h1("linearToOutputTexel",n.outputColorSpace),d1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Rr).join(`
`)),y=el(y),y=Wc(y,n),y=Xc(y,n),b=el(b),b=Wc(b,n),b=Xc(b,n),y=Yc(y),b=Yc(b),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,X=[P,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+X,D=["#define varying in",n.glslVersion===z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D);let B=L+X+y,q=L+D+b,Z=Vc(f,f.VERTEX_SHADER,B),et=Vc(f,f.FRAGMENT_SHADER,q);f.attachShader(H,Z),f.attachShader(H,et),n.index0AttributeName!==void 0?f.bindAttribLocation(H,0,n.index0AttributeName):n.hasPositionAttribute===!0&&f.bindAttribLocation(H,0,"position"),f.linkProgram(H);function K(it){if(h.debug.checkShaderErrors){let O=f.getProgramInfoLog(H)||"",J=f.getShaderInfoLog(Z)||"",R=f.getShaderInfoLog(et)||"",j=O.trim(),gt=J.trim(),ft=R.trim(),nt=!0,Rt=!0;if(f.getProgramParameter(H,f.LINK_STATUS)===!1)if(nt=!1,typeof h.debug.onShaderError=="function")h.debug.onShaderError(f,H,Z,et);else{let Mt=qc(f,Z,"vertex"),bt=qc(f,et,"fragment");oe("WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(H,f.VALIDATE_STATUS)+`

Material Name: `+it.name+`
Material Type: `+it.type+`

Program Info Log: `+j+`
`+Mt+`
`+bt)}else j!==""?ee("WebGLProgram: Program Info Log:",j):(gt===""||ft==="")&&(Rt=!1);Rt&&(it.diagnostics={runnable:nt,programLog:j,vertexShader:{log:gt,prefix:X},fragmentShader:{log:ft,prefix:D}})}f.deleteShader(Z),f.deleteShader(et),U=new ws(f,H),Y=g1(f,H)}let U;this.getUniforms=function(){return U===void 0&&K(this),U};let Y;this.getAttributes=function(){return Y===void 0&&K(this),Y};let ct=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ct===!1&&(ct=f.getProgramParameter(H,a1)),ct},this.destroy=function(){o.releaseStatesOfProgram(this),f.deleteProgram(H),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=H,this.vertexShader=Z,this.fragmentShader=et,this}var R1=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,o){let f=this._getShaderCacheForMaterial(t);return f.has(n)===!1&&(f.add(n),n.usedTimes++),f.has(o)===!1&&(f.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let o of n)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,o=n.get(t);return o===void 0&&(o=new Set,n.set(t,o)),o}_getShaderStage(t){let n=this.shaderCache,o=n.get(t);return o===void 0&&(o=new il(t),n.set(t,o)),o}},il=class{constructor(t){this.id=R1++,this.code=t,this.usedTimes=0}};function C1(h){return h===bi||h===Er||h===Tr}function P1(h,t,n,o,f,M){let y=new Ks,b=new nl,E=new Set,A=[],C=new Map,N=o.logarithmicDepthBuffer,P={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function k(U){return E.add(U),U===0?"uv":`uv${U}`}function H(U,Y,ct,it,O,J){let R=it.fog,j=O.geometry,gt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?it.environment:null,ft=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,nt=t.get(U.envMap||gt,ft),Rt=P[U.type],Mt=o.precision;U.precision!==null&&(Mt=o.getMaxPrecision(U.precision),Mt!==U.precision&&ee("WebGLProgram.getParameters:",U.precision,"not supported, using",Mt,"instead."));let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Et=bt!==void 0?bt.length:0,Wt=0;j.morphAttributes.position!==void 0&&(Wt=1),j.morphAttributes.normal!==void 0&&(Wt=2),j.morphAttributes.color!==void 0&&(Wt=3);let ae,_t,Ot,Gt;if(Rt){let Dt=qn[Rt];ae=Dt.vertexShader,_t=Dt.fragmentShader}else{ae=U.vertexShader,_t=U.fragmentShader;let Dt=b.getVertexShaderStage(U),pe=b.getFragmentShaderStage(U);b.update(U,Dt,pe),Ot=Dt.id,Gt=pe.id}let $t=h.getRenderTarget(),Nt=h.state.buffers.depth.getReversed(),w=O.isInstancedMesh===!0,qt=O.isBatchedMesh===!0,jt=!!U.map,ht=!!U.matcap,Bt=!!nt,te=Bt&&nt.isPMREMTexture===!0,Ue=!!U.aoMap,we=!!U.lightMap,Re=!!U.bumpMap&&U.wireframe===!1,Se=!!U.normalMap,_n=!!U.displacementMap,ke=!!U.emissiveMap,cn=!!U.metalnessMap,hn=!!U.roughnessMap,rn=U.anisotropy>0,at=U.clearcoat>0,Ze=U.diffuseRoughness>0,ye=U.dispersion>0,_e=U.retroreflectivity>0,Ut=U.iridescence>0,Le=U.sheen>0,Qt=U.transmission>0,se=rn&&!!U.anisotropyMap,$=at&&!!U.clearcoatMap,z=at&&!!U.clearcoatNormalMap,ut=at&&!!U.clearcoatRoughnessMap,wt=Ze&&!!U.diffuseRoughnessMap,mt=Ut&&!!U.iridescenceMap,At=Ut&&!!U.iridescenceThicknessMap,Pt=Le&&!!U.sheenColorMap,xt=Le&&!!U.sheenRoughnessMap,yt=!!U.specularMap,kt=!!U.specularColorMap,tt=!!U.specularIntensityMap,vt=Qt&&!!U.transmissionMap,pt=Qt&&!!U.thicknessMap,Lt=!!U.gradientMap,It=!!U.alphaMap,Ft=U.alphaTest>0,Ht=!!U.alphaHash,ne=!!U.extensions,Tt=Vn;U.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(Tt=h.toneMapping);let Yt=te?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,re={shaderID:Rt,shaderType:U.type,shaderName:U.name,vertexShader:ae,fragmentShader:_t,defines:U.defines,customVertexShaderID:Ot,customFragmentShaderID:Gt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:Mt,batching:qt,batchingColor:qt&&O._colorsTexture!==null,instancing:w,instancingColor:w&&O.instanceColor!==null,instancingMorph:w&&O.morphTexture!==null,outputColorSpace:$t===null?h.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!U.alphaToCoverage,map:jt,matcap:ht,envMap:Bt,envMapMode:Bt&&nt.mapping,envMapPMREM:te,envMapMaxLod:te?Yt.length-1:null,envMapSize:te?Yt[0].width:null,aoMap:Ue,lightMap:we,bumpMap:Re,normalMap:Se,displacementMap:_n,emissiveMap:ke,normalMapObjectSpace:Se&&U.normalMapType===mc,normalMapTangentSpace:Se&&U.normalMapType===Fo,packedNormalMap:Se&&U.normalMapType===Fo&&C1(U.normalMap.format),metalnessMap:cn,roughnessMap:hn,anisotropy:rn,anisotropyMap:se,clearcoat:at,clearcoatMap:$,clearcoatNormalMap:z,clearcoatRoughnessMap:ut,diffuseRoughness:Ze,diffuseRoughnessMap:wt,dispersion:ye,retroreflection:_e,iridescence:Ut,iridescenceMap:mt,iridescenceThicknessMap:At,sheen:Le,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:yt,specularColorMap:kt,specularIntensityMap:tt,transmission:Qt,transmissionMap:vt,thicknessMap:pt,gradientMap:Lt,opaque:U.transparent===!1&&U.blending===bs&&U.alphaToCoverage===!1,alphaMap:It,alphaTest:Ft,alphaHash:Ht,combine:U.combine,mapUv:jt&&k(U.map.channel),aoMapUv:Ue&&k(U.aoMap.channel),lightMapUv:we&&k(U.lightMap.channel),bumpMapUv:Re&&k(U.bumpMap.channel),normalMapUv:Se&&k(U.normalMap.channel),displacementMapUv:_n&&k(U.displacementMap.channel),emissiveMapUv:ke&&k(U.emissiveMap.channel),metalnessMapUv:cn&&k(U.metalnessMap.channel),roughnessMapUv:hn&&k(U.roughnessMap.channel),anisotropyMapUv:se&&k(U.anisotropyMap.channel),clearcoatMapUv:$&&k(U.clearcoatMap.channel),clearcoatNormalMapUv:z&&k(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&k(U.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&k(U.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&k(U.iridescenceMap.channel),iridescenceThicknessMapUv:At&&k(U.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&k(U.sheenColorMap.channel),sheenRoughnessMapUv:xt&&k(U.sheenRoughnessMap.channel),specularMapUv:yt&&k(U.specularMap.channel),specularColorMapUv:kt&&k(U.specularColorMap.channel),specularIntensityMapUv:tt&&k(U.specularIntensityMap.channel),transmissionMapUv:vt&&k(U.transmissionMap.channel),thicknessMapUv:pt&&k(U.thicknessMap.channel),alphaMapUv:It&&k(U.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Se||rn),vertexNormals:!!j.attributes.normal,vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(jt||It),fog:!!R,useFog:U.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:U.wireframe===!1&&(U.flatShading===!0||j.attributes.normal===void 0&&Se===!1&&(U.isMeshLambertMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isMeshPhysicalMaterial)),sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:Nt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numSunLights:Y.sun.length,numDirLights:Y.directional.length,numPointLights:Y.point.length,numSpotLights:Y.spot.length,numSpotLightMaps:Y.spotLightMap.length,numRectAreaLights:Y.rectArea.length,numHemiLights:Y.hemi.length,numSunLightShadows:Y.sunShadowMap.length,numDirLightShadows:Y.directionalShadowMap.length,numPointLightShadows:Y.pointShadowMap.length,numSpotLightShadows:Y.spotShadowMap.length,numSpotLightShadowsWithMaps:Y.numSpotLightShadowsWithMaps,numLightProbes:Y.numLightProbes,numLightProbeGrids:J.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:M.numPlanes,numClipIntersection:M.numIntersection,dithering:U.dithering,shadowMapEnabled:h.shadowMap.enabled&&ct.length>0,shadowMapType:h.shadowMap.type,toneMapping:Tt,decodeVideoTexture:jt&&U.map.isVideoTexture===!0&&he.getTransfer(U.map.colorSpace)===ge,decodeVideoTextureEmissive:ke&&U.emissiveMap.isVideoTexture===!0&&he.getTransfer(U.emissiveMap.colorSpace)===ge,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===fn,flipSided:U.side===on,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:ne&&U.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&U.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return re.vertexUv1s=E.has(1),re.vertexUv2s=E.has(2),re.vertexUv3s=E.has(3),E.clear(),re}function X(U){let Y=[];if(U.shaderID?Y.push(U.shaderID):(Y.push(U.customVertexShaderID),Y.push(U.customFragmentShaderID)),U.defines!==void 0)for(let ct in U.defines)Y.push(ct),Y.push(U.defines[ct]);return U.isRawShaderMaterial===!1&&(D(Y,U),L(Y,U),Y.push(h.outputColorSpace)),Y.push(U.customProgramCacheKey),Y.join()}function D(U,Y){U.push(Y.precision),U.push(Y.outputColorSpace),U.push(Y.envMapMode),U.push(Y.envMapPMREM),U.push(Y.envMapMaxLod),U.push(Y.envMapSize),U.push(Y.mapUv),U.push(Y.alphaMapUv),U.push(Y.lightMapUv),U.push(Y.aoMapUv),U.push(Y.bumpMapUv),U.push(Y.normalMapUv),U.push(Y.displacementMapUv),U.push(Y.emissiveMapUv),U.push(Y.metalnessMapUv),U.push(Y.roughnessMapUv),U.push(Y.anisotropyMapUv),U.push(Y.clearcoatMapUv),U.push(Y.clearcoatNormalMapUv),U.push(Y.clearcoatRoughnessMapUv),U.push(Y.diffuseRoughnessMapUv),U.push(Y.iridescenceMapUv),U.push(Y.iridescenceThicknessMapUv),U.push(Y.sheenColorMapUv),U.push(Y.sheenRoughnessMapUv),U.push(Y.specularMapUv),U.push(Y.specularColorMapUv),U.push(Y.specularIntensityMapUv),U.push(Y.transmissionMapUv),U.push(Y.thicknessMapUv),U.push(Y.combine),U.push(Y.fogExp2),U.push(Y.sizeAttenuation),U.push(Y.morphTargetsCount),U.push(Y.numSunLights),U.push(Y.numDirLights),U.push(Y.numPointLights),U.push(Y.numSpotLights),U.push(Y.numSpotLightMaps),U.push(Y.numHemiLights),U.push(Y.numRectAreaLights),U.push(Y.numSunLightShadows),U.push(Y.numDirLightShadows),U.push(Y.numPointLightShadows),U.push(Y.numSpotLightShadows),U.push(Y.numSpotLightShadowsWithMaps),U.push(Y.numLightProbes),U.push(Y.numLightProbeGrids),U.push(Y.shadowMapType),U.push(Y.toneMapping),U.push(Y.numClippingPlanes),U.push(Y.numClipIntersection),U.push(Y.depthPacking)}function L(U,Y){y.disableAll(),Y.instancing&&y.enable(0),Y.instancingColor&&y.enable(1),Y.instancingMorph&&y.enable(2),Y.matcap&&y.enable(3),Y.envMap&&y.enable(4),Y.normalMapObjectSpace&&y.enable(5),Y.normalMapTangentSpace&&y.enable(6),Y.clearcoat&&y.enable(7),Y.iridescence&&y.enable(8),Y.alphaTest&&y.enable(9),Y.vertexColors&&y.enable(10),Y.vertexAlphas&&y.enable(11),Y.vertexUv1s&&y.enable(12),Y.vertexUv2s&&y.enable(13),Y.vertexUv3s&&y.enable(14),Y.vertexTangents&&y.enable(15),Y.anisotropy&&y.enable(16),Y.alphaHash&&y.enable(17),Y.batching&&y.enable(18),Y.dispersion&&y.enable(19),Y.retroreflection&&y.enable(24),Y.diffuseRoughness&&y.enable(25),Y.batchingColor&&y.enable(20),Y.gradientMap&&y.enable(21),Y.packedNormalMap&&y.enable(22),Y.vertexNormals&&y.enable(23),U.push(y.mask),y.disableAll(),Y.fog&&y.enable(0),Y.useFog&&y.enable(1),Y.flatShading&&y.enable(2),Y.logarithmicDepthBuffer&&y.enable(3),Y.reversedDepthBuffer&&y.enable(4),Y.skinning&&y.enable(5),Y.morphTargets&&y.enable(6),Y.morphNormals&&y.enable(7),Y.morphColors&&y.enable(8),Y.premultipliedAlpha&&y.enable(9),Y.shadowMapEnabled&&y.enable(10),Y.doubleSided&&y.enable(11),Y.flipSided&&y.enable(12),Y.useDepthPacking&&y.enable(13),Y.dithering&&y.enable(14),Y.transmission&&y.enable(15),Y.sheen&&y.enable(16),Y.opaque&&y.enable(17),Y.pointsUvs&&y.enable(18),Y.decodeVideoTexture&&y.enable(19),Y.decodeVideoTextureEmissive&&y.enable(20),Y.alphaToCoverage&&y.enable(21),Y.numLightProbeGrids>0&&y.enable(22),Y.hasPositionAttribute&&y.enable(23),U.push(y.mask)}function B(U){let Y=P[U.type],ct;if(Y){let it=qn[Y];ct=ci.clone(it.uniforms)}else ct=U.uniforms;return ct}function q(U,Y){let ct=C.get(Y);return ct!==void 0?++ct.usedTimes:(ct=new w1(h,Y,U,f),A.push(ct),C.set(Y,ct)),ct}function Z(U){if(--U.usedTimes===0){let Y=A.indexOf(U);A[Y]=A[A.length-1],A.pop(),C.delete(U.cacheKey),U.destroy()}}function et(U){b.remove(U)}function K(){b.dispose()}return{getParameters:H,getProgramCacheKey:X,getUniforms:B,acquireProgram:q,releaseProgram:Z,releaseShaderCache:et,programs:A,dispose:K}}function I1(){let h=new WeakMap;function t(y){return h.has(y)}function n(y){let b=h.get(y);return b===void 0&&(b={},h.set(y,b)),b}function o(y){h.delete(y)}function f(y,b,E){h.get(y)[b]=E}function M(){h=new WeakMap}return{has:t,get:n,remove:o,update:f,dispose:M}}function F1(h,t){return h.groupOrder!==t.groupOrder?h.groupOrder-t.groupOrder:h.renderOrder!==t.renderOrder?h.renderOrder-t.renderOrder:h.material.id!==t.material.id?h.material.id-t.material.id:h.materialVariant!==t.materialVariant?h.materialVariant-t.materialVariant:h.z!==t.z?h.z-t.z:h.id-t.id}function Qc(h,t){return h.groupOrder!==t.groupOrder?h.groupOrder-t.groupOrder:h.renderOrder!==t.renderOrder?h.renderOrder-t.renderOrder:h.z!==t.z?t.z-h.z:h.id-t.id}function Jc(){let h=[],t=0,n=[],o=[],f=[];function M(){t=0,n.length=0,o.length=0,f.length=0}function y(P){let k=0;return P.isInstancedMesh&&(k+=2),P.isSkinnedMesh&&(k+=1),k}function b(P,k,H,X,D,L){let B=h[t];return B===void 0?(B={id:P.id,object:P,geometry:k,material:H,materialVariant:y(P),groupOrder:X,renderOrder:P.renderOrder,z:D,group:L},h[t]=B):(B.id=P.id,B.object=P,B.geometry=k,B.material=H,B.materialVariant=y(P),B.groupOrder=X,B.renderOrder=P.renderOrder,B.z=D,B.group=L),t++,B}function E(P,k,H,X,D,L,B){B.reversedDepth===!0&&(D=-D);let q=b(P,k,H,X,D,L);H.transmission>0?o.push(q):H.transparent===!0?f.push(q):n.push(q)}function A(P,k,H,X,D,L){let B=b(P,k,H,X,D,L);H.transmission>0?o.unshift(B):H.transparent===!0?f.unshift(B):n.unshift(B)}function C(P,k){n.length>1&&n.sort(P||F1),o.length>1&&o.sort(k||Qc),f.length>1&&f.sort(k||Qc)}function N(){for(let P=t,k=h.length;P<k;P++){let H=h[P];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:n,transmissive:o,transparent:f,init:M,push:E,unshift:A,finish:N,sort:C}}function k1(){let h=new WeakMap;function t(o,f){let M=h.get(o),y;return M===void 0?(y=new Jc,h.set(o,[y])):f>=M.length?(y=new Jc,M.push(y)):y=M[f],y}function n(){h=new WeakMap}return{get:t,dispose:n}}function L1(){let h={};return{get:function(t){if(h[t.id]!==void 0)return h[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new ot,color:new Vt};break;case"SpotLight":n={position:new ot,direction:new ot,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ot,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ot,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":n={color:new Vt,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return h[t.id]=n,n}}}function N1(){let h={};return{get:function(t){if(h[t.id]!==void 0)return h[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return h[t.id]=n,n}}}var D1=0;function U1(h,t){return(t.castShadow?2:0)-(h.castShadow?2:0)+(t.map?1:0)-(h.map?1:0)}function O1(h){let t=new L1,n=N1(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)o.probe.push(new ot);let f=new ot,M=new Me,y=new Me;function b(A){let C=0,N=0,P=0;for(let J=0;J<9;J++)o.probe[J].set(0,0,0);let k=0,H=0,X=0,D=0,L=0,B=0,q=0,Z=0,et=0,K=0,U=0,Y=0,ct=0,it=0;A.sort(U1);for(let J=0,R=A.length;J<R;J++){let j=A[J],gt=j.color,ft=j.intensity,nt=j.distance,Rt=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===bi?Rt=j.shadow.map.texture:Rt=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)C+=gt.r*ft,N+=gt.g*ft,P+=gt.b*ft;else if(j.isLightProbe){for(let Mt=0;Mt<9;Mt++)o.probe[Mt].addScaledVector(j.sh.coefficients[Mt],ft);it++}else if(j.isSunLight){let Mt=t.get(j);if(Mt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let bt=j.shadow,Et=n.get(j);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),o.sunShadow[H]=Et,o.sunShadowMap[H]=Rt;let Wt=bt.getViewportCount();for(let ae=0;ae<Wt;ae++)o.sunShadowMatrix[X+ae]=bt.getMatrix(ae),o.sunShadowCascade[X+ae]=bt._cascadeData[ae];X+=Wt,H++}o.sun[k]=Mt,k++}else if(j.isDirectionalLight){let Mt=t.get(j);if(Mt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let bt=j.shadow,Et=n.get(j);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize=bt.mapSize,o.directionalShadow[D]=Et,o.directionalShadowMap[D]=Rt,o.directionalShadowMatrix[D]=j.shadow.matrix,et++}o.directional[D]=Mt,D++}else if(j.isSpotLight){let Mt=t.get(j);Mt.position.setFromMatrixPosition(j.matrixWorld),Mt.color.copy(gt).multiplyScalar(ft),Mt.distance=nt,Mt.coneCos=Math.cos(j.angle),Mt.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Mt.decay=j.decay,o.spot[B]=Mt;let bt=j.shadow;if(j.map&&(o.spotLightMap[Y]=j.map,Y++,bt.updateMatrices(j),j.castShadow&&ct++),o.spotLightMatrix[B]=bt.matrix,j.castShadow){let Et=n.get(j);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize=bt.mapSize,o.spotShadow[B]=Et,o.spotShadowMap[B]=Rt,U++}B++}else if(j.isRectAreaLight){let Mt=t.get(j);Mt.color.copy(gt).multiplyScalar(ft),Mt.halfWidth.set(j.width*.5,0,0),Mt.halfHeight.set(0,j.height*.5,0),o.rectArea[q]=Mt,q++}else if(j.isPointLight){let Mt=t.get(j);if(Mt.color.copy(j.color).multiplyScalar(j.intensity),Mt.distance=j.distance,Mt.decay=j.decay,j.castShadow){let bt=j.shadow,Et=n.get(j);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize=bt.mapSize,Et.shadowCameraNear=bt.camera.near,Et.shadowCameraFar=bt.camera.far,o.pointShadow[L]=Et,o.pointShadowMap[L]=Rt,o.pointShadowMatrix[L]=j.shadow.matrix,K++}o.point[L]=Mt,L++}else if(j.isHemisphereLight){let Mt=t.get(j);Mt.skyColor.copy(j.color).multiplyScalar(ft),Mt.groundColor.copy(j.groundColor).multiplyScalar(ft),o.hemi[Z]=Mt,Z++}}q>0&&(h.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=zt.LTC_FLOAT_1,o.rectAreaLTC2=zt.LTC_FLOAT_2):(o.rectAreaLTC1=zt.LTC_HALF_1,o.rectAreaLTC2=zt.LTC_HALF_2)),o.ambient[0]=C,o.ambient[1]=N,o.ambient[2]=P;let O=o.hash;(O.sunLength!==k||O.directionalLength!==D||O.pointLength!==L||O.spotLength!==B||O.rectAreaLength!==q||O.hemiLength!==Z||O.numSunShadows!==H||O.numDirectionalShadows!==et||O.numPointShadows!==K||O.numSpotShadows!==U||O.numSpotMaps!==Y||O.numLightProbes!==it)&&(o.sun.length=k,o.directional.length=D,o.spot.length=B,o.rectArea.length=q,o.point.length=L,o.hemi.length=Z,o.sunShadow.length=H,o.sunShadowMap.length=H,o.sunShadowMatrix.length=X,o.sunShadowCascade.length=X,o.directionalShadow.length=et,o.directionalShadowMap.length=et,o.directionalShadowMatrix.length=et,o.pointShadow.length=K,o.pointShadowMap.length=K,o.pointShadowMatrix.length=K,o.spotShadow.length=U,o.spotShadowMap.length=U,o.spotLightMatrix.length=U+Y-ct,o.spotLightMap.length=Y,o.numSpotLightShadowsWithMaps=ct,o.numLightProbes=it,O.sunLength=k,O.directionalLength=D,O.pointLength=L,O.spotLength=B,O.rectAreaLength=q,O.hemiLength=Z,O.numSunShadows=H,O.numDirectionalShadows=et,O.numPointShadows=K,O.numSpotShadows=U,O.numSpotMaps=Y,O.numLightProbes=it,o.version=D1++)}function E(A,C){let N=0,P=0,k=0,H=0,X=0,D=0,L=C.matrixWorldInverse;for(let B=0,q=A.length;B<q;B++){let Z=A[B];if(Z.isSunLight){let et=o.sun[N];et.direction.setFromMatrixPosition(Z.matrixWorld),et.direction.transformDirection(L),N++}else if(Z.isDirectionalLight){let et=o.directional[P];et.direction.setFromMatrixPosition(Z.matrixWorld),f.setFromMatrixPosition(Z.target.matrixWorld),et.direction.sub(f),et.direction.transformDirection(L),P++}else if(Z.isSpotLight){let et=o.spot[H];et.position.setFromMatrixPosition(Z.matrixWorld),et.position.applyMatrix4(L),et.direction.setFromMatrixPosition(Z.matrixWorld),f.setFromMatrixPosition(Z.target.matrixWorld),et.direction.sub(f),et.direction.transformDirection(L),H++}else if(Z.isRectAreaLight){let et=o.rectArea[X];et.position.setFromMatrixPosition(Z.matrixWorld),et.position.applyMatrix4(L),y.identity(),M.copy(Z.matrixWorld),M.premultiply(L),y.extractRotation(M),et.halfWidth.set(Z.width*.5,0,0),et.halfHeight.set(0,Z.height*.5,0),et.halfWidth.applyMatrix4(y),et.halfHeight.applyMatrix4(y),X++}else if(Z.isPointLight){let et=o.point[k];et.position.setFromMatrixPosition(Z.matrixWorld),et.position.applyMatrix4(L),k++}else if(Z.isHemisphereLight){let et=o.hemi[D];et.direction.setFromMatrixPosition(Z.matrixWorld),et.direction.transformDirection(L),D++}}}return{setup:b,setupView:E,state:o}}function $c(h){let t=new O1(h),n=[],o=[],f=[];function M(N){C.camera=N,n.length=0,o.length=0,f.length=0}function y(N){N.isLightProbeGrid?f.push(N):n.push(N)}function b(N){o.push(N)}function E(){t.setup(n),f.sort((N,P)=>N.priority-P.priority||N.id-P.id)}function A(N){t.setupView(n,N)}let C={lightsArray:n,shadowsArray:o,lightProbeGridArray:f,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:M,state:C,setupLights:E,setupLightsView:A,pushLight:y,pushShadow:b}}function B1(h){let t=new WeakMap;function n(f,M=0){let y=t.get(f),b;return y===void 0?(b=new $c(h),t.set(f,[b])):M>=y.length?(b=new $c(h),y.push(b)):b=y[M],b}function o(){t=new WeakMap}return{get:n,dispose:o}}var z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
}`,V1=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],G1=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],Kc=new Me,wr=new ot,$0=new ot;function q1(h,t,n){let o=new _i,f=new Kt,M=new Kt,y=new Te,b=new Pa,E=new Ia,A={},C=n.maxTextureSize,N={[Si]:on,[on]:Si,[fn]:fn},P=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:z1,fragmentShader:H1}),k=P.clone();k.defines.HORIZONTAL_PASS=1;let H=new un;H.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let X=new Ie(H,P),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let L=this.type;this.render=function(K,U,Y){if(D.enabled===!1||D.autoUpdate===!1&&D.needsUpdate===!1||K.length===0)return;this.type===Xl&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let ct=h.getRenderTarget(),it=h.getActiveCubeFace(),O=h.getActiveMipmapLevel(),J=h.state;J.setBlending(ri),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let R=L!==this.type;R&&U.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(gt=>gt.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,gt=K.length;j<gt;j++){let ft=K[j],nt=ft.shadow;if(nt===void 0){ee("WebGLShadowMap:",ft,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;f.copy(nt.mapSize);let Rt=nt.getFrameExtents();f.multiply(Rt),M.copy(nt.mapSize),(f.x>C||f.y>C)&&(f.x>C&&(M.x=Math.floor(C/Rt.x),f.x=M.x*Rt.x,nt.mapSize.x=M.x),f.y>C&&(M.y=Math.floor(C/Rt.y),f.y=M.y*Rt.y,nt.mapSize.y=M.y));let Mt=h.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=Mt,nt.map===null||R===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===Ss){if(ft.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new Pe(f.x,f.y,{format:bi,type:He,minFilter:an,magFilter:an,generateMipmaps:!1}),nt.map.texture.name=ft.name+".shadowMap",nt.map.depthTexture=new si(f.x,f.y,En),nt.map.depthTexture.name=ft.name+".shadowMapDepth",nt.map.depthTexture.format=ei,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Ye,nt.map.depthTexture.magFilter=Ye}else ft.isPointLight?(nt.map=new Cr(f.x),nt.map.depthTexture=new ar(f.x,kn)):(nt.map=new Pe(f.x,f.y),nt.map.depthTexture=new si(f.x,f.y,kn)),nt.map.depthTexture.name=ft.name+".shadowMap",nt.map.depthTexture.format=ei,this.type===dr?(nt.map.depthTexture.compareFunction=Mt?O0:U0,nt.map.depthTexture.minFilter=an,nt.map.depthTexture.magFilter=an):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Ye,nt.map.depthTexture.magFilter=Ye);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==f.x||nt.map.height!==f.y)&&nt.map.setSize(f.x,f.y);let bt=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();ft.isPointLight!==!0&&nt.updateMatrices(ft,Y);let Et=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:Y.layers;for(let Wt=0;Wt<bt;Wt++){let ae=nt.getCamera(Wt);if(ft.isPointLight){let _t=nt.camera,Ot=nt.matrix,Gt=ft.distance||_t.far;Gt!==_t.far&&(_t.far=Gt,_t.updateProjectionMatrix()),wr.setFromMatrixPosition(ft.matrixWorld),_t.position.copy(wr),$0.copy(_t.position),$0.add(V1[Wt]),_t.up.copy(G1[Wt]),_t.lookAt($0),_t.updateMatrixWorld(),Ot.makeTranslation(-wr.x,-wr.y,-wr.z),Kc.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(Kc,_t.coordinateSystem,_t.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)h.setRenderTarget(nt.map,Wt),h.clear();else{Wt===0&&(h.setRenderTarget(nt.map),h.clear());let _t=nt.getViewport(Wt);y.set(M.x*_t.x,M.y*_t.y,M.x*_t.z,M.y*_t.w),J.viewport(y)}o=nt.getFrustum(Wt),Z(U,Y,ae,ft,Et,this.type)}nt.isPointLightShadow!==!0&&this.type===Ss&&B(nt,Y),nt.needsUpdate=!1}L=this.type,D.needsUpdate=!1,h.setRenderTarget(ct,it,O)};function B(K,U){let Y=t.update(X);P.defines.VSM_SAMPLES!==K.blurSamples&&(P.defines.VSM_SAMPLES=K.blurSamples,k.defines.VSM_SAMPLES=K.blurSamples,P.needsUpdate=!0,k.needsUpdate=!0),K.mapPass===null?K.mapPass=new Pe(f.x,f.y,{format:bi,type:He}):(K.mapPass.width!==K.map.width||K.mapPass.height!==K.map.height)&&K.mapPass.setSize(K.map.width,K.map.height),P.uniforms.shadow_pass.value=K.map.depthTexture,P.uniforms.resolution.value.set(K.map.width,K.map.height),P.uniforms.radius.value=K.radius,h.setRenderTarget(K.mapPass),h.clear(),h.renderBufferDirect(U,null,Y,P,X,null),k.uniforms.shadow_pass.value=K.mapPass.texture,k.uniforms.resolution.value.set(K.map.width,K.map.height),k.uniforms.radius.value=K.radius,h.setRenderTarget(K.map),h.clear(),h.renderBufferDirect(U,null,Y,k,X,null)}function q(K,U,Y,ct){let it=null,O=Y.isPointLight===!0?K.customDistanceMaterial:K.customDepthMaterial;if(O!==void 0)it=O;else if(it=Y.isPointLight===!0?E:b,h.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let J=it.uuid,R=U.uuid,j=A[J];j===void 0&&(j={},A[J]=j);let gt=j[R];gt===void 0&&(gt=it.clone(),j[R]=gt,U.addEventListener("dispose",et)),it=gt}if(it.visible=U.visible,it.wireframe=U.wireframe,ct===Ss?it.side=U.shadowSide!==null?U.shadowSide:U.side:it.side=U.shadowSide!==null?U.shadowSide:N[U.side],it.alphaMap=U.alphaMap,it.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,it.map=U.map,it.clipShadows=U.clipShadows,it.clippingPlanes=U.clippingPlanes,it.clipIntersection=U.clipIntersection,it.displacementMap=U.displacementMap,it.displacementScale=U.displacementScale,it.displacementBias=U.displacementBias,it.wireframeLinewidth=U.wireframeLinewidth,it.linewidth=U.linewidth,Y.isPointLight===!0&&it.isMeshDistanceMaterial===!0){let J=h.properties.get(it);J.light=Y}return it}function Z(K,U,Y,ct,it,O){if(K.visible===!1)return;if(K.layers.test(it)&&(K.isMesh||K.isLine||K.isPoints)&&(K.castShadow||K.receiveShadow&&O===Ss)&&(!K.frustumCulled||K.intersectsFrustum(o))){K.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,K.matrixWorld);let j=t.update(K),gt=K.material;if(Array.isArray(gt)){let ft=j.groups;for(let nt=0,Rt=ft.length;nt<Rt;nt++){let Mt=ft[nt],bt=gt[Mt.materialIndex];if(bt&&bt.visible){let Et=q(K,bt,ct,O);K.onBeforeShadow(h,K,U,Y,j,Et,Mt),h.renderBufferDirect(Y,null,j,Et,K,Mt),K.onAfterShadow(h,K,U,Y,j,Et,Mt)}}}else if(gt.visible){let ft=q(K,gt,ct,O);K.onBeforeShadow(h,K,U,Y,j,ft,null),h.renderBufferDirect(Y,null,j,ft,K,null),K.onAfterShadow(h,K,U,Y,j,ft,null)}}let R=K.children;for(let j=0,gt=R.length;j<gt;j++)Z(R[j],U,Y,ct,it,O)}function et(K){K.target.removeEventListener("dispose",et);for(let Y in A){let ct=A[Y],it=K.target.uuid;it in ct&&(ct[it].dispose(),delete ct[it])}}}function W1(h,t){function n(){let tt=!1,vt=new Te,pt=null,Lt=new Te(0,0,0,0);return{setMask:function(It){pt!==It&&!tt&&(h.colorMask(It,It,It,It),pt=It)},setLocked:function(It){tt=It},setClear:function(It,Ft,Ht,ne,Tt){Tt===!0&&(It*=ne,Ft*=ne,Ht*=ne),vt.set(It,Ft,Ht,ne),Lt.equals(vt)===!1&&(h.clearColor(It,Ft,Ht,ne),Lt.copy(vt))},reset:function(){tt=!1,pt=null,Lt.set(-1,0,0,0)}}}function o(){let tt=!1,vt=!1,pt=null,Lt=null,It=null;return{setReversed:function(Ft){if(vt!==Ft){let Ht=t.get("EXT_clip_control");Ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),vt=Ft;let ne=It;It=null,this.setClear(ne)}},getReversed:function(){return vt},setTest:function(Ft){Ft?Nt(h.DEPTH_TEST):w(h.DEPTH_TEST)},setMask:function(Ft){pt!==Ft&&!tt&&(h.depthMask(Ft),pt=Ft)},setFunc:function(Ft){if(vt&&(Ft=Tc[Ft]),Lt!==Ft){switch(Ft){case ma:h.depthFunc(h.NEVER);break;case ga:h.depthFunc(h.ALWAYS);break;case Ma:h.depthFunc(h.LESS);break;case ls:h.depthFunc(h.LEQUAL);break;case _a:h.depthFunc(h.EQUAL);break;case xa:h.depthFunc(h.GEQUAL);break;case ya:h.depthFunc(h.GREATER);break;case va:h.depthFunc(h.NOTEQUAL);break;default:h.depthFunc(h.LEQUAL)}Lt=Ft}},setLocked:function(Ft){tt=Ft},setClear:function(Ft){It!==Ft&&(It=Ft,vt&&(Ft=1-Ft),h.clearDepth(Ft))},reset:function(){tt=!1,pt=null,Lt=null,It=null,vt=!1}}}function f(){let tt=!1,vt=null,pt=null,Lt=null,It=null,Ft=null,Ht=null,ne=null,Tt=null;return{setTest:function(Yt){tt||(Yt?Nt(h.STENCIL_TEST):w(h.STENCIL_TEST))},setMask:function(Yt){vt!==Yt&&!tt&&(h.stencilMask(Yt),vt=Yt)},setFunc:function(Yt,re,Dt){(pt!==Yt||Lt!==re||It!==Dt)&&(h.stencilFunc(Yt,re,Dt),pt=Yt,Lt=re,It=Dt)},setOp:function(Yt,re,Dt){(Ft!==Yt||Ht!==re||ne!==Dt)&&(h.stencilOp(Yt,re,Dt),Ft=Yt,Ht=re,ne=Dt)},setLocked:function(Yt){tt=Yt},setClear:function(Yt){Tt!==Yt&&(h.clearStencil(Yt),Tt=Yt)},reset:function(){tt=!1,vt=null,pt=null,Lt=null,It=null,Ft=null,Ht=null,ne=null,Tt=null}}}let M=new n,y=new o,b=new f,E={},A=new WeakMap,C={},N={},P={},k=new WeakMap,H=[],X=null,D=!1,L=null,B=null,q=null,Z=null,et=null,K=null,U=null,Y=new Vt(0,0,0),ct=0,it=!1,O=null,J=null,R=null,j=null,gt=null,ft=h.getParameter(h.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,Rt=0,Mt=h.getParameter(h.VERSION);Mt.indexOf("WebGL")!==-1?(Rt=parseFloat(/^WebGL (\d)/.exec(Mt)[1]),nt=Rt>=1):Mt.indexOf("OpenGL ES")!==-1&&(Rt=parseFloat(/^OpenGL ES (\d)/.exec(Mt)[1]),nt=Rt>=2);let bt=null,Et={},Wt=h.getParameter(h.SCISSOR_BOX),ae=h.getParameter(h.VIEWPORT),_t=new Te().fromArray(Wt),Ot=new Te().fromArray(ae);function Gt(tt,vt,pt,Lt){let It=new Uint8Array(4),Ft=h.createTexture();h.bindTexture(tt,Ft),h.texParameteri(tt,h.TEXTURE_MIN_FILTER,h.NEAREST),h.texParameteri(tt,h.TEXTURE_MAG_FILTER,h.NEAREST);for(let Ht=0;Ht<pt;Ht++)tt===h.TEXTURE_3D||tt===h.TEXTURE_2D_ARRAY?h.texImage3D(vt,0,h.RGBA,1,1,Lt,0,h.RGBA,h.UNSIGNED_BYTE,It):h.texImage2D(vt+Ht,0,h.RGBA,1,1,0,h.RGBA,h.UNSIGNED_BYTE,It);return Ft}let $t={};$t[h.TEXTURE_2D]=Gt(h.TEXTURE_2D,h.TEXTURE_2D,1),$t[h.TEXTURE_CUBE_MAP]=Gt(h.TEXTURE_CUBE_MAP,h.TEXTURE_CUBE_MAP_POSITIVE_X,6),$t[h.TEXTURE_2D_ARRAY]=Gt(h.TEXTURE_2D_ARRAY,h.TEXTURE_2D_ARRAY,1,1),$t[h.TEXTURE_3D]=Gt(h.TEXTURE_3D,h.TEXTURE_3D,1,1),M.setClear(0,0,0,1),y.setClear(1),b.setClear(0),Nt(h.DEPTH_TEST),y.setFunc(ls),Re(!1),Se(A0),Nt(h.CULL_FACE),Ue(ri);function Nt(tt){C[tt]!==!0&&(h.enable(tt),C[tt]=!0)}function w(tt){C[tt]!==!1&&(h.disable(tt),C[tt]=!1)}function qt(tt,vt){return P[tt]!==vt?(h.bindFramebuffer(tt,vt),P[tt]=vt,tt===h.DRAW_FRAMEBUFFER&&(P[h.FRAMEBUFFER]=vt),tt===h.FRAMEBUFFER&&(P[h.DRAW_FRAMEBUFFER]=vt),!0):!1}function jt(tt,vt){let pt=H,Lt=!1;if(tt){pt=k.get(vt),pt===void 0&&(pt=[],k.set(vt,pt));let It=tt.textures;if(pt.length!==It.length||pt[0]!==h.COLOR_ATTACHMENT0){for(let Ft=0,Ht=It.length;Ft<Ht;Ft++)pt[Ft]=h.COLOR_ATTACHMENT0+Ft;pt.length=It.length,Lt=!0}}else pt[0]!==h.BACK&&(pt[0]=h.BACK,Lt=!0);Lt&&h.drawBuffers(pt)}function ht(tt){return X!==tt?(h.useProgram(tt),X=tt,!0):!1}let Bt={[Ui]:h.FUNC_ADD,[Zl]:h.FUNC_SUBTRACT,[Ql]:h.FUNC_REVERSE_SUBTRACT};Bt[Jl]=h.MIN,Bt[$l]=h.MAX;let te={[Kl]:h.ZERO,[jl]:h.ONE,[tc]:h.SRC_COLOR,[w0]:h.SRC_ALPHA,[ac]:h.SRC_ALPHA_SATURATE,[sc]:h.DST_COLOR,[nc]:h.DST_ALPHA,[ec]:h.ONE_MINUS_SRC_COLOR,[R0]:h.ONE_MINUS_SRC_ALPHA,[rc]:h.ONE_MINUS_DST_COLOR,[ic]:h.ONE_MINUS_DST_ALPHA,[oc]:h.CONSTANT_COLOR,[lc]:h.ONE_MINUS_CONSTANT_COLOR,[cc]:h.CONSTANT_ALPHA,[hc]:h.ONE_MINUS_CONSTANT_ALPHA};function Ue(tt,vt,pt,Lt,It,Ft,Ht,ne,Tt,Yt){if(tt===ri){D===!0&&(w(h.BLEND),D=!1);return}if(D===!1&&(Nt(h.BLEND),D=!0),tt!==Yl){if(tt!==L||Yt!==it){if((B!==Ui||et!==Ui)&&(h.blendEquation(h.FUNC_ADD),B=Ui,et=Ui),Yt)switch(tt){case bs:h.blendFuncSeparate(h.ONE,h.ONE_MINUS_SRC_ALPHA,h.ONE,h.ONE_MINUS_SRC_ALPHA);break;case Di:h.blendFunc(h.ONE,h.ONE);break;case E0:h.blendFuncSeparate(h.ZERO,h.ONE_MINUS_SRC_COLOR,h.ZERO,h.ONE);break;case T0:h.blendFuncSeparate(h.DST_COLOR,h.ONE_MINUS_SRC_ALPHA,h.ZERO,h.ONE);break;default:oe("WebGLState: Invalid blending: ",tt);break}else switch(tt){case bs:h.blendFuncSeparate(h.SRC_ALPHA,h.ONE_MINUS_SRC_ALPHA,h.ONE,h.ONE_MINUS_SRC_ALPHA);break;case Di:h.blendFuncSeparate(h.SRC_ALPHA,h.ONE,h.ONE,h.ONE);break;case E0:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case T0:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",tt);break}q=null,Z=null,K=null,U=null,Y.set(0,0,0),ct=0,L=tt,it=Yt}return}It=It||vt,Ft=Ft||pt,Ht=Ht||Lt,(vt!==B||It!==et)&&(h.blendEquationSeparate(Bt[vt],Bt[It]),B=vt,et=It),(pt!==q||Lt!==Z||Ft!==K||Ht!==U)&&(h.blendFuncSeparate(te[pt],te[Lt],te[Ft],te[Ht]),q=pt,Z=Lt,K=Ft,U=Ht),(ne.equals(Y)===!1||Tt!==ct)&&(h.blendColor(ne.r,ne.g,ne.b,Tt),Y.copy(ne),ct=Tt),L=tt,it=!1}function we(tt,vt){tt.side===fn?w(h.CULL_FACE):Nt(h.CULL_FACE);let pt=tt.side===on;vt&&(pt=!pt),Re(pt),tt.blending===bs&&tt.transparent===!1?Ue(ri):Ue(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),y.setFunc(tt.depthFunc),y.setTest(tt.depthTest),y.setMask(tt.depthWrite),M.setMask(tt.colorWrite);let Lt=tt.stencilWrite;b.setTest(Lt),Lt&&(b.setMask(tt.stencilWriteMask),b.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),b.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),ke(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?Nt(h.SAMPLE_ALPHA_TO_COVERAGE):w(h.SAMPLE_ALPHA_TO_COVERAGE)}function Re(tt){O!==tt&&(tt?h.frontFace(h.CW):h.frontFace(h.CCW),O=tt)}function Se(tt){tt!==ql?(Nt(h.CULL_FACE),tt!==J&&(tt===A0?h.cullFace(h.BACK):tt===Wl?h.cullFace(h.FRONT):h.cullFace(h.FRONT_AND_BACK))):w(h.CULL_FACE),J=tt}function _n(tt){tt!==R&&(nt&&h.lineWidth(tt),R=tt)}function ke(tt,vt,pt){tt?(Nt(h.POLYGON_OFFSET_FILL),(j!==vt||gt!==pt)&&(j=vt,gt=pt,y.getReversed()&&(vt=-vt,pt=-pt),h.polygonOffset(vt,pt))):w(h.POLYGON_OFFSET_FILL)}function cn(tt){tt?Nt(h.SCISSOR_TEST):w(h.SCISSOR_TEST)}function hn(tt){tt===void 0&&(tt=h.TEXTURE0+ft-1),bt!==tt&&(h.activeTexture(tt),bt=tt)}function rn(tt,vt,pt){pt===void 0&&(bt===null?pt=h.TEXTURE0+ft-1:pt=bt);let Lt=Et[pt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Et[pt]=Lt),(Lt.type!==tt||Lt.texture!==vt)&&(bt!==pt&&(h.activeTexture(pt),bt=pt),h.bindTexture(tt,vt||$t[tt]),Lt.type=tt,Lt.texture=vt)}function at(){let tt=Et[bt];tt!==void 0&&tt.type!==void 0&&(h.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function Ze(){try{h.compressedTexImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function ye(){try{h.compressedTexImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function _e(){try{h.texSubImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function Ut(){try{h.texSubImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function Le(){try{h.compressedTexSubImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function Qt(){try{h.compressedTexSubImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function se(){try{h.texStorage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function $(){try{h.texStorage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function z(){try{h.texImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function ut(){try{h.texImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function wt(tt){return N[tt]!==void 0?N[tt]:h.getParameter(tt)}function mt(tt,vt){N[tt]!==vt&&(h.pixelStorei(tt,vt),N[tt]=vt)}function At(tt){_t.equals(tt)===!1&&(h.scissor(tt.x,tt.y,tt.z,tt.w),_t.copy(tt))}function Pt(tt){Ot.equals(tt)===!1&&(h.viewport(tt.x,tt.y,tt.z,tt.w),Ot.copy(tt))}function xt(tt,vt){let pt=A.get(vt);pt===void 0&&(pt=new WeakMap,A.set(vt,pt));let Lt=pt.get(tt);Lt===void 0&&(Lt=h.getUniformBlockIndex(vt,tt.name),h.uniformBlockBinding(vt,Lt,Lt),pt.set(tt,Lt))}function yt(tt,vt,pt){let It=A.get(vt).get(tt);E[It]!==pt&&(h.bindBufferBase(h.UNIFORM_BUFFER,It,pt),E[It]=pt)}function kt(){h.disable(h.BLEND),h.disable(h.CULL_FACE),h.disable(h.DEPTH_TEST),h.disable(h.POLYGON_OFFSET_FILL),h.disable(h.SCISSOR_TEST),h.disable(h.STENCIL_TEST),h.disable(h.SAMPLE_ALPHA_TO_COVERAGE),h.blendEquation(h.FUNC_ADD),h.blendFunc(h.ONE,h.ZERO),h.blendFuncSeparate(h.ONE,h.ZERO,h.ONE,h.ZERO),h.blendColor(0,0,0,0),h.colorMask(!0,!0,!0,!0),h.clearColor(0,0,0,0),h.depthMask(!0),h.depthFunc(h.LESS),y.setReversed(!1),h.clearDepth(1),h.stencilMask(4294967295),h.stencilFunc(h.ALWAYS,0,4294967295),h.stencilOp(h.KEEP,h.KEEP,h.KEEP),h.clearStencil(0),h.cullFace(h.BACK),h.frontFace(h.CCW),h.polygonOffset(0,0),h.activeTexture(h.TEXTURE0),h.bindFramebuffer(h.FRAMEBUFFER,null),h.bindFramebuffer(h.DRAW_FRAMEBUFFER,null),h.bindFramebuffer(h.READ_FRAMEBUFFER,null),h.useProgram(null),h.lineWidth(1),h.scissor(0,0,h.canvas.width,h.canvas.height),h.viewport(0,0,h.canvas.width,h.canvas.height),h.pixelStorei(h.PACK_ALIGNMENT,4),h.pixelStorei(h.UNPACK_ALIGNMENT,4),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,!1),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,h.BROWSER_DEFAULT_WEBGL),h.pixelStorei(h.PACK_ROW_LENGTH,0),h.pixelStorei(h.PACK_SKIP_PIXELS,0),h.pixelStorei(h.PACK_SKIP_ROWS,0),h.pixelStorei(h.UNPACK_ROW_LENGTH,0),h.pixelStorei(h.UNPACK_IMAGE_HEIGHT,0),h.pixelStorei(h.UNPACK_SKIP_PIXELS,0),h.pixelStorei(h.UNPACK_SKIP_ROWS,0),h.pixelStorei(h.UNPACK_SKIP_IMAGES,0),C={},N={},bt=null,Et={},P={},E={},k=new WeakMap,H=[],X=null,D=!1,L=null,B=null,q=null,Z=null,et=null,K=null,U=null,Y=new Vt(0,0,0),ct=0,it=!1,O=null,J=null,R=null,j=null,gt=null,_t.set(0,0,h.canvas.width,h.canvas.height),Ot.set(0,0,h.canvas.width,h.canvas.height),M.reset(),y.reset(),b.reset()}return{buffers:{color:M,depth:y,stencil:b},enable:Nt,disable:w,bindFramebuffer:qt,drawBuffers:jt,useProgram:ht,setBlending:Ue,setMaterial:we,setFlipSided:Re,setCullFace:Se,setLineWidth:_n,setPolygonOffset:ke,setScissorTest:cn,activeTexture:hn,bindTexture:rn,unbindTexture:at,compressedTexImage2D:Ze,compressedTexImage3D:ye,texImage2D:z,texImage3D:ut,pixelStorei:mt,getParameter:wt,updateUBOMapping:xt,uniformBlockBinding:yt,texStorage2D:se,texStorage3D:$,texSubImage2D:_e,texSubImage3D:Ut,compressedTexSubImage2D:Le,compressedTexSubImage3D:Qt,scissor:At,viewport:Pt,reset:kt}}function X1(h,t,n,o,f,M,y){let b=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,E=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Kt,C=new WeakMap,N=new Set,P,k=new WeakMap,H=new Set,X=new FinalizationRegistry($=>H.delete($)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L($,z){return D?new OffscreenCanvas($,z):hs("canvas")}function B($,z,ut){let wt=1,mt=se($);if((mt.width>ut||mt.height>ut)&&(wt=ut/Math.max(mt.width,mt.height)),wt<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){let At=Math.floor(wt*mt.width),Pt=Math.floor(wt*mt.height);P===void 0&&(P=L(At,Pt));let xt=z?L(At,Pt):P;return xt.width=At,xt.height=Pt,xt.getContext("2d").drawImage($,0,0,At,Pt),ee("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+At+"x"+Pt+")."),xt}else return"data"in $&&ee("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),$;return $}function q($){return $.generateMipmaps}function Z($){h.generateMipmap($)}function et($){return $.isWebGLCubeRenderTarget?h.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?h.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?h.TEXTURE_2D_ARRAY:h.TEXTURE_2D}function K($,z,ut,wt,mt,At=!1){if($!==null){if(h[$]!==void 0)return h[$];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let Pt;wt&&(Pt=t.get("EXT_texture_norm16"),Pt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=z;if(z===h.RED&&(ut===h.FLOAT&&(xt=h.R32F),ut===h.HALF_FLOAT&&(xt=h.R16F),ut===h.UNSIGNED_BYTE&&(xt=h.R8),ut===h.UNSIGNED_SHORT&&Pt&&(xt=Pt.R16_EXT),ut===h.SHORT&&Pt&&(xt=Pt.R16_SNORM_EXT)),z===h.RED_INTEGER&&(ut===h.UNSIGNED_BYTE&&(xt=h.R8UI),ut===h.UNSIGNED_SHORT&&(xt=h.R16UI),ut===h.UNSIGNED_INT&&(xt=h.R32UI),ut===h.BYTE&&(xt=h.R8I),ut===h.SHORT&&(xt=h.R16I),ut===h.INT&&(xt=h.R32I)),z===h.RG&&(ut===h.FLOAT&&(xt=h.RG32F),ut===h.HALF_FLOAT&&(xt=h.RG16F),ut===h.UNSIGNED_BYTE&&(xt=h.RG8),ut===h.UNSIGNED_SHORT&&Pt&&(xt=Pt.RG16_EXT),ut===h.SHORT&&Pt&&(xt=Pt.RG16_SNORM_EXT)),z===h.RG_INTEGER&&(ut===h.UNSIGNED_BYTE&&(xt=h.RG8UI),ut===h.UNSIGNED_SHORT&&(xt=h.RG16UI),ut===h.UNSIGNED_INT&&(xt=h.RG32UI),ut===h.BYTE&&(xt=h.RG8I),ut===h.SHORT&&(xt=h.RG16I),ut===h.INT&&(xt=h.RG32I)),z===h.RGB_INTEGER&&(ut===h.UNSIGNED_BYTE&&(xt=h.RGB8UI),ut===h.UNSIGNED_SHORT&&(xt=h.RGB16UI),ut===h.UNSIGNED_INT&&(xt=h.RGB32UI),ut===h.BYTE&&(xt=h.RGB8I),ut===h.SHORT&&(xt=h.RGB16I),ut===h.INT&&(xt=h.RGB32I)),z===h.RGBA_INTEGER&&(ut===h.UNSIGNED_BYTE&&(xt=h.RGBA8UI),ut===h.UNSIGNED_SHORT&&(xt=h.RGBA16UI),ut===h.UNSIGNED_INT&&(xt=h.RGBA32UI),ut===h.BYTE&&(xt=h.RGBA8I),ut===h.SHORT&&(xt=h.RGBA16I),ut===h.INT&&(xt=h.RGBA32I)),z===h.RGB&&(ut===h.UNSIGNED_SHORT&&Pt&&(xt=Pt.RGB16_EXT),ut===h.SHORT&&Pt&&(xt=Pt.RGB16_SNORM_EXT),ut===h.UNSIGNED_INT_5_9_9_9_REV&&(xt=h.RGB9_E5),ut===h.UNSIGNED_INT_10F_11F_11F_REV&&(xt=h.R11F_G11F_B10F)),z===h.RGBA){let yt=At?Js:he.getTransfer(mt);ut===h.FLOAT&&(xt=h.RGBA32F),ut===h.HALF_FLOAT&&(xt=h.RGBA16F),ut===h.UNSIGNED_BYTE&&(xt=yt===ge?h.SRGB8_ALPHA8:h.RGBA8),ut===h.UNSIGNED_SHORT&&Pt&&(xt=Pt.RGBA16_EXT),ut===h.SHORT&&Pt&&(xt=Pt.RGBA16_SNORM_EXT),ut===h.UNSIGNED_SHORT_4_4_4_4&&(xt=h.RGBA4),ut===h.UNSIGNED_SHORT_5_5_5_1&&(xt=h.RGB5_A1)}return(xt===h.R16F||xt===h.R32F||xt===h.RG16F||xt===h.RG32F||xt===h.RGBA16F||xt===h.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function U($,z){let ut;return $?z===null||z===kn||z===zi?ut=h.DEPTH24_STENCIL8:z===En?ut=h.DEPTH32F_STENCIL8:z===Es&&(ut=h.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===kn||z===zi?ut=h.DEPTH_COMPONENT24:z===En?ut=h.DEPTH_COMPONENT32F:z===Es&&(ut=h.DEPTH_COMPONENT16),ut}function Y($,z){return q($)===!0||$.isFramebufferTexture&&$.minFilter!==Ye&&$.minFilter!==an?Math.log2(Math.max(z.width,z.height))+1:$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?z.mipmaps.length:1}function ct($){let z=new WeakRef($);o.get($).__ref=z,H.add(z),X.register($,z,z)}function it($){let z=o.get($).__ref;z!==void 0&&(H.delete(z),X.unregister(z))}function O($){R($.target)}function J($){j($.target)}function R($){$.removeEventListener("dispose",O),it($),ft($),$.isVideoTexture&&C.delete($),$.isHTMLTexture&&N.delete($)}function j($){$.removeEventListener("dispose",J),it($),Rt($)}function gt(){for(let $ of H){let z=$.deref();z!==void 0&&(z.isRenderTarget===!0?j(z):R(z))}H.clear(),N.clear()}function ft($){let z=o.get($);if(z.__webglInit===void 0)return;let ut=$.source,wt=k.get(ut);if(wt){let mt=wt[z.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&nt($),Object.keys(wt).length===0&&k.delete(ut)}o.remove($)}function nt($){let z=o.get($);h.deleteTexture(z.__webglTexture);let ut=$.source,wt=k.get(ut);delete wt[z.__cacheKey],y.memory.textures--}function Rt($){let z=o.get($);z.__depthDisposeCallback&&z.__depthDisposeCallback();let ut=$.depthTexture;if(ut&&ut.renderTarget===$&&R(ut),$.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(z.__webglFramebuffer[mt]))for(let At=0;At<z.__webglFramebuffer[mt].length;At++)h.deleteFramebuffer(z.__webglFramebuffer[mt][At]);else h.deleteFramebuffer(z.__webglFramebuffer[mt]);z.__webglDepthbuffer&&h.deleteRenderbuffer(z.__webglDepthbuffer[mt])}else{if(Array.isArray(z.__webglFramebuffer))for(let mt=0;mt<z.__webglFramebuffer.length;mt++)h.deleteFramebuffer(z.__webglFramebuffer[mt]);else h.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&h.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&h.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let mt=0;mt<z.__webglColorRenderbuffer.length;mt++)z.__webglColorRenderbuffer[mt]&&h.deleteRenderbuffer(z.__webglColorRenderbuffer[mt]);z.__webglDepthRenderbuffer&&h.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let wt=$.textures;for(let mt=0,At=wt.length;mt<At;mt++){let Pt=o.get(wt[mt]);Pt.__webglTexture&&(h.deleteTexture(Pt.__webglTexture),y.memory.textures--),o.remove(wt[mt])}o.remove($)}let Mt=0;function bt(){Mt=0}function Et(){return Mt}function Wt($){Mt=$}function ae(){let $=Mt;return $>=f.maxTextures&&ee("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+f.maxTextures),Mt+=1,$}function _t($){let z=[];return z.push($.wrapS),z.push($.wrapT),z.push($.wrapR||0),z.push($.magFilter),z.push($.minFilter),z.push($.anisotropy),z.push($.internalFormat),z.push($.format),z.push($.type),z.push($.generateMipmaps),z.push($.mipmapsAutoUpdate),z.push($.premultiplyAlpha),z.push($.flipY),z.push($.unpackAlignment),z.push($.colorSpace),z.join()}function Ot($,z){let ut=o.get($);if($.isVideoTexture&&Le($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&ut.__version!==$.version){let wt=$.image;if(wt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{we(ut,$,z);return}}else $.isExternalTexture&&(ut.__webglTexture=$.sourceTexture?$.sourceTexture:null);n.bindTexture(h.TEXTURE_2D,ut.__webglTexture,h.TEXTURE0+z)}function Gt($,z){let ut=o.get($);if($.isRenderTargetTexture===!1&&$.version>0&&ut.__version!==$.version){we(ut,$,z);return}else $.isExternalTexture&&(ut.__webglTexture=$.sourceTexture?$.sourceTexture:null);n.bindTexture(h.TEXTURE_2D_ARRAY,ut.__webglTexture,h.TEXTURE0+z)}function $t($,z){let ut=o.get($);if($.isRenderTargetTexture===!1&&$.version>0&&ut.__version!==$.version){we(ut,$,z);return}n.bindTexture(h.TEXTURE_3D,ut.__webglTexture,h.TEXTURE0+z)}function Nt($,z){let ut=o.get($);if($.version>0&&ut.__version!==$.version){Re(ut,$,z);return}n.bindTexture(h.TEXTURE_CUBE_MAP,ut.__webglTexture,h.TEXTURE0+z)}let w={[Sa]:h.REPEAT,[On]:h.CLAMP_TO_EDGE,[ba]:h.MIRRORED_REPEAT},qt={[Ye]:h.NEAREST,[dc]:h.NEAREST_MIPMAP_NEAREST,[yr]:h.NEAREST_MIPMAP_LINEAR,[an]:h.LINEAR,[Ya]:h.LINEAR_MIPMAP_NEAREST,[ai]:h.LINEAR_MIPMAP_LINEAR},jt={[Mc]:h.NEVER,[B0]:h.ALWAYS,[_c]:h.LESS,[U0]:h.LEQUAL,[xc]:h.EQUAL,[O0]:h.GEQUAL,[yc]:h.GREATER,[vc]:h.NOTEQUAL};function ht($,z){if(z.type===En&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===an||z.magFilter===Ya||z.magFilter===yr||z.magFilter===ai||z.minFilter===an||z.minFilter===Ya||z.minFilter===yr||z.minFilter===ai)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),h.texParameteri($,h.TEXTURE_WRAP_S,w[z.wrapS]),h.texParameteri($,h.TEXTURE_WRAP_T,w[z.wrapT]),($===h.TEXTURE_3D||$===h.TEXTURE_2D_ARRAY)&&h.texParameteri($,h.TEXTURE_WRAP_R,w[z.wrapR]),h.texParameteri($,h.TEXTURE_MAG_FILTER,qt[z.magFilter]),h.texParameteri($,h.TEXTURE_MIN_FILTER,qt[z.minFilter]),z.compareFunction&&(h.texParameteri($,h.TEXTURE_COMPARE_MODE,h.COMPARE_REF_TO_TEXTURE),h.texParameteri($,h.TEXTURE_COMPARE_FUNC,jt[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Ye||z.minFilter!==yr&&z.minFilter!==ai||z.type===En&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||o.get(z).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");h.texParameterf($,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,f.getMaxAnisotropy())),o.get(z).__currentAnisotropy=z.anisotropy}}}function Bt($,z){let ut=!1;$.__webglInit===void 0&&($.__webglInit=!0,z.addEventListener("dispose",O),ct(z));let wt=z.source,mt=k.get(wt);mt===void 0&&(mt={},k.set(wt,mt));let At=_t(z);if(At!==$.__cacheKey){mt[At]===void 0&&(mt[At]={texture:h.createTexture(),usedTimes:0},y.memory.textures++,ut=!0),mt[At].usedTimes++;let Pt=mt[$.__cacheKey];Pt!==void 0&&(mt[$.__cacheKey].usedTimes--,Pt.usedTimes===0&&nt(z)),$.__cacheKey=At,$.__webglTexture=mt[At].texture}return ut}function te($,z,ut){return Math.floor(Math.floor($/ut)/z)}function Ue($,z,ut,wt){let At=$.updateRanges;if(At.length===0)n.texSubImage2D(h.TEXTURE_2D,0,0,0,z.width,z.height,ut,wt,z.data);else{At.sort((tt,vt)=>tt.start-vt.start);let Pt=0;for(let tt=1;tt<At.length;tt++){let vt=At[Pt],pt=At[tt],Lt=vt.start+vt.count,It=te(pt.start,z.width,4),Ft=te(vt.start,z.width,4);pt.start<=Lt+1&&It===Ft&&te(pt.start+pt.count-1,z.width,4)===It?vt.count=Math.max(vt.count,pt.start+pt.count-vt.start):(++Pt,At[Pt]=pt)}At.length=Pt+1;let xt=n.getParameter(h.UNPACK_ROW_LENGTH),yt=n.getParameter(h.UNPACK_SKIP_PIXELS),kt=n.getParameter(h.UNPACK_SKIP_ROWS);n.pixelStorei(h.UNPACK_ROW_LENGTH,z.width);for(let tt=0,vt=At.length;tt<vt;tt++){let pt=At[tt],Lt=Math.floor(pt.start/4),It=Math.ceil(pt.count/4),Ft=Lt%z.width,Ht=Math.floor(Lt/z.width),ne=It,Tt=1;n.pixelStorei(h.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(h.UNPACK_SKIP_ROWS,Ht),n.texSubImage2D(h.TEXTURE_2D,0,Ft,Ht,ne,Tt,ut,wt,z.data)}$.clearUpdateRanges(),n.pixelStorei(h.UNPACK_ROW_LENGTH,xt),n.pixelStorei(h.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(h.UNPACK_SKIP_ROWS,kt)}}function we($,z,ut){let wt=h.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(wt=h.TEXTURE_2D_ARRAY),z.isData3DTexture&&(wt=h.TEXTURE_3D);let mt=Bt($,z),At=z.source;n.bindTexture(wt,$.__webglTexture,h.TEXTURE0+ut);let Pt=o.get(At);if(At.version!==Pt.__version||mt===!0){if(n.activeTexture(h.TEXTURE0+ut),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Tt=he.getPrimaries(he.workingColorSpace),Yt=z.colorSpace===li?null:he.getPrimaries(z.colorSpace),re=z.colorSpace===li||Tt===Yt?h.NONE:h.BROWSER_DEFAULT_WEBGL;n.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}n.pixelStorei(h.UNPACK_ALIGNMENT,z.unpackAlignment);let yt=B(z.image,!1,f.maxTextureSize);yt=Qt(z,yt);let kt=M.convert(z.format,z.colorSpace),tt=M.convert(z.type),vt=K(z.internalFormat,kt,tt,z.normalized,z.colorSpace,z.isVideoTexture);ht(wt,z);let pt,Lt=z.mipmaps,It=z.isVideoTexture!==!0,Ft=Pt.__version===void 0||mt===!0,Ht=At.dataReady,ne=Y(z,yt);if(z.isDepthTexture)vt=U(z.format===oi,z.type),Ft&&(It?n.texStorage2D(h.TEXTURE_2D,1,vt,yt.width,yt.height):n.texImage2D(h.TEXTURE_2D,0,vt,yt.width,yt.height,0,kt,tt,null));else if(z.isDataTexture)if(Lt.length>0){It&&Ft&&n.texStorage2D(h.TEXTURE_2D,ne,vt,Lt[0].width,Lt[0].height);for(let Tt=0,Yt=Lt.length;Tt<Yt;Tt++)pt=Lt[Tt],It?Ht&&n.texSubImage2D(h.TEXTURE_2D,Tt,0,0,pt.width,pt.height,kt,tt,pt.data):n.texImage2D(h.TEXTURE_2D,Tt,vt,pt.width,pt.height,0,kt,tt,pt.data);z.generateMipmaps=!1}else It?(Ft&&n.texStorage2D(h.TEXTURE_2D,ne,vt,yt.width,yt.height),Ht&&Ue(z,yt,kt,tt)):n.texImage2D(h.TEXTURE_2D,0,vt,yt.width,yt.height,0,kt,tt,yt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){It&&Ft&&n.texStorage3D(h.TEXTURE_2D_ARRAY,ne,vt,Lt[0].width,Lt[0].height,yt.depth);for(let Tt=0,Yt=Lt.length;Tt<Yt;Tt++)if(pt=Lt[Tt],z.format!==Ln)if(kt!==null)if(It){if(Ht)if(z.layerUpdates.size>0){let re=Q0(pt.width,pt.height,z.format,z.type);for(let Dt of z.layerUpdates){let pe=pt.data.subarray(Dt*re/pt.data.BYTES_PER_ELEMENT,(Dt+1)*re/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(h.TEXTURE_2D_ARRAY,Tt,0,0,Dt,pt.width,pt.height,1,kt,pe)}}else n.compressedTexSubImage3D(h.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,yt.depth,kt,pt.data)}else n.compressedTexImage3D(h.TEXTURE_2D_ARRAY,Tt,vt,pt.width,pt.height,yt.depth,0,pt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Ht&&n.texSubImage3D(h.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,yt.depth,kt,tt,pt.data):n.texImage3D(h.TEXTURE_2D_ARRAY,Tt,vt,pt.width,pt.height,yt.depth,0,kt,tt,pt.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{It&&Ft&&n.texStorage2D(h.TEXTURE_2D,ne,vt,Lt[0].width,Lt[0].height);for(let Tt=0,Yt=Lt.length;Tt<Yt;Tt++)pt=Lt[Tt],z.format!==Ln?kt!==null?It?Ht&&n.compressedTexSubImage2D(h.TEXTURE_2D,Tt,0,0,pt.width,pt.height,kt,pt.data):n.compressedTexImage2D(h.TEXTURE_2D,Tt,vt,pt.width,pt.height,0,pt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Ht&&n.texSubImage2D(h.TEXTURE_2D,Tt,0,0,pt.width,pt.height,kt,tt,pt.data):n.texImage2D(h.TEXTURE_2D,Tt,vt,pt.width,pt.height,0,kt,tt,pt.data)}else if(z.isDataArrayTexture)if(It){if(Ft&&n.texStorage3D(h.TEXTURE_2D_ARRAY,ne,vt,yt.width,yt.height,yt.depth),Ht)if(z.layerUpdates.size>0){let Tt=Q0(yt.width,yt.height,z.format,z.type);for(let Yt of z.layerUpdates){let re=yt.data.subarray(Yt*Tt/yt.data.BYTES_PER_ELEMENT,(Yt+1)*Tt/yt.data.BYTES_PER_ELEMENT);n.texSubImage3D(h.TEXTURE_2D_ARRAY,0,0,0,Yt,yt.width,yt.height,1,kt,tt,re)}z.clearLayerUpdates()}else n.texSubImage3D(h.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,kt,tt,yt.data)}else n.texImage3D(h.TEXTURE_2D_ARRAY,0,vt,yt.width,yt.height,yt.depth,0,kt,tt,yt.data);else if(z.isData3DTexture)It?(Ft&&n.texStorage3D(h.TEXTURE_3D,ne,vt,yt.width,yt.height,yt.depth),Ht&&n.texSubImage3D(h.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,kt,tt,yt.data)):n.texImage3D(h.TEXTURE_3D,0,vt,yt.width,yt.height,yt.depth,0,kt,tt,yt.data);else if(z.isFramebufferTexture){if(Ft)if(It)n.texStorage2D(h.TEXTURE_2D,ne,vt,yt.width,yt.height);else{let Tt=yt.width,Yt=yt.height;for(let re=0;re<ne;re++)n.texImage2D(h.TEXTURE_2D,re,vt,Tt,Yt,0,kt,tt,null),Tt>>=1,Yt>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in h){let Tt=h.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),yt.parentNode!==Tt){Tt.appendChild(yt),N.add(z),Tt.onpaint=Yt=>{let re=Yt.changedElements;for(let Dt of N)re.includes(Dt.image)&&(Dt.needsUpdate=!0)},Tt.requestPaint();return}if(h.texElementImage2D.length===3)h.texElementImage2D(h.TEXTURE_2D,h.RGBA8,yt);else{let re=h.RGBA,Dt=h.RGBA,pe=h.UNSIGNED_BYTE;h.texElementImage2D(h.TEXTURE_2D,0,re,Dt,pe,yt)}h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(It&&Ft){let Tt=se(Lt[0]);n.texStorage2D(h.TEXTURE_2D,ne,vt,Tt.width,Tt.height)}for(let Tt=0,Yt=Lt.length;Tt<Yt;Tt++)pt=Lt[Tt],It?Ht&&n.texSubImage2D(h.TEXTURE_2D,Tt,0,0,kt,tt,pt):n.texImage2D(h.TEXTURE_2D,Tt,vt,kt,tt,pt);z.generateMipmaps=!1}else if(It){if(Ft){let Tt=se(yt);n.texStorage2D(h.TEXTURE_2D,ne,vt,Tt.width,Tt.height)}Ht&&n.texSubImage2D(h.TEXTURE_2D,0,0,0,kt,tt,yt)}else n.texImage2D(h.TEXTURE_2D,0,vt,kt,tt,yt);q(z)&&z.mipmapsAutoUpdate===!0&&Z(wt),Pt.__version=At.version,z.onUpdate&&z.onUpdate(z)}$.__version=z.version}function Re($,z,ut){if(z.image.length!==6)return;let wt=Bt($,z),mt=z.source;n.bindTexture(h.TEXTURE_CUBE_MAP,$.__webglTexture,h.TEXTURE0+ut);let At=o.get(mt);if(mt.version!==At.__version||wt===!0){n.activeTexture(h.TEXTURE0+ut);let Pt=he.getPrimaries(he.workingColorSpace),xt=z.colorSpace===li?null:he.getPrimaries(z.colorSpace),yt=z.colorSpace===li||Pt===xt?h.NONE:h.BROWSER_DEFAULT_WEBGL;n.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(h.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(h.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let kt=z.isCompressedTexture||z.image[0].isCompressedTexture,tt=z.image[0]&&z.image[0].isDataTexture,vt=[];for(let Dt=0;Dt<6;Dt++)!kt&&!tt?vt[Dt]=B(z.image[Dt],!0,f.maxCubemapSize):vt[Dt]=tt?z.image[Dt].image:z.image[Dt],vt[Dt]=Qt(z,vt[Dt]);let pt=vt[0],Lt=M.convert(z.format,z.colorSpace),It=M.convert(z.type),Ft=K(z.internalFormat,Lt,It,z.normalized,z.colorSpace),Ht=z.isVideoTexture!==!0,ne=At.__version===void 0||wt===!0,Tt=mt.dataReady,Yt=Y(z,pt);ht(h.TEXTURE_CUBE_MAP,z);let re;if(z.isDepthTexture){if(Ft=U(z.format===oi,z.type),ne)if(Ht)n.texStorage2D(h.TEXTURE_CUBE_MAP,1,Ft,pt.width,pt.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ft,pt.width,pt.height,0,Lt,It,null)}else if(kt){Ht&&ne&&n.texStorage2D(h.TEXTURE_CUBE_MAP,Yt,Ft,pt.width,pt.height);for(let Dt=0;Dt<6;Dt++){re=vt[Dt].mipmaps;for(let pe=0;pe<re.length;pe++){let Ne=re[pe];z.format!==Ln?Lt!==null?Ht?Tt&&n.compressedTexSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,0,0,Ne.width,Ne.height,Lt,Ne.data):n.compressedTexImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,Ft,Ne.width,Ne.height,0,Ne.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?Tt&&n.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,0,0,Ne.width,Ne.height,Lt,It,Ne.data):n.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,Ft,Ne.width,Ne.height,0,Lt,It,Ne.data)}}}else{if(re=z.mipmaps,Ht&&ne){re.length>0&&Yt++;let Dt=se(vt[0]);n.texStorage2D(h.TEXTURE_CUBE_MAP,Yt,Ft,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(tt){Ht?Tt&&n.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,vt[Dt].width,vt[Dt].height,Lt,It,vt[Dt].data):n.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ft,vt[Dt].width,vt[Dt].height,0,Lt,It,vt[Dt].data);for(let pe=0;pe<re.length;pe++){let xn=re[pe].image[Dt].image;Ht?Tt&&n.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,0,0,xn.width,xn.height,Lt,It,xn.data):n.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,Ft,xn.width,xn.height,0,Lt,It,xn.data)}}else{Ht?Tt&&n.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Lt,It,vt[Dt]):n.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ft,Lt,It,vt[Dt]);for(let pe=0;pe<re.length;pe++){let Ne=re[pe];Ht?Tt&&n.texSubImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,0,0,Lt,It,Ne.image[Dt]):n.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,Ft,Lt,It,Ne.image[Dt])}}}q(z)&&z.mipmapsAutoUpdate===!0&&Z(h.TEXTURE_CUBE_MAP),At.__version=mt.version,z.onUpdate&&z.onUpdate(z)}$.__version=z.version}function Se($,z,ut,wt,mt,At){let Pt=M.convert(ut.format,ut.colorSpace),xt=M.convert(ut.type),yt=K(ut.internalFormat,Pt,xt,ut.normalized,ut.colorSpace),kt=o.get(z),tt=o.get(ut);if(tt.__renderTarget=z,!kt.__hasExternalTextures){let vt=Math.max(1,z.width>>At),pt=Math.max(1,z.height>>At);mt===h.TEXTURE_3D||mt===h.TEXTURE_2D_ARRAY?n.texImage3D(mt,At,yt,vt,pt,z.depth,0,Pt,xt,null):n.texImage2D(mt,At,yt,vt,pt,0,Pt,xt,null)}n.bindFramebuffer(h.FRAMEBUFFER,$),Ut(z)?b.framebufferTexture2DMultisampleEXT(h.FRAMEBUFFER,wt,mt,tt.__webglTexture,0,_e(z)):(mt===h.TEXTURE_2D||mt>=h.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=h.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&h.framebufferTexture2D(h.FRAMEBUFFER,wt,mt,tt.__webglTexture,At),n.bindFramebuffer(h.FRAMEBUFFER,null)}function _n($,z,ut){if(h.bindRenderbuffer(h.RENDERBUFFER,$),z.depthBuffer){let wt=z.depthTexture,mt=wt&&wt.isDepthTexture?wt.type:null,At=U(z.stencilBuffer,mt),Pt=z.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;Ut(z)?b.renderbufferStorageMultisampleEXT(h.RENDERBUFFER,_e(z),At,z.width,z.height):ut?h.renderbufferStorageMultisample(h.RENDERBUFFER,_e(z),At,z.width,z.height):h.renderbufferStorage(h.RENDERBUFFER,At,z.width,z.height),h.framebufferRenderbuffer(h.FRAMEBUFFER,Pt,h.RENDERBUFFER,$)}else{let wt=z.textures;for(let mt=0;mt<wt.length;mt++){let At=wt[mt],Pt=M.convert(At.format,At.colorSpace),xt=M.convert(At.type),yt=K(At.internalFormat,Pt,xt,At.normalized,At.colorSpace);Ut(z)?b.renderbufferStorageMultisampleEXT(h.RENDERBUFFER,_e(z),yt,z.width,z.height):ut?h.renderbufferStorageMultisample(h.RENDERBUFFER,_e(z),yt,z.width,z.height):h.renderbufferStorage(h.RENDERBUFFER,yt,z.width,z.height)}}h.bindRenderbuffer(h.RENDERBUFFER,null)}function ke($,z,ut){let wt=z.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(h.FRAMEBUFFER,$),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=o.get(z.depthTexture);mt.__renderTarget=z;let At=wt?z.depthTexture.image[0]:z.depthTexture.image;(!mt.__webglTexture||At.width!==z.width||At.height!==z.height)&&(At.width=z.width,At.height=z.height,z.depthTexture.needsUpdate=!0),wt?Nt(z.depthTexture,0):Ot(z.depthTexture,0);let Pt=mt.__webglTexture,xt=_e(z),yt=wt?h.TEXTURE_CUBE_MAP_POSITIVE_X+ut:h.TEXTURE_2D,kt=z.depthTexture.format===oi?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;if(z.depthTexture.format===ei)Ut(z)?b.framebufferTexture2DMultisampleEXT(h.FRAMEBUFFER,kt,yt,Pt,0,xt):h.framebufferTexture2D(h.FRAMEBUFFER,kt,yt,Pt,0);else if(z.depthTexture.format===oi)Ut(z)?b.framebufferTexture2DMultisampleEXT(h.FRAMEBUFFER,kt,yt,Pt,0,xt):h.framebufferTexture2D(h.FRAMEBUFFER,kt,yt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn($){let z=o.get($),ut=$.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==$.depthTexture){let wt=$.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),wt){let mt=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,wt.removeEventListener("dispose",mt)};wt.addEventListener("dispose",mt),z.__depthDisposeCallback=mt}z.__boundDepthTexture=wt}if($.depthTexture&&!z.__autoAllocateDepthBuffer)if(ut)for(let wt=0;wt<6;wt++)ke(z.__webglFramebuffer[wt],$,wt);else $.texture.mipmaps.length>0?ke(z.__webglFramebuffer[0],$,0):ke(z.__webglFramebuffer,$,0);else if(ut){z.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(n.bindFramebuffer(h.FRAMEBUFFER,z.__webglFramebuffer[wt]),z.__webglDepthbuffer[wt]===void 0)z.__webglDepthbuffer[wt]=h.createRenderbuffer(),_n(z.__webglDepthbuffer[wt],$,!1);else{let mt=$.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT,At=z.__webglDepthbuffer[wt];h.bindRenderbuffer(h.RENDERBUFFER,At),h.framebufferRenderbuffer(h.FRAMEBUFFER,mt,h.RENDERBUFFER,At)}}else if($.texture.mipmaps.length>0?n.bindFramebuffer(h.FRAMEBUFFER,z.__webglFramebuffer[0]):n.bindFramebuffer(h.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=h.createRenderbuffer(),_n(z.__webglDepthbuffer,$,!1);else{let mt=$.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT,At=z.__webglDepthbuffer;h.bindRenderbuffer(h.RENDERBUFFER,At),h.framebufferRenderbuffer(h.FRAMEBUFFER,mt,h.RENDERBUFFER,At)}n.bindFramebuffer(h.FRAMEBUFFER,null)}function hn($,z,ut){let wt=o.get($);z!==void 0&&Se(wt.__webglFramebuffer,$,$.texture,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,0),ut!==void 0&&cn($)}function rn($){let z=$.texture,ut=o.get($),wt=o.get(z);$.addEventListener("dispose",J),ct($);let mt=$.textures,At=$.isWebGLCubeRenderTarget===!0,Pt=mt.length>1;if(Pt||(wt.__webglTexture===void 0&&(wt.__webglTexture=h.createTexture()),wt.__version=z.version,y.memory.textures++),At){ut.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(z.mipmaps.length>0){ut.__webglFramebuffer[xt]=[];for(let yt=0;yt<z.mipmaps.length;yt++)ut.__webglFramebuffer[xt][yt]=h.createFramebuffer()}else ut.__webglFramebuffer[xt]=h.createFramebuffer()}else{if(z.mipmaps.length>0){ut.__webglFramebuffer=[];for(let xt=0;xt<z.mipmaps.length;xt++)ut.__webglFramebuffer[xt]=h.createFramebuffer()}else ut.__webglFramebuffer=h.createFramebuffer();if(Pt)for(let xt=0,yt=mt.length;xt<yt;xt++){let kt=o.get(mt[xt]);kt.__webglTexture===void 0&&(kt.__webglTexture=h.createTexture(),y.memory.textures++)}if($.samples>0&&Ut($)===!1){ut.__webglMultisampledFramebuffer=h.createFramebuffer(),ut.__webglColorRenderbuffer=[],n.bindFramebuffer(h.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let xt=0;xt<mt.length;xt++){let yt=mt[xt];ut.__webglColorRenderbuffer[xt]=h.createRenderbuffer(),h.bindRenderbuffer(h.RENDERBUFFER,ut.__webglColorRenderbuffer[xt]);let kt=M.convert(yt.format,yt.colorSpace),tt=M.convert(yt.type),vt=K(yt.internalFormat,kt,tt,yt.normalized,yt.colorSpace,$.isXRRenderTarget===!0),pt=_e($);h.renderbufferStorageMultisample(h.RENDERBUFFER,pt,vt,$.width,$.height),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+xt,h.RENDERBUFFER,ut.__webglColorRenderbuffer[xt])}h.bindRenderbuffer(h.RENDERBUFFER,null),$.depthBuffer&&(ut.__webglDepthRenderbuffer=h.createRenderbuffer(),_n(ut.__webglDepthRenderbuffer,$,!0)),n.bindFramebuffer(h.FRAMEBUFFER,null)}}if(At){n.bindTexture(h.TEXTURE_CUBE_MAP,wt.__webglTexture),ht(h.TEXTURE_CUBE_MAP,z);for(let xt=0;xt<6;xt++)if(z.mipmaps.length>0)for(let yt=0;yt<z.mipmaps.length;yt++)Se(ut.__webglFramebuffer[xt][yt],$,z,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+xt,yt);else Se(ut.__webglFramebuffer[xt],$,z,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);q(z)?Z(h.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&h.texParameteri(h.TEXTURE_CUBE_MAP,h.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),n.unbindTexture()}else if(Pt){for(let xt=0,yt=mt.length;xt<yt;xt++){let kt=mt[xt],tt=o.get(kt),vt=h.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(vt=$.isWebGL3DRenderTarget?h.TEXTURE_3D:h.TEXTURE_2D_ARRAY),n.bindTexture(vt,tt.__webglTexture),ht(vt,kt),Se(ut.__webglFramebuffer,$,kt,h.COLOR_ATTACHMENT0+xt,vt,0),q(kt)&&Z(vt)}n.unbindTexture()}else{let xt=h.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(xt=$.isWebGL3DRenderTarget?h.TEXTURE_3D:h.TEXTURE_2D_ARRAY),n.bindTexture(xt,wt.__webglTexture),ht(xt,z),z.mipmaps.length>0)for(let yt=0;yt<z.mipmaps.length;yt++)Se(ut.__webglFramebuffer[yt],$,z,h.COLOR_ATTACHMENT0,xt,yt);else Se(ut.__webglFramebuffer,$,z,h.COLOR_ATTACHMENT0,xt,0);q(z)?Z(xt):z.mipmaps.length>0&&h.texParameteri(xt,h.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),n.unbindTexture()}$.depthBuffer&&cn($)}function at($){let z=$.textures;for(let ut=0,wt=z.length;ut<wt;ut++){let mt=z[ut];if(q(mt)&&mt.mipmapsAutoUpdate===!0){let At=et($),Pt=o.get(mt).__webglTexture;n.bindTexture(At,Pt),Z(At),n.unbindTexture()}}}let Ze=[];function ye($){if($.samples>0){if(Ut($)===!1){let z=$.textures,ut=$.width,wt=$.height,mt=h.COLOR_BUFFER_BIT,At=$.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT,Pt=o.get($),xt=z.length>1;if(xt)for(let kt=0;kt<z.length;kt++)n.bindFramebuffer(h.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+kt,h.RENDERBUFFER,null),n.bindFramebuffer(h.FRAMEBUFFER,Pt.__webglFramebuffer),h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0+kt,h.TEXTURE_2D,null,0);n.bindFramebuffer(h.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),$.texture.mipmaps.length>0?n.bindFramebuffer(h.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(h.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let kt=0;kt<z.length;kt++){if($.resolveDepthBuffer&&($.depthBuffer&&(mt|=h.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(mt|=h.STENCIL_BUFFER_BIT)),xt){h.framebufferRenderbuffer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.RENDERBUFFER,Pt.__webglColorRenderbuffer[kt]);let tt=o.get(z[kt]).__webglTexture;h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,tt,0)}h.blitFramebuffer(0,0,ut,wt,0,0,ut,wt,mt,h.NEAREST),E===!0&&(Ze.length=0,Ze.push(h.COLOR_ATTACHMENT0+kt),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&Ze.push(At),h.invalidateFramebuffer(h.READ_FRAMEBUFFER,Ze))}if(n.bindFramebuffer(h.READ_FRAMEBUFFER,null),n.bindFramebuffer(h.DRAW_FRAMEBUFFER,null),xt)for(let kt=0;kt<z.length;kt++){n.bindFramebuffer(h.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),h.framebufferRenderbuffer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+kt,h.RENDERBUFFER,Pt.__webglColorRenderbuffer[kt]);let tt=o.get(z[kt]).__webglTexture;n.bindFramebuffer(h.FRAMEBUFFER,Pt.__webglFramebuffer),h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0+kt,h.TEXTURE_2D,tt,0)}n.bindFramebuffer(h.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&E){let z=$.stencilBuffer?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;h.invalidateFramebuffer(h.DRAW_FRAMEBUFFER,[z])}}}function _e($){return Math.min(f.maxSamples,$.samples)}function Ut($){let z=o.get($);return $.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Le($){let z=y.render.frame;C.get($)!==z&&(C.set($,z),$.update())}function Qt($,z){let ut=$.colorSpace,wt=$.format,mt=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||ut!==Qs&&ut!==li&&(he.getTransfer(ut)===ge?(wt!==Ln||mt!==dn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",ut)),z}function se($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(A.width=$.naturalWidth||$.width,A.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(A.width=$.displayWidth,A.height=$.displayHeight):(A.width=$.width,A.height=$.height),A}this.allocateTextureUnit=ae,this.resetTextureUnits=bt,this.getTextureUnits=Et,this.setTextureUnits=Wt,this.setTexture2D=Ot,this.setTexture2DArray=Gt,this.setTexture3D=$t,this.setTextureCube=Nt,this.rebindTextures=hn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ut,this.dispose=gt}function Y1(h,t){function n(o,f=li){let M,y=he.getTransfer(f);if(o===dn)return h.UNSIGNED_BYTE;if(o===Qa)return h.UNSIGNED_SHORT_4_4_4_4;if(o===Ja)return h.UNSIGNED_SHORT_5_5_5_1;if(o===k0)return h.UNSIGNED_INT_5_9_9_9_REV;if(o===L0)return h.UNSIGNED_INT_10F_11F_11F_REV;if(o===I0)return h.BYTE;if(o===F0)return h.SHORT;if(o===Es)return h.UNSIGNED_SHORT;if(o===Za)return h.INT;if(o===kn)return h.UNSIGNED_INT;if(o===En)return h.FLOAT;if(o===He)return h.HALF_FLOAT;if(o===N0)return h.ALPHA;if(o===D0)return h.RGB;if(o===Ln)return h.RGBA;if(o===ei)return h.DEPTH_COMPONENT;if(o===oi)return h.DEPTH_STENCIL;if(o===$a)return h.RED;if(o===Ka)return h.RED_INTEGER;if(o===bi)return h.RG;if(o===ja)return h.RG_INTEGER;if(o===to)return h.RGBA_INTEGER;if(o===vr||o===Sr||o===br||o===Ar)if(y===ge)if(M=t.get("WEBGL_compressed_texture_s3tc_srgb"),M!==null){if(o===vr)return M.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Sr)return M.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===br)return M.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Ar)return M.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(M=t.get("WEBGL_compressed_texture_s3tc"),M!==null){if(o===vr)return M.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Sr)return M.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===br)return M.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Ar)return M.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===eo||o===no||o===io||o===so)if(M=t.get("WEBGL_compressed_texture_pvrtc"),M!==null){if(o===eo)return M.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===no)return M.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===io)return M.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===so)return M.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===ro||o===ao||o===oo||o===lo||o===co||o===Er||o===ho)if(M=t.get("WEBGL_compressed_texture_etc"),M!==null){if(o===ro||o===ao)return y===ge?M.COMPRESSED_SRGB8_ETC2:M.COMPRESSED_RGB8_ETC2;if(o===oo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:M.COMPRESSED_RGBA8_ETC2_EAC;if(o===lo)return M.COMPRESSED_R11_EAC;if(o===co)return M.COMPRESSED_SIGNED_R11_EAC;if(o===Er)return M.COMPRESSED_RG11_EAC;if(o===ho)return M.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===uo||o===fo||o===po||o===mo||o===go||o===Mo||o===_o||o===xo||o===yo||o===vo||o===So||o===bo||o===Ao||o===Eo)if(M=t.get("WEBGL_compressed_texture_astc"),M!==null){if(o===uo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:M.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===fo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:M.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===po)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:M.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===mo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:M.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===go)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:M.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Mo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:M.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===_o)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:M.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===xo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:M.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===yo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:M.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===vo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:M.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===So)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:M.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===bo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:M.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Ao)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:M.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Eo)return y===ge?M.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:M.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===To||o===wo||o===Ro)if(M=t.get("EXT_texture_compression_bptc"),M!==null){if(o===To)return y===ge?M.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:M.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===wo)return M.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Ro)return M.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Co||o===Po||o===Tr||o===Io)if(M=t.get("EXT_texture_compression_rgtc"),M!==null){if(o===Co)return M.COMPRESSED_RED_RGTC1_EXT;if(o===Po)return M.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Tr)return M.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Io)return M.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===zi?h.UNSIGNED_INT_24_8:h[o]!==void 0?h[o]:null}return{convert:n}}var Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let o=new or(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,o=new Fe({vertexShader:Z1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ie(new An(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rl=class extends Bn{constructor(t,n){super();let o=this,f=null,M=1,y=null,b="local-floor",E=1,A=null,C=null,N=null,P=null,k=null,H=null,X=typeof XRWebGLBinding<"u",D=new sl,L={},B=n.getContextAttributes(),q=null,Z=null,et=[],K=[],U=new Kt,Y=null,ct=null,it=new tn;it.viewport=new Te;let O=new tn;O.viewport=new Te;let J=[it,O],R=new qa,j=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Ot=et[_t];return Ot===void 0&&(Ot=new ps,et[_t]=Ot),Ot.getTargetRaySpace()},this.getControllerGrip=function(_t){let Ot=et[_t];return Ot===void 0&&(Ot=new ps,et[_t]=Ot),Ot.getGripSpace()},this.getHand=function(_t){let Ot=et[_t];return Ot===void 0&&(Ot=new ps,et[_t]=Ot),Ot.getHandSpace()};function ft(_t){let Ot=K.indexOf(_t.inputSource);if(Ot===-1)return;let Gt=et[Ot];Gt!==void 0&&(Gt.update(_t.inputSource,_t.frame,A||y),Gt.dispatchEvent({type:_t.type,data:_t.inputSource}))}function nt(){f.removeEventListener("select",ft),f.removeEventListener("selectstart",ft),f.removeEventListener("selectend",ft),f.removeEventListener("squeeze",ft),f.removeEventListener("squeezestart",ft),f.removeEventListener("squeezeend",ft),f.removeEventListener("end",nt),f.removeEventListener("inputsourceschange",Rt);for(let _t=0;_t<et.length;_t++){let Ot=K[_t];Ot!==null&&(K[_t]=null,et[_t].disconnect(Ot))}j=null,gt=null,D.reset();for(let _t in L)delete L[_t];if(t.setRenderTarget(q),k=null,P=null,N=null,f=null,Z=null,ae.stop(),o.isPresenting=!1,t.setPixelRatio(Y),t.setSize(U.width,U.height,!1),ct!==null){let _t=ct.camera;_t.fov=ct.fov,_t.zoom=ct.zoom,_t.updateProjectionMatrix(),ct=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){M=_t,o.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){b=_t,o.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||y},this.setReferenceSpace=function(_t){A=_t},this.getBaseLayer=function(){return P!==null?P:k},this.getBinding=function(){return N===null&&X&&(N=new XRWebGLBinding(f,n)),N},this.getFrame=function(){return H},this.getSession=function(){return f},this.setSession=async function(_t){if(f=_t,f!==null){if(q=t.getRenderTarget(),f.addEventListener("select",ft),f.addEventListener("selectstart",ft),f.addEventListener("selectend",ft),f.addEventListener("squeeze",ft),f.addEventListener("squeezestart",ft),f.addEventListener("squeezeend",ft),f.addEventListener("end",nt),f.addEventListener("inputsourceschange",Rt),B.xrCompatible!==!0&&await n.makeXRCompatible(),Y=t.getPixelRatio(),t.getSize(U),X&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,$t=null,Nt=null;B.depth&&(Nt=B.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Gt=B.stencil?oi:ei,$t=B.stencil?zi:kn);let w={colorFormat:n.RGBA8,depthFormat:Nt,scaleFactor:M};N=this.getBinding(),P=N.createProjectionLayer(w),f.updateRenderState({layers:[P]}),t.setPixelRatio(1),t.setSize(P.textureWidth,P.textureHeight,!1),Z=new Pe(P.textureWidth,P.textureHeight,{format:Ln,type:dn,depthTexture:new si(P.textureWidth,P.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:B.stencil,colorSpace:t.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:P.ignoreDepthValues===!1,resolveStencilBuffer:P.ignoreDepthValues===!1,storeMultisampledDepthBuffer:P.ignoreDepthValues===!1,storeMultisampledStencilBuffer:P.ignoreDepthValues===!1})}else{let Gt={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:M};k=new XRWebGLLayer(f,n,Gt),f.updateRenderState({baseLayer:k}),t.setPixelRatio(1),t.setSize(k.framebufferWidth,k.framebufferHeight,!1),Z=new Pe(k.framebufferWidth,k.framebufferHeight,{format:Ln,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:k.ignoreDepthValues===!1,resolveStencilBuffer:k.ignoreDepthValues===!1,storeMultisampledDepthBuffer:k.ignoreDepthValues===!1,storeMultisampledStencilBuffer:k.ignoreDepthValues===!1})}Z.isXRRenderTarget=!0,this.setFoveation(E),A=null,y=await f.requestReferenceSpace(b),ae.setContext(f),ae.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function Rt(_t){for(let Ot=0;Ot<_t.removed.length;Ot++){let Gt=_t.removed[Ot],$t=K.indexOf(Gt);$t>=0&&(K[$t]=null,et[$t].disconnect(Gt))}for(let Ot=0;Ot<_t.added.length;Ot++){let Gt=_t.added[Ot],$t=K.indexOf(Gt);if($t===-1){for(let w=0;w<et.length;w++)if(w>=K.length){K.push(Gt),$t=w;break}else if(K[w]===null){K[w]=Gt,$t=w;break}if($t===-1)break}let Nt=et[$t];Nt&&Nt.connect(Gt)}}function Mt(_t,Ot){Ot===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Ot.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(f===null)return;let Ot=_t.near,Gt=_t.far;D.texture!==null&&(D.depthNear>0&&(Ot=D.depthNear),D.depthFar>0&&(Gt=D.depthFar)),R.near=O.near=it.near=Ot,R.far=O.far=it.far=Gt,(j!==R.near||gt!==R.far)&&(f.updateRenderState({depthNear:R.near,depthFar:R.far}),j=R.near,gt=R.far),R.layers.mask=_t.layers.mask|6,it.layers.mask=R.layers.mask&-5,O.layers.mask=R.layers.mask&-3;let $t=_t.parent,Nt=R.cameras;Mt(R,$t);for(let w=0;w<Nt.length;w++)Mt(Nt[w],$t);R.projectionMatrix.copy(it.projectionMatrix),R.projectionMatrixInverse.copy(it.projectionMatrixInverse),ct===null&&_t.isPerspectiveCamera&&(ct={camera:_t,fov:_t.fov,zoom:_t.zoom}),bt(_t,R,$t)};function bt(_t,Ot,Gt){Gt===null?_t.matrix.copy(Ot.matrixWorld):(_t.matrix.copy(Gt.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Ot.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Ot.projectionMatrix),_t.projectionMatrixInverse.copy(Ot.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=fs*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(P===null&&k===null))return E},this.setFoveation=function(_t){E=_t,P!==null&&(P.fixedFoveation=_t),k!==null&&k.fixedFoveation!==void 0&&(k.fixedFoveation=_t)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(R)},this.getCameraTexture=function(_t){return L[_t]};let Et=null;function Wt(_t,Ot){if(C=Ot.getViewerPose(A||y),H=Ot,C!==null){let Gt=C.views;k!==null&&(t.setRenderTargetFramebuffer(Z,k.framebuffer),t.setRenderTarget(Z));let $t=!1;Gt.length!==R.cameras.length&&(R.cameras.length=0,$t=!0);for(let jt=0;jt<Gt.length;jt++){let ht=Gt[jt],Bt=null;if(k!==null)Bt=k.getViewport(ht);else{let Ue=N.getViewSubImage(P,ht);Bt=Ue.viewport,jt===0&&(t.setRenderTargetTextures(Z,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(Z))}let te=J[jt];te===void 0&&(te=new tn,te.layers.enable(jt),te.viewport=new Te,J[jt]=te),te.matrix.fromArray(ht.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ht.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),jt===0&&(R.matrix.copy(te.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),$t===!0&&R.cameras.push(te)}let Nt=f.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&X){N=o.getBinding();let jt=N.getDepthInformation(Gt[0]);jt&&jt.isValid&&jt.texture&&D.init(jt,f.renderState)}if(Nt&&Nt.includes("camera-access")&&X){t.state.unbindTexture(),N=o.getBinding();for(let jt=0;jt<Gt.length;jt++){let ht=Gt[jt].camera;if(ht){let Bt=L[ht];Bt||(Bt=new or,L[ht]=Bt);let te=N.getCameraImage(ht);Bt.sourceTexture=te}}}}for(let Gt=0;Gt<et.length;Gt++){let $t=K[Gt],Nt=et[Gt];$t!==null&&Nt!==void 0&&Nt.update($t,Ot,A||y)}Et&&Et(_t,Ot),Ot.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:Ot}),H=null}let ae=new jc;ae.setAnimationLoop(Wt),this.setAnimationLoop=function(_t){Et=_t},this.dispose=function(){}}},J1=new Me,ch=new le;ch.set(-1,0,0,0,1,0,0,0,1);function $1(h,t){function n(D,L){D.matrixAutoUpdate===!0&&D.updateMatrix(),L.value.copy(D.matrix)}function o(D,L){L.color.getRGB(D.fogColor.value,X0(h)),L.isFog?(D.fogNear.value=L.near,D.fogFar.value=L.far):L.isFogExp2&&(D.fogDensity.value=L.density)}function f(D,L,B,q,Z){L.isNodeMaterial?L.uniformsNeedUpdate=!1:L.isMeshBasicMaterial?M(D,L):L.isMeshLambertMaterial?(M(D,L),L.envMap&&(D.envMapIntensity.value=L.envMapIntensity)):L.isMeshToonMaterial?(M(D,L),N(D,L)):L.isMeshPhongMaterial?(M(D,L),C(D,L),L.envMap&&(D.envMapIntensity.value=L.envMapIntensity)):L.isMeshStandardMaterial?(M(D,L),P(D,L),L.isMeshPhysicalMaterial&&k(D,L,Z)):L.isMeshMatcapMaterial?(M(D,L),H(D,L)):L.isMeshDepthMaterial?M(D,L):L.isMeshDistanceMaterial?(M(D,L),X(D,L)):L.isMeshNormalMaterial?M(D,L):L.isLineBasicMaterial?(y(D,L),L.isLineDashedMaterial&&b(D,L)):L.isPointsMaterial?E(D,L,B,q):L.isSpriteMaterial?A(D,L):L.isShadowMaterial?(D.color.value.copy(L.color),D.opacity.value=L.opacity):L.isShaderMaterial&&(L.uniformsNeedUpdate=!1)}function M(D,L){D.opacity.value=L.opacity,L.color&&D.diffuse.value.copy(L.color),L.emissive&&D.emissive.value.copy(L.emissive).multiplyScalar(L.emissiveIntensity),L.map&&(D.map.value=L.map,n(L.map,D.mapTransform)),L.alphaMap&&(D.alphaMap.value=L.alphaMap,n(L.alphaMap,D.alphaMapTransform)),L.bumpMap&&(D.bumpMap.value=L.bumpMap,n(L.bumpMap,D.bumpMapTransform),D.bumpScale.value=L.bumpScale,L.side===on&&(D.bumpScale.value*=-1)),L.normalMap&&(D.normalMap.value=L.normalMap,n(L.normalMap,D.normalMapTransform),D.normalScale.value.copy(L.normalScale),L.side===on&&D.normalScale.value.negate()),L.displacementMap&&(D.displacementMap.value=L.displacementMap,n(L.displacementMap,D.displacementMapTransform),D.displacementScale.value=L.displacementScale,D.displacementBias.value=L.displacementBias),L.emissiveMap&&(D.emissiveMap.value=L.emissiveMap,n(L.emissiveMap,D.emissiveMapTransform)),L.specularMap&&(D.specularMap.value=L.specularMap,n(L.specularMap,D.specularMapTransform)),L.alphaTest>0&&(D.alphaTest.value=L.alphaTest);let B=t.get(L),q=B.envMap,Z=B.envMapRotation;q&&(D.envMap.value=q,D.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(Z)).transpose(),q.isCubeTexture&&q.isRenderTargetTexture===!1&&D.envMapRotation.value.premultiply(ch),D.reflectivity.value=L.reflectivity,D.ior.value=L.ior,D.refractionRatio.value=L.refractionRatio),L.lightMap&&(D.lightMap.value=L.lightMap,D.lightMapIntensity.value=L.lightMapIntensity,n(L.lightMap,D.lightMapTransform)),L.aoMap&&(D.aoMap.value=L.aoMap,D.aoMapIntensity.value=L.aoMapIntensity,n(L.aoMap,D.aoMapTransform))}function y(D,L){D.diffuse.value.copy(L.color),D.opacity.value=L.opacity,L.map&&(D.map.value=L.map,n(L.map,D.mapTransform))}function b(D,L){D.dashSize.value=L.dashSize,D.totalSize.value=L.dashSize+L.gapSize,D.scale.value=L.scale}function E(D,L,B,q){D.diffuse.value.copy(L.color),D.opacity.value=L.opacity,D.size.value=L.size*B,D.scale.value=q*.5,L.map&&(D.map.value=L.map,n(L.map,D.uvTransform)),L.alphaMap&&(D.alphaMap.value=L.alphaMap,n(L.alphaMap,D.alphaMapTransform)),L.alphaTest>0&&(D.alphaTest.value=L.alphaTest)}function A(D,L){D.diffuse.value.copy(L.color),D.opacity.value=L.opacity,D.rotation.value=L.rotation,L.map&&(D.map.value=L.map,n(L.map,D.mapTransform)),L.alphaMap&&(D.alphaMap.value=L.alphaMap,n(L.alphaMap,D.alphaMapTransform)),L.alphaTest>0&&(D.alphaTest.value=L.alphaTest)}function C(D,L){D.specular.value.copy(L.specular),D.shininess.value=Math.max(L.shininess,1e-4)}function N(D,L){L.gradientMap&&(D.gradientMap.value=L.gradientMap)}function P(D,L){D.metalness.value=L.metalness,L.metalnessMap&&(D.metalnessMap.value=L.metalnessMap,n(L.metalnessMap,D.metalnessMapTransform)),D.roughness.value=L.roughness,L.roughnessMap&&(D.roughnessMap.value=L.roughnessMap,n(L.roughnessMap,D.roughnessMapTransform)),L.envMap&&(D.envMapIntensity.value=L.envMapIntensity)}function k(D,L,B){D.ior.value=L.ior,L.diffuseRoughness>0&&(D.diffuseRoughness.value=L.diffuseRoughness,L.diffuseRoughnessMap&&(D.diffuseRoughnessMap.value=L.diffuseRoughnessMap,n(L.diffuseRoughnessMap,D.diffuseRoughnessMapTransform))),L.sheen>0&&(D.sheenColor.value.copy(L.sheenColor).multiplyScalar(L.sheen),D.sheenRoughness.value=L.sheenRoughness,L.sheenColorMap&&(D.sheenColorMap.value=L.sheenColorMap,n(L.sheenColorMap,D.sheenColorMapTransform)),L.sheenRoughnessMap&&(D.sheenRoughnessMap.value=L.sheenRoughnessMap,n(L.sheenRoughnessMap,D.sheenRoughnessMapTransform))),L.clearcoat>0&&(D.clearcoat.value=L.clearcoat,D.clearcoatRoughness.value=L.clearcoatRoughness,L.clearcoatMap&&(D.clearcoatMap.value=L.clearcoatMap,n(L.clearcoatMap,D.clearcoatMapTransform)),L.clearcoatRoughnessMap&&(D.clearcoatRoughnessMap.value=L.clearcoatRoughnessMap,n(L.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform)),L.clearcoatNormalMap&&(D.clearcoatNormalMap.value=L.clearcoatNormalMap,n(L.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(L.clearcoatNormalScale),L.side===on&&D.clearcoatNormalScale.value.negate())),L.dispersion>0&&(D.dispersion.value=L.dispersion),L.retroreflectivity>0&&(D.retroreflectivity.value=L.retroreflectivity),L.iridescence>0&&(D.iridescence.value=L.iridescence,D.iridescenceIOR.value=L.iridescenceIOR,D.iridescenceThicknessMinimum.value=L.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=L.iridescenceThicknessMaximum,L.iridescenceMap&&(D.iridescenceMap.value=L.iridescenceMap,n(L.iridescenceMap,D.iridescenceMapTransform)),L.iridescenceThicknessMap&&(D.iridescenceThicknessMap.value=L.iridescenceThicknessMap,n(L.iridescenceThicknessMap,D.iridescenceThicknessMapTransform))),L.transmission>0&&(D.transmission.value=L.transmission,D.transmissionSamplerMap.value=B.texture,D.transmissionSamplerSize.value.set(B.width,B.height),L.transmissionMap&&(D.transmissionMap.value=L.transmissionMap,n(L.transmissionMap,D.transmissionMapTransform)),D.thickness.value=L.thickness,L.thicknessMap&&(D.thicknessMap.value=L.thicknessMap,n(L.thicknessMap,D.thicknessMapTransform)),D.attenuationDistance.value=L.attenuationDistance,D.attenuationColor.value.copy(L.attenuationColor)),L.anisotropy>0&&(D.anisotropyVector.value.set(L.anisotropy*Math.cos(L.anisotropyRotation),L.anisotropy*Math.sin(L.anisotropyRotation)),L.anisotropyMap&&(D.anisotropyMap.value=L.anisotropyMap,n(L.anisotropyMap,D.anisotropyMapTransform))),D.specularIntensity.value=L.specularIntensity,D.specularColor.value.copy(L.specularColor),L.specularColorMap&&(D.specularColorMap.value=L.specularColorMap,n(L.specularColorMap,D.specularColorMapTransform)),L.specularIntensityMap&&(D.specularIntensityMap.value=L.specularIntensityMap,n(L.specularIntensityMap,D.specularIntensityMapTransform))}function H(D,L){L.matcap&&(D.matcap.value=L.matcap)}function X(D,L){let B=t.get(L).light;D.referencePosition.value.setFromMatrixPosition(B.matrixWorld),D.nearDistance.value=B.shadow.camera.near,D.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:f}}function K1(h,t,n,o){let f={},M={};function y(B,q){let Z=q.program;o.uniformBlockBinding(B,Z,f[B.id])}function b(B,q){let Z=f[B.id];Z===void 0&&(H(B),Z=E(B),f[B.id]=Z,B.addEventListener("dispose",D));let et=q.program;o.updateUBOMapping(B,et);let K=t.render.frame;M[B.id]!==K&&(A(B),M[B.id]=K)}function E(B){let q=h.createBuffer(),Z=B.__size,et=B.usage;return h.bindBuffer(h.UNIFORM_BUFFER,q),h.bufferData(h.UNIFORM_BUFFER,Z,et),h.bindBuffer(h.UNIFORM_BUFFER,null),q}function A(B){let q=f[B.id],Z=B.uniforms,et=B.__cache;h.bindBuffer(h.UNIFORM_BUFFER,q);for(let K=0,U=Z.length;K<U;K++){let Y=Z[K];if(Array.isArray(Y))for(let ct=0,it=Y.length;ct<it;ct++)C(Y[ct],K,ct,et);else C(Y,K,0,et)}h.bindBuffer(h.UNIFORM_BUFFER,null)}function C(B,q,Z,et){if(P(B,q,Z,et)===!0){let K=B.__offset,U=B.value;if(Array.isArray(U)){let Y=0;for(let ct=0;ct<U.length;ct++){let it=U[ct],O=X(it,!0);N(it,B.__data,Y),Y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else N(U,B.__data,0);h.bufferSubData(h.UNIFORM_BUFFER,K,B.__data)}}function N(B,q,Z){typeof B=="number"||typeof B=="boolean"?q[Z]=B:B.isMatrix3?(q[Z]=B.elements[0],q[Z+1]=B.elements[1],q[Z+2]=B.elements[2],q[Z+3]=0,q[Z+4]=B.elements[3],q[Z+5]=B.elements[4],q[Z+6]=B.elements[5],q[Z+7]=0,q[Z+8]=B.elements[6],q[Z+9]=B.elements[7],q[Z+10]=B.elements[8],q[Z+11]=0):ArrayBuffer.isView(B)?q.set(B.subarray(0,q.length-Z),Z):B.toArray(q,Z)}function P(B,q,Z,et){let K=B.value,U=q+"_"+Z;if(Array.isArray(K)){et[U]===void 0&&(et[U]=[]);let Y=et[U],ct=!1;for(let it=0;it<K.length;it++)k(K[it],Y,it)===!0&&(ct=!0);return ct}return k(K,et,U)}function k(B,q,Z){if(q[Z]===void 0)return typeof B=="number"||typeof B=="boolean"?q[Z]=B:ArrayBuffer.isView(B)?q[Z]=B.slice():q[Z]=B.clone(),!0;{let et=q[Z];if(typeof B=="number"||typeof B=="boolean"){if(et!==B)return q[Z]=B,!0}else{if(ArrayBuffer.isView(B))return!0;if(et.equals(B)===!1)return et.copy(B),!0}}return!1}function H(B){let q=B.uniforms,Z=0,et=16;for(let U=0,Y=q.length;U<Y;U++){let ct=Array.isArray(q[U])?q[U]:[q[U]];for(let it=0,O=ct.length;it<O;it++){let J=ct[it],R=Array.isArray(J.value)?J.value:[J.value],j=Array.isArray(q[U])||Array.isArray(J.value),gt=Z;for(let nt=0,Rt=R.length;nt<Rt;nt++){let Mt=R[nt],bt=X(Mt,j),Et=Z%et,Wt=Et%bt.boundary,ae=Et+Wt;Z+=Wt,ae!==0&&et-ae<bt.storage&&(Z+=et-ae),nt===0&&(gt=Z),Z+=bt.storage}let ft=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ft((Z-gt)/Float32Array.BYTES_PER_ELEMENT),J.__offset=gt}}let K=Z%et;return K>0&&(Z+=et-K),B.__size=Z,B.__cache={},this}function X(B,q){let Z={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(Z.boundary=4,Z.storage=4):B.isVector2?(Z.boundary=8,Z.storage=8):B.isVector3||B.isColor?(Z.boundary=16,Z.storage=12):B.isVector4?(Z.boundary=16,Z.storage=16):B.isMatrix3?(Z.boundary=16,Z.storage=48):B.isMatrix4?(Z.boundary=16,Z.storage=64):B.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(B)?(Z.boundary=16,Z.storage=B.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",B),q===!0&&(Z.boundary=16,Z.storage=Math.ceil(Z.storage/16)*16),Z}function D(B){let q=B.target;q.removeEventListener("dispose",D),h.deleteBuffer(f[q.id]),delete f[q.id],delete M[q.id]}function L(){for(let B in f)h.deleteBuffer(f[B]);f={},M={}}return{bind:y,update:b,dispose:L}}var j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function tm(){return Gn===null&&(Gn=new Mi(j1,16,16,bi,He),Gn.name="DFG_LUT",Gn.minFilter=an,Gn.magFilter=an,Gn.wrapS=On,Gn.wrapT=On,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var No=class{constructor(t={}){let{canvas:n=bc(),context:o=null,depth:f=!0,stencil:M=!1,alpha:y=!1,antialias:b=!1,premultipliedAlpha:E=!0,preserveDrawingBuffer:A=!1,powerPreference:C="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:P=!1,outputBufferType:k=dn}=t;this.isWebGLRenderer=!0;let H;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");H=o.getContextAttributes().alpha}else H=y;let X=k,D=new Set([to,ja,Ka]),L=new Set([dn,kn,Es,zi,Qa,Ja]),B=new Uint32Array(4),q=new Int32Array(4),Z={textures:[],min:[],max:[],resolution:[]},et=null,K=null,U=[],Y=[],ct=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let it=this,O=!1,J=null,R=null,j=null,gt=null;this._outputColorSpace=Je;let ft=0,nt=0,Rt=null,Mt=-1,bt=null,Et=new Te,Wt=new Te,ae=null,_t=new Vt(0),Ot=0,Gt=n.width,$t=n.height,Nt=1,w=null,qt=null,jt=new Te(0,0,Gt,$t),ht=new Te(0,0,Gt,$t),Bt=!1,te=new _i,Ue=new Ra,we=!1,Re=!1,Se=new Me,_n=new ot,ke=new Te,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function rn(){return Rt===null?Nt:1}let at=o;function Ze(V,m){return n.getContext(V,m)}let ye,_e,Ut,Le,Qt,se,$,z,ut,wt,mt,At,Pt,xt,yt,kt,tt,vt,pt,Lt,It,Ft,Ht;try{let V={alpha:!0,depth:f,stencil:M,antialias:b,premultipliedAlpha:E,preserveDrawingBuffer:A,powerPreference:C,failIfMajorPerformanceCaveat:N};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Yt,!1),n.addEventListener("webglcontextrestored",re,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),at===null){let m="webgl2";if(at=Ze(m,V),at===null)throw Ze(m)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(V){throw n.removeEventListener("webglcontextlost",Yt,!1),n.removeEventListener("webglcontextrestored",re,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),oe("WebGLRenderer: "+V.message),V}function ne(){ye=new up(at),ye.init(),It=new Y1(at,ye),_e=new tp(at,ye,t,It),Ut=new W1(at,ye),_e.reversedDepthBuffer&&P&&Ut.buffers.depth.setReversed(!0),R=at.createFramebuffer(),j=at.createFramebuffer(),gt=at.createFramebuffer(),Le=new pp(at),Qt=new I1,se=new X1(at,ye,Ut,Qt,_e,It,Le),$=new hp(it),z=new mu(at),Ft=new Kd(at,z),ut=new fp(at,z,Le,Ft),wt=new gp(at,ut,z,Ft,Le),vt=new mp(at,_e,se),yt=new ep(Qt),mt=new P1(it,$,ye,_e,Ft,yt),At=new $1(it,Qt),Pt=new k1,xt=new B1(ye),tt=new $d(it,$,Ut,wt,H,E),kt=new q1(it,wt,_e),Ht=new K1(at,Le,_e,Ut),pt=new jd(at,ye,Le),Lt=new dp(at,ye,Le),Le.programs=mt.programs,it.capabilities=_e,it.extensions=ye,it.properties=Qt,it.renderLists=Pt,it.shadowMap=kt,it.state=Ut,it.info=Le}X!==dn&&(ct=new _p(X,n.width,n.height,b,f,M));let Tt=new rl(it,at);this.xr=Tt,this.getContext=function(){return at},this.getContextAttributes=function(){return at.getContextAttributes()},this.forceContextLoss=function(){let V=ye.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=ye.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(V){V!==void 0&&(Nt=V,this.setSize(Gt,$t,!1))},this.getSize=function(V){return V.set(Gt,$t)},this.setSize=function(V,m,x=!0){if(Tt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=V,$t=m,n.width=Math.floor(V*Nt),n.height=Math.floor(m*Nt),x===!0&&(n.style.width=V+"px",n.style.height=m+"px"),ct!==null&&ct.setSize(n.width,n.height),this.setViewport(0,0,V,m)},this.getDrawingBufferSize=function(V){return V.set(Gt*Nt,$t*Nt).floor()},this.setDrawingBufferSize=function(V,m,x){Gt=V,$t=m,Nt=x,n.width=Math.floor(V*x),n.height=Math.floor(m*x),this.setViewport(0,0,V,m)},this.setEffects=function(V){if(X===dn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let m=0;m<V.length;m++)if(V[m].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ct.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(Et)},this.getViewport=function(V){return V.copy(jt)},this.setViewport=function(V,m,x,r){V.isVector4?jt.set(V.x,V.y,V.z,V.w):jt.set(V,m,x,r),Ut.viewport(Et.copy(jt).multiplyScalar(rn()).round())},this.getScissor=function(V){return V.copy(ht)},this.setScissor=function(V,m,x,r){V.isVector4?ht.set(V.x,V.y,V.z,V.w):ht.set(V,m,x,r),Ut.scissor(Wt.copy(ht).multiplyScalar(rn()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(V){Ut.setScissorTest(Bt=V)},this.setOpaqueSort=function(V){w=V},this.setTransparentSort=function(V){qt=V},this.getClearColor=function(V){return V.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(V=!0,m=!0,x=!0){let r=0;if(V){let _=!1;if(Rt!==null){let g=Rt.texture.format;_=D.has(g)}if(_){let g=Rt.texture.type,i=L.has(g),s=tt.getClearColor(),e=tt.getClearAlpha(),a=s.r,c=s.g,l=s.b;i?(B[0]=a,B[1]=c,B[2]=l,B[3]=e,at.clearBufferuiv(at.COLOR,0,B)):(q[0]=a,q[1]=c,q[2]=l,q[3]=e,at.clearBufferiv(at.COLOR,0,q))}else r|=at.COLOR_BUFFER_BIT}m&&(r|=at.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),x&&(r|=at.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&at.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),J=V},this.dispose=function(){n.removeEventListener("webglcontextlost",Yt,!1),n.removeEventListener("webglcontextrestored",re,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),tt.dispose(),Pt.dispose(),xt.dispose(),se.dispose(),Qt.dispose(),$.dispose(),wt.dispose(),ut.dispose(),Ft.dispose(),Ht.dispose(),mt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",$e),Tt.removeEventListener("sessionend",Dr),yn.stop()};function Yt(V){V.preventDefault(),H0("WebGLRenderer: Context Lost."),O=!0}function re(){H0("WebGLRenderer: Context Restored."),O=!1;let V=Le.autoReset,m=kt.enabled,x=kt.autoUpdate,r=kt.needsUpdate,_=kt.type;ne(),Le.autoReset=V,kt.enabled=m,kt.autoUpdate=x,kt.needsUpdate=r,kt.type=_}function Dt(V){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function pe(V){let m=V.target;m.removeEventListener("dispose",pe),Ne(m)}function Ne(V){xn(V),Qt.remove(V)}function xn(V){let m=Qt.get(V).programs;m!==void 0&&(m.forEach(function(x){mt.releaseProgram(x)}),V.isShaderMaterial&&mt.releaseShaderCache(V))}this.renderBufferDirect=function(V,m,x,r,_,g){m===null&&(m=cn);let i=_.isMesh&&_.matrixWorld.determinantAffine()<0,s=Ur(V,m,x,r,_);Ut.setMaterial(r,i);let e=x.index,a=1;if(r.wireframe===!0){if(e=ut.getWireframeAttribute(x),e===void 0)return;a=2}let c=x.drawRange,l=x.attributes.position,u=c.start*a,d=(c.start+c.count)*a;g!==null&&(u=Math.max(u,g.start*a),d=Math.min(d,(g.start+g.count)*a)),e!==null?(u=Math.max(u,0),d=Math.min(d,e.count)):l!=null&&(u=Math.max(u,0),d=Math.min(d,l.count));let p=d-u;if(p<0||p===1/0)return;Ft.setup(_,r,s,x,e);let v,S=pt;if(e!==null&&(v=z.get(e),S=Lt,S.setIndex(v)),_.isMesh)r.wireframe===!0?(Ut.setLineWidth(r.wireframeLinewidth*rn()),S.setMode(at.LINES)):S.setMode(at.TRIANGLES);else if(_.isLine){let T=r.linewidth;T===void 0&&(T=1),Ut.setLineWidth(T*rn()),_.isLineSegments?S.setMode(at.LINES):_.isLineLoop?S.setMode(at.LINE_LOOP):S.setMode(at.LINE_STRIP)}else _.isPoints?S.setMode(at.POINTS):_.isSprite&&S.setMode(at.TRIANGLES);if(_.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))S.renderMultiDraw(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount);else{let T=_._multiDrawStarts,F=_._multiDrawCounts,W=_._multiDrawCount,Q=e?z.get(e).bytesPerElement:1,st=Qt.get(r).currentProgram.getUniforms();for(let rt=0;rt<W;rt++)st.setValue(at,"_gl_DrawID",rt),S.render(T[rt]/Q,F[rt])}else if(_.isInstancedMesh)S.renderInstances(u,p,_.count);else if(x.isInstancedBufferGeometry){let T=x._maxInstanceCount!==void 0?x._maxInstanceCount:1/0,F=Math.min(x.instanceCount,T);S.renderInstances(u,p,F)}else S.render(u,p)};function Fs(V,m,x,r){J!==null&&V.isNodeMaterial&&J.setObject(r,V),we===!0&&yt.setState(V,x,!1),V.transparent===!0&&V.side===fn&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,wn(V,m,r),V.side=Si,V.needsUpdate=!0,wn(V,m,r),V.side=fn):wn(V,m,r)}this.compile=function(V,m,x=null){x===null&&(x=V),J!==null&&J.renderStart(V,m,x),K=xt.get(x),K.init(m),Y.push(K),x.traverseVisible(function(_){_.isLight&&_.layers.test(m.layers)&&(K.pushLight(_),_.castShadow&&K.pushShadow(_))}),V!==x&&V.traverseVisible(function(_){_.isLight&&_.layers.test(m.layers)&&(K.pushLight(_),_.castShadow&&K.pushShadow(_))}),K.setupLights(),J!==null&&J.updateLights(K.state.lightsArray),Re=this.localClippingEnabled,we=yt.init(this.clippingPlanes,Re),we===!0&&yt.setGlobalState(this.clippingPlanes,m),J!==null&&kt.render(K.state.shadowsArray,x,m);let r=new Set;return V.traverse(function(_){if(!(_.isMesh||_.isPoints||_.isLine||_.isSprite))return;let g=_.material;if(g)if(Array.isArray(g))for(let i=0;i<g.length;i++){let s=g[i];Fs(s,x,m,_),r.add(s)}else Fs(g,x,m,_),r.add(g)}),K=Y.pop(),J!==null&&J.renderEnd(),r},this.compileAsync=function(V,m,x=null){let r=this.compile(V,m,x);return new Promise(_=>{function g(){if(r.forEach(function(i){let e=Qt.get(i).currentProgram;(e===void 0||e.isReady())&&r.delete(i)}),r.size===0){_(V);return}setTimeout(g,10)}ye.get("KHR_parallel_shader_compile")!==null?g():setTimeout(g,10)})};let Vi=null;function Nr(V){Vi&&Vi(V)}function $e(){yn.stop()}function Dr(){yn.start()}let yn=new jc;yn.setAnimationLoop(Nr),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(V){Vi=V,Tt.setAnimationLoop(V),V===null?yn.stop():yn.start()},Tt.addEventListener("sessionstart",$e),Tt.addEventListener("sessionend",Dr),this.render=function(V,m){if(m!==void 0&&m.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;J!==null&&J.renderStart(V,m);let x=Tt.enabled===!0&&Tt.isPresenting===!0,r=ct!==null&&(Rt===null||x)&&ct.begin(it,Rt);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(ct===null||ct.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(m),m=Tt.getCamera()),V.isScene===!0&&V.onBeforeRender(it,V,m,Rt),K=xt.get(V,Y.length),K.init(m),K.state.textureUnits=se.getTextureUnits(),Y.push(K),Se.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.isArrayCamera?Ue.setFromArrayCamera(m):te.setFromProjectionMatrix(Se,Sn,m.reversedDepth),Re=this.localClippingEnabled,we=yt.init(this.clippingPlanes,Re),et=Pt.get(V,U.length),et.init(),U.push(et),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let i=it.xr.getDepthSensingMesh();i!==null&&ze(i,m,-1/0,it.sortObjects)}ze(V,m,0,it.sortObjects),et.finish(),J!==null&&J.updateLights(K.state.lightsArray),it.sortObjects===!0&&et.sort(w,qt),hn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,hn&&tt.addToRenderList(et,V),this.info.autoReset===!0&&this.info.reset(),we===!0&&yt.beginShadows();let _=K.state.shadowsArray;if(kt.render(_,V,m),we===!0&&yt.endShadows(),(r&&ct.hasRenderPass())===!1){let i=et.opaque,s=et.transmissive;if(K.setupLights(),m.isArrayCamera){let e=m.cameras;if(s.length>0)for(let a=0,c=e.length;a<c;a++){let l=e[a];Nn(i,s,V,l)}hn&&tt.render(V);for(let a=0,c=e.length;a<c;a++){let l=e[a];Gi(et,V,l,l.viewport)}}else s.length>0&&Nn(i,s,V,m),hn&&tt.render(V),Gi(et,V,m)}Rt!==null&&nt===0&&(se.updateMultisampleRenderTarget(Rt),se.updateRenderTargetMipmap(Rt)),r&&ct.end(it),V.isScene===!0&&V.onAfterRender(it,V,m),Ft.resetDefaultState(),Mt=-1,bt=null,Y.pop(),Y.length>0?(K=Y[Y.length-1],se.setTextureUnits(K.state.textureUnits),we===!0&&yt.setGlobalState(it.clippingPlanes,K.state.camera)):K=null,U.pop(),U.length>0?et=U[U.length-1]:et=null,J!==null&&J.renderEnd()};function ze(V,m,x,r){if(V.visible===!1)return;if(V.layers.test(m.layers)){if(V.isGroup)x=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(m);else if(V.isLight)K.pushLight(V),V.castShadow&&K.pushShadow(V);else if(V.isSprite){let i=m.isArrayCamera?Ue:te;if(!V.frustumCulled||V.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(V.matrixWorld).applyMatrix4(Se);let s=wt.update(V),e=V.material;e.visible&&et.push(V,s,e,x,ke.z,null,m)}}else if(V.isMesh||V.isLine||V.isPoints){let i=m.isArrayCamera?Ue:te;if(!V.frustumCulled||V.intersectsFrustum(i)){let s=wt.update(V),e=V.material;if(r&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),ke.copy(V.boundingSphere.center)):(s.boundingSphere===null&&s.computeBoundingSphere(),ke.copy(s.boundingSphere.center)),ke.applyMatrix4(V.matrixWorld).applyMatrix4(Se)),Array.isArray(e)){let a=s.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c],d=e[u.materialIndex];d&&d.visible&&et.push(V,s,d,x,ke.z,u,m)}}else e.visible&&et.push(V,s,e,x,ke.z,null,m)}}}let g=V.children;for(let i=0,s=g.length;i<s;i++)ze(g[i],m,x,r)}function Gi(V,m,x,r){let{opaque:_,transmissive:g,transparent:i}=V;K.setupLightsView(x),we===!0&&yt.setGlobalState(it.clippingPlanes,x),r&&Ut.viewport(Et.copy(r)),_.length>0&&Xn(_,m,x),g.length>0&&Xn(g,m,x),i.length>0&&Xn(i,m,x),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Nn(V,m,x,r){if((x.isScene===!0?x.overrideMaterial:null)!==null)return;if(K.state.transmissionRenderTarget[r.id]===void 0){let u=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");K.state.transmissionRenderTarget[r.id]=new Pe(1,1,{generateMipmaps:!0,type:u?He:dn,minFilter:ai,samples:Math.max(4,_e.samples),stencilBuffer:M,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let g=K.state.transmissionRenderTarget[r.id],i=r.viewport||Et;g.setSize(i.z*it.transmissionResolutionScale,i.w*it.transmissionResolutionScale);let s=it.getRenderTarget(),e=it.getActiveCubeFace(),a=it.getActiveMipmapLevel();it.setRenderTarget(g),it.getClearColor(_t),Ot=it.getClearAlpha(),Ot<1&&it.setClearColor(16777215,.5),it.clear(),hn&&tt.render(x);let c=it.toneMapping;it.toneMapping=Vn;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),K.setupLightsView(r),we===!0&&yt.setGlobalState(it.clippingPlanes,r),Xn(V,x,r),se.updateMultisampleRenderTarget(g),se.updateRenderTargetMipmap(g),ye.has("WEBGL_multisampled_render_to_texture")===!1){let u=!1;for(let d=0,p=m.length;d<p;d++){let v=m[d],{object:S,geometry:T,material:F,group:W}=v;if(F.side===fn&&S.layers.test(r.layers)){let Q=F.side;F.side=on,F.needsUpdate=!0,Dn(S,x,r,T,F,W),F.side=Q,F.needsUpdate=!0,u=!0}}u===!0&&(se.updateMultisampleRenderTarget(g),se.updateRenderTargetMipmap(g))}it.setRenderTarget(s,e,a),it.setClearColor(_t,Ot),l!==void 0&&(r.viewport=l),it.toneMapping=c}function Xn(V,m,x){let r=m.isScene===!0?m.overrideMaterial:null;for(let _=0,g=V.length;_<g;_++){let i=V[_],{object:s,geometry:e,group:a}=i,c=i.material;c.allowOverride===!0&&r!==null&&(c=r),s.layers.test(x.layers)&&Dn(s,m,x,e,c,a)}}function Dn(V,m,x,r,_,g){J!==null&&_.isNodeMaterial&&J.setObject(V,_),V.onBeforeRender(it,m,x,r,_,g),V.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),_.onBeforeRender(it,m,x,r,V,g),_.transparent===!0&&_.side===fn&&_.forceSinglePass===!1?(_.side=on,_.needsUpdate=!0,it.renderBufferDirect(x,m,r,_,V,g),_.side=Si,_.needsUpdate=!0,it.renderBufferDirect(x,m,r,_,V,g),_.side=fn):it.renderBufferDirect(x,m,r,_,V,g),V.onAfterRender(it,m,x,r,_,g)}function Ti(V){let m=0;for(let x of V)x.texture!==null&&m++;return m}function wn(V,m,x){m.isScene!==!0&&(m=cn);let r=Qt.get(V),_=K.state.lights,g=K.state.shadowsArray,i=_.state.version,s=mt.getParameters(V,_.state,g,m,x,K.state.lightProbeGridArray),e=mt.getProgramCacheKey(s),a=r.programs;r.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?m.environment:null,r.fog=m.fog;let c=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;r.envMap=$.get(V.envMap||r.environment,c),r.envMapRotation=r.environment!==null&&V.envMap===null?m.environmentRotation:V.envMapRotation,a===void 0&&(V.addEventListener("dispose",pe),a=new Map,r.programs=a,r.programVariants=new Map);let l=a.get(e);if(l!==void 0){if(r.currentProgram===l&&r.lightsStateVersion===i)return Ls(V,s),l}else s.uniforms=mt.getUniforms(V),J!==null&&V.isNodeMaterial&&J.build(V,x,s),V.onBeforeCompile(s,it),l=mt.acquireProgram(s,e),a.set(e,l),r.uniforms=s.uniforms;let u=r.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(u.clippingPlanes=yt.uniform),Ls(V,s),r.needsLights=qi(V),r.lightsStateVersion=i,r.needsLights&&(u.ambientLightColor.value=_.state.ambient,u.lightProbe.value=_.state.probe,u.sunLights.value=_.state.sun,u.sunLightShadows.value=_.state.sunShadow,u.directionalLights.value=_.state.directional,u.directionalLightShadows.value=_.state.directionalShadow,u.spotLights.value=_.state.spot,u.spotLightShadows.value=_.state.spotShadow,u.rectAreaLights.value=_.state.rectArea,u.ltc_1.value=_.state.rectAreaLTC1,u.ltc_2.value=_.state.rectAreaLTC2,u.pointLights.value=_.state.point,u.pointLightShadows.value=_.state.pointShadow,u.hemisphereLights.value=_.state.hemi,u.sunShadowMatrix.value=_.state.sunShadowMatrix,u.sunShadowCascade.value=_.state.sunShadowCascade,u.directionalShadowMatrix.value=_.state.directionalShadowMatrix,u.spotLightMatrix.value=_.state.spotLightMatrix,u.spotLightMap.value=_.state.spotLightMap,u.pointShadowMatrix.value=_.state.pointShadowMatrix),r.numLightProbeGrids=Ti(K.state.lightProbeGridArray),r.currentProgram=l,r.uniformsList=null,l}function wi(V,m,x,r,_){let g=Qt.get(V),i=g.currentProgram.id+","+r+","+_,s=g.programVariants.get(i);return s===void 0?(s=wn(V,m,x),g.programVariants.set(i,s)):(g.currentProgram=s,g.uniformsList=null,g.outputColorSpace=r,g.toneMapping=_),s}function ks(V){if(V.uniformsList===null){let m=V.currentProgram.getUniforms();V.uniformsList=ws.seqWithValue(m.seq,V.uniforms)}return V.uniformsList}function Ls(V,m){let x=Qt.get(V);x.outputColorSpace=m.outputColorSpace,x.batching=m.batching,x.batchingColor=m.batchingColor,x.instancing=m.instancing,x.instancingColor=m.instancingColor,x.instancingMorph=m.instancingMorph,x.skinning=m.skinning,x.morphTargets=m.morphTargets,x.morphNormals=m.morphNormals,x.morphColors=m.morphColors,x.morphTargetsCount=m.morphTargetsCount,x.numClippingPlanes=m.numClippingPlanes,x.numIntersection=m.numClipIntersection,x.vertexAlphas=m.vertexAlphas,x.vertexTangents=m.vertexTangents,x.toneMapping=m.toneMapping}function Ur(V,m,x,r,_){m.isScene!==!0&&(m=cn),se.resetTextureUnits();let g=m.fog,i=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?m.environment:null,s=Rt===null?it.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:he.workingColorSpace,e=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,a=$.get(r.envMap||i,e),c=r.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,l=!!x.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),u=!!x.morphAttributes.position,d=!!x.morphAttributes.normal,p=!!x.morphAttributes.color,v=Vn;r.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(v=it.toneMapping);let S=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,T=S!==void 0?S.length:0,F=Qt.get(r),W=K.state.lights;if(we===!0&&(Re===!0||V!==bt)){let de=V===bt&&r.id===Mt;yt.setState(r,V,de)}let Q=!1,st=!1;r.version===F.__version?F.needsLights&&F.lightsStateVersion!==W.state.version||_.isBatchedMesh&&F.batching===!1||!_.isBatchedMesh&&F.batching===!0||_.isBatchedMesh&&F.batchingColor===!0&&_._colorsTexture===null||_.isBatchedMesh&&F.batchingColor===!1&&_._colorsTexture!==null||_.isInstancedMesh&&F.instancing===!1||!_.isInstancedMesh&&F.instancing===!0||_.isSkinnedMesh&&F.skinning===!1||!_.isSkinnedMesh&&F.skinning===!0||_.isInstancedMesh&&F.instancingColor===!0&&_.instanceColor===null||_.isInstancedMesh&&F.instancingColor===!1&&_.instanceColor!==null||_.isInstancedMesh&&F.instancingMorph===!0&&_.morphTexture===null||_.isInstancedMesh&&F.instancingMorph===!1&&_.morphTexture!==null||F.envMap!==a||r.fog===!0&&F.fog!==g||F.numClippingPlanes!==void 0&&(F.numClippingPlanes!==yt.numPlanes||F.numIntersection!==yt.numIntersection)||F.vertexAlphas!==c||F.vertexTangents!==l||F.morphTargets!==u||F.morphNormals!==d||F.morphColors!==p||F.morphTargetsCount!==T||F.numLightProbeGrids!==Ti(K.state.lightProbeGridArray)?Q=!0:(F.outputColorSpace!==s||F.toneMapping!==v)&&(st=!0):(Q=!0,F.__version=r.version);let rt=F.currentProgram;(Q===!0||st===!0)&&(rt=st===!0?wi(r,m,_,s,v):wn(r,m,_),J&&r.isNodeMaterial&&J.onUpdateProgram(r,rt,F));let lt=!1,dt=!1,St=!1,Ct=rt.getUniforms(),Xt=F.uniforms;if(Ut.useProgram(rt.program)&&(lt=!0,dt=!0,St=!0),r.id!==Mt&&(Mt=r.id,dt=!0),lt||bt!==V){Ut.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Ct.setValue(at,"projectionMatrix",V.projectionMatrix),Ct.setValue(at,"viewMatrix",V.matrixWorldInverse);let be=Ct.map.cameraPosition;be!==void 0&&be.setValue(at,_n.setFromMatrixPosition(V.matrixWorld)),_e.logarithmicDepthBuffer&&Ct.setValue(at,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&Ct.setValue(at,"isOrthographic",V.isOrthographicCamera===!0),bt!==V&&(bt=V,dt=!0,St=!0)}if(F.needsLights&&(W.state.sunShadowMap.length>0&&Ct.setValue(at,"sunShadowMap",W.state.sunShadowMap,se),W.state.directionalShadowMap.length>0&&Ct.setValue(at,"directionalShadowMap",W.state.directionalShadowMap,se),W.state.spotShadowMap.length>0&&Ct.setValue(at,"spotShadowMap",W.state.spotShadowMap,se),W.state.pointShadowMap.length>0&&Ct.setValue(at,"pointShadowMap",W.state.pointShadowMap,se)),_.isSkinnedMesh){Ct.setOptional(at,_,"bindMatrix"),Ct.setOptional(at,_,"bindMatrixInverse");let de=_.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Ct.setValue(at,"boneTexture",de.boneTexture,se))}_.isBatchedMesh&&(Ct.setOptional(at,_,"batchingTexture"),Ct.setValue(at,"batchingTexture",_._matricesTexture,se),Ct.setOptional(at,_,"batchingIdTexture"),Ct.setValue(at,"batchingIdTexture",_._indirectTexture,se),Ct.setOptional(at,_,"batchingColorTexture"),_._colorsTexture!==null&&Ct.setValue(at,"batchingColorTexture",_._colorsTexture,se));let me=x.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&vt.update(_,x,rt),(dt||F.receiveShadow!==_.receiveShadow)&&(F.receiveShadow=_.receiveShadow,Ct.setValue(at,"receiveShadow",_.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&m.environment!==null&&(Xt.envMapIntensity.value=m.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=tm()),dt){if(Ct.setValue(at,"toneMappingExposure",it.toneMappingExposure),F.needsLights&&Wo(Xt,St),g&&r.fog===!0&&At.refreshFogUniforms(Xt,g),At.refreshMaterialUniforms(Xt,r,Nt,$t,K.state.transmissionRenderTarget[V.id]),F.needsLights&&F.numLightProbeGrids>0){let de=Z,be=0;for(let Qe of K.state.lightProbeGridArray)Qe.texture!==null&&(de.textures[be]=Qe.texture,de.min[be]=Qe.boundingBox.min,de.max[be]=Qe.boundingBox.max,de.resolution[be]=Qe.resolution,be++);for(let Qe in de)de[Qe].length=be;Xt.probesSH.value=de.textures,Xt.probesMin.value=de.min,Xt.probesMax.value=de.max,Xt.probesResolution.value=de.resolution}ws.upload(at,ks(F),Xt,se)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ws.upload(at,ks(F),Xt,se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&Ct.setValue(at,"center",_.center),Ct.setValue(at,"modelViewMatrix",_.modelViewMatrix),Ct.setValue(at,"normalMatrix",_.normalMatrix),Ct.setValue(at,"modelMatrix",_.matrixWorld),r.uniformsGroups!==void 0){let de=r.uniformsGroups;for(let be=0,Qe=de.length;be<Qe;be++){let Ce=de[be];Ht.update(Ce,rt),Ht.bind(Ce,rt)}}return rt}function Wo(V,m){V.ambientLightColor.needsUpdate=m,V.lightProbe.needsUpdate=m,V.sunLights.needsUpdate=m,V.sunLightShadows.needsUpdate=m,V.directionalLights.needsUpdate=m,V.directionalLightShadows.needsUpdate=m,V.pointLights.needsUpdate=m,V.pointLightShadows.needsUpdate=m,V.spotLights.needsUpdate=m,V.spotLightShadows.needsUpdate=m,V.rectAreaLights.needsUpdate=m,V.hemisphereLights.needsUpdate=m}function qi(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return Rt},this.setRenderTargetTextures=function(V,m,x){let r=Qt.get(V);r.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Qt.get(V.texture).__webglTexture=m,Qt.get(V.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:x,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,m){let x=Qt.get(V);x.__webglFramebuffer=m,x.__useDefaultFramebuffer=m===void 0},this.setRenderTarget=function(V,m=0,x=0){Rt=V,ft=m,nt=x;let r=null,_=!1,g=!1;if(V){let s=Qt.get(V);if(s.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(at.FRAMEBUFFER,s.__webglFramebuffer),Et.copy(V.viewport),Wt.copy(V.scissor),ae=V.scissorTest,Ut.viewport(Et),Ut.scissor(Wt),Ut.setScissorTest(ae),Mt=-1;return}else if(s.__webglFramebuffer===void 0)se.setupRenderTarget(V);else if(s.__hasExternalTextures)se.rebindTextures(V,Qt.get(V.texture).__webglTexture,Qt.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let c=V.depthTexture;if(s.__boundDepthTexture!==c){if(c!==null&&Qt.has(c)&&(V.width!==c.image.width||V.height!==c.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(V)}}let e=V.texture;(e.isData3DTexture||e.isDataArrayTexture||e.isCompressedArrayTexture)&&(g=!0);let a=Qt.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(a[m])?r=a[m][x]:r=a[m],_=!0):V.samples>0&&se.useMultisampledRTT(V)===!1?r=Qt.get(V).__webglMultisampledFramebuffer:Array.isArray(a)?r=a[x]:r=a,Et.copy(V.viewport),Wt.copy(V.scissor),ae=V.scissorTest}else Et.copy(jt).multiplyScalar(Nt).floor(),Wt.copy(ht).multiplyScalar(Nt).floor(),ae=Bt;if(x!==0&&(r=R),Ut.bindFramebuffer(at.FRAMEBUFFER,r)&&Ut.drawBuffers(V,r),Ut.viewport(Et),Ut.scissor(Wt),Ut.setScissorTest(ae),_){let s=Qt.get(V.texture);at.framebufferTexture2D(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_CUBE_MAP_POSITIVE_X+m,s.__webglTexture,x)}else if(g){let s=m;for(let e=0;e<V.textures.length;e++){let a=Qt.get(V.textures[e]);at.framebufferTextureLayer(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0+e,a.__webglTexture,x,s)}}else if(V!==null&&x!==0){let s=Qt.get(V.texture);at.framebufferTexture2D(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,s.__webglTexture,x)}Mt=-1};function Or(V){let m=Qt.get(V);return(m.__readFormat!==V.format||m.__readType!==V.type)&&(m.__readFormat=V.format,m.__readType=V.type,m.__formatReadable=_e.textureFormatReadable(V.format),m.__typeReadable=_e.textureTypeReadable(V.type)),m}this.readRenderTargetPixels=function(V,m,x,r,_,g,i,s=0){if(!(V&&V.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let e=Qt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&i!==void 0&&(e=e[i],Array.isArray(e)&&(e=e[0])),e){Ut.bindFramebuffer(at.FRAMEBUFFER,e);try{let a=V.textures[s],c=a.format,l=a.type;V.textures.length>1&&at.readBuffer(at.COLOR_ATTACHMENT0+s);let u=Or(a);if(u.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(u.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}m>=0&&m<=V.width-r&&x>=0&&x<=V.height-_&&at.readPixels(m,x,r,_,It.convert(c),It.convert(l),g)}finally{let a=Rt!==null?Qt.get(Rt).__webglFramebuffer:null;Ut.bindFramebuffer(at.FRAMEBUFFER,a)}}},this.readRenderTargetPixelsAsync=async function(V,m,x,r,_,g,i,s=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let e=Qt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&i!==void 0&&(e=e[i],Array.isArray(e)&&(e=e[0])),e)if(m>=0&&m<=V.width-r&&x>=0&&x<=V.height-_){Ut.bindFramebuffer(at.FRAMEBUFFER,e);let a=V.textures[s],c=a.format,l=a.type;V.textures.length>1&&at.readBuffer(at.COLOR_ATTACHMENT0+s);let u=Or(a);if(u.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(u.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let d=at.createBuffer();at.bindBuffer(at.PIXEL_PACK_BUFFER,d),at.bufferData(at.PIXEL_PACK_BUFFER,g.byteLength,at.STREAM_READ),at.readPixels(m,x,r,_,It.convert(c),It.convert(l),0),at.bindBuffer(at.PIXEL_PACK_BUFFER,null);let p=Rt!==null?Qt.get(Rt).__webglFramebuffer:null;Ut.bindFramebuffer(at.FRAMEBUFFER,p);let v=at.fenceSync(at.SYNC_GPU_COMMANDS_COMPLETE,0);return at.flush(),await Ec(at,v,4),at.bindBuffer(at.PIXEL_PACK_BUFFER,d),at.getBufferSubData(at.PIXEL_PACK_BUFFER,0,g),at.bindBuffer(at.PIXEL_PACK_BUFFER,null),at.deleteBuffer(d),at.deleteSync(v),g}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,m=null,x=0){let r=Math.pow(2,-x),_=Math.floor(V.image.width*r),g=Math.floor(V.image.height*r),i=m!==null?m.x:0,s=m!==null?m.y:0;se.setTexture2D(V,0),at.copyTexSubImage2D(at.TEXTURE_2D,x,0,0,i,s,_,g),Ut.unbindTexture()},this.copyTextureToTexture=function(V,m,x=null,r=null,_=0,g=0){let i,s,e,a,c,l,u,d,p,v=V.isCompressedTexture?V.mipmaps[g]:V.image;if(x!==null)i=x.max.x-x.min.x,s=x.max.y-x.min.y,e=x.isBox3?x.max.z-x.min.z:1,a=x.min.x,c=x.min.y,l=x.isBox3?x.min.z:0;else{let Ct=Math.pow(2,-_);i=Math.floor(v.width*Ct),s=Math.floor(v.height*Ct),V.isDataArrayTexture?e=v.depth:V.isData3DTexture?e=Math.floor(v.depth*Ct):e=1,a=0,c=0,l=0}r!==null?(u=r.x,d=r.y,p=r.z):(u=0,d=0,p=0);let S=It.convert(m.format),T=It.convert(m.type),F;m.isData3DTexture?(se.setTexture3D(m,0),F=at.TEXTURE_3D):m.isDataArrayTexture||m.isCompressedArrayTexture?(se.setTexture2DArray(m,0),F=at.TEXTURE_2D_ARRAY):(se.setTexture2D(m,0),F=at.TEXTURE_2D),Ut.activeTexture(at.TEXTURE0),Ut.pixelStorei(at.UNPACK_FLIP_Y_WEBGL,m.flipY),Ut.pixelStorei(at.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),Ut.pixelStorei(at.UNPACK_ALIGNMENT,m.unpackAlignment);let W=Ut.getParameter(at.UNPACK_ROW_LENGTH),Q=Ut.getParameter(at.UNPACK_IMAGE_HEIGHT),st=Ut.getParameter(at.UNPACK_SKIP_PIXELS),rt=Ut.getParameter(at.UNPACK_SKIP_ROWS),lt=Ut.getParameter(at.UNPACK_SKIP_IMAGES);Ut.pixelStorei(at.UNPACK_ROW_LENGTH,v.width),Ut.pixelStorei(at.UNPACK_IMAGE_HEIGHT,v.height),Ut.pixelStorei(at.UNPACK_SKIP_PIXELS,a),Ut.pixelStorei(at.UNPACK_SKIP_ROWS,c),Ut.pixelStorei(at.UNPACK_SKIP_IMAGES,l);let dt=V.isDataArrayTexture||V.isData3DTexture,St=m.isDataArrayTexture||m.isData3DTexture;if(V.isDepthTexture){let Ct=Qt.get(V),Xt=Qt.get(m),me=Qt.get(Ct.__renderTarget),de=Qt.get(Xt.__renderTarget);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,me.__webglFramebuffer),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let be=0;be<e;be++)dt&&(at.framebufferTextureLayer(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,Qt.get(V).__webglTexture,_,l+be),at.framebufferTextureLayer(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,Qt.get(m).__webglTexture,g,p+be)),at.blitFramebuffer(a,c,a+i,c+s,u,d,u+i,d+s,at.DEPTH_BUFFER_BIT,at.NEAREST);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,null)}else if(_!==0||V.isRenderTargetTexture||Qt.has(V)){let Ct=Qt.get(V),Xt=Qt.get(m);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,j),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,gt);for(let me=0;me<e;me++)dt?at.framebufferTextureLayer(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,Ct.__webglTexture,_,l+me):at.framebufferTexture2D(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,Ct.__webglTexture,_),St?at.framebufferTextureLayer(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,Xt.__webglTexture,g,p+me):at.framebufferTexture2D(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,Xt.__webglTexture,g),_!==0?at.blitFramebuffer(a,c,a+i,c+s,u,d,u+i,d+s,at.COLOR_BUFFER_BIT,at.NEAREST):St?at.copyTexSubImage3D(F,g,u,d,p+me,a,c,i,s):at.copyTexSubImage2D(F,g,u,d,a,c,i,s);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,null)}else St?V.isDataTexture||V.isData3DTexture?at.texSubImage3D(F,g,u,d,p,i,s,e,S,T,v.data):m.isCompressedArrayTexture?at.compressedTexSubImage3D(F,g,u,d,p,i,s,e,S,v.data):at.texSubImage3D(F,g,u,d,p,i,s,e,S,T,v):V.isDataTexture?at.texSubImage2D(at.TEXTURE_2D,g,u,d,i,s,S,T,v.data):V.isCompressedTexture?at.compressedTexSubImage2D(at.TEXTURE_2D,g,u,d,v.width,v.height,S,v.data):at.texSubImage2D(at.TEXTURE_2D,g,u,d,i,s,S,T,v);Ut.pixelStorei(at.UNPACK_ROW_LENGTH,W),Ut.pixelStorei(at.UNPACK_IMAGE_HEIGHT,Q),Ut.pixelStorei(at.UNPACK_SKIP_PIXELS,st),Ut.pixelStorei(at.UNPACK_SKIP_ROWS,rt),Ut.pixelStorei(at.UNPACK_SKIP_IMAGES,lt),g===0&&m.generateMipmaps===!0&&m.mipmapsAutoUpdate===!0&&at.generateMipmap(F),Ut.unbindTexture()},this.initRenderTarget=function(V){Qt.get(V).__webglFramebuffer===void 0&&se.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?se.setTextureCube(V,0):V.isData3DTexture?se.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?se.setTexture2DArray(V,0):se.setTexture2D(V,0),Ut.unbindTexture()},this.resetState=function(){ft=0,nt=0,Rt=null,Ut.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}};var Ps={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nm=new Ni(-1,1,1,-1,0,1),al=class extends un{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},im=new al,Wn=class{constructor(t){this._mesh=new Ie(im,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Oo=class extends ln{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ci.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Wn(this.material)}render(t,n,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ir=class extends ln{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,o){let f=t.getContext(),M=t.state;M.buffers.color.setMask(!1),M.buffers.depth.setMask(!1),M.buffers.color.setLocked(!0),M.buffers.depth.setLocked(!0);let y,b;this.inverse?(y=0,b=1):(y=1,b=0),M.buffers.stencil.setTest(!0),M.buffers.stencil.setOp(f.REPLACE,f.REPLACE,f.REPLACE),M.buffers.stencil.setFunc(f.ALWAYS,y,4294967295),M.buffers.stencil.setClear(b),M.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),M.buffers.color.setLocked(!1),M.buffers.depth.setLocked(!1),M.buffers.color.setMask(!0),M.buffers.depth.setMask(!0),M.buffers.stencil.setLocked(!1),M.buffers.stencil.setFunc(f.EQUAL,1,4294967295),M.buffers.stencil.setOp(f.KEEP,f.KEEP,f.KEEP),M.buffers.stencil.setLocked(!0)}},Bo=class extends ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zo=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let o=t.getSize(new Kt);this._width=o.width,this._height=o.height,n=new Pe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:He}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oo(Ps),this.copyPass.material.blending=ri,this.timer=new fr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let n=this.renderer.getRenderTarget(),o=!1;for(let f=0,M=this.passes.length;f<M;f++){let y=this.passes[f];if(y.enabled!==!1){if(y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(f),y.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),y.needsSwap){if(o){let b=this.renderer.getContext(),E=this.renderer.state.buffers.stencil;E.setFunc(b.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),E.setFunc(b.EQUAL,1,4294967295)}this.swapBuffers()}Ir!==void 0&&(y instanceof Ir?o=!0:y instanceof Bo&&(o=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let o=this._width*this._pixelRatio,f=this._height*this._pixelRatio;this.renderTarget1.setSize(o,f),this.renderTarget2.setSize(o,f);for(let M=0;M<this.passes.length;M++)this.passes[M].setSize(o,f)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ho=class extends ln{constructor(t,n,o=null,f=null,M=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=o,this.clearColor=f,this.clearAlpha=M,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Vt}render(t,n,o){let f=t.autoClear;t.autoClear=!1;let M,y;this.overrideMaterial!==null&&(y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(M=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(M),this.overrideMaterial!==null&&(this.scene.overrideMaterial=y),t.autoClear=f}};var hh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Is=class h extends ln{constructor(t,n=1,o,f){super(),this.strength=n,this.radius=o,this.threshold=f,this.resolution=t!==void 0?new Kt(t.x,t.y):new Kt(256,256),this.clearColor=new Vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let M=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);this.renderTargetBright=new Pe(M,y,{type:He,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let C=0;C<this.nMips;C++){let N=new Pe(M,y,{type:He,depthBuffer:!1});N.texture.name="UnrealBloomPass.h"+C,N.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(N);let P=new Pe(M,y,{type:He,depthBuffer:!1});P.texture.name="UnrealBloomPass.v"+C,P.texture.generateMipmaps=!1,this.renderTargetsVertical.push(P),M=Math.round(M/2),y=Math.round(y/2)}let b=hh;this.highPassUniforms=ci.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=f,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];let E=[6,10,14,18,22];M=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);for(let C=0;C<this.nMips;C++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(E[C])),this.separableBlurMaterials[C].uniforms.invSize.value=new Kt(1/M,1/y),M=Math.round(M/2),y=Math.round(y/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let A=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=A,this.bloomTintColors=[new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ci.clone(Ps.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:Ps.vertexShader,fragmentShader:Ps.fragmentShader,premultipliedAlpha:!0,blending:Di,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Vt,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new Wn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let o=Math.round(t/2),f=Math.round(n/2);this.renderTargetBright.setSize(o,f);for(let M=0;M<this.nMips;M++)this.renderTargetsHorizontal[M].setSize(o,f),this.renderTargetsVertical[M].setSize(o,f),this.separableBlurMaterials[M].uniforms.invSize.value=new Kt(1/o,1/f),o=Math.round(o/2),f=Math.round(f/2)}render(t,n,o,f,M){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let y=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),M&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let b=this.renderTargetBright;for(let E=0;E<this.nMips;E++)this._fsQuad.material=this.separableBlurMaterials[E],this.separableBlurMaterials[E].uniforms.colorTexture.value=b.texture,this.separableBlurMaterials[E].uniforms.direction.value=h.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[E]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[E].uniforms.colorTexture.value=this.renderTargetsHorizontal[E].texture,this.separableBlurMaterials[E].uniforms.direction.value=h.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[E]),t.clear(),this._fsQuad.render(t),b=this.renderTargetsVertical[E];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,M&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=y}_getSeparableBlurMaterial(t){let n=[],o=t/3;for(let y=0;y<t;y++)n.push(.39894*Math.exp(-.5*y*y/(o*o))/o);let f=[],M=[];for(let y=1;y<t;y+=2){let b=n[y],E=y+1<t?n[y+1]:0,A=b+E;f.push((y*b+(y+1)*E)/A),M.push(A)}return new Fe({defines:{KERNEL_PAIRS:f.length},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:f},gaussianWeights:{value:M}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Is.BlurDirectionX=new Kt(1,0);Is.BlurDirectionY=new Kt(0,1);var Fr=new ot;function Tn(h,t,n,o,f,M){let y=2*Math.PI*f/4,b=Math.max(M-2*f,0),E=Math.PI/4;Fr.copy(t),Fr[o]=0,Fr.normalize();let A=.5*y/(y+b),C=1-Fr.angleTo(h)/E;return Math.sign(Fr[n])===1?C*A:b/(y+b)+A+A*(1-C)}var Vo=class h extends Hn{constructor(t=1,n=1,o=1,f=2,M=.1){let y=f*2+1;if(M=Math.min(t/2,n/2,o/2,M),super(1,1,1,y,y,y),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:o,segments:f,radius:M},y===1)return;let b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;let E=new ot,A=new ot,C=new ot(t,n,o).divideScalar(2).subScalar(M),N=this.attributes.position.array,P=this.attributes.normal.array,k=this.attributes.uv.array,H=N.length/6,X=new ot,D=.5/y;for(let L=0,B=0;L<N.length;L+=3,B+=2)switch(E.fromArray(N,L),A.copy(E),A.x-=Math.sign(A.x)*D,A.y-=Math.sign(A.y)*D,A.z-=Math.sign(A.z)*D,A.normalize(),N[L+0]=C.x*Math.sign(E.x)+A.x*M,N[L+1]=C.y*Math.sign(E.y)+A.y*M,N[L+2]=C.z*Math.sign(E.z)+A.z*M,P[L+0]=A.x,P[L+1]=A.y,P[L+2]=A.z,Math.floor(L/H)){case 0:X.set(1,0,0),k[B+0]=Tn(X,A,"z","y",M,o),k[B+1]=1-Tn(X,A,"y","z",M,n);break;case 1:X.set(-1,0,0),k[B+0]=1-Tn(X,A,"z","y",M,o),k[B+1]=1-Tn(X,A,"y","z",M,n);break;case 2:X.set(0,1,0),k[B+0]=1-Tn(X,A,"x","z",M,t),k[B+1]=Tn(X,A,"z","x",M,o);break;case 3:X.set(0,-1,0),k[B+0]=1-Tn(X,A,"x","z",M,t),k[B+1]=1-Tn(X,A,"z","x",M,o);break;case 4:X.set(0,0,1),k[B+0]=1-Tn(X,A,"x","y",M,t),k[B+1]=1-Tn(X,A,"y","x",M,n);break;case 5:X.set(0,0,-1),k[B+0]=Tn(X,A,"x","y",M,t),k[B+1]=1-Tn(X,A,"y","x",M,n);break}}static fromJSON(t){return new h(t.width,t.height,t.depth,t.segments,t.radius)}};var kr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Go=class extends ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=ci.clone(kr.uniforms),this.material=new _s({name:kr.name,uniforms:this.uniforms,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader}),this._fsQuad=new Wn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Oi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo=[[34.95,29.35],[34.65,28.1],[35.2,28.05],[35.69,27.35],[36.45,26.23],[37.27,25.02],[38.06,24.09],[38.5,23.6],[39.03,22.8],[39.15,21.5],[39.5,20.6],[40.27,20.15],[41.08,19.13],[41.5,18.3],[42.3,17.4],[42.55,16.89],[42.78,16.4],[43.2,16.7],[43.15,17.3],[43.4,17.55],[44.2,17.4],[45.2,17.43],[46.3,17.25],[47,16.95],[47.45,17.1],[48.2,18.15],[49.1,18.6],[52,19],[52.8,17.35],[53.1,16.65],[54.1,17],[54.7,17],[55.3,17.4],[56.3,17.95],[56.7,18.6],[57.8,19],[57.7,19.65],[57.8,20.2],[58.2,20.6],[58.6,20.5],[59.3,21.4],[59.8,22.5],[59.5,22.6],[58.9,23.25],[58.55,23.62],[57.9,23.75],[56.75,24.35],[56.36,25.1],[56.27,25.6],[56.4,26.35],[56.05,26.05],[55.95,25.8],[55.25,25.25],[54.35,24.45],[52.7,24.15],[51.6,24.2],[51.4,24.6],[51.65,25.2],[51.6,25.8],[51.25,26.15],[50.85,25.6],[50.72,25],[50.65,24.8],[50.35,25.4],[50.15,25.7],[50.2,26.3],[50.1,26.6],[49.65,27.05],[49.2,27.5],[48.8,27.8],[48.5,28.4],[48.2,29],[48.05,29.35],[47.8,29.4],[48.1,29.6],[47.95,30],[47.1,30.05],[46.55,29.1],[44.7,29.2],[42,31.1],[40.4,31.95],[39.2,32.15],[37,31.5],[38,30.5],[37.5,30],[36.07,29.2]],ll=.3,sm=ll*Math.cos(24.6*Math.PI/180),uh=(h,t)=>[(h-51)*sm,(t-24.6)*ll],Ai=[["Manama",50.56,26.15],["Riyadh",46.7,24.7],["Kuwait City",47.95,29.3],["Doha",51.5,25.3],["Dubai",55.3,25.15],["Muscat",58.4,23.5]].map(([h,t,n])=>{let[o,f]=uh(t,n);return{name:h,x:o,y:f}}),rm=[[46.7,24.7,1],[39.3,21.5,.9],[39.8,21.4,.8],[39.6,24.5,.6],[49.9,26.4,.9],[49.6,25.3,.6],[47.9,29.3,.9],[51.5,25.3,.9],[54.5,24.4,.8],[55.3,25.1,1],[58.3,23.5,.8],[56.7,24.3,.4],[54.1,17.1,.5],[42.6,18.2,.5],[44,26.3,.5],[41.7,27.5,.4],[36.6,28.4,.4],[42.6,17,.4]],am=(h,t)=>{let n=!1;for(let o=0,f=qo.length-1;o<qo.length;f=o++){let[M,y]=qo[o],[b,E]=qo[f];y>t!=E>t&&h<(b-M)*(t-y)/(E-y)+M&&(n=!n)}return n},Lr=[],ol=.36;for(let h=0,t=16.4;t<32.3;t+=ol,h++)for(let n=34.4+h%2*.2;n<60;n+=ol*1.1){if(!am(n,t))continue;let[o,f]=uh(n,t),M=Math.abs(Math.sin(n*91.7+t*47.3)*43758.5453)%1,y=Math.max(...rm.map(([b,E,A])=>A*Math.exp(-((b-n)**2+(E-t)**2)/.55)));Lr.push({x:o,y:f,luck:M,far:Math.hypot(o-Ai[0].x,f-Ai[0].y),light:y>.12+M*.5?Math.min(1,y+.35):M>.985?.5:0})}var cl=ol*ll;var Ei=matchMedia("(prefers-reduced-motion: reduce)").matches,hl=document.getElementById("stage"),I=(h,t=0,n=1)=>Math.min(n,Math.max(t,h)),G=h=>h*h*(3-2*h),xe=W0.lerp;function om(){let h=new No({canvas:hl,antialias:!1,powerPreference:"high-performance"});h.toneMapping=Oi,h.toneMappingExposure=1.15;let t=new ms,n=new Vt("#06122b");t.background=n,t.fog=new js(n,11,30);let o=new tn(32,1,.1,80),f=new ms;f.background=new Vt("#081228");let M=(m,x,r,_,g,i,s)=>{let e=new Fn({color:new Vt(m).multiplyScalar(x),side:fn}),a=new Ie(new An(r,_),e);a.position.set(g,i,s),a.lookAt(0,0,0),f.add(a)};M("#ffffff",9,10,2.2,0,8,3);let y=document.createElement("canvas");y.width=y.height=512;let b=y.getContext("2d"),E=b.createLinearGradient(0,0,512,420);for(let[m,x]of[[0,"#1a1a1e"],[.2,"#4a4238"],[.32,"#fff6e6"],[.4,"#8d8172"],[.52,"#2a2a30"],[.62,"#c9bda8"],[.7,"#fffaf0"],[.8,"#55504a"],[1,"#16181f"]])E.addColorStop(m,x);b.fillStyle=E,b.fillRect(0,0,512,512);let A=new Ms(y);A.colorSpace=Je;let C=new Ie(new An(13,13),new Fn({map:A,color:new Vt(2.3,2.3,2.3),side:fn}));C.position.set(-6.5,.5,6),C.lookAt(0,0,0),f.add(C);let N=document.createElement("canvas");N.width=N.height=256;let P=N.getContext("2d"),k=P.createLinearGradient(0,0,256,256);for(let[m,x]of[[0,"#0d1526"],[.3,"#33415e"],[.46,"#dfe7f8"],[.56,"#73829f"],[.75,"#1b2740"],[1,"#4a5b7d"]])k.addColorStop(m,x);P.fillStyle=k,P.fillRect(0,0,256,256);let H=new Ms(N);H.colorSpace=Je;let X=new Ie(new An(18,12),new Fn({map:H,color:new Vt(1.5,1.5,1.5),side:fn}));X.position.set(3,2,11),X.lookAt(0,0,0),f.add(X),M("#b4c4e8",.4,16,3,0,-8,6),M("#b4c4e8",.8,9,4,2,9,-6),M("#ffffff",5,.8,9,-9,1,1),M("#ffe2ad",6,2.4,7,8,2,2),M("#5f93ff",5,7,5,3,-3,-9),M("#2c62d8",3,12,2,0,-7,3),M("#ffffff",5,5,.6,2,2,9),t.environment=new Rs(h).fromScene(f,.008,.1,100,{size:512}).texture;let D=new ys("#fff1d6",1.5);D.position.set(4,6,6);let L=new ys("#4d86ff",1.6);L.position.set(-6,2,-6),t.add(D,L);let B=240,q=Math.PI*2,Z=new Vo(1,.3,.16,3,.035),et=new Li({color:"#ffffff",metalness:1,roughness:.17}),K=new ki(Z,et,B);K.frustumCulled=!1;let U=new jn;U.add(K);let Y=new Ie(new lr(.85,4),new Li({color:"#d29a3c",metalness:1,roughness:.2,emissive:"#ffb545",emissiveIntensity:.9}));U.add(Y),t.add(U),U.position.y=-.14;let ct=new Vt("#d69d3d"),it=new Vt("#2557a8"),O=new ot,J=new ot,R=new ot,j=new ot,gt=new Me,ft=(m,x,r,_)=>m.setFromRotationMatrix(gt.makeBasis(x,r,_)),nt=Array.from({length:B},(m,x)=>Math.abs(Math.sin(x*127.1)*43758.5453)%1),Rt=[6,9,9,6,9,21,21,9,9,21,21,9,6,9,9,6],Mt=[2,3,3,2,3,7,7,3,3,7,7,3,2,3,3,2],bt=[[0,7,0,8],[7,12,0,4],[7,12,4,8],[0,4,8,20],[4,12,8,14],[4,12,14,20]],Et=[];[[0,0,26],[1,0,19],[0,1,17],[-1,0,22],[0,-1,20],[1,1,12],[-1,1,14],[-1,-1,15],[1,-1,16],[2,0,9],[-2,0,11],[0,2,8],[0,-2,10],[2,1,6],[-2,-1,7],[-2,1,5],[2,-1,7],[1,2,5],[-1,2,5],[1,-2,3],[-1,-2,3]].forEach(([m,x,r])=>{for(let _=0;_<r;_++)Et.push([m,x,_,r])});let Wt=[(()=>{let x=[];for(let i=0;i<7;i++){let s=1-(i+.5)/7,e=Math.sqrt(1-s*s),a=i*2.39996;x.push([Math.cos(a)*e,s,Math.sin(a)*e])}let r=new ot,_=new ot,g=new ot;return(i,s,e)=>{let a=s/11%1;if(i<30){let F=1-(i+.5)/30*2,W=Math.sqrt(1-F*F),Q=i*2.39996;R.set(Math.cos(Q)*W,F,Math.sin(Q)*W),e.p.copy(R).multiplyScalar(.52+Math.sin(s*1.6)*.02),O.set(-R.z,0,R.x),O.lengthSq()<1e-6&&O.set(1,0,0),O.normalize(),J.crossVectors(R,O),ft(e.q,O,J,R),e.k=.36,e.h=1.2,e.d=1.2,e.g=.75+.25*Math.sin(s*1.6);return}let c=i-30,l=c%7,u=Math.floor(c/7);r.set(...x[l]),_.set(0,1,0).cross(r),_.lengthSq()<1e-4&&_.set(1,0,0),_.normalize(),g.crossVectors(r,_);let d=1.35+l*.17,p=u/30*q+s*(.12+l*.025)*(l%2?-1:1);e.p.copy(_).multiplyScalar(Math.cos(p)*d).addScaledVector(g,Math.sin(p)*d),O.copy(_).multiplyScalar(-Math.sin(p)).addScaledVector(g,Math.cos(p)),ft(e.q,O,r,R.crossVectors(O,r)),e.k=q*d/30*.82,e.h=.07/.3/e.k,e.d=.14/.16/e.k;let v=G(I((a-.04-l*.075)/.06)),S=G(I((a-.86)/.1)),T=a>.6&&a<.86?.15*Math.sin((a-.6)/.26*Math.PI):0;e.g=Math.min(1,v*(1-S)*.85+T)}})(),(m,x,r)=>{let[_,g,i,s]=Et[m];r.p.set(_*.74,-2.45+i*.19,g*.74),r.q.identity(),r.k=.62,r.d=6,r.g=i===s-1||_===0&&g===0?1:0},(m,x,r,_)=>{let g=Math.floor(m/20),i=m%20,s=i%2,e=Math.floor(i/2),a=.35+.65*G(I(_*1.8+.1)),c=(g/11-.5)*2.75*a+Math.sin(x*.5+g*.4)*.025;O.set(Math.sin(c),0,Math.cos(c)),r.p.copy(O).multiplyScalar(.62+s*1.06).setY((e-4.5)*.335),r.p.z-=1,J.set(0,1,0),R.crossVectors(O,J),ft(r.q,O,J,R),r.k=1.04,r.d=.3,r.g=g===0||g===11||g%3===1&&e===8?1:0},(m,x,r,_)=>{let g=G(I(_*2));if(m<120){let i=m%60/60*q+x*.05;O.set(Math.cos(i),Math.sin(i),0),r.p.copy(O).multiplyScalar(1.72).setZ(m<60?.13:-.13),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.46,r.h=1.2,r.d=2.6}else if(m<160){let i=m-120,s=Math.floor(i/4),e=i%4*(Math.PI/2);O.set(Math.SQRT1_2,-Math.SQRT1_2,0),J.set(Math.SQRT1_2,Math.SQRT1_2,0),r.p.copy(O).multiplyScalar(2.2+s*.2).addScaledVector(J,Math.cos(e)*.15).setZ(Math.sin(e)*.15),ft(r.q,J,O.negate(),R.set(0,0,1)),r.k=.36,r.h=1.6,r.d=3,r.g=s<2?1:0}else{let i=m-160,s=Math.sqrt((i+.5)/80),e=i*2.39996,a=G(I(g*1.6-s*1.5));r.p.set(Math.cos(e)*s*1.3,Math.sin(e)*s*1.3,a*.45+Math.sin(x*1.2-s*5)*.06),r.q.identity(),r.k=.21+a*.03,r.h=2.4,r.g=a}},(()=>{let m=[[-2.75,1.95,.6],[2.7,.5,.6],[-2.6,-1.75,.6]];return(x,r,_)=>{if(x<180){let d=Math.floor(x/20),p=x%20/20*q+(d%2?.16:0)+r*.06*(d%3===1?-1:1),v=d%3===1?1.5:1.72;O.set(Math.cos(p),0,Math.sin(p)),_.p.copy(O).multiplyScalar(v).setY((d-4)*.42),R.set(-O.z,0,O.x),ft(_.q,O,J.set(0,1,0),R.negate()),_.k=.9,_.h=1.15,_.g=d%3===1?.85+.15*Math.sin(r*1.4+d):0;return}let g=x-180,i=Math.floor(g/20),s=g%20,[e,a,c]=m[i],l=(d,p,v)=>{_.k=d,_.h=p/.3/d,_.d=v/.16/d};if(_.q.identity(),_.g=0,s<14){let d=(r*.32+s/14+i*.21)%1;O.set(e,a,c),J.set(e,a,c).setLength(1.75).setZ(.35).setY(a*.55),_.p.copy(O).lerp(J,d),l(.11,.11,.11),_.g=.9,_.k*=Math.sin(d*Math.PI)*.9+.1;return}let u=s-14;if(_.p.set(e,a,c),i===0)u===0?l(1,.68,.06):u===1?(l(1,.11,.08),_.p.y+=.29,_.p.z+=.04,_.g=.9):u===2?(l(.42,.34,.06),_.p.x-=.22,_.p.y-=.04,_.p.z+=.05,_.g=.3):u===3?(l(.36,.06,.06),_.p.x+=.24,_.p.y+=.04,_.p.z+=.05,_.g=.15):u===4?(l(.3,.06,.06),_.p.x+=.21,_.p.y-=.1,_.p.z+=.05,_.g=.15):_.k=.001;else if(i===1)if(u===0)l(.9,.58,.06);else if(u===1||u===2){let d=u===1?-1:1;_.q.setFromAxisAngle(R.set(0,0,1),d*.56),l(.53,.07,.06),_.p.x+=d*.22,_.p.y+=.12,_.p.z+=.05,_.g=.9}else _.k=.001;else u===0?l(.58,.95,.06):u<4?(l(.4,.18,.06),_.p.y+=.28-(u-1)*.27,_.p.z+=.05,_.g=u===1?.85:.2):_.k=.001;_.p.y+=Math.sin(r*.8+i*2)*.05}})(),(m,x,r,_)=>{let g=1-(m+.5)/B*2,i=m*2.39996,s=Math.sqrt(1-g*g);R.set(Math.cos(i)*s,g,Math.sin(i)*s);let e=1-G(I(_*1.5-nt[m]*.35));r.p.copy(R).multiplyScalar(2.02+e*(.35+nt[m]*1.1)),O.set(-R.z,0,R.x).normalize(),J.crossVectors(R,O),ft(r.q,O,J,R),r.q.multiply(w.setFromAxisAngle(O.set(1,0,0),e*1.1)),r.k=.66,r.h=2.1,r.g=m%8===0?1:0},(m,x,r)=>{let _=m%4,g=Math.floor(m/4)/60*q+x*.16,i=(e,a)=>{let c=Math.sin(e),l=Math.cos(e),u=1+c*c*.55;return a.set(l*2.75/u,c*l*3.1/u,c*.85)};i(g,r.p),i(g+.02,O).sub(r.p).normalize(),R.set(0,0,1),J.crossVectors(R,O).normalize(),R.crossVectors(O,J);let s=g*1.5+_*Math.PI/2;r.p.addScaledVector(J,Math.cos(s)*.34).addScaledVector(R,Math.sin(s)*.34),ft(r.q,O,J,R),r.q.multiply(w.setFromAxisAngle(O.set(1,0,0),s)),r.k=.52,r.g=_===0?1:0},(m,x,r,_)=>{let g=Math.floor(m/8),i=m%8,s=g/30*q*1.15+.4,e=.75+i*.235;O.set(Math.cos(s),0,Math.sin(s)),r.p.copy(O).multiplyScalar(e).setY(-2.35+g*.163),R.set(-O.z,0,O.x),ft(r.q,R.clone(),J.set(0,1,0),O.clone().negate()),r.k=.36+i*.085,r.d=1.5,r.g=G(I(_*16-g))*(g<13?1:0)},(m,x,r,_)=>{let g=Math.floor(m/80),i=m%80/80*q+x*.1*(g===1?-1:1),s=Math.cos(i),e=Math.sin(i);g===1?(O.set(0,e,s),J.set(1,0,0)):(O.set(s,e,0),J.set(0,0,1)),R.crossVectors(O,J),r.p.copy(O).multiplyScalar(1.2),r.p.y+=(1-g)*1.62,ft(r.q,O,J,R),r.k=.5,r.h=1.5,r.g=G(I(_*6-g*1.9+.4))},(m,x,r)=>{let _=m%24,g=Math.floor(m/24),i=(_-11.5)*.86,s=3.2-g*1.05,e=Math.sin(i*.55+x*.5)*.28+Math.sin(s*.8-x*.4+i*.2)*.24;r.p.set(i+g%2*.43,-2.75+e,s),r.q.setFromEuler(ht.set(-.5+Math.cos(s*.8-x*.4)*.2,0,Math.cos(i*.55+x*.5)*.18)),r.k=.8,r.g=(_+g*5)%9===0?1:0},(()=>{let _=new Ee,g=new ot;return(i,s,e)=>{w.setFromEuler(ht.set(.1,.35+Math.sin(s*.25)*.15,0)),e.q.copy(w),e.g=0;let a=Math.floor(s/3.2),c=s/3.2%1,l=a%12,u=c>=.4+.02;if(i<66){let d=i%6,p=Math.floor(i/6),v=(d-2.5)*.18,S=(5-p)*.18,T=p>=1&&p<=4&&d>=1&&d<=4,F=p===6&&d<=4||p===7&&d<=2,W=p===9,Q=(c-.4)*3.2,st=Math.hypot(v-.1,S+.35),rt=Q>0&&Q<1.3?Math.exp(-((st-Q*1.5)**2)/.015)*(1-Q/1.3):0;e.k=.165,e.h=.165/.3/.165,e.d=.04/.16/.165,e.p.set(-.2+v,S,.04+(T?.03:0)+rt*.12),e.g=Math.min(1,(W?.75:T?.22:F?.08:0)+rt)}else if(i===66)e.k=1.24,e.h=2.24/.3/1.24,e.d=.08/.16/1.24,e.p.set(-.2,-.09,-.03);else if(i<74){let d=G(I((c-.2)/.2))-G(I((c-.48)/.27));_.setFromEuler(ht.set(0,-.65+d*.55,.28-d*.22)),g.set(1.3+(-.2+.15-1.3)*d,.35-.7*d,.85-.6*d);let p=i-67;p===0?(e.k=1.6,e.h=1/.3/1.6,e.d=.05/.16/1.6,e.p.set(0,0,0),e.g=.18):p===1?(e.k=.26,e.h=.2/.3/.26,e.d=.03/.16/.26,e.p.set(-.5,.12,.035),e.g=1):p<6?(e.k=.27,e.h=.06/.3/.27,e.d=.03/.16/.27,e.p.set(-.54+(p-2)*.36,-.22,.035),e.g=.55):(e.k=.6,e.h=.05/.3/.6,e.d=.03/.16/.6,e.p.set(-.42,-.38,.035),e.g=.3),e.p.applyQuaternion(_).add(g),e.q.copy(w).multiply(_)}else if(i<90){let d=i-74,p=3+l,v=d<p||d===p&&u,S=l===0&&d>=3&&c<.25;if(!v&&!S){e.k=.001;return}let T=S?1-G(c/.25):1,F=d===p?(1-G(I((c-.4)/.18)))*.7:0;e.k=.62*T+.001,e.h=.1/.3/.62,e.d=.32/.16/.62,e.p.set(-1.45,-1.05+d*.13+F,0),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w)}})(),(()=>{let s={A:[[0,0,0,1],[0,1,1,1],[1,1,1,0],[0,.5,1,.5]],B:[[0,0,0,1],[0,1,.7,1],[.7,1,.7,.52],[0,.52,1,.52],[1,.52,1,0],[0,0,1,0]],C:[[0,0,0,1],[0,1,1,1],[0,0,1,0]],E:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[0,.5,.75,.5]],G:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[1,0,1,.45],[.5,.45,1,.45]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],I:[[.5,0,.5,1],[.15,1,.85,1],[.15,0,.85,0]],L:[[0,0,0,1],[0,0,1,0]],M:[[0,0,0,1],[1,0,1,1],[0,1,.5,.45],[.5,.45,1,1]],N:[[0,0,0,1],[1,0,1,1],[0,1,1,0]],O:[[0,0,0,1],[1,0,1,1],[0,1,1,1],[0,0,1,0]],P:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5]],R:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.4,.5,1,0]],S:[[0,1,1,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]],T:[[0,1,1,1],[.5,0,.5,1]],Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},e=["CONTRACTING COMPANY IN BAHRAIN","BEST CLINIC NEAR ME","CAR RENTAL MANAMA"].map(l=>{let u=[];return[...l].forEach((d,p)=>(s[d]||[]).forEach(([v,S,T,F])=>{let W=-2+p*.135;u.push([p,W+v*.088,-.2/2+S*.2,W+T*.088,-.2/2+F*.2])})),{len:l.length,strokes:u}}),a=(l,u,d,p)=>{l.k=u,l.h=d/.3/u,l.d=p/.16/u},c=(l,u,d,p,v,S,T)=>{let F=p-u,W=v-d;l.p.set((u+p)/2,(d+v)/2,T),l.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(W,F)),a(l,Math.hypot(F,W)+S,S,S)};return(l,u,d,p)=>{let v=Math.floor(u/9.5),S=u/9.5%1,T=e[v%3],F=Math.max(0,Math.min(T.len,Math.floor((S-.04)/(.34/T.len))+1)),W=S>.42&&S<.47?Math.sin((S-.42)/.05*Math.PI):0,Q=S>=.55&&S<.97;if(w.setFromEuler(ht.set(.12,Math.sin(u*.2)*.12,0)),d.q.identity(),d.g=0,l<5){if(l===0)d.p.set(0,0,0),a(d,4.9,.62,.08);else{let st=l<3?-1:1,rt=(l-1)%2;d.p.set(st*(2.5+rt*.08),0,0),a(d,.1,rt?.32:.5,.08)}d.g=.05+W*.5}else if(l<14){let st=l-5;if(st<8){let rt=st/8*q,lt=(st+1)/8*q,dt=.085;c(d,-2.27+Math.cos(rt)*dt,.03+Math.sin(rt)*dt,-2.27+Math.cos(lt)*dt,.03+Math.sin(lt)*dt,.026,.06)}else c(d,-2.21,-.03,-2.14,-.11,.03,.06);d.g=.6}else if(l<19){let st=l-14,rt=2.27;st===0?(d.p.set(rt,.05,.06),a(d,.07,.15,.05)):st===1?c(d,rt-.07,.04,rt-.07,-.04,.02,.06):st===2?c(d,rt+.07,.04,rt+.07,-.04,.02,.06):st===3?c(d,rt-.07,-.05,rt+.07,-.05,.02,.06):c(d,rt,-.05,rt,-.12,.02,.06),d.g=.6}else if(l===19){if(S>=.45||Math.sin(u*9)<0){d.k=.001;return}d.p.set(-2+F*.135-.03,0,.07),a(d,.018,.25,.03),d.g=1}else if(l<28){let st=l-20,rt=st>>1,lt=st&1;if(S<.46+rt*.025||S>=.97){d.k=.001;return}let dt=lt?2.4-rt*.2:1.6-rt%2*.3;d.p.set(-2+dt/2,-.62-rt*.38-lt*.13,.02+(rt===0&&Q?.08:0)),a(d,dt,lt?.05:.09,.04),d.g=rt===0&&Q?1:lt?.06:.16}else if(l<100){let st=l-28,rt=st%12,lt=Math.floor(st/12);if(lt>=4&&rt%4===3){d.k=.001;return}let dt=S<.6?0:S<.93?G(I((S-.6)/.16-nt[l]*.25)):1-G((S-.93)/.04);if(dt<.01){d.k=.001;return}let St=1+G(I(p*1.6))*.08,Ct=.15+(rt-5.5)*.3*St,Xt=-1.2+(2.5-lt)*.3*St,me=lt>=1&&lt<=3&&rt<=6,de=lt>=1&&lt<=3&&rt>=8&&lt%2===1;d.p.set(-1.2+(Ct+1.2)*dt,-.62+(Xt+.62)*dt,.08+(.45+(me?.05:0))*dt),a(d,.27*St*dt+.001,.27*St*dt+.001,.05),d.g=lt===0?rt===0?1:.05:me?.3+.25*Math.sin(rt*.6+lt*.5-u*1.2):de?.2:lt>=4?.12:0}else{let st=T.strokes[l-100];if(!st||st[0]>=F||S>=.97){d.k=.001;return}c(d,st[1],st[2],st[3],st[4],.03,.06),d.g=.9}d.p.y+=.55,d.p.applyQuaternion(w),d.q.premultiply(w)}})(),(()=>{let x=[-1.2,.5],r=2.7,_=1.7,g=[1.6,.05],i=.86,s=1.72,e=(u,d,p,v)=>{u.k=d,u.h=p/.3/d,u.d=v/.16/d},a=(u,d,p,v,S,T,F)=>{u.p.set((d+v)/2,(p+S)/2,F),u.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S-p,v-d)),e(u,Math.hypot(v-d,S-p)+T,T,T)},c=[[[0,0,1,.1],[0,0,1,.07],.05],[[.03,.025,.08,.05],[.05,.017,.14,.036],1],[[.6,.04,.08,.025],[.8,.014,.13,.009],.3],[[.72,.04,.08,.025],[.8,.031,.13,.009],.3],[[.84,.04,.08,.025],[.8,.048,.13,.009],.3],[[.05,.15,.55,.4],[.05,.1,.9,.24],.35],[[.65,.2,.3,.05],[.05,.37,.8,.03],.2],[[.65,.28,.24,.05],[.05,.42,.6,.03],.2],[[.65,.38,.16,.07],[.05,.48,.5,.05],1],[[.05,.62,.28,.3],[.05,.57,.9,.12],.12],[[.36,.62,.28,.3],[.05,.71,.9,.12],.12],[[.67,.62,.28,.3],[.05,.85,.9,.12],.12]],l=(u,d,p,v,S)=>S.set(d[0]-p/2+(u[0]+u[2]/2)*p,d[1]+v/2-(u[1]+u[3]/2)*v,.06);return(u,d,p)=>{let v=d/10%1;if(w.setFromEuler(ht.set(.08,Math.sin(d*.2)*.1,0)),p.q.identity(),p.g=0,u<c.length){let[S,T,F]=c[u],W=G(I((v-.12-u*.012)/.2))*(1-G(I((v-.9)/.08))),Q=v>.53&&v<.6?0:v>=.6&&v<.7?G(I((v-.6-u*.004)/.04)):1;l(S,x,r,_,O),l(T,g,i,s,J),p.p.copy(O).lerp(J,W),p.p.z+=Math.sin(W*Math.PI)*.6;let st=S[2]*r*(1-W)+T[2]*i*W,rt=S[3]*_*(1-W)+T[3]*s*W,lt=W>.99?Q:1;e(p,st*lt+.001,rt*lt+.001,.04),p.g=F}else if(u===12)p.p.set(x[0],x[1],-.02),e(p,r+.14,_+.14,.06);else if(u===13)p.p.set(x[0],x[1]-_/2-.16,.35),p.q.setFromAxisAngle(O.set(1,0,0),-1.25),e(p,r+.45,.9,.06);else if(u===14)p.p.set(g[0],g[1]-.02,-.02),e(p,i+.12,s+.3,.07);else if(u<19){let S=u-15,T=.035+S*.022,F=v>.45&&v<.9&&S>0;p.p.set(g[0]+.22+S*.05,g[1]+s/2+.07+T/2-.035,.05),e(p,.03,T,.03),p.g=F?0:.9}else if(u===19){let S=I((v-.53)/.07);if(v<.53||v>.66){p.k=.001;return}p.p.set(g[0]-i/2+i*S/2,g[1]+s/2-.01,.08),e(p,i*S+.001,.02,.02),p.g=1}else{p.k=.001;return}p.p.applyQuaternion(w),p.q.premultiply(w)}})(),(m,x,r,_)=>{let g;if(m<96){let i=m%48/48*q;O.set(Math.cos(i),Math.sin(i),0),r.p.copy(O).multiplyScalar(.98).setZ(m<48?.12:-.12),g=r.p.x+1,r.p.x-=1.75,ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.42,r.h=1.05,r.d=2.8}else if(m<192){let i=m-96,s=Math.floor(i/4),e=i%4;r.p.set(-.62+s*.135,(e<2?1:-1)*.105,(e%2?1:-1)*.105),g=r.p.x+2.75,r.q.identity(),r.k=.13,r.h=5.1,r.d=9.5}else{let i=m-192,s=Math.floor(i/16),e=i%16,a=Math.floor(e/4);r.p.set([1.35,1.95,2.42][s]+(e%2?.1:-.1),-.3-a*.17*[1,.72,1.12][s],(e%4<2?1:-1)*.1),g=r.p.x+2.75,r.q.identity(),r.k=.19,r.h=3.1,r.d=6.2}r.g=G(I(_*8-g*.9))},(m,x,r,_)=>{let g=m%80,i=Math.floor(g/2)/39,s=g%2?.62:-.62,e=(i-.5)*6;r.g=0;let a=c=>1.95*Math.sqrt(Math.max(0,1-(c/3.02)**2))-.75;if(r.q.identity(),m<80)r.p.set(e,-.8+Math.cos(e*.5)*.16,s*.52),r.k=.145,r.h=3.4,r.d=27;else if(m<160){let c=Math.PI*(1-i);r.p.set(Math.cos(c)*3.02,Math.sin(c)*1.95-.75,s),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(1.95*Math.cos(c),-3.02*Math.sin(c))+Math.PI),r.k=.3,r.h=1.9,r.d=4,r.g=G(I(_*9-i*5.5))}else{let c=(Math.floor(g/4)/19-.5)*5.5,l=Math.floor(g/2)%2,u=a(c),d=-.7+Math.cos(c*.5)*.16,p=Math.max(.05,u-d);r.p.set(c,d+p*(l?.75:.25),s),r.k=.06,r.h=p*.5/(.3*.06),r.d=5}},(m,x,r)=>{if(r.q.identity(),r.k=.235,r.h=3.5,r.d=2.4,m<220){let _=m%20,g=Math.floor(m/20),i=(_-9.5)*.25,s=(5-g)*.262+.25,e=Math.max(0,Math.abs(_-9.5)-7.5)+Math.max(0,Math.abs(g-5)-3),a=0;for(let c=0;c<3;c++)Math.hypot(i-(c-1)*1.25,s-.25)<.42&&(a=.55+.45*Math.sin(x*2.2-c*.9));r.p.set(i,s,a*.28),e>3&&(r.k=.001),r.g=a?1:0}else{let _=m-220,g=_<8?0:_<14?1:_<18?2:3,i=_-[0,8,14,18][g];r.p.set(-1.65+i*.25,-1.32-g*.262,0)}},(m,x,r)=>{let _=m%16,g=Math.floor(m/16),i=nt[m],s=nt[(m*7+3)%B],e=nt[(m*13+5)%B],a=I((_-6+i*3)/10)**1.5*(1+Math.sin(x*.5+s*q)*.12);r.p.set((_-7.5)*.29+a*s*.7,(7-g)*.225+a*(i-.5)*2.1,a*(e-.35)*2.4),r.q.setFromEuler(ht.set(a*(i-.5)*3,a*(s-.5)*3,a*(e-.5)*2)),r.k=.272,r.h=2.5,r.d=1.5,r.g=g===0||_===0||e>.93?1:0},(m,x,r,_)=>{let g=m<108?0:m<184?1:2,i=m-[0,108,184][g],s=.35+_*.9,e=i/100;r.p.set([-.1,1.45,-1.5][g]+Math.sin(e*3+g*2)*.3*s*e*2+(nt[m]-.5)*.12,-2.05+i*.0385,[-.35,.35,.5][g]+(nt[m*5%B]-.5)*.12),r.q.setFromEuler(ht.set(0,(nt[m*3%B]-.5)*.5*s+g*.2,0)),r.k=1.12,r.h=.085,r.d=8,r.g=(i+g*5)%17<2?1:0},(m,x,r,_)=>{let g=m%6,i=Math.floor(m/6)%8,s=Math.floor(m/48),a=1.03+(1-G(I(_*1.7)))*(.42+nt[m]*.25);r.p.set((g-2.5)*.52*a,(i-3.5)*.39*a,(s-2)*.52*a),r.q.identity(),r.k=.5,r.h=2.5,r.d=6.2,r.g=(g+i+s)%5===0?1:0},(m,x,r,_)=>{let g=(s,e)=>e.set((s-.5)*5.4,Math.sin(s*Math.PI*2.5)*1.15,Math.cos(s*Math.PI*2.5)*.5),i;if(m<120){let s=Math.floor(m/24),e=m%24,a=e%12/12*q+x*.35*(s%2?-1:1);i=s/4,g(i,r.p),O.set(Math.cos(a),Math.sin(a),0),r.p.addScaledVector(O,.36).z+=e<12?.1:-.1,ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.36,r.h=1.35,r.d=3.2}else{let s=m-120;i=(Math.floor(s/2)+.5)/60,g(i,r.p),g(i+.01,O).sub(r.p).normalize(),R.set(0,0,1),J.crossVectors(R,O).normalize(),R.crossVectors(O,J),r.p.addScaledVector(R,s%2?.07:-.07),ft(r.q,O,J,R),r.k=.12,r.h=2.6,r.d=6}r.g=G(I(_*9-i*6))},(m,x,r,_)=>{let g=G(I(_*2.4));if(r.q.identity(),m<144){let i=m%8,s=Math.floor(m/8)%9,e=m>=72;r.p.set((i-3.5)*.37,(4-s)*.265-.85,e?-.24:.24),r.k=(i===0||i===7)&&(s===0||s===8)?.3:.355,r.h=2.4,r.d=8,r.g=0}else if(m<216){let i=m-144,s=(Math.floor(i/2)+.5)/36,e=s*4.9,a=.95,c=Math.PI*.95;if(e<a)r.p.set(-.95,e,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2);else if(e<a+c){let l=Math.PI-(e-a)/.95;r.p.set(Math.cos(l)*.95,a+Math.sin(l)*.95,0),r.q.setFromAxisAngle(R.set(0,0,1),l+Math.PI/2)}else r.p.set(.95,a-(e-a-c),0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2);r.p.y+=.2+(1-g)*.75,r.p.z=i%2?.1:-.1,r.k=.16,r.h=5.4,r.d=7.6,r.g=1}else{let i=m-216,s=i/12*q;i<12?(r.p.set(Math.cos(s)*.15,-.68+Math.sin(s)*.15,.5),r.q.setFromAxisAngle(R.set(0,0,1),s),r.k=.24,r.h=1.3):(r.p.set(0,-.86-(i-12)*.045,.5),r.k=.17,r.h=1.1),r.d=2.4,r.g=g}},(m,x,r,_)=>{let g=Ai[0];if(m<180){let i=m%5,s=(Math.floor(m/5)+.5)/36,e=Ai[i+1],a=e.x-g.x,c=e.y-g.y,l=Math.hypot(a,c),u=G(I(_*5-i*.22)),d=(.16+l*.3)*u;r.p.set(g.x+a*s,g.y+c*s,.07+Math.sin(s*Math.PI)*d),O.set(a,c,Math.cos(s*Math.PI)*Math.PI*d).normalize(),J.set(-c,a,0).normalize(),R.crossVectors(O,J),ft(r.q,O,J,R);let p=Math.abs(s-(x*.22+i*.31)%1.25),v=.022+u*.04*I(1-p*9);r.k=l/36*(1+d*.5),r.h=v/.3/r.k,r.d=v/.16/r.k,r.g=I(u*2.2-s*1.2)}else{let i=m-180,s=i<20?0:1+(i-20)%5,e=i<20?i:Math.floor((i-20)/5),a=Ai[s];r.p.set(a.x,a.y,.06+e*(s?.034:.038)),r.q.setFromAxisAngle(R.set(0,0,1),x*(s?.1:.2)+e*.1),r.k=(s?.11:.2)*(1-e*(s?.05:.03)),r.h=1/.3,r.d=.026/.16/r.k,r.g=s?G(I(_*5-(s-1)*.22-.4)):1}},(m,x,r)=>{let _=Math.floor(m/10),g=m%10,i=_%4,s=Math.floor(_/4),e=_===5,a=(i-1.5)*.74,c=(2.5-s)*.74,l=Math.sin(x*.8-i*.6-s*.45)*.14;if(r.q.identity(),g===0)r.p.set(a,c,l),r.k=.56,r.h=.56/.3,r.d=.09/.16/.56,r.g=e?1:0;else if(e&&g===9){let u=1+Math.sin(x*2.4)*.12;r.p.set(a+.27,c+.27,l+.1),r.k=.17*u,r.h=1/.3,r.d=.07/.16/r.k,r.g=1}else{let u=g-1,d=u%3,p=Math.floor(u/3),v=e?p<3&&d!==1:nt[(_*9+u)%B]>.4||u===4;r.p.set(a+(d-1)*.15,c+(1-p)*.15,l+.07),r.k=v?.12:.001,r.h=1/.3,r.d=.05/.16/.12,r.g=e?0:nt[_*3+1]>.55?1:0}},(m,x,r,_)=>{let g=.24*(1-G(I(_*1.6)))+Math.sin(x*.7)*.025,i=Math.cos(g),s=Math.sin(g),e=(c,l)=>l.set(c*2*i,1.05+c*2*s,0),a=(c,l)=>{r.k=c,r.h=l/.3/c,r.d=l/.16/c};if(r.g=0,r.q.identity(),m<20){let c=m/20*q;O.set(Math.cos(c),0,Math.sin(c)),r.p.copy(O).multiplyScalar(.38).setY(-2.1),ft(r.q,O,J.set(0,1,0),R.set(-O.z,0,O.x).negate()),a(.72,.09)}else if(m<50){let c=m-20;r.p.set(c%2?.05:-.05,-2.02+Math.floor(c/2)*.205,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2),a(.21,.1)}else if(m<90){let c=m-50,l=(Math.floor(c/2)+.5)/20*2-1;e(l,r.p).z=c%2?.06:-.06,r.q.setFromAxisAngle(R.set(0,0,1),g),a(.21,.09),r.g=1}else{let c=m<165?-1:1,l=m-(c<0?90:165);e(c,j);let u=j.y-1.55;if(l<20){let d=l%4,p=Math.floor(l/4),v=d/4*q+.4,S=(p+.5)/5;O.set(Math.cos(v)*.7,u+.08,Math.sin(v)*.7).sub(j),r.p.copy(j).addScaledVector(O,S),O.normalize(),ft(r.q,O,J.set(0,0,1).cross(O).normalize(),R.copy(O).cross(J)),a(.33,.025)}else{let d=l-20,p=d<35,v=(p?d:d-35)/(p?35:20)*q,S=p?.72:.42;O.set(Math.cos(v),0,Math.sin(v)),r.p.copy(O).multiplyScalar(S).add(j).setY(u+(p?.06:-.12)),ft(r.q,R.set(-O.z,0,O.x),J.set(0,1,0),O.clone().negate()),r.q.multiply(w.setFromAxisAngle(O.set(1,0,0),p?.5:.2)),a(p?.14:.15,.1),r.g=p?1:0}}},(m,x,r)=>{if(r.q.identity(),m<216){let _=Math.floor(m/36),g=m%36/36*q+_*.3,i=(x*.22+_/6)%1,s=.55+i*2.7;O.set(Math.cos(g),0,Math.sin(g)),r.p.copy(O).multiplyScalar(s).setY(-.62+Math.sin(i*Math.PI)*.06),ft(r.q,R.set(-O.z,0,O.x),J.set(0,1,0),O.clone().negate()),r.k=s*q/36*.62*Math.sin(i*Math.PI)**.6+.001,r.h=.06/.3/r.k,r.d=.14/.16/r.k,r.g=I(1.25-i*1.5)}else{let _=m-216,g=_%4,i=Math.floor(_/4),s=g===0||g===3||i===0||i===5;r.p.set((g-1.5)*.19,-.05+(5-i)*.19,0),r.k=.17,r.h=1/.3,r.d=.08/.16/.17,r.g=s?0:.6+Math.sin(x*2.4)*.4}},(m,x,r,_)=>{if(r.g=0,m<75){let g=Math.floor(m/15),i=m%15,s=i%3,e=Math.floor(i/3),a=g/5*q;R.set(Math.cos(a),0,Math.sin(a)),O.set(-R.z,0,R.x),r.p.copy(R).multiplyScalar(2.3).addScaledVector(O,(s-1)*.23).setY(-.45+(4-e)*.23+Math.sin(x*.9+g)*.06),ft(r.q,O,J.set(0,1,0),R),r.k=.21,r.h=1/.3,r.d=.05/.16/.21,r.g=s===1&&e>0&&e<4?G(I(_*5-g*.6)):0}else if(m<120){let g=m-75,i=Math.floor(g/15),s=g%15/15*q+x*.1*(i===1?-1:1);O.set(Math.cos(s),0,Math.sin(s)),r.p.copy(O).multiplyScalar(.52).setY((i-1)*.3),ft(r.q,R.set(-O.z,0,O.x),J.set(0,1,0),O.clone().negate()),r.k=.2,r.h=.24/.3/.2,r.d=.1/.16/.2,r.g=i===1?1:0}else{let g=m-120,i=Math.floor(g/24),s=g%24,e=(Math.floor(s/2)+.5)/12,a=i/5*q;O.set(Math.cos(a),0,Math.sin(a)),r.p.copy(O).multiplyScalar(.62+e*1.5).setY(s%2?.04:-.04),ft(r.q,O,J.set(0,1,0),R.set(-O.z,0,O.x).negate()),r.k=.12,r.h=.035/.3/.12,r.d=.035/.16/.12;let c=Math.abs(e-(x*.45+i*.37)%1.4);r.g=I(1-c*7)*G(I(_*5-i*.6))}},(m,x,r,_)=>{let g,i;if(m<96)g=m/96*q+x*.04,i=1.95+m%2*.12,O.set(Math.cos(g),Math.sin(g),0),r.p.copy(O).multiplyScalar(i),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=m%2?.5:.34,r.h=.3,r.d=1.4,r.g=G(I(_*3.2-(g-x*.04)/q%1*2.2));else if(m<168){let s=m-96;g=s%36/36*q-x*.03,O.set(Math.cos(g),Math.sin(g),0),r.p.copy(O).multiplyScalar(1.5).setZ(s<36?.08:-.08),ft(r.q,J.set(-O.y,O.x,0),O.clone().negate(),R.set(0,0,1)),r.k=.27,r.h=.55,r.d=1.6,r.g=0}else{let s=m-168,e=Math.floor(s/24);g=s%24/24*q+e*.13,i=.38+e*.33,O.set(Math.cos(g),Math.sin(g),0),r.p.copy(O).multiplyScalar(i).setZ(.1-e*.04+Math.sin(x*1.1-e)*.03),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.3,r.h=.45+e*.12,r.d=1.2,r.g=G(I(_*3-.3-e*.35))}},(m,x,r,_)=>{r.q.identity();let g=m>=60,i=g?m-60:m,s=0,e=0,a=0,c=g?Rt:Mt;for(let p=0;p<16;p++){if(i<c[p]){s=p%4,e=Math.floor(p/4),a=i;break}i-=c[p]}let l=g?.55+G(I(_*1.7))*.45:1,u=g?.5*l:.19,d=g?.165*l:.175;r.p.set((s-1.5)*u+(g?-.55:1.75),-1.9+(a+.5)*d,(e-1.5)*u+(g?-1.1:1.3)),r.k=u*.88,r.h=d*.84/.3/r.k,r.d=1/.16,r.g=g?a===c[e*4+s]-1?1:0:1},(m,x,r,_)=>{let g=Math.floor(m/10),i=m%10,s=.35+G(I(_*1.8+.15))*1.5,e=Math.PI/2+(g/23-.5)*s+Math.sin(x*.4)*.02,a=.55+i*.3;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(a).setY(Math.sin(e)*a-2).setZ(g*.035-.4),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.29,r.h=(.36+i*.012)/.3/.29,r.d=.03/.16/.29,r.g=i>6?g/23:0},(()=>{let x=[{c:[-1.6,.05],w:1.1,h:1.5,m:[-.32,.5,.22],b:[[-.05,.15,.75,.06],[-.12,-.1,.6,.06],[-.1,-.32,.7,.06]],d:[-.25,.4,.22],tone:.12,ms:1.5,mo:[.18,-.12],bs:.15},{c:[0,-.25],w:1.3,h:.78,m:[-.4,.12,.26],b:[[.2,.12,.55,.06],[.12,-.12,.7,.06]],d:[.15,-.4,-.3],tone:.5,ms:.6,mo:[.5,.05],bs:-.14},{c:[1.65,.3],w:1.5,h:.62,m:[-.5,0,.3],b:[[.2,.08,.8,.1],[.1,-.13,.6,.06]],d:[.3,.35,.16],tone:.85,ms:1,mo:[.32,-.06],bs:.2}],r=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/9%1,e=1-G(I((s-.92)/.06)),a=G(I((s-.15)/.35)),c=1-a,l=G(I((s-.52)/.08))*e;if(w.setFromEuler(ht.set(.12,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,_>=15||e<=.02){i.k=.001;return}let u=x[Math.floor(_/5)],d=_%5;if(d>1+u.b.length){i.k=.001;return}let p=u.d[2]*c,v=Math.cos(p),S=Math.sin(p),T=u.c[0]+u.d[0]*c,F=u.c[1]+u.d[1]*c,W=(Q,st,rt)=>i.p.set(T+(Q*v-st*S)*e,F+(Q*S+st*v)*e,rt);if(d===0)W(0,0,0),i.q.setFromAxisAngle(R.set(0,0,1),p),r(i,u.w*e,u.h*e,.06),i.g=.04+.08*l;else if(d===1){let Q=u.m[2]*(1+(u.ms-1)*c)*e;W(u.m[0]+u.mo[0]*c,u.m[1]+u.mo[1]*c,.08),i.q.setFromAxisAngle(R.set(0,0,1),p+Math.PI/4),r(i,Q,Q,.08),i.g=u.tone*c+a}else{let Q=u.b[d-2];W(Q[0]+u.bs*c*(d%2?1:-1),Q[1],.05),i.q.setFromAxisAngle(R.set(0,0,1),p),r(i,Q[2]*e,Q[3]*e,.04),i.g=.18}i.p.applyQuaternion(w),i.q.premultiply(w)}})(),(m,x,r,_)=>{if(r.q.identity(),m>=216){let l=m-216;r.p.set(0,1.6-l*.135,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/2),r.k=.11,r.h=.05/.3/.11,r.d=.05/.16/.11,r.g=1;return}let g=m>=108,i=m%108,s=Math.floor(i/12),e=i%12,a=s===0?7:6+Math.floor(nt[s*3+(g?40:0)]*6.99),c=e<a*G(I(_*2.4+.2-s*.12));r.p.set(g?2.45-e*.19:-2.45+e*.19,1.5-s*.34-(s?.14:0),Math.sin(x*.6+s*.5+(g?1:0))*.04),r.k=c?.195:.001,r.h=(s?.15:.22)/.3/.195,r.d=.1/.16/.195,r.g=s===0?1:0},(m,x,r)=>{if(r.q.identity(),m<200){let a=m>=100,c=m%100;r.p.set(a?.9:-.9,-.6+c*.007,0),r.k=1.7,r.h=.0062/.3/1.7,r.d=2.3/.16/1.7,r.g=c%11===5?1:c===99?.22:0;return}let _=m-200,g=(_+.5)/40*1.7,i=x*.16%1,s=G(I(i*1.35))*Math.PI,e=s-Math.sin(s)*.55*(g/1.7);r.p.set(Math.cos(e)*g,.1+Math.sin(e)*g,0),r.q.setFromAxisAngle(R.set(0,0,1),e),r.k=.048,r.h=.008/.3/.048,r.d=2.3/.16/.048,r.g=1},(m,x,r,_)=>{let g=G(I(_*1.4))*.82+.04,i=s=>Math.PI/2-s*q;if(r.g=0,m<60){let s=i(m/60),e=m%5===0;O.set(Math.cos(s),Math.sin(s),0),r.p.copy(O).multiplyScalar(1.88-(e?.07:0)),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=e?.32:.17,r.h=(e?.07:.045)/.3/r.k,r.d=.08/.16/r.k,r.g=e?1:0}else if(m<132){let s=m-60,e=s%36/36*q;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(2.18).setZ(s<36?.08:-.08),ft(r.q,J.set(-O.y,O.x,0),O.clone().negate(),R.set(0,0,1)),r.k=.39,r.h=.55,r.d=1.2}else if(m<204){let s=(m-132)/72,e=i(s),a=s<g;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(1.02).setZ(-.05),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=a?1.35:.001,r.h=.06/.3/1.35,r.d=.03/.16/1.35,r.g=1}else if(m<224){let s=m-204,e=i(g),a=Math.floor(s/2)/10;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(-.25+a*1.85).setZ(.12+s%2*.04),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=.2,r.h=.07/.3/.2,r.d=.05/.16/.2,r.g=1}else{let s=m-224;if(r.q.identity(),r.p.set(s<8?0:(s<12?-1:1)*0,2.3+s%8*.07,0),s>=8){let e=i(s<12?-.08:.08);r.p.set(Math.cos(e)*(2.32+s%4*.07),Math.sin(e)*(2.32+s%4*.07),0),r.q.setFromAxisAngle(R.set(0,0,1),e)}r.k=s<8?.4-(s===7?0:.12):.07,r.h=s<8?.065/.3/r.k:.22/.3/.07,r.d=.2/.16/r.k,r.g=s===7?1:0}},(m,x,r,_)=>{let g=Math.floor(m/24),i=m%24,e=Math.round(7+g*1.45+Math.sin(g*1.7)*1.6)*G(I(_*1.8+.2-g*.06));r.q.identity(),r.p.set((g-4.5)*.5,-2.05+i*.165,0),r.k=i<e?.4:.001,r.h=.14/.3/.4,r.d=.4/.16/.4,r.g=g===9||i===Math.ceil(e)-1?1:0},(m,x,r,_)=>{let g=m%12,i=Math.floor(m/12),s=_*24-2,e=Math.abs(i-s)<.8;if(r.q.identity(),r.p.set((g-5.5)*.36+(g===11?.12:0),(9.5-i)*.205,e?.16:0),g===11){r.k=i&&i<s?.13:.001,r.h=1/.3,r.d=.06/.16/.13,r.g=1;return}let a=i&&g>1&&nt[m]>.84;r.k=a?.001:g===0?.33:.3,r.h=(i?.1:.13)/.3/r.k,r.d=.05/.16/r.k,r.g=i===0?1:e?.4:0},(m,x,r,_)=>{let g=m>=120,i=m%120,s=Math.floor(i/12),e=i%12,a=s===0||s===5,c=a?5:7+Math.floor(nt[s*5+(g?61:0)]*4.99),l=.55-G(I(_*1.6))*.3,u=2.55-e*.2,d=g?1:-1;r.p.set(d*u*Math.cos(l),1.3-s*.29-(s>4?.12:0),-u*Math.sin(l)),r.q.setFromAxisAngle(J.set(0,1,0),d*l),r.k=e<c?.18:.001,r.h=(a?.17:.11)/.3/.18,r.d=.06/.16/.18,r.g=a?1:0},(()=>{let r=[[[0,.98,1.2,.18,1],[0,.68,1.5,.06,.3],[0,.52,1.1,.06,.3]],[[-.6,.45,.24,.3,.3],[-.2,.55,.24,.5,.3],[.2,.65,.24,.7,.3],[.6,.77,.24,.95,1],[0,.29,1.6,.03,.3]],[[-.4,.78,.9,.42,.25],[.5,.62,.6,.3,.25],[.15,1,.2,.2,1,Math.PI/4]]],_=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/10%1,a=1-G(I((e-.93)/.05)),c=G(I((e-.1)/.35)),l=G(I((e-.5)/.12))*a;if(w.setFromEuler(ht.set(.42,-.42+Math.sin(i*.2)*.12,0)),s.q.identity(),s.g=0,g===0)s.p.set(0,-.4,0),_(s,4.2,.1,1.5),s.g=.06;else if(g<5){let u=g-1;s.p.set(u%2?1.8:-1.8,-.4-.55,u<3?.55:-.55),_(s,.1,1,.1),s.g=.04}else if(g<17){let u=g-5,d=u>>1,p=u%2,v=[-1.2,0,1.2][d%3],S=d<3?1:-1;p?(s.p.set(v,-.4-.05,S*1.32),_(s,.55,.7,.08)):(s.p.set(v,-.4-.32,S*1.05),_(s,.55,.08,.5)),s.g=.08}else if(g===17)s.p.set(2.6,-.4-.32,0),_(s,.5,.08,.55),s.g=.1+.4*l;else if(g===18)s.p.set(2.88,-.4-.05,0),_(s,.08,.7,.55),s.g=.1+.4*l;else if(g===19)s.p.set(0,.75,-1.95),_(s,2.75,1.6,.05),s.g=0;else if(g===20)s.p.set(0,.75,-1.9),_(s,2.55,1.42,.04),s.g=.1;else if(g<26){let u=Math.max(0,i/10*3),d=Math.floor(u)%3,p=r[d][g-21];if(!p){s.k=.001;return}let v=G(I(u%1/.12));s.p.set(p[0],p[1],-1.85),s.q.setFromAxisAngle(R.set(0,0,1),p[5]||0),_(s,p[2]*v+.001,p[3]*v,.03),s.g=p[4]}else if(g<28){if(a<=.02){s.k=.001;return}let u=-1.7+3.6*c,d=-.4+.09;if(g===26)s.p.set(u,d,0),_(s,.6,.07,.8),s.g=.3;else{let p=l*Math.PI*.96,v=u-.3;s.p.set(v+Math.cos(p)*.3,d+.045+Math.sin(p)*.3,0),s.q.setFromAxisAngle(R.set(0,0,1),p),_(s,.6,.025,.82),s.g=1}}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(m,x,r,_)=>{let g=m%12,i=Math.floor(m/12),s=bt.findIndex(([S,T,F,W])=>g>=S&&g<T&&i>=F&&i<W),[e,a,c,l]=bt[s],u=1-G(I(_*1.7)),d=((e+a)/2-6)*.25,p=(10-(c+l)/2)*.17;r.q.setFromEuler(ht.set(0,(s-2.5)*.12*u,0)),r.p.set((g-5.5)*.25+d*(u*.8+.07),(9.5-i)*.17+p*(u*.8+.1),(s%3-1)*u*.7+(s===1?.12:0));let v=g===e||g===a-1||i===c||i===l-1;r.k=.235,r.h=.16/.3/.235,r.d=(v?.07:.04)/.16/.235,r.g=s===1||s===4&&i===c?1:s===0&&i>c+1&&i<l-1&&g>e&&g<a-1?.18:0},(()=>{let x=[[-.2,.18,.5,.07],[0,.05,.82,.05],[0,-.07,.82,.05],[-.05,-.19,.72,.05]],r=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/10%1,e=1-G(I((s-.92)/.06));if(w.setFromEuler(ht.set(.14,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(_<40){let a=Math.floor(_/5),c=_%5,l=a>>2,u=a%4,d=-1.65+u*1.1,p=l?-.05:.72;if(l===0){let v=.12+u*.08,S=G(I((s-v)/.14));if(c===0)i.p.set(d,p,0),r(i,1,.62,.04),i.g=.06+.06*S;else if(c===1){let T=x[0],F=T[0]*(1-S),W=T[1]*(1-S)+.02*S;i.p.set(d+F,p+W,.04),r(i,T[2]+(.5-T[2])*S,T[3]+(.26-T[3])*S,.05),i.g=.35+.65*S}else{let T=x[c-1],F=-1.2+(u*3+c-2)*.2,W=-1,Q=d+T[0]+(F-d-T[0])*S,st=p+T[1]+(W-p-T[1])*S+Math.sin(S*Math.PI)*.35;i.p.set(Q,st,.04+.2*Math.sin(S*Math.PI)),r(i,T[2]*(1-.75*S),T[3],.04),i.g=.3}}else{let v=.5+u*.06,S=G(I((s-v)/.14)),T=1-.6*S,F=d+(-1.05+u*.7-d)*S,W=p+(-1-p)*S,Q=c?x[c-1]:[0,0,1,.62];i.p.set(F+Q[0]*T,W+Q[1]*T,(c?.04:0)+.15*Math.sin(S*Math.PI)),r(i,Q[2]*T,Q[3]*T,.04),i.g=c?.3:.05}}else if(_<43){let a=[[0,-1.12,3.4,.06,.9],[-1.68,-.98,.06,.32,.9],[1.68,-.98,.06,.32,.9]][_-40];i.p.set(a[0],a[1],0),r(i,a[2],a[3],a[4]),i.g=.2}else{i.k=.001;return}i.p.applyQuaternion(w),i.q.premultiply(w)}})(),(m,x,r,_)=>{if(r.q.identity(),m<160){let T=m%10,F=Math.floor(m/10),W=F%4===0?5:7+Math.floor(nt[F*7]*3.99);r.p.set((T-4.5)*.26,(7.5-F)*.2,-.1),r.k=T<W?.23:.001,r.h=(F%4===0?.1:.07)/.3/.23,r.d=.04/.16/.23,r.g=0;return}let g=-.95,i=.05,s=-.3,e=-.75,a=1.3,c=1.25,l=Math.hypot(s-g,e-i),u=Math.hypot(a-s,c-e),d=(m-160+.5)/80*(l+u),p=G(I(_*2.2+.05))*(l+u),v=d<l,S=v?d/l:(d-l)/u;r.p.set(v?g+(s-g)*S:s+(a-s)*S,v?i+(e-i)*S:e+(c-e)*S,.35),r.q.setFromAxisAngle(R.set(0,0,1),v?Math.atan2(e-i,s-g):Math.atan2(c-e,a-s)),r.k=d<p?.075:.001,r.h=.24/.3/.075,r.d=.14/.16/.075,r.g=1},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=[-2.4,-.8,.8,2.4],i=(a,c,l,u,d,p,v)=>{r.p.set(a+(d%l-(l-1)/2)*p,c+(Math.floor(d/l)-(u-1)/2)*p,0),r.k=v?p*.9:.001,r.h=1/.3,r.d=.06/.16/r.k},s=(a,c,l,u,d,p)=>{let v=l-a,S=u-c,T=Math.hypot(v,S);r.p.set(a+v*d,c+S*d,-.03),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S,v)),r.k=p?T/6.5:.001,r.h=.025/.3/r.k,r.d=.025/.16/r.k},e=_*2.4+.25;if(m<20)i(0,1.8,5,4,m,.16,!0),r.g=1;else if(m<84){let a=m-20,c=Math.floor(a/16);i(g[c],.45,4,4,a%16,.14,e>.3),r.g=c===1?1:0}else if(m<192){let a=m-84,c=Math.floor(a/9),l=Math.floor(c/3);i(g[l]+(c%3-1)*.52,-.95,3,3,a%9,.12,e>1+c*.06),r.g=l===1&&c%3===0?1:0}else if(m<216){let a=m-192,c=Math.floor(a/6);s(0,1.5,g[c],.75,(a%6+.5)/6,e>.3),r.g=c===1?.6:0}else{let a=m-216,c=Math.floor(a/2),l=Math.floor(c/3);s(g[l],.17,g[l]+(c%3-1)*.52,-.77,(a%2+.5)/2,e>1+c*.06),r.g=l===1&&c%3===0?.6:0}},(m,x,r,_)=>{r.q.identity();let g=e=>-1.15+(e+2.4)/4.8*2.3+Math.sin(e*2.2)*.18+Math.sin(e*5.1)*.06;if(m<50){let e=m>=30,a=e?m-30:m;r.p.set(e?-2.55:-2.4+a*.165,e?-1.5+a*.15:-1.55,-.05),r.k=e?.03:.15,r.h=(e?.14:.03)/.3/r.k,r.d=.04/.16/r.k,r.g=0;return}let i=-2.4+G(I(_*1.8+.1))*4.8;if(m<230){let e=(m-50+.5)/180,a=-2.4+e*4.8,c=g(a),l=(g(a+.01)-c)/.01;r.p.set(a,c,0),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan(l)),r.k=a<i?.032*Math.hypot(1,l):.001,r.h=.06/.3/Math.max(r.k,.001),r.d=.06/.16/Math.max(r.k,.001),r.g=.15;return}let s=-2.4+(m-230+.5)/10*4.8;r.p.set(s,g(s),.03),r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),r.k=s<i?.15:.001,r.h=1/.3,r.d=.1/.16/.15,r.g=1},(m,x,r,_)=>{let g=1-(m+.5)/B*2,i=m*2.39996+x*.08,s=Math.sqrt(1-g*g),e=G(I(_*1.6-nt[m]*.3));R.set(Math.cos(i)*s,g,Math.sin(i)*s),j.set((nt[m]-.5)*7,(nt[(m*7+1)%B]-.5)*4.6,(nt[(m*13+2)%B]-.5)*4),r.p.copy(j).lerp(R.clone().multiplyScalar(1.85),e),O.set(-R.z,0,R.x).normalize(),J.crossVectors(R,O),ft(r.q,O,J,R),r.q.slerp(w.setFromEuler(ht.set(nt[m]*6,nt[m*3%B]*6,0)),1-e),r.k=.28,r.h=1.15,r.d=.9,r.g=m%7===0?1:0},(()=>{let x=[[-2.3,.85],[2.3,.85],[-2.3,-.85],[2.3,-.85]],r=[.42,.14,-.14,-.42],_=[[[0,0,.95,.68,0,.08],[0,.27,.95,.1,0,.6]],[[0,.12,.34,.34,Math.PI/4,1],[0,-.2,.06,.34,0,.6]],[[0,0,.9,.7,0,.08],[0,.17,.66,.06,0,.35],[0,-.03,.66,.06,0,.35]],[[0,0,.8,.8,0,.08],[0,.14,.24,.24,0,.5],[0,-.17,.5,.06,0,.35]]],g=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.92)/.06)),l=G(I((a-.62)/.08));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(i===0)e.p.set(0,0,0),g(e,1.6,1.6,.06),e.g=.07+.08*l;else if(i===1)e.p.set(0,.68,.04),g(e,1.6,.14,.07),e.g=.9;else if(i<6)e.p.set(0,r[i-2],.02),g(e,1.3,.16,.04),e.g=.04;else if(i<16){let u=i-6,d=u<2?0:u<4?1:u<7?2:3,p=_[d][u-[0,2,4,7][d]];e.p.set(x[d][0]+p[0],x[d][1]+p[1],0),e.q.setFromAxisAngle(R.set(0,0,1),p[4]),g(e,p[2],p[3],.06),e.g=p[5]}else if(i<20){let u=i-16,d=G(I((a-.12-u*.1)/.13));if(d<=.01){e.k=.001;return}let p=x[u][0]*(1-d),v=x[u][1]+(r[u]-x[u][1])*d;e.p.set(p,v,.08+.4*Math.sin(d*Math.PI)),g(e,.55+.6*d,.13,.05),e.g=u===2?d<1?.15:.15+.85*l:.75}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(m,x,r,_)=>{let g=x*.9;if(r.g=0,m<120){let i=Math.floor(m/40),s=m%40/40*q,e=.8+i*.7;O.set(Math.cos(s),Math.sin(s),0),r.p.copy(O).multiplyScalar(e),ft(r.q,J.set(-O.y,O.x,0),O.clone().negate(),R.set(0,0,1)),r.k=e*q/40*.8,r.h=.035/.3/r.k,r.d=.05/.16/r.k}else if(m<180){let i=m-120,s=i<24?0:(i-23)*.06,e=g-s,a=i<24?.092:2.2;O.set(Math.cos(e),Math.sin(e),0),r.p.copy(O).multiplyScalar(i<24?.1+i*.092:1.15).setZ(.02),ft(r.q,O,J.set(-O.y,O.x,0),R.set(0,0,1)),r.k=a,r.h=(i<24?.06:.025)/.3/a,r.d=.03/.16/a,r.g=i<24?1:I(.6-s*.9)}else{let i=m-180,s=nt[i*3%B]*q,e=.35+nt[(i*5+1)%B]*1.8,a=((g-s)%q+q)%q;r.p.set(Math.cos(s)*e,Math.sin(s)*e,.05+I(1-a/2)*.15),r.q.identity(),r.k=i<18+_*42?.13:.001,r.h=1/.3,r.d=.1/.16/.13,r.g=I(1-a/2.2)}},(m,x,r,_)=>{if(m<96){let l=m%12,u=Math.floor(m/12);r.q.identity(),r.p.set((l-5.5)*.38,-2,(u-3.5)*.38),r.k=.34,r.h=.06/.3/.34,r.d=.34/.16/.34,r.g=(l+u)%7===3?.7:0;return}let g=m-96,i=Math.floor(g/3),s=g%3,e=i*.3+x*.4,a=i<_*64+10,c=-1.8+i*.082;if(r.q.setFromAxisAngle(J.set(0,1,0),-e),s<2){let l=s?-1:1;r.p.set(Math.cos(e)*.62*l,c,Math.sin(e)*.62*l),r.k=a?.22:.001,r.h=.08/.3/.22,r.d=.14/.16/.22,r.g=s?0:1}else r.p.set(0,c,0),r.k=a?1.15:.001,r.h=.025/.3/1.15,r.d=.025/.16/1.15,r.g=.2},(m,x,r)=>{r.q.identity(),r.g=0;let _=(l,u,d,p,v,S)=>{r.p.set(l,u,d),r.k=p,r.h=v/.3/p,r.d=S/.16/p},g=m<120?-.8:.8,i=m%120;if(i<4){i<2?_(g+(i?.72:-.72),0,0,.07,3.75,.62):_(g,i===2?1.85:-1.85,0,1.51,.07,.62);return}let s=i-4,e=Math.floor(s/11),a=s%11,c=1.53-e*.34;if(e>9){r.k=.001;return}if(a===0)_(g,c,0,1.34,.29,.5);else if(a<7)_(g-.58+(a-1)*.09,c,.26,.06,.16,.03);else{let l=nt[(m*7+a)%B],u=Math.sin(x*(1.5+l*3)+l*20)>.2-l*.6;_(g+.2+(a-7)*.13,c,.27,.07,.07,.04),r.g=u?1:.08}},(m,x,r,_)=>{let g=Math.floor(m/20),i=m%20,s=(g*7+3)%20,e=x*.7%12,a=g===Math.floor(e)&&i===s;r.q.identity(),r.p.set(-2.25+g%4*1.5+(i%5-2)*.25,1.3-Math.floor(g/4)*1.3-(Math.floor(i/5)-1.5)*.25,i===s?.08+(a?.25:0):0),r.k=.21,r.h=.21/.3/.21,r.d=(i===s?.14:.07)/.16/.21,r.g=i===s?g<e?.55:1:g<e?.12:0},(m,x,r)=>{let _=x*.15,g=[.45,.87+_],i=(p,v,S)=>j.set(Math.cos(p)*Math.cos(v)*S,Math.sin(p)*S,Math.cos(p)*Math.sin(v)*S);if(m<200){let p=1-(m+.5)/200*2,v=Math.asin(p),S=m*2.39996+_;i(v,S,1.8),r.p.copy(j),R.copy(j).normalize(),O.set(-R.z,0,R.x).normalize(),J.crossVectors(R,O),ft(r.q,O,J,R);let T=i(g[0],g[1],1).clone(),F=R.dot(T);r.k=.26,r.h=1/.3,r.d=.05/.16/.26,r.g=F>.96?1:F>.9?.35:0;return}let s=m-200,e=Math.floor(s/10),a=(s%10+.5)/10,c=[[.9,-.5],[-.3,1.9],[.15,-1.2],[-.6,.4]][e],l=(x*.35+e*.27)%1.4/1,u=i(g[0],g[1],1).clone(),d=i(g[0]+c[0],g[1]+c[1],1).clone();r.p.copy(u.lerp(d,a).normalize().multiplyScalar(1.85+Math.sin(a*Math.PI)*.55)),r.q.identity(),r.k=a<l?.1:.001,r.h=1/.3,r.d=.1/.16/.1,r.g=1},(m,x,r,_)=>{r.g=0;let g=(S,T,F,W,Q,st)=>{r.p.set(S,T,F),r.k=W,r.h=Q/.3/W,r.d=st/.16/W};if(r.q.identity(),m<25){g((m%5-2)*.4,-1.6,(Math.floor(m/5)-2)*.4,.38,.05,.38);return}if(m<85){let S=m-25,T=Math.floor(S/15),F=S%15%5,W=Math.floor(S%15/5),Q=(F-2)*.4,st=-1.4+W*.4;T<2?g(Q,st,T?-1:1,.38,.38,.05):(r.q.setFromAxisAngle(J.set(0,1,0),Math.PI/2),g(T===2?-1:1,st,Q,.38,.38,.05)),r.g=W===2&&T===0?.25:0;return}let i=G(I(_*1.6))*1.95;if(m<110){let S=m-85,T=(S%5-2)*.4,F=(Math.floor(S/5)+.5)*.4;r.q.setFromAxisAngle(O.set(1,0,0),-i),g(T,-.4+F*Math.sin(i),-1+F*Math.cos(i),.38,.05,.38);return}let s=G(I(_*1.6-.35)),e=m-110,a=[[-.55,0,.42,.42,.42,1],[.05,.25,.62,.82,.05,0],[.32,.12,.62,.82,.05,0],[.6,-.1,.3,.3,.3,1],[-.05,-.3,.9,.12,.12,1]];if(e>=a.length){r.k=.001;return}let[c,l,u,d,p,v]=a[e];r.q.setFromAxisAngle(J.set(0,1,0),Math.sin(x*.6+e)*.25),g(c,-1.2+s*(1.9+e*.12)+Math.sin(x*1.1+e*1.7)*.05*s,l,u,d,p),r.g=v},(m,x,r,_)=>{let g=Math.floor(m/24),i=m%24,s=(g+x*(.7+_*1.2))%10,e=i/24*q+g*.13,a=-8+s*.95,c=I(s*.8)*I((10-s)*1.5);r.p.set(Math.cos(e)*1.6,Math.sin(e)*1.6,a),ft(r.q,O.set(0,0,1),J.set(-Math.sin(e),Math.cos(e),0),R.set(-Math.cos(e),-Math.sin(e),0)),r.k=.7*c+5e-4,r.h=.3/.3/.7,r.d=.05/.16/.7,r.g=i%6===g%6?c:0},(m,x,r)=>{r.q.identity(),r.g=0;let _=(a,c,l,u,d,p)=>{r.p.set(a,c,l),r.k=u,r.h=d/.3/u,r.d=p/.16/u},g=(x*.16+.62)%1,i=G(I((g-.35)/.2))*(1-G(I((g-.9)/.1)));if(m<84){_((m%12-5.5)*.3,(Math.floor(m/12)-3)*.3,0,.28,.28,.06);return}if(m<120){let a=m-84,c=0;for(;a>=11-c*2;)a-=11-c*2,c++;let l=(a-(10-c*2)/2)*.3,u=(c+.5)*.3,d=Math.PI*.78*(1-i);r.q.setFromAxisAngle(O.set(1,0,0),d),_(l,1.05-u*Math.cos(d),.12-u*Math.sin(d),.28,.28,.05),r.g=c===5?.4:0;return}let s=G(I(g/.32)),e=2.4-s*2.4;if(m===120){_(0,e,-.12,3.1,1.85,.03),r.g=.1;return}if(m<133){let a=m-121;_(-.2+a%2*1.35-(a%2?.35:0),e+.6-Math.floor(a/2)*.22,-.09,a%2?.7:1.9,.07,.02);return}if(m===133){let a=G(I((g-.55)/.08))*(1-G(I((g-.88)/.04)));r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),_(0,-.72,.22,.42*a+5e-4,.42*a+5e-4,.12*a+5e-4),r.g=1;return}r.k=.001},(m,x,r,_)=>{if(r.g=0,m<40){let d=m/40*7.2,p=1.6,v=2,S,T;d<p?(S=1,T=-.8+d):d<p+v?(T=.8,S=1-(d-p)):d<2*p+v?(S=-1,T=.8-(d-p-v)):(T=-.8,S=-1+(d-2*p-v)),r.p.set(0,S,T),r.q.identity(),r.k=.08,r.h=.17/.3/.08,r.d=.17/.16/.08,r.g=.7;return}let g=m-40,i=(nt[g]+x*.1)%1,s=-2.9+i*5.8,e=g%4===0,a=(nt[(g*7+3)%B]-.5)*1.5,c=(nt[(g*13+5)%B]-.5)*1.2,l=!e&&s>0?s*s*.9:0,u=I(i*12)*I((1-i)*12)*(l?I(1-l/2.5):1);r.p.set(s,a*(e&&s>0?1-I(s/2.4)*.6:1)-l,c*(e&&s>0?1-I(s/2.4)*.6:1)),r.q.setFromAxisAngle(R.set(0,0,1),l?-l*.6:0),r.k=.3*u+5e-4,r.h=.2/.3/.3,r.d=.03/.16/.3,r.g=e?1:0},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,c,l)=>{r.p.set(i,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(m<120){let i=Math.floor(m/5),s=m%5,e=(i%6-2.5)*.66,a=(1.5-Math.floor(i/6))*.66;s===0?g(e,a,-.25,.62,.62,.03):s<3?g(e,a+(s===1?.31:-.31),0,.64,.03,.5):g(e+(s===3?-.31:.31),a,0,.03,.64,.5),r.g=(i===0||i===9||i===17)&&s===1?.8:0;return}if(m<144){let i=m-120,s=(i%6-2.5)*.66,e=(1.5-Math.floor(i/6))*.66,a=i*7%24,c=G(I(_*1.7*24/20-a/20));r.q.setFromAxisAngle(O.set(1,0,0),-.25*c),g(s,e-.12,1.1-c*1.05,c>.02?.46:.001,.3,.03),r.g=i===0||i===9||i===17?1:.2;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=I(_*1.25)*64,i=(l,u,d)=>{r.p.set(l+(u%4-1.5)*.4,(Math.floor(u/16)-1.5)*.4,(Math.floor(u/4)%4-1.5)*.4),r.k=d?.34:.001,r.h=1/.3,r.d=.34/.16/.34};if(m<64){i(-1.9,63-m,63-m>=g),r.g=0;return}if(m<128){i(1.9,m-64,m-64<g),r.g=(m-64)%9===0?.8:0;return}let s=m-128,e=(s/112+x*.25)%1,a=-1.9+e*3.8,c=g>.5&&g<63.5;r.p.set(a,.9+Math.sin(e*Math.PI)*1.1,Math.sin(e*q*2+s)*.08),r.k=c?.11*Math.sin(e*Math.PI)+5e-4:.001,r.h=1/.3,r.d=.11/.16/.11,r.g=1},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,c,l)=>{r.p.set(i,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(m<15){let i=Math.floor(m/5),s=m%5,e=(i-1)*1.1;s<2?g(e,s?-1.12:1.12,0,1.04,.04,1):s<4?g(e+(s===2?-.51:.51),0,0,.04,2.28,1):g(e,0,-.5,1,2.24,.04);return}if(m<75){let i=m-15,s=Math.floor(i/5),e=i%5,a=s%3,c=Math.floor(s/3),l=(a-1)*1.1,u=.825-c*.55,d=s===4,p=d?G(I(_*1.6))*.95:0;e===0?g(l,u,.5+p,.96,.5,.05):e===1?(g(l,u+.08,.56+p,.3,.05,.06),r.g=d?1:.45):e===2?g(l,u-.22,p,d?.9:.001,.03,.95):g(l+(e===3?-.45:.45),u-.1,p,d?.03:.001,.25,.95);return}if(m<83){let i=m-75,s=G(I(_*1.6))*.95;g(0,.275-.05+(i===3?.06:0),s-.38+i*.1,.8,.34,.02),r.g=i===3?1:.15;return}r.k=.001},(m,x,r)=>{if(m<220){let i=m%5,s=Math.floor(m/5),e=[[-1.35,-.05,0,.85],[-.45,.35,.1,1.1],[.6,.28,-.05,1],[1.45,-.1,0,.72],[.1,-.3,.25,.9]][i],a=1-(s+.5)/44*2,c=s*2.39996,l=Math.sqrt(1-a*a),u=e[3]*(.82+nt[m]*.22)*(1+Math.sin(x*.7+i)*.03);r.p.set(e[0]+Math.cos(c)*l*u,Math.max(e[1]+a*u*.8,-.65)+Math.sin(x*.6+i)*.05,e[2]+Math.sin(c)*l*u),r.q.setFromEuler(ht.set(nt[m]*6+x*.1,nt[m*3%B]*6,0)),r.k=.22*(.8+nt[m*5%B]*.45),r.h=1/.3,r.d=1/.16,r.g=m%9===0?1:0;return}let _=m-220,g=(x*.45+nt[_+30])%1;r.q.identity(),r.p.set(-1.6+_*.17,-.75-g*1.5,(nt[_+60]-.5)*.6),r.k=.03,r.h=.22*I((1-g)*4)/.3/.03+.01,r.d=.03/.16/.03,r.g=1},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(i,s,e,a)=>{r.p.set(i,s,e),r.k=a,r.h=1/.3,r.d=1/.16};if(m<160){g(-1.5+(m%8-3.5)*.22,(Math.floor(m/8)%5-2)*.22,(Math.floor(m/40)-1.5)*.22,.18);return}if(m<224){let i=m-160,s=G(I(_*1.6)),e=i%4-1.5,a=Math.floor(i/16)-1.5,c=Math.floor(i/4)%4-1.5;j.set(-.6+e*.22,a*.22,c*.22),J.set(1.35+e*.36,a*.36+Math.sin(x*.8)*.05*s,c*.36),r.p.copy(j).lerp(J,s),r.p.y+=Math.sin(s*Math.PI)*.6,r.k=.18+s*.14,r.h=1/.3,r.d=1/.16,r.g=s*(i%5===0?1:.15);return}r.k=.001},(m,x,r)=>{if(r.g=0,m<27){r.q.setFromAxisAngle(J.set(0,1,0),x*.2),r.p.set((m%3-1)*.36,(Math.floor(m/9)-1)*.36,(Math.floor(m/3)%3-1)*.36).applyQuaternion(r.q),r.k=.32,r.h=1/.3,r.d=1/.16,r.g=m===13?1:.1;return}let _=m-27,g=Math.floor(_/48),i=_%48,s=1.45+g*.22;if(g>3){r.k=.001;return}let e=[[1.2,.3],[.4,1.1],[-.9,.6],[.2,-.4]][g];if(w.setFromEuler(ht.set(e[0],e[1]+x*.05,0)),i<40){let l=i/40*q;r.p.set(Math.cos(l)*s,Math.sin(l)*s,0).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),l+Math.PI/2)),r.k=.18,r.h=.06/.3/.18,r.d=.06/.16/.18,r.g=.3;return}let a=i-40,c=x*(.35+g*.12)+g*1.6;r.p.set(Math.cos(c)*s+(a%2-.5)*.17,Math.sin(c)*s+(Math.floor(a/2)%2-.5)*.17,(Math.floor(a/4)-.5)*.17).applyQuaternion(w),r.q.copy(w),r.k=.15,r.h=1/.3,r.d=1/.16,r.g=1},(m,x,r,_)=>{let g=Math.floor(m/6),i=m%6;if(r.q.identity(),g>35){r.k=.001;return}let s=1.2+nt[g]*1.6+G(I(_*1.5))*(1.4+nt[g+40]*1.8)+Math.sin(x*.8+g)*.12,e=I(s-i);r.p.set((g%6-2.5)*.44,-1.3+i*.44,(Math.floor(g/6)-2.5)*.44),r.k=.38*e+5e-4,r.h=1/.3,r.d=1/.16,r.g=s-i>0&&s-i<=1?1:0},(m,x,r,_)=>{if(r.g=0,m<156){let g=m<72?0:m<120?1:2,i=m-[0,72,120][g],s=[6,4,3][g],e=Math.floor(i/s),a=(i%s+.5)/s*2-1,c=[1.6,1.1,.68][g]*(1+(1-G(I(_*1.5)))*.35),l=Math.floor(e/4),u=e&1?1:-1,d=e&2?1:-1,p=[0,0,0],v=[0,1,2].filter(T=>T!==l);p[l]=a*c,p[v[0]]=u*c,p[v[1]]=d*c;let S=g===1?-1:1;w.setFromEuler(ht.set(.5+x*.12*S,x*.17*S+g,0)),r.p.set(p[0],p[1],p[2]).applyQuaternion(w),l===0?qt.identity():l===1?qt.setFromAxisAngle(R.set(0,0,1),Math.PI/2):qt.setFromAxisAngle(J.set(0,1,0),-Math.PI/2),r.q.copy(w).multiply(qt),r.k=2*c/s*.78,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=g===2?.35:0;return}if(m<183){let g=m-156;r.q.setFromAxisAngle(J.set(0,1,0),-x*.3),r.p.set((g%3-1)*.23,(Math.floor(g/9)-1)*.23,(Math.floor(g/3)%3-1)*.23).applyQuaternion(r.q),r.k=.21,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(m,x,r)=>{r.q.identity(),r.g=0;let _=-2.7+x*.45%1.25/1*5.4;if(m<192){let i=(m%16-7.5)*.3,s=(Math.floor(m/16)-5.5)*.3,e=nt[m*17%B]<.075&&i<_,a=I(1-Math.abs(i-_)/.35);r.p.set(i,s,e?.16:a*.08),r.k=.27,r.h=1/.3,r.d=(e?.12:.06)/.16/.27,r.g=e?1:a*.25;return}let g=m-192;if(g>=26){r.k=.001;return}r.p.set(_,-1.85+g*.148,.2),r.k=.05,r.h=.13/.3/.05,r.d=.05/.16/.05,r.g=1},(m,x,r)=>{r.q.identity(),r.g=0;let _=[16,29,51,66,80,94],g=p=>[(p%12-5.5)*.34,(Math.floor(p/12)-4)*.34];if(m<108){let[p,v]=g(m);r.p.set(p,v,0),r.k=_.includes(m)?.001:.32,r.h=1/.3,r.d=.14/.16/.32;return}let i=m-108,s=(nt[i]+x*.22)%1,e=i%5===0,a,c;e?[a,c]=g(_[Math.floor(i/5)%6]):(a=(nt[(i*7+1)%B]-.5)*3.8,c=(nt[(i*11+2)%B]-.5)*2.8);let l=2.8-s*5,u=e?l:Math.max(l,.16),d=I(s*10)*I(e?(1-s)*10:1-(.16-l)*2.5);r.p.set(a,c,u),r.k=(e?.13:.09)*d+5e-4,r.h=1/.3,r.d=(e?.35:.09)/.16/(e?.13:.09),r.g=e?1:0},(m,x,r,_)=>{r.q.setFromAxisAngle(J.set(0,1,0),x*.08),r.g=0;let g=.32+G(I(_*1.5))*.5;if(m<144){let i=Math.floor(m/36),s=m%36,e=s===(i*13+7)%36;r.p.set((s%6-2.5)*.4,(i-1.5)*g+(e?.08:0),(Math.floor(s/6)-2.5)*.4).applyQuaternion(r.q),r.k=.36,r.h=(e?.1:.05)/.3/.36,r.d=.36/.16/.36,r.g=e?1:i===3?.08:0;return}if(m<148){let i=m-144;r.p.set((i%2?1:-1)*1.22,0,(i>1?1:-1)*1.22).applyQuaternion(r.q),r.k=.04,r.h=(g*3+.3)/.3/.04,r.d=.04/.16/.04,r.g=.5;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(v,S,T,F,W,Q)=>{r.p.set(v,S,T),r.k=F,r.h=W/.3/F,r.d=Q/.16/F};if(m===0){r.k=.001;return}let i=m-1,s=Math.floor(i/16),e=i%16;if(s>7){r.k=.001;return}let a=[5,2,7,0,4,1,6,3][s],c=G(I(_*1.6-s*.04)),u=1.45-(a+(s-a)*c)*.41,d=Math.sin(c*Math.PI)*.25*Math.sign(s-a);if(e===0){g(-1.8,u,d+.04,.32,.32,.14),r.g=s<2?1:s<4?.45:.05;return}let p=14-s*1.3;g(-1.48+e*.22,u,d,e<=p?.2:.001,.2,.08),r.g=s<2&&e<3?.5:0},(m,x,r,_)=>{let g=x*.06,i=G(I(_*1.6+.2));if(r.g=0,r.q.setFromAxisAngle(J.set(0,1,0),g),m<140){let l=(m%14-6.5)*.38,u=(Math.floor(m/14)-4.5)*.38,d=Math.hypot(l,u)<1.5;r.p.set(l,-.8+(d?.06:0),u).applyQuaternion(r.q),r.k=d?.34:.2,r.h=(d?.06:.03)/.3/r.k,r.d=1/.16,r.g=d&&nt[m*3%B]<.18?1:d?.12:0;return}let s=m-140,e=s<40,a=((e?s:s-40)+(e?0:.5))/40*q,c=1.65;if(s>=80){r.k=.001;return}j.set(Math.cos(a)*c,0,Math.sin(a)*c),e?(r.p.set(j.x,-.75+.42*i,j.z).applyQuaternion(r.q),r.k=.06,r.h=(.84*i+.001)/.3/.06,r.d=.06/.16/.06,r.g=.35):(r.p.set(j.x,-.75+.8*i,j.z).applyQuaternion(r.q),r.q.multiply(qt.setFromAxisAngle(J.set(0,1,0),-a+Math.PI/2)),r.k=q*c/40,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=1)},(m,x,r)=>{r.g=0;let _=(i,s,e,a,c,l)=>{r.p.set(Math.cos(i)*s,Math.sin(i)*s,c),r.q.setFromAxisAngle(R.set(0,0,1),i+Math.PI/2),r.k=q*s/l*.86,r.h=e/.3/r.k,r.d=a/.16/r.k};if(m<96){let i=[[.55,10],[1,20],[1.45,30],[1.85,36]],s=m,e=0;for(;s>=i[e][1];)s-=i[e][1],e++;let[a,c]=i[e],l=(e%2?-1:1)*x*.05;_(s/c*q+l,a,.38,.14,.12-e*.03,c),r.g=e===2&&s%5===0?.45:0;return}if(m<136){_((m-96)/40*q,2.2,.3,.4,-.05,40),r.g=.1;return}let g=I(Math.sin(x*.7)*2+.5);if(m<144){let i=(m-136)/8*q+Math.PI/8,s=1.9+g*.28;r.p.set(Math.cos(i)*s,Math.sin(i)*s,.02),r.q.setFromAxisAngle(R.set(0,0,1),i),r.k=.5,r.h=.16/.3/.5,r.d=.16/.16/.5,r.g=1;return}if(m<147){let i=(m-144)/3*q+g*1.2;r.p.set(Math.cos(i)*.32,Math.sin(i)*.32,.3),r.q.setFromAxisAngle(R.set(0,0,1),i),r.k=.64,r.h=.09/.3/.64,r.d=.09/.16/.64,r.g=.8;return}if(m===147){r.q.identity(),r.p.set(0,0,.32),r.k=.26,r.h=1/.3,r.d=.2/.16/.26,r.g=1;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(c,l,u,d,p,v)=>{r.p.set(c,l,u),r.k=d,r.h=p/.3/d,r.d=v/.16/d},i=m>=35&&m<70||m>=75&&m<80||m===81,s=i?G(I(_*1.5)):0,e=c=>{r.p.x+=(nt[c%B]-.5)*1.3*s,r.p.y-=s*s*(.6+nt[c*7%B]*1.4),r.p.z+=nt[c*3%B]*s*.8,r.q.setFromEuler(ht.set(nt[c*5%B]*3*s,nt[c*11%B]*3*s,nt[c*13%B]*2*s))},a=Math.sin(x*.7)*.04;if(m<70){let c=m%35;g((i?.9:-.9)+(c%5-2)*.27,.8-Math.floor(c/5)*.27+a,0,.25,.25,.04),i&&e(m);return}if(m<80){let c=m%5;g((i?.9:-.9)-.12+(c===0?-.1:0),.62-c*.32+a,.05,c===0?.6:.95-c%2*.3,.07,.03),r.g=c===0?.3:0,i&&e(m);return}if(m<82){g((i?.9:-.9)+.36,-.75+a,.08,.3,.3,.1),r.g=i?1-s:1,i?e(m):r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+x*.3);return}r.k=.001},(m,x,r)=>{r.q.identity(),r.g=0;let _=(i,s,e,a,c,l)=>{r.p.set(i,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a},g=x*.85%10;if(m===0){_(0,0,0,2.5,3.8,.14);return}if(m===1){_(0,1.7,.09,.5,.06,.03),r.g=.2;return}if(m<10){_(-.84+(m-2)*.24,1.1,.1,.16,.16,.08),r.g=.25;return}if(m<100){let i=m-10,s=Math.floor(i/15),e=i%3,a=Math.floor(i%15/3),l=[[5,5,7,1,1],[7,5,7,5,7],[7,1,7,4,7],[7,5,7,1,7],[2,6,2,2,7],[7,4,7,5,7]][s][a]>>2-e&1,u=g>s*.45+.4;_(-.95+s*.36+(s>2?.1:0)+(e-1)*.105,.45-a*.105,.11,l&&u?.1:.001,.1,.08),r.g=1;return}if(m<102){let i=g>3.4?G(I((g-3.4)*3)):0,s=m===101;r.q.setFromAxisAngle(R.set(0,0,1),s?Math.PI/4:-Math.PI/4),_(s?.16:-.28,s?-.75:-.9,.12,(s?.9:.45)*i+5e-4,.14,.1),r.g=1;return}r.k=.001},(m,x,r,_)=>{r.g=0;let g=G(I(_*1.5)),i=s=>{let e=s<8?0:s<22?1:2,a=s-[0,8,22][e],c=[8,14,20][e],l=a/c*q+x*.08*(e%2?-1:1),u=.85+e*.6,d=(nt[s*7%B]-.5)*4.6,p=(nt[(s*13+1)%B]-.5)*3.4;return[d+(Math.cos(l)*u-d)*g,p+(Math.sin(l)*u-p)*g,l,u,c,e,a]};if(m<84){let s=Math.floor(m/2),e=m%2,[a,c,l]=i(s);r.q.setFromAxisAngle(J.set(0,1,0),-l),r.p.set(a,e?-.2:-.62,c),r.k=e?.2:.3,r.h=(e?.2:.46)/.3/r.k,r.d=(e?.2:.18)/.16/r.k,r.g=e&&s<8?1:0;return}if(m<126){let s=m-84,[e,a,c,l,u,d,p]=i(s),v=[0,8,22][d]+(p+1)%u,[S,T]=i(v),F=Math.hypot(S-e,T-a),W=I((g-.75)*4);r.p.set((e+S)/2,-.5,(a+T)/2),r.q.setFromAxisAngle(J.set(0,1,0),-Math.atan2(T-a,S-e)),r.k=F*.7*W+5e-4,r.h=.04/.3/Math.max(r.k,.01),r.d=.04/.16/Math.max(r.k,.01),r.g=1;return}if(m<153){let s=m-126;r.q.setFromAxisAngle(J.set(0,1,0),x*.3),r.p.set((s%3-1)*.2,-.45+(Math.floor(s/9)-1)*.2,(Math.floor(s/3)%3-1)*.2).applyQuaternion(r.q),r.k=.18,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(S,T,F,W,Q,st)=>{r.p.set(S,T,F),r.k=W,r.h=Q/.3/W,r.d=st/.16/W},i=G(I(_*1.6)),s=.9*(1-i);if(m<3){m<2?g(m?1:-1,0,0,.14,2.14,.4):g(0,1.02,0,2.14,.14,.4),r.g=.6;return}if(m<39){let S=m-3,T=S<18?-1:1,F=S%18,W=F%3,Q=Math.floor(F/3),st=W===2;g(T*(.15+(2-W)*.3+s),-.75+Q*.3,.02,.28,.28,.08),r.g=st?.8:0;return}if(m<81){let S=m-39,T=S<21?-1:1,F=S%21;g(T*(1.4+F%3*.32),-.9+Math.floor(F/3)*.32,-.05,.3,.3,.2);return}let e=m-81,a=(nt[e]+x*.2)%1,c=(nt[(e*7+1)%B]-.5)*1.6,l=(nt[(e*11+3)%B]-.5)*1.6,u=-3+a*5.2,d=Math.abs(c)>s-.05,p=d&&u>-.15?-.15-(u+.15)*.7:u,v=I(a*10)*I((1-a)*10)*(d&&u>-.15?I(1-(u+.15)*.8):1);g(c,l,p,.1*v+5e-4,.1*v+5e-4,.1*v+5e-4)},(m,x,r)=>{let _=m%6,g=Math.floor(m/36),i=Math.floor(m/6)%6,s=_>=3&&g>=3&&i>=3,e=x*.22%1,a=s?G(I((e-.08)/.12))*(1-G(I((e-.5)/.3))):0;w.setFromEuler(ht.set(.35,x*.15,0)),j.set((_-2.5)*.42,(g-2.5)*.42,(i-2.5)*.42),a&&j.add(J.copy(j).normalize().multiplyScalar(a*(1.3+nt[m]*1.2)).add(O.set(nt[m*7%B]-.5,nt[m*3%B]-.5,nt[m*5%B]-.5).multiplyScalar(a*1.2))),r.p.copy(j).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromEuler(ht.set(nt[m]*5*a,nt[m*9%B]*5*a,0))),r.k=.38,r.h=1/.3,r.d=1/.16,r.g=s?1-a*.6:0},(m,x,r)=>{if(r.q.identity(),r.g=0,m<55){let c=0,l=m;for(;l>c;)l-=c+1,c++;let u=(l-c/2)*.3,d=l===0||l===c||c===9,p=Math.abs(u)<.16&&c>=3&&c<=6||Math.abs(u)<.16&&c===8;r.p.set(u,1.35-c*.3,p?.14:d?.06:0),r.k=.28,r.h=1/.3,r.d=(p?.2:.08)/.16/.28,r.g=p?0:d?1:.75;return}let _=m-55,g=Math.floor(_/40);if(g>2){r.k=.001;return}let i=(x*.35+g/3)%1,s=_%40/40*q,e=1.5+i*1.8,a=I((1-i)*2)*I(i*8);r.p.set(Math.cos(s)*e,.05+Math.sin(s)*e,-.25),r.q.setFromAxisAngle(R.set(0,0,1),s+Math.PI/2),r.k=q*e/40*.6*a+5e-4,r.h=.06/.3/Math.max(r.k,.01),r.d=.04/.16/Math.max(r.k,.01),r.g=.8*a},(m,x,r)=>{r.g=0;let _=-.9,g=1.9,i=s=>{let e=.15+nt[s+100]*.8,a=s*2.39996+.7,c=Math.sqrt(1-e*e),l=(x*.4+nt[s+140])%1;return[Math.cos(a)*c,e,Math.sin(a)*c,l]};if(m<180){let s=(m+.5)/180,e=m*2.39996,a=Math.sqrt(1-s*s);R.set(Math.cos(e)*a,s,Math.sin(e)*a),r.p.copy(R).multiplyScalar(g).setY(_+s*g),O.set(-R.z,0,R.x).normalize(),J.crossVectors(R,O),ft(r.q,O,J,R);let c=0;for(let l=0;l<30;l++){let[u,d,p,v]=i(l);v>.82&&(c=Math.max(c,I(1-(1-(u*R.x+d*R.y+p*R.z))/.03)*(1-(v-.82)/.18)))}r.k=.3,r.h=1/.3,r.d=.04/.16/.3,r.g=.04+c;return}if(m<207){let s=m-180;r.q.identity(),r.p.set((s%3-1)*.3,_+.15+Math.floor(s/9)*.3,(Math.floor(s/3)%3-1)*.3),r.k=.26,r.h=1/.3,r.d=1/.16,r.g=Math.floor(s/9)===2?1:.1;return}if(m<237){let[s,e,a,c]=i(m-207),l=3.6-c*1.65;r.q.identity(),r.p.set(s*l,_+e*l,a*l),r.k=.12*I(c*8)+5e-4,r.h=1/.3,r.d=1/.16;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=-2.8+I(_*1.05)*5.6,i=s=>[(s%14-6.5)*.36,(Math.floor(s/14)-4.5)*.36];if(m<140){let[s,e]=i(m);r.p.set(s,e,0),r.k=.34,r.h=1/.3,r.d=.1/.16/.34,r.g=s<g?.06:0;return}if(m<158){let s=m-140,e=Math.floor(nt[(s*31+7)%B]*140),[a,c]=i(e),l=I((g-a)*1.6);r.p.set(a+l*.4,c-l*l*1.8,.2+l*.8),r.q.setFromEuler(ht.set(.4+l*3,.5+nt[s]*.6,.3+l*2)),r.k=.3*(1-l)+5e-4,r.h=1/.3,r.d=.3/.16/.3,r.g=1;return}if(m<182){let s=m-158;r.p.set(g,-1.85+s*.16,.25),r.k=.06,r.h=.14/.3/.06,r.d=.06/.16/.06,r.g=1;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(s,e,a,c,l,u)=>{r.p.set(s,e,a),r.k=c,r.h=l/.3/c,r.d=u/.16/c},i=G(I(_*1.6));if(m<40){let s=m%20;g(-2.66+s*.28,-.82,m<20?.15:.55,s<20?.27:.001,.03,.38),r.g=s%4===0?.15:.03;return}if(m===40){g(.25,-.5,-.45,.14,.62,.14),r.g=.3;return}if(m===41){g(.25,-.62,1.25,.08,.38,.08);return}if(m<52){let s=m-42,e=i*1.35,a=.1+s*.17;r.q.setFromAxisAngle(O.set(1,0,0),-e),g(.25,-.22+Math.sin(e)*a,-.45+Math.cos(e)*a,.08,.08,.16),r.g=s%2?1:0;return}if(m<68){let s=m-52,e=Math.floor(s/2),a=s%2,c=-.75-e*.88,l=(x*.7+e*.75)%6-3,u=c+(l-c)*i,d=I((u+2.8)*3)*I((2.8-u)*3);a?g(u-.05,-.38,.35,.38*d+5e-4,.18,.34):g(u,-.6,.35,.72*d+5e-4,.22,.4),r.g=a?.2:e%3===0?.7:.08;return}r.k=.001},(m,x,r)=>{r.g=0;let _=(g,i,s,e,a,c)=>{r.p.set(Math.cos(g)*i,Math.sin(g)*i,c),r.q.setFromAxisAngle(R.set(0,0,1),g),r.k=s,r.h=e/.3/s,r.d=a/.16/s};if(m<48){let g=m/48*q;_(g+Math.PI/2,0,0,0,0,0),r.p.set(Math.cos(g)*1.95,Math.sin(g)*1.95,0),r.k=q*1.95/48*.86,r.h=.2/.3/r.k,r.d=.18/.16/r.k,r.g=.1;return}if(m<64){let g=m-48,i=g%4===0;_(g/16*q,i?1.6:1.68,i?.3:.14,.05,.06,.04),r.g=i?.7:0;return}if(m<96){let g=m-64,i=Math.floor(g/8),s=g%8;_(i/4*q+Math.PI/2,.22+s*.16,.15,.4*(1-s/8)+.04,.07,-.02),r.g=i===0?.25:0;return}if(m<110){let g=x*.35%5,i=.9+Math.sin(x*2.4)*Math.exp(-g*1.1)*1.4,s=m-96,e=-1.3+s*.2;_(i,e,.19,.2*(1-Math.abs(e)/1.45)+.04,.06,.16),r.g=e>0?1:.05;return}if(m===110){r.q.identity(),r.p.set(0,0,.22),r.k=.22,r.h=1/.3,r.d=.14/.16/.22,r.g=1;return}r.k=.001},(m,x,r,_)=>{let g=Math.floor(m/24),i=m%24,s=G(I(_*1.5)),e=u=>{let d=Math.sin(u*Math.PI),p=(g-3.5)*.36,v=p+(Math.sin(u*7+g*1.3+x*.4)*.9+Math.sin(u*13+g*2.1)*.4)*d,S=Math.cos(u*9+g+x*.3)*.8*d;return j.set(-2.4+u*4.8,v+(p-v)*s,S*(1-s)).clone()},a=e(i/24),c=e((i+1)/24);O.copy(c).sub(a);let l=O.length();O.normalize(),J.set(0,1,0).addScaledVector(O,-O.y).normalize(),R.crossVectors(O,J),ft(r.q,O,J,R),r.p.copy(a).add(c).multiplyScalar(.5),r.k=l*1.04,r.h=.07/.3/r.k,r.d=.07/.16/r.k,r.g=g===3?1:0},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=G(I(_*1.5)),i=[[-2.4,0],[-1.35,.7],[-1.35,-.7],[-.25,0],[.85,0],[1.9,.7],[1.9,-.7]],s=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[4,6]];if(m<63){let e=Math.floor(m/9),a=m%9,c=e===3,l=c?1+Math.sin(x*3)*.08*(1-g):1;r.p.set(i[e][0]+(a%3-1)*.2*l,i[e][1]+(Math.floor(a/3)-1)*.2*l,0),r.k=.18*l,r.h=1/.3,r.d=.14/.16/r.k,r.g=c?1-g*.5:.08;return}if(m<105){let e=m-63,[a,c]=s[Math.floor(e/6)],l=.22+(e%6+.5)/6*.56,u=i[c][0]-i[a][0],d=i[c][1]-i[a][1];r.p.set(i[a][0]+u*l,i[a][1]+d*l,-.02),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(d,u)),r.k=.07,r.h=.03/.3/.07,r.d=.03/.16/.07,r.g=.2;return}if(m<145){let e=m-105,a=(nt[e]+x*.07)%1,c=.85*(1-g),l=I(a+c*Math.sin(q*(a+.05))/q),u=e%2?1:2,d=e%2?5:6,p=[[0,u],[u,3],[3,4],[4,d]],v=Math.min(3,Math.floor(l*4)),S=l*4-v,[T,F]=p[v];r.p.set(i[T][0]+(i[F][0]-i[T][0])*S,i[T][1]+(i[F][1]-i[T][1])*S,.12),r.k=.11*I(a*20)*I((1-a)*20)+5e-4,r.h=1/.3,r.d=1/.16,r.g=.4;return}r.k=.001},(m,x,r,_)=>{r.q.setFromAxisAngle(J.set(0,1,0),.3);let g=Math.floor(m/18),i=m%18;if(g>5){r.k=.001;return}let s=3+g*3,e=I(_*1.6*6.5-g),a=i<s*e;r.p.set((g-2.5)*.72+(nt[m]-.5)*.03,-1.25+i*.11,(nt[m*3%B]-.5)*.03),r.k=a?.52:.001,r.h=.09/.3/.52,r.d=.52/.16/.52,r.g=i%2?1:.65},(m,x,r,_)=>{r.g=0;let g=[2.75,.15,.95],i=(s,e,a,c,l,u,d,p)=>{r.q.setFromAxisAngle(J.set(0,1,0),s),p&&r.q.multiply(qt.setFromAxisAngle(R.set(0,0,1),p)),r.p.set(e*Math.cos(s),c+a,-e*Math.sin(s)),r.k=l,r.h=u/.3/l,r.d=d/.16/l};if(m===0){r.q.identity(),r.p.set(0,-.2,0),r.k=.12,r.h=3/.3/.12,r.d=.12/.16/.12,r.g=.2;return}if(m<43){let s=m-1,e=Math.floor(s/14),a=s%14,c=1-e*.5;a<12?i(g[e],.22+a%6*.22,(Math.floor(a/6)-.5)*.2,c,.21,.19,.06,0):i(g[e],1.5,a===12?.07:-.07,c,.2,.06,.06,a===12?-.7:.7),r.g=e===1?1:0;return}if(m<85){let s=m-43,e=Math.floor(s/14),a=s%14,c=.3+a*.16,l=g[e];r.q.setFromAxisAngle(J.set(0,1,0),l),r.p.set(Math.cos(l)*c,-1.7,-Math.sin(l)*c),r.k=.2,r.h=.03/.3/.2,r.d=.3/.16/.2,r.g=e===1&&a<_*1.7*14?1:.04;return}r.k=.001},(m,x,r)=>{r.q.identity(),r.g=0;let _=x*.14%1,g=G(I(_/.3))*(1-G(I((_-.86)/.14)));if(m<36){r.p.set((m%6-2.5)*.42,-.75,(Math.floor(m/6)-2.5)*.42),r.k=.38,r.h=.06/.3/.38,r.d=.38/.16/.38,r.g=m%6===0||m%6===5||m<6||m>=30?.25+g*.75:.03;return}let i=[36,53,67,79,95],s=i.findIndex((Q,st)=>m>=Q&&m<i[st+1]);if(s<0){r.k=.001;return}let e=m-i[s],a=0,c=0,l=.16,u=.12,d=0,p=0;if(s===0)e<15?(a=(e%5-2)*.18,c=Math.floor(e/5)*.14+.28,p=Math.floor(e/5)===2?.6:0):(c=e===15?.15:.06,l=e===15?.05:.3,u=e===15?.14:.04);else if(s===1)e<12?(a=(e%4-1.5)*.18,c=Math.floor(e/4)*.14+.12):(a=e===12?-.15:.15,c=.36,l=.36,u=.05,d=e===12?-.5:.5,p=1);else if(s===2)if(e<9){let Q=e/8*q;a=e<8?Math.cos(Q)*.15:0,c=.45+(e<8?Math.sin(Q)*.15:0),l=u=e<8?.1:.12,p=1}else c=.26-(e-9)*.08,l=u=.1-(e-9)*.025,p=1;else{if(e<12){let Q=e/12*q;a=Math.cos(Q)*.24,c=.32+Math.sin(Q)*.24,l=.12,u=.05,d=Q+Math.PI/2}else a=e<14?(e-12.5)*.16:0,c=.32+(e<14?0:(e-14.5)*.16),l=e<14?.45:.04,u=e<14?.04:.45;p=e>=12?.4:0}let v=s*(Math.PI/2)+x*.4,S=2.1-g*.45,T=Math.cos(v)*2.2*(1-g)+(s%2?.62:-.62)*g,F=.1*(1-g)-.72*g,W=Math.sin(v)*1.4*(1-g)+(s<2?.5:-.5)*g;r.p.set(T+a*S,F+c*S,W),r.q.setFromAxisAngle(R.set(0,0,1),d),r.k=l*S,r.h=u/.3/l,r.d=.06/.16/l,r.g=p},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=G(I(_*1.5)),i=[[-2,1.25],[2,1.25],[-2,-1.25],[2,-1.25]],s=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],e=(a,c,l,u,d,p,v)=>{let S=l-a,T=u-c,F=Math.hypot(S,T);r.p.set(a+S*d,c+T*d,-.03),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(T,S)),r.k=F/10*.62*p+5e-4,r.h=v/.3/Math.max(r.k,.01),r.d=v/.16/Math.max(r.k,.01)};if(m<36){let a=Math.floor(m/9),c=m%9;r.p.set(i[a][0]+(c%3-1)*.22,i[a][1]+(Math.floor(c/3)-1)*.22,0),r.k=.2,r.h=1/.3,r.d=1/.16,r.g=.08;return}if(m<52){let a=m-36,c=g;r.p.set((a%4-1.5)*.24*c,(Math.floor(a/4)-1.5)*.24*c,.05),r.k=.22*c+5e-4,r.h=1/.3,r.d=1/.16,r.g=1;return}if(m<112){let a=m-52,[c,l]=s[Math.floor(a/10)],u=Math.sin(x*1.3+a)*.12*(1-g);e(i[c][0],i[c][1]+u,i[l][0],i[l][1]-u,(a%10+.5)/10,1-g,.04),r.g=.15;return}if(m<152){let a=m-112,c=Math.floor(a/10);e(i[c][0],i[c][1],0,0,(a%10+.5)/10,g,.06),r.g=.7;return}if(m<192){let a=m-152,c=(nt[a]+x*.3)%1,l=a%2===0?g:1-g,u,d,p,v;if(a%2===0){let S=i[a%4];u=S[0],d=S[1],p=0,v=0}else{let[S,T]=s[a%6];u=i[S][0],d=i[S][1],p=i[T][0],v=i[T][1]}r.p.set(u+(p-u)*c,d+(v-d)*c,.06),r.k=.1*l*I(c*10)*I((1-c)*10)+5e-4,r.h=1/.3,r.d=1/.16,r.g=a%2===0?1:.2;return}r.k=.001},(m,x,r,_)=>{let g=G(I(_*1.5)),i=Math.floor(m/20),s=m%20;if(i>3){r.k=.001;return}let e=i%2?1:-1,a=i<2?1:-1,c=(1-g)*.35*e*a,l=e*(.78+(1-g)*.7),u=a*(.78+(1-g)*.45),d=(1-g)*(nt[i+9]-.5)*1.2,p,v,S=0,T=.36,F=0;s<16?(p=(s%4-1.5)*.39,v=(Math.floor(s/4)-1.5)*.39):(p=(s%2-.5)*.2,v=(Math.floor((s-16)/2)-.5)*.2,S=.12,T=.18,F=1);let W=Math.cos(c),Q=Math.sin(c);r.p.set(l+p*W-v*Q,u+p*Q+v*W,d+S),r.q.setFromAxisAngle(R.set(0,0,1),c),r.k=T,r.h=1/.3,r.d=(F?.14:.08)/.16/T,r.g=F?1:.04},(()=>{let m=[];for(let x=-4;x<=4;x++)for(let r=-4;r<=4;r++)for(let _=-4;_<=4;_++){let g=Math.hypot(x,r*1.15,_)+Math.abs(Math.sin(x*12.9+r*78.2+_*37.7))*.9;m.push([x,r,_,g])}return m.sort((x,r)=>x[3]-r[3]),(x,r,_,g)=>{let[i,s,e]=m[x],a=20+G(I(g*1.5))*220,c=a-x;w.setFromEuler(ht.set(.3,r*.12,0)),_.p.set(i*.36,s*.36,e*.36).applyQuaternion(w),_.q.copy(w),_.k=.32*I(c)+5e-4,_.h=1/.3,_.d=1/.16,_.g=c>0&&c<18?1-c/18:x<8?.6:0}})(),(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,c,l)=>{r.p.set(i,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(m<63){g((m%7-3)*.37,(Math.floor(m/7)-4)*.37,-.06,.35,.35,.03),r.g=.02;return}if(m===63){g(-.3,1.32,.02,1.4,.13,.04),r.g=.3;return}if(m===64){g(.9,1.32,.02,.24,.24,.05),r.g=1;return}if(m<89){let i=m-65,s=Math.floor(i/4),e=i%4,a=.82-s*.42,c=I(_*1.7*6-s);if(e===0)g(-.92,a,.03,.24,.24,.05),r.g=.25;else if(e===1)g(.25-s%3*.12,a,.02,1.5-s%3*.25,.09,.03),r.g=c>.9?.15:0;else{let l=e===3,u=G(c);r.q.setFromAxisAngle(R.set(0,0,1),l?.9:-.75),g(l?-.86:-1,l?a+.03:a-.04,.12,(l?.32:.16)*u+5e-4,.06,.05),r.g=1}return}r.k=.001},(m,x,r)=>{r.q.identity(),r.g=0;let _=(u,d,p,v,S,T)=>{r.p.set(u,d,p),r.k=v,r.h=S/.3/v,r.d=T/.16/v};if(m<4){m<2?_(m?1.42:-1.42,0,0,.08,4.4,.16):_(0,m===2?2.2:-2.2,0,2.92,.08,.16),r.g=.3;return}let g=m-4,i=Math.floor(g/15),s=g%15;if(i>7){r.k=.001;return}let e=i%2===1,a=3+i*5%4,c=-2.1+(x*.45+i*.52)%4.16,l=I((c+2)*4)*I((1.85-c)*4);if(s<14){let u=Math.floor(s/7),d=s%7;_(e?1.1-d*.22:-1.1+d*.22,c+(.5-u)*.2,.05,d<a?.2*l+5e-4:.001,.18,.06)}else r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),_(e?1.2:-1.2,c-.24,.05,.12*l+5e-4,.12,.06);r.g=e?1:.04},(m,x,r,_)=>{if(r.g=0,m<9){r.q.identity(),r.p.set((m%3-1)*.26,(Math.floor(m/3)-1)*.26,0),r.k=.24*(1+Math.sin(x*3)*.04),r.h=1/.3,r.d=1/.16,r.g=1;return}let g=m-9,i=nt[g]*q,s=(nt[(g*7+3)%B]-.5)*3.2,e=(nt[(g*13+5)%B]+x*.2)%1,a=nt[(g*17+9)%B]<.15+_*1,c=e>.5;j.set(Math.cos(i)*2.7,s,Math.sin(i)*1.5);let l=c?G((e-.5)*2):1-G(e*2);r.p.copy(j).multiplyScalar(.12+l*.88),r.q.setFromAxisAngle(R.set(0,0,1),(nt[g]-.5)*.4);let u=c?a?I(l*6):0:I(l*6);r.k=.22*u+5e-4,r.h=.15/.3/.22,r.d=.06/.16/.22,r.g=c?1:0},(m,x,r)=>{r.q.identity(),r.g=0;let _=[-.55,0],g=[[2,1.15],[2,0],[2,-1.15]],i=(s,e,a,c,l,u)=>{let d=a-s,p=c-e,v=Math.hypot(d,p);r.p.set(s+d*l,e+p*l,-.02),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(p,d)),r.k=v/u*.6,r.h=.05/.3/r.k,r.d=.05/.16/r.k};if(m<27){let s=Math.floor(m/9),e=m%9,a=I(1-(x*.35+s/3)%1*5);r.p.set(g[s][0]+(e%3-1)*.24,g[s][1]+(Math.floor(e/3)-1)*.24,0),r.k=.22,r.h=1/.3,r.d=.16/.16/.22,r.g=.08+a*.8;return}if(m<31){r.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+x*.4);let s=m-27;r.p.set(_[0]+(s%2-.5)*.24,_[1]+(Math.floor(s/2)-.5)*.24,.02).sub(J.set(_[0],_[1],.02)).applyQuaternion(r.q).add(J),r.k=.22,r.h=1/.3,r.d=.2/.16/.22,r.g=1;return}if(m<41){i(-2.6,0,_[0]-.25,0,(m-31+.5)/10,10),r.g=.2;return}if(m<71){let s=m-41,e=Math.floor(s/10);i(_[0]+.25,0,g[e][0]-.38,g[e][1],(s%10+.5)/10,10),r.g=.2;return}if(m<101){let s=m-71,e=(x*.35+s/30)%1,a=s%3,c,l;if(e<.45){let u=e/.45;c=-2.6+(_[0]+2.6)*u,l=0}else{let u=(e-.45)/.55;c=_[0]+(g[a][0]-.38-_[0])*u,l=g[a][1]*u}r.p.set(c,l,.08),r.k=.12*I(e*15)*I((1-e)*15)+5e-4,r.h=.09/.3/.12,r.d=.05/.16/.12,r.g=.6;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=1+Math.floor(I(_*1.6)*5.99),i=x*.1,s=e=>{let a=e/6*q+i;return[Math.cos(a)*1.9,Math.sin(a)*1.9]};if(m===0){r.p.set(0,-.2,0),r.k=.8,r.h=.14/.3/.8,r.d=1.4/.16/.8,r.g=.1;return}if(m<7){r.p.set((m-1)%2?.12:-.12,-.11,.42-Math.floor((m-1)/2)*.32),r.k=.3,r.h=.04/.3/.3,r.d=.16/.16/.3,r.g=1;return}if(m<19){let e=Math.floor((m-7)/2),a=(m-7)%2,[c,l]=s(e),u=e<g;r.p.set(c,a?.32:-.08,l),r.k=u?a?.22:.32:.001,r.h=(a?.22:.5)/.3/Math.max(r.k,.01),r.d=(a?.22:.2)/.16/Math.max(r.k,.01),r.g=a?.5:0;return}if(m<67){let e=m-19,a=Math.floor(e/8),c=.22+(e%8+.5)/8*.62,[l,u]=s(a);r.p.set(l*c,-.12,u*c),r.q.setFromAxisAngle(J.set(0,1,0),-Math.atan2(u,l)),r.k=a<g?.12:.001,r.h=.035/.3/Math.max(r.k,.01),r.d=.035/.16/Math.max(r.k,.01),r.g=.5;return}if(m<79){let e=m-67,a=e%6,c=(x*.5+e/12)%1,[l,u]=s(a),p=.22+(e<6?c:1-c)*.62;r.p.set(l*p,-.06,u*p),r.k=a<g?.1:.001,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(m,x,r,_)=>{let g=Math.sin(x*.5)*.25;if(w.setFromEuler(ht.set(0,g,0)),r.g=0,m<24){let i=m/24*q;r.p.set(Math.cos(i)*1.62,Math.sin(i)*1.62,0).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),i+Math.PI/4)),r.k=.36,r.h=1/.3,r.d=.12/.16/.36,r.g=.9;return}if(m<144){let i=m-24,s=Math.sqrt((i+.5)/120)*1.42,e=i*2.39996;r.p.set(Math.cos(e)*s,Math.sin(e)*s,.02).applyQuaternion(w),r.q.copy(w),r.k=.21,r.h=1/.3,r.d=.1/.16/.21,r.g=i%3?.85:1;return}if(m<160){let i=m-144,s=i<6?[-.62,.02,-.15,-.46,i/5]:[-.15,-.46,.78,.56,(i-6)/9],e=s[0]+(s[2]-s[0])*s[4],a=s[1]+(s[3]-s[1])*s[4],c=i<_*1.8*16;r.p.set(e,a,.2).applyQuaternion(w),r.q.copy(w),r.k=c?.2:.001,r.h=1/.3,r.d=.2/.16/.2,r.g=0;return}if(m<208){let i=(m-160)/48*q;r.p.set(Math.cos(i)*1.92,Math.sin(i)*1.92,-.05).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),i+Math.PI/2)),r.k=q*1.92/48*.7,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=.2;return}r.k=.001},(m,x,r)=>{r.q.identity(),r.g=0;let _=x*.12%1,g=G(I(_/.25)),i=1-G(I((_-.9)/.1));if(m<48){let s=m%12,e=Math.floor(m/12),a=s>=7,c=(s-5.5)*.32,l=-.55+(e-1.5)*.32,u=I(g*13-s)*(a?1:i+(1-i)),d=c,p=l,v=0;if(a){let S=G(I((_-.42)/.38)),T=-1.12+(s-7-2)*.32,F=1+(e-1.5)*.32;d=c+(T-c)*S,p=l+(F-l)*S+Math.sin(S*Math.PI)*1,v=Math.sin(S*Math.PI)*.6,r.g=I((_-.3)/.1)*i,r.q.setFromAxisAngle(R.set(0,0,1),Math.sin(S*Math.PI)*.6)}else r.g=.03;r.p.set(d,p,v),r.k=.3*(a?u*i+5e-4:u+5e-4),r.h=1/.3,r.d=.3/.16/.3;return}if(m<72){let s=m-48,e=s/24*q+x*.3;r.p.set(Math.cos(e)*2.6,-.55+Math.sin(e)*.35,Math.sin(e)*1.2-.4),r.k=.07,r.h=1/.3,r.d=1/.16,r.g=.3;return}r.k=.001},(()=>{let m=[];for(let _=-1.45;_<=-.19;_+=.15)for(let g=-.9;g<=.91;g+=.15)for(let i=-.9;i<=.91;i+=.15)Math.hypot(g,i)<=.08+.85*(-.2-_)/1.25&&m.push([g,_,i]);let x=m.slice().sort((_,g)=>_[1]+.55*Math.hypot(_[0],_[2])-(g[1]+.55*Math.hypot(g[0],g[2]))).slice(0,70),r=m.slice().sort((_,g)=>g[1]-_[1]).slice(0,70).map(([_,g,i])=>[_,-g,i]);return(_,g,i)=>{let s=g*.07%1;w.setFromEuler(ht.set(0,g*.15,0)),i.q.copy(w),i.g=0;let e=(c,l,u)=>i.p.set(c,l,u).applyQuaternion(w),a=(c,l,u,d,p,v,S,T)=>{J.set(d-c,p-l,v-u);let F=J.length();e(c+(d-c)*S,l+(p-l)*S,u+(v-u)*S),i.q.setFromUnitVectors(j.set(1,0,0),J.normalize()).premultiply(w),i.k=F*.22,i.h=T/.3/i.k,i.d=T/.16/i.k};if(_<70){let[c,l,u]=r[_];e(c,l,u),i.k=_<(1-s)*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(_<140){let[c,l,u]=x[_-70];e(c,l,u),i.k=_-70<s*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=.85;return}if(_<150){let c=_-140,l=(c/10+g*1.2)%1;e(0,.15-l*1.4,0),i.k=s<.97?.07:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(_<174){let c=_-150,l=c%12/12*q,u=c<12?1.58:-1.58,d=Math.cos(l)*1.05,p=Math.sin(l)*1.05,v=l+q/12;a(d,u,p,Math.cos(v)*1.05,u,Math.sin(v)*1.05,.5,.12),i.k=i.k/.22*.9,i.h=.12/.3/i.k,i.d=.12/.16/i.k,i.g=.35;return}if(_<222){let c=_-174,l=c<24?1:-1,u=c%24,d=Math.floor(u/4)/6*q+q/12;a(0,l*.12,0,Math.cos(d)*1,l*1.55,Math.sin(d)*1,(u%4+.5)/4,.035),i.g=.12;return}i.k=.001}})(),(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,c,l)=>{r.p.set(i,s,e),r.k=a,r.h=c/.3/a,r.d=l/.16/a};if(m<24){g((m%6-2.5)*.36,-.82+Math.floor(m/6)*.36,-.5,.34,.34,.04),r.g=.04;return}if(m<42){let i=m-24;r.q.setFromAxisAngle(j.set(1,0,0),Math.PI/2),g((i%6-2.5)*.36,-1.02,-.36+Math.floor(i/6)*.36,.34,.34,.04),r.g=.02;return}if(m<54){let i=m-42;r.q.setFromAxisAngle(j.set(1,0,0),-.18),g((i%6-2.5)*.36,-.82+Math.floor(i/6)*.36,.48,.34,.34,.04),r.g=.06;return}if(m<56){g(-.72+(m-54)*.36,.62,-.5,.34,.2,.05),r.g=1;return}if(m<80){let i=m-56,s=Math.floor(i/3),e=i%3,a=G(I(1.5+_*1.7*7-s)),c=0,l=-.45+s%2*.06,u=-.36+s*.1,d=(nt[s+40]-.5)*4,p=2.6+nt[s+50],v=1.2,S=d+(c-d)*a,T=p+(l-p)*a,F=v+(u-v)*a;r.q.setFromAxisAngle(R.set(0,0,1),(1-a)*(nt[s+60]-.5)*2.4);let W=I(a*6);e===0?(g(S,T,F,1.7*W+5e-4,1.1,.02),r.g=.18):(j.set(-.2+(e===2?-.15:0),.3-(e-1)*.18,.02).applyQuaternion(r.q),g(S+j.x,T+j.y,F+j.z,(e===1?1:.7)*W+5e-4,.06,.02),r.g=s===Math.floor(1.5+_*1.7*7)-1?1:.5);return}r.k=.001},(m,x,r)=>{r.q.identity(),r.g=0;let _=x*.09%1,g=[-1.9,-.95],i=[1.4,-.55],s=(u,d,p)=>{r.p.set(u,d,p),r.k=.46,r.h=.09/.3/.46,r.d=.46/.16/.46},e=Math.floor(I(_/.4)*6),a=Math.floor(I((_-.65)/.3)*4.999),c=I((_-.96)/.04);if(m<10){s(g[0],g[1]+m*.11,0),m>=10-e&&c<.5&&(r.k=.001),r.g=.15;return}if(m<15){let u=m-10;s(g[0],g[1]+(10-e+u)*.11,0),r.k=u<a&&c<.5?.46:.001,r.g=1;return}if(m<42){let u=m-15,d=I(_/.4)*27;r.p.set(i[0]+(u%3-1)*.3,i[1]-.3+Math.floor(u/9)*.3,(Math.floor(u/3)%3-1)*.3),r.k=u<d&&c<.5?.28:.001,r.h=1/.3,r.d=1/.16,r.g=.12;return}if(m<62){let u=m-42,d=u/20*q,p=u<I((_-.4)/.25)*20&&c<.5;r.p.set(i[0]+Math.cos(d)*.95,i[1]+Math.sin(d)*.95,-.3),r.q.setFromAxisAngle(R.set(0,0,1),d+Math.PI/2),r.k=.22,r.h=.07/.3/.22,r.d=.07/.16/.22,r.g=p?1:.05;return}let l=(u,d)=>[g[0]+(i[0]-g[0])*u,g[1]+.6+(i[1]+.2-(g[1]+.6))*u+Math.sin(u*Math.PI)*(d?1.5:-.7),d?0:.5];if(m<70){let u=m-62,d=_/.4*1.4-u*.06,p=I(d),[v,S,T]=l(p,!0);s(v,S,T),r.q.setFromAxisAngle(j.set(1,0,0),1.2),r.k=d>0&&d<1&&_<.4?.36:.001,r.h=.08/.3/.36,r.d=.36/.16/.36,r.g=.1;return}if(m<75){let u=m-70,d=I((_-.65)/.3*4.999-u),[p,v,S]=l(1-d,!1);s(p,v,S),r.q.setFromAxisAngle(j.set(1,0,0),1.2),r.k=d>0&&d<1?.36:.001,r.h=.08/.3/.36,r.d=.36/.16/.36,r.g=1;return}if(m<99){let u=m-75,d=u<12,p=(u%12+.5)/12,[v,S,T]=l(p,d);r.p.set(v,S,T-.1),r.k=.09,r.h=1/.3,r.d=1/.16,r.g=d?.15:.45;return}r.k=.001},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=G(I(_*1.6)),i=(1-g)*.32*Math.cos(x*.9)+(1-g)*.08,s=[0,1.15],e=c=>[s[0]+c*1.55*Math.cos(i),s[1]+c*1.55*Math.sin(i)],a=(c,l,u,d,p,v)=>{r.p.set(c,l,u),r.k=d,r.h=p/.3/d,r.d=v/.16/d};if(m<6){a((m%3-1)*.34,-1.55+Math.floor(m/3)*.12,0,.32,.1,.6),r.g=.1;return}if(m<14){a(0,-1.32+(m-6)*.31,0,.12,.3,.12),r.g=.05;return}if(m<26){let c=m-14,l=(c-5.5)/6*1.55;r.q.setFromAxisAngle(R.set(0,0,1),i),a(s[0]+l*Math.cos(i),s[1]+l*Math.sin(i),0,.25,.08,.1),r.g=.15;return}if(m<28){a(0,s[1]+.1+(m-26)*.14,.02,.16,.16,.16),r.g=1;return}if(m<36){let c=m-28,l=c<4?-1:1,[u,d]=e(l);a(u,d-.14-c%4*.24,0,.03,.2,.03),r.g=.4;return}if(m<60){let c=m-36,l=c<12?-1:1,u=c%12/12*q,[d,p]=e(l);r.q.setFromAxisAngle(j.set(0,1,0),-u),a(d+Math.cos(u)*.5,p-1.08,Math.sin(u)*.5,.27,.06,.08),r.g=.3;return}if(m<72){let c=m-60,l=c<6?-1:1,u=c%6,[d,p]=e(l);a(d+(u%3-1)*.2,p-.98+Math.floor(u/3)*.2,0,.18,.18,.18),r.g=l>0?1:.05;return}r.k=.001},(m,x,r)=>{let _=Math.floor(m/20),g=m%20;if(_>6){r.k=.001;return}let i=(_-3)*.3+Math.sin(x*.2)*.08,s=Math.sin(i)*2.9,e=2.2-Math.cos(i)*2.9,a=Math.floor(x*.3)%7,c=x*.3%1,l=_===a?I(Math.sin(c*Math.PI)*2.5):0;w.setFromAxisAngle(j.set(0,1,0),-i);let u,d,p,v,S;if(g<12)u=(g%4-1.5)*.25,d=(Math.floor(g/4)-1)*.25,p=v=.23,S=.05;else{let T=g-12,F=Math.floor(T/2),W=T%2?1:-1;F<2?(u=W*.28,d=F?.43:-.43,p=.56,v=.05):(u=F===2?-.59:.59,d=W*.22,p=.05,v=.44),S=.09}r.p.set(u,d+.05*Math.sin(x*.6+_),0).applyQuaternion(w).add(J.set(s,-.1,e)),r.q.copy(w),r.k=p,r.h=v/.3/p,r.d=S/.16/p,r.g=g<12?.04+l*.96:.25+l*.5},(m,x,r,_)=>{r.q.identity(),r.g=0;let g=(l,u,d,p,v,S)=>{r.p.set(l,u,d),r.k=p,r.h=v/.3/p,r.d=S/.16/p},i=G(I(_*3.2))*(1-G(I((_-.42)*4))),s=I((_-.3)*10),e=.5,a=-.75,c=.12+(1-i)*1.9;if(m<35){g((m%5-2)*.37,(Math.floor(m/5)-3)*.37,-.05,.35,.35,.03),r.g=.1;return}if(m<41){let l=m-35;g(-.15-l%2*.12,1-l*.24,0,1.2-l%3*.2,.07,.03),r.g=.15;return}if(m<55){let l=m-41,u=l/14*q;r.q.setFromAxisAngle(R.set(0,0,1),u+Math.PI/2),g(e+Math.cos(u)*.4,a+Math.sin(u)*.4,.02,.18*s+5e-4,.07,.04),r.g=1;return}if(m<60){let l=m-55;g(e+(l===4?0:(l%2-.5)*.2),a+(l===4?0:(Math.floor(l/2)-.5)*.2),.03,(l===4?.16:.13)*s+5e-4,l===4?.16:.13,.04),r.g=1;return}if(m<72){let l=m-60,u=l/12*q;r.q.setFromAxisAngle(R.set(0,0,1),u+Math.PI/2),g(e+Math.cos(u)*.4,a+Math.sin(u)*.4,c+.06,.22,.12,.12),r.g=.2;return}if(m<76){g(e,a,c+.22+(m-72)*.2,.2,.2,.2),r.g=.06;return}if(m<80){let l=m-76;g(e+(l%2-.5)*.2,a+(Math.floor(l/2)-.5)*.2,c+1.08,.2,.2,.2),r.g=.5;return}r.k=.001},(m,x,r)=>{if(r.q.identity(),r.g=0,m<8){r.p.set((m%2-.5)*.24,(Math.floor(m/2)%2-.5)*.24,(Math.floor(m/4)-.5)*.24),r.k=.22*(1+Math.sin(x*2.4)*.06),r.h=1/.3,r.d=1/.16,r.g=1;return}if(m<104){let _=m-8,g=Math.floor(_/24),i=_%24/24*q,s=(x*.28+g/4)%1,e=.45+s*2.5;r.p.set(Math.cos(i)*e,Math.sin(i)*e*.55,Math.sin(i)*e*.35),r.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(Math.sin(i)*.55,Math.cos(i))+Math.PI/2);let a=Math.sin(s*Math.PI);r.k=(.22+s*.25)*a+5e-4,r.h=.06/.3/.3,r.d=.06/.16/.3,r.g=.15+(1-s)*.75;return}if(m<128){let _=m-104,g=_/24*q+x*.15,i=2+nt[_]*.9;r.p.set(Math.cos(g)*i,(nt[_+30]-.5)*1.6,Math.sin(g)*i*.5),r.k=.08,r.h=1/.3,r.d=1/.16,r.g=_%4===0?.8:.1;return}r.k=.001},(()=>{let m=[];for(let r=0;r<5;r++)for(let _=0;_<5-r;_++)m.push([-.6+r*.3,(_+.5)*.17]);let x=(r,_)=>_.set(2.1*Math.sin(r),.45*Math.sin(2*r),.9*Math.sin(2*r)*.8);return(r,_,g)=>{let i=_*.45;if(x(i,j),x(i+.01,J),J.sub(j).normalize(),w.setFromUnitVectors(R.set(1,0,0),J),r<35){let s,e,a,c=.16,l=0;if(r<30){let[u,d]=m[r%15],p=r<15?1:-1;s=u,a=d*p,e=d*.3}else s=-.5+(r-30)*.28,e=-.07,a=0,l=1;g.p.set(s,e,a).multiplyScalar(1.3).applyQuaternion(w).add(j),g.q.copy(w),g.k=c*1.3,g.h=.03/.3/g.k,g.d=.16*1.3/.16/g.k,g.g=l?1:.12;return}if(r<95){let s=r-35,e=i-.1-s*.05;x(e,g.p),g.q.identity();let a=1-s/60;g.k=.09*a+5e-4,g.h=1/.3,g.d=1/.16,g.g=a;return}g.k=.001}})(),(m,x,r,_)=>{r.q.identity(),r.g=0;let g=G(I(_*2.4)),i=Math.abs(Math.sin(I(_*2.4-1)*Math.PI*2))*.3*(1-I(_*2.4-1)),s=(1-g)*3.2+(g>=1?i:0),e=-1,a=_*2.4>=1;if(m<81){let c=(m%9-4)*.38,l=(Math.floor(m/9)-4)*.38,u=Math.hypot(c,l),d=x*.5%1;r.p.set(c,e+Math.sin(u*2-x)*.03,l),r.k=.35,r.h=.06/.3/.35,r.d=.35/.16/.35,r.g=a?Math.max(.03,.8*I(1-Math.abs(u-d*1.8)*3)*(1-d)):.03;return}if(w.setFromAxisAngle(j.set(0,1,0),Math.sin(x*.5)*.6),m<93){let c=m-81,l=c/10*q;c<10?(r.p.set(Math.cos(l)*.36,Math.sin(l)*.36,0),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),l+Math.PI/2)),r.k=.24,r.h=.14/.3/.24,r.d=.14/.16/.24):(r.p.set(0,0,(c-10.5)*.1),r.q.copy(w),r.k=.2,r.h=1/.3,r.d=.1/.16/.2),r.p.applyQuaternion(w).add(J.set(0,e+1.05+s,0)),r.g=1;return}if(m<97){let c=m-93,l=.2-c*.045;r.p.set(0,e+.62-c*.16+s,0),r.q.copy(w),r.k=l,r.h=.16/.3/l,r.d=l*.6/.16/l,r.g=1;return}r.k=.001},(m,x,r)=>{if(w.setFromEuler(ht.set(0,.5+Math.sin(x*.25)*.35,0)),r.g=0,m<120){let _=m%5,g=Math.floor(m/5)%12,i=Math.floor(m/60),s=1-.015*(.5+.5*Math.sin(x*.7+g*.4))*nt[m],e=nt[m+7]*q,a=Math.cos(e)*(3+nt[m+3]*2),c=(nt[m+11]-.5)*5,l=Math.sin(e)*3,u=(_-2)*.29,d=(g-5.5)*.29,p=(i-.5)*.29;r.p.set(a+(u-a)*s,c+(d-c)*s,l+(p-l)*s).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(1,1,0).normalize(),(1-s)*3)),r.k=.27,r.h=1/.3,r.d=1/.16;let v=x*3%18-3;r.g=_===2?.4+.6*I(1-Math.abs(g-v)/2.2):.02;return}if(m<144){let _=m-120,g=_/24*q;r.p.set(Math.cos(g)*1.25,-1.95,Math.sin(g)*1.25).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(0,1,0),-g+Math.PI/2)),r.k=.3,r.h=.05/.3/.3,r.d=.1/.16/.3,r.g=.35;return}r.k=.001},(()=>{let m=[];for(let x=0;x<70;x++){let r=1-(x+.5)/35,_=Math.sqrt(1-r*r),g=x*2.39996;m.push([Math.cos(g)*_,r,Math.sin(g)*_])}return(x,r,_,g)=>{w.setFromEuler(ht.set(0,r*.12,0)),_.g=0;let i=G(I(.15+g*1.6)),s=(e,a,c)=>_.p.set(e,a,c).applyQuaternion(w);if(x<70){let[e,a,c]=m[x];s(e*.95,.95+a*.8,c*.95),_.q.copy(w),_.k=.22,_.h=1/.3,_.d=1/.16,_.g=x%9===0?1:.06;return}if(x<76){s(0,-.2+(x-70)*.2,0),_.q.copy(w),_.k=.2,_.h=1/.3,_.d=1/.16,_.g=.1;return}if(x<100){let e=(x-76)/24*q;s(Math.cos(e)*1.5,-.32,Math.sin(e)*1.5),_.q.copy(w).multiply(qt.setFromAxisAngle(j.set(0,1,0),-e+Math.PI/2)),_.k=.36,_.h=.04/.3/.36,_.d=.08/.16/.36,_.g=.2;return}if(x<160){let e=x-100,a=Math.floor(e/10),c=e%10,l=a/6*q+.3,u=(c+.5)/10,d=u<i,p=u*1.7,v=Math.cos(l+u*.6)*p,S=Math.sin(l+u*.6)*p,T=-.38-Math.sqrt(u)*1.2;s(v,T,S),_.q.copy(w),_.k=d?.17*(1-u*.5):.001,_.h=1/.3,_.d=1/.16,_.g=d&&Math.abs(u-i)<.15?1:.35;return}_.k=.001}})(),(m,x,r)=>{w.setFromEuler(ht.set(0,x*.08,0)),r.q.copy(w),r.g=0;let _=(s,e,a)=>r.p.set(s,e,a).applyQuaternion(w),g=[.3,1.5,2.6,3.9,5.1].map((s,e)=>[Math.cos(s)*(1.7+e%2*.35),Math.sin(s)*(1.7+e%2*.35)]);if(m<80){let s=m<8?0:m<24?1:m<48?2:3,e=[0,8,24,48][s],a=[8,16,24,32][s],c=(m-e)/a*q+s*.2,l=.55+s*.55;_(Math.cos(c)*l,-.6,Math.sin(c)*l),r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(0,1,0),-c+Math.PI/2)),r.k=.3,r.h=.04/.3/.3,r.d=.24/.16/.3,r.g=.04;return}if(m<84){let s=m-80;_((s%2-.5)*.24,-.45,(Math.floor(s/2)-.5)*.24),r.k=.22,r.h=1/.3,r.d=1/.16,r.g=1;return}let i=(s,e)=>{let[a,c]=g[s];return[a*e,-.45+Math.sin(e*Math.PI)*(1+s%3*.25)+e*-.1,c*e]};if(m<144){let s=m-84,e=Math.floor(s/12),a=(s%12+.5)/12,[c,l,u]=i(e,a);_(c,l,u),r.k=.1,r.h=1/.3,r.d=1/.16,r.g=.55;return}if(m<159){let s=m-144,e=s%5,a=(x*.35+e*.2+Math.floor(s/5)*.06)%1,[c,l,u]=i(e,a);_(c,l,u),r.k=.13*Math.sin(a*Math.PI)+5e-4,r.h=1/.3,r.d=1/.16,r.g=1;return}if(m<169){let s=m-159,e=s%5,[a,c]=g[e];_(a,-.5+Math.floor(s/5)*.2,c),r.k=.18,r.h=1/.3,r.d=1/.16,r.g=.6;return}r.k=.001},(()=>{let m=[];for(let r=0;r<18;r++){let _=r*2.39996,g=.6+1.6*Math.sqrt((r+.5)/18);m.push([Math.cos(_)*g,Math.sin(r*1.7)*.9,Math.sin(_)*g*.6])}let x=[];for(let r=0;r<18;r++){let _=m.map((g,i)=>[i,Math.hypot(g[0]-m[r][0],g[1]-m[r][1],g[2]-m[r][2])]).filter(([g])=>g>r).sort((g,i)=>g[1]-i[1]).slice(0,2);for(let[g]of _)x.push([r,g])}return(r,_,g)=>{w.setFromEuler(ht.set(.15,_*.1,0)),g.q.copy(w),g.g=0;let i=Math.floor(_*.8)%18,s=_*.8%1;if(r<18){g.p.set(...m[r]).applyQuaternion(w);let l=r===i?Math.sin(s*Math.PI):0;g.k=.27+l*.1,g.h=1/.3,g.d=1/.16,g.g=(r%4===0?.7:.12)+l*.6;return}let e=r-18,a=x.length;if(e<a*5){let[l,u]=x[Math.floor(e/5)],d=(e%5+.5)/5,p=m[l],v=m[u];J.set(v[0]-p[0],v[1]-p[1],v[2]-p[2]);let S=J.length();g.p.set(p[0]+J.x*d,p[1]+J.y*d,p[2]+J.z*d).applyQuaternion(w),g.q.setFromUnitVectors(j.set(1,0,0),J.normalize()).premultiply(w),g.k=S/5*.6,g.h=.05/.3/g.k,g.d=.05/.16/g.k,g.g=.45;return}let c=e-a*5;if(c<a){let[l,u]=x[c],d=(_*.4+c*.37)%1,p=m[l],v=m[u];g.p.set(p[0]+(v[0]-p[0])*d,p[1]+(v[1]-p[1])*d,p[2]+(v[2]-p[2])*d).applyQuaternion(w),g.k=.12*Math.sin(d*Math.PI)+5e-4,g.h=1/.3,g.d=1/.16,g.g=1;return}g.k=.001}})(),(m,x,r)=>{w.setFromEuler(ht.set(0,.55+Math.sin(x*.2)*.3,0)),r.q.copy(w),r.g=0;let _=(g,i,s,e,a,c)=>{r.p.set(g,i,s).applyQuaternion(w),r.k=e,r.h=a/.3/e,r.d=c/.16/e};if(m<64){let g=Math.floor(m/16),i=m%16,s=i%4,e=Math.floor(i/4),a=(g-1.5)*.85,c=s/4*q+Math.PI/4,l=(x*1.6-g*1.2)%6;_(a+Math.cos(c)*.09,-.95+e*.48+.22,Math.sin(c)*.09,.16,.46,.16),r.g=.04+.9*I(1-Math.abs(e-l)/1.2);return}if(m<68){_((m-64-1.5)*.85,1.05,0,.36,.12,.36),r.g=1;return}if(m<86){let g=m-68;_((g%6-2.5)*.62,1.22,(Math.floor(g/6)-1)*.36,.6,.12,.34),r.g=.08;return}if(m<92){let g=m-86,i=g%3,s=Math.floor(g/3);_((i-1)*1.05,1.36+s*.1,0,1-s*.3,.09,.9-s*.4),r.g=s?.6:.15;return}if(m<110){let g=m-92,i=Math.floor(g/6),s=g%6;_((s-2.5)*(.62+i*.06),-1.08-i*.12,0,.6+i*.06,.11,.9+i*.25),r.g=.05;return}r.k=.001},(()=>{let m=(r,_)=>Math.hypot(r,_-.55)<.62||_>-1.25&&_<.45&&Math.abs(r)<.2+(.45-_)*.13,x=[];for(let r=0;r<12;r++)for(let _=0;_<9;_++){let g=(_-4)*.34,i=(r-5.5)*.34;m(g,i)||x.push([g,i])}return(r,_,g)=>{w.setFromEuler(ht.set(0,Math.sin(_*.3)*.45,0)),g.q.copy(w),g.g=0;let i=(e,a,c)=>g.p.set(e,a,c).applyQuaternion(w);if(r<x.length){let[e,a]=x[r];i(e,a,0),g.k=.32,g.h=1/.3,g.d=.16/.16/.32,g.g=.03;return}let s=r-x.length;if(s<22){let e=s/22*q;if(Math.sin(e)<-.32&&Math.abs(Math.cos(e))<.4){g.k=.001;return}i(Math.cos(e)*.58,.55+Math.sin(e)*.58,.06),g.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),e+Math.PI/2)),g.k=.18,g.h=.07/.3/.18,g.d=.2/.16/.18,g.g=1;return}if(s<32){let e=s-22,a=e<5?-1:1,c=e%5/4,l=-1.2+c*1.5,u=a*(.22+(.45-l)*.13);i(u,l,.06),g.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),Math.PI/2-a*.13)),g.k=.34,g.h=.07/.3/.34,g.d=.2/.16/.34,g.g=1;return}if(s<47){let e=s-32,a=(e%3-1)*.3,c=.9-Math.floor(e/3)*.45,l=.5+.5*Math.sin(_*1.8-Math.floor(e/3)*.6);i(a,c,-.55),g.k=.26,g.h=1/.3,g.d=.1/.16/.26,g.g=.35+l*.65;return}g.k=.001}})(),(m,x,r)=>{w.setFromEuler(ht.set(0,-.45+Math.sin(x*.2)*.2,0)),r.q.copy(w),r.g=0;let _=(i,s,e)=>r.p.set(i,s,e).applyQuaternion(w),g=(i,s,e)=>{r.k=i,r.h=s/.3/i,r.d=e/.16/i};if(m<14){let i=m<7?-1:1;_(i*.72,-1.05+m%7*.36,0),g(.18,.34,.24),r.g=.2;return}if(m<19){_((m-16)*.36,1.5,0),g(.34,.18,.24),r.g=.2;return}if(m<37){let i=m-19,s=i%3,e=Math.floor(i/3),a=1.15+Math.sin(x*.6)*.12;qt.setFromAxisAngle(j.set(0,1,0),a),J.set(.21+s*.42,-1+e*.42,0).applyQuaternion(qt).add(j.set(-.62,0,0)),_(J.x,J.y,J.z),r.q.copy(w).multiply(qt),g(.4,.4,.06),r.g=s===2&&e===3?1:.05;return}if(m<46){let i=m-37;_((i%3-1)*.42,-.4+Math.floor(i/3)*.6,-.4),g(.4,.56,.05),r.g=.75+.25*Math.sin(x*1.5+i);return}if(m<86){let i=m-46,s=Math.floor(i/8),e=i%8,a=.45+s*.22,c=(e-3.5)/3.5*a,l=.35+s*.42;_(c,-1.3,l),g(.36*(.6+a*.25),.04,.36),r.g=I(1-s/5)*(.6+.4*Math.sin(x*1.2-s))*I(1.3-Math.abs(c)/a);return}r.k=.001},(m,x,r)=>{if(w.setFromEuler(ht.set(.35+Math.sin(x*.3)*.1,Math.sin(x*.25)*.3,x*.15)),r.g=0,m<160){let _=m%32/32*q,g=Math.floor(m/32)/5*q,i=1.25,s=.38;J.set(Math.cos(_),Math.sin(_),0),r.p.copy(J).multiplyScalar(i+Math.cos(g)*s).add(j.set(0,0,Math.sin(g)*s)).applyQuaternion(w),qt.setFromAxisAngle(R.set(0,0,1),_),r.q.copy(w).multiply(qt).multiply(jt.setFromAxisAngle(j.set(0,1,0),-g)),r.k=.27,r.h=.26/.3/.27,r.d=.08/.16/.27,r.g=Math.floor(m%32/4)%2===0&&m%32%8<3?1:.06;return}if(m<208){let _=m-160,g=_/48*q,i=1.82+Math.sin(g*4+x)*.04;r.p.set(Math.cos(g)*i,Math.sin(g)*i,Math.sin(g*4)*.08).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),g+Math.PI/2)),r.k=q*1.82/48*.75,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=.35;return}r.k=.001},(m,x,r)=>{let _=Math.sin(x*.7)*.12;w.setFromEuler(ht.set(0,Math.sin(x*.25)*.5,_)),r.g=0;let g=(s,e,a)=>r.p.set(s,e+.2,a).applyQuaternion(w),i=(s,e,a,c,l)=>{g((s+a)/2,(e+c)/2,0),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s))),r.k=Math.hypot(a-s,c-e)*1.08,r.h=l/.3/r.k,r.d=l/.16/r.k};if(m<14){let s=2.2-m*.14;i(0,s,0,s-.12,.03),r.g=.25;return}if(m<16){let s=(m-14)*Math.PI,e=.12;i(Math.cos(s)*e,.32+Math.sin(s)*e,Math.cos(s+Math.PI)*e,.32+Math.sin(s+Math.PI)*e,.09),r.g=.85;return}if(m<26){let s=m-16,e=.2-s*.13;i(0,e,0,e-.13,.15),r.g=.85;return}if(m<44){let s=m-26,e=Math.PI+s/18*Math.PI*1.15,a=Math.PI+(s+1)/18*Math.PI*1.15,c=.62,l=.62,u=-1.1;i(l+Math.cos(e)*c,u+Math.sin(e)*c,l+Math.cos(a)*c,u+Math.sin(a)*c,.15-s*.004),r.g=.85;return}if(m<47){let s=m-44,e=1.24+Math.cos(.15*Math.PI)*0,a=[1.3,-.62];i(a[0]-.05*s,a[1]-.06-s*.06,a[0]-.13-.05*s,a[1]-.2-s*.06,.08),r.g=.85;return}if(m<62){let s=m-47,e=s%5,a=Math.floor(s/5),c=Math.sin(x*.9)*.04;qt.setFromAxisAngle(R.set(0,0,1),.3),J.set((e-2)*.27,(a-1)*.27+c,0).applyQuaternion(qt).add(j.set(1.05,-.4,.1)),r.p.copy(J).applyQuaternion(w),r.q.copy(w).multiply(qt),r.k=.26,r.h=1/.3,r.d=.16/.16/.26,r.g=.03;return}if(m<68){let s=m-62,e=s<3?-1:1,a=(s%3+.5)/3,c=Math.sin(x*.9)*.04;qt.setFromAxisAngle(R.set(0,0,1),.3),J.set(e*.68*(1-a),.38-a*.42+c,.1).applyQuaternion(qt).add(j.set(1.05,-.4,.1)),r.p.copy(J).applyQuaternion(w),r.q.copy(w).multiply(qt).multiply(jt.setFromAxisAngle(R.set(0,0,1),e*.55)),r.k=.27,r.h=.06/.3/.27,r.d=.08/.16/.27,r.g=1;return}r.k=.001},(()=>{let m=[[-.3,1.75],[.12,1.05],[-.22,.4],[.26,-.25],[-.06,-.9],[.3,-1.75]],x=r=>{for(let _=0;_<m.length-1;_++){let[g,i]=m[_],[s,e]=m[_+1];if(r<=i&&r>=e)return g+(s-g)*(i-r)/(i-e)}return r>0?m[0][0]:m[m.length-1][0]};return(r,_,g)=>{w.setFromEuler(ht.set(0,Math.sin(_*.3)*.4,0)),g.q.copy(w),g.g=0;let i=(e,a,c)=>g.p.set(e,a,c).applyQuaternion(w),s=.07+.04*Math.sin(_*.8);if(r<120){let e=r%10,a=Math.floor(r/10),c=(e-4.5)*.3,l=(a-5.5)*.28,u=x(l);if(Math.abs(c-u)<.1){g.k=.001;return}i(c+(c<u?-s:s),l,0),g.k=.28,g.h=.26/.3/.28,g.d=.16/.16/.28,g.g=.03;return}if(r<150){let e=r-120,a=1.6-e/30*3.2,c=a-3.2/30,l=x(a),u=x(c);i((l+u)/2,(a+c)/2,.02),g.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-a,u-l))),g.k=Math.hypot(u-l,c-a)*1.05,g.h=.07/.3/g.k,g.d=.18/.16/g.k,g.g=.6+.4*Math.sin(_*2-e*.3);return}g.k=.001}})(),(m,x,r)=>{w.setFromEuler(ht.set(.05,-.35+Math.sin(x*.25)*.3,0)),r.q.copy(w),r.g=0;let _=(g,i,s)=>r.p.set(g,i,s).applyQuaternion(w);if(m<36){let g=m%6,i=Math.floor(m/6),s=(g-2.5)*.48,e=(i-2.5)*.48;if(Math.hypot(s,e)<.62){r.k=.001;return}_(s,e,0),r.k=.46,r.h=1/.3,r.d=.3/.16/.46,r.g=.03;return}if(m<60){let g=m-36,i=g/24*q+x*.5;_(Math.cos(i)*.5,Math.sin(i)*.5,.12),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),i+Math.PI/2)),r.k=.14,r.h=.1/.3/.14,r.d=.14/.16/.14,r.g=g%6===0?.35:1;return}if(m<64){let g=(m-60)/4*q+x*.5;_(Math.cos(g)*.2,Math.sin(g)*.2,.16),r.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),g)),r.k=.36,r.h=.06/.3/.36,r.d=.08/.16/.36,r.g=1;return}if(m<76){let g=m-64,i=g<6?-1:1,s=.5+.5*Math.sin(x*.8);_(i*(1.45+s*.35),(g%6-2.5)*.4,-.02),r.k=.5,r.h=.12/.3/.5,r.d=.12/.16/.5,r.g=.85;return}if(m<104){let g=m-76,i=Math.floor(g/7),s=g%7/6,e=1.44,a,c,l,u;i<2?(a=(s-.5)*2*e,c=(i?1:-1)*1.56,l=.48,u=.18):(a=(i===2?-1:1)*1.56,c=(s-.5)*2*e,l=.18,u=.48),_(a,c,-.05),r.k=l,r.h=u/.3/l,r.d=.42/.16/l,r.g=.12;return}r.k=.001},(m,x,r)=>{w.setFromEuler(ht.set(.32,x*.2,0)),r.g=0;let _=.95,g=30;if(m<180){let s=m%g,e=Math.floor(m/g),a=s/g*q,c=-1.15+e*.38,l=e===5?_*.82:_;r.p.set(Math.cos(a)*l,c,Math.sin(a)*l).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(0,1,0),-a+Math.PI/2)),r.k=q*l/g*.34,r.h=.37/.3/r.k,r.d=.05/.16/r.k,r.g=e===0||e===5?.3:.06;return}let i=.12+.18*(.5+.5*Math.sin(x*.9));if(m<204){let s=(m-180)/24*q;r.p.set(Math.cos(s)*_*.9,1+i,Math.sin(s)*_*.9).applyQuaternion(w),r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(0,1,0),-s+Math.PI/2)),r.k=q*_*.9/24*1.02,r.h=.16/.3/r.k,r.d=.14/.16/r.k,r.g=1;return}if(m<213){let s=m-204,e=s%3,a=Math.floor(s/3);r.p.set((e-1)*.5,1.1+i,(a-1)*.5).applyQuaternion(w),r.q.copy(w),r.k=.5,r.h=.05/.3/.5,r.d=.5/.16/.5,r.g=.9;return}if(m<217){let s=(m-213)/4*q;r.p.set(Math.cos(s)*.08,1.24+i,Math.sin(s)*.08).applyQuaternion(w),r.q.copy(w),r.k=.16,r.h=.16/.3/.16,r.d=.16/.16/.16,r.g=1;return}r.k=.001},(m,x,r)=>{w.setFromEuler(ht.set(.12,-.3+Math.sin(x*.25)*.3,.04)),r.g=0;let _=1.35*(.78+.22*Math.sin(x*.6)),g=(i,s,e)=>r.p.set(i,s,e).applyQuaternion(w);if(m<64){let i=m<32?1:-1,s=m%32,e=s%4,a=Math.floor(s/4)/8*q+i*x*.6;g((e-1.5)*.56,i*(_+.16)+Math.cos(a)*.18,Math.sin(a)*.18),r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(1,0,0),a)),r.k=.55,r.h=.06/.3/.55,r.d=.16/.16/.55,r.g=.1;return}if(m<68){let i=m-64,s=i<2?1:-1,e=i%2?1:-1;g(e*1.18,s*(_+.16),0),r.q.copy(w),r.k=.1,r.h=.46/.3/.1,r.d=.46/.16/.1,r.g=1;return}if(m<116){let i=m-68,s=i%6,e=Math.floor(i/6),a=2*_/8;g((s-2.5)*.37,(e-3.5)*a,0),r.q.copy(w),r.k=.36,r.h=a*.96/.3/.36,r.d=.03/.16/.36,r.g=.03;return}if(m<123){let i=m-116,s=[1.7,1.5,1.8,1.3,1.6,1.1,.6],e=s[i],a=2*_/8;g(-1+e/2,(3-i)*a,.04),r.q.copy(w),r.k=e,r.h=.05/.3/e,r.d=.03/.16/e,r.g=i===6?1:.75;return}r.k=.001},(()=>{let m=[[0,1.35,0]],x=[];for(let r=0;r<4;r++)m.push([(r-1.5)*1.05,.25,0]),x.push([0,1+r]);for(let r=0;r<4;r++)for(let _=0;_<3;_++)m.push([(r-1.5)*1.05+(_-1)*.34,-.95,(_-1)*.12]),x.push([1+r,5+r*3+_]);return(r,_,g)=>{if(w.setFromEuler(ht.set(.08,Math.sin(_*.25)*.5,0)),g.q.copy(w),g.g=0,r<m.length){let[s,e,a]=m[r],c=r===0?0:r<5?1:2,l=[.42,.3,.2][c];g.p.set(s,e,a).applyQuaternion(w),g.k=l,g.h=1/.3,g.d=1/.16,g.g=c===0?1:c===1?.12:.2+.6*Math.max(0,Math.sin(_*1.4-2.2-r%3*.3));return}let i=r-m.length;if(i<x.length*2){let[s,e]=x[i%x.length],a=m[s],c=m[e],l=c[0]-a[0],u=c[1]-a[1],d=Math.hypot(l,u);if(i<x.length)g.p.set((a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2).applyQuaternion(w),g.q.copy(w).multiply(qt.setFromAxisAngle(R.set(0,0,1),Math.atan2(u,l))),g.k=d,g.h=.035/.3/d,g.d=.035/.16/d,g.g=.3;else{let p=(_*.45+(e<5?0:.5))%1;g.p.set(a[0]+l*p,a[1]+u*p,a[2]+(c[2]-a[2])*p).applyQuaternion(w),g.k=.09,g.h=1/.3,g.d=1/.16,g.g=1}return}g.k=.001}})(),(m,x,r,_)=>{let g=Math.floor(m/60),i=m%60,s=i%10,e=Math.floor(i/10),a=.55+.3*G(I(_*1.8+.1));qt.setFromAxisAngle(J.set(0,1,0),x*.12*(g%2?-1:1)+g*.5),w.setFromAxisAngle(O.set(1,0,0),.5),r.p.set((s-4.5)*.33,0,(e-2.5)*.33).applyQuaternion(qt),r.p.y+=(1.5-g)*a+Math.sin(x*.8+nt[m]*6)*.02,r.p.applyQuaternion(w),r.q.copy(w).multiply(qt),r.k=.29,r.h=.045/.3/.29,r.d=.29/.16/.29;let c=Math.max(0,Math.sin(x*.9+g*1.3-nt[m]*.6));r.g=(s===0||s===9||e===0||e===5?.25:0)+c*c*c*.85},(()=>{let _=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},g=(a,c,l,u,d,p,v)=>{a.p.set((c+u)/2,(l+d)/2,v),a.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(d-l,u-c)),_(a,Math.hypot(u-c,d-l)+p,p,p)},i=[[[0,1.33,2.4,.24,.05],[-.95,1.33,.32,.1,1]],[[0,.62,2.4,.95,.3],[-.4,.75,1.2,.1,.95]],[[-.1,0,2.2,.06,.12],[-.2,-.12,2,.06,.12],[-.5,-.24,1.4,.06,.12]],[[-.85,-.47,.7,.2,.6]],[[-.82,-.95,.72,.6,.15],[0,-.95,.72,.6,.15],[.82,-.95,.72,.6,.15]],[[0,-1.47,2.4,.16,.05]]],s=[];i.forEach((a,c)=>a.forEach(l=>s.push([c,...l])));let e=i.map(a=>[a.reduce((c,l)=>c+l[0],0)/a.length,a.reduce((c,l)=>c+l[1],0)/a.length]);return(a,c,l)=>{let u=c/10%1;w.setFromEuler(ht.set(.06,-.25+Math.sin(c*.2)*.12,0)),l.q.identity(),l.g=0;let d=s.length;if(a<2*d){let[p,v,S,T,F,W]=s[a%d],[Q,st]=e[p],rt=a>=d,lt=-1.75+(v-Q)*.28,dt=1.15-p*.47+(S-st)*.28;if(rt)l.p.set(lt,dt,.02),_(l,T*.28,F*.28,.03),l.g=.04;else{let St=G(I((u-.08-p*.1)/.09))*(1-G(I((u-.9)/.07)));if(St<.005){l.k=.001;return}let Ct=.28+.72*St;l.p.set(lt+(.6+v-lt)*St,dt+(S-dt)*St,.06+Math.sin(St*Math.PI)*.7),_(l,T*Ct,F*Ct,.05),l.g=St<.98?Math.max(W,.6):W}}else if(a===2*d)l.p.set(.6,0,-.03),_(l,2.65,3.3,.06);else if(a===2*d+1)l.p.set(-1.75,-.02,-.03),_(l,.95,3.1,.06);else if(a===2*d+2){let p=u>.7&&u<.9?.5+.5*Math.sin((u-.7)*40):0;l.p.set(.6+.95,1.85,.03),_(l,.6,.2,.06),l.g=.25+p*.75}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let x=[{x:-2.05,y:-1.35,w:1.25,h:.74,mx:-.2,my:0,ms:.3,lines:[[.25,.1,.45],[.25,-.08,.35]]},{x:2.1,y:-.25,w:1.05,h:1.45,mx:0,my:.3,ms:.36,lines:[[0,-.28,.6],[0,-.45,.45]]},{x:-1.85,y:1.45,w:1.55,h:.88,mx:-.24,my:.02,ms:.32,lines:[[.3,.12,.55],[.3,-.06,.45]]}],r=(_,g,i,s,e)=>{if(_<g){let u=_/g*q;return e.set(Math.cos(u)*s,Math.sin(u)*s,0),u+Math.PI/2}let a=_-g,c=a<i?-1:1,l=(a%i+.5)/i;return e.set(c*.42*s*(1-l),s*(-.28+.62*l),0),Math.atan2(.62,-c*.42)};return(_,g,i)=>{let s=g/8.5%1,e=Math.sin(g*.25)*.18;w.setFromEuler(ht.set(.05,e,0));let a=G(I((s-.9)/.08)),c=(u,d,p)=>{i.k=u,i.h=d/.3/u,i.d=p/.16/u};i.g=0;let l=0;if(_<28){l=r(_,20,4,.78,O),O.y+=.1,O.z=.35;let u=G(I(s/.22-nt[_]*.35))*(1-a);J.set((nt[_]-.5)*7,(nt[(_+7)%B]-.5)*5,-2-nt[(_+3)%B]*2),i.p.copy(J).lerp(O,u),c(_<20?.27:.25,.13,.1),i.g=1}else if(_<82){let u=_-28,d=x[Math.floor(u/18)],p=u%18,v=G(I((s-.22)/.12))*(1-a);if(v<.01){i.k=.001;return}if(p===0)i.p.set(d.x,d.y,-.25),c(d.w*v,d.h*v,.06);else if(p<3){let[S,T,F]=d.lines[p-1];i.p.set(d.x+S*d.w,d.y+T*d.h-(d.h>1,0),-.19),c(F*d.w*v,.06,.05),i.g=.15}else{let S=p-3;l=r(S,11,2,d.ms,O),O.x+=d.x+d.mx*d.w,O.y+=d.y+d.my*d.h,O.z=-.17;let T=S<11?Math.round(S*20/11):20+(S-11)*2;r(T,20,4,.78,J),J.y+=.1,J.z=.35;let F=G(I((s-.36)/.2-nt[_]*.2));if(F<.01){i.k=.001;return}i.p.copy(J).lerp(O,F),i.p.z+=Math.sin(F*Math.PI)*.6;let W=S<11?q*d.ms/11*.9:d.ms*.36;c((S<11?.27:.25)+(W-(S<11?.27:.25))*F,.13-.055*F,.07),i.g=1}}else{i.k=.001;return}i.p.applyQuaternion(w),i.q.setFromAxisAngle(R.set(0,0,1),l).premultiply(w)}})(),(()=>{let _=[[.45,0],[1.1,.35],[1.75,0],[1.1,-.4]],g=-.95,i=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a,c,l,u,d,p)=>{e.p.set((a+l)/2,(c+u)/2,p),e.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(u-c,l-a)),i(e,Math.hypot(l-a,u-c)+d,d,d)};return(e,a,c)=>{let l=a/9.5%1,u=G(I((l-.42)/.06))*(1-G(I((l-.92)/.06)));if(c.q.identity(),c.g=0,e<10)if(e===0)c.p.set(-1.25,.05,0),i(c,1.35,1.8,.06);else if(e===1)c.p.set(-1.25,.05+.72,.04),i(c,1.35,.16,.08),c.g=.85;else if(e<7){let d=[.9,.7,.95,.6,.8][e-2];c.p.set(-1.25-.5+d/2,.05+.42-(e-2)*.17,.04),i(c,d,.05,.05),c.g=.08}else if(e===7)c.p.set(-1.25+.2,.05-.6,.04),i(c,.7,.09,.06),c.g=.15+u*.85;else{let d=G(I((l-.46)/.05))*(1-G(I((l-.92)/.06)));if(d<.01){c.k=.001;return}e===8?s(c,-1.25-.45,.05-.6,-1.25-.33,.05-.72,.05*d,.08):s(c,-1.25-.33,.05-.72,-1.25-.1,.05-.42,.05*d,.08),c.g=1}else if(e<50){let d=e-10,p=Math.floor(d/10),v=d%10,[S,T]=_[p];O.set(S,g+v*.085,T),J.set(-1.25+(nt[e]-.5)*.5,.05+(nt[(e+5)%B]-.5)*.6,.05);let F=G(I((l-.12-(p*10+9-v)*.006)/.14)),W=p===0?G(I((l-.56-v*.012)/.16)):0,Q=G(I((l-.9-nt[e]*.04)/.06)),st=F*(1-W),rt=st;Q>0&&(st=(p===0?0:1)*(1-Q),rt=st),c.p.copy(O).lerp(J,st),c.p.y+=Math.sin(st*Math.PI)*.9;let lt=1-G(I((rt-.85)/.15))*.999;c.q.setFromAxisAngle(J.set(0,1,0),nt[e]*.6),i(c,.46*lt+.001,.07,.46),c.g=1}else{c.k=.001;return}}})(),(()=>{let m=[[-2.3,1.15],[-2.3,0],[-2.3,-1.15]],x=1.6,r=-.15,_=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},g=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),_(i,Math.hypot(a-s,c-e)+l,l,l)};return(i,s,e)=>{if(w.setFromEuler(ht.set(.08,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<15){let a=Math.floor(i/5),c=i%5,[l,u]=m[a],d=Math.sin(s*.8+a*2)*.05;e.p.set(l,u+d,0),a<2?c===0?(_(e,1,.63,.04),e.g=a?.3:.08):c===1?(e.p.y+=.18,e.p.z+=.03,_(e,1,.1,.04),e.g=.02):c===2?(e.p.x-=.27,e.p.z+=.03,_(e,.17,.13,.04),e.g=1):c===3?(e.p.y-=.17,e.p.z+=.03,_(e,.6,.05,.03),e.g=.5):a===1?(e.p.x+=.33,e.p.y-=.17,e.p.z+=.03,_(e,.16,.1,.03),e.g=1):e.k=.001:c===0?_(e,.48,.9,.05):c===1?(e.p.z+=.03,_(e,.4,.74,.03),e.g=.25+.15*Math.sin(s*2)):c===2?(e.p.z+=.06,_(e,.2,.2,.03),e.g=1):e.k=.001}else if(i<75){let a=i-15,c=Math.floor(a/20),l=a%20,[u,d]=m[c],p=(s*.3+l/20+c*.17)%1,v=u+.6,S=x-.75;e.p.set(v+(S-v)*p,d+(r-d)*G(p),.05+Math.sin(p*Math.PI)*.3),_(e,.1,.1,.1),e.g=.95,e.k*=.2+.8*Math.sin(p*Math.PI)}else if(i<85){let a=i-75,c=.65+.2*Math.sin(s*1.8);a===0?(e.p.set(x,r-.78,0),_(e,1.75,.1,.5)):a===1?(e.p.set(x,r-.66,0),_(e,1.55,.1,.45)):a<6?(e.p.set(x-.6+(a-2)*.4,r-.1,0),_(e,.15,1,.15),e.g=c):a===6?(e.p.set(x,r+.46,0),_(e,1.7,.12,.45)):a===7?(g(e,x-.85,r+.55,x,r+.95,.09,0),e.g=1):a===8?(g(e,x,r+.95,x+.85,r+.55,.09,0),e.g=1):(e.p.set(x,r+.68,.1),_(e,.18,.12,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let m=[[-2.35,1.3],[2.35,1.3],[-2.35,-1.3],[2.35,-1.3]],x=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g},r=(_,g,i,s,e,a,c)=>{_.p.set((g+s)/2,(i+e)/2,c),_.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(e-i,s-g)),x(_,Math.hypot(s-g,e-i)+a,a,a)};return(_,g,i)=>{if(w.setFromEuler(ht.set(.1,Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,_<6)_===0?(i.p.set(0,0,0),x(i,1.7,1.2,.06)):_===1?(i.p.set(0,.48,.04),x(i,1.7,.14,.06),i.g=.9):_===2?(i.p.set(-.38,.02,.05),x(i,.75,.6,.05),i.g=.3):(i.p.set(.42,.18-(_-3)*.17,.05),x(i,.6-(_-3)*.1,.06,.05),i.g=.12);else if(_<26){let s=_-6,e=Math.floor(s/5),a=s%5,[c,l]=m[e],u=Math.sin(g*.8+e*1.7)*.05;i.p.set(c,l+u,0),e===0?a===0?(x(i,.95,.6,.04),i.g=.15):a===1?(i.p.x-=.25,i.p.z+=.03,x(i,.16,.12,.04),i.g=1):a===2?(i.p.y-=.16,i.p.z+=.03,x(i,.6,.05,.03),i.g=.5):i.k=.001:e===1?a===0?(x(i,.9,.6,.05),i.g=.1):a<4?(i.p.x+=(a-2)*.22,i.p.z+=.04,x(i,.1,.1,.05),i.g=a-1===Math.floor(g*2.5)%3?1:.4):r(i,c-.25,l+u-.3,c-.38,l+u-.48,.09,0):e===2?a===0?(x(i,.9,.58,.05),i.g=.1):a<3?(r(i,c+(a===1?-1:1)*.42,l+u+.25,c,l+u-.02,.06,.04),i.g=.9):i.k=.001:a===0?(i.p.x-=.12,x(i,.65,.45,.35),i.g=.12):a===1?(i.p.x+=.37,i.p.y-=.06,x(i,.3,.33,.33),i.g=.5):a<4?(i.p.x+=a===2?-.28:.35,i.p.y-=.28,i.p.z+=.18,x(i,.16,.16,.06),i.g=.9):i.k=.001}else if(_<98){let s=_-26,e=Math.floor(s/18),a=s%18,[c,l]=m[e],u=Math.sign(c)*.85,d=Math.sign(l)*.35,p=c-Math.sign(c)*.55,v=l-Math.sign(l)*.1;if(a<10){let S=(a+.5)/10;i.p.set(u+(p-u)*S,d+(v-d)*S,0),x(i,.07,.03,.03),i.g=.15}else{let S=a<14?1:-1,T=(g*.35+a%4/4+e*.13)%1,F=S>0?T:1-T;i.p.set(u+(p-u)*F,d+(v-d)*F,.04),x(i,.11,.11,.11),i.g=1,i.k*=.3+.7*Math.sin(T*Math.PI)}}else{i.k=.001;return}i.p.applyQuaternion(w),i.q.premultiply(w)}})(),(()=>{let _=[[-.485,.395],[.955,.395],[-.485,-.555],[.955,-.555]],g=1.33,i=.85,s=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},e=[.1,.25,.2,.42,.38,.55,.5,.7,.66,.85,.92];return(a,c,l)=>{let u=c/12%1,d=G(I((u-.9)/.07));w.setFromEuler(ht.set(.12,-.25+Math.sin(c*.2)*.12,0)),l.q.identity(),l.g=0;let p=T=>{let F=1-G(I((u-.06-T*.07)/.16));return[_[T][0],_[T][1]+F*.9+d*.3,F*1.6+d*1.2,(1-F*.3)*(1-d)]},v=T=>G(I((u-.32-T*.07)/.2)),S=(T,F,W,Q,st,rt)=>{let[lt,dt,St,Ct]=p(T);l.p.set(lt+F*Ct,dt+W*Ct,.05+rt+St),s(l,Q*Ct+.001,st*Ct+.001,.03)};if(a===0)l.p.set(0,0,-.04),s(l,3.4,2.1,.06);else if(a===1)l.p.set(-3.4/2+.25,0,.01),s(l,.42,2.1-.1,.04),l.g=.05;else if(a<6){let T=a-2;l.p.set(-3.4/2+.25,.45-T*.24,.04),s(l,.26,.07,.03),l.g=T===Math.floor(c*.5)%4?.9:.15}else if(a===6)l.p.set(.25,2.1/2-.09,.01),s(l,3.4-.55,.1,.04),l.g=.05;else if(a===7)l.p.set(-3.4/2+.25,2.1/2-.16,.04),s(l,.16,.16,.04),l.g=1;else if(a<12){let[T,F,W,Q]=p(a-8);l.p.set(T,F,.02+W),s(l,g*Q+.001,i*Q+.001,.04),l.g=.04}else if(a<17){let T=a-12,F=v(0);S(0,-.12-(1-F)*.3,.3-T*.15,(.8-T%2*.2)*F,.05,0),l.g=.15}else if(a<22){let T=a-17,F=v(0);S(0,.5,.3-T*.15,.1*F,.08,0),l.g=T%2?.2:1}else if(a<32){let T=a-22,F=I(v(1)*10-T),[W,Q,st,rt]=p(1);if(F<=0){l.k=.001;return}let lt=-.55+T*.11,dt=-.3+e[T]*.6,St=lt+.11*F,Ct=dt+(e[T+1]-e[T])*.6*F;l.p.set(W+(lt+St)/2*rt,Q+(dt+Ct)/2*rt,.08+st),l.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(Ct-dt,St-lt)),s(l,(Math.hypot(St-lt,Ct-dt)+.04)*rt,.045*rt,.045),l.g=1}else if(a<36){let T=a-32;S(1,0,-.3+T*.2,1.15,.012,-.01),l.g=.05}else if(a<42){let T=a-36,F=(.2+T*37%5*.11)*v(2);S(2,-.5+T*.2,-.32+F/2,.12,F,0),l.g=T===3?.9:.25}else if(a<46){let T=a-42,F=v(3),W=-.55+T*.2,Q=(.35+T%2*.1)*F;S(3,W+Q/2,.27-T*.15,Q,.08,0),l.g=.3}else if(a<48){let T=a-46,F=G(I((u-.62)/.06)),[W,Q,st,rt]=p(3);if(F<=0){l.k=.001;return}let lt=T===0?[.34,-.25,.42,-.33]:[.42,-.33,.58,-.12];l.p.set(W+(lt[0]+lt[2])/2*rt,Q+(lt[1]+lt[3])/2*rt,.09+st),l.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(lt[3]-lt[1],lt[2]-lt[0])),s(l,(Math.hypot(lt[2]-lt[0],lt[3]-lt[1])+.06)*rt*F,.06*rt,.05),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let x=[-2.1,-.7],r=[2.1,.7],_=44,g=[.17,.33,.5,.67,.83],i=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a)=>a.set(x[0]+(r[0]-x[0])*e,x[1]+(r[1]-x[1])*e+.55*Math.sin(e*Math.PI*3),0);return(e,a,c)=>{let l=a/11%1,u=G(I((l-.92)/.06)),d=G(I((l-.45)/.3))*(1-u);if(w.setFromEuler(ht.set(.35,Math.sin(a*.2)*.12,0)),c.q.identity(),c.g=0,e<3){let p=[[0,0,.5,.92,.1,.05],[0,.04,.38,.66,.11,.3],[0,-.38,.12,.05,.11,.9]][e];c.p.set(x[0]-.45+p[0],x[1]+p[1],p[4]-.05),i(c,p[2],p[3],.06),c.g=p[5]}else if(e<6||e>=93&&e<96)c.p.set(r[0]+.45,r[1],0),c.q.setFromAxisAngle(R.set(0,0,1),(e<6?e-3:e-90)*(Math.PI/12)),i(c,.56,.56,.1),c.g=.6+.4*G(I((l-.72)/.06))*(1-u);else if(e<6+_){let p=e-6;s(p/_,O),s((p+1)/_,J),c.p.copy(O).add(J).multiplyScalar(.5),c.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(J.y-O.y,J.x-O.x)),i(c,O.distanceTo(J)*.62,.085,.085),c.g=.12*(1-d*.5)}else if(e<6+_+10){let p=e-6-_,v=Math.floor(p/2),S=v===2;s(g[v],c.p),c.p.z=.04,c.q.setFromAxisAngle(R.set(0,0,1),p%2*(Math.PI/4));let T=S?I((l-.12)/.05)*(1-I((l-.55)/.08)):0,F=1+T*.5*Math.abs(Math.sin(a*4));i(c,.22*F,.22*F,.1),c.g=S?.2+T*.8:.15}else if(e<6+_+10+30){let p=e-6-_-10,v=p/30,S=(p+1)/30,T=I(d*30-p);if(T<=0){c.k=.001;return}let F=0,W=.95,Q=x[0]+(r[0]-x[0])*v,st=x[1]+(r[1]-x[1])*v+W,rt=x[0]+(r[0]-x[0])*(v+(S-v)*T),lt=x[1]+(r[1]-x[1])*(v+(S-v)*T)+W,dt=Math.sin(v*Math.PI);c.p.set((Q+rt)/2+F,(st+lt)/2-W*(1-dt)*0,.3+dt*.2),c.p.y-=W*(1-dt),c.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(lt-st,rt-Q)),i(c,Math.hypot(rt-Q,lt-st)*.75+.001,.1,.1);let St=a*.6%1;c.g=.75+.25*(Math.abs(v-St)<.05?1:0)}else if(e<93){let p=e-90,v=(a*1.5-p*.25)%1;c.p.set(x[0]-.05+p*.12,x[1]+.35+p*.05,0),i(c,.04,.12+p*.08,.04),c.g=v<.5?.9:.2}else{c.k=.001;return}c.p.applyQuaternion(w),c.q.premultiply(w)}})(),(()=>{let x=[1.6,0,-1.6],r=1.45,_=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/12%1,a=G(I((e-.92)/.06));if(w.setFromEuler(ht.set(.32,-.45+Math.sin(i*.2)*.1,0)),s.q.identity(),s.g=0,g<2)s.p.set(0,-.78,g?.3:-.3),_(s,5.8,.06,.06),s.g=.12;else if(g<16){let c=g-2,l=((c*.41-i*.7)%5.74+5.74)%5.74-2.87;s.p.set(l,-.84,0),_(s,.12,.05,.9),s.g=.03}else if(g<37){let c=g-16,l=Math.floor(c/7),u=c%7,d=G(I(l===0?e/.08:(e-(l===1?.2:.48))/.18));if(d<=0){s.k=.001;return}let p=l===0?1:I((e-(l===1?.38:.66))/.04),v=x[l]-(1-d)*4.6,S=1-a,T=-.25,F=l===0?1:p;if(u===0)s.p.set(v,T,0),_(s,r*S+.001,.72*S,.56),s.g=.06;else if(u===1)s.p.set(v,T+.39*S,0),_(s,(r-.08)*S+.001,.06*S,.5),s.g=.2+F*.6;else if(u===2)s.p.set(v,T+.1*S,.29),_(s,(r-.26)*S+.001,.2*S,.02),s.g=.1+F*.9;else if(u<5)s.p.set(v+(u===3?-.45:.45)*S,-.66,.29),s.q.setFromAxisAngle(R.set(0,0,1),-i*3*(1+(1-d)*3)),_(s,.24*S+.001,.24*S,.06),s.g=.3;else if(u===5){if(l===0){s.k=.001;return}let W=p>0&&p<1?1:I(1-(e-(l===1?.42:.7))/.1);s.p.set(v+r/2+.07,T-.18,0),_(s,.18*S*(.3+p*.7)+.001,.07*S,.07),s.g=.3+W*.7}else s.p.set(v,T-.34*S,0),_(s,(r-.1)*S+.001,.04,.5),s.g=F*.8}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let s=(c,l,u,d)=>{c.k=l,c.h=u/.3/l,c.d=d/.16/l},e=(c,l,u,d,p,v,S)=>{c.p.set((l+d)/2,(u+p)/2,S),c.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(p-u,d-l)),s(c,Math.hypot(d-l,p-u)+v,v,v)},a=(c,l)=>l.set(-.42+c%4*.28,.78-Math.floor(c/4)*.3,.05);return(c,l,u)=>{let d=l/9%1,p=G(I((d-.18)/.08))*(1-G(I((d-.3)/.03))),v=d>.3&&d<.34?.85:1,S=G(I((d-.33)/.1))*(1-G(I((d-.82)/.08)));if(w.setFromEuler(ht.set(.05,-.35+Math.sin(l*.25)*.15,.04)),u.q.identity(),u.g=0,c===0)u.p.set(0,0,-.06),s(u,1.25,2.45,.12),u.g=.05;else if(c===1)u.p.set(0,0,.005),s(u,1.1,2.2,.02),u.g=.03;else if(c===2)u.p.set(0,2.2/2-.07,.03),s(u,.3,.07,.03);else if(c===3)u.p.set(0,-2.2/2+.05,.03),s(u,.34,.025,.02),u.g=.4;else if(c<24){let T=c-4,F=T===9;a(T,u.p);let W=F?(1+p*.2)*v:1;F&&(u.p.z+=p*.18),s(u,.2*W,.2*W,.05),u.g=F?1:.08+T*7%5*.04}else if(c<28)u.p.set(-.42+(c-24)*.28,-.84,.06),s(u,.2,.2,.05),u.g=.12;else if(c===28)u.p.set(0,-.84,.025),s(u,1.1-.1,.3,.02),u.g=.06;else if(c===29){if(S<=0){u.k=.001;return}a(9,O),u.p.set(O.x*(1-S),O.y*(1-S),.12),s(u,.2+(1.1-.2)*S,.2+(2.2-.2)*S,.03),u.g=.08+(1-S)*.9}else if(c<35){let T=c-30,F=S>.98?G(I((d-.45-T*.04)/.08))*(1-G(I((d-.8)/.03))):0;if(F<=0){u.k=.001;return}let W=[[0,.9,1,.22,.85],[0,.45,.9,.45,.2],[0,-.1,.9,.45,.2],[0,-.55,.9,.3,.15],[0,-.88,.7,.16,1]][T];u.p.set(W[0]+(1-F)*.6,W[1],.16),s(u,W[2]*F+.001,W[3],.03),u.g=W[4]}else{u.k=.001;return}u.p.applyQuaternion(w),u.q.premultiply(w)}})(),(()=>{let _=[9,35],g=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},i=(s,e,a,c,l,u,d)=>{s.p.set((e+c)/2,(a+l)/2,d),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),g(s,Math.hypot(c-e,l-a)+u,u,u)};return(s,e,a)=>{let c=e/11%1,l=I((c-.05)/.7)*52,u=G(I((c-.92)/.06));if(w.setFromEuler(ht.set(.3,-.3+Math.sin(e*.2)*.12,0)),a.q.identity(),a.g=0,s<104){let d=s>=52,p=s%52,v=p%13,S=Math.floor(p/13),T=d?-.6:.7,F=l>p+.5,W=d||_.includes(p),Q=F&&W?G(I(l-p-.5))*(1-u):0;a.p.set(-1+v*.21,T+.315-S*.21,Q*.12);let st=Math.abs(l-p-.5)<.5&&c<.76?1:0;g(a,.17,.17,.05+Q*.08),a.g=W&&Q>0?.3+Q*.7:.06+st*.25}else if(s<107){let d=[[0,0,.62,.48,.05],[0,.2,.62,.08,.25],[-.12,-.05,.28,.2,.12]][s-104];a.p.set(-1.75+d[0],.7+d[1],.02*(s-104)),g(a,d[2],d[3],.05),a.g=d[4]}else if(s<110){let d=[[0,0,.36,.66,.05],[0,.02,.28,.52,.2],[0,.12,.1,.1,1]][s-107];a.p.set(-1.75+d[0],-.6+d[1],.02*(s-107)),g(a,d[2],d[3],.06),a.g=d[4]}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},g=[[[-1,1,0,.1],[1,1,0,.1],[0,.1,0,-1]],[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],[[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]],[[-1,-1,-1,1],[-1,1,1,1],[1,1,1,0],[1,0,-1,0],[-.3,0,1,-1]],[[1,1,-1,1],[-1,1,-1,0],[-1,0,1,0],[1,0,1,-1],[1,-1,-1,-1]]].flatMap((i,s)=>i.map(e=>[s,...e]));return(i,s,e)=>{let a=s/10%1,c=G(I((a-.92)/.06)),l=G(I((a-.52)/.1))*(1-c);w.setFromEuler(ht.set(.1,-.3+Math.sin(s*.22)*.12,0)),e.q.identity(),e.g=0;let u=.78,d=1.12+(1-l)*.9,p=.2+(1-l)*1.2;if(i===0)e.p.set(0,0,-.04),x(e,2.2,2.7,.06),e.g=.03;else if(i===1)e.p.set(-.6,.75,.04),x(e,.6,.6,.08),e.g=1;else if(i<4)e.p.set(i===2?.25:.12,i===2?.92:.76,.02),x(e,i===2?.95:.7,.09,.03),e.g=.2;else if(i===4){let v=1+.05*Math.sin(s*3);e.p.set(0,.55,.04),x(e,.5*v,.18*v,.05),e.g=1}else if(i<15){let v=i-5,S=Math.floor(v/2),T=G(I((a-.15-S*.06)/.05))*(1-c);e.p.set(-.8+S*.3,.15,.04+T*.06),e.q.setFromAxisAngle(R.set(0,0,1),v%2*(Math.PI/4));let F=1+T*.25*(1-I((a-.2-S*.06)/.05));x(e,.17*F,.17*F,.05),e.g=.1+T*.9}else if(i<18)e.p.set(-.68+(i-15)*.68,-.5,.02),x(e,.56,.9,.04),e.g=.12+(i===16?.1:0);else if(i<21)e.p.set(-.25+(i===20?-.2:0),-1.08-(i-18)*.1,.02),x(e,1.5-(i-18)*.25,.04,.02),e.g=.1;else if(i===21){if(l<=0){e.k=.001;return}e.p.set(u,d,p),x(e,1,.4,.06),e.g=.9}else if(i<22+g.length){if(l<=0){e.k=.001;return}let[v,S,T,F,W]=g[i-22],Q=u-.36+v*.18,st=.05,rt=.1;r(e,Q+S*st,d+T*rt,Q+F*st,d+W*rt,.03,p+.04),e.g=.04}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let _=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},g=(s,e,a,c,l,u,d)=>{s.p.set((e+c)/2,(a+l)/2,d),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),_(s,Math.hypot(c-e,l-a)+u,u,u)},i=[[0,.62,.8,.22],[0,.12,.8,.6],[0,-.48,.8,.4]];return(s,e,a)=>{let c=e/14%1,l=1-G(I((c-.93)/.05)),u=I(c/.2),d=G(I((c-.24)/.1)),p=G(I((c-.36)/.12)),v=G(I((c-.76)/.06));if(w.setFromEuler(ht.set(.08,Math.sin(e*.22)*.18,0)),a.q.identity(),a.g=0,s<20){let S=s<10?-1:1,T=s%10,F=S*.72*p,W=l;if(T<4){let Q=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]][T],st=I(u*4-T);if(st<=0){a.k=.001;return}let rt=F+Q[0]*.95/2*W,lt=Q[1]*1.9/2*W,dt=rt+(Q[2]-Q[0])*.95/2*W*st,St=lt+(Q[3]-Q[1])*1.9/2*W*st;g(a,rt,lt,dt,St,.05,.07),a.g=.85-d*.5}else if(T===4){if(d<=0){a.k=.001;return}a.p.set(F,0,-.02),_(a,.95*W*d+.001,1.9*W,.1),a.g=.05}else if(T===5){if(d<=0){a.k=.001;return}a.p.set(F,0,.035),_(a,(.95-.1)*W*d+.001,(1.9-.14)*W,.02),a.g=.04+v*.25}else if(T<9){let Q=i[T-6],st=I(u*3-(T-6));if(st<=0){a.k=.001;return}a.p.set(F+Q[0],Q[1]*W,.06),_(a,Q[2]*W*st+.001,(.025+(Q[3]-.025)*d)*W,.03),a.g=T===6?.3+d*.6:.4-d*.25+v*.2}else{if(p<=.5){a.k=.001;return}a.p.set(F,(1.9/2-.12)*W,.07),_(a,S<0?.26:.07,.06,.03)}}else if(s<26){let S=s-20,T=Math.floor(S/2),F=G(I((c-.52-T*.05)/.05))*(1-v);if(F<=0){a.k=.001;return}let W=[-.95,0,.95][T],Q=1.25+(T===1?.2:0),st=.22*F;S%2===0?g(a,W-st*.8,Q,W-st*.2,Q-st*.6,.06,.3):g(a,W-st*.2,Q-st*.6,W+st,Q+st*.7,.06,.3),a.g=1}else if(s<29){if(v<=0){a.k=.001;return}a.p.set(0,1.25,.3+(1-v)*.8),a.q.setFromAxisAngle(R.set(0,0,1),(s-26)*(Math.PI/6)+e*.4);let S=.5*v*l;_(a,S+.001,S,.08),a.g=1}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let x=[[-2.15,.85],[2.15,.85],[-2.15,-.8],[2.15,-.8]],r=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},_=(g,i,s,e,a,c,l)=>{g.p.set((i+e)/2,(s+a)/2,l),g.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(a-s,e-i)),r(g,Math.hypot(e-i,a-s)+c,c,c)};return(g,i,s)=>{let e=i/11%1,a=1-G(I((e-.92)/.06)),c=e>.1?(e<.16?Math.sin(e*300)>0?1:.2:1)*a:0;w.setFromEuler(ht.set(.18,-.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0;let l=u=>G(I((e-.24-u*.1)/.08))*a;if(g<10){let u=[[0,-.86,0,2.2,.06,1.3,.04],[0,-.2,0,1.6,1.25,.8,.05],[0,.47,0,1.78,.1,.95,.1],[0,-.55,.41,.36,.55,.02,.02],[0,.2,.42,.9,.16,.04,.1+c*.9],[-.5,0,.41,.34,.24,.02,0],[.5,0,.41,.34,.24,.02,0],[-.5,-.45,.41,.34,.24,.02,0],[.5,-.45,.41,.34,.24,.02,0],[.12,-.56,.43,.04,.04,.02,.9]][g];s.p.set(u[0],u[1],u[2]),r(s,u[3],u[4],u[5]),s.g=u[6],g>=5&&g<9&&(s.g=.1+.7*G(I((e-.18-(g-5)*.03)/.05))*a)}else if(g<24){let u=g<14?0:g<17?1:g<20?2:3,d=l(u),[p,v]=x[u];if(d<=0){s.k=.001;return}let S=(1-d)*1.2,T=d;if(u===0){let F=[[0,0,.9,.62,.08],[0,.25,.9,.1,.9],[-.1,.02,.6,.06,.25],[-.18,-.14,.44,.06,.25]][g-10];s.p.set(p+F[0]*T,v+F[1]*T,S+(g>10?.04:0)),r(s,F[2]*T+.001,F[3]*T,.05),s.g=F[4]}else if(u===1)g===14?(s.p.set(p,v,S),r(s,.9*T+.001,.58*T,.06),s.g=.1):(_(s,p+(g===15?-1:1)*.42*T,v+.27*T,p,v-.04*T,.06*T+.001,S+.05),s.g=.9);else if(u===2)g===17?(s.p.set(p,v+.12*T,S),s.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),r(s,.42*T+.001,.42*T,.1),s.g=1):g===18?(s.p.set(p,v+.12*T,S+.06),r(s,.14*T+.001,.14*T,.04),s.g=.05):(_(s,p,v-.1*T,p,v-.32*T,.07*T+.001,S),s.g=.9);else{let F=[[0,0,.92,.54,.1],[-.3,.12,.2,.2,1],[.15,.14,.45,.05,.3],[.1,-.1,.6,.05,.2]][g-20];s.p.set(p+F[0]*T,v+F[1]*T,S+(g>20?.04:0)),r(s,F[2]*T+.001,F[3]*T,.04),s.g=F[4]}}else if(g<56){let u=g-24,d=Math.floor(u/8),p=u%8,[v,S]=x[d],T=I((e-.3-d*.1)*14-p*.3)*a;if(T<=0){s.k=.001;return}let F=v-Math.sign(v)*.55,W=S,Q=Math.sign(v)*.9,st=S*.35,rt=(p+.5)/8;s.p.set(F+(Q-F)*rt,W+(st-W)*rt,.1),r(s,.08*T+.001,.05,.05),s.g=.9}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let r=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},_=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),r(i,Math.hypot(a-s,c-e)+l,l,l)},g=(i,s,e,a,c)=>{let l=.9-i*.6;return c.set(-1.95+2.15*s,l*(1-s)+e*Math.sin(s*Math.PI)*.55*Math.sin(s*9+i*1.7+a*.6),e*Math.sin(s*Math.PI)*.45*Math.cos(s*7+i*2.1)),c};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.32)/.2))+G(I((a-.9)/.08)),l=I((a-.55)/.15),u=G(I((a-.7)/.05))*(1-G(I((a-.9)/.05)));if(w.setFromEuler(ht.set(.2,-.25+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<8){let d=i%4,p=i>=4,v=.9-d*.6;e.p.set(-2.3,v+(p?.2:-.05),0),r(e,p?.16:.26,p?.16:.26,p?.16:.2),e.g=p?.5:.15}else if(i<56){let d=i-8,p=Math.floor(d/12),v=d%12;g(p,v/12,c,s,O),g(p,(v+1)/12,c,s,J),e.p.copy(O).add(J).multiplyScalar(.5),j.copy(J).sub(O).normalize(),e.q.setFromUnitVectors(R.set(1,0,0),j),r(e,O.distanceTo(J)+.03,.05,.05),e.g=.12+(1-c)*.6}else if(i<66){let d=i-8-48,p=I(l*10-d);if(p<=0){e.k=.001;return}let v=.2+d*.17;e.p.set(v+.085*p,0,0),r(e,.17*p+.001,.07,.07),e.g=1}else if(i<69){let d=[[0,0,.52,.98,.1,.05],[0,.02,.42,.8,.12,.05+u*.9],[0,.42,.12,.04,.13,.3]][i-8-48-10];e.p.set(2.25+d[0],d[1],.02*(i-8-48-10)),r(e,d[2],d[3],d[4]),e.g=d[5]}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g},r=(_,g,i,s,e,a,c)=>{_.p.set((g+s)/2,(i+e)/2,c),_.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(e-i,s-g)),x(_,Math.hypot(s-g,e-i)+a,a,a)};return(_,g,i)=>{let s=g/11%1,e=1-G(I((s-.92)/.06)),a=l=>G(I((s-.1-l*.15)/.04))*e,c=G(I((s-.72)/.06))*e;if(w.setFromEuler(ht.set(.32,Math.sin(g*.2)*.2,0)),i.q.identity(),i.g=0,_===0)i.p.set(0,-.35,-.1),x(i,3.4,1.5,.16),i.g=.04;else if(_<5){let l=_-1;i.p.set(-1.2+l*.8,-.55,.02),x(i,.42,.62,.12),i.g=.08}else if(_<9){let l=_-5,u=-.6+a(l)*1.2;i.p.set(-1.2+l*.8,-.55+Math.sin(u)*.18,.12+Math.cos(u)*.18),i.q.setFromAxisAngle(O.set(1,0,0),u),x(i,.12,.08,.42),i.g=.2+a(l)*.8}else if(_<13){let l=_-9;i.p.set(-1.2+l*.8,0,.02),x(i,.16,.16,.1+a(l)*.08),i.g=.1+a(l)*.9}else if(_<16){i.p.set(0,.95,0),i.q.setFromAxisAngle(R.set(0,0,1),(_-13)*(Math.PI/6));let l=.55*(1+c*.12);x(i,l,l,.12+c*.1),i.g=.15+c*.85}else if(_<28){if(c<=0){i.k=.001;return}let l=_-16,u=l/12*Math.PI*2+g*.3,d=.5+c*.25+.05*Math.sin(g*4+l);r(i,Math.cos(u)*d,.95+Math.sin(u)*d,Math.cos(u)*(d+.18*c),.95+Math.sin(u)*(d+.18*c),.05,.02),i.g=1}else if(_===28)i.p.set(0,.45,-.05),x(i,.08,.5,.08),i.g=.1+c*.5;else{i.k=.001;return}i.p.applyQuaternion(w),i.q.premultiply(w)}})(),(()=>{let g=[-2.3,.35],i=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a,c,l,u,d,p)=>{e.p.set((a+l)/2,(c+u)/2,p),e.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(u-c,l-a)),i(e,Math.hypot(l-a,u-c)+d,d,d)};return(e,a,c)=>{let l=a/10%1,u=1-G(I((l-.92)/.06));if(w.setFromEuler(ht.set(.12,-.3+Math.sin(a*.2)*.12,0)),c.q.identity(),c.g=0,e===0)c.p.set(1.25,0,-.05),i(c,1.9,2.3,.08),c.g=.04;else if(e===1)c.p.set(1.25,2.3/2-.16,.01),i(c,1.9-.12,.16,.04),c.g=.9;else if(e<27){let d=e-2,p=Math.floor(d/5),v=d%5,S=.06+p*.13,T=G(I((l-S)/.1));if(l<S||u<=.02){c.k=.001;return}let F=I((T-.8)/.2),W=2.3/2-.5-p*.38,Q=g[0]+(1.25-g[0])*T,st=g[1]+(W-g[1])*T+Math.sin(T*Math.PI)*.5,rt=.06+Math.sin(T*Math.PI)*.4,lt=.7+(1.9-.3-.7)*F,dt=.45+(.28-.45)*F;if(v===0)c.p.set(Q,st,rt),i(c,lt*u+.001,dt,.04),c.g=.12+(1-F)*.1;else if(v<3){if(F>=1){c.k=.001;return}let St=v===1?-1:1,Ct=1-F;s(c,Q+St*lt/2*.95,st+dt/2*.9,Q,st-dt*.08,.05*Ct+.001,rt+.03),c.g=.9}else{let St=I((l-S-.1)/.03)*u;if(St<=0){c.k=.001;return}let Ct=1.25+1.9/2-.32,Xt=.1*St;v===3?s(c,Ct-Xt,st,Ct-Xt*.3,st-Xt*.8,.045,rt+.04):s(c,Ct-Xt*.3,st-Xt*.8,Ct+Xt*1.2,st+Xt,.045,rt+.04),c.g=1}}else if(e<31){let d=[[0,-.28,.62,.05,.4],[-.3,0,.05,.56,.4],[.3,0,.05,.56,.4],[0,0,.62,.56,.05]][e-27];c.p.set(-.55+d[0],-1+d[1],e===30?-.2:0),i(c,d[2],d[3],d[4]),c.g=.05}else{c.k=.001;return}c.p.applyQuaternion(w),c.q.premultiply(w)}})(),(()=>{let x=[.25,.55,.85],r=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},_=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),r(i,Math.hypot(a-s,c-e)+l,l,l)},g=(i,s)=>s.set(-2.3+4.1*i,-.65+.55*i+.28*Math.sin(i*Math.PI*2),0);return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.92)/.06)),l=G(I((a-.06)/.72)),u=G(I((a-.78)/.06))*c;if(w.setFromEuler(ht.set(.45,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<30)g(i/30,O),g((i+.6)/30,J),e.p.copy(O).add(J).multiplyScalar(.5),e.p.z=-.1,e.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(J.y-O.y,J.x-O.x)),r(e,O.distanceTo(J),.05,.3),e.g=(i+.5)/30<l?.55:.08;else if(i<36){let d=Math.floor((i-30)/2),p=(i-30)%2,v=l>x[d]?c:0;g(x[d],e.p),e.p.y+=.32+(p?.24:0),e.p.z=.2,p?(r(e,.16,.16,.16),e.g=.1+v*.9):(r(e,.05,.5,.05),e.g=.1)}else if(i<39){let d=1-u*.9;g(Math.min(l,.98),e.p),e.p.y+=.22*d,e.p.z=.05,i===36?(r(e,.42*d+.001,.42*d,.42),e.g=.3):i===37?(e.p.z+=.02,r(e,.08*d+.001,.43*d,.44),e.g=1):(e.p.x+=.1*d,e.p.y-=.05*d,e.p.z+=.22,r(e,.14*d+.001,.1*d,.01),e.g=.6)}else if(i<43){let d=[[0,.1,.9,.85,.7,.05],[0,.6,1.05,.12,.8,.2],[0,-.12,.26,.4,.02,.1+u*.9],[0,-.34,.5,.05,.3,.1]][i-39];g(1,O),e.p.set(O.x+.35+d[0],O.y+.1+d[1],i===41?.36:0),r(e,d[2],d[3],d[4]),e.g=d[5]}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let _=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},g=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),_(i,Math.hypot(a-s,c-e)+l,l,l)};return(i,s,e)=>{let a=s/8%1,c=Math.floor(s/8*4)%6,l=6-c;if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,i<5){let u=[[0,0,1.4,1.7,.06,.04],[0,.72,1.4,.14,.07,.9],[-.38,.25,.42,.5,.08,.2],[.12,.25,.42,.5,.08,.2],[-.13,-.32,.9,.3,.08,.15]][i];e.p.set(-1.55+u[0],u[1],i?.04:-.03),_(e,u[2],u[3],u[4]),e.g=u[5]}else if(i<11){let u=i-5,d=u===0?[0,0,1.4,1.7,.3,.04]:u===1?[0,.72,1.4,.14,.31,.5]:[-.1,.4-(u-2)*.28,1-u*3%4*.12,.08,.31,.18];e.p.set(1.55+d[0],d[1],u?.12:-.03),_(e,d[2],d[3],d[4]),e.g=d[5]}else if(i<23){let u=i-11,d=u<6?-1:1,p=u%6,v=(d<0?-1.55:1.55)+d*.95;e.p.set(v,-.7+p*.22,.05),_(e,.22,.16,.16),e.g=p<l?.75:.05}else if(i<29){let u=i-23,d=u>=3,p=(s*.25+u%3/3)%1,v=d?1.55-.75-(1.55- -1.55-1.5)*p:-1.55+.75+(1.55- -1.55-1.5)*p,S=d?-.38:.38;e.p.set(v,S+Math.sin(p*Math.PI)*.15,.25),_(e,.34,.22,.03),e.g=d?.35:1,e.k*=.3+.7*Math.sin(p*Math.PI)}else if(i<31)e.p.set(0,i===29?.38:-.38,.1),_(e,1.55- -1.55-1.5,.02,.02),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let _=[Array.from({length:8},(s,e)=>{let a=e/8*Math.PI*2;return[Math.cos(a)*.27,.12+Math.sin(a)*.27,.22,.07,a+Math.PI/2]}),[[0,.12,.4,.4,Math.PI/4],[0,.12,.16,.16,Math.PI/4]],[[-.2,.02,.09,.42,0],[.2,.02,.09,.42,0],[0,.27,.49,.09,0],[0,.36,.25,.09,0]]],g=[[0,0,1.7,1.15,0],[0,-.38,.9,.07,0]],i=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e};return(s,e,a)=>{let c=e/11%1,l=1-G(I((c-.92)/.06)),u=G(I((c-.03)/.15)),d=G(I((c-.3)/.14)),p=G(I((c-.44)/.12)),v=G(I((c-.6)/.2));if(w.setFromEuler(ht.set(.15,.2+Math.sin(e*.2)*.15,0)),a.q.identity(),a.g=0,s<33){let S=Math.floor(s/11),T=s%11,F=S-1,W=S===1,Q=-F*.18*u,st=T<2?g[T]:_[S][T-2];if(!st){a.k=.001;return}let rt=F*1.85*u,lt=-Math.abs(F)*.12*u,dt=l;if(W?(dt*=1+.15*p,rt-=.9*v):(lt-=2.4*d,rt+=F*.5*d,dt*=1-d),dt<=.02){a.k=.001;return}let St=Math.cos(Q),Ct=Math.sin(Q);a.p.set(rt+(st[0]*St-st[1]*Ct)*dt,lt+(st[0]*Ct+st[1]*St)*dt,(T?.06:0)+(W?.1:0)),a.q.setFromAxisAngle(R.set(0,0,1),Q+st[4]),i(a,st[2]*dt,st[3]*dt,T?.06:.05),a.g=T===0?.05:T===1?.15:W?.6+.4*p:.6}else if(s<39){let S=s-33,T=I(v*1.3-S*.06)*l;if(T<=.02){a.k=.001;return}a.p.set(-.9*v+(.75+S*.3)*T,.15-S*.1*T,-.12-S*.06),a.q.setFromAxisAngle(R.set(0,0,1),-.1*S*T),i(a,1*T,1.35*T,.04),a.g=S%2?.15:.5}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let x=[{at:[-1.9,.7,.3],p:[[0,0,.9,.7,0,.08],[0,.02,.75,.5,0,.25],[.22,.12,.12,.12,Math.PI/4,1]]},{at:[1.8,.8,-.25],p:[[0,0,.8,1.05,0,.12],[0,.3,.5,.05,0,.3],[0,.16,.56,.04,0,.3],[.18,-.26,.2,.2,Math.PI/4,1],[.18,-.42,.06,.2,0,.9]]},{at:[-1.6,-.75,-.2],p:[[0,0,1,.75,0,.1],[0,.15,.9,.025,0,.4],[0,-.05,.9,.025,0,.4],[0,-.25,.9,.025,0,.4],[-.18,0,.025,.7,0,.4]]},{at:[1.7,-.65,.28],p:[[0,0,.75,1,0,.2],[0,.3,.5,.1,0,.8],[0,.12,.5,.04,0,.3]]}],r=[[[0,0,1,1.25,0,.15,.22],[-.46,0,.08,1.25,0,1,.24],[.05,.3,.55,.1,0,.8,.24]],[[0,0,1.2,.8,0,.12,.04],[-.3,.2,.72,.05,-.588,1,.06],[.3,.2,.72,.05,.588,1,.06],[0,-.22,.4,.08,0,.6,.06]],[[0,0,.85,1.1,0,.1,.04],[-.05,.3,.5,.05,0,.35,.06],[-.05,.15,.5,.05,0,.35,.06],[.12,-.22,.7,.08,.8,1,.1]]],_=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},g=(i,s,e,a,c,l,u,d)=>{let p=Math.cos(c),v=Math.sin(c);i.p.set(s+(u[0]*p-u[1]*v)*l,e+(u[0]*v+u[1]*p)*l,a+d),i.q.setFromAxisAngle(R.set(0,0,1),c+u[4])};return(i,s,e)=>{let a=s/11%1,c=1-G(I((a-.92)/.06)),l=G(I((a-.04)/.14)),u=G(I((a-.24)/.18)),d=G(I((a-.45)/.1)),p=G(I((a-.6)/.15));if(w.setFromEuler(ht.set(.12,.26+Math.sin(s*.2)*.15,0)),e.q.identity(),e.g=0,i<24){let v=Math.floor(i/6),S=x[v],T=S.p[i%6],F=l*(1-d)*c;if(!T||F<=.02){e.k=.001;return}let W=1-u,Q=S.at[0]*W,st=.05+(S.at[1]-.05)*W+.06*v*u,rt=S.at[2]*W;g(e,Q,st,v*.09*u,rt,F,T,i%6?.04:0),_(e,T[2]*F,T[3]*F,.04),e.g=T[5]}else if(i<35){let v=i-24,S=v<3?0:v<7?1:2,T=r[S][S===0?v:S===1?v-3:v-7],F=(S===0?d:p)*c;if(F<=.02){e.k=.001;return}let W=S===0?-1.7*p:S===1?0:1.7*p,Q=S===0?.05:-.05+.1*(1-p);g(e,W,Q,S?.25*(1-p):0,0,F,T,0),_(e,T[2]*F,T[3]*F,T[6]),e.g=T[5]}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=[1,4],r=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},_=(g,i,s,e,a,c,l)=>{g.p.set((i+e)/2,(s+a)/2,l),g.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(a-s,e-i)),r(g,Math.hypot(e-i,a-s)+c,c,c)};return(g,i,s)=>{let e=i/11%1,a=1-G(I((e-.92)/.06)),c=I((e-.05)/.22),l=G(I((e-.3)/.14)),u=I((e-.7)/.18);if(w.setFromEuler(ht.set(.2,.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,a<=.02){s.k=.001;return}if(g<6){let d=-1.5+g*.6,p=x.includes(g);if(p&&l<=.01){s.k=.001;return}s.p.set(d,-.95+(p?1.2*(1-l):0),p?.6*(1-l):0),r(s,.56,.3,.5),s.g=p?1:.1}else if(g<8){let d=-1.5+x[g-6]*.6,p=I(c*3.6-x[g-6]*.6)*(1-l);if(p<=.02){s.k=.001;return}s.p.set(d,-.95,.27),r(s,.5,.25,.02),s.g=.4+.5*Math.abs(Math.sin(i*4))*p}else if(g===8)s.p.set(0,-.3,0),r(s,3.5,.95,.5),s.g=.07;else if(g===9)s.p.set(0,.1,.27),r(s,3.3,.12,.02),s.g=.6;else if(g===10){if(c<=0||c>=1){s.k=.001;return}s.p.set(-1.95+3.9*c,-.45,.32),r(s,.04,1.5,.04),s.g=1}else if(g<18){let d=g-11,p=d>>1,v=d%2,S=G(I((e-.5-p*.045)/.08));if(S<=.01){s.k=.001;return}let T=-1.2+p*.8;v?(s.p.set(T-.05,.55+.42*S-.12,.2),r(s,.36,.05,.02),s.g=1):(s.p.set(T,.18+.4*S,0),r(s,.62,.8*S,.4),s.g=.18)}else if(g<25){let d=Math.PI*(1-(g-18)/7),p=Math.PI*(1-(g-17)/7);_(s,2.55+Math.cos(d)*.5,0+Math.sin(d)*.5,2.55+Math.cos(p)*.5,Math.sin(p)*.5,.06,0),s.g=.25}else if(g===25){let d=u<=0?-1.3:-1.3+2.2*G(Math.min(1,u*1.4))-.35*Math.sin(Math.min(1,u)*Math.PI)*(u>.7?1:0),p=Math.PI/2-Math.min(1.3,Math.max(-1.3,d));_(s,2.55,0,2.55+Math.cos(p)*.42,Math.sin(p)*.42,.05,.05),s.g=1}else if(g===26)s.p.set(2.55,0,.05),r(s,.12,.12,.12),s.g=.8;else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let _=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/11%1,a=1-G(I((e-.93)/.05)),c=G(I((e-.1)/.1)),l=G(I((e-.3)/.1)),u=G(I((e-.45)/.1)),d=I((e-.58)/.14),p=G(I((e-.74)/.08)),v=e>.72&&e<.8?.5+.5*Math.sin(i*12):0;if(w.setFromEuler(ht.set(.12,.25+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,a<=.02){s.k=.001;return}if(g===0)s.p.set(-1.35,.95,.05),_(s,1.5,.5,.08),s.g=.3+.6*v;else if(g===1)s.p.set(-.9,.66,.05),s.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),_(s,.18,.18,.08),s.g=.3+.6*v;else if(g===2){if(c<=.01){s.k=.001;return}s.p.set(.45,-.25,0),_(s,2.1*c,1.3*c,.06),s.g=.06}else if(g<7){if(c<=.5){s.k=.001;return}let S=-.25+[.32,.02,.02,-.28][g-3];if(g===3)s.p.set(.45-.1,S,.05),_(s,1.5,.12,.04),s.g=.5+.5*p;else if(g===4){if(l>=.99){s.k=.001;return}s.p.set(.45-.1+1.8*l,S,.05+.3*l),_(s,1.5*(1-l)+.001,.12,.04),s.g=.1}else if(g===5){if(l<=.01){s.k=.001;return}s.p.set(.45-.1-1.2*(1-l),S,.05),_(s,1.5*l,.12,.04),s.g=.6+.4*p}else{let T=.2+1.1*u;s.p.set(.45-.85+T/2,S,.05),_(s,T,u>.01?.12:.03,.04),s.g=u>.01?.6+.4*p:.15}}else if(g<19){let S=g-7,T=Math.PI/2-S/12*Math.PI*2,F=Math.PI/2-(S+.8)/12*Math.PI*2,W=.42,Q=d*12>S?1:0;s.p.set(2.25+Math.cos((T+F)/2)*W,.95+Math.sin((T+F)/2)*W,0),s.q.setFromAxisAngle(R.set(0,0,1),(T+F)/2+Math.PI/2),_(s,.18,.07,.07),s.g=.15+.85*Q}else{s.k=.001;return}s.p.applyQuaternion(w),s.q.premultiply(w)}})(),(()=>{let g=[[0,.28,1.1,.12],[-.27,0,.5,.32],[.27,0,.5,.32],[0,-.28,1.1,.1]],i=new Ee().setFromAxisAngle(new ot(0,0,1),Math.PI/4),s=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},e=(a,c,l,u,d,p,v)=>{a.p.set((c+u)/2,(l+d)/2,v),a.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(d-l,u-c)),s(a,Math.hypot(u-c,d-l)+p,p,p)};return(a,c,l)=>{let u=c/12%1,d=1-G(I((u-.93)/.05)),p=I((u-.04)/.16),v=G(I((u-.48)/.06)),S=G(I((u-.6)/.1)),T=u>.74?.55+.45*Math.sin(c*2.5):0;if(w.setFromEuler(ht.set(.15,.28+Math.sin(c*.2)*.15,0)),l.q.identity(),l.g=0,d<=.02){l.k=.001;return}if(a<8){let F=a>=4,W=F?1.55:-1.55,Q=a%4;Q===0?(l.p.set(W,-.4,0),s(l,.9,1.3,.7),l.g=F?.08:.08*(1-.6*S)):Q<3?(l.p.set(W,-.4+(Q===1?.25:-.05),.36),s(l,.7,.06,.02),l.g=.25):(l.p.set(W+.3,-.85,.36),s(l,.1,.1,.04),l.g=F?u>.6?.4+.6*Math.max(S,T):.15:.8*(1-S)+.1)}else if(a<13){let F=a-8,W=1-.7*S;if(F===0)l.p.set(-1.55,.95,-.03),s(l,1.25,.82,.05),l.g=.05;else{let Q=g[F-1],st=p*4>F-1?1:0;l.p.set(-1.55+Q[0],.95+Q[1],.03),s(l,Q[2],Q[3],.04),l.g=(.15+.35*st)*W}}else if(a<18){let F=a-13;if(F===0){let W=G(I((u-.2)/.05));if(W<=.01){l.k=.001;return}l.p.set(1.55,.95,-.03),s(l,1.25*W,.82*W,.05),l.g=.05+.1*v}else{let W=g[F-1],Q=G(I((u-.22-(F-1)*.055)/.09));if(Q<=.01){l.k=.001;return}l.p.set(-1.55+W[0]+(1.55- -1.55)*Q,.95+W[1]+Math.sin(Q*Math.PI)*.75,.03+Math.sin(Q*Math.PI)*.3),s(l,W[2],W[3],.04),l.g=.5+.4*v}}else if(a===18){if(p<=0||p>=1){l.k=.001;return}l.p.set(-1.55,.95+.4-.8*p,.1),s(l,1.3,.03,.03),l.g=1}else if(a<27){let F=a-19;if(!(u>.2&&u<.5?1:0)){l.k=.001;return}let Q=(F+.5)/8,st=-1.55+(1.55- -1.55)*(Q-.03),rt=-1.55+(1.55- -1.55)*(Q+.03),lt=dt=>.95+.6+Math.sin(dt*Math.PI)*.75;e(l,st,lt(Q-.03),rt,lt(Q+.03),.04,0),l.g=.7}else if(a<29){if(v<=.01||u>.6){l.k=.001;return}let F=.18*v,W=1.55+.75,Q=.95+.45;a===27?e(l,W-F,Q,W-F*.3,Q-F*.8,.06,.2):e(l,W-F*.3,Q-F*.8,W+F*1.2,Q+F,.06,.2),l.g=1}else if(a===29)l.p.set(0,-.5,0),s(l,.07,1.1,.07),l.g=.2;else if(a<32){let F=Math.PI*(1-S),W=a===31,Q=W?.86:.42;l.p.set(Math.cos(F)*Q,.05,-Math.sin(F)*Q),l.q.setFromAxisAngle(J.set(0,1,0),F),W?(l.q.multiply(i),s(l,.2,.2,.06)):s(l,.8,.24,.06),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let x=[.66,.22,-.22,-.66],r=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/13%1,e=1-G(I((s-.93)/.05)),a=s>.86&&s<.93?Math.sin((s-.86)/.07*Math.PI):0;if(w.setFromEuler(ht.set(.12,Math.sin(g*.2)*.16,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(_===0)i.p.set(0,0,-.05),r(i,3.9,2.1,.05),i.g=.05+.25*a;else if(_===1){let c=G(I((s-.1)/.05));if(c<=.01){i.k=.001;return}i.p.set(-1.78,x[1],.03),i.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),r(i,.13*c,.13*c,.05),i.g=.9}else if(_<30){let c=Math.floor((_-2)/7),l=(_-2)%7,u=x[c];if(l===0){let d=G(I((s-.04-c*.04)/.06));if(d<=.01){i.k=.001;return}let p=1.1*d;i.p.set(-1.6+p/2,u,.02),r(i,p,.12,.04),i.g=.3+.3*a}else if(l===1){let d=G(I((s-.24-c*.04)/.06));if(d<=.01){i.k=.001;return}let p=I((s-.42-c*.02)/.18);i.p.set(.05,u,.02),r(i,.46*d,.32*d,.12),i.g=.25+.55*p+.2*a}else if(l===2){let d=.42+c*.02;if(s<d||s>.6){i.k=.001;return}let p=(s-d)/.06%1,v=G(p);i.p.set(-.45+.45*v,u,.1),r(i,.2*(1-.6*v),.13*(1-.6*v),.03),i.g=.8}else{let d=.62+c*.06+(l===3?0:l===6?.03:.015),p=G(I((s-d)/.04));if(p<=.01){i.k=.001;return}l===3?(i.p.set(.75,u,.02),r(i,.16*p,.3*p,.05),i.g=.35+.45*p):l===4?(i.p.set(1.4,u+.04,.02),r(i,.5*p,.28*p,.03),i.g=.35+.45*p):l===5?(i.p.set(1.4,u-.13,.08),r(i,.58*p,.035,.18),i.g=.2):(i.p.set(.75,u-.02,.07),r(i,.08*p,.09*p,.03),i.g=1)}}else{i.k=.001;return}i.p.applyQuaternion(w),i.q.premultiply(w)}})(),(()=>{let e=[[-1.5,.67],[-.5,.67],[.5,-.33000000000000007],[1.45,-.33000000000000007]],a=e.slice(1).map((p,v)=>Math.hypot(p[0]-e[v][0],p[1]-e[v][1])),c=a.reduce((p,v)=>p+v,0),l=p=>{let v=p*c;for(let S=0;S<3;S++){if(v<=a[S]||S===2){let T=Math.min(1,v/a[S]);return[e[S][0]+(e[S+1][0]-e[S][0])*T,e[S][1]+(e[S+1][1]-e[S][1])*T]}v-=a[S]}},u=(p,v,S,T)=>{p.k=v,p.h=S/.3/v,p.d=T/.16/v},d=(p,v,S,T,F,W,Q)=>{p.p.set((v+T)/2,(S+F)/2,Q),p.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(F-S,T-v)),u(p,Math.hypot(T-v,F-S)+W,W,W)};return(p,v,S)=>{let T=v/12%1,F=1-G(I((T-.93)/.05)),W=I((T-.04)/.16),Q=G(I((T-.48)/.04)),st=G(I((T-.52)/.18)),rt=I((T-.7)/.03),lt=dt=>G(I((T-dt)/.05));if(w.setFromEuler(ht.set(.15,Math.sin(v*.2)*.16,0)),S.q.identity(),S.g=0,F<=.02){S.k=.001;return}if(p===0)S.p.set(-1.5,.45,0),u(S,.75,.12,.5),S.g=.12*(1-.5*st);else if(p===1)d(S,-1.5+.35,.45,-.5,.45,.09,0),S.g=.5-.3*st;else if(p===2){let dt=l(st);S.p.set(dt[0],dt[1],.05),u(S,.48,.3,.36),S.g=.75+.25*rt}else if(p===3){if(W<=0||W>=1){S.k=.001;return}S.p.set(-1.5-.3+.6*W,.45+.2,.25),u(S,.05,.6,.05),S.g=1}else if(p===4)S.p.set(-.5,.45+.06,.28),u(S,.18,.08,.08),S.g=.2;else if(p===5){let dt=Math.PI/2+.5-1*Q;d(S,-.5,.45+.08,-.5+Math.cos(dt)*.3,.45+.08+Math.sin(dt)*.3,.045,.28),S.g=.4+.6*Q}else if(p===6||p===7){let dt=lt(p===6?.22:.28);if(dt<=.01){S.k=.001;return}let St=p===6?-.5:.5,Ct=p===6?.45:-.55,Xt=p===6?.5:1.45-.35;d(S,St,Ct,St+(Xt-St)*dt,Ct+(-.55-Ct)*dt,.09,0),S.g=.3+.5*rt}else if(p<14){let dt=p-8,St=lt(.22+dt*.022);if(St<=.01){S.k=.001;return}let Ct=dt<4?[-.5+(.5- -.5)*(dt+.6)/4,.45+(-.55-.45)*(dt+.6)/4]:[.5+(1.45-.35-.5)*(dt-3.4)/2,-.55],Xt=dt<4?Math.atan2(-.55-.45,.5- -.5)+Math.PI/2:Math.PI/2;S.p.set(Ct[0],Ct[1],0),S.q.setFromAxisAngle(R.set(0,0,1),Xt),u(S,.3*St,.07,.07),S.g=.25}else if(p<18){let dt=lt(p===14?.34:p===17?.42:.38);if(dt<=.01){S.k=.001;return}p===14?(S.p.set(1.45,-.55,0),u(S,.75*dt,.12,.5)):p<17?(S.p.set(1.45+(p===15?-.3:.3),-.55+.06+.25*dt,-.18),u(S,.08,.5*dt,.08)):(S.p.set(1.45,-.55+.58,-.05),u(S,.85*dt,.07,.45)),S.g=.12+.2*rt}else if(p<24){let dt=p-18,St=lt(.72+dt*.012);if(St<=.01){S.k=.001;return}let Ct=Math.PI*(.15+.7*dt/5),Xt=Math.floor((T-.74)/.025)%6===dt&&T>.74;S.p.set(1.45+Math.cos(Ct)*.75,-.55+.15+Math.sin(Ct)*.75,0),u(S,.12*St,.12*St,.12),S.g=Xt?1:.3}else{S.k=.001;return}S.p.applyQuaternion(w),S.q.premultiply(w)}})(),(()=>{let x=[[-1.1,.45],[0,.45],[1.1,.45],[-1.1,-.45],[0,-.45],[1.1,-.45]],r=[0,1,3,4],_={1:[-.55,-1.35],3:[.55,-1.35]},g=[[-1.7,.98,.6,.98],[.6,.98,.6,-.98],[.6,-.98,-1.7,-.98],[-1.7,-.98,-1.7,.98]],i=(a,c,l,u)=>{a.k=c,a.h=l/.3/c,a.d=u/.16/c},s=(a,c,l,u,d,p,v)=>{a.p.set((c+u)/2,(l+d)/2,v),a.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(d-l,u-c)),i(a,Math.hypot(u-c,d-l)+p,p,p)},e=(a,c,l)=>G(I((a-c)/(l-c)));return(a,c,l)=>{let u=c/13%1,d=1-G(I((u-.93)/.05)),p=e(u,.46,.55),v=e(u,.62,.71),S=I((u-.7)/.03),T=I((u-.2)/.22),F=I((u-.77)/.1);if(w.setFromEuler(ht.set(.15,Math.sin(c*.2)*.16,0)),l.q.identity(),l.g=0,d<=.02){l.k=.001;return}if(a===0)l.p.set(0,0,-.12),i(l,3.5,2.2,.06),l.g=.05;else if(a<25){let W=Math.floor((a-1)/4),Q=(a-1)%4,st=r.includes(W),rt=_[W],lt=r.indexOf(W),dt=rt&&T*4>lt+.5&&u<.7,St=x[W][0],Ct=x[W][1],Xt=1;if(rt){let Ce=p*(1-v);St+=(rt[0]-St)*Ce,Ct+=(rt[1]-Ct)*Ce,Xt=1-.2*Ce}let me=dt?.16:0,de=rt?.35*p*(1-v):0,be=st?u>.04?.35:.2:.1,Qe=rt&&S>0?1:0;if(Q===0)l.p.set(St,Ct-.1*Xt,de),i(l,.42*Xt,.34*Xt,.2),l.g=dt?.75:Qe?.95:be;else{let Ce=St-.13*Xt,Ns=St+.13*Xt,Br=Ct+.07*Xt,Yn=Ct+.27*Xt+me;if(Q===1)s(l,Ce,Br+me,Ce,Yn,.06*Xt,de);else if(Q===2){if(dt){l.k=.001;return}s(l,Ns,Br,Ns,Yn,.06*Xt,de)}else s(l,Ce,Yn,Ns,Yn,.06*Xt,de);l.g=Qe?1:be+.1}}else if(a<29){let W=g[a-25],Q=e(u,.04+(a-25)*.03,.08+(a-25)*.03);if(Q<=.01){l.k=.001;return}s(l,W[0],W[1],W[0]+(W[2]-W[0])*Q,W[1]+(W[3]-W[1])*Q,.04,.05),l.g=.9}else if(a===29){let W=T>0&&T<1?T:F>0&&F<1?F:-1;if(W<0){l.k=.001;return}let Q=Math.min(3,Math.floor(W*4)),st=x[r[Q]],rt=W*4%1;l.p.set(st[0]+.32,st[1]+.1+.08*Math.sin(rt*Math.PI),.4),i(l,.1,.1,.1),l.g=1}else if(a===30){let W=p*(1-v);if(W<=.01){l.k=.001;return}l.p.set(0,-1.42,.2),i(l,2.3*W,.62,.05),l.g=.12}else if(a<33){let W=e(u,.88,.9);if(W<=.01){l.k=.001;return}let Q=.95,st=1.15,rt=.16*W;a===31?s(l,Q-rt,st,Q-rt*.3,st-rt*.8,.07,.2):s(l,Q-rt*.3,st-rt*.8,Q+rt*1.2,st+rt,.07,.2),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(w),l.q.premultiply(w)}})(),(()=>{let g=[1,4],i=[228,246,264,282,300,318].map(c=>c*Math.PI/180),s=140*Math.PI/180,e=(c,l,u,d)=>{c.k=l,c.h=u/.3/l,c.d=d/.16/l},a=(c,l,u)=>G(I((c-l)/(u-l)));return(c,l,u)=>{let d=l/12%1,p=1-G(I((d-.93)/.05)),v=d>.66&&d<.88?.55*Math.sin((d-.66)/.22*Math.PI):0,S=d>.86&&d<.93?Math.sin((d-.86)/.07*Math.PI):0,T=(F,W,Q,st)=>{let rt=Math.cos(v),lt=Math.sin(v),dt=F-0,St=W-.5;u.p.set(0+dt*rt-St*lt,.5+dt*lt+St*rt,st),u.q.setFromAxisAngle(R.set(0,0,1),Q+v)};if(w.setFromEuler(ht.set(.15,Math.sin(l*.2)*.18,0)),u.q.identity(),u.g=0,p<=.02){u.k=.001;return}if(c<16){let F=a(d,.02+c*.004,.06+c*.004);if(F<=.01){u.k=.001;return}let W=(c+.5)/16*Math.PI*2;T(0+Math.cos(W)*.5,.5+Math.sin(W)*.5,W+Math.PI/2,0),e(u,.23*F,.06,.06),u.g=.3+.5*S}else if(c<34){let F=Math.floor((c-16)/3),W=(c-16)%3,Q=i[F],st=g.includes(F),rt=st?1.15:.8,lt=a(d,.1+F*.04,.17+F*.04);if(lt<=.01){u.k=.001;return}let dt=Math.cos(Q),St=Math.sin(Q),Ct=.6*(1-lt),Xt=0+dt*(.5+Ct),me=.5+St*(.5+Ct),de=st?a(d,.36,.4):a(d,.44+F*.015,.48+F*.015),be=Math.floor((d-.68)/.03),Qe=d>.68&&d<.86&&be===F;if(W===0){let Ce=st?.3:.23;T(Xt+dt*.17,me+St*.17,Q+Math.PI/4,.02),e(u,Ce,Ce,.08),u.g=.2+.8*de+.3*S}else if(W===1){let Ce=(.27+rt)/2;T(Xt+dt*Ce,me+St*Ce,Q,.02),e(u,rt-.27,.075,.075),u.g=Qe?1:.25+.2*S}else{let Ce=rt-.12;T(Xt+dt*Ce-St*.08,me+St*Ce+dt*.08,Q,.02),e(u,.12,.15,.075),u.g=Qe?1:.25+.2*S}}else if(c<36){let F=a(d,.06,.1),W=a(d,.58,.64);if(F<=.01){u.k=.001;return}let Q=Math.cos(s),st=Math.sin(s),rt=.5+.12+.12*(1-W);if(c===34)T(0+Q*rt,.5+st*rt,s,.01),e(u,.22,.05,.05),u.g=.2+.7*W;else{let lt=rt+.32;T(0+Q*lt,.5+st*lt,s,.01),e(u,.46*F,.3*F,.05),u.g=.12+.88*W+.2*S}}else{u.k=.001;return}u.p.applyQuaternion(w),u.q.premultiply(w)}})(),(()=>{let x=[-.62,0,.62],r=[0,1],_=1,g=1.18,i=.62,s=(d,p,v,S)=>{d.k=p,d.h=v/.3/p,d.d=S/.16/p},e=(d,p,v,S,T,F,W)=>{d.p.set((p+S)/2,(v+T)/2,W),d.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(T-v,S-p)),s(d,Math.hypot(S-p,T-v)+F,F,F)},a=(d,p,v)=>G(I((d-p)/(v-p))),c=(d,p,v,S,T)=>e(d,p[0],p[1],p[0]+(p[2]-p[0])*v,p[1]+(p[3]-p[1])*v,S,T),l=[[-.97,.97,.35,.97],[.35,.97,.35,.27],[.35,.27,-.97,.27],[-.97,.27,-.97,.97]],u=[[-g,g,g,g],[g,g,g,-g],[g,-g,-g,-g],[-g,-g,-g,g]];return(d,p,v)=>{let S=p/12%1,T=1-G(I((S-.93)/.05)),F=a(S,.5,.6),W=a(S,.2,.3)*(1-a(S,.62,.67)),Q=a(S,.66,.7),st=.5+.5*Math.sin(p*17);if(w.setFromEuler(ht.set(.15,Math.sin(p*.2)*.18,0)),v.q.identity(),v.g=0,T<=.02){v.k=.001;return}if(d<9){let rt=x[d%3],lt=x[2-Math.floor(d/3)],dt=r.includes(d);if(v.p.set(rt,lt,0),dt){let St=a(S,.04+d*.05,.08+d*.05)*(1-(F>.5?1:0));v.q.setFromAxisAngle(J.set(0,1,0),Math.PI*F),v.g=St>.01?.12*st*(S<.3?1:.3):F>.5?.6+.4*(1-a(S,.62,.75)):.6}else d===4?v.g=S>.16&&S<.27?.15+.45*st:.6:v.g=.6;s(v,.5,.5,.14)}else if(d<14){let rt=[[-_,_,_,_],[_,_,_,-_],[_,-_,-_,-_],[-_,-_,-_,i-.2],[-_,i+.2,-_,_]][d-9];c(v,rt,1,.08,0),v.g=.2+.3*Q}else if(d<18){if(W<=.01){v.k=.001;return}c(v,l[d-14],W,.09,.14),v.g=1}else if(d===18){let rt=a(S,.34,.46);if(rt<=.01||S>.5){v.k=.001;return}v.p.set(-.3+(-_+.3)*rt,i,.3),s(v,.15,.15,.15),v.g=1}else if(d===19){let rt=a(S,.44,.48);if(rt<=.01){v.k=.001;return}let lt=S<.66?.5+.5*Math.sin(p*8):1;v.p.set(-_,i,.02),s(v,.07,.4*Math.max(rt,.15),.07+.05*Q),v.g=.4+.6*lt,Q<.01&&(v.h*=.6)}else if(d<24){let rt=a(S,.68+(d-20)*.02,.72+(d-20)*.02);if(rt<=.01){v.k=.001;return}c(v,u[d-20],rt,.08,-.05),v.g=.9}else if(d===24){if(S<.77){v.k=.001;return}let rt=(S-.77)/.15*4%4,lt=Math.floor(rt),dt=u[lt],St=rt-lt;v.p.set(dt[0]+(dt[2]-dt[0])*St,dt[1]+(dt[3]-dt[1])*St,.05),s(v,.17,.17,.17),v.g=1}else{v.k=.001;return}v.p.applyQuaternion(w),v.q.premultiply(w)}})(),(()=>{let x=[2,5],r=[[-1.4,.7,.25],[.2,.95,-.18],[1.3,.55,.12],[-.9,-.55,-.2],[.45,-.25,.3],[1.45,-.7,-.1]],_=[[-.75,.4],[0,.4],[.75,.4],[-.75,-.15],[0,-.15],[.75,-.15]],g={2:[-1.05,.42],5:[-1.05,-.05],0:[0,.42],1:[0,-.05],3:[1.05,.42],4:[1.05,-.05]},i=(e,a,c,l)=>{e.k=a,e.h=c/.3/a,e.d=l/.16/a},s=(e,a,c)=>G(I((e-a)/(c-a)));return(e,a,c)=>{let l=a/12%1,u=1-G(I((l-.93)/.05)),d=s(l,.28,.38),p=s(l,.42,.5),v=s(l,.54,.6);if(w.setFromEuler(ht.set(.12,Math.sin(a*.2)*.18,0)),c.q.identity(),c.g=0,u<=.02){c.k=.001;return}if(e<12){let S=e%6,T=e>=6,F=s(l,.04+S*.03,.08+S*.03);if(F<=.01){c.k=.001;return}let W=x.includes(S),Q=s(l,.6+S*.015,.7+S*.015),st=r[S][0]+(_[S][0]-r[S][0])*d,rt=r[S][1]+(_[S][1]-r[S][1])*d;st+=(g[S][0]-st)*Q,rt+=(g[S][1]-rt)*Q;let lt=W?.25*p*(1-Q):0,dt=r[S][2]*(1-d);c.q.setFromAxisAngle(R.set(0,0,1),dt),T?(c.p.set(st-.02,rt+.04,lt+.04),i(c,.28*F,.04,.02),c.g=W&&p>.5?.3:.6):(c.p.set(st,rt,lt),i(c,.46*F,.36*F,.05),c.g=W?.25+.75*p:.25)}else if(e<14){let S=x[e-12],T=s(l,.6+S*.015,.7+S*.015);if(p<=.01){c.k=.001;return}let F=_[S][0]+(g[S][0]-_[S][0])*T,W=_[S][1]+(g[S][1]-_[S][1])*T;c.p.set(F,W+.14,.12+.25*(1-T)),i(c,.09*p,.09*p,.09),c.g=1}else if(e<20){if(v<=.01){c.k=.001;return}let S=(e-14)%3,T=e>=17,F=[-1.05,0,1.05][S];T?(c.p.set(F,.82,-.02),i(c,.6*v,.09,.05),c.g=S===0?.9:.35):(c.p.set(F,.18,-.1),i(c,.78,1.45*v,.03),c.g=.05)}else{c.k=.001;return}c.p.applyQuaternion(w),c.q.premultiply(w)}})(),(()=>{let x=[.72,.26,-.2,-.66],r=-.95,_=.95,g=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},i=(s,e,a)=>G(I((s-e)/(a-e)));return(s,e,a)=>{let c=e/12%1,l=1-G(I((c-.93)/.05)),u=i(c,.22,.28),d=i(c,.66,.84),p=i(c,.7,.75),v=i(c,.76,.82);if(w.setFromEuler(ht.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}if(s<8){let S=s%4,T=s>=4,F=i(c,.04+S*.04,.09+S*.04);if(F<=.01){a.k=.001;return}let W=x[S],Q=r-.4*(1-F);T?(a.p.set(Q-.43,W-.14,0),a.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),g(a,.11,.11,.08)):(a.p.set(Q,W,0),g(a,.95,.3,.08)),a.g=.3}else if(s<20){let S=(s-8)%4,T=Math.floor((s-8)/4),F=i(c,.38+S*.06,.44+S*.06);if(F<=.01){a.k=.001;return}let W=x[S],Q=_-.6*(1-F),st=.95,rt=.4+.6*F;S===2&&(st=.95-.45*p+.25*v,rt=rt*(1-.7*p+.7*v)),T===0?(a.p.set(Q+(.95-st)/2,W,0),g(a,st,.3,.08),a.g=rt):T===1?(a.p.set(Q+.43,W-.14,0),a.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),g(a,.11,.11,.08),a.g=rt):(a.p.set(0,W,-.02),g(a,.9*F,.04,.04),a.g=.5)}else if(s===20){if(u<=.01){a.k=.001;return}a.p.set(0,1.2,0),g(a,1.1*u,.26,.08),a.g=.12}else if(s<24){let S=s-21,T=i(c,.28+S*.025,.31+S*.025);if(u<=.01){a.k=.001;return}a.p.set(-.3+S*.3,1.2,.06),g(a,.1,.1,.06),a.g=.15+.85*T}else if(s===24){let S=i(c,.62,.66);if(S<=.01){a.k=.001;return}a.p.set(0,-1.15,0),g(a,1.6*S,.05,.05),a.g=.3}else if(s===25){let S=i(c,.64,.67);if(S<=.01){a.k=.001;return}a.p.set(-.75+1.5*d,-1.15,.04),g(a,.16*S,.16*S,.12),a.g=1}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.05,.2)*(1-_(a,.84,.92)),u=_(a,.55,.64),d=_(a,.62,.72);if(i<25){let p=Math.floor(i/5),v=i%5,S=-(p-2)*.3*l,T=0,F=-.9,W=p*.02,Q=1;if(p===2&&(F-=1.4*u,Q=1-u,W=.1),Q<=.02){e.k=.001;return}let st=T+Math.sin(-S)*.95,rt=F+Math.cos(S)*.95,lt=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][v];g(e,st,rt,S,lt[0],lt[1],W+(v?.05:0)),x(e,lt[2],lt[3],lt[4]);let dt=p===2&&a>.22&&a<.56?.5+.5*Math.sin(s*9):0;e.g=v===0?.08:v===4?p===2?.2+.8*dt:.3:.45}else if(i<30){if(d<=.01){e.k=.001;return}let p=i-25,v=.05+1.3*(1-d),S=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][p];g(e,0,v,0,S[0],S[1],.12+(p?.05:0)),x(e,S[2],S[3],S[4]),e.g=p===0?.12:p===4?1:.55}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/9%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(i<7){let l=-1.65+i*.5,u=i<4?1.05*_(a,.2+i*.07,.27+i*.07):0,d=l+.07,p=Math.cos(-u),v=Math.sin(-u),S=-.07,T=.42;e.p.set(d+S*p-T*v,-.5+S*v+T*p,0),e.q.setFromAxisAngle(R.set(0,0,1),-u),x(e,.14,.84,.36),e.g=i<4?.12:.3+.2*_(a,.5,.6),i===3&&(e.k*=1)}else if(i===7){let l=_(a,.24,.34);if(l<=.01){e.k=.001;return}e.p.set(.25,-.5+.28*l,0),x(e,.22,.56*l,.42),e.g=1}else if(i===8)e.p.set(0,-.53,0),x(e,3.7,.04,.5),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.2,-.4,.4,1.2],u=Math.floor(a*4.4)%4;if(i===0)e.p.set(0,.95,0),x(e,3.2,.07,.07),e.g=.3;else if(i<21){let d=(i-1)%4,p=Math.floor((i-1)/4),v=.12*Math.sin(s*1.2+d*1.3),S=l[d],T=.95,F=S+Math.sin(v)*.62,W=T-Math.cos(v)*.62,Q=u===d?1:0;if(p===0)r(e,S,T,S+Math.sin(v)*.25,T-Math.cos(v)*.25,.03,0),e.g=.3;else if(p===1)g(e,F,W,v,0,0,0),x(e,.62,.78,.05),e.g=.07;else{let st=[[[0,0,.4,.26],[-.1,0,.1,.12],[.08,.04,.14,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[0,-.04,.2,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[.07,-.12,.1,.1]],[[0,.03,.44,.16],[-.12,-.08,.1,.1],[.12,-.08,.1,.1]]][d][p-2];g(e,F,W,v+(d===2&&p===4?Math.PI/4:0),st[0],st[1],.05),x(e,st[2],st[3],.05),e.g=p===2?.2+.8*Q:.4+.6*Q}}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=-1.5,u=.2,d=.4,p=-.35,v=1.4,S=.6,T=_(a,.12,.26),F=_(a,.44,.56),W=_(a,.56,.66),Q=_(a,.72,.76),st=a>.1&&a<.2||a>.42&&a<.52;if(i===0)e.p.set(l,u+.1,0),x(e,.36,.4,.3),e.g=st?.9:.3;else if(i===1)e.p.set(l,u-.12,0),x(e,.56,.07,.36),e.g=.3;else if(i===2)e.p.set(l+(st?.06*Math.sin(s*30):0),u-.2,.05),x(e,.09,.09,.09),e.g=.6;else if(i<7){let rt=i>=5,lt=rt?v:d,dt=rt?S:p,St=i%2===0,Ct=rt?_(a,.64,.68):a>.26&&a<.4?.15:Q;e.p.set(lt,St?dt+.42:dt,0),x(e,St?.24:.36,St?.24:.56,.24),e.g=.2+.8*Ct}else if(i<10){let rt=i===7?T:i===8?F:W;if(rt<=.01||rt>=.99){e.k=.001;return}let lt=i===9?d:l,dt=i===9?p+.4:u,St=i===9?v:d,Ct=i===9?S+.2:p+.3;e.p.set(lt+(St-lt)*rt,dt+(Ct-dt)*rt+.3*Math.sin(rt*Math.PI),.15),x(e,.12,.12,.12),e.g=1}else if(i<18){if(!st){e.k=.001;return}let rt=(i-10)/8*Math.PI*2,lt=.45+.35*(s*1.5%1);e.p.set(l+Math.cos(rt)*lt,u+Math.sin(rt)*lt,0),e.q.setFromAxisAngle(R.set(0,0,1),rt+Math.PI/2),x(e,.14,.04,.04),e.g=.7}else if(i<20){if(Q<=.01){e.k=.001;return}let rt=d+.55,lt=p+.75,dt=.15*Q;i===18?r(e,rt-dt,lt,rt-dt*.3,lt-dt*.8,.06,.1):r(e,rt-dt*.3,lt-dt*.8,rt+dt*1.2,lt+dt,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[.75,0,-.75],u=[.7,.44,.18,-.08,-.34,-.6],d=[3,0,5,1,4,2];if(i<3)e.p.set(-1.6,l[i],0),x(e,.5,.5,.3),e.g=.15+.3*(a>.1&&a<.45&&Math.floor(a*20)%3===i?1:0);else if(i===3)e.p.set(.6,.05,-.05),x(e,1.75,1.85,.05),e.g=.05;else if(i<10){let p=i-4,v=_(a,.1+p*.05,.18+p*.05),S=_(a,.5,.64);if(v<=.01){e.k=.001;return}let T=d.indexOf(p),F=u[p],W=u[T],Q=F+(W-F)*S,st=-1.6,rt=l[p%3];e.p.set(st+(.6-st)*v,rt+(Q-rt)*v,.04+.2*Math.sin(v*Math.PI)),x(e,1.45*(.4+.6*v),.17,.05),e.g=T===0&&S>.5?1:.3}else if(i<13)e.p.set(-1.6+.12*(i-11),l[i-10]+.1,.17),x(e,.08,.08,.04),e.g=.6;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=new Ee,r=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},_=(s,e,a,c,l,u,d)=>{s.p.set((e+c)/2,(a+l)/2,d),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),r(s,Math.hypot(c-e,l-a)+u,u,u)},g=(s,e,a)=>G(I((s-e)/(a-e))),i=(s,e,a,c,l,u,d)=>{let p=Math.cos(c),v=Math.sin(c);s.p.set(e+l*p-u*v,a+l*v+u*p,d),s.q.setFromAxisAngle(R.set(0,0,1),c)};return(s,e,a)=>{let c=e/12%1,l=1-G(I((c-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}let u=[.75,.45,.15,-.15,-.45,-.75],d=[[-1.6,1.1],[1.5,1],[-1.4,-1],[1.6,-.9],[-.2,1.3],[.2,-1.3]];if(s<12){let p=s%6,v=s>=6,S=g(c,.04+p*.03,.14+p*.03);if(S<=.01){a.k=.001;return}let T=v?-.95:0,F=d[p][0]+(T-d[p][0])*S,W=d[p][1]+(u[p]-d[p][1])*S;if(a.p.set(F,W,0),a.q.setFromAxisAngle(R.set(0,0,1),(1-S)*(p%2?.6:-.6)),v){let Q=p===2?g(c,.72,.8):0;a.q.multiply(x.setFromAxisAngle(O.set(1,0,0),Math.PI*Q)),r(a,.42,.22,.06),a.g=Q>.5?1:.35}else r(a,1.3,.22,.05),a.g=.12}else if(s<18){let p=s-12,v=g(c,.3+p*.025,.34+p*.025);if(v<=.01){a.k=.001;return}a.p.set(.9,u[p],.05),r(a,.16*v,.16*v,.16),a.g=.5}else if(s<20){let p=g(c,.5,.56),v=c>.56&&c<.68;if(p<=.01){a.k=.001;return}a.p.set(1.55+(v?.04*Math.sin(e*28):0),s===18?.95:.76,0),r(a,s===18?.3*p:.44*p,s===18?.32:.06,.26),a.g=.3+.7*(v||c>.68?1:0)}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a>.2&&a<.26?1-(a-.2)/.06:0,u=_(a,.24,.3);if(i<6)i===0?(e.p.set(-1.35,0,0),x(e,.95,1.3,.04),e.g=.14):(e.p.set(-1.4+(i===1?0:.06),.42-(i-1)*.2,.03),x(e,i===1?.5:.7,.06,.02),e.g=.5);else if(i===6)e.p.set(.2,0,0),x(e,.82,1.5,.1),e.g=.1;else if(i===7)e.p.set(.2,.02,.06),x(e,.68,1.28,.02),e.g=.05+l;else if(i===8){if(u<=.01){e.k=.001;return}e.p.set(.2,.05,.08),x(e,.42*u,.58*u,.02),e.g=.35}else if(i<12){let d=i-9,p=_(a,.36+d*.08,.44+d*.08);if(p<=.01){e.k=.001;return}e.p.set(.2+(1.4-.2)*p,.05+(.5-d*.48-.05)*p,.1+.3*Math.sin(p*Math.PI)),x(e,.75*p,.26,.06),e.g=.6+.4*p}else if(i<14){let d=_(a,.66,.7);if(d<=.01){e.k=.001;return}let p=1.95,v=.95,S=.15*d;i===12?r(e,p-S,v,p-S*.3,v-S*.8,.06,.1):r(e,p-S*.3,v-S*.8,p+S*1.2,v+S,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/12%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(i<18){let l=Math.floor(i/6),u=i%6,d=Math.floor(s*7+i*5.3)%9===0;e.p.set(-1.75+u*.32+l*.08,-.45-l*.3,d?-.05:.02),x(e,.26,.24,.12),e.g=d?.55:.12}else if(i===18)e.p.set(-1,-.75,-.08),x(e,2.1,1.05,.06),e.g=.05;else if(i<28){let l=i-19,u=a*3%1;if(l===8){let p=G(I(u/.6));e.p.set(1+.9*p,-.7+8*.09+(-0-8*.09)*p+.4*Math.sin(p*Math.PI),0),x(e,.8,.05,.6),e.g=.3}else e.p.set(1,-.7+l*.09,0),x(e,.8,.05,.6),e.g=.12+.02*l}else if(i<31)e.p.set(1.9,-.7+(i-28)*.09,0),x(e,.8,.05,.6),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.8,.55],[.8,.55],[-.8,-.65],[.8,-.65]],u=Math.floor(a*4.4)%4,d=[[.8,1],[.42,1.15],[.8,1],[.8,1]];if(i<4)e.p.set(l[i][0],l[i][1],0),x(e,d[i][0],d[i][1],.04),e.g=.1;else if(i<16){let p=(i-4)%4,v=Math.floor((i-4)/4),S=u===p&&v===1,T=d[p][0]*.7;p===3&&v===2?(e.p.set(l[p][0]+.18,l[p][1]-.3,.04),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),x(e,.16,.16,.05),e.g=u===3?1:.4):p===2&&v===2?(e.p.set(l[p][0]+.22,l[p][1]-.3,.04),x(e,.14,.14,.05),e.g=u===2?1:.4):(e.p.set(l[p][0],l[p][1]+.25-v*.25,.03),x(e,T,.07,.02),e.g=S?1:.4)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.26,.32),u=_(a,.32,.42),d=_(a,.48,.58),p=_(a,.6,.68);if(i<5)if(i===0)e.p.set(-1.15,.15,0),x(e,.95,1.25,.04),e.g=.1;else{let v=.5-(i-1)*.24,S=i===2;e.p.set(-1.15,v,.03),x(e,.7,.09,.02),e.g=S?l>.5?1:.15+.6*(.5+.5*Math.sin(s*9)):.4}else if(i===5){let v=_(a,.18,.26)*(1-_(a,.34,.4));if(v<=.01){e.k=.001;return}e.p.set(-1.15+.6-.2*v,.26+.3*(1-v),.2),e.q.setFromAxisAngle(R.set(0,0,1),-.8),x(e,.5,.06,.06),e.g=.8}else if(i===6)e.p.set(0,-.85,0),x(e,.5,.3,.3),e.g=.15+.75*u;else if(i<9){let v=i===7?u:p;if(v<=.01||v>=.99){e.k=.001;return}let S=i===7?-1.15:0,T=i===7?.26:-.85,F=i===7?0:1.15,W=i===7?-.85:.26;e.p.set(S+(F-S)*v,T+(W-T)*v,.2),x(e,.11,.11,.11),e.g=1}else if(i<14){if(d<=.01){e.k=.001;return}let v=1.15+1.2*(1-d);i===9?(e.p.set(v,.15,0),x(e,.95,1.25,.04),e.g=.1):(e.p.set(v,.5-(i-10)*.24,.03),x(e,.7,.09,.02),e.g=i===11?.15+.85*p:.4)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.24),u=a>.24&&a<.3?1:0,d=-1.4,p=1.15;if(i===0)e.p.set(d,0,0),x(e,.8,.8,.5),e.g=.15;else if(i===1)e.p.set(d,.1,.26),x(e,.5,.08,.04),e.g=.9;else if(i===2)e.p.set(p,0,0),x(e,1.1,1.5,.5),e.g=.08;else if(i<6){let v=i-3,S=a>.3&&Math.floor((a-.3)*12)%3===v;e.p.set(p+.05,.4-v*.32,.26),x(e,.65,.12,.04),e.g=S?1:.25}else if(i===6)e.p.set(p-.56,-.2,0),x(e,.06,.24,.24),e.g=u?1:.3;else if(i<13){let v=i-6,S=d+.4+(p-.6-d-.4)*l,T=d+.4+(S-d-.4)*((v-1)/6),F=d+.4+(S-d-.4)*(v/6),W=Q=>-.2-.35*Math.sin((Q-d-.4)/(p-.6-d-.4)*Math.PI)*l;r(e,T,W(T),F,W(F),.06,0),e.g=.3}else if(i===13)e.p.set(d+.4+(p-.66-d-.4)*l,-.2,0),x(e,.16,.14,.14),e.g=.5;else if(i<17){if(a<.3){e.k=.001;return}let v=((a-.3)*3+(i-14)/3)%1,S=d+.4+(p-.6-d-.4)*v;e.p.set(S,-.2-.35*Math.sin(v*Math.PI),.08),x(e,.1,.1,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/12%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.22,.3),u=_(a,.34,.42),d=a>.46;if(i<5){if(_(a,.04+i*.03,.08+i*.03)<=.01){e.k=.001;return}e.p.set(-1.7,-.3+i*.12,0),x(e,.6,.06,.8),e.g=.2}else if(i===5){if(l<=.01){e.k=.001;return}r(e,-1.35,0,-1.35+.95*l,0,.06,0),e.g=.6}else if(i<8){if(u<=.01){e.k=.001;return}e.p.set(-.3,i===6?.25:-.25,0),x(e,.14,.42*u,.3),e.g=.5}else if(i<10){if(u<=.01){e.k=.001;return}let p=i===8;r(e,-.2,p?.12:-.12,-.2+2*u,p?.6:-.6,.05,-.05),e.g=p?.9:.2}else if(i<16){if(!d){e.k=.001;return}let p=i-10,v=((a-.46)*4+p/6)%1,S=p===0||p===3&&a<.7,T,F;if(v<.4)T=-1.35+1.15*v/.4,F=0;else{let W=(v-.4)/.6;T=-.2+2*W,F=(S?-.6:.6)*W}e.p.set(T,F,.1),x(e,.22,.16,.05),e.g=v>.4&&!S?1:.3}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.5,.62),u=_(a,.6,.66);if(i<5)i===0?(e.p.set(-1.2,0,0),x(e,.95,1.25,.05),e.g=.1+.5*u):i<4?(e.p.set(-1.25,.35-(i-1)*.25,.04),x(e,.6,.07,.02),e.g=.4+.6*u):(e.p.set(-.85,.48,.05),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),x(e,.14,.14,.05),e.g=.9);else if(i<8){let d=i-5,p=_(a,.08+d*.14,.24+d*.14);if(p<=.01||p>=.99){e.k=.001;return}e.p.set(-.6+2.3*p,.1*d-.1+.5*Math.sin(p*Math.PI),.1),e.q.setFromAxisAngle(R.set(0,0,1),.2*Math.sin(p*6)),x(e,.4,.26,.05),e.g=.45}else if(i===8){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(1.7-2.6*l,.2+.5*Math.sin(l*Math.PI),.1),e.q.setFromAxisAngle(J.set(0,1,0),s*6),x(e,.28,.28,.07),e.g=1}else if(i<11){if(u<=.01){e.k=.001;return}let d=-.55,p=-.45,v=.2*u;i===9?r(e,d-v,p,d-v*.3,p-v*.8,.07,.12):r(e,d-v*.3,p-v*.8,d+v*1.2,p+v,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.max(0,Math.sin(s*1.6))*.25*(Math.sin(s*.55)>-.2?1:0);if(i===0)e.p.set(-.9,-.4,0),x(e,1.1,.34,.6),e.g=.1;else if(i===1)e.p.set(-.9,-.1+l,.05),e.q.setFromAxisAngle(R.set(0,0,1),l*.6),x(e,1.15,.16,.24),e.g=.3+l;else if(i<4)e.p.set(-.9+(i===2?-.42:.42),-.16+l*(i===2?.6:1.4),.05),x(e,.22,.2,.28),e.g=.3;else if(i<14){let u=i-4,d=_(a,.05+u*.08,.09+u*.08);if(d<=.01){e.k=.001;return}e.p.set(1.1+(u%2?.04:-.03),-.55+u*.1+.6*(1-d),0),e.q.setFromAxisAngle(R.set(0,0,1),(u%3-1)*.06),x(e,.85,.06,.62),e.g=.12+.03*u}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=I((a-.08)/.5),u=_(a,.64,.72),d=_(a,.72,.78),p=[-1.4,-.45,.5,1.45],v=S=>(l*4>S+.3?1:0)*(1-d);if(i===0)e.p.set(0,0,-.05),x(e,3.3,.04,.04),e.g=.25;else if(i===1)e.p.set(p[0],0,0),x(e,.16,.16,.16),e.g=.2+.8*v(0);else if(i===2)e.p.set(p[1],0,0),x(e,.26,.26,.26),e.g=.2+.8*v(1);else if(i<5)e.p.set(p[2]+(i===4?.12:0),i===4?.1:0,i===4?.06:0),x(e,i===4?.22:.44,i===4?.28:.3,.06),e.g=(i===4?.3:.15)+.7*v(2);else if(i<7)e.p.set(p[3],i===5?.02:.42,0),x(e,i===5?.34:.24,i===5?.52:.24,.24),e.g=.2+.8*v(3);else if(i===7){if(l<=0||l>=1||d>0){e.k=.001;return}e.p.set(-1.6+3.2*l,0,.12),x(e,.1,.1,.1),e.g=1}else if(i===8){if(u<=.01){e.k=.001;return}e.p.set(0,1.2-1.05*u,.1),e.q.setFromAxisAngle(J.set(0,1,0),s*5),x(e,.26,.26,.07),e.g=1}else if(i<11){if(d<=.01){e.k=.001;return}let S=0,T=.55,F=.2*d;i===9?r(e,S-F,T,S-F*.3,T-F*.8,.07,.12):r(e,S-F*.3,T-F*.8,S+F*1.2,T+F,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=I((a-.05)/.5),u=Math.exp(-l*4),d=.55,p=a<.05?0:d+(0-d)*u*Math.cos(l*14),v=_(a,.5,.58);if(i<9){let S=Math.PI-(i+.5)/9*Math.PI,T=1.15;e.p.set(Math.cos(S)*T,-.4+Math.sin(S)*T,0),e.q.setFromAxisAngle(R.set(0,0,1),S+Math.PI/2),x(e,.34,.12+.03*i,.12),e.g=.1+.04*i+(i===Math.round(d*9-.5)?.8*v:0)}else if(i===9){let S=Math.PI-p*Math.PI;r(e,0,-.4,Math.cos(S)*.95,-.4+Math.sin(S)*.95,.06,.08),e.g=.9}else if(i===10)e.p.set(0,-.4,.1),x(e,.22,.22,.2),e.g=.6;else if(i===11)e.p.set(0,-.55,0),x(e,2.7,.06,.3),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[.7,0,-.7],u=[4,3,2],d=_(a,.55,.68);if(i<3)e.p.set(-.15,l[i]-.22,0),x(e,2.3,.05,.4),e.g=.2;else if(i<6)e.p.set(-1.5,l[i-3],0),x(e,.18,.36,.1),e.g=.2+.35*(i-3);else if(i<15){let p=i-6,v=0;for(;p>=u[v];)p-=u[v],v++;let S=_(a,.06+(i-6)*.035,.12+(i-6)*.035);if(S<=.01){e.k=.001;return}let T=-1+p*.42,F=l[v],W=0;T=T+2.5*(1-S);let Q=v===1&&p===1;Q&&(T+=(1.65-T)*d,F+=.35*Math.sin(d*Math.PI)-0*d,W=.2*d),e.p.set(T,F,W),x(e,.3,.4,.05),e.g=Q?.3+.7*d:.15+.12*v}else if(i===15){let p=_(a,.72,.78);if(p<=.01){e.k=.001;return}e.p.set(-1,l[2]+.38+.05*Math.sin(s*4),.05),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4),x(e,.13*p,.13*p,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/12%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.95,.55],[.95,.55],[-.95,-.6],[.95,-.6]],u=_(a,.04,.16),d=S=>_(a,.22+S*.05,.27+S*.05),p=_(a,.42,.52),v=_(a,.6,.66);if(i<4){let S=(i-1.5)*.28*u;g(e,l[0][0],l[0][1]-.5,S,0,.5,i*.02),x(e,.5,.66,.04),e.g=.12+.05*i}else if(i===4)e.p.set(l[1][0],l[1][1],0),x(e,1,.75,.05),e.g=.1;else if(i<8){let S=i-5,T=d(S);if(T<=.01){e.k=.001;return}let F=.7*T;e.p.set(l[1][0]-.35+F/2,l[1][1]+.2-S*.2,.04),x(e,F,.07,.02),e.g=.6}else if(i<10){let S=i===8,T=l[2][0]+(S?-.45-.2*(1-p):.45+.2*(1-p));e.p.set(T,l[2][1],0),x(e,.5,.5,.3),e.g=.15+.4*p}else if(i<12){let S=i===10,T=l[2][0]+(S?-.13-.2*(1-p):.13+.2*(1-p));e.p.set(T,l[2][1]+(S?.06:-.06),0),x(e,.3,.08,.12),e.g=p>.95?1:.4}else if(i===12)e.p.set(l[3][0]-.3,l[3][1]-.2,0),x(e,.5,.18,.3),e.g=.15;else if(i===13){let S=.7-1.4*v;g(e,l[3][0]-.3,l[3][1]-.12,S,0,.3,.05),x(e,.07,.6,.07),e.g=.3+.7*v}else if(i<16){if(v<.99){e.k=.001;return}let S=((a-.66)*4+(i-14)*.5)%1;e.p.set(l[3][0]+.1+.8*S,l[3][1]+.4*Math.sin(S*Math.PI),.1),x(e,.3,.2,.04),e.g=.7*(1-S)+.2}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[.42,.14,-.14,-.42],u=_(a,.62,.7),d=_(a,.7,.76);if(i===0)e.p.set(-.35,0,-.04),x(e,2.3,1.45,.06),e.g=.06;else if(i===1)e.p.set(-1.15,.12,0),x(e,.42,.5,.04),e.g=.3;else if(i<26){let p=i-2,v=Math.floor(p/6),S=p%6,T=_(a,.14+v*.1,.2+v*.1),F=-.7+S*.24+0,W=.17*(1-T)+.09*T,Q=.1*(1-T)+.09*T;e.p.set(F,l[v],.03),x(e,W,Q,.04+.04*T),e.g=T>.5?.25:.55}else if(i===26){if(u<=.01){e.k=.001;return}e.p.set(1.25,-.25+.6*(1-u),.1),x(e,.55,.45,.3),e.g=.6+.4*d}else if(i<30){if(u<=.01){e.k=.001;return}let p=-.25+.6*(1-u)+.22,v=.16*(1-d),S=1.25,T=p+.32+v;i===27?r(e,S-.17,p+0+v*.3,S-.17,T,.07,.1):i===28?r(e,S+.17,p+v,S+.17,T,.07,.1):r(e,S-.17,T,S+.17,T,.07,.1),e.g=.6+.4*d}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.2,.5);if(i<2)e.p.set(i?1.3:-1.3,-.35,0),x(e,.75,.9,.5),e.g=i?.15:.1+.3*l;else if(i===2)e.p.set(0,-.83,0),x(e,3.5,.06,.6),e.g=.2;else if(i===3)e.p.set(1.3,.25,.27),x(e,.42,.2,.04),e.g=.6;else if(i<7){let u=1.3-2.6*l,d=.5+.35*Math.sin(l*Math.PI),p=i-4;p===0?(e.p.set(u-.22,d,.1),x(e,.26,.26,.08)):p===1?(e.p.set(u+.1,d,.1),x(e,.48,.07,.07)):(e.p.set(u+.28,d-.09,.1),x(e,.07,.14,.07)),e.g=l>.98?1:.5}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=(u,d)=>[Math.cos(u)*d,-.25+Math.sin(u)*d*.38,Math.sin(u)*d*.7];if(i<12){let u=i/12*Math.PI*2+s*.15,d=(i+1)/12*Math.PI*2+s*.15,p=l(u,.95),v=l(d,.95);r(e,p[0],p[1],v[0],v[1],.07,(p[2]+v[2])/2),e.g=.3}else if(i<18){let u=i-12,d=u/6*Math.PI*2+s*.15,p=l(d,1.45),v=Math.floor(a*6.6)%6===u;e.p.set(p[0],p[1]+.12,p[2]),x(e,.3,.42,.3),e.g=v?1:.3}else if(i===18)e.p.set(0,-.25,0),x(e,.22,.22,.22),e.g=.9;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*2%1,u=1.8-1.45*_(l,0,.4)+1.3*_(l,.45,.72),d=l>.38&&l<.5;if(i<3){if(l>.8){e.k=.001;return}i===0?(e.p.set(u,.1,0),x(e,.52,.34,.05),e.g=.25):(r(e,u+(i===1?-.24:.24),.25,u,.08,.04,.04),e.g=.5)}else if(i===3)e.p.set(.12,.1,0),x(e,.1,1.3,.4),e.g=d?1:.45;else if(i===4)e.p.set(-1.25,0,0),x(e,.95,1.2,.06),e.g=.08;else if(i<10){let p=i-5,v=.7*_(a,.05+p*.12,.13+p*.12);if(v<=.01){e.k=.001;return}e.p.set(-1.6+v/2,.4-p*.2,.04),x(e,v,.06,.02),e.g=.55}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.45),u=_(a,.55,.85);if(i<2)r(e,i?.32:-.32,-1.05,i?.32:-.32,.75,.06,0),e.g=.25;else if(i<6){let d=-.8+(i-2)*.45;r(e,-.32,d,.32,d,.05,0),e.g=.2}else if(i===6)e.p.set(0,1.05,0),x(e,.8,.38,.4),e.g=.15+.85*(l>.98?1:0);else if(i<9){if(l<=.01||l>=.99){e.k=.001;return}let d=-1+1.75*l;i===7?(e.p.set(0,d,.2),x(e,.34,.24,.06)):(e.p.set(-.1,d-.15,.2),x(e,.08,.08,.06)),e.g=.55}else if(i<11){if(u<=.01||u>=.99){e.k=.001;return}let d=.85-1.85*u;i===9?(e.p.set(.9,d,.2),x(e,.34,.24,.06)):(e.p.set(1,d-.15,.2),x(e,.08,.08,.06)),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=p=>_(a,.15+p*.1,.2+p*.1),u=_(a,.5,.56),d=_(a,.6,.7)*(1-_(a,.84,.92));if(i<3)i===0?r(e,-.65,-.85,-.65,.85,.08,0):i===1?r(e,.6,-.85,.6,.85,.08,0):r(e,-.65,.85,.6,.85,.08,0),e.g=.3;else if(i===3){let p=-1.1*d;e.p.set(-.62+.6*Math.cos(p),-.02,-.6*Math.sin(p)),e.q.setFromAxisAngle(J.set(0,1,0),p),x(e,1.2,1.62,.07),e.g=.08}else if(i<6)e.p.set(.42,i===4?.22:-.22,.1+(1-d)*0),x(e,.16,.2,.12),e.g=i===4?1:.3+.7*u;else if(i===6)e.p.set(1.55,-.05,0),x(e,.5,.88,.07),e.g=.1;else if(i<10){let p=i-7,v=l(p);e.p.set(1.43+p*.12,.05,.05),x(e,.08,.08,.04),e.g=.2+.8*v}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-1.9,1.2],[1.9,1.1],[-1.8,-1.2],[1.9,-1.1]],u=[[-.8,.9],[.8,.9],[-.8,-.9],[.8,-.9]];if(i===0)e.p.set(0,0,-.05),x(e,1.5,1.85,.05),e.g=.07;else if(i===1)e.p.set(0,-.6,.05),x(e,.22,.22,.22),e.g=1;else if(i<6){let d=i-2,p=1.05*_(a,.1+d*.1,.18+d*.1);if(p<=.01){e.k=.001;return}e.p.set(0,.6-d*.27,.04),x(e,p,.12,.03),e.g=.55}else if(i<10){let d=i-6,p=(a*1.5+d/4)%1,v=p<.5?G(p*2):G((1-p)*2);e.p.set(l[d][0]+(u[d][0]-l[d][0])*v,l[d][1]+(u[d][1]-l[d][1])*v,.05),x(e,.14,.14,.14),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.25,.45),u=_(a,.55,.68),d=a<.5&&Math.sin(s*10)>0;if(i<8){let p=i<4?i:i+1,v=Math.floor(p/3),S=p%3;e.p.set(-1.4+S*.46,.4-v*.46,0),x(e,.42,.42,.12),e.g=.18}else if(i===8)e.p.set(-.94,.95,0),x(e,.2,.2,.2),e.g=d?1:.2;else if(i===9){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(-.7+2*l,.3+.4*Math.sin(l*Math.PI),.15),x(e,.36,.24,.05),e.g=.6}else if(i<12)e.p.set(1.45,i===10?.58:.1,0),x(e,i===10?.26:.38,i===10?.26:.6,.26),e.g=.25+.5*(l>.98?1:0);else if(i===12){if(u<=.01){e.k=.001;return}e.p.set(-.94,-.06-1*(1-u),.02),x(e,.42,.42,.14),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.5),u=_(a,.5,.6),d=a>.6&&a<.75?1:0;if(i===0)e.p.set(.45,-.55,0),x(e,1.3,.85,.8),e.g=.12+.6*d;else if(i===1)e.p.set(.45,-.12,0),x(e,.6,.03,.08),e.g=0;else if(i<4){if(u>=.99){e.k=.001;return}let p=-1.6+2.05*l,v=0+.8*Math.sin(l*Math.PI*.5)+.05*(l>=1?1:0)-.9*u;e.p.set(p,v,0),e.q.setFromAxisAngle(R.set(0,0,1),l>=1?Math.PI/2:0),i===2?(x(e,.5,.34,.05),e.g=.3):(e.p.z=.05,x(e,.1,.1,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],u=a*5,d=Math.floor(u)%4,p=u%1,v=G(I((p-.8)/.2)),S=l[d]+(l[(d+1)%4]-l[d])*v;if(i<4)e.p.set(l[i],.25,0),x(e,.72,.36,.14),e.g=Math.abs(S-l[i])<.2?.55:.15;else if(i<8){let T=i-4,F=.44,W=.27;T===0?r(e,S-F,.25+W,S+F,.25+W,.05,.08):T===1?r(e,S-F,.25-W,S+F,.25-W,.05,.08):T===2?r(e,S-F,.25-W,S-F,.25+W,.05,.08):r(e,S+F,.25-W,S+F,.25+W,.05,.08),e.g=1}else if(i===8)e.p.set(-.9,-.6,p>.75?-.06:0),x(e,.8,.38,.18),e.g=p>.75?.6:.2;else if(i===9)r(e,-1.1,-.6,-.72,-.6,.05,.12),e.g=.7;else if(i===10)r(e,-.72,-.72,-.72,-.48,.05,.12),e.g=.7;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(i===0)r(e,-2,-.55,2,-.55,.05,0),e.g=.2;else if(i<4)i===1?r(e,-.05,-.55,-.05,.75,.08,0):i===2?r(e,.65,-.55,.65,.75,.08,0):r(e,-.05,.75,.65,.75,.08,0),e.g=.4;else if(i<16){let l=(i-4)%4,u=Math.floor((i-4)/4),d=(a*1.1+l/4)%1,p=-2+4*d,v=p>.75;if(u===0)e.p.set(p,-.15,0),x(e,.42,.62,.04),e.g=v?.85:.15;else{if(!v){e.k=.001;return}let S=p,T=.45,F=.12;u===1?r(e,S-F,T,S-F*.3,T-F*.8,.05,.05):r(e,S-F*.3,T-F*.8,S+F*1.2,T+F,.05,.05),e.g=1}}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.45,.6);if(i<2){if(!(i===0?a<.25||a>.7:a>.2&&a<.45)){e.k=.001;return}e.p.set(i?1.35:-1.35,i?.6:.85,0),x(e,.6,.36,.08),e.g=i?.6:.3}else if(i<6){let u=i-2,d=u===2;e.p.set(d?.4*(1-l):0,-.95+u*.42,0),e.q.setFromAxisAngle(R.set(0,0,1),d?.25*(1-l):0),x(e,.62,.38,.4),e.g=d&&l>.95?1:.2}else if(i===6)e.p.set(.98-.25*l,-.11,0),x(e,.5,.12,.12),e.g=.5;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*1.6%1,u=1.9-.95*_(l,0,.4)+1*_(l,.45,.7),d=l>.38&&l<.48;if(i===0)e.p.set(-.3,0,-.03),x(e,1.7,1.05,.06),e.g=.06;else if(i<16){let p=i-1,v=Math.floor(p/5),S=p%5;e.p.set(-.85+S*.24,.27-v*.27,.03),x(e,.16,.14,.04),e.g=.75}else if(i===16)e.p.set(.35,.3,.05),x(e,.2,.18,.12),e.g=d?1:.55;else if(i<19){if(l>.8){e.k=.001;return}i===17?(e.p.set(u,0,.12),x(e,.6,.3,.06)):(e.p.set(u+.2,-.2,.12),x(e,.1,.12,.06)),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=-1.25+6*.27,u=-.4,d=_(a,.2,.4)*(1-_(a,.85,.92));if(i<2)e.p.set(0,i?-.4:.4,-.03),x(e,3,.4,.04),e.g=.07;else if(i<22){let p=i-2,v=Math.floor(p/10),S=p%10,T=v===1&&S===6;e.p.set(-1.25+S*.27,v?-.4+(T?.04:0):.4,.02),x(e,.17,T?.26:.18,.04),e.g=T?a>.4&&Math.sin(s*8)>0?1:.6:.4}else if(i<30){if(d<=.01){e.k=.001;return}let p=l+1.2*(1-d),v=u,S=i-22,T=S/8*Math.PI*2,F=(S+1)/8*Math.PI*2;r(e,p+Math.cos(T)*.3,v+Math.sin(T)*.3,p+Math.cos(F)*.3,v+Math.sin(F)*.3,.05,.12),e.g=.9}else if(i===30){if(d<=.01){e.k=.001;return}let p=l+1.2*(1-d);r(e,p+.22,u-.22,p+.55,u-.6,.08,.12),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.4),u=l>.98,d=-.7,p=.15;if(i<8){let v=i/8*Math.PI*2+Math.PI/8,S=(i+1)/8*Math.PI*2+Math.PI/8;r(e,d+Math.cos(v)*.85,p+Math.sin(v)*.85,d+Math.cos(S)*.85,p+Math.sin(S)*.85,.1,.02),e.g=u?1:.35}else if(i<10)e.p.set(d,p,0),e.q.setFromAxisAngle(R.set(0,0,1),i===8?0:Math.PI/4),x(e,1.15,1.15,.06),e.g=.1;else if(i===10)e.p.set(d,p,.06),x(e,.8,.14,.04),e.g=u?.9:.3;else if(i===11)r(e,d,p-.85,d,-1.2,.08,-.05),e.g=.2;else if(i===12){let v=2-1.55*l;e.p.set(v,-.95,.1),e.q.setFromAxisAngle(R.set(0,0,1),(1-l)*9),x(e,.34,.34,.08),e.g=1}else if(i===13)r(e,-1.6,-1.15,2.2,-1.15,.04,0),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.25),u=-1.4+3*.5,d=-.7+2*.45;if(i<20){let p=Math.floor(i/5),v=i%5,S=v===3&&p===2;e.p.set(-1.4+v*.5,-.7+p*.45,0),x(e,.42,.38,.05),e.g=S&&l>.98?1:.12}else if(i<22){let p=d+.3+1.6*(1-l);i===20?(e.p.set(u,p+.32,.15),x(e,.2,.2,.2)):r(e,u,p,u,p+.26,.04,.15),e.g=.9}else if(i<25){let p=i-22,v=_(a,.35+p*.08,.4+p*.08);e.p.set(1.3,-.6+p*.32,0),x(e,.3+p*.14,.18,.2),e.g=.15+.75*v}else if(i===25){let p=_(a,.62,.7);if(p<=.01){e.k=.001;return}e.p.set(1.45,.75,0),x(e,.6*p,.38,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=1.75*_(a,.15,.35)*(1-_(a,.58,.78)),u=l>1.7;if(i<12){let d=Math.floor(i/4),p=i%4;e.p.set(.35+p*.5+d%2*.25,-.45+d*.32,0),x(e,.46,.28,.4),e.g=i===5&&u?1:.15}else if(i===12){if(l<=.02){e.k=.001;return}r(e,-1.85,-.13,-1.85+l,-.13,.05,0),e.g=.45}else if(i===13)e.p.set(-1.95,-.13,0),x(e,.3,.3,.3),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.3,0,1.3],u=_(a,.15,.3),d=_(a,.4,.55),p=_(a,.6,.66);if(i===0)r(e,-1.8,-.45,1.8,-.45,.05,0),e.g=.2;else if(i<4){let v=i-1,S=v===0?1:v===1?u>.98?1:0:d>.98?1:0;e.p.set(l[v],-.62,0),x(e,.64,.28,.4),e.g=.15+.85*S}else if(i===4){let v=l[0]+1.3*u+1.3*d;e.p.set(v,0,.05),x(e,.48,.6,.05),e.g=.3}else if(i<7){if(p<=.01){e.k=.001;return}let v=.2*p;i===5?r(e,1.3-v,.75,1.3-v*.3,.75-v*.8,.07,.12):r(e,1.3-v*.3,.75-v*.8,1.3+v*1.2,.75+v,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*1.5%1,u=-.95+1.9*(l<.5?G(l*2):G((1-l)*2));if(i<2)e.p.set(i?1.35:-1.35,0,0),x(e,.7,.9,.6),e.g=.15+.4*(Math.abs(u-(i?.95:-.95))<.05?1:0);else if(i<4)r(e,-1,i===2?.17:-.17,1,i===2?.17:-.17,.05,0),e.g=.35;else if(i<9){let d=-.8+(i-4)*.4;e.p.set(d,0,0),x(e,.04,.4,.4),e.g=.2}else if(i===9)e.p.set(u,0,.02),x(e,.42,.18,.18),e.g=.3;else if(i===10)e.p.set(u,0,.02),x(e,.08,.2,.2),e.g=1;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.3,.5),u=[0,2,5];if(i===0)e.p.set(0,0,-.03),x(e,1.7,2.1,.05),e.g=.07;else if(i<9){let d=i-1,p=u.includes(d),v=p?1.3:1.3*(1-l);if(v<=.02){e.k=.001;return}e.p.set(0,.84-d*.24,.03),x(e,v,.13,.03),e.g=p?.35+.65*l:.3}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-1.55,-.5],[-.5,.05],[.5,-.35],[1.55,.2]],u=I((a-.05)/.6)*3,d=Math.min(2,Math.floor(u)),p=u-d;if(i<3)r(e,l[i][0],l[i][1],l[i+1][0],l[i+1][1],.06,0),e.g=.3;else if(i<7){let v=i-3;e.p.set(l[v][0],l[v][1],0),x(e,.26,.26,.26),e.g=u>=v?.9:.2}else if(i===7)r(e,-.5,.05,-.5,1.1,.04,-.05),e.g=.1;else if(i===8)e.p.set(-.5,.65,.05),x(e,.55,.1,.14),e.g=1;else if(i===9){if(a>.7){e.k=.001;return}let v=l[d],S=l[d+1];e.p.set(v[0]+(S[0]-v[0])*p,v[1]+(S[1]-v[1])*p+.25,.1),x(e,.16,.16,.16),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-1.45,.75],[1.45,.75],[-1.45,-.75],[1.45,-.75]],u=Math.floor(a*4.4)%4,d=a*4.4%1;if(i===0)e.p.set(0,0,0),x(e,.6,.6,.6),e.g=.35;else if(i<5){let p=i-1;r(e,0,0,l[p][0]*.82,l[p][1]*.82,.04,-.05),e.g=p===u?.5:.12}else if(i<9){let p=i-5;e.p.set(l[p][0],l[p][1],0),x(e,.42,.42,.3),e.g=p===u&&d>.5?1:.15}else if(i===9){let p=G(I(d/.5));e.p.set(l[u][0]*p,l[u][1]*p,.1),x(e,.12,.12,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.05,.55),u=_(a,.55,.65),d=a>.62&&a<.72?1:0;if(i<13){let p=-1.7+i*.25;r(e,p,-.1,p,i%3?0:.08,.03,0),e.g=.25}else if(i===13)r(e,-1.75,-.1,1.3,-.1,.04,0),e.g=.2;else if(i===14)e.p.set(1.55,-.8,0),x(e,.7,.6,.6),e.g=.12;else if(i===15)e.p.set(1.55,-.48,0),x(e,.76,.06,.66),e.g=.2+.8*d;else if(i===16){if(u>=.99){e.k=.001;return}e.p.set(-1.6+3.15*l,.3-1*u,0),x(e,.42*(1-.5*u),.5*(1-.5*u),.04),e.g=.4}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.floor(a*4.4)%4,u=[[.6,.35],[1.3,.35],[.6,-.35],[1.3,-.35]];if(i===0)e.p.set(-.9,0,-.03),x(e,1.05,1.35,.05),e.g=.07;else if(i<5){let d=i-1;e.p.set(-.9,.42-d*.28,.03),x(e,.75,.1,.03),e.g=d===l?1:.35}else if(i<9){let d=i-5;e.p.set(u[d][0],u[d][1],d===l?-.08:0),x(e,.56,.5,.2),e.g=d===l?1:.15}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.4,.6)*(1-_(a,.8,.88));if(i<4)i===0?r(e,-1.3,.85,.9,.85,.06,0):i===1?r(e,-1.3,-.85,.9,-.85,.06,0):r(e,i===2?-1.3:.9,-.85,i===2?-1.3:.9,.85,.06,0),e.g=.3;else if(i===4)e.p.set(-.2,.68,0),x(e,2.2,.28,.04),e.g=.12;else if(i<10){let u=i-5,d=_(a,.05+u*.06,.15+u*.06);if(d<=.01){e.k=.001;return}e.p.set(-.95+u*.33,.6-1.25*d,0),e.q.setFromAxisAngle(R.set(0,0,1),(1-d)*3),x(e,.16,.16,.16),e.g=.6}else if(i===10)e.p.set(1.75,.2,0),x(e,.3,.3,.3),e.g=.1;else if(i===11){if(l<=.01){e.k=.001;return}r(e,1.6,.2,1.6-.62*l,.2,.04,0),e.g=.1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(i<4)e.p.set(-.1,.6-i*.4,0),x(e,1.7,.14,.04),e.g=i===3?.5:.25;else if(i<8)e.p.set(-1.2,.6-(i-4)*.4,0),x(e,.22,.22,.1),e.g=.15;else if(i<11){let l=i-8,u=_(a,.1+l*.12,.18+l*.12);if(u<=.01){e.k=.001;return}let d=.6-l*.4;r(e,-1.35,d,-1.35+2.4*u,d,.05,.06),e.g=.35}else if(i<13){let l=_(a,.5,.56);if(l<=.01){e.k=.001;return}let u=.14*l;i===11?r(e,-1.2-u,-.6,-1.2-u*.3,-.6-u*.8,.07,.12):r(e,-1.2-u*.3,-.6-u*.8,-1.2+u*1.2,-.6+u,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.3,.7),u=-1.5+3.1*l,d=_(a,.82,.9);if(i===0)e.p.set(0,-.5,0),x(e,3.1,.08,.9),e.g=.2;else if(i===1){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(u,-.2,0),x(e,.08,.5,.9),e.g=.9}else if(i<8){let p=i-2,v=-1.1+p*.42,S=Math.max(v,u+.14),T=-.36;if(a>.8?(S=v,T=-.36+1.2*(1-d)):S>1.55&&(T-=(S-1.55)*3),T<-1.4){e.k=.001;return}e.p.set(Math.min(S,1.9),T,0),x(e,.2,.2,.2),e.g=.5}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.3,.45);if(i<4)i===0?r(e,-1.2,.8,1,.8,.09,0):i===1?r(e,-1.2,-.8,1,-.8,.09,0):r(e,i===2?-1.2:1,-.8,i===2?-1.2:1,.8,.09,0),e.g=.35;else if(i===4)e.p.set(-.1,0,-.04),x(e,2.1,1.5,.04),e.g=.06;else if(i<7)i===5?r(e,-1,-.65,-.3,.2,.07,.02):r(e,-.3,.2,.6,-.65,.07,.02),e.g=.4;else if(i===7)e.p.set(.55,.4,.02),x(e,.22,.22,.05),e.g=.6;else if(i===8){if(l<=.01){e.k=.001;return}e.p.set(1+.6*(1-l),-.8-.5*(1-l),.12+.4*(1-l)),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+(1-l)*4),x(e,.36,.36,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.15,.6),u=.14*Math.sin(s*2.2)*(1-l),d=-u*4;if(i===0)g(e,0,0,u,0,0,0),x(e,3,.42,.42),e.g=.12;else if(i===1)g(e,0,0,u,0,0,.22),x(e,.9,.22,.04),e.g=.05;else if(i<4)g(e,0,0,u,i===2?-.16:.16,0,.23),x(e,.03,.24,.04),e.g=.5;else if(i===4)g(e,0,0,u,I(d,-.36,.36),0,.25),x(e,.18,.15,.04),e.g=.4+.6*l;else if(i<7)g(e,0,0,u,i===5?-1.1:1.1,0,.22),x(e,.24,.24,.04),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*2%1,u=l<.3?-.7*G(l/.3):-.7+.7*G(I((l-.3)/.12)),d=l>.42&&l<.7?(l-.42)/.28:-1,p=1.2,v=.25,S=.7+u;if(i===0)e.p.set(-.3,-.75,0),x(e,.9,.3,.7),e.g=d>=0&&d<.2?1:.25;else if(i===1){let T=p-Math.cos(S)*1.35,F=v-Math.sin(S)*1.35;r(e,p,v,T,F,.08,.05),e.g=.35}else if(i===2){let T=p-Math.cos(S)*1.45,F=v-Math.sin(S)*1.45;e.p.set(T,F,.05),e.q.setFromAxisAngle(R.set(0,0,1),S),x(e,.3,.6,.3),e.g=.5}else if(i<14){if(d<0){e.k=.001;return}let T=i-3,F=T/11*Math.PI*2,W=.5+1.1*d;e.p.set(-.3+Math.cos(F)*W,-.75+Math.sin(F)*W*.35,Math.sin(F)*W*.5),x(e,.12,.05,.05),e.g=1-d*.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.2,.45),u=_(a,.45,.6);if(i<5){let d=i-u;if(i===0&&u>.98){e.k=.001;return}e.p.set(-.2+d*.12,-.55+d*.16,d*.05),x(e,1.3,.05,1),e.g=.1+.05*i}else if(i===5){if(l<=.01){e.k=.001;return}let d=5-u;e.p.set(-.2+d*.12+1.8*(1-l),-.55+d*.16+.5*Math.sin((1-l)*Math.PI),d*.05),x(e,1.3,.05,1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.floor(a*3.3)%3,u=[-1.25,0,1.25];if(i<3)e.p.set(u[i],0,-.06),x(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<7){let d=i-3,p=u[0],v=d<2?-1:1,S=d%2===0;r(e,p+v*.35,0,p+v*.15,S?.22:-.22,.06,.04),e.g=l===0?1:.35}else if(i<12){let d=i-7,p=d/5*Math.PI*2;e.p.set(u[1]+Math.cos(p)*.3,Math.sin(p)*.3,.04),x(e,.14,.14,.08),e.g=l===1?1:.35}else if(i<15){let d=i-12,p=.2+d*.18+(l===2?.08*Math.sin(s*4+d):0);e.p.set(u[2]-.25+d*.25,-.35+p/2,.04),x(e,.16,p,.1),e.g=l===2?1:.35}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=Math.floor(a*3.3)%3,u=[-1.25,0,1.25];if(i<3)e.p.set(u[i],0,-.06),x(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<6){let d=i-3;e.p.set(u[0],.25-d*.25,.04),x(e,.62,.18,.2),e.g=.25}else if(i<9){let d=i-6,p=l===0&&Math.sin(s*7+d*2)>0;e.p.set(u[0]+.2,.25-d*.25,.16),x(e,.06,.06,.04),e.g=p?1:.3}else if(i<13){let d=i-9,p=[[-.3,.3],[.3,.3],[.3,0],[0,-.35],[-.3,0],[-.3,.3]],v=p[d],S=p[d+1];r(e,u[1]+v[0],v[1],u[1]+S[0],S[1],.07,.04),e.g=l===1?1:.35}else if(i<21){let d=i-13,p=d/8*Math.PI*2+(l===2?s*1.5:0);g(e,u[2],0,p,.3,0,.04),x(e,.14,.12,.1),e.g=l===2?1:.35}else if(i===21)e.p.set(u[2],0,.04),x(e,.38,.38,.1),e.g=l===2?.6:.25;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}if(i===0)e.p.set(-.4,-.1,-.05),x(e,1.3,1.9,.5),e.g=.08;else if(i<13){let l=i-1,u=Math.floor(l/3),d=l%3,p=Math.floor(s*1.3+l*2.7)%4===0;e.p.set(-.75+d*.35,.55-u*.38,.22),x(e,.22,.24,.04),e.g=p?1:.2}else if(i===13)e.p.set(-.4,-.88,.22),x(e,.3,.34,.04),e.g=.4;else if(i===14)r(e,-.4,.85,-.4,1.35,.04,0),e.g=.4;else if(i===15)e.p.set(-.25,1.24+.02*Math.sin(s*3),0),e.q.setFromAxisAngle(J.set(0,1,0),.3*Math.sin(s*3)),x(e,.3,.18,.03),e.g=.8;else if(i===16){let l=_(a,.3,.45);e.p.set(1.2,.1,0),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+l*Math.PI/2),x(e,.6,.6,.12),e.g=.2+.8*l}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.35,.45],[-.2,.75],[.1,.82],[.35,.62],[.32,.35],[.05,.15],[0,-.15]];if(i<6)r(e,l[i][0]-.9,l[i][1],l[i+1][0]-.9,l[i+1][1],.11,0),e.g=.55;else if(i===6)e.p.set(-.9,-.5,0),x(e,.18,.18,.18),e.g=.5+.5*Math.sin(s*3);else if(i<9){let u=i===7?-1:1;e.p.set(1+u*.38,-.25,0),e.q.setFromAxisAngle(R.set(0,0,1),u*.18),x(e,.75,.06,.95),e.g=.2}else if(i<13){let u=i-9,d=u<2?-1:1;e.p.set(1+d*.38,-.15-.002,-.2+u%2*.3),e.q.setFromAxisAngle(R.set(0,0,1),d*.18),x(e,.5,.03,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.25,.5),u=_(a,.85,.93);if(i<5){let d=i,p=d===3,v=p?l*(1-u):0,S=-.8+d*.62,T=-.2,F=0;p?(S=S+(-.8-.62-S)*v,T+=.7*Math.sin(v*Math.PI),F=.3*v):d<3&&(S+=.62*l*(1-u)),e.p.set(S,T,F),x(e,.5,.66,.06),e.g=p?.5:.15}else if(i<7){let d=l*(1-u),p=-.8+3*.62+(-.8-.62-(-.8+3*.62))*d,v=-.2+.7*Math.sin(d*Math.PI);i===5?r(e,p+.18,v+.3,p+.18,v+.72,.04,.35*d+.05):(e.p.set(p+.32,v+.62,.35*d+.05),x(e,.26,.17,.03)),e.g=1}else if(i===7)r(e,-1.6,-.6,2,-.6,.04,0),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],u=I((a-.05)/.7)*3,d=p=>u>=p?1:0;if(i<4)e.p.set(l[i],-.45,0),x(e,.62,.62,.2),e.g=.1+.25*d(i);else if(i===4)e.p.set(l[0],-.45,.12),x(e,.14,.14,.08),e.g=.3+.7*d(0);else if(i<12){let p=i-5,v=p/7*Math.PI*2,S=(p+1)/7*Math.PI*2;r(e,l[1]+Math.cos(v)*.17,-.45+Math.sin(v)*.17,l[1]+Math.cos(S)*.17,-.45+Math.sin(S)*.17,.05,.12),e.g=.3+.7*d(1)}else if(i<14){let p=i===12?1:-1;r(e,l[2]-.18,-.45-.18*p,l[2]+.18,-.45+.18*p,.07,.12),e.g=.3+.7*d(2)}else if(i<16)i===14?r(e,l[3]-.02-.15,-.45,l[3]-.02-.15*.3,-.45-.15*.8,.07,.12):r(e,l[3]-.02-.15*.3,-.45-.15*.8,l[3]-.02+.15*1.2,-.45+.15,.07,.12),e.g=.3+.7*d(3);else if(i===16){if(a>.82){e.k=.001;return}let p=Math.min(2,Math.floor(u)),v=u-p,S=l[p]+(l[p+1]-l[p])*G(I(v*1.6));e.p.set(S,.3,.05),x(e,.5,.32,.05),e.g=.45}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=s*.7;if(i===0)e.p.set(0,0,0),x(e,1.1,.8,.12),e.g=.1;else if(i<4)e.p.set(-.1,.22-(i-1)*.2,.08),x(e,i===1?.8:.6,.07,.03),e.g=.45;else if(i<13){let u=Math.floor((i-4)/3),d=(i-4)%3,p=l+u/3*Math.PI*2,v=Math.cos(p)*1.5,S=Math.sin(p)*.55,T=Math.sin(p)*.9,F=.3+.7*I(Math.sin(p)*-1+.2);if(u===0)d===0?r(e,v-.2,S-.2,v+.12,S+.12,.07,T):d===1?(e.p.set(v+.16,S+.16,T),x(e,.16,.16,.08)):(e.p.set(v-.22,S-.22,T),x(e,.1,.1,.08));else if(u===1){let W=d*1.8,Q=W+1.4;r(e,v+Math.cos(W)*.18,S+Math.sin(W)*.18,v+Math.cos(Q)*.18,S+Math.sin(Q)*.18,.06,T)}else if(d===0)r(e,v-.15,S,v-.05,S-.12,.06,T);else if(d===1)r(e,v-.05,S-.12,v+.18,S+.15,.06,T);else{e.k=.001;return}e.g=F}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=u=>_(a,.08+u*.13,.16+u*.13);if(i===0)e.p.set(0,-.05,0),x(e,1.4,1.85,.06),e.g=.07;else if(i===1)e.p.set(0,.92,.04),x(e,.6,.18,.12),e.g=.5;else if(i<5){let u=i-2,d=.95*l(u);if(d<=.01){e.k=.001;return}e.p.set(-.45+d/2,.55-u*.3,.04),x(e,d,.09,.02),e.g=.55}else if(i<8){let u=i-5;e.p.set(-.55,.55-u*.3,.05),x(e,.1,.1,.05),e.g=.2+.8*l(u)}else if(i<12){let u=l(3);if(u<=.01){e.k=.001;return}let d=i-8,p=-.5,v=.85*u,S=.45*u;d===0?r(e,-v/2,p+S/2,v/2,p+S/2,.04,.05):d===1?r(e,-v/2,p-S/2,v/2,p-S/2,.04,.05):r(e,d===2?-v/2:v/2,p-S/2,d===2?-v/2:v/2,p+S/2,.04,.05),e.g=.8}else if(i<14){if(l(3)<=.01){e.k=.001;return}i===12?r(e,-.3,-.65,-.05,-.38,.04,.05):r(e,-.05,-.38,.25,-.65,.04,.05),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=new Ee,r=(s,e,a,c)=>{s.k=e,s.h=a/.3/e,s.d=c/.16/e},_=(s,e,a,c,l,u,d)=>{s.p.set((e+c)/2,(a+l)/2,d),s.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(l-a,c-e)),r(s,Math.hypot(c-e,l-a)+u,u,u)},g=(s,e,a)=>G(I((s-e)/(a-e))),i=(s,e,a,c,l,u,d)=>{let p=Math.cos(c),v=Math.sin(c);s.p.set(e+l*p-u*v,a+l*v+u*p,d),s.q.setFromAxisAngle(R.set(0,0,1),c)};return(s,e,a)=>{let c=e/10%1,l=1-G(I((c-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}let u=v=>g(c,.05+v*.07,.11+v*.07),d=g(c,.4,.5),p=g(c,.5,.85);if(s<5){if(d>.98){a.k=.001;return}if(s===0)a.p.set(0,0,0),r(a,1.2*(1-.7*d),1.5*(1-.7*d),.04),a.g=.12;else{let v=s-1,S=.9*u(v)*(1-d);if(S<=.01){a.k=.001;return}a.p.set(-.45+S/2,.45-v*.28,.03),r(a,S,.08,.02),a.g=.55}}else if(s<8){if(d<.98){a.k=.001;return}let v=1.9*p,S=.9*Math.sin(p*Math.PI*.8)-.1,T=.5*Math.cos(p*Math.PI*.8),F=[[.45,0],[-.35,.22],[-.2,0],[-.35,-.12]];s===5?(i(a,v,S,T,.05,.11,.05),r(a,.8,.04,.04),a.q.multiply(x.setFromAxisAngle(R.set(0,0,1),-.27))):s===6?(i(a,v,S,T,.05,-.05,.05),r(a,.7,.04,.04),a.q.multiply(x.setFromAxisAngle(R.set(0,0,1),.15))):(i(a,v,S,T,-.05,.03,0),r(a,.62,.2,.03)),a.g=.6+.4*p}else if(s<14){if(d<.98||p<.05){a.k=.001;return}let v=s-8,S=p-v*.05;if(S<=0){a.k=.001;return}a.p.set(1.9*S,.9*Math.sin(S*Math.PI*.8)-.1,0),r(a,.06,.06,.06),a.g=.9-v*.12}else{a.k=.001;return}a.p.applyQuaternion(w),a.q.premultiply(w)}})(),(()=>{let x=[-.746,-.972,-.596,-.972,-.446,-.972,-.296,-.972,-.146,-.972,.004,-.972,.154,-.972,.304,-.972,.454,-.972,.604,-.972,.754,-.972,-1.046,-.822,-.896,-.822,-.746,-.822,-.596,-.822,-.446,-.822,-.296,-.822,-.146,-.822,.004,-.822,.154,-.822,.304,-.822,.454,-.822,.604,-.822,.754,-.822,-1.196,-.672,-1.046,-.672,-.896,-.672,-.746,-.672,-.596,-.672,-.446,-.672,-.296,-.672,-.146,-.672,.004,-.672,.154,-.672,.304,-.672,.454,-.672,.604,-.672,.754,-.672,-1.346,-.522,-1.196,-.522,-1.046,-.522,-.896,-.522,-.746,-.522,-.596,-.522,-.446,-.522,-.296,-.522,-.146,-.522,.004,-.522,.154,-.522,.304,-.522,.454,-.522,.604,-.522,.754,-.522,.904,-.522,-1.346,-.372,-1.196,-.372,-1.046,-.372,-.896,-.372,-.746,-.372,-.596,-.372,-.446,-.372,-.296,-.372,-.146,-.372,.004,-.372,.154,-.372,.304,-.372,.454,-.372,.604,-.372,.754,-.372,.904,-.372,-1.496,-.222,-1.346,-.222,-1.196,-.222,-1.046,-.222,-.896,-.222,-.746,-.222,-.596,-.222,-.446,-.222,-.296,-.222,-.146,-.222,.004,-.222,.154,-.222,.304,-.222,.454,-.222,.604,-.222,.754,-.222,.904,-.222,1.054,-.222,1.204,-.222,.154,-.072,.304,-.072,.454,-.072,.604,-.072,.754,-.072,.904,-.072,1.054,-.072,1.204,-.072,.454,.078,.604,.078,.754,.078,.904,.078,1.054,.078,1.204,.078,.604,.228,.754,.228,.904,.228,1.054,.228,1.204,.228,.754,.378,.904,.378,1.054,.378,1.204,.378,1.354,.378,1.504,.378,.904,.528,1.054,.528,1.204,.528,1.354,.528,1.504,.528,1.054,.678,1.204,.678,1.354,.678,1.504,.678,1.204,.828,1.354,.828,1.504,.828,1.354,.978],r=127,_=1.34,g=.972,i=[],s=0;for(let u=0;u<r;u++)i[u]=Math.hypot(x[2*u]-_,x[2*u+1]-g),s=Math.max(s,i[u]);let e=(u,d,p,v)=>{u.k=d,u.h=p/.3/d,u.d=v/.16/d},a=(u,d,p,v,S,T,F)=>{u.p.set((d+v)/2,(p+S)/2,F),u.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S-p,v-d)),e(u,Math.hypot(v-d,S-p)+T,T,T)},c=(u,d,p)=>G(I((u-d)/(p-d))),l=(u,d,p,v,S,T,F)=>{let W=Math.cos(v),Q=Math.sin(v);u.p.set(d+S*W-T*Q,p+S*Q+T*W,F),u.q.setFromAxisAngle(R.set(0,0,1),v)};return(u,d,p)=>{let v=d/10%1,S=1-G(I((v-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(d*.2)*.18,0)),p.q.identity(),p.g=0,S<=.02){p.k=.001;return}let T=I(v/.45),F=c(v,.4,.55),W=(v-.55)*2.2%1;if(u<r){let Q=G(I(T*1.6-i[u]/s*.6));if(Q<=.01){p.k=.001;return}let st=Math.max(0,1-i[u]/(.15*3));p.p.set(x[2*u],x[2*u+1],-.15+.15*Q+.05*st*Math.sin(d*2-i[u]*4)),e(p,.15*.82*Q,.15*.82*Q,.06+.1*st),p.g=.12+.5*st*F}else if(u===r){if(F<=.01){p.k=.001;return}let Q=g+.45+.6*(1-F)-.06*Math.abs(Math.sin(F*Math.PI*2))*(1-F);p.p.set(_,Q,.35),e(p,.24,.24,.24),p.g=1}else if(u===r+1){if(F<=.01){p.k=.001;return}a(p,_,g+.05,_,g+.33+.6*(1-F),.06,.3),p.g=.9}else if(u<r+18){if(v<.55){p.k=.001;return}let Q=u-r-2,st=.12+W*.6,rt=Q/16*Math.PI*2,lt=(Q+1)/16*Math.PI*2;a(p,_+Math.cos(rt)*st,g+Math.sin(rt)*st,_+Math.cos(lt)*st,g+Math.sin(lt)*st,.035,.05),p.g=.9*(1-W)}else{p.k=.001;return}p.p.applyQuaternion(w),p.q.premultiply(w)}})(),(()=>{let x=[.012,-1.181,.105,-1.181,-.081,-1.088,.012,-1.088,.105,-1.088,-.081,-.995,.012,-.995,.105,-.995,.198,-.995,-.174,-.902,-.081,-.902,.012,-.902,.105,-.902,.198,-.902,-.174,-.809,-.081,-.809,.012,-.809,.105,-.809,.198,-.809,-.267,-.716,-.174,-.716,-.081,-.716,.012,-.716,.105,-.716,.198,-.716,.291,-.716,-.267,-.623,-.174,-.623,-.081,-.623,.012,-.623,.105,-.623,.198,-.623,.291,-.623,-.36,-.53,-.267,-.53,-.174,-.53,-.081,-.53,.012,-.53,.105,-.53,.198,-.53,.291,-.53,-.36,-.437,-.267,-.437,-.174,-.437,-.081,-.437,.012,-.437,.105,-.437,.198,-.437,.291,-.437,-.36,-.344,-.267,-.344,-.174,-.344,-.081,-.344,.012,-.344,.105,-.344,.198,-.344,.291,-.344,-.453,-.251,-.36,-.251,-.267,-.251,-.174,-.251,-.081,-.251,.012,-.251,.105,-.251,.198,-.251,.291,-.251,-.453,-.158,-.36,-.158,-.267,-.158,-.174,-.158,-.081,-.158,.012,-.158,.105,-.158,.198,-.158,.291,-.158,-.453,-.065,-.36,-.065,-.267,-.065,-.174,-.065,-.081,-.065,.012,-.065,.105,-.065,.198,-.065,.291,-.065,-.453,.028,-.36,.028,-.267,.028,-.174,.028,-.081,.028,.012,.028,.105,.028,.198,.028,.291,.028,-.453,.121,-.36,.121,-.267,.121,-.174,.121,-.081,.121,.012,.121,.105,.121,.198,.121,.291,.121,-.453,.214,-.36,.214,-.267,.214,-.174,.214,-.081,.214,.012,.214,.105,.214,.198,.214,.291,.214,-.453,.307,-.36,.307,-.267,.307,-.174,.307,-.081,.307,.012,.307,.105,.307,.198,.307,.291,.307,-.453,.4,-.36,.4,-.267,.4,-.174,.4,-.081,.4,.012,.4,.105,.4,.198,.4,.291,.4,-.453,.493,-.36,.493,-.267,.493,-.174,.493,-.081,.493,.012,.493,.105,.493,.198,.493,.291,.493,.384,.493,.477,.493,-.453,.586,-.36,.586,-.267,.586,-.174,.586,-.081,.586,.012,.586,.105,.586,.198,.586,.291,.586,.384,.586,.477,.586,-.453,.679,-.36,.679,-.267,.679,-.174,.679,-.081,.679,.012,.679,.105,.679,.198,.679,.291,.679,.384,.679,-.36,.772,-.267,.772,-.174,.772,-.081,.772,.012,.772,.105,.772,.198,.772,.291,.772,-.36,.865,-.267,.865,-.174,.865,-.081,.865,.012,.865,.105,.865,.198,.865,.291,.865,-.267,.958,-.174,.958,-.081,.958,.012,.958,.105,.958,.198,.958,-.081,1.051,.012,1.051,.384,1.051,.291,1.144,.384,1.144,.477,1.144,.57,1.144,.291,1.237,.384,1.237,.477,1.237],r=193,_=-.208,g=.754,i=[],s=0;for(let u=0;u<r;u++)i[u]=Math.hypot(x[2*u]-_,x[2*u+1]-g),s=Math.max(s,i[u]);let e=(u,d,p,v)=>{u.k=d,u.h=p/.3/d,u.d=v/.16/d},a=(u,d,p,v,S,T,F)=>{u.p.set((d+v)/2,(p+S)/2,F),u.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(S-p,v-d)),e(u,Math.hypot(v-d,S-p)+T,T,T)},c=(u,d,p)=>G(I((u-d)/(p-d))),l=(u,d,p,v,S,T,F)=>{let W=Math.cos(v),Q=Math.sin(v);u.p.set(d+S*W-T*Q,p+S*Q+T*W,F),u.q.setFromAxisAngle(R.set(0,0,1),v)};return(u,d,p)=>{let v=d/10%1,S=1-G(I((v-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(d*.2)*.18,0)),p.q.identity(),p.g=0,S<=.02){p.k=.001;return}let T=I(v/.45),F=c(v,.4,.55),W=(v-.55)*2.2%1;if(u<r){let Q=G(I(T*1.6-i[u]/s*.6));if(Q<=.01){p.k=.001;return}let st=Math.max(0,1-i[u]/(.093*3));p.p.set(x[2*u],x[2*u+1],-.15+.15*Q+.05*st*Math.sin(d*2-i[u]*4)),e(p,.093*.82*Q,.093*.82*Q,.06+.1*st),p.g=.12+.5*st*F}else if(u===r){if(F<=.01){p.k=.001;return}let Q=g+.45+.6*(1-F)-.06*Math.abs(Math.sin(F*Math.PI*2))*(1-F);p.p.set(_,Q,.35),e(p,.24,.24,.24),p.g=1}else if(u===r+1){if(F<=.01){p.k=.001;return}a(p,_,g+.05,_,g+.33+.6*(1-F),.06,.3),p.g=.9}else if(u<r+18){if(v<.55){p.k=.001;return}let Q=u-r-2,st=.12+W*.6,rt=Q/16*Math.PI*2,lt=(Q+1)/16*Math.PI*2;a(p,_+Math.cos(rt)*st,g+Math.sin(rt)*st,_+Math.cos(lt)*st,g+Math.sin(lt)*st,.035,.05),p.g=.9*(1-W)}else{p.k=.001;return}p.p.applyQuaternion(w),p.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.6),u=-1.6,d=1.6,p=v=>[u+(d-u)*v,-.4+1.3*Math.sin(v*Math.PI)];if(i<2)e.p.set(i?d:u,-.55,0),x(e,i?.42:.5,i?.42:.5,.4),e.g=i?.15+.85*(l>.98?1:0):.6;else if(i<16){let v=i-2,S=p((v+.5)/14);e.p.set(S[0],S[1],0),x(e,.07,.07,.07),e.g=(v+.5)/14<l?.7:.2}else if(i===16){if(l<=.01||l>=.99){e.k=.001;return}let v=p(l);e.p.set(v[0],v[1],.08),x(e,.18,.18,.18),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.1,.5)*(1-_(a,.86,.94)),u=Math.abs(Math.sin(s*6))*.04*(l>.02&&l<.98?1:0);if(i===0)e.p.set(0,.05,-.1),x(e,.9,1,.5),e.g=.1;else if(i===1)e.p.set(0,-.25,.16),x(e,.26,.4,.04),e.g=.3+.5*(l>.98?1:0);else if(i===2)r(e,.3,.55,.3,1,.04,0),e.g=.4;else if(i===3)e.p.set(.44,.92+.02*Math.sin(s*3),0),x(e,.26,.15,.03),e.g=1;else if(i<8){let d=i-4,p=d<2?-1:1,v=d%2===0,S=p*(1.7-1.2*l);e.p.set(S,v?-.1+u:-.4+u,.2),x(e,v?.2:.26,v?.2:.42,.2),e.g=p<0?.55:.3}else if(i===8)r(e,-2,-.65,2,-.65,.04,0),e.g=.18;else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=d=>_(a,.1+d*.1,.22+d*.1),u=(d,p,v,S)=>{let T=[[-.12,.12],[.12,.12],[-.12,-.12],[.12,-.12]][S];d.p.set(p+T[0],v+T[1],.04),x(d,.16,.16,.06)};if(i<5){let d=i,p=-1.7+.9*d;e.p.set(p,0,0),x(e,.6,.6,.12),e.g=d===0?.3:.08}else if(i<25){let d=Math.floor((i-5)/4),p=(i-5)%4,v=d===0?1:l(d-1);if(v<=.01){e.k=.001;return}let S=-1.7+.9*d*v;u(e,S,0+.3*Math.sin(v*Math.PI)*(d?1:0),p),e.g=p===1?1:.5}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=[[-.55,.38],[.55,.38],[-.55,-.38],[.55,-.38]],u=Math.floor(a*4.4)%4,d=_(a,.55,.65)*(1-_(a,.88,.94));if(i<4)e.p.set(l[i][0],l[i][1],0),x(e,1,.68,.06),e.g=.08;else if(i<12){let p=Math.floor((i-4)/2),v=(i-4)%2===0;e.p.set(l[p][0],l[p][1]+(v?.08:-.2),.04),x(e,v?.2:.42,.2,.08),e.g=p===u?.7:.3}else if(i<16){let p=i-12,v=l[u],S=.52,T=.36;p===0?r(e,v[0]-S,v[1]+T,v[0]+S,v[1]+T,.05,.06):p===1?r(e,v[0]-S,v[1]-T,v[0]+S,v[1]-T,.05,.06):r(e,p===2?v[0]-S:v[0]+S,v[1]-T,p===2?v[0]-S:v[0]+S,v[1]+T,.05,.06),e.g=1}else if(i<19){if(d<=.01){e.k=.001;return}let p=1.55+.8*(1-d);i===16?(e.p.set(p,0,0),x(e,.5,.7,.04),e.g=.15):(e.p.set(p,.12-(i-17)*.2,.03),x(e,.32,.06,.02),e.g=.6)}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=I(a/.7)*10,u=Math.floor(i/20),d=i%20;if(u<10){let p=.26+u*.15,v=I(l-u);if(v<=.01){e.k=.001;return}let S=d/20*Math.PI*2,T=(d+1)/20*Math.PI*2,F=p*(.85+.15*v),W=Q=>1+.05*Math.sin(Q*3+u);r(e,Math.cos(S)*F*W(S),Math.sin(S)*F*W(S)*.95,Math.cos(T)*F*W(T),Math.sin(T)*F*W(T)*.95,.065+.025*(u===9?1:0),-u*.02),e.g=u===9?.4+.6*v:.2+.03*u}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.15,.45),u=_(a,.45,.55),d=1-l*(1-_(a,.85,.93)),p=[[-1.4,.7,.5],[1.3,.8,-.4],[-1.2,-.8,-.3],[1.4,-.6,.6]];if(i<4){let v=i,S=p[v][0]*d,T=-.3+v*.12+(p[v][1]-(-.3+v*.12))*d;e.p.set(S,T,v*.03),e.q.setFromAxisAngle(R.set(0,0,1),p[v][2]*d),x(e,1.1,.08,.75),e.g=v===3?.2+.8*u*(1-d):.15+.05*v}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=_(a,.15,.4)*(1-_(a,.8,.92)),u=[[-1.5,.7],[1.4,.8],[-1.3,-.8],[1.5,-.6],[0,1.1]];if(i<5){let d=u[i][0]*(1-l),p=u[i][1]*(1-l);e.p.set(d,p,0),e.q.setFromAxisAngle(R.set(0,0,1),(1-l)*(i-2)*.3),x(e,.45+.35*l,.45+.35*l,.4),e.g=l>.95?1:.18}else if(i<10){if(l>.9){e.k=.001;return}let d=u[i-5],p=u[(i-3)%5];r(e,d[0]*(1-l),d[1]*(1-l),p[0]*(1-l),p[1]*(1-l),.03,-.1),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=a*2%1,u=-1.8+1.2*_(l,0,.4)-1*_(l,.45,.72),d=l>.38&&l<.5;if(i===0)e.p.set(1.1,0,0),x(e,.95,1.2,.05),e.g=.1;else if(i<4)e.p.set(1.1,.35-(i-1)*.25,.04),x(e,.6,.07,.02),e.g=.45;else if(i===4)e.p.set(-.3,0,.05),e.q.setFromAxisAngle(R.set(0,0,1),.4),x(e,.14,1.4,.3),e.g=d?1:.8;else if(i===5){if(l>.8){e.k=.001;return}e.p.set(u,0,.05),e.q.setFromAxisAngle(J.set(0,1,0),s*5),x(e,.34,.34,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,c,l,u)=>{i.p.set((s+a)/2,(e+c)/2,u),i.q.setFromAxisAngle(R.set(0,0,1),Math.atan2(c-e,a-s)),x(i,Math.hypot(a-s,c-e)+l,l,l)},_=(i,s,e)=>G(I((i-s)/(e-s))),g=(i,s,e,a,c,l,u)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+c*d-l*p,e+c*p+l*d,u),i.q.setFromAxisAngle(R.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,c=1-G(I((a-.93)/.05));if(w.setFromEuler(ht.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,c<=.02){e.k=.001;return}let l=d=>_(a,.08+d*.17,.22+d*.17),u=_(a,.62,.7);if(i<3)e.p.set(0,.55-i*.55,-.04),x(e,2.4,.28,.06),e.g=.06;else if(i<6){let d=i-3,p=2.3*l(d);if(p<=.01){e.k=.001;return}e.p.set(-1.15+p/2,.55-d*.55,.02),x(e,p,.2,.08),e.g=l(d)>.98?.7:.35}else if(i===6){if(u<=.01){e.k=.001;return}e.p.set(1.38,-.55,.1),e.q.setFromAxisAngle(R.set(0,0,1),Math.PI/4+s*2),x(e,.16*u,.16*u,.1),e.g=1}else if(i<9){if(u<=.01||u>=.99){e.k=.001;return}let d=s*9+(i-7)*Math.PI;e.p.set(1.38+Math.cos(d)*.25,-.55+Math.sin(d)*.25,.1),x(e,.05,.05,.05),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(w),e.q.premultiply(w)}})(),(m,x,r)=>{r.p.set(0,0,0),r.q.identity(),r.k=.001,r.g=0},(m,x,r)=>{w.setFromEuler(ht.set(.12,-.35+Math.sin(x*.15)*.1,0)),r.q.copy(w),r.g=0;let _=(s,e,a)=>r.p.set(s,e,a).applyQuaternion(w),g=(s,e,a)=>{r.k=s,r.h=e/.3/s,r.d=a/.16/s},i=s=>r.q.copy(w).multiply(qt.setFromAxisAngle(j.set(0,1,0),-s));if(m<96){let s=Math.floor(m/8),e=m%8/8*q+s*.2,a=.62-s*.024,c=-1.45+s*.2;_(Math.cos(e)*a,c,Math.sin(e)*a),i(e+Math.PI/2),g(.46-s*.012,.19,.08),r.g=s===3||s===4||s===8||s===9?.55:.04;return}if(m<108){let s=m-96,e=s/12*q;_(Math.cos(e)*.36,1.08,Math.sin(e)*.36),i(e+Math.PI/2),g(.18,.28,.04),r.g=.85+.15*Math.sin(x*2+s);return}if(m<116){let s=m-108,e=s/8*q;_(Math.cos(e)*.26,1.34,Math.sin(e)*.26),i(e+Math.PI/2),r.q.multiply(qt.setFromAxisAngle(j.set(1,0,0),.6)),g(.24,.2,.05),r.g=.1;return}if(m<196){let s=m-116,e=s%16,a=Math.floor(s/16),c=x*.5,l=.45+e*.19,u=(a-2)*.045*l;_(Math.cos(c)*l-Math.sin(c)*u,1.08-e*.02,Math.sin(c)*l+Math.cos(c)*u),i(c),g(.15,.05+l*.03,.04),r.g=.55+.45*I(1-e/14)-Math.abs(a-2)*.12;return}if(m<232){let s=m-196,e=Math.floor(s/12),a=s%12/12*q+e*.26,c=.85+e*.38;_(Math.cos(a)*c,-1.6-e*.05,Math.sin(a)*c),i(a+Math.PI/2),g(.42+e*.1,.06,.3),r.g=.03;return}r.k=.001}],ae=Object.fromEntries([[9,["squareup","dominoes"]],[10,["meetroom","sorter","sources","inboxtray","parcel","cardfan","tagrail","escalate","snapbill","docquartet","socket","dunning","putoff","tonedial","masked","handkey","roundtable","pushback","upline","twostep","selfload","patchnote","slotbox","focusring","pagegate","fixblock","lockedrows","oddletter","haltcoin","gridpin","gentleprobe","threestages","tubecapsule","fewfields","onepath","spokes4","expiry","rightsboard","crumbs","strikelist","sweepbar","cornerseal","spiritlevel","gavel","newleaf","buildtrio","runtrio","officeblock","askbook","urgentflag","ticketflow","orbitcare","clipboardfill","paperplane","uaemap","bahrainmap","longarc","meetup","copyrow","callgrid","treerings","neatstack","merge5","nocoin","finishbar"]],[11,["openday","switches","directions","filesdeck","rebuild","askagain","grouppanel","relearn","sequence","ageshelf"]],[12,["move","switchtrack","keyring","quarantine","planboard","replydeck","datelist","keypile","twolane","paysteps"]],[13,["teamboard","lockboard"]],[14,["buildstages"]]].flatMap(([m,x])=>x.map(r=>[r,m]))),_t={p:new ot,q:new Ee,k:0,g:0,h:1,d:1},Ot=(m,x)=>(r,_,g,i)=>{let s=_/x%1,e=_-s*x,a=.915;if(s>a){m(r,e+a*x,g,i);return}m(r,_,g,i);let c=1-G(I(s/.4));g.k>=.01||c<.01||(_t.h=_t.d=1,m(r,e+a*x,_t,i),!(_t.k<.01)&&(g.p.copy(_t.p),g.q.copy(_t.q),g.h=_t.h,g.d=_t.d,g.k=_t.k*Math.sqrt(c),g.g=_t.g*c))},Gt=m=>(x,r,_,g)=>{m(x,r,_,g),_.k<.003&&(_.h=_.d=1)},$t={spin:0,warm:0,core:0,full:0,up:0},Nt=Object.fromEntries([["sevenrings",{pose:[.25,.3,0],bulk:.95}],["tower",{pose:[.42,.7,0],bulk:.92,spin:.09}],["report",{pose:[.3,.12,-.06],bulk:.95}],["lens",{pose:[-.12,.42,.04],bulk:.9}],["server",{pose:[.34,.2,-.16],bulk:.74}],["shield",{pose:[.12,.2,0],bulk:.95,spin:.1,warm:.8,core:1}],["loop",{pose:[.18,-.4,.1],bulk:.86}],["stair",{pose:[.36,.1,0],bulk:.88,spin:.12,warm:.5}],["rings",{pose:[.16,-.65,.1],bulk:.8}],["sea",{pose:[.05,0,0],bulk:1,full:1}],["tap",{pose:[.1,0,0],bulk:1.15}],["lookup",{pose:[.1,0,0],bulk:.96}],["reflow",{pose:[.12,-.3,0],bulk:.95}],["key",{pose:[.2,-.45,.5],bulk:.88}],["bridge",{pose:[.26,.6,0],bulk:.82,up:.055}],["bubble",{pose:[.08,-.42,.02],bulk:.8,up:.055}],["cells",{pose:[.12,-.42,.02],bulk:.92}],["piles",{pose:[.3,.4,0],bulk:.92}],["block",{pose:[.45,.6,0],bulk:.95,spin:.1}],["flow",{pose:[.18,-.35,0],bulk:.76}],["lock",{pose:[.12,.5,0],bulk:1}],["gulf",{pose:[-.74,-.1,0],bulk:1}],["icons",{pose:[.1,-.45,.04],bulk:.95}],["scale",{pose:[.14,.3,0],bulk:.86,spin:.08}],["waves",{pose:[.42,.2,0],bulk:.94}],["devices",{pose:[.5,.3,0],bulk:1,spin:.12}],["seal",{pose:[.18,-.38,.05],bulk:.86}],["double",{pose:[.3,.6,0],bulk:.95}],["fan",{pose:[.1,-.3,.02],bulk:.95}],["squareup",{pose:[.14,.42,0],bulk:1.25}],["mirror",{pose:[.06,-.22,0],bulk:.9}],["book",{pose:[.62,-.35,.05],bulk:1}],["watch",{pose:[.1,-.35,.03],bulk:.92}],["chart",{pose:[.25,.5,0],bulk:.95}],["ledger",{pose:[.16,.42,0],bulk:.95}],["spread",{pose:[.15,0,0],bulk:.92}],["meetroom",{pose:[.14,-.72,.02],bulk:.8}],["frame",{pose:[.12,-.4,.02],bulk:.95}],["sorter",{pose:[.1,.3,0],bulk:.95}],["proof",{pose:[.1,-.35,.02],bulk:.92}],["tree",{pose:[.1,-.3,0],bulk:.9}],["graph",{pose:[.1,-.35,0],bulk:.92}],["orb",{pose:[.2,.3,0],bulk:.95,spin:.06}],["sources",{pose:[.12,-.6,.02],bulk:.9}],["radar",{pose:[.55,.25,0],bulk:.95}],["helix",{pose:[.25,.5,0],bulk:.95}],["rack",{pose:[.12,-.5,0],bulk:.95}],["year",{pose:[.1,.35,.02],bulk:.92}],["globe",{pose:[.25,-.3,0],bulk:.92}],["box",{pose:[.5,-.6,0],bulk:.9}],["tunnel",{pose:[0,-.25,0],bulk:.95}],["envelope",{pose:[.12,-.35,.02],bulk:.95}],["sort",{pose:[.15,.45,0],bulk:.92}],["pigeon",{pose:[.12,-.4,0],bulk:.92}],["stream",{pose:[.25,.35,0],bulk:.92}],["drawer",{pose:[.3,-.55,0],bulk:.95}],["cloud",{pose:[.15,-.3,0],bulk:.95}],["apart",{pose:[.25,.4,0],bulk:.92}],["orbit",{pose:[.1,-.3,0],bulk:.9}],["grow",{pose:[.45,.6,0],bulk:.92}],["nest",{pose:[.1,-.3,0],bulk:.9}],["scan",{pose:[.1,-.35,.02],bulk:.95}],["gaps",{pose:[.15,.75,0],bulk:.9}],["layers",{pose:[.45,-.5,0],bulk:.92}],["findings",{pose:[.1,.35,0],bulk:.92}],["fence",{pose:[.5,-.3,0],bulk:.92}],["vault",{pose:[.12,-.4,.02],bulk:.92}],["twin",{pose:[.1,.3,0],bulk:.95}],["code",{pose:[.08,-.35,.03],bulk:.88}],["crowd",{pose:[.55,.3,0],bulk:.95}],["gate",{pose:[.12,-.55,0],bulk:.92}],["mend",{pose:[.1,-.3,0],bulk:.9}],["alarm",{pose:[.1,.35,.02],bulk:.95}],["dome",{pose:[.35,-.3,0],bulk:.92}],["purge",{pose:[.12,.45,0],bulk:.92}],["barrier",{pose:[.4,-.95,0],bulk:.9}],["compass",{pose:[.45,-.3,0],bulk:.92}],["tangle",{pose:[.15,.4,0],bulk:.92}],["process",{pose:[.1,-.3,0],bulk:.92}],["coins",{pose:[.25,.35,0],bulk:.92}],["sign",{pose:[.3,-.5,0],bulk:.92}],["kit",{pose:[.3,-.4,0],bulk:.92}],["funnel",{pose:[.1,.35,0],bulk:.92}],["quad",{pose:[.15,-.35,0],bulk:.92}],["expand",{pose:[.2,.4,0],bulk:.9}],["checklist",{pose:[.08,-.35,.02],bulk:.92}],["thread",{pose:[.08,-.35,.02],bulk:.88}],["flood",{pose:[.15,.3,0],bulk:.92}],["router",{pose:[.1,-.3,0],bulk:.98}],["hub",{pose:[.5,.3,0],bulk:.95}],["verified",{pose:[.05,-.3,0],bulk:.9}],["split",{pose:[.25,-.35,0],bulk:.92}],["hourglass",{pose:[.12,.3,0],bulk:.88}],["folder",{pose:[.3,-.45,0],bulk:1.15}],["payback",{pose:[.2,.25,0],bulk:1.12}],["scales",{pose:[.1,-.3,0],bulk:.9}],["gallery",{pose:[.12,-.2,0],bulk:.85}],["stamp",{pose:[.3,-.45,0],bulk:1.05}],["signal",{pose:[.2,-.3,0],bulk:.9}],["plane",{pose:[.15,.3,0],bulk:.9}],["pin",{pose:[.45,-.4,0],bulk:.95}],["monolith",{pose:[.1,0,0],bulk:.9}],["roots",{pose:[.12,0,0],bulk:.9}],["radiate",{pose:[.4,0,0],bulk:.95}],["constellation",{pose:[.1,0,0],bulk:1.15}],["pillars",{pose:[.15,0,0],bulk:.95}],["keyhole",{pose:[.05,0,0],bulk:.95}],["doorway",{pose:[.25,0,0],bulk:.95}],["lifebuoy",{pose:[0,0,0],bulk:.95}],["lure",{pose:[.2,0,0],bulk:1.18}],["crack",{pose:[.05,0,0],bulk:.95}],["safe",{pose:[.1,0,0],bulk:.95}],["jar",{pose:[.15,0,0],bulk:.95}],["scroll",{pose:[.1,0,0],bulk:.95}],["linktree",{pose:[.1,0,0],bulk:1.05}],["stack",{pose:[.1,0,0],bulk:.95}],["editor",{pose:[.1,0,0],bulk:.68}],["brandmark",{pose:[.1,0,0],bulk:.95}],["refund",{pose:[.32,-.35,0],bulk:.95,warm:.5}],["paystreams",{pose:[.1,0,0],bulk:.84}],["plugs",{pose:[.1,0,0],bulk:.88}],["dash",{pose:[.1,-.2,0],bulk:1.12}],["route",{pose:[.1,0,0],bulk:.86}],["carriages",{pose:[.1,0,0],bulk:.82}],["homephone",{pose:[.1,0,0],bulk:1.3}],["weeks",{pose:[.1,0,0],bulk:1.05}],["listing",{pose:[.1,0,0],bulk:.9}],["buildstages",{pose:[.1,0,0],bulk:1.3}],["openday",{pose:[.1,0,0],bulk:.8,up:.05}],["untangle",{pose:[.1,0,0],bulk:.9}],["switches",{pose:[.1,0,0],bulk:.9}],["inboxtray",{pose:[.1,0,0],bulk:.9}],["parcel",{pose:[.1,0,0],bulk:.9}],["sync",{pose:[.1,0,0],bulk:1.08}],["directions",{pose:[.1,0,0],bulk:.95}],["filesdeck",{pose:[.1,0,0],bulk:.9}],["rebuild",{pose:[.1,0,0],bulk:1}],["askagain",{pose:[.1,0,0],bulk:1.1}],["move",{pose:[.1,0,0],bulk:.8,up:.055}],["teamboard",{pose:[.1,0,0],bulk:1.1,up:.055}],["switchtrack",{pose:[.1,0,0],bulk:1.2,up:.055}],["lockboard",{pose:[.1,0,0],bulk:1.05,up:.055}],["keyring",{pose:[.1,0,0],bulk:1.4,up:.055}],["quarantine",{pose:[.1,0,0],bulk:1.2,up:.055}],["planboard",{pose:[.1,0,0],bulk:1.35,up:.055}],["replydeck",{pose:[.1,0,0],bulk:1.35,up:.055}],["cardfan",{pose:[.08,-.3,.02],bulk:1}],["dominoes",{pose:[.15,.3,0],bulk:1}],["tagrail",{pose:[.1,-.3,0],bulk:.95}],["escalate",{pose:[.12,.3,0],bulk:1.25}],["grouppanel",{pose:[.1,-.3,0],bulk:1}],["datelist",{pose:[.1,0,0],bulk:1.2,up:.055}],["snapbill",{pose:[.08,-.3,.02],bulk:1.15}],["keypile",{pose:[.15,.3,0],bulk:1}],["docquartet",{pose:[.1,-.3,0],bulk:.95}],["relearn",{pose:[.12,.3,0],bulk:1.25}],["socket",{pose:[.1,-.3,0],bulk:1}],["twolane",{pose:[.1,0,0],bulk:1.2,up:.055}],["dunning",{pose:[.08,-.3,.02],bulk:1.15}],["putoff",{pose:[.15,.3,0],bulk:1}],["sequence",{pose:[.1,-.3,0],bulk:.95}],["tonedial",{pose:[.12,.3,0],bulk:1}],["ageshelf",{pose:[.1,-.3,0],bulk:1}],["paysteps",{pose:[.1,0,0],bulk:1.2,up:.055}],["masked",{pose:[.08,-.3,.02],bulk:1.1}],["handkey",{pose:[.15,.3,0],bulk:1.35}],["roundtable",{pose:[.1,-.3,0],bulk:1.35}],["pushback",{pose:[.15,.3,0],bulk:1.35}],["upline",{pose:[.1,-.3,0],bulk:1.35}],["twostep",{pose:[.15,.3,0],bulk:1.35}],["selfload",{pose:[.1,-.3,0],bulk:1.35}],["patchnote",{pose:[.15,.3,0],bulk:1.35}],["slotbox",{pose:[.1,-.3,0],bulk:1.35}],["focusring",{pose:[.15,.3,0],bulk:1.35}],["pagegate",{pose:[.1,-.3,0],bulk:1.2}],["fixblock",{pose:[.15,.3,0],bulk:1.35}],["lockedrows",{pose:[.15,.3,0],bulk:1.35}],["oddletter",{pose:[.1,-.3,0],bulk:1.2}],["haltcoin",{pose:[.15,.3,0],bulk:1.35}],["gridpin",{pose:[.15,.3,0],bulk:1.35}],["gentleprobe",{pose:[.1,-.3,0],bulk:1.2}],["threestages",{pose:[.15,.3,0],bulk:1.2}],["tubecapsule",{pose:[.1,-.3,0],bulk:1.2}],["fewfields",{pose:[.15,.3,0],bulk:1.35}],["onepath",{pose:[.1,-.3,0],bulk:1.35}],["spokes4",{pose:[.15,.3,0],bulk:1.35}],["expiry",{pose:[.1,-.3,0],bulk:1.2}],["rightsboard",{pose:[.15,.3,0],bulk:1.35}],["crumbs",{pose:[.15,.3,0],bulk:1.35}],["strikelist",{pose:[.1,-.3,0],bulk:1.35}],["sweepbar",{pose:[.15,.3,0],bulk:1.2}],["cornerseal",{pose:[.15,.3,0],bulk:1.35}],["spiritlevel",{pose:[.1,-.3,0],bulk:1.2}],["gavel",{pose:[.15,.3,0],bulk:1.35}],["newleaf",{pose:[.1,-.3,0],bulk:1.35}],["buildtrio",{pose:[.15,.3,0],bulk:1.35}],["runtrio",{pose:[.1,-.3,0],bulk:1.35}],["officeblock",{pose:[.15,.3,0],bulk:1.35}],["askbook",{pose:[.1,-.3,0],bulk:1.35}],["urgentflag",{pose:[.15,.3,0],bulk:1.35}],["ticketflow",{pose:[.1,-.3,0],bulk:1.3,up:.055}],["orbitcare",{pose:[.1,-.3,0],bulk:1.35}],["clipboardfill",{pose:[.15,.3,0],bulk:1.35}],["paperplane",{pose:[.08,-.3,.02],bulk:1.15}],["uaemap",{pose:[.15,.3,0],bulk:1.25}],["bahrainmap",{pose:[.1,-.3,0],bulk:1.45}],["longarc",{pose:[.1,-.3,0],bulk:1.35}],["meetup",{pose:[.15,.3,0],bulk:1.35}],["copyrow",{pose:[.1,-.3,0],bulk:1.35}],["callgrid",{pose:[.15,.3,0],bulk:1.35}],["treerings",{pose:[.1,-.3,0],bulk:1.3}],["neatstack",{pose:[.1,-.3,0],bulk:1.35}],["merge5",{pose:[.15,.3,0],bulk:1.35}],["nocoin",{pose:[.15,.3,0],bulk:1.35}],["finishbar",{pose:[.15,.3,0],bulk:1.35}],["quiet",{pose:[0,0,0],bulk:1}],["beacon",{pose:[.12,-.3,0],bulk:.95}]].map(([m,x],r)=>[m,{...$t,...x,place:Gt(ae[m]?Ot(Wt[r],ae[m]):Wt[r])}])),w=new Ee,qt=new Ee,jt=new Ee,ht=new bn,Bt={p:new ot,q:new Ee,k:1,g:0,h:1,d:1,c:null,col:new Vt},te={p:new ot,q:new Ee,k:1,g:0,h:1,d:1,c:null,col:new Vt},Ue=new ot,we=new Vt,Re=new ki(new Hn(cl*.86,cl*.86,.05),new Li({color:"#ffffff",metalness:.9,roughness:.42}),Lr.length);Re.frustumCulled=Re.visible=!1;let Se=new Vt("#143168"),_n=new Vt("#ff9d2e").multiplyScalar(1.9);Lr.forEach((m,x)=>Re.setColorAt(x,we.copy(Se).multiplyScalar(.55+m.luck*.6).lerp(_n,m.light))),U.add(Re);let ke=-1,cn=m=>{Re.visible=m>.01,!(Math.abs(m-ke)<5e-4)&&(ke=m,Lr.forEach((x,r)=>{let _=G(I(m*2.6-x.far/5.6*1.3-x.luck*.3));Bt.q.setFromEuler(ht.set((x.luck-.5)*.3,(x.luck*7%1-.5)*.3,0)),Re.setMatrixAt(r,gt.compose(Bt.p.set(x.x,x.y,(_-1)*.8),Bt.q,Ue.setScalar(Math.max(1e-4,_))))}),Re.instanceMatrix.needsUpdate=!0)},hn=[...document.querySelectorAll(".places li")],rn=document.querySelector(".plinth"),at=(m,x)=>{m&&!Pt&&(m-=I(1-rn.getBoundingClientRect().top/At-.3)*4),hn.forEach((r,_)=>{let g=I(I(m)*4-3)*(_?I((x*5-(_-1)*.22-.5)*2):1);(g||r.style.opacity!=="0")&&(r.style.opacity=g),g&&(Bt.p.set(Ai[_].x,Ai[_].y,_?.2:.75).applyMatrix4(U.matrixWorld).project(o),r.style.transform=`translate(${(Bt.p.x+1)/2*mt}px,${(1-Bt.p.y)/2*At}px)`)})},Ze=new Ie(new An(26,20),new Fe({transparent:!0,depthWrite:!1,blending:Di,uniforms:{warm:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float warm;
        void main(){
          float l=pow(max(0.,1.-length(p)),2.);
          float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/255.;
          gl_FragColor=vec4(mix(vec3(.004,.022,.085),vec3(.03,.024,.05),warm)*l+grain,1.);
        }`}));Ze.position.z=-6,t.add(Ze);let ye=innerWidth<700?350:900,_e=new Float32Array(ye*3);for(let m=0;m<ye;m++){let x=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*9;_e[m*3]=Math.cos(x)*r,_e[m*3+1]=(Math.random()-.5)*16,_e[m*3+2]=Math.sin(x)*r}let Ut=new sr(new un().setAttribute("position",new gn(_e,3)),new gs({color:"#8fb0ee",size:.018,transparent:!0,opacity:.55,depthWrite:!1}));t.add(Ut);let Le=new Pe(1,1,{type:He,samples:4}),Qt=new zo(h,Le);Qt.addPass(new Ho(t,o));let se=new Is(new Kt(1,1),.14,.5,1.1);Qt.addPass(se),Qt.addPass(new Go);let $=(()=>{let r=[-.6,.2],_=3.2/16,g=2/12,i=.82,s=1.776,e=[1.72,-.06],a=.22,c=new Vt("#0b0d12"),l=new Vt("#15181e"),u=new Vt("#8c929c"),d=new Vt("#a3a9b2"),p=new Vt("#262b33"),v=new Ee().setFromAxisAngle(new ot(1,0,0),-1.25),S=new ot(r[0],r[1]-2/2-.11,0),T=Array.from({length:192},(Jt,Zt)=>Math.abs(Math.sin(Zt*91.7+3.1)*15731.743)%1),F=(Jt,Zt)=>G(I((Zt-.12-T[Jt]*.2)/.07)),W=(Jt,Zt,ie,ve)=>{Jt.k=Zt,Jt.h=ie/.3/Zt,Jt.d=ve/.16/Zt},Q=[],st=r[1]+2/2,rt=r[1]-2/2,lt=r[0]-3.2/2,dt=r[0]+3.2/2,St=.11;for(let Jt=0;Jt<16;Jt++)Q.push([lt+(Jt+.5)*_,st+St/2,0,_,St,.06,c,0]),Q.push([lt+(Jt+.5)*_,rt-St/2,0,_,St,.06,c,0]);for(let Jt=0;Jt<12;Jt++)Q.push([lt-St/2,st-(Jt+.5)*g,0,St,g,.06,c,0]),Q.push([dt+St/2,st-(Jt+.5)*g,0,St,g,.06,c,0]);for(let[Jt,Zt]of[[lt-St/2,st+St/2],[dt+St/2,st+St/2],[lt-St/2,rt-St/2],[dt+St/2,rt-St/2]])Q.push([Jt,Zt,0,St,St,.06,c,0]);let Ct=3.2+.3,Xt=1.3;for(let Jt=0;Jt<6;Jt++)for(let Zt=0;Zt<16;Zt++)Q.push([-1.5+(Zt+.5)*.1875,(Jt+.5)*.085+.1,.025,.165,.07,.03,l,1]);for(let Jt=0;Jt<4;Jt++)for(let Zt=0;Zt<9;Zt++){let ie=Jt>=2&&Zt>=3&&Zt<=5;Q.push([-Ct/2+(Zt+.5)*(Ct/9),(Jt+.5)*(Xt/4),-.02,Ct/9+.002,Xt/4+.002,.05,ie?d:u,1])}let me=(Jt,Zt,ie,ve)=>ve.set(Jt,-Zt,ie).applyQuaternion(v).add(S),de=Array.from({length:192},(Jt,Zt)=>Zt*67%192),be=new Vt,Qe=new Vt,Ce=new ot,Ns=(Jt,Zt)=>(ie,ve,De,qe)=>{Br(Jt,ie,De,qe),De.p.x*=Zt},Br=(Jt,Zt,ie,ve)=>{if(ie.q.identity(),ie.g=0,Zt<192){let qe=Zt%16,ue=Math.floor(Zt/16),Oe=F(Zt,ve),[Ri,Us,zr,Os,Wi,Qo,hi,Hr]=Q[de[Zt]];Ce.set(lt+(qe+.5)*_,st-(ue+.5)*g,.06),Hr?me(Ri,Us,zr,ie.p):ie.p.set(Ri,Us,zr),ie.p.lerpVectors(Ce,ie.p,Oe),ie.p.z+=Math.sin(Oe*Math.PI)*(.5+T[Zt]*.6),Hr&&Oe>0&&ie.q.slerpQuaternions(ie.q.identity(),v,Oe),W(ie,xe(_-.012,Os,Oe),xe(g-.012,Wi,Oe),xe(.05,Qo,Oe)),ie.c=be.copy(Jt[Zt]).lerp(Qe.copy(hi),Oe);return}let De=G(I((ve-.4)/.16));if(Zt===192){ie.p.set(r[0],r[1],-.045),W(ie,3.2+.26,2+.26,.04),ie.c=p;return}if(Zt===193){ie.p.set(e[0]+(1-De)*1.2,e[1],a),W(ie,(i+.09)*Math.max(.001,De),(s+.12)*Math.max(.001,De),.09),ie.c=c;return}ie.p.set(r[0],r[1],-.2),ie.k=.001},Yn=new Mi(new Uint8Array([0,0,0,255]),1,1);Yn.needsUpdate=!0;let ul=new Mi(new Uint8Array(T.flatMap(Jt=>[Math.round(Jt*255),0,0,255])),16,12);ul.needsUpdate=!0;let fl=(Jt,Zt,ie,ve)=>new Fe({transparent:!0,depthWrite:!1,uniforms:{t0:{value:Yn},t1:{value:Yn},t2:{value:Yn},lags:{value:ul},h:{value:new ot(1,0,0)},view:{value:Jt},scroll:{value:0},reveal:{value:1},alpha:{value:0},grid:{value:new Kt(...ve)},size:{value:new Kt(...Zt)},radius:{value:ie}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t0,t1,t2,lags;uniform vec3 h;uniform float view,scroll,reveal,alpha,radius;uniform vec2 grid,size;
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
        }`}),Xo=[];for(let Jt of document.querySelectorAll('[data-scene^="case-"]')){let Zt=Jt.dataset.scene,ie=Array.from({length:192},(ue,Oe)=>new Vt(`#${Jt.dataset.mosaic.slice(Oe*6,Oe*6+6)}`)),ve=Jt.classList.contains("right")?-1:1;Nt[Zt]={...$t,pose:[.14,-.42*ve,0],bulk:1.2,flip:!0,place:Gt(Ns(ie,ve))};let De=new Ie(new An(3.2,2),fl(2/3.2,[3.2,2],.008,[16,12]));De.position.set(r[0]*ve,r[1],.03);let qe=new Ie(new An(i,s),fl(s/i,[i,s],.08,[1,1]));for(let ue of[De,qe])ue.layers.set(1),ue.visible=!1,U.add(ue);Xo.push({el:Jt,shape:Nt[Zt],laptop:De,phone:qe,side:ve,asked:!1})}let fh=new Ee,dh=new ot(0,1,0);Nt.clientele={...$t,pose:[.32,0,0],bulk:1,full:1,flip:!0,place:Gt((Jt,Zt,ie)=>{let ve=Jt%80,De=Math.floor(Jt/80),qe=ve/80*Math.PI*2+Zt*.04*(De===1?-1:1),ue=3.3+De*.36;ie.p.set(Math.sin(qe)*ue,-2.05,Math.cos(qe)*ue-1.6),ie.q.copy(fh.setFromAxisAngle(dh,qe)),W(ie,.22,.035,.28),ie.g=Math.abs(Math.sin(Jt*12.9898)*43758.5453)%1>.88?1:0,ie.c=null})};let dl=(Jt,Zt)=>{let ie=new hr;Promise.all(Zt.split(" ").map(ve=>ie.loadAsync(ve))).then(ve=>{let De=Jt.uniforms,qe=[0,0,0];ve.slice(0,3).forEach((ue,Oe)=>{ue.colorSpace=Je,ue.anisotropy=h.capabilities.getMaxAnisotropy(),qe[Oe]=ue.image.height/ue.image.width,De[`t${Oe}`].value=ue}),De.h.value.set(...qe),Jt.userData.ready=!0},ve=>console.warn("A project picture did not load.",ve))},Ds=new ki(Z,new Fn({colorWrite:!1}),B);Ds.instanceMatrix=K.instanceMatrix,Ds.frustumCulled=!1,Ds.layers.set(1),Ds.renderOrder=-1,U.add(Ds);let Yo=!1,ph=(Jt,Zt,ie,ve,De)=>{Yo=!1;for(let ue of Xo){let Oe=(Jt===ue.shape?1-ie:0)+(Zt===ue.shape?ie:0),Ri=Jt===ue.shape?ve:De,Us=tt.indexOf(ue.el);!ue.asked&&Us>=0&&Math.abs(Us-ne)<1.6&&(ue.asked=!0,dl(ue.laptop.material,ue.el.dataset.desk),dl(ue.phone.material,ue.el.dataset.phone));let zr=G(I((Ri-.4)/.56)),Os=G(I((Ri-.4)/.16)),Wi=Jt===ue.shape&&Zt!==ue.shape?ie:0,Qo=Wi?Math.min(Ri,.39-.27*I(Wi*2.4)):Ri;for(let[hi,Hr,gh]of[[ue.laptop,Qo,1],[ue.phone,1,Os*(1-I(Wi*4))]]){let Vr=hi.material.uniforms,pl=hi.material.userData.ready?Math.min(1,(hi.material.userData.fade??0)+.04):0;hi.material.userData.fade=pl,Vr.alpha.value=(Wi?1:Oe)*gh*pl,Vr.reveal.value=Hr,Vr.scroll.value=zr,hi.visible=Vr.alpha.value>.002,Yo||=hi.visible}ue.phone.position.set((e[0]+(1-Os)*1.2)*ue.side,e[1],a+.05),ue.phone.scale.setScalar(Math.max(.001,Os))}let qe=Xo.reduce((ue,Oe)=>ue+((Jt===Oe.shape?1-ie:0)+(Zt===Oe.shape?ie:0))*(1-I(((Jt===Oe.shape?ve:De)-.12)/.27)),0);et.metalness=1-.72*I(qe),et.roughness=.17+.33*I(qe),Zo.enabled=Yo};class mh extends ln{constructor(){super(),this.needsSwap=!0,this.target=new Pe(1,1,{samples:4}),this.quad=new Wn(new Fe({uniforms:{base:{value:null},over:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D base,over;
            vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
            void main(){vec4 b=texture2D(base,v),o=texture2D(over,v);gl_FragColor=vec4(mix(b.rgb,srgb(o.rgb/max(o.a,1e-4)),o.a),1.);}`}))}setSize(Zt,ie){this.target.setSize(Zt,ie)}render(Zt,ie,ve){let De=t.background,qe=Zt.getClearColor(new Vt),ue=Zt.getClearAlpha();t.background=null,o.layers.set(1),Zt.setRenderTarget(this.target),Zt.setClearColor(0,0),Zt.clear(),Zt.render(t,o),o.layers.set(0),t.background=De,Zt.setClearColor(qe,ue),this.quad.material.uniforms.base.value=ve.texture,this.quad.material.uniforms.over.value=this.target.texture,Zt.setRenderTarget(this.renderToScreen?null:ie),this.quad.render(Zt)}}let Zo=new mh;return Zo.enabled=!1,Qt.addPass(Zo),ph})(),z=[1,1.25,1.5,1.5,2],ut=[!1,!1,!1,!0,!0],wt=matchMedia("(orientation: landscape) and (max-height: 520px)"),mt=1,At=1,Pt=!0,xt=!1,yt=innerWidth*innerHeight>15e5?3:4,kt=()=>{mt=hl.clientWidth,At=hl.clientHeight,xt=mt<=900,Pt=mt>900||wt.matches;let m=I(devicePixelRatio,xt?1:1.5,xt?1.75:2),x=Math.max(1,Math.min(m,z[yt]));se.enabled=ut[yt],h.setPixelRatio(x),h.setSize(mt,At,!1),Qt.setPixelRatio(x),Qt.setSize(mt,At),o.aspect=mt/At,o.updateProjectionMatrix()};addEventListener("resize",kt),kt();let tt,vt,pt=[],Lt=[],It=()=>{tt=[...document.querySelectorAll("main:not([hidden]) [data-scene], .foot")],vt=tt.map(()=>0),pt=tt.map(()=>0),Lt=tt.map(()=>!1)};It();let Ft=()=>{let m=scrollY,x=0;return tt.forEach((r,_)=>{let g=r.offsetTop,i=g+r.offsetHeight-innerHeight;m>=g&&(x=_),vt[_]=I((m-g)/Math.max(1,i-g));let s=tt[_+1]?.offsetTop;s&&m>i&&m<s&&(x=_+G(I((m-i)/(s-i))))}),x},Ht={x:0,y:0,tx:0,ty:0};matchMedia("(pointer: fine)").matches&&addEventListener("pointermove",m=>{Ht.tx=m.clientX/innerWidth-.5,Ht.ty=m.clientY/innerHeight-.5});let ne=Ft(),Tt=[...vt],Yt=0,re=0,Dt=0,pe=performance.now(),Ne=pe;addEventListener("pagechange",()=>{It(),ne=Ft(),Tt=[...vt],Gi=!0});let xn=()=>({p:new ot,q:new Ee,k:0,g:0,h:1,d:1,col:new Vt}),Fs=(m,x)=>{m.p.copy(x.p),m.q.copy(x.q),m.k=x.k,m.g=x.g,m.h=x.h,m.d=x.d,m.col.copy(x.col)},Vi=Array.from({length:B},xn),Nr=Array.from({length:B},xn),$e={x:0,y:0,z:0,size:1,slide:0,rise:0,core:0,land:0},Dr=document.querySelector(".view"),yn={...$e},ze="",Gi=!1,Nn=1,Xn=0,Dn=new tn(32,1,.1,80),Ti=new ot,wn=new Map,wi=new Map,ks=m=>{if(wn.has(m))return wn.get(m);let x=Nt[m],r=xn(),_=x.spin?4:1,g=new bn,i=new Me;Dn.aspect=mt/At,Dn.position.set(0,.25,11.4),Dn.lookAt(0,0,0),Dn.updateProjectionMatrix(),Dn.updateMatrixWorld(),i.multiplyMatrices(Dn.projectionMatrix,Dn.matrixWorldInverse);let s=[.45,.9],e=s.map(()=>[]),a=Array.from({length:_},(p,v)=>new Me().makeRotationFromEuler(g.set(x.pose[0],x.pose[1]+v/_*q,x.pose[2]))),c=At/2/Math.tan(32/2*(Math.PI/180));for(let p of[.6,1])for(let v=0;v<12;v+=.5){let S=s.map(()=>({x0:1e9,x1:-1e9,y0:1e9,y1:-1e9}));for(let T=0;T<B;T++){if(r.h=r.d=1,x.place(T,v,r,p),r.k<.01)continue;let F=r.k*Math.sqrt(.25+.0225*r.h*r.h+.0064*r.d*r.d);for(let W of a){let{x:Q,y:st,z:rt}=Ti.copy(r.p).applyMatrix4(W);s.forEach((lt,dt)=>{Ti.set(Q*lt,st*lt+U.position.y,rt*lt).applyMatrix4(i);let St=S[dt],Ct=(Ti.x+1)/2*mt,Xt=(1-Ti.y)/2*At,me=F*lt*c/(11.4-rt*lt);St.x0=Math.min(St.x0,Ct-me),St.x1=Math.max(St.x1,Ct+me),St.y0=Math.min(St.y0,Xt-me),St.y1=Math.max(St.y1,Xt+me)})}}S.forEach((T,F)=>T.x1>T.x0&&e[F].push(T))}let l=(p,v,S)=>{let T=p.map(F=>F[v]).sort((F,W)=>F-W);return T[Math.round((S?.2:.8)*(T.length-1))]},u=e.map(p=>({x0:l(p,"x0",!0),x1:l(p,"x1"),y0:l(p,"y0",!0),y1:l(p,"y1")})),d={sizes:s,boxes:u};return wn.set(m,d),d},Ls=(m,x)=>{let r=(x-m.sizes[0])/(m.sizes[1]-m.sizes[0]),[_,g]=m.boxes;return{x0:xe(_.x0,g.x0,r),x1:xe(_.x1,g.x1,r),y0:xe(_.y0,g.y0,r),y1:xe(_.y1,g.y1,r)}},Ur=m=>{if(wi.has(m))return wi.get(m);let x=m.dataset.scene,r=Nt[x],_=m.querySelector(":scope > .hold"),g=null;if(r&&_&&!r.flip&&r!==Nt.gulf){let i=m.getBoundingClientRect().top,s=document.querySelector(".top").offsetHeight,e=At;for(let F of _.children){let W=F.getBoundingClientRect();W.height&&(e=Math.min(e,W.top-i))}let a=s+22,c=e-20,l=c-a,u=ks(x),[d,p]=u.boxes;if(!(d.x1>d.x0&&p.x1>p.x0&&l>0))return wi.set(m,null),null;let v=r.full?mt*3:mt-20,S=.6;for(let F=0;F<3;F++){let W=Ls(u,S);S*=Math.min(l*.92/(W.y1-W.y0),v/(W.x1-W.x0))}S=Math.min(S,r.bulk*1.1);let T=Ls(u,S);g={size:S,rise:((T.y0+T.y1)/2-(a+c)/2)/At,slide:r.full?0:(mt/2-(T.x0+T.x1)/2)/mt},Object.values(g).every(Number.isFinite)||(g=null)}return wi.set(m,g),g},Wo=()=>{if(Pt)return;let m=[...new Set(tt.map(r=>r.dataset.scene).filter(r=>Nt[r]&&!wn.has(r)))],x=()=>{let r=m.shift();r&&(ks(r),(window.requestIdleCallback??setTimeout)(x))};(window.requestIdleCallback??setTimeout)(x)},qi=()=>{wi.clear(),Wo()};addEventListener("resize",()=>{wn.clear(),qi()}),addEventListener("pagechange",qi),addEventListener("load",qi),document.fonts?.ready.then(qi);let Or=(m,x,r)=>{let _=document.documentElement.dataset.menu??"";(_!==ze||Gi)&&(_!==ze&&(Xn=Ei?.9:0),ze=_,Gi=!1,Vi.forEach((lt,dt)=>Fs(Nr[dt],lt)),yn={...$e},Nn=Ei?1:0),Nn=Math.min(1,Nn+r/1.1),Xn=Math.min(.9,Xn+r/2.2);let g=tt.length-1,i=Math.min(g,Math.floor(ne)),s=Math.min(g,i+1),e=ze?0:ne-i,a=G(e),c=Nt[ze||tt[i].dataset.scene],l=Nt[ze||tt[s].dataset.scene],u=ze?Xn:Tt[i],d=ze?0:Tt[s],p=(lt,dt)=>dt.full?0:lt.classList.contains("right")?-.22:.238,v=ze||Pt?0:xe(+(tt[i].dataset.tight??0),+(tt[s].dataset.tight??0),a),S=lt=>xe(c[lt],l[lt],a),T=lt=>G(I(Math.max(c[lt]&&1-e*1.6,l[lt]&&1-(1-e)*1.6)));for(let lt=0;lt<B;lt++){Bt.h=Bt.d=te.h=te.d=1,Bt.c=te.c=null,c.place(lt,Dt,Bt,u),Bt.col.copy(Bt.c??we.copy(it).lerp(ct,Bt.g));let dt=G(I(e*1.5-nt[lt]*.5));if(dt>0){l.place(lt,Dt,te,d),Bt.p.lerp(te.p,dt),Bt.q.slerp(te.q,dt),Bt.k=xe(Bt.k,te.k,dt),Bt.g=xe(Bt.g,te.g,dt),Bt.h=xe(Bt.h,te.h,dt),Bt.d=xe(Bt.d,te.d,dt),te.col.copy(te.c??we.copy(it).lerp(ct,te.g));let St=Math.sin(dt*Math.PI);c.flip&&l.flip&&!ze&&lt<192?(dt>=.5&&Bt.col.copy(te.col),Bt.p.z+=St*.35,Bt.q.multiply(w.setFromAxisAngle(J.set(0,1,0),dt*Math.PI))):(Bt.col.lerp(te.col,dt),Bt.p.multiplyScalar(1+St*(.12+nt[lt*7%B]*.4)),Bt.q.multiply(w.setFromAxisAngle(O.set(.6,.8,0),St*(nt[lt]-.5)*3)))}if(Nn<1){let St=G(I(Nn*1.5-nt[lt]*.5)),Ct=Nr[lt],Xt=Math.sin(St*Math.PI);Bt.p.lerpVectors(Ct.p,Bt.p,St).multiplyScalar(1+Xt*(.1+nt[lt*7%B]*.35)),Bt.q.copy(qt.copy(Ct.q).slerp(Bt.q,St)).multiply(w.setFromAxisAngle(O.set(.6,.8,0),Xt*(nt[lt]-.5)*2.5));for(let me of["k","g","h","d"])Bt[me]=xe(Ct[me],Bt[me],St);Bt.col.lerpColors(Ct.col,Bt.col,St)}if(Fs(Vi[lt],Bt),x<1){let St=1-G(I(x*1.5-nt[lt]*.5));Bt.p.multiplyScalar(1+St*(1.5+nt[lt]*4)),Bt.k*=1-St}K.setMatrixAt(lt,gt.compose(Bt.p,Bt.q,Ue.set(Bt.k,Bt.k*Bt.h,Bt.k*Bt.d))),K.setColorAt(lt,Bt.col)}K.instanceMatrix.needsUpdate=K.instanceColor.needsUpdate=!0,$(c,l,a,u,d);let F=lt=>xe(c.pose[lt],l.pose[lt],a),W=S("spin")*Dt,Q=ze&&xt?Dr.getBoundingClientRect():null,st={x:F(0),y:F(1)+W,z:F(2),size:Q?c.bulk*Math.min(Q.height*1.1,Q.width*1.05)/At:ze?c.bulk*Math.min(.74,.4*mt/At):xe(m,1,S("full"))*S("bulk")*(1-v*.3),slide:Q?(Q.left+Q.width/2)/mt-.5:ze?.325:Pt?xe(p(tt[i],c),p(tt[s],l),a):0,rise:Q?.5-(Q.top+Q.height/2)/At:Pt?0:xe(.22,.12,S("full"))+S("up")+v*.065,core:T("core"),land:ze?0:xe(+(c===Nt.gulf),+(l===Nt.gulf),a)};if(!ze&&!Pt){let lt=Ur(tt[i]),dt=Ur(tt[s]);if(lt||dt)for(let St of["size","rise","slide"])st[St]=xe(lt?lt[St]:st[St],dt?dt[St]:st[St],a)}if(st.land>0){let lt=I(1-rn.getBoundingClientRect().top/At),dt=At/6.54,St=Pt?Math.min(1.06,mt/1340/(At/810))*Math.min(1,(1-lt)*1.4):.7*mt/390/(At/844),Ct={size:St,slide:.45-2.5*dt*St/mt,rise:Pt?lt/2-.02:lt*.3-.12};for(let Xt in Ct)st[Xt]=xe(st[Xt],Ct[Xt],st.land)}yn.y+=Math.round((st.y-yn.y)/q)*q;let rt=G(Nn);Ze.material.uniforms.warm.value=xe(Ze.material.uniforms.warm.value,S("warm"),Ei?1:.12);for(let lt in st)$e[lt]=xe(yn[lt],st[lt],rt);Y.visible=$e.core>.01,Y.scale.setScalar(Math.max(.001,$e.core)*(1+Math.sin(Dt*1.6)*.03)),U.rotation.set($e.x+Ht.y*.22,$e.y+Ht.x*.45+Math.sin(Dt*.25)*.06,$e.z),U.scale.setScalar($e.size),o.setViewOffset(mt,At,-mt*$e.slide,At*$e.rise,mt,At),cn($e.land)},V=m=>{requestAnimationFrame(V);let x=m-pe,r=Math.min(.05,x/1e3);Nn<1?re=Yt=0:m-Ne>900&&x<400&&(re++,Yt+=x,re===20&&(yt>0&&Yt/re>21&&(yt=Math.max(0,yt-(Yt/re>34?2:1)),kt()),re=Yt=0)),pe=m,Ei||(Dt+=r);let _=Ft();tt.forEach((e,a)=>{if(!e.dataset.scene)return;let c=Math.abs(e.getBoundingClientRect().top);if(!e.dataset.scene.startsWith("case-")){if(!document.documentElement.classList.contains("snap")||e.classList.contains("tall"))return;c<innerHeight*.35?pt[a]=Ei?1:Math.min(1,pt[a]+r/2.2):c>innerHeight*.98&&(pt[a]=0),vt[a]=pt[a];return}c<innerHeight*.35?pt[a]=Ei?1:Math.min(1,Math.max(pt[a],.1)+r*(pt[a]<.4?.22:.11)):c>innerHeight*.98&&pt[a]>.4&&(pt[a]=.4),vt[a]=pt[a],Lt[a]||=pt[a]>.9,e.classList.toggle("read",Lt[a]),c<innerHeight*.6?e.classList.add("seen"):c>innerHeight*.98&&e.classList.remove("seen")});let g=Ei?1:1-Math.exp(-r*7);ne=xe(ne,_,g),vt.forEach((e,a)=>{Tt[a]=xe(Tt[a],e,g)}),Ht.x=xe(Ht.x,Ht.tx,g*.5),Ht.y=xe(Ht.y,Ht.ty,g*.5);let i=Ei?1:1-Math.pow(1-I((m-Ne)/2600),3),s=Pt?1:I(mt/430,.72,1.15)*.6;Or(s,i,r),Ut.rotation.y=Dt*.012+ne*.2,Ut.position.y=ne*.25,o.position.set(Ht.x*.6,.25-Ht.y*.5,xe(12.5,11.4,i)),o.lookAt(0,0,0),Re.visible&&(U.updateMatrixWorld(),o.updateMatrixWorld()),at($e.land,Tt[tt.length-1]),Qt.render(r)};requestAnimationFrame(V)}try{om()}catch(h){console.warn("3D is not available here; showing the plain page.",h),document.documentElement.classList.add("flat")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
