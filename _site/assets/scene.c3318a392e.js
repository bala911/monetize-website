(()=>{var Ll=0,M0=1,Nl=2;var mr=1,Dl=2,Rs=3,Ri=0,mn=1,xn=2,ui=0,Cs=1,Vi=2,_0=3,x0=4,Ul=5;var Gi=100,Ol=101,Bl=102,zl=103,Hl=104,Vl=200,Gl=201,ql=202,Wl=203,y0=204,v0=205,Xl=206,Yl=207,Zl=208,Ql=209,Jl=210,$l=211,Kl=212,jl=213,tc=214,fa=0,da=1,pa=2,ps=3,ma=4,ga=5,Ma=6,_a=7,S0=0,ec=1,nc=2,Zn=0,gr=1,Mr=2,_r=3,qi=4,xr=5,yr=6,vr=7;var b0=300,Wi=301,Ps=302,Va=303,Ga=304,xa=1e3,qn=1001,ya=1002,je=1003,ic=1004;var Sr=1005;var pn=1006,qa=1007;var fi=1008;var yn=1009,A0=1010,E0=1011,Is=1012,Wa=1013,Bn=1014,Pn=1015,Xe=1016,Xa=1017,Ya=1018,Xi=1020,T0=35902,w0=35899,R0=1021,C0=1022,zn=1023,oi=1026,di=1027,Za=1028,Qa=1029,Ci=1030,Ja=1031;var $a=1033,br=33776,Ar=33777,Er=33778,Tr=33779,Ka=35840,ja=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,wr=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,Mo=37816,_o=37817,xo=37818,yo=37819,vo=37820,So=37821,bo=36492,Ao=36494,Eo=36495,To=36283,wo=36284,Rr=36285,Ro=36286;var Js=2300,va=2301,ca=2302,c0=2303,h0=2400,u0=2401,f0=2402;var sc=3200;var Co=0,rc=1,pi="",rn="srgb",$s="srgb-linear",Ks="linear",ye="srgb";var ha=7680;var ac=519,oc=512,lc=513,cc=514,P0=515,hc=516,uc=517,I0=518,F0=519,fc=35044;var k0="300 es",Rn=2e3,ms=2001;function ih(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}function sh(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function gs(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function dc(){let c=gs("canvas");return c.style.display="block",c}var rl={},Ms=null;function L0(...c){let t="THREE."+c.shift();Ms?Ms("log",t,...c):console.log(t,...c)}function pc(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=c[1];n&&n.isStackTrace?c[0]+=" "+n.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function Kt(...c){c=pc(c);let t="THREE."+c.shift();if(Ms)Ms("warn",t,...c);else{let n=c[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...c)}}function ne(...c){c=pc(c);let t="THREE."+c.shift();if(Ms)Ms("error",t,...c);else{let n=c[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...c)}}function Ys(...c){let t=c.join(" ");t in rl||(rl[t]=!0,Kt(...c))}function mc(c,t,n){return new Promise(function(o,f){function m(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:f();break;case c.TIMEOUT_EXPIRED:setTimeout(m,n);break;default:o()}}setTimeout(m,n)})}var gc={[fa]:fa,[pa]:Ma,[ma]:ma,[ps]:ga,[da]:da,[Ma]:pa,[_a]:_a,[ga]:ps},Wn=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[t]===void 0&&(o[t]=[]),o[t].indexOf(n)===-1&&o[t].push(n)}hasEventListener(t,n){let o=this._listeners;return o===void 0?!1:o[t]!==void 0&&o[t].indexOf(n)!==-1}removeEventListener(t,n){let o=this._listeners;if(o===void 0)return;let f=o[t];if(f!==void 0){let m=f.indexOf(n);m!==-1&&f.splice(m,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let o=n[t.type];if(o!==void 0){t.target=this;let f=o.slice(0);for(let m=0,y=f.length;m<y;m++)f[m].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],al=1234567,Zs=Math.PI/180,_s=180/Math.PI;function Fs(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(on[c&255]+on[c>>8&255]+on[c>>16&255]+on[c>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[o&255]+on[o>>8&255]+on[o>>16&255]+on[o>>24&255]).toLowerCase()}function de(c,t,n){return Math.max(t,Math.min(n,c))}function N0(c,t){return(c%t+t)%t}function rh(c,t,n,o,f){return o+(c-t)*(f-o)/(n-t)}function ah(c,t,n){return c!==t?(n-c)/(t-c):0}function Qs(c,t,n){return(1-n)*c+n*t}function oh(c,t,n,o){return Qs(c,t,1-Math.exp(-n*o))}function lh(c,t=1){return t-Math.abs(N0(c,t*2)-t)}function ch(c,t,n){return c<=t?0:c>=n?1:(c=(c-t)/(n-t),c*c*(3-2*c))}function hh(c,t,n){return c<=t?0:c>=n?1:(c=(c-t)/(n-t),c*c*c*(c*(c*6-15)+10))}function uh(c,t){return c+Math.floor(Math.random()*(t-c+1))}function fh(c,t){return c+Math.random()*(t-c)}function dh(c){return c*(.5-Math.random())}function ph(c){c!==void 0&&(al=c);let t=al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mh(c){return c*Zs}function gh(c){return c*_s}function Mh(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function _h(c){return Math.pow(2,Math.ceil(Math.log(c)/Math.LN2))}function D0(c){return Math.pow(2,Math.floor(Math.log(c)/Math.LN2))}function xh(c,t,n,o,f){let m=Math.cos,y=Math.sin,b=m(n/2),T=y(n/2),E=m((t+o)/2),P=y((t+o)/2),N=m((t-o)/2),I=y((t-o)/2),k=m((o-t)/2),H=y((o-t)/2);switch(f){case"XYX":c.set(b*P,T*N,T*I,b*E);break;case"YZY":c.set(T*I,b*P,T*N,b*E);break;case"ZXZ":c.set(T*N,T*I,b*P,b*E);break;case"XZX":c.set(b*P,T*H,T*k,b*E);break;case"YXY":c.set(T*k,b*P,T*H,b*E);break;case"ZYZ":c.set(T*H,T*k,b*P,b*E);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+f)}}function U0(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mc(c,t){if(t.constructor===Float32Array)return c;let n=U0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/n,-1)}function _c(c,t){if(t.constructor===Float32Array)return c;let n=U0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*n)}var O0={DEG2RAD:Zs,RAD2DEG:_s,generateUUID:Fs,clamp:de,euclideanModulo:N0,mapLinear:rh,inverseLerp:ah,lerp:Qs,damp:oh,pingpong:lh,smoothstep:ch,smootherstep:hh,randInt:uh,randFloat:fh,randFloatSpread:dh,seededRandom:ph,degToRad:mh,radToDeg:gh,isPowerOfTwo:Mh,ceilPowerOfTwo:_h,floorPowerOfTwo:D0,setQuaternionFromProperEuler:xh,normalize:_c,denormalize:Mc},Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,o=this.y,f=t.elements;return this.x=f[0]*n+f[3]*o+f[6],this.y=f[1]*n+f[4]*o+f[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=de(this.x,t.x,n.x),this.y=de(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=de(this.x,t,n),this.y=de(this.y,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(de(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(de(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y;return n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let o=Math.cos(n),f=Math.sin(n),m=this.x-t.x,y=this.y-t.y;return this.x=m*o-y*f+t.x,this.y=m*f+y*o+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,n=0,o=0,f=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=o,this._w=f}static slerpFlat(t,n,o,f,m,y,b){let T=o[f+0],E=o[f+1],P=o[f+2],N=o[f+3],I=m[y+0],k=m[y+1],H=m[y+2],X=m[y+3];if(N!==X||T!==I||E!==k||P!==H){let D=T*I+E*k+P*H+N*X;D<0&&(I=-I,k=-k,H=-H,X=-X,D=-D);let L=1-b;if(D<.9995){let z=Math.acos(D),q=Math.sin(z);L=Math.sin(L*z)/q,b=Math.sin(b*z)/q,T=T*L+I*b,E=E*L+k*b,P=P*L+H*b,N=N*L+X*b}else{T=T*L+I*b,E=E*L+k*b,P=P*L+H*b,N=N*L+X*b;let z=1/Math.sqrt(T*T+E*E+P*P+N*N);T*=z,E*=z,P*=z,N*=z}}t[n]=T,t[n+1]=E,t[n+2]=P,t[n+3]=N}static multiplyQuaternionsFlat(t,n,o,f,m,y){let b=o[f],T=o[f+1],E=o[f+2],P=o[f+3],N=m[y],I=m[y+1],k=m[y+2],H=m[y+3];return t[n]=b*H+P*N+T*k-E*I,t[n+1]=T*H+P*I+E*N-b*k,t[n+2]=E*H+P*k+b*I-T*N,t[n+3]=P*H-b*N-T*I-E*k,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,o,f){return this._x=t,this._y=n,this._z=o,this._w=f,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let o=t._x,f=t._y,m=t._z,y=t._order,b=Math.cos,T=Math.sin,E=b(o/2),P=b(f/2),N=b(m/2),I=T(o/2),k=T(f/2),H=T(m/2);switch(y){case"XYZ":this._x=I*P*N+E*k*H,this._y=E*k*N-I*P*H,this._z=E*P*H+I*k*N,this._w=E*P*N-I*k*H;break;case"YXZ":this._x=I*P*N+E*k*H,this._y=E*k*N-I*P*H,this._z=E*P*H-I*k*N,this._w=E*P*N+I*k*H;break;case"ZXY":this._x=I*P*N-E*k*H,this._y=E*k*N+I*P*H,this._z=E*P*H+I*k*N,this._w=E*P*N-I*k*H;break;case"ZYX":this._x=I*P*N-E*k*H,this._y=E*k*N+I*P*H,this._z=E*P*H-I*k*N,this._w=E*P*N+I*k*H;break;case"YZX":this._x=I*P*N+E*k*H,this._y=E*k*N+I*P*H,this._z=E*P*H-I*k*N,this._w=E*P*N-I*k*H;break;case"XZY":this._x=I*P*N-E*k*H,this._y=E*k*N-I*P*H,this._z=E*P*H+I*k*N,this._w=E*P*N+I*k*H;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+y)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let o=n/2,f=Math.sin(o);return this._x=t.x*f,this._y=t.y*f,this._z=t.z*f,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,o=n[0],f=n[4],m=n[8],y=n[1],b=n[5],T=n[9],E=n[2],P=n[6],N=n[10],I=o+b+N;if(I>0){let k=.5/Math.sqrt(I+1);this._w=.25/k,this._x=(P-T)*k,this._y=(m-E)*k,this._z=(y-f)*k}else if(o>b&&o>N){let k=2*Math.sqrt(1+o-b-N);this._w=(P-T)/k,this._x=.25*k,this._y=(f+y)/k,this._z=(m+E)/k}else if(b>N){let k=2*Math.sqrt(1+b-o-N);this._w=(m-E)/k,this._x=(f+y)/k,this._y=.25*k,this._z=(T+P)/k}else{let k=2*Math.sqrt(1+N-o-b);this._w=(y-f)/k,this._x=(m+E)/k,this._y=(T+P)/k,this._z=.25*k}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let o=t.dot(n)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,n){let o=this.angleTo(t);if(o===0)return this;let f=Math.min(1,n/o);return this.slerp(t,f),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let o=t._x,f=t._y,m=t._z,y=t._w,b=n._x,T=n._y,E=n._z,P=n._w;return this._x=o*P+y*b+f*E-m*T,this._y=f*P+y*T+m*b-o*E,this._z=m*P+y*E+o*T-f*b,this._w=y*P-o*b-f*T-m*E,this._onChangeCallback(),this}slerp(t,n){let o=t._x,f=t._y,m=t._z,y=t._w,b=this.dot(t);b<0&&(o=-o,f=-f,m=-m,y=-y,b=-b);let T=1-n;if(b<.9995){let E=Math.acos(b),P=Math.sin(E);T=Math.sin(T*E)/P,n=Math.sin(n*E)/P,this._x=this._x*T+o*n,this._y=this._y*T+f*n,this._z=this._z*T+m*n,this._w=this._w*T+y*n,this._onChangeCallback()}else this._x=this._x*T+o*n,this._y=this._y*T+f*n,this._z=this._z*T+m*n,this._w=this._w*T+y*n,this.normalize();return this}slerpQuaternions(t,n,o){return this.copy(t).slerp(n,o)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),o=Math.random(),f=Math.sqrt(1-o),m=Math.sqrt(o);return this.set(f*Math.sin(t),f*Math.cos(t),m*Math.sin(n),m*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,o=0){this.x=t,this.y=n,this.z=o}set(t,n,o){return o===void 0&&(o=this.z),this.x=t,this.y=n,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ol.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ol.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,o=this.y,f=this.z,m=t.elements;return this.x=m[0]*n+m[3]*o+m[6]*f,this.y=m[1]*n+m[4]*o+m[7]*f,this.z=m[2]*n+m[5]*o+m[8]*f,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,o=this.y,f=this.z,m=t.elements,y=1/(m[3]*n+m[7]*o+m[11]*f+m[15]);return this.x=(m[0]*n+m[4]*o+m[8]*f+m[12])*y,this.y=(m[1]*n+m[5]*o+m[9]*f+m[13])*y,this.z=(m[2]*n+m[6]*o+m[10]*f+m[14])*y,this}applyQuaternion(t){let n=this.x,o=this.y,f=this.z,m=t.x,y=t.y,b=t.z,T=t.w,E=2*(y*f-b*o),P=2*(b*n-m*f),N=2*(m*o-y*n);return this.x=n+T*E+y*N-b*P,this.y=o+T*P+b*E-m*N,this.z=f+T*N+m*P-y*E,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,o=this.y,f=this.z,m=t.elements;return this.x=m[0]*n+m[4]*o+m[8]*f,this.y=m[1]*n+m[5]*o+m[9]*f,this.z=m[2]*n+m[6]*o+m[10]*f,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=de(this.x,t.x,n.x),this.y=de(this.y,t.y,n.y),this.z=de(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=de(this.x,t,n),this.y=de(this.y,t,n),this.z=de(this.z,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(de(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let o=t.x,f=t.y,m=t.z,y=n.x,b=n.y,T=n.z;return this.x=f*T-m*b,this.y=m*y-o*T,this.z=o*b-f*y,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let o=t.dot(this)/n;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(de(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y,f=this.z-t.z;return n*n+o*o+f*f}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,o){let f=Math.sin(n)*t;return this.x=f*Math.sin(o),this.y=Math.cos(n)*t,this.z=f*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,o){return this.x=t*Math.sin(n),this.y=o,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),f=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=o,this.z=f,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,o=Math.sqrt(1-n*n);return this.x=o*Math.cos(t),this.y=n,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new ot,ol=new Pe,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,n,o,f,m,y,b,T,E){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,o,f,m,y,b,T,E)}set(t,n,o,f,m,y,b,T,E){let P=this.elements;return P[0]=t,P[1]=f,P[2]=b,P[3]=n,P[4]=m,P[5]=T,P[6]=o,P[7]=y,P[8]=E,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],this}extractBasis(t,n,o){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,f=n.elements,m=this.elements,y=o[0],b=o[3],T=o[6],E=o[1],P=o[4],N=o[7],I=o[2],k=o[5],H=o[8],X=f[0],D=f[3],L=f[6],z=f[1],q=f[4],Z=f[7],nt=f[2],K=f[5],U=f[8];return m[0]=y*X+b*z+T*nt,m[3]=y*D+b*q+T*K,m[6]=y*L+b*Z+T*U,m[1]=E*X+P*z+N*nt,m[4]=E*D+P*q+N*K,m[7]=E*L+P*Z+N*U,m[2]=I*X+k*z+H*nt,m[5]=I*D+k*q+H*K,m[8]=I*L+k*Z+H*U,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[1],f=t[2],m=t[3],y=t[4],b=t[5],T=t[6],E=t[7],P=t[8];return n*y*P-n*b*E-o*m*P+o*b*T+f*m*E-f*y*T}invert(){let t=this.elements,n=t[0],o=t[1],f=t[2],m=t[3],y=t[4],b=t[5],T=t[6],E=t[7],P=t[8],N=P*y-b*E,I=b*T-P*m,k=E*m-y*T,H=n*N+o*I+f*k;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let X=1/H;return t[0]=N*X,t[1]=(f*E-P*o)*X,t[2]=(b*o-f*y)*X,t[3]=I*X,t[4]=(P*n-f*T)*X,t[5]=(f*m-b*n)*X,t[6]=k*X,t[7]=(o*T-E*n)*X,t[8]=(y*n-o*m)*X,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,o,f,m,y,b){let T=Math.cos(m),E=Math.sin(m);return this.set(o*T,o*E,-o*(T*y+E*b)+y+t,-f*E,f*T,-f*(-E*y+T*b)+b+n,0,0,1),this}scale(t,n){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qo.makeScale(t,n)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qo.makeRotation(-t)),this}translate(t,n){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qo.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,o,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,o=t.elements;for(let f=0;f<9;f++)if(n[f]!==o[f])return!1;return!0}fromArray(t,n=0){for(let o=0;o<9;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qo=new ie,ll=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yh(){let c={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(f,m,y){return this.enabled===!1||m===y||!m||!y||(this.spaces[m].transfer===ye&&(f.r=ai(f.r),f.g=ai(f.g),f.b=ai(f.b)),this.spaces[m].primaries!==this.spaces[y].primaries&&(f.applyMatrix3(this.spaces[m].toXYZ),f.applyMatrix3(this.spaces[y].fromXYZ)),this.spaces[y].transfer===ye&&(f.r=ds(f.r),f.g=ds(f.g),f.b=ds(f.b))),f},workingToColorSpace:function(f,m){return this.convert(f,this.workingColorSpace,m)},colorSpaceToWorking:function(f,m){return this.convert(f,m,this.workingColorSpace)},getPrimaries:function(f){return this.spaces[f].primaries},getTransfer:function(f){return f===pi?Ks:this.spaces[f].transfer},getToneMappingMode:function(f){return this.spaces[f].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(f,m=this.workingColorSpace){return f.fromArray(this.spaces[m].luminanceCoefficients)},define:function(f){Object.assign(this.spaces,f)},_getMatrix:function(f,m,y){return f.copy(this.spaces[y].fromXYZ).multiply(this.spaces[m].toXYZ)},_getDrawingBufferColorSpace:function(f){return this.spaces[f].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(f=this.workingColorSpace){return this.spaces[f].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],o=[.3127,.329];return c.define({[$s]:{primaries:t,whitePoint:o,transfer:Ks,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:o,transfer:ye,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),c}var le=yh();function ai(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function ds(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var Ki,Sa=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let o;if(t instanceof HTMLCanvasElement)o=t;else{Ki===void 0&&(Ki=gs("canvas")),Ki.width=t.width,Ki.height=t.height;let f=Ki.getContext("2d");t instanceof ImageData?f.putImageData(t,0,0):f.drawImage(t,0,0,t.width,t.height),o=Ki}return o.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=gs("canvas");n.width=t.width,n.height=t.height;let o=n.getContext("2d");o.drawImage(t,0,0,t.width,t.height);let f=o.getImageData(0,0,t.width,t.height),m=f.data;for(let y=0;y<m.length;y++)m[y]=ai(m[y]/255)*255;return o.putImageData(f,0,0),n}else if(t.data){let n=t.data.slice(0);for(let o=0;o<n.length;o++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[o]=Math.floor(ai(n[o]/255)*255):n[o]=ai(n[o]);return{data:n,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vh=0,xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let o={uuid:this.uuid,url:""},f=this.data;if(f!==null){let m;if(Array.isArray(f)){m=[];for(let y=0,b=f.length;y<b;y++)f[y].isDataTexture?m.push(Wo(f[y].image)):m.push(Wo(f[y]))}else m=Wo(f);o.url=m}return n||(t.images[this.uuid]=o),o}};function Wo(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?Sa.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Sh=0,Xo=new ot,cn=class c extends Wn{constructor(t=c.DEFAULT_IMAGE,n=c.DEFAULT_MAPPING,o=qn,f=qn,m=pn,y=fi,b=zn,T=yn,E=c.DEFAULT_ANISOTROPY,P=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Fs(),this.name="",this.source=new xs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=o,this.wrapT=f,this.magFilter=m,this.minFilter=y,this.anisotropy=E,this.format=b,this.internalFormat=null,this.type=T,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=P,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let o=t[n];if(o===void 0){Kt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let f=this[n];if(f===void 0){Kt(`Texture.setValues(): property '${n}' does not exist.`);continue}f&&o&&f.isVector2&&o.isVector2||f&&o&&f.isVector3&&o.isVector3||f&&o&&f.isMatrix3&&o.isMatrix3?f.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),n||(t.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==b0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=b0;cn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,o=0,f=1){this.x=t,this.y=n,this.z=o,this.w=f}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,o,f){return this.x=t,this.y=n,this.z=o,this.w=f,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,o=this.y,f=this.z,m=this.w,y=t.elements;return this.x=y[0]*n+y[4]*o+y[8]*f+y[12]*m,this.y=y[1]*n+y[5]*o+y[9]*f+y[13]*m,this.z=y[2]*n+y[6]*o+y[10]*f+y[14]*m,this.w=y[3]*n+y[7]*o+y[11]*f+y[15]*m,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,o,f,m,T=t.elements,E=T[0],P=T[4],N=T[8],I=T[1],k=T[5],H=T[9],X=T[2],D=T[6],L=T[10];if(Math.abs(P-I)<.01&&Math.abs(N-X)<.01&&Math.abs(H-D)<.01){if(Math.abs(P+I)<.1&&Math.abs(N+X)<.1&&Math.abs(H+D)<.1&&Math.abs(E+k+L-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let q=(E+1)/2,Z=(k+1)/2,nt=(L+1)/2,K=(P+I)/4,U=(N+X)/4,Y=(H+D)/4;return q>Z&&q>nt?q<.01?(o=0,f=.707106781,m=.707106781):(o=Math.sqrt(q),f=K/o,m=U/o):Z>nt?Z<.01?(o=.707106781,f=0,m=.707106781):(f=Math.sqrt(Z),o=K/f,m=Y/f):nt<.01?(o=.707106781,f=.707106781,m=0):(m=Math.sqrt(nt),o=U/m,f=Y/m),this.set(o,f,m,n),this}let z=Math.sqrt((D-H)*(D-H)+(N-X)*(N-X)+(I-P)*(I-P));return Math.abs(z)<.001&&(z=1),this.x=(D-H)/z,this.y=(N-X)/z,this.z=(I-P)/z,this.w=Math.acos((E+k+L-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=de(this.x,t.x,n.x),this.y=de(this.y,t.y,n.y),this.z=de(this.z,t.z,n.z),this.w=de(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=de(this.x,t,n),this.y=de(this.y,t,n),this.z=de(this.z,t,n),this.w=de(this.w,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(de(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this.w=t.w+(n.w-t.w)*o,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Wn{constructor(t=1,n=1,o={}){super(),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},o),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=o.depth,this.scissor=new Ce(0,0,t,n),this.scissorTest=!1,this.viewport=new Ce(0,0,t,n),this.textures=[];let f=o.count;for(let m=0;m<f;m++)this.textures[m]=new cn({width:t,height:n,depth:o.depth}),this.textures[m].isRenderTargetTexture=!0,this.textures[m].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,o=1){if(this.width!==t||this.height!==n||this.depth!==o){this.width=t,this.height=n,this.depth=o;for(let f=0,m=this.textures.length;f<m;f++)this.textures[f].image.width=t,this.textures[f].image.height=n,this.textures[f].image.depth=o,this.textures[f].isData3DTexture!==!0&&(this.textures[f].isArrayTexture=this.textures[f].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let f=Object.assign({},t.textures[n].image);this.textures[n].source=new xs(f)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends ba{constructor(t=1,n=1,o={}){super(t,n,o),this.isWebGLRenderTarget=!0}},js=class extends cn{constructor(t=null,n=1,o=1,f=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:o,depth:f},this.magFilter=je,this.minFilter=je,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends cn{constructor(t=null,n=1,o=1,f=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:o,depth:f},this.magFilter=je,this.minFilter=je,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class c{static{this.prototype.isMatrix4=!0}constructor(t,n,o,f,m,y,b,T,E,P,N,I,k,H,X,D){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,o,f,m,y,b,T,E,P,N,I,k,H,X,D)}set(t,n,o,f,m,y,b,T,E,P,N,I,k,H,X,D){let L=this.elements;return L[0]=t,L[4]=n,L[8]=o,L[12]=f,L[1]=m,L[5]=y,L[9]=b,L[13]=T,L[2]=E,L[6]=P,L[10]=N,L[14]=I,L[3]=k,L[7]=H,L[11]=X,L[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],n[9]=o[9],n[10]=o[10],n[11]=o[11],n[12]=o[12],n[13]=o[13],n[14]=o[14],n[15]=o[15],this}copyPosition(t){let n=this.elements,o=t.elements;return n[12]=o[12],n[13]=o[13],n[14]=o[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,o){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),o.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this)}makeBasis(t,n,o){return this.set(t.x,n.x,o.x,0,t.y,n.y,o.y,0,t.z,n.z,o.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,o=t.elements,f=1/ji.setFromMatrixColumn(t,0).length(),m=1/ji.setFromMatrixColumn(t,1).length(),y=1/ji.setFromMatrixColumn(t,2).length();return n[0]=o[0]*f,n[1]=o[1]*f,n[2]=o[2]*f,n[3]=0,n[4]=o[4]*m,n[5]=o[5]*m,n[6]=o[6]*m,n[7]=0,n[8]=o[8]*y,n[9]=o[9]*y,n[10]=o[10]*y,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,o=t.x,f=t.y,m=t.z,y=Math.cos(o),b=Math.sin(o),T=Math.cos(f),E=Math.sin(f),P=Math.cos(m),N=Math.sin(m);if(t.order==="XYZ"){let I=y*P,k=y*N,H=b*P,X=b*N;n[0]=T*P,n[4]=-T*N,n[8]=E,n[1]=k+H*E,n[5]=I-X*E,n[9]=-b*T,n[2]=X-I*E,n[6]=H+k*E,n[10]=y*T}else if(t.order==="YXZ"){let I=T*P,k=T*N,H=E*P,X=E*N;n[0]=I+X*b,n[4]=H*b-k,n[8]=y*E,n[1]=y*N,n[5]=y*P,n[9]=-b,n[2]=k*b-H,n[6]=X+I*b,n[10]=y*T}else if(t.order==="ZXY"){let I=T*P,k=T*N,H=E*P,X=E*N;n[0]=I-X*b,n[4]=-y*N,n[8]=H+k*b,n[1]=k+H*b,n[5]=y*P,n[9]=X-I*b,n[2]=-y*E,n[6]=b,n[10]=y*T}else if(t.order==="ZYX"){let I=y*P,k=y*N,H=b*P,X=b*N;n[0]=T*P,n[4]=H*E-k,n[8]=I*E+X,n[1]=T*N,n[5]=X*E+I,n[9]=k*E-H,n[2]=-E,n[6]=b*T,n[10]=y*T}else if(t.order==="YZX"){let I=y*T,k=y*E,H=b*T,X=b*E;n[0]=T*P,n[4]=X-I*N,n[8]=H*N+k,n[1]=N,n[5]=y*P,n[9]=-b*P,n[2]=-E*P,n[6]=k*N+H,n[10]=I-X*N}else if(t.order==="XZY"){let I=y*T,k=y*E,H=b*T,X=b*E;n[0]=T*P,n[4]=-N,n[8]=E*P,n[1]=I*N+X,n[5]=y*P,n[9]=k*N-H,n[2]=H*N-k,n[6]=b*P,n[10]=X*N+I}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bh,t,Ah)}lookAt(t,n,o){let f=this.elements;return vn.subVectors(t,n),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Mi.crossVectors(o,vn),Mi.lengthSq()===0&&(Math.abs(o.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Mi.crossVectors(o,vn)),Mi.normalize(),zr.crossVectors(vn,Mi),f[0]=Mi.x,f[4]=zr.x,f[8]=vn.x,f[1]=Mi.y,f[5]=zr.y,f[9]=vn.y,f[2]=Mi.z,f[6]=zr.z,f[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,f=n.elements,m=this.elements,y=o[0],b=o[4],T=o[8],E=o[12],P=o[1],N=o[5],I=o[9],k=o[13],H=o[2],X=o[6],D=o[10],L=o[14],z=o[3],q=o[7],Z=o[11],nt=o[15],K=f[0],U=f[4],Y=f[8],ht=f[12],rt=f[1],B=f[5],J=f[9],C=f[13],j=f[2],gt=f[6],ft=f[10],et=f[14],wt=f[3],_t=f[7],bt=f[11],At=f[15];return m[0]=y*K+b*rt+T*j+E*wt,m[4]=y*U+b*B+T*gt+E*_t,m[8]=y*Y+b*J+T*ft+E*bt,m[12]=y*ht+b*C+T*et+E*At,m[1]=P*K+N*rt+I*j+k*wt,m[5]=P*U+N*B+I*gt+k*_t,m[9]=P*Y+N*J+I*ft+k*bt,m[13]=P*ht+N*C+I*et+k*At,m[2]=H*K+X*rt+D*j+L*wt,m[6]=H*U+X*B+D*gt+L*_t,m[10]=H*Y+X*J+D*ft+L*bt,m[14]=H*ht+X*C+D*et+L*At,m[3]=z*K+q*rt+Z*j+nt*wt,m[7]=z*U+q*B+Z*gt+nt*_t,m[11]=z*Y+q*J+Z*ft+nt*bt,m[15]=z*ht+q*C+Z*et+nt*At,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[4],f=t[8],m=t[12],y=t[1],b=t[5],T=t[9],E=t[13],P=t[2],N=t[6],I=t[10],k=t[14],H=t[3],X=t[7],D=t[11],L=t[15],z=T*k-E*I,q=b*k-E*N,Z=b*I-T*N,nt=y*k-E*P,K=y*I-T*P,U=y*N-b*P;return n*(X*z-D*q+L*Z)-o*(H*z-D*nt+L*K)+f*(H*q-X*nt+L*U)-m*(H*Z-X*K+D*U)}determinantAffine(){let t=this.elements,n=t[0],o=t[4],f=t[8],m=t[1],y=t[5],b=t[9],T=t[2],E=t[6],P=t[10];return n*(y*P-b*E)-o*(m*P-b*T)+f*(m*E-y*T)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,o){let f=this.elements;return t.isVector3?(f[12]=t.x,f[13]=t.y,f[14]=t.z):(f[12]=t,f[13]=n,f[14]=o),this}invert(){let t=this.elements,n=t[0],o=t[1],f=t[2],m=t[3],y=t[4],b=t[5],T=t[6],E=t[7],P=t[8],N=t[9],I=t[10],k=t[11],H=t[12],X=t[13],D=t[14],L=t[15],z=n*b-o*y,q=n*T-f*y,Z=n*E-m*y,nt=o*T-f*b,K=o*E-m*b,U=f*E-m*T,Y=P*X-N*H,ht=P*D-I*H,rt=P*L-k*H,B=N*D-I*X,J=N*L-k*X,C=I*L-k*D,j=z*C-q*J+Z*B+nt*rt-K*ht+U*Y;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let gt=1/j;return t[0]=(b*C-T*J+E*B)*gt,t[1]=(f*J-o*C-m*B)*gt,t[2]=(X*U-D*K+L*nt)*gt,t[3]=(I*K-N*U-k*nt)*gt,t[4]=(T*rt-y*C-E*ht)*gt,t[5]=(n*C-f*rt+m*ht)*gt,t[6]=(D*Z-H*U-L*q)*gt,t[7]=(P*U-I*Z+k*q)*gt,t[8]=(y*J-b*rt+E*Y)*gt,t[9]=(o*rt-n*J-m*Y)*gt,t[10]=(H*K-X*Z+L*z)*gt,t[11]=(N*Z-P*K-k*z)*gt,t[12]=(b*ht-y*B-T*Y)*gt,t[13]=(n*B-o*ht+f*Y)*gt,t[14]=(X*q-H*nt-D*z)*gt,t[15]=(P*nt-N*q+I*z)*gt,this}scale(t){let n=this.elements,o=t.x,f=t.y,m=t.z;return n[0]*=o,n[4]*=f,n[8]*=m,n[1]*=o,n[5]*=f,n[9]*=m,n[2]*=o,n[6]*=f,n[10]*=m,n[3]*=o,n[7]*=f,n[11]*=m,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],f=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,o,f))}makeTranslation(t,n,o){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,o,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),o=Math.sin(t);return this.set(1,0,0,0,0,n,-o,0,0,o,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,0,o,0,0,1,0,0,-o,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,0,o,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let o=Math.cos(n),f=Math.sin(n),m=1-o,y=t.x,b=t.y,T=t.z,E=m*y,P=m*b;return this.set(E*y+o,E*b-f*T,E*T+f*b,0,E*b+f*T,P*b+o,P*T-f*y,0,E*T-f*b,P*T+f*y,m*T*T+o,0,0,0,0,1),this}makeScale(t,n,o){return this.set(t,0,0,0,0,n,0,0,0,0,o,0,0,0,0,1),this}makeShear(t,n,o,f,m,y){return this.set(1,o,m,0,t,1,y,0,n,f,1,0,0,0,0,1),this}compose(t,n,o){let f=this.elements,m=n._x,y=n._y,b=n._z,T=n._w,E=m+m,P=y+y,N=b+b,I=m*E,k=m*P,H=m*N,X=y*P,D=y*N,L=b*N,z=T*E,q=T*P,Z=T*N,nt=o.x,K=o.y,U=o.z;return f[0]=(1-(X+L))*nt,f[1]=(k+Z)*nt,f[2]=(H-q)*nt,f[3]=0,f[4]=(k-Z)*K,f[5]=(1-(I+L))*K,f[6]=(D+z)*K,f[7]=0,f[8]=(H+q)*U,f[9]=(D-z)*U,f[10]=(1-(I+X))*U,f[11]=0,f[12]=t.x,f[13]=t.y,f[14]=t.z,f[15]=1,this}decompose(t,n,o){let f=this.elements;t.x=f[12],t.y=f[13],t.z=f[14];let m=this.determinantAffine();if(m===0)return o.set(1,1,1),n.identity(),this;let y=ji.set(f[0],f[1],f[2]).length(),b=ji.set(f[4],f[5],f[6]).length(),T=ji.set(f[8],f[9],f[10]).length();m<0&&(y=-y),kn.copy(this);let E=1/y,P=1/b,N=1/T;return kn.elements[0]*=E,kn.elements[1]*=E,kn.elements[2]*=E,kn.elements[4]*=P,kn.elements[5]*=P,kn.elements[6]*=P,kn.elements[8]*=N,kn.elements[9]*=N,kn.elements[10]*=N,n.setFromRotationMatrix(kn),o.x=y,o.y=b,o.z=T,this}makePerspective(t,n,o,f,m,y,b=Rn,T=!1){let E=this.elements,P=2*m/(n-t),N=2*m/(o-f),I=(n+t)/(n-t),k=(o+f)/(o-f),H,X;if(T)H=m/(y-m),X=y*m/(y-m);else if(b===Rn)H=-(y+m)/(y-m),X=-2*y*m/(y-m);else if(b===ms)H=-y/(y-m),X=-y*m/(y-m);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+b);return E[0]=P,E[4]=0,E[8]=I,E[12]=0,E[1]=0,E[5]=N,E[9]=k,E[13]=0,E[2]=0,E[6]=0,E[10]=H,E[14]=X,E[3]=0,E[7]=0,E[11]=-1,E[15]=0,this}makeOrthographic(t,n,o,f,m,y,b=Rn,T=!1){let E=this.elements,P=2/(n-t),N=2/(o-f),I=-(n+t)/(n-t),k=-(o+f)/(o-f),H,X;if(T)H=1/(y-m),X=y/(y-m);else if(b===Rn)H=-2/(y-m),X=-(y+m)/(y-m);else if(b===ms)H=-1/(y-m),X=-m/(y-m);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+b);return E[0]=P,E[4]=0,E[8]=0,E[12]=I,E[1]=0,E[5]=N,E[9]=0,E[13]=k,E[2]=0,E[6]=0,E[10]=H,E[14]=X,E[3]=0,E[7]=0,E[11]=0,E[15]=1,this}equals(t){let n=this.elements,o=t.elements;for(let f=0;f<16;f++)if(n[f]!==o[f])return!1;return!0}fromArray(t,n=0){for(let o=0;o<16;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t[n+9]=o[9],t[n+10]=o[10],t[n+11]=o[11],t[n+12]=o[12],t[n+13]=o[13],t[n+14]=o[14],t[n+15]=o[15],t}},ji=new ot,kn=new Se,bh=new ot(0,0,0),Ah=new ot(1,1,1),Mi=new ot,zr=new ot,vn=new ot,hl=new Se,ul=new Pe,Un=class c{constructor(t=0,n=0,o=0,f=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=o,this._order=f}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,o,f=this._order){return this._x=t,this._y=n,this._z=o,this._order=f,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,o=!0){let f=t.elements,m=f[0],y=f[4],b=f[8],T=f[1],E=f[5],P=f[9],N=f[2],I=f[6],k=f[10];switch(n){case"XYZ":this._y=Math.asin(de(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(-P,k),this._z=Math.atan2(-y,m)):(this._x=Math.atan2(I,E),this._z=0);break;case"YXZ":this._x=Math.asin(-de(P,-1,1)),Math.abs(P)<.9999999?(this._y=Math.atan2(b,k),this._z=Math.atan2(T,E)):(this._y=Math.atan2(-N,m),this._z=0);break;case"ZXY":this._x=Math.asin(de(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-N,k),this._z=Math.atan2(-y,E)):(this._y=0,this._z=Math.atan2(T,m));break;case"ZYX":this._y=Math.asin(-de(N,-1,1)),Math.abs(N)<.9999999?(this._x=Math.atan2(I,k),this._z=Math.atan2(T,m)):(this._x=0,this._z=Math.atan2(-y,E));break;case"YZX":this._z=Math.asin(de(T,-1,1)),Math.abs(T)<.9999999?(this._x=Math.atan2(-P,E),this._y=Math.atan2(-N,m)):(this._x=0,this._y=Math.atan2(b,k));break;case"XZY":this._z=Math.asin(-de(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(I,E),this._y=Math.atan2(b,m)):(this._x=Math.atan2(-P,k),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,o===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,o){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,n,o)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eh=0,fl=new ot,ts=new Pe,ti=new Se,Hr=new ot,Hs=new ot,Th=new ot,wh=new Pe,dl=new ot(1,0,0),pl=new ot(0,1,0),ml=new ot(0,0,1),gl={type:"added"},Rh={type:"removed"},es={type:"childadded",child:null},Yo={type:"childremoved",child:null},hn=class c extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new ot,n=new Un,o=new Pe,f=new ot(1,1,1);function m(){o.setFromEuler(n,!1)}function y(){n.setFromQuaternion(o,void 0,!1)}n._onChange(m),o._onChange(y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:f},modelViewMatrix:{value:new Se},normalMatrix:{value:new ie}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ts.setFromAxisAngle(t,n),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,n){return ts.setFromAxisAngle(t,n),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,n){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,n,o){t.isVector3?Hr.copy(t):Hr.set(t,n,o);let f=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Hs,Hr,this.up):ti.lookAt(Hr,Hs,this.up),this.quaternion.setFromRotationMatrix(ti),f&&(ti.extractRotation(f.matrixWorld),ts.setFromRotationMatrix(ti),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),es.child=t,this.dispatchEvent(es),es.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Rh),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let o=0,f=this.children.length;o<f;o++){let y=this.children[o].getObjectByProperty(t,n);if(y!==void 0)return y}}getObjectsByProperty(t,n,o=[]){this[t]===n&&o.push(this);let f=this.children;for(let m=0,y=f.length;m<y;m++)f[m].getObjectsByProperty(t,n,o);return o}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let o=0,f=n.length;o<f;o++)n[o].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let o=0,f=n.length;o<f;o++)n[o].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,o=t.y,f=t.z,m=this.matrix.elements;m[12]+=n-m[0]*n-m[4]*o-m[8]*f,m[13]+=o-m[1]*n-m[5]*o-m[9]*f,m[14]+=f-m[2]*n-m[6]*o-m[10]*f}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let o=0,f=n.length;o<f;o++)n[o].updateMatrixWorld(t)}updateWorldMatrix(t,n,o=!1){let f=this.parent;if(t===!0&&f!==null&&f.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||o)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,o=!0),n===!0){let m=this.children;for(let y=0,b=m.length;y<b;y++)m[y].updateWorldMatrix(!1,!0,o)}}toJSON(t){let n=t===void 0||typeof t=="string",o={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let f={};f.uuid=this.uuid,f.type=this.type,f.name=this.name,f.castShadow=this.castShadow,f.receiveShadow=this.receiveShadow,f.visible=this.visible,f.frustumCulled=this.frustumCulled,f.renderOrder=this.renderOrder,f.static=this.static,f.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(f.userData=this.userData),f.layers=this.layers.mask,f.matrix=this.matrix.toArray(),f.up=this.up.toArray(),this.pivot!==null&&(f.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(f.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(f.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(f.type="InstancedMesh",f.count=this.count,f.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(f.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(f.type="BatchedMesh",f.perObjectFrustumCulled=this.perObjectFrustumCulled,f.sortObjects=this.sortObjects,f.drawRanges=this._drawRanges,f.reservedRanges=this._reservedRanges,f.geometryInfo=this._geometryInfo.map(b=>({...b,boundingBox:b.boundingBox?b.boundingBox.toJSON():void 0,boundingSphere:b.boundingSphere?b.boundingSphere.toJSON():void 0})),f.instanceInfo=this._instanceInfo.map(b=>({...b})),f.availableInstanceIds=this._availableInstanceIds.slice(),f.availableGeometryIds=this._availableGeometryIds.slice(),f.nextIndexStart=this._nextIndexStart,f.nextVertexStart=this._nextVertexStart,f.geometryCount=this._geometryCount,f.maxInstanceCount=this._maxInstanceCount,f.maxVertexCount=this._maxVertexCount,f.maxIndexCount=this._maxIndexCount,f.geometryInitialized=this._geometryInitialized,f.matricesTexture=this._matricesTexture.toJSON(t),f.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(f.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(f.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(f.boundingBox=this.boundingBox.toJSON()));function m(b,T){return b[T.uuid]===void 0&&(b[T.uuid]=T.toJSON(t)),T.uuid}if(this.isScene)this.background&&(this.background.isColor?f.background=this.background.toJSON():this.background.isTexture&&(f.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(f.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){f.geometry=m(t.geometries,this.geometry);let b=this.geometry.parameters;if(b!==void 0&&b.shapes!==void 0){let T=b.shapes;if(Array.isArray(T))for(let E=0,P=T.length;E<P;E++){let N=T[E];m(t.shapes,N)}else m(t.shapes,T)}}if(this.isSkinnedMesh&&(f.bindMode=this.bindMode,f.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(m(t.skeletons,this.skeleton),f.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let b=[];for(let T=0,E=this.material.length;T<E;T++)b.push(m(t.materials,this.material[T]));f.material=b}else f.material=m(t.materials,this.material);if(this.children.length>0){f.children=[];for(let b=0;b<this.children.length;b++)f.children.push(this.children[b].toJSON(t).object)}if(this.animations.length>0){f.animations=[];for(let b=0;b<this.animations.length;b++){let T=this.animations[b];f.animations.push(m(t.animations,T))}}if(n){let b=y(t.geometries),T=y(t.materials),E=y(t.textures),P=y(t.images),N=y(t.shapes),I=y(t.skeletons),k=y(t.animations),H=y(t.nodes);b.length>0&&(o.geometries=b),T.length>0&&(o.materials=T),E.length>0&&(o.textures=E),P.length>0&&(o.images=P),N.length>0&&(o.shapes=N),I.length>0&&(o.skeletons=I),k.length>0&&(o.animations=k),H.length>0&&(o.nodes=H)}return o.object=f,o;function y(b){let T=[];for(let E in b){let P=b[E];delete P.metadata,T.push(P)}return T}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let o=0;o<t.children.length;o++){let f=t.children[o];this.add(f.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new ot(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ch={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let o of t.hand.values())this._getHandJoint(n,o)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,o){let f=null,m=null,y=null,b=this._targetRay,T=this._grip,E=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(E&&t.hand){y=!0;for(let X of t.hand.values()){let D=n.getJointPose(X,o),L=this._getHandJoint(E,X);D!==null&&(L.matrix.fromArray(D.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.matrixWorldNeedsUpdate=!0,L.jointRadius=D.radius),L.visible=D!==null}let P=E.joints["index-finger-tip"],N=E.joints["thumb-tip"],I=P.position.distanceTo(N.position),k=.02,H=.005;E.inputState.pinching&&I>k+H?(E.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!E.inputState.pinching&&I<=k-H&&(E.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else T!==null&&t.gripSpace&&(m=n.getPose(t.gripSpace,o),m!==null&&(T.matrix.fromArray(m.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.matrixWorldNeedsUpdate=!0,m.linearVelocity?(T.hasLinearVelocity=!0,T.linearVelocity.copy(m.linearVelocity)):T.hasLinearVelocity=!1,m.angularVelocity?(T.hasAngularVelocity=!0,T.angularVelocity.copy(m.angularVelocity)):T.hasAngularVelocity=!1,T.eventsEnabled&&T.dispatchEvent({type:"gripUpdated",data:t,target:this})));b!==null&&(f=n.getPose(t.targetRaySpace,o),f===null&&m!==null&&(f=m),f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,f.linearVelocity?(b.hasLinearVelocity=!0,b.linearVelocity.copy(f.linearVelocity)):b.hasLinearVelocity=!1,f.angularVelocity?(b.hasAngularVelocity=!0,b.angularVelocity.copy(f.angularVelocity)):b.hasAngularVelocity=!1,this.dispatchEvent(Ch)))}return b!==null&&(b.visible=f!==null),T!==null&&(T.visible=m!==null),E!==null&&(E.visible=y!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let o=new ri;o.matrixAutoUpdate=!1,o.visible=!1,t.joints[n.jointName]=o,t.add(o)}return t.joints[n.jointName]}},xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Zo(c,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?c+(t-c)*6*n:n<1/2?t:n<2/3?c+(t-c)*6*(2/3-n):c}var Gt=class{constructor(t,n,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,o)}set(t,n,o){if(n===void 0&&o===void 0){let f=t;f&&f.isColor?this.copy(f):typeof f=="number"?this.setHex(f):typeof f=="string"&&this.setStyle(f)}else this.setRGB(t,n,o);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,n),this}setRGB(t,n,o,f=le.workingColorSpace){return this.r=t,this.g=n,this.b=o,le.colorSpaceToWorking(this,f),this}setHSL(t,n,o,f=le.workingColorSpace){if(t=N0(t,1),n=de(n,0,1),o=de(o,0,1),n===0)this.r=this.g=this.b=o;else{let m=o<=.5?o*(1+n):o+n-o*n,y=2*o-m;this.r=Zo(y,m,t+1/3),this.g=Zo(y,m,t),this.b=Zo(y,m,t-1/3)}return le.colorSpaceToWorking(this,f),this}setStyle(t,n=rn){function o(m){m!==void 0&&parseFloat(m)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let f;if(f=/^(\w+)\(([^\)]*)\)/.exec(t)){let m,y=f[1],b=f[2];switch(y){case"rgb":case"rgba":if(m=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setRGB(Math.min(255,parseInt(m[1],10))/255,Math.min(255,parseInt(m[2],10))/255,Math.min(255,parseInt(m[3],10))/255,n);if(m=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setRGB(Math.min(100,parseFloat(m[1]))/100,Math.min(100,parseFloat(m[2]))/100,Math.min(100,parseFloat(m[3]))/100,n);break;case"hsl":case"hsla":if(m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setHSL(parseFloat(m[1])/360,parseFloat(m[2])/100,parseFloat(m[3])/100,n);break;default:Kt("Color: Unknown color model "+t)}}else if(f=/^\#([A-Fa-f\d]+)$/.exec(t)){let m=f[1],y=m.length;if(y===3)return this.setRGB(parseInt(m.charAt(0),16)/15,parseInt(m.charAt(1),16)/15,parseInt(m.charAt(2),16)/15,n);if(y===6)return this.setHex(parseInt(m,16),n);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=rn){let o=xc[t.toLowerCase()];return o!==void 0?this.setHex(o,n):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return le.workingToColorSpace(ln.copy(this),t),Math.round(de(ln.r*255,0,255))*65536+Math.round(de(ln.g*255,0,255))*256+Math.round(de(ln.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=le.workingColorSpace){le.workingToColorSpace(ln.copy(this),n);let o=ln.r,f=ln.g,m=ln.b,y=Math.max(o,f,m),b=Math.min(o,f,m),T,E,P=(b+y)/2;if(b===y)T=0,E=0;else{let N=y-b;switch(E=P<=.5?N/(y+b):N/(2-y-b),y){case o:T=(f-m)/N+(f<m?6:0);break;case f:T=(m-o)/N+2;break;case m:T=(o-f)/N+4;break}T/=6}return t.h=T,t.s=E,t.l=P,t}getRGB(t,n=le.workingColorSpace){return le.workingToColorSpace(ln.copy(this),n),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=rn){le.workingToColorSpace(ln.copy(this),t);let n=ln.r,o=ln.g,f=ln.b;return t!==rn?`color(${t} ${n.toFixed(3)} ${o.toFixed(3)} ${f.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(o*255)},${Math.round(f*255)})`}offsetHSL(t,n,o){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+n,_i.l+o)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,o){return this.r=t.r+(n.r-t.r)*o,this.g=t.g+(n.g-t.g)*o,this.b=t.b+(n.b-t.b)*o,this}lerpHSL(t,n){this.getHSL(_i),t.getHSL(Vr);let o=Qs(_i.h,Vr.h,n),f=Qs(_i.s,Vr.s,n),m=Qs(_i.l,Vr.l,n);return this.setHSL(o,f,m),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,o=this.g,f=this.b,m=t.elements;return this.r=m[0]*n+m[3]*o+m[6]*f,this.g=m[1]*n+m[4]*o+m[7]*f,this.b=m[2]*n+m[5]*o+m[8]*f,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Gt;Gt.NAMES=xc;var er=class c{constructor(t,n=1,o=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=n,this.far=o}clone(){return new c(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ln=new ot,ei=new ot,Qo=new ot,ni=new ot,ns=new ot,is=new ot,Ml=new ot,Jo=new ot,$o=new ot,Ko=new ot,jo=new Ce,t0=new Ce,e0=new Ce,Si=class c{constructor(t=new ot,n=new ot,o=new ot){this.a=t,this.b=n,this.c=o}static getNormal(t,n,o,f){f.subVectors(o,n),Ln.subVectors(t,n),f.cross(Ln);let m=f.lengthSq();return m>0?f.multiplyScalar(1/Math.sqrt(m)):f.set(0,0,0)}static getBarycoord(t,n,o,f,m){Ln.subVectors(f,n),ei.subVectors(o,n),Qo.subVectors(t,n);let y=Ln.dot(Ln),b=Ln.dot(ei),T=Ln.dot(Qo),E=ei.dot(ei),P=ei.dot(Qo),N=y*E-b*b;if(N===0)return m.set(0,0,0),null;let I=1/N,k=(E*T-b*P)*I,H=(y*P-b*T)*I;return m.set(1-k-H,H,k)}static containsPoint(t,n,o,f){return this.getBarycoord(t,n,o,f,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,n,o,f,m,y,b,T){return this.getBarycoord(t,n,o,f,ni)===null?(T.x=0,T.y=0,"z"in T&&(T.z=0),"w"in T&&(T.w=0),null):(T.setScalar(0),T.addScaledVector(m,ni.x),T.addScaledVector(y,ni.y),T.addScaledVector(b,ni.z),T)}static getInterpolatedAttribute(t,n,o,f,m,y){return jo.setScalar(0),t0.setScalar(0),e0.setScalar(0),jo.fromBufferAttribute(t,n),t0.fromBufferAttribute(t,o),e0.fromBufferAttribute(t,f),y.setScalar(0),y.addScaledVector(jo,m.x),y.addScaledVector(t0,m.y),y.addScaledVector(e0,m.z),y}static isFrontFacing(t,n,o,f){return Ln.subVectors(o,n),ei.subVectors(t,n),Ln.cross(ei).dot(f)<0}set(t,n,o){return this.a.copy(t),this.b.copy(n),this.c.copy(o),this}setFromPointsAndIndices(t,n,o,f){return this.a.copy(t[n]),this.b.copy(t[o]),this.c.copy(t[f]),this}setFromAttributeAndIndices(t,n,o,f){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,o),this.c.fromBufferAttribute(t,f),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return c.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,o,f,m){return c.getInterpolation(t,this.a,this.b,this.c,n,o,f,m)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let o=this.a,f=this.b,m=this.c,y,b;ns.subVectors(f,o),is.subVectors(m,o),Jo.subVectors(t,o);let T=ns.dot(Jo),E=is.dot(Jo);if(T<=0&&E<=0)return n.copy(o);$o.subVectors(t,f);let P=ns.dot($o),N=is.dot($o);if(P>=0&&N<=P)return n.copy(f);let I=T*N-P*E;if(I<=0&&T>=0&&P<=0&&T-P>0)return y=T/(T-P),n.copy(o).addScaledVector(ns,y);Ko.subVectors(t,m);let k=ns.dot(Ko),H=is.dot(Ko);if(H>=0&&k<=H)return n.copy(m);let X=k*E-T*H;if(X<=0&&E>=0&&H<=0)return b=E/(E-H),n.copy(o).addScaledVector(is,b);let D=P*H-k*N;if(D<=0&&N-P>=0&&k-H>=0)return Ml.subVectors(m,f),b=(N-P)/(N-P+(k-H)),n.copy(f).addScaledVector(Ml,b);let L=1/(D+X+I);return y=X*L,b=I*L,n.copy(o).addScaledVector(ns,y).addScaledVector(is,b)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new ot(1/0,1/0,1/0),n=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n+=3)this.expandByPoint(Nn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,o=t.count;n<o;n++)this.expandByPoint(Nn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let o=Nn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(o),this.max.copy(t).add(o),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let o=t.geometry;if(o!==void 0){let m=o.getAttribute("position");if(n===!0&&m!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let y=0,b=m.count;y<b;y++)t.isMesh===!0?t.getVertexPosition(y,Nn):Nn.fromBufferAttribute(m,y),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),Gr.copy(o.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let f=t.children;for(let m=0,y=f.length;m<y;m++)this.expandByObject(f[m],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,o;return t.normal.x>0?(n=t.normal.x*this.min.x,o=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,o=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,o+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,o+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,o+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,o+=t.normal.z*this.min.z),n<=-t.constant&&o>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),qr.subVectors(this.max,Vs),ss.subVectors(t.a,Vs),rs.subVectors(t.b,Vs),as.subVectors(t.c,Vs),xi.subVectors(rs,ss),yi.subVectors(as,rs),Ni.subVectors(ss,as);let n=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Ni.z,Ni.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Ni.z,0,-Ni.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Ni.y,Ni.x,0];return!n0(n,ss,rs,as,qr)||(n=[1,0,0,0,1,0,0,0,1],!n0(n,ss,rs,as,qr))?!1:(Wr.crossVectors(xi,yi),n=[Wr.x,Wr.y,Wr.z],n0(n,ss,rs,as,qr))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Nn=new ot,Gr=new Xn,ss=new ot,rs=new ot,as=new ot,xi=new ot,yi=new ot,Ni=new ot,Vs=new ot,qr=new ot,Wr=new ot,Di=new ot;function n0(c,t,n,o,f){for(let m=0,y=c.length-3;m<=y;m+=3){Di.fromArray(c,m);let b=f.x*Math.abs(Di.x)+f.y*Math.abs(Di.y)+f.z*Math.abs(Di.z),T=t.dot(Di),E=n.dot(Di),P=o.dot(Di);if(Math.max(-Math.max(T,E,P),Math.min(T,E,P))>b)return!1}return!0}var Ge=new ot,Xr=new Jt,Ph=0,bn=class extends Wn{constructor(t,n,o=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ph++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=o,this.usage=fc,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?U0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,o){t*=this.itemSize,o*=n.itemSize;for(let f=0,m=this.itemSize;f<m;f++)this.array[t+f]=n.array[o+f];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,o=this.count;n<o;n++)Xr.fromBufferAttribute(this,n),Xr.applyMatrix3(t),this.setXY(n,Xr.x,Xr.y);else if(this.itemSize===3)for(let n=0,o=this.count;n<o;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,o=this.count;n<o;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,o=this.count;n<o;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,o=this.count;n<o;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let o=this.array[t*this.itemSize+n];return this.normalized&&(o=this._denormalize(o)),o}setComponent(t,n,o){return this.normalized&&(o=this._normalize(o)),this.array[t*this.itemSize+n]=o,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=o,this}setXYZ(t,n,o,f){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),f=this._normalize(f)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=f,this}setXYZW(t,n,o,f,m){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),f=this._normalize(f),m=this._normalize(m)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=f,this.array[t+3]=m,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):Mc(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):_c(t,this.array)}};var nr=class extends bn{constructor(t,n,o){super(new Uint16Array(t),n,o)}};var ir=class extends bn{constructor(t,n,o){super(new Uint32Array(t),n,o)}};var Ke=class extends bn{constructor(t,n,o){super(new Float32Array(t),n,o)}},Ih=new Xn,Gs=new ot,i0=new ot,li=class{constructor(t=new ot,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let o=this.center;n!==void 0?o.copy(n):Ih.setFromPoints(t).getCenter(o);let f=0;for(let m=0,y=t.length;m<y;m++)f=Math.max(f,o.distanceToSquared(t[m]));return this.radius=Math.sqrt(f),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let o=this.center.distanceToSquared(t);return n.copy(t),o>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let n=Gs.lengthSq();if(n>this.radius*this.radius){let o=Math.sqrt(n),f=(o-this.radius)*.5;this.center.addScaledVector(Gs,f/o),this.radius+=f}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(i0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(i0)),this.expandByPoint(Gs.copy(t.center).sub(i0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fh=0,wn=new Se,s0=new hn,os=new ot,Sn=new Xn,qs=new Xn,$e=new ot,_n=class c extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?ir:nr)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,o=0){this.groups.push({start:t,count:n,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let m=new ie().getNormalMatrix(t);o.applyNormalMatrix(m),o.needsUpdate=!0}let f=this.attributes.tangent;return f!==void 0&&(f.transformDirection(t),f.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,n,o){return wn.makeTranslation(t,n,o),this.applyMatrix4(wn),this}scale(t,n,o){return wn.makeScale(t,n,o),this.applyMatrix4(wn),this}lookAt(t){return s0.lookAt(t),s0.updateMatrix(),this.applyMatrix4(s0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let o=[];for(let f=0,m=t.length;f<m;f++){let y=t[f];o.push(y.x,y.y,y.z||0)}this.setAttribute("position",new Ke(o,3))}else{let o=Math.min(t.length,n.count);for(let f=0;f<o;f++){let m=t[f];n.setXYZ(f,m.x,m.y,m.z||0)}t.length>n.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let o=0,f=n.length;o<f;o++){let m=n[o];Sn.setFromBufferAttribute(m),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let o=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),n)for(let m=0,y=n.length;m<y;m++){let b=n[m];qs.setFromBufferAttribute(b),this.morphTargetsRelative?($e.addVectors(Sn.min,qs.min),Sn.expandByPoint($e),$e.addVectors(Sn.max,qs.max),Sn.expandByPoint($e)):(Sn.expandByPoint(qs.min),Sn.expandByPoint(qs.max))}Sn.getCenter(o);let f=0;for(let m=0,y=t.count;m<y;m++)$e.fromBufferAttribute(t,m),f=Math.max(f,o.distanceToSquared($e));if(n)for(let m=0,y=n.length;m<y;m++){let b=n[m],T=this.morphTargetsRelative;for(let E=0,P=b.count;E<P;E++)$e.fromBufferAttribute(b,E),T&&(os.fromBufferAttribute(t,E),$e.add(os)),f=Math.max(f,o.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(f),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=n.position,f=n.normal,m=n.uv,y=this.getAttribute("tangent");(y===void 0||y.count!==o.count)&&(y=new bn(new Float32Array(4*o.count),4),this.setAttribute("tangent",y));let b=[],T=[],E=new Uint8Array(o.count);for(let ht=0;ht<o.count;ht++)b[ht]=new ot,T[ht]=new ot;let P=new ot,N=new ot,I=new ot,k=new Jt,H=new Jt,X=new Jt,D=new ot,L=new ot;function z(ht,rt,B){E[ht]=E[rt]=E[B]=1,P.fromBufferAttribute(o,ht),N.fromBufferAttribute(o,rt),I.fromBufferAttribute(o,B),k.fromBufferAttribute(m,ht),H.fromBufferAttribute(m,rt),X.fromBufferAttribute(m,B),N.sub(P),I.sub(P),H.sub(k),X.sub(k);let J=1/(H.x*X.y-X.x*H.y);isFinite(J)&&(D.copy(N).multiplyScalar(X.y).addScaledVector(I,-H.y).multiplyScalar(J),L.copy(I).multiplyScalar(H.x).addScaledVector(N,-X.x).multiplyScalar(J),b[ht].add(D),b[rt].add(D),b[B].add(D),T[ht].add(L),T[rt].add(L),T[B].add(L))}let q=this.groups;q.length===0&&(q=[{start:0,count:t.count}]);for(let ht=0,rt=q.length;ht<rt;++ht){let B=q[ht],J=B.start,C=B.count;for(let j=J,gt=J+C;j<gt;j+=3)z(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let Z=new ot,nt=new ot,K=new ot,U=new ot;function Y(ht){K.fromBufferAttribute(f,ht),U.copy(K);let rt=b[ht];Z.copy(rt),Z.sub(K.multiplyScalar(K.dot(rt))).normalize(),nt.crossVectors(U,rt);let J=nt.dot(T[ht])<0?-1:1;y.setXYZW(ht,Z.x,Z.y,Z.z,J)}for(let ht=0,rt=o.count;ht<rt;++ht)E[ht]&&Y(ht);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let o=this.getAttribute("normal");if(o===void 0||o.count!==n.count)o=new bn(new Float32Array(n.count*3),3),this.setAttribute("normal",o);else for(let I=0,k=o.count;I<k;I++)o.setXYZ(I,0,0,0);let f=new ot,m=new ot,y=new ot,b=new ot,T=new ot,E=new ot,P=new ot,N=new ot;if(t)for(let I=0,k=t.count;I<k;I+=3){let H=t.getX(I+0),X=t.getX(I+1),D=t.getX(I+2);f.fromBufferAttribute(n,H),m.fromBufferAttribute(n,X),y.fromBufferAttribute(n,D),P.subVectors(y,m),N.subVectors(f,m),P.cross(N),b.fromBufferAttribute(o,H),T.fromBufferAttribute(o,X),E.fromBufferAttribute(o,D),b.add(P),T.add(P),E.add(P),o.setXYZ(H,b.x,b.y,b.z),o.setXYZ(X,T.x,T.y,T.z),o.setXYZ(D,E.x,E.y,E.z)}else for(let I=0,k=n.count;I<k;I+=3)f.fromBufferAttribute(n,I+0),m.fromBufferAttribute(n,I+1),y.fromBufferAttribute(n,I+2),P.subVectors(y,m),N.subVectors(f,m),P.cross(N),o.setXYZ(I+0,P.x,P.y,P.z),o.setXYZ(I+1,P.x,P.y,P.z),o.setXYZ(I+2,P.x,P.y,P.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,o=t.count;n<o;n++)$e.fromBufferAttribute(t,n),$e.normalize(),t.setXYZ(n,$e.x,$e.y,$e.z)}toNonIndexed(){function t(b,T){let E=b.array,P=b.itemSize,N=b.normalized,I=new E.constructor(T.length*P),k=0,H=0;for(let X=0,D=T.length;X<D;X++){b.isInterleavedBufferAttribute?k=T[X]*b.data.stride+b.offset:k=T[X]*P;for(let L=0;L<P;L++)I[H++]=E[k++]}return new bn(I,P,N)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new c,o=this.index.array,f=this.attributes;for(let b in f){let T=f[b],E=t(T,o);n.setAttribute(b,E)}let m=this.morphAttributes;for(let b in m){let T=[],E=m[b];for(let P=0,N=E.length;P<N;P++){let I=E[P],k=t(I,o);T.push(k)}n.morphAttributes[b]=T}n.morphTargetsRelative=this.morphTargetsRelative;let y=this.groups;for(let b=0,T=y.length;b<T;b++){let E=y[b];n.addGroup(E.start,E.count,E.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let T=this.parameters;for(let E in T)T[E]!==void 0&&(t[E]=T[E]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let o=this.attributes;for(let T in o){let E=o[T];t.data.attributes[T]=E.toJSON(t.data)}let f={},m=!1;for(let T in this.morphAttributes){let E=this.morphAttributes[T],P=[];for(let N=0,I=E.length;N<I;N++){let k=E[N];P.push(k.toJSON(t.data))}P.length>0&&(f[T]=P,m=!0)}m&&(t.data.morphAttributes=f,t.data.morphTargetsRelative=this.morphTargetsRelative);let y=this.groups;y.length>0&&(t.data.groups=JSON.parse(JSON.stringify(y)));let b=this.boundingSphere;return b!==null&&(t.data.boundingSphere=b.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let o=t.index;o!==null&&this.setIndex(o.clone());let f=t.attributes;for(let E in f){let P=f[E];this.setAttribute(E,P.clone(n))}let m=t.morphAttributes;for(let E in m){let P=[],N=m[E];for(let I=0,k=N.length;I<k;I++)P.push(N[I].clone(n));this.morphAttributes[E]=P}this.morphTargetsRelative=t.morphTargetsRelative;let y=t.groups;for(let E=0,P=y.length;E<P;E++){let N=y[E];this.addGroup(N.start,N.count,N.materialIndex)}let b=t.boundingBox;b!==null&&(this.boundingBox=b.clone());let T=t.boundingSphere;return T!==null&&(this.boundingSphere=T.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var r0=new ot,kh=new ot,Lh=new ie,Dn=class{constructor(t=new ot(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,o,f){return this.normal.set(t,n,o),this.constant=f,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,o){let f=r0.subVectors(o,n).cross(kh.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(f,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,o=!0){let f=t.delta(r0),m=this.normal.dot(f);if(m===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let y=-(t.start.dot(this.normal)+this.constant)/m;return o===!0&&(y<0||y>1)?null:n.copy(t.start).addScaledVector(f,y)}intersectsLine(t){let n=this.distanceToPoint(t.start),o=this.distanceToPoint(t.end);return n<0&&o>0||o<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let o=n||Lh.getNormalMatrix(t),f=this.coplanarPoint(r0).applyMatrix4(t),m=this.normal.applyMatrix3(o).normalize();return this.constant=-f.dot(m),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nh=0,ci=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Cs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=y0,this.blendDst=v0,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let o=t[n];if(o===void 0){Kt(`Material: parameter '${n}' has value of undefined.`);continue}let f=this[n];if(f===void 0){Kt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}f&&f.isColor?f.set(o):f&&f.isVector2&&o&&o.isVector2||f&&f.isEuler&&o&&o.isEuler||f&&f.isVector3&&o&&o.isVector3?f.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,o.blending=this.blending,o.side=this.side,o.shadowSide=this.shadowSide,o.vertexColors=this.vertexColors,o.opacity=this.opacity,o.transparent=this.transparent,o.blendSrc=this.blendSrc,o.blendDst=this.blendDst,o.blendEquation=this.blendEquation,o.blendSrcAlpha=this.blendSrcAlpha,o.blendDstAlpha=this.blendDstAlpha,o.blendEquationAlpha=this.blendEquationAlpha,o.blendColor=this.blendColor.getHex(),o.blendAlpha=this.blendAlpha,o.depthFunc=this.depthFunc,o.depthTest=this.depthTest,o.depthWrite=this.depthWrite,o.colorWrite=this.colorWrite,o.clipIntersection=this.clipIntersection,o.clipShadows=this.clipShadows,o.stencilWriteMask=this.stencilWriteMask,o.stencilFunc=this.stencilFunc,o.stencilRef=this.stencilRef,o.stencilFuncMask=this.stencilFuncMask,o.stencilFail=this.stencilFail,o.stencilZFail=this.stencilZFail,o.stencilZPass=this.stencilZPass,o.stencilWrite=this.stencilWrite,o.polygonOffset=this.polygonOffset,o.polygonOffsetFactor=this.polygonOffsetFactor,o.polygonOffsetUnits=this.polygonOffsetUnits,o.dithering=this.dithering,o.alphaTest=this.alphaTest,o.alphaHash=this.alphaHash,o.alphaToCoverage=this.alphaToCoverage,o.premultipliedAlpha=this.premultipliedAlpha,o.forceSinglePass=this.forceSinglePass,o.allowOverride=this.allowOverride,o.visible=this.visible,o.toneMapped=this.toneMapped,o.name=this.name,this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(o.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(o.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(o.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(o.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(t).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(t).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(t).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(t).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(t).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(o.clippingPlanes=this.clippingPlanes.map(m=>m.toJSON())),this.rotation!==void 0&&(o.rotation=this.rotation),this.depthPacking!==void 0&&(o.depthPacking=this.depthPacking),this.linewidth!==void 0&&(o.linewidth=this.linewidth),this.linecap!==void 0&&(o.linecap=this.linecap),this.linejoin!==void 0&&(o.linejoin=this.linejoin),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.wireframe!==void 0&&(o.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(o.flatShading=this.flatShading),this.fog!==void 0&&(o.fog=this.fog),Object.keys(this.userData).length>0&&(o.userData=this.userData);function f(m){let y=[];for(let b in m){let T=m[b];delete T.metadata,y.push(T)}return y}if(n){let m=f(t.textures),y=f(t.images);m.length>0&&(o.textures=m),y.length>0&&(o.images=y)}return o}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(o=>new Dn().fromJSON(o))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let o=t.normalScale;Array.isArray(o)===!1&&(o=[o,o]),this.normalScale=new Jt().fromArray(o)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,o=null;if(n!==null){let f=n.length;o=new Array(f);for(let m=0;m!==f;++m)o[m]=n[m].clone()}return this.clippingPlanes=o,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new ot,a0=new ot,Yr=new ot,Zr=new ot,sr=class{constructor(t=new ot,n=new ot(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let o=n.dot(this.direction);return o<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=si.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,n),si.distanceToSquared(t))}distanceSqToSegment(t,n,o,f){a0.copy(t).add(n).multiplyScalar(.5),Yr.copy(n).sub(t).normalize(),Zr.copy(this.origin).sub(a0);let m=t.distanceTo(n)*.5,y=-this.direction.dot(Yr),b=Zr.dot(this.direction),T=-Zr.dot(Yr),E=Zr.lengthSq(),P=Math.abs(1-y*y),N,I,k,H;if(P>0)if(N=y*T-b,I=y*b-T,H=m*P,N>=0)if(I>=-H)if(I<=H){let X=1/P;N*=X,I*=X,k=N*(N+y*I+2*b)+I*(y*N+I+2*T)+E}else I=m,N=Math.max(0,-(y*I+b)),k=-N*N+I*(I+2*T)+E;else I=-m,N=Math.max(0,-(y*I+b)),k=-N*N+I*(I+2*T)+E;else I<=-H?(N=Math.max(0,-(-y*m+b)),I=N>0?-m:Math.min(Math.max(-m,-T),m),k=-N*N+I*(I+2*T)+E):I<=H?(N=0,I=Math.min(Math.max(-m,-T),m),k=I*(I+2*T)+E):(N=Math.max(0,-(y*m+b)),I=N>0?m:Math.min(Math.max(-m,-T),m),k=-N*N+I*(I+2*T)+E);else I=y>0?-m:m,N=Math.max(0,-(y*I+b)),k=-N*N+I*(I+2*T)+E;return o&&o.copy(this.origin).addScaledVector(this.direction,N),f&&f.copy(a0).addScaledVector(Yr,I),k}intersectSphere(t,n){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let o=si.dot(this.direction),f=si.dot(si)-o*o,m=t.radius*t.radius;if(f>m)return null;let y=Math.sqrt(m-f),b=o-y,T=o+y;return T<0?null:b<0?this.at(T,n):this.at(b,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(t.normal)+t.constant)/n;return o>=0?o:null}intersectPlane(t,n){let o=this.distanceToPlane(t);return o===null?null:this.at(o,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let o,f,m,y,b,T,E=1/this.direction.x,P=1/this.direction.y,N=1/this.direction.z,I=this.origin;return E>=0?(o=(t.min.x-I.x)*E,f=(t.max.x-I.x)*E):(o=(t.max.x-I.x)*E,f=(t.min.x-I.x)*E),P>=0?(m=(t.min.y-I.y)*P,y=(t.max.y-I.y)*P):(m=(t.max.y-I.y)*P,y=(t.min.y-I.y)*P),o>y||m>f||((m>o||isNaN(o))&&(o=m),(y<f||isNaN(f))&&(f=y),N>=0?(b=(t.min.z-I.z)*N,T=(t.max.z-I.z)*N):(b=(t.max.z-I.z)*N,T=(t.min.z-I.z)*N),o>T||b>f)||((b>o||o!==o)&&(o=b),(T<f||f!==f)&&(f=T),f<0)?null:this.at(o>=0?o:f,n)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,n,o,f,m){let y=this.origin,b=this.direction,T=b.x,E=b.y,P=b.z,N=t.x-y.x,I=t.y-y.y,k=t.z-y.z,H=n.x-y.x,X=n.y-y.y,D=n.z-y.z,L=o.x-y.x,z=o.y-y.y,q=o.z-y.z,Z=Math.abs(T),nt=Math.abs(E),K=Math.abs(P),U,Y,ht,rt,B,J,C,j,gt,ft,et,wt;if(Z>=nt&&Z>=K?(ht=T,J=N,gt=H,wt=L,T>=0?(U=E,Y=P,rt=I,B=k,C=X,j=D,ft=z,et=q):(U=P,Y=E,rt=k,B=I,C=D,j=X,ft=q,et=z)):nt>=K?(ht=E,J=I,gt=X,wt=z,E>=0?(U=P,Y=T,rt=k,B=N,C=D,j=H,ft=q,et=L):(U=T,Y=P,rt=N,B=k,C=H,j=D,ft=L,et=q)):(ht=P,J=k,gt=D,wt=q,P>=0?(U=T,Y=E,rt=N,B=I,C=H,j=X,ft=L,et=z):(U=E,Y=T,rt=I,B=N,C=X,j=H,ft=z,et=L)),ht===0)return null;let _t=U/ht,bt=Y/ht,At=1/ht,Xt=rt-_t*J,te=B-bt*J,yt=C-_t*gt,Dt=j-bt*gt,R=ft-_t*wt,Rt=et-bt*wt,zt=R*Dt-Rt*yt,lt=Xt*Rt-te*R,Vt=yt*te-Dt*Xt;if(f){if(zt<0||lt<0||Vt<0)return null}else if((zt<0||lt<0||Vt<0)&&(zt>0||lt>0||Vt>0))return null;let qt=zt+lt+Vt;if(qt===0)return null;let ge=At*(zt*J+lt*gt+Vt*wt);return(qt>0?ge<0:ge>0)?null:this.at(ge/qt,m)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=S0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_l=new Se,Ui=new sr,Qr=new li,xl=new ot,Jr=new ot,$r=new ot,Kr=new ot,o0=new ot,jr=new ot,yl=new ot,ta=new ot,ke=class extends hn{constructor(t=new _n,n=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let f=n[o[0]];if(f!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let m=0,y=f.length;m<y;m++){let b=f[m].name||String(m);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=m}}}}getVertexPosition(t,n){let o=this.geometry,f=o.attributes.position,m=o.morphAttributes.position,y=o.morphTargetsRelative;n.fromBufferAttribute(f,t);let b=this.morphTargetInfluences;if(m&&b){jr.set(0,0,0);for(let T=0,E=m.length;T<E;T++){let P=b[T],N=m[T];P!==0&&(o0.fromBufferAttribute(N,t),y?jr.addScaledVector(o0,P):jr.addScaledVector(o0.sub(n),P))}n.add(jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,f=this.material,m=this.matrixWorld;f!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Qr.copy(o.boundingSphere),Qr.applyMatrix4(m),Ui.copy(t.ray).recast(t.near),!(Qr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Qr,xl)===null||Ui.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(_l.copy(m).invert(),Ui.copy(t.ray).applyMatrix4(_l),!(o.boundingBox!==null&&Ui.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(t,n,Ui)))}_computeIntersections(t,n,o){let f,m=this.geometry,y=this.material,b=m.index,T=m.attributes.position,E=m.attributes.uv,P=m.attributes.uv1,N=m.attributes.normal,I=m.groups,k=m.drawRange;if(b!==null)if(Array.isArray(y))for(let H=0,X=I.length;H<X;H++){let D=I[H],L=y[D.materialIndex],z=Math.max(D.start,k.start),q=Math.min(b.count,Math.min(D.start+D.count,k.start+k.count));for(let Z=z,nt=q;Z<nt;Z+=3){let K=b.getX(Z),U=b.getX(Z+1),Y=b.getX(Z+2);f=ea(this,L,t,o,E,P,N,K,U,Y),f&&(f.faceIndex=Math.floor(Z/3),f.face.materialIndex=D.materialIndex,n.push(f))}}else{let H=Math.max(0,k.start),X=Math.min(b.count,k.start+k.count);for(let D=H,L=X;D<L;D+=3){let z=b.getX(D),q=b.getX(D+1),Z=b.getX(D+2);f=ea(this,y,t,o,E,P,N,z,q,Z),f&&(f.faceIndex=Math.floor(D/3),n.push(f))}}else if(T!==void 0)if(Array.isArray(y))for(let H=0,X=I.length;H<X;H++){let D=I[H],L=y[D.materialIndex],z=Math.max(D.start,k.start),q=Math.min(T.count,Math.min(D.start+D.count,k.start+k.count));for(let Z=z,nt=q;Z<nt;Z+=3){let K=Z,U=Z+1,Y=Z+2;f=ea(this,L,t,o,E,P,N,K,U,Y),f&&(f.faceIndex=Math.floor(Z/3),f.face.materialIndex=D.materialIndex,n.push(f))}}else{let H=Math.max(0,k.start),X=Math.min(T.count,k.start+k.count);for(let D=H,L=X;D<L;D+=3){let z=D,q=D+1,Z=D+2;f=ea(this,y,t,o,E,P,N,z,q,Z),f&&(f.faceIndex=Math.floor(D/3),n.push(f))}}}};function Dh(c,t,n,o,f,m,y,b){let T;if(t.side===mn?T=o.intersectTriangle(y,m,f,!0,b):T=o.intersectTriangle(f,m,y,t.side===Ri,b),T===null)return null;ta.copy(b),ta.applyMatrix4(c.matrixWorld);let E=n.ray.origin.distanceTo(ta);return E<n.near||E>n.far?null:{distance:E,point:ta.clone(),object:c}}function ea(c,t,n,o,f,m,y,b,T,E){c.getVertexPosition(b,Jr),c.getVertexPosition(T,$r),c.getVertexPosition(E,Kr);let P=Dh(c,t,n,o,Jr,$r,Kr,yl);if(P){let N=new ot;Si.getBarycoord(yl,Jr,$r,Kr,N),f&&(P.uv=Si.getInterpolatedAttribute(f,b,T,E,N,new Jt)),m&&(P.uv1=Si.getInterpolatedAttribute(m,b,T,E,N,new Jt)),y&&(P.normal=Si.getInterpolatedAttribute(y,b,T,E,N,new ot),P.normal.dot(o.direction)>0&&P.normal.multiplyScalar(-1));let I={a:b,b:T,c:E,normal:new ot,materialIndex:0};Si.getNormal(Jr,$r,Kr,I.normal),P.face=I,P.barycoord=N}return P}var bi=class extends cn{constructor(t=null,n=1,o=1,f,m,y,b,T,E=je,P=je,N,I){super(null,y,b,T,E,P,f,m,N,I),this.isDataTexture=!0,this.image={data:t,width:n,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends bn{constructor(t,n,o,f=1){super(t,n,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=f}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new Se,vl=new Se,na=[],Sl=new Xn,Uh=new Se,Ws=new ke,Xs=new li,Bi=class extends ke{constructor(t,n,o){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(o*16),16),this.instanceColor=null,this.morphTexture=null,this.count=o,this.boundingBox=null,this.boundingSphere=null;for(let f=0;f<o;f++)this.setMatrixAt(f,Uh)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,ls),Sl.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Sl)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,ls),Xs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Xs)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let o=n.morphTargetInfluences,f=this.morphTexture.source.data.data,m=o.length+1,y=t*m+1;for(let b=0;b<o.length;b++)o[b]=f[y+b]}raycast(t,n){let o=this.matrixWorld,f=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(o),t.ray.intersectsSphere(Xs)!==!1))for(let m=0;m<f;m++){this.getMatrixAt(m,ls),vl.multiplyMatrices(o,ls),Ws.matrixWorld=vl,Ws.raycast(t,na);for(let y=0,b=na.length;y<b;y++){let T=na[y];T.instanceId=m,T.object=this,n.push(T)}na.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let o=n.morphTargetInfluences,f=o.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(f*this.count),f,this.count,Za,Pn));let m=this.morphTexture.source.data.data,y=0;for(let E=0;E<o.length;E++)y+=o[E];let b=this.geometry.morphTargetsRelative?1:1-y,T=f*t;return m[T]=b,m.set(o,T+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new li,Oh=new Jt(.5,.5),ia=new ot,Ai=class{constructor(t=new Dn,n=new Dn,o=new Dn,f=new Dn,m=new Dn,y=new Dn){this.planes=[t,n,o,f,m,y]}set(t,n,o,f,m,y){let b=this.planes;return b[0].copy(t),b[1].copy(n),b[2].copy(o),b[3].copy(f),b[4].copy(m),b[5].copy(y),this}copy(t){let n=this.planes;for(let o=0;o<6;o++)n[o].copy(t.planes[o]);return this}setFromProjectionMatrix(t,n=Rn,o=!1){let f=this.planes,m=t.elements,y=m[0],b=m[1],T=m[2],E=m[3],P=m[4],N=m[5],I=m[6],k=m[7],H=m[8],X=m[9],D=m[10],L=m[11],z=m[12],q=m[13],Z=m[14],nt=m[15];if(f[0].setComponents(E-y,k-P,L-H,nt-z).normalize(),f[1].setComponents(E+y,k+P,L+H,nt+z).normalize(),f[2].setComponents(E+b,k+N,L+X,nt+q).normalize(),f[3].setComponents(E-b,k-N,L-X,nt-q).normalize(),o)f[4].setComponents(T,I,D,Z).normalize(),f[5].setComponents(E-T,k-I,L-D,nt-Z).normalize();else if(f[4].setComponents(E-T,k-I,L-D,nt-Z).normalize(),n===Rn)f[5].setComponents(E+T,k+I,L+D,nt+Z).normalize();else if(n===ms)f[5].setComponents(T,I,D,Z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let n=Oh.distanceTo(t.center);return Oi.radius=.7071067811865476+n,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let n=this.planes,o=t.center,f=-t.radius;for(let m=0;m<6;m++)if(n[m].distanceToPoint(o)<f)return!1;return!0}intersectsBox(t){let n=this.planes;for(let o=0;o<6;o++){let f=n[o];if(ia.x=f.normal.x>0?t.max.x:t.min.x,ia.y=f.normal.y>0?t.max.y:t.min.y,ia.z=f.normal.z>0?t.max.z:t.min.z,f.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let o=0;o<6;o++)if(n[o].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bl=new Se,Ea=class c{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,o=this._frustums;for(let f=0;f<n.length;f++){let m=n[f];bl.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),o[f]===void 0&&(o[f]=new Ai),o[f].setFromProjectionMatrix(bl,m.coordinateSystem,m.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,o=t._frustums;for(let f=0;f<t._count;f++)n[f]===void 0&&(n[f]=new Ai),n[f].copy(o[f]);return this._count=t._count,this}clone(){return new c().copy(this)}};var Ss=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Al=new Se,d0=new sr,sa=new li,ra=new ot,ar=class extends hn{constructor(t=new _n,n=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,f=this.matrixWorld,m=t.params.Points.threshold,y=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),sa.copy(o.boundingSphere),sa.applyMatrix4(f),sa.radius+=m,t.ray.intersectsSphere(sa)===!1)return;Al.copy(f).invert(),d0.copy(t.ray).applyMatrix4(Al);let b=m/((this.scale.x+this.scale.y+this.scale.z)/3),T=b*b,E=o.index,N=o.attributes.position;if(E!==null){let I=Math.max(0,y.start),k=Math.min(E.count,y.start+y.count);for(let H=I,X=k;H<X;H++){let D=E.getX(H);ra.fromBufferAttribute(N,D),El(ra,D,T,f,t,n,this)}}else{let I=Math.max(0,y.start),k=Math.min(N.count,y.start+y.count);for(let H=I,X=k;H<X;H++)ra.fromBufferAttribute(N,H),El(ra,H,T,f,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let f=n[o[0]];if(f!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let m=0,y=f.length;m<y;m++){let b=f[m].name||String(m);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=m}}}}};function El(c,t,n,o,f,m,y){let b=d0.distanceSqToPoint(c);if(b<n){let T=new ot;d0.closestPointToPoint(c,T),T.applyMatrix4(o);let E=f.ray.origin.distanceTo(T);if(E<f.near||E>f.far)return;m.push({distance:E,distanceToRay:Math.sqrt(b),point:T,index:t,face:null,faceIndex:null,barycoord:null,object:y})}}var or=class extends cn{constructor(t=[],n=Wi,o,f,m,y,b,T,E,P){super(t,n,o,f,m,y,b,T,E,P),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends cn{constructor(t,n,o,f,m,y,b,T,E){super(t,n,o,f,m,y,b,T,E),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends cn{constructor(t,n,o=Bn,f,m,y,b=je,T=je,E,P=oi,N=1){if(P!==oi&&P!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let I={width:t,height:n,depth:N};super(I,f,m,y,b,T,P,o,E),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},lr=class extends hi{constructor(t,n=Bn,o=Wi,f,m,y=je,b=je,T,E=oi){let P={width:t,height:t,depth:1},N=[P,P,P,P,P,P];super(t,t,n,o,f,m,y,b,T,E),this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class c extends _n{constructor(t=1,n=1,o=1,f=1,m=1,y=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:o,widthSegments:f,heightSegments:m,depthSegments:y};let b=this;f=Math.floor(f),m=Math.floor(m),y=Math.floor(y);let T=[],E=[],P=[],N=[],I=0,k=0;H("z","y","x",-1,-1,o,n,t,y,m,0),H("z","y","x",1,-1,o,n,-t,y,m,1),H("x","z","y",1,1,t,o,n,f,y,2),H("x","z","y",1,-1,t,o,-n,f,y,3),H("x","y","z",1,-1,t,n,o,f,m,4),H("x","y","z",-1,-1,t,n,-o,f,m,5),this.setIndex(T),this.setAttribute("position",new Ke(E,3)),this.setAttribute("normal",new Ke(P,3)),this.setAttribute("uv",new Ke(N,2));function H(X,D,L,z,q,Z,nt,K,U,Y,ht){let rt=Z/U,B=nt/Y,J=Z/2,C=nt/2,j=K/2,gt=U+1,ft=Y+1,et=0,wt=0,_t=new ot;for(let bt=0;bt<ft;bt++){let At=bt*B-C;for(let Xt=0;Xt<gt;Xt++){let te=Xt*rt-J;_t[X]=te*z,_t[D]=At*q,_t[L]=j,E.push(_t.x,_t.y,_t.z),_t[X]=0,_t[D]=0,_t[L]=K>0?1:-1,P.push(_t.x,_t.y,_t.z),N.push(Xt/U),N.push(1-bt/Y),et+=1}}for(let bt=0;bt<Y;bt++)for(let At=0;At<U;At++){let Xt=I+At+gt*bt,te=I+At+gt*(bt+1),yt=I+(At+1)+gt*(bt+1),Dt=I+(At+1)+gt*bt;T.push(Xt,te,Dt),T.push(te,yt,Dt),wt+=6}b.addGroup(k,wt,ht),k+=wt,I+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ta=class c extends _n{constructor(t=[],n=[],o=1,f=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:o,detail:f};let m=[],y=[];b(f),E(o),P(),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(m.slice(),3)),this.setAttribute("uv",new Ke(y,2)),f===0?this.computeVertexNormals():this.normalizeNormals();function b(z){let q=new ot,Z=new ot,nt=new ot;for(let K=0;K<n.length;K+=3)k(n[K+0],q),k(n[K+1],Z),k(n[K+2],nt),T(q,Z,nt,z)}function T(z,q,Z,nt){let K=nt+1,U=[];for(let Y=0;Y<=K;Y++){U[Y]=[];let ht=z.clone().lerp(Z,Y/K),rt=q.clone().lerp(Z,Y/K),B=K-Y;for(let J=0;J<=B;J++)J===0&&Y===K?U[Y][J]=ht:U[Y][J]=ht.clone().lerp(rt,J/B)}for(let Y=0;Y<K;Y++)for(let ht=0;ht<2*(K-Y)-1;ht++){let rt=Math.floor(ht/2);ht%2===0?(I(U[Y][rt+1]),I(U[Y+1][rt]),I(U[Y][rt])):(I(U[Y][rt+1]),I(U[Y+1][rt+1]),I(U[Y+1][rt]))}}function E(z){let q=new ot;for(let Z=0;Z<m.length;Z+=3)q.x=m[Z+0],q.y=m[Z+1],q.z=m[Z+2],q.normalize().multiplyScalar(z),m[Z+0]=q.x,m[Z+1]=q.y,m[Z+2]=q.z}function P(){let z=new ot;for(let q=0;q<m.length;q+=3){z.x=m[q+0],z.y=m[q+1],z.z=m[q+2];let Z=D(z)/2/Math.PI+.5,nt=L(z)/Math.PI+.5;y.push(Z,1-nt)}H(),N()}function N(){for(let z=0;z<y.length;z+=6){let q=y[z+0],Z=y[z+2],nt=y[z+4],K=Math.max(q,Z,nt),U=Math.min(q,Z,nt);K>.9&&U<.1&&(q<.2&&(y[z+0]+=1),Z<.2&&(y[z+2]+=1),nt<.2&&(y[z+4]+=1))}}function I(z){m.push(z.x,z.y,z.z)}function k(z,q){let Z=z*3;q.x=t[Z+0],q.y=t[Z+1],q.z=t[Z+2]}function H(){let z=new ot,q=new ot,Z=new ot,nt=new ot,K=new Jt,U=new Jt,Y=new Jt;for(let ht=0,rt=0;ht<m.length;ht+=9,rt+=6){z.set(m[ht+0],m[ht+1],m[ht+2]),q.set(m[ht+3],m[ht+4],m[ht+5]),Z.set(m[ht+6],m[ht+7],m[ht+8]),K.set(y[rt+0],y[rt+1]),U.set(y[rt+2],y[rt+3]),Y.set(y[rt+4],y[rt+5]),nt.copy(z).add(q).add(Z).divideScalar(3);let B=D(nt);X(K,rt+0,z,B),X(U,rt+2,q,B),X(Y,rt+4,Z,B)}}function X(z,q,Z,nt){nt<0&&z.x===1&&(y[q]=z.x-1),Z.x===0&&Z.z===0&&(y[q]=nt/2/Math.PI+.5)}function D(z){return Math.atan2(z.z,-z.x)}function L(z){return Math.atan2(-z.y,Math.sqrt(z.x*z.x+z.z*z.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.vertices,t.indices,t.radius,t.detail)}};var hr=class c extends Ta{constructor(t=1,n=0){let o=(1+Math.sqrt(5))/2,f=[-1,o,0,1,o,0,-1,-o,0,1,-o,0,0,-1,o,0,1,o,0,-1,-o,0,1,-o,o,0,-1,o,0,1,-o,0,-1,-o,0,1],m=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(f,m,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new c(t.radius,t.detail)}};var Cn=class c extends _n{constructor(t=1,n=1,o=1,f=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:o,heightSegments:f};let m=t/2,y=n/2,b=Math.floor(o),T=Math.floor(f),E=b+1,P=T+1,N=t/b,I=n/T,k=[],H=[],X=[],D=[];for(let L=0;L<P;L++){let z=L*I-y;for(let q=0;q<E;q++){let Z=q*N-m;H.push(Z,-z,0),X.push(0,0,1),D.push(q/b),D.push(1-L/T)}}for(let L=0;L<T;L++)for(let z=0;z<b;z++){let q=z+E*L,Z=z+E*(L+1),nt=z+1+E*(L+1),K=z+1+E*L;k.push(q,Z,K),k.push(Z,nt,K)}this.setIndex(k),this.setAttribute("position",new Ke(H,3)),this.setAttribute("normal",new Ke(X,3)),this.setAttribute("uv",new Ke(D,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}};function Yi(c){let t={};for(let n in c){t[n]={};for(let o in c[n]){let f=c[n][o];if(Tl(f))f.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][o]=null):t[n][o]=f.clone();else if(Array.isArray(f))if(Tl(f[0])){let m=[];for(let y=0,b=f.length;y<b;y++)m[y]=f[y].clone();t[n][o]=m}else t[n][o]=f.slice();else t[n][o]=f}}return t}function un(c){let t={};for(let n=0;n<c.length;n++){let o=Yi(c[n]);for(let f in o)t[f]=o[f]}return t}function Tl(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function Bh(c){let t=[];for(let n=0;n<c.length;n++)t.push(c[n].clone());return t}function B0(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var mi={clone:Yi,merge:un},zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Bh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let f in this.uniforms){let y=this.uniforms[f].value;y&&y.isTexture?n.uniforms[f]={type:"t",value:y.toJSON(t).uuid}:y&&y.isColor?n.uniforms[f]={type:"c",value:y.getHex()}:y&&y.isVector2?n.uniforms[f]={type:"v2",value:y.toArray()}:y&&y.isVector3?n.uniforms[f]={type:"v3",value:y.toArray()}:y&&y.isVector4?n.uniforms[f]={type:"v4",value:y.toArray()}:y&&y.isMatrix3?n.uniforms[f]={type:"m3",value:y.toArray()}:y&&y.isMatrix4?n.uniforms[f]={type:"m4",value:y.toArray()}:n.uniforms[f]={value:y}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let o={};for(let f in this.extensions)this.extensions[f]===!0&&(o[f]=!0);return Object.keys(o).length>0&&(n.extensions=o),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let o in t.uniforms){let f=t.uniforms[o];switch(this.uniforms[o]={},f.type){case"t":this.uniforms[o].value=n[f.value]||null;break;case"c":this.uniforms[o].value=new Gt().setHex(f.value);break;case"v2":this.uniforms[o].value=new Jt().fromArray(f.value);break;case"v3":this.uniforms[o].value=new ot().fromArray(f.value);break;case"v4":this.uniforms[o].value=new Ce().fromArray(f.value);break;case"m3":this.uniforms[o].value=new ie().fromArray(f.value);break;case"m4":this.uniforms[o].value=new Se().fromArray(f.value);break;default:this.uniforms[o].value=f.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let o in t.extensions)this.extensions[o]=t.extensions[o];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},As=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zi=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wa=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cs(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function aa(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var Ei=class{constructor(t,n,o,f){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=f!==void 0?f:new n.constructor(o),this.sampleValues=n,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,o=this._cachedIndex,f=n[o],m=n[o-1];n:{t:{let y;e:{i:if(!(t<f)){for(let b=o+2;;){if(f===void 0){if(t<m)break i;return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===b)break;if(m=f,f=n[++o],t<f)break t}y=n.length;break e}if(!(t>=m)){let b=n[1];t<b&&(o=2,m=b);for(let T=o-2;;){if(m===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===T)break;if(f=m,m=n[--o-1],t>=m)break t}y=o,o=0;break e}break n}for(;o<y;){let b=o+y>>>1;t<n[b]?y=b:o=b+1}if(f=n[o],m=n[o-1],m===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(f===void 0)return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,m,f)}return this.interpolate_(o,m,t,f)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,o=this.sampleValues,f=this.valueSize,m=t*f;for(let y=0;y!==f;++y)n[y]=o[m+y];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends Ei{constructor(t,n,o,f){super(t,n,o,f),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:h0,endingEnd:h0}}intervalChanged_(t,n,o){let f=this.parameterPositions,m=t-2,y=t+1,b=f[m],T=f[y];if(b===void 0)switch(this.getSettings_().endingStart){case u0:m=t,b=2*n-o;break;case f0:m=f.length-2,b=n+f[m]-f[m+1];break;default:m=t,b=o}if(T===void 0)switch(this.getSettings_().endingEnd){case u0:y=t,T=2*o-n;break;case f0:y=1,T=o+f[1]-f[0];break;default:y=t-1,T=n}let E=(o-n)*.5,P=this.valueSize;this._weightPrev=E/(n-b),this._weightNext=E/(T-o),this._offsetPrev=m*P,this._offsetNext=y*P}interpolate_(t,n,o,f){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=this._offsetPrev,N=this._offsetNext,I=this._weightPrev,k=this._weightNext,H=(o-n)/(f-n),X=H*H,D=X*H,L=-I*D+2*I*X-I*H,z=(1+I)*D+(-1.5-2*I)*X+(-.5+I)*H+1,q=(-1-k)*D+(1.5+k)*X+.5*H,Z=k*D-k*X;for(let nt=0;nt!==b;++nt)m[nt]=L*y[P+nt]+z*y[E+nt]+q*y[T+nt]+Z*y[N+nt];return m}},Pa=class extends Ei{constructor(t,n,o,f){super(t,n,o,f)}interpolate_(t,n,o,f){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=(o-n)/(f-n),N=1-P;for(let I=0;I!==b;++I)m[I]=y[E+I]*N+y[T+I]*P;return m}},Ia=class extends Ei{constructor(t,n,o,f){super(t,n,o,f)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Ei{interpolate_(t,n,o,f){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=this.inTangents,N=this.outTangents;if(!P||!N){let H=(o-n)/(f-n),X=1-H;for(let D=0;D!==b;++D)m[D]=y[E+D]*X+y[T+D]*H;return m}let I=b*2,k=t-1;for(let H=0;H!==b;++H){let X=y[E+H],D=y[T+H],L=k*I+H*2,z=N[L],q=N[L+1],Z=t*I+H*2,nt=P[Z],K=P[Z+1],U=Gh(o,n,z,nt,f);m[H]=yc(U,X,q,K,D)}return m}};function yc(c,t,n,o,f){let m=1-c;return m*m*m*t+3*m*m*c*n+3*m*c*c*o+c*c*c*f}function Vh(c,t,n,o,f){let m=1-c;return 3*m*m*(n-t)+6*m*c*(o-n)+3*c*c*(f-o)}function Gh(c,t,n,o,f){let m=(c-t)/(f-t);for(let y=0;y<8;y++){let b=yc(m,t,n,o,f)-c;if(Math.abs(b)<1e-10)break;let T=Vh(m,t,n,o,f);if(Math.abs(T)<1e-10)break;m=Math.max(0,Math.min(1,m-b/T))}return m}var An=class{constructor(t,n,o,f){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(n,this.TimeBufferType),this.values=cs(o,this.ValueBufferType),this.setInterpolation(f||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,o;if(n.toJSON!==this.toJSON)o=n.toJSON(t);else{o={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};let f=t.getInterpolation();f!==t.DefaultInterpolation&&(o.interpolation=f),aa(t.settings)&&(o.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return o.type=t.ValueTypeName,o}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Js:n=this.InterpolantFactoryMethodDiscrete;break;case va:n=this.InterpolantFactoryMethodLinear;break;case ca:n=this.InterpolantFactoryMethodSmooth;break;case c0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(o);return Kt("KeyframeTrack:",o),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return c0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let o=0,f=n.length;o!==f;++o)n[o]+=t;aa(this.settings)&&(wl(this.settings.inTangents,t),wl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let o=0,f=n.length;o!==f;++o)n[o]*=t;aa(this.settings)&&(Rl(this.settings.inTangents,t),Rl(this.settings.outTangents,t))}return this}trim(t,n){let o=this.times,f=o.length,m=0,y=f-1;for(;m!==f&&o[m]<t;)++m;for(;y!==-1&&o[y]>n;)--y;if(++y,m!==0||y!==f){m>=y&&(y=Math.max(y,1),m=y-1);let b=this.getValueSize();this.times=o.slice(m,y),this.values=this.values.slice(m*b,y*b)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let o=this.times,f=this.values,m=o.length;m===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let y=null;for(let b=0;b!==m;b++){let T=o[b];if(typeof T=="number"&&isNaN(T)){ne("KeyframeTrack: Time is not a valid number.",this,b,T),t=!1;break}if(y!==null&&y>T){ne("KeyframeTrack: Out of order keys.",this,b,T,y),t=!1;break}y=T}if(f!==void 0&&sh(f))for(let b=0,T=f.length;b!==T;++b){let E=f[b];if(isNaN(E)){ne("KeyframeTrack: Value is not a valid number.",this,b,E),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),o=this.getValueSize(),f=this.getInterpolation()===ca,m=t.length-1,y=1;for(let b=1;b<m;++b){let T=!1,E=t[b],P=t[b+1];if(E!==P&&(b!==1||E!==t[0]))if(f)T=!0;else{let N=b*o,I=N-o,k=N+o;for(let H=0;H!==o;++H){let X=n[N+H];if(X!==n[I+H]||X!==n[k+H]){T=!0;break}}}if(T){if(b!==y){t[y]=t[b];let N=b*o,I=y*o;for(let k=0;k!==o;++k)n[I+k]=n[N+k]}++y}}if(m>0){t[y]=t[m];for(let b=m*o,T=y*o,E=0;E!==o;++E)n[T+E]=n[b+E];++y}return y!==t.length?(this.times=t.slice(0,y),this.values=n.slice(0,y*o)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),o=this.constructor,f=new o(this.name,t,n);return f.createInterpolant=this.createInterpolant,aa(this.settings)&&(f.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),f}};function wl(c,t){for(let n=0,o=c.length;n!==o;n+=2)c[n]+=t}function Rl(c,t){for(let n=0,o=c.length;n!==o;n+=2)c[n]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=va;var Ti=class extends An{constructor(t,n,o){super(t,n,o)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Js;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends An{constructor(t,n,o,f){super(t,n,o,f)}};ka.prototype.ValueTypeName="color";var La=class extends An{constructor(t,n,o,f){super(t,n,o,f)}};La.prototype.ValueTypeName="number";var Na=class extends Ei{constructor(t,n,o,f){super(t,n,o,f)}interpolate_(t,n,o,f){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=(o-n)/(f-n),E=t*b;for(let P=E+b;E!==P;E+=4)Pe.slerpFlat(m,0,y,E-b,y,E,T);return m}},ur=class extends An{constructor(t,n,o,f){super(t,n,o,f)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends An{constructor(t,n,o){super(t,n,o)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Js;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends An{constructor(t,n,o,f){super(t,n,o,f)}};Da.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(c,t){this.enabled!==!1&&(Cl(c)||(this.files[c]=t))},get:function(c){if(this.enabled!==!1&&!Cl(c))return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}};function Cl(c){try{let t=c.slice(c.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ua=class{constructor(t,n,o){let f=this,m=!1,y=0,b=0,T,E=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=o,this._abortController=null,this.itemStart=function(P){b++,m===!1&&f.onStart!==void 0&&f.onStart(P,y,b),m=!0},this.itemEnd=function(P){y++,f.onProgress!==void 0&&f.onProgress(P,y,b),y===b&&(m=!1,f.onLoad!==void 0&&f.onLoad())},this.itemError=function(P){f.onError!==void 0&&f.onError(P)},this.resolveURL=function(P){return P=P.normalize("NFC"),T?T(P):P},this.setURLModifier=function(P){return T=P,this},this.addHandler=function(P,N){return E.push(P,N),this},this.removeHandler=function(P){let N=E.indexOf(P);return N!==-1&&E.splice(N,2),this},this.getHandler=function(P){for(let N=0,I=E.length;N<I;N+=2){let k=E[N],H=E[N+1];if(k.global&&(k.lastIndex=0),k.test(P))return H}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vc=new Ua,Es=class{constructor(t){this.manager=t!==void 0?t:vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let o=this;return new Promise(function(f,m){o.load(t,f,n,m)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=new WeakMap,Oa=class extends Es{constructor(t){super(t)}load(t,n,o,f){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let m=this,y=ua.get(`image:${t}`);if(y!==void 0){if(y.complete===!0)m.manager.itemStart(t),setTimeout(function(){n&&n(y),m.manager.itemEnd(t)},0);else{let N=hs.get(y);N===void 0&&(N=[],hs.set(y,N)),N.push({onLoad:n,onError:f})}return y}let b=gs("img");function T(){P(),n&&n(this);let N=hs.get(this)||[];for(let I=0;I<N.length;I++){let k=N[I];k.onLoad&&k.onLoad(this)}hs.delete(this),m.manager.itemEnd(t)}function E(N){P(),f&&f(N),ua.remove(`image:${t}`);let I=hs.get(this)||[];for(let k=0;k<I.length;k++){let H=I[k];H.onError&&H.onError(N)}hs.delete(this),m.manager.itemError(t),m.manager.itemEnd(t)}function P(){b.removeEventListener("load",T,!1),b.removeEventListener("error",E,!1)}return b.addEventListener("load",T,!1),b.addEventListener("error",E,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(b.crossOrigin=this.crossOrigin),ua.add(`image:${t}`,b),m.manager.itemStart(t),b.fetchPriority=this.priority,b.src=t,b}};var fr=class extends Es{constructor(t){super(t)}load(t,n,o,f){let m=new cn,y=new Oa(this.manager);return y.setPriority(this.priority),y.setCache(this.cache),y.setCrossOrigin(this.crossOrigin),y.setPath(this.path),y.load(t,function(b){m.image=b,m.needsUpdate=!0,n!==void 0&&n(m)},o,f),m}},Ba=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var l0=new Se,Pl=new ot,Il=new ot,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Pl.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pl),Il.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Il),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,o,f){l0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o.setFromProjectionMatrix(l0,t.coordinateSystem,t.reversedDepth);let m=this._frameExtents,y=f?f.z/m.x:1,b=f?f.w/m.y:1,T=f?f.x/m.x:0,E=f?f.y/m.y:0;t.coordinateSystem===ms||t.reversedDepth?n.set(.5*y,0,0,.5*y+T,0,.5*b,0,.5*b+E,0,0,1,0,0,0,0,1):n.set(.5*y,0,0,.5*y+T,0,.5*b,0,.5*b+E,0,0,.5,.5,0,0,0,1),n.multiply(l0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oa=new ot,la=new Pe,Gn=new ot,dr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,n,o=!1){super.updateWorldMatrix(t,n,o),this.matrixWorld.decompose(oa,la,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new ot,Fl=new Jt,kl=new Jt,dn=class extends dr{constructor(t=50,n=1,o=.1,f=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=o,this.far=f,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,o){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,n){return this.getViewBounds(t,Fl,kl),n.subVectors(kl,Fl)}setViewOffset(t,n,o,f,m,y){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=f,this.view.width=m,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Zs*.5*this.fov)/this.zoom,o=2*n,f=this.aspect*o,m=-.5*f,y=this.view;if(this.view!==null&&this.view.enabled){let T=y.fullWidth,E=y.fullHeight;m+=y.offsetX*f/T,n-=y.offsetY*o/E,f*=y.width/T,o*=y.height/E}let b=this.filmOffset;b!==0&&(m+=t*b/this.getFilmWidth()),this.projectionMatrix.makePerspective(m,m+f,n,n-o,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Hi=class extends dr{constructor(t=-1,n=1,o=1,f=-1,m=.1,y=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=o,this.bottom=f,this.near=m,this.far=y,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,o,f,m,y){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=f,this.view.width=m,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,f=(this.top+this.bottom)/2,m=o-t,y=o+t,b=f+n,T=f-n;if(this.view!==null&&this.view.enabled){let E=(this.right-this.left)/this.view.fullWidth/this.zoom,P=(this.top-this.bottom)/this.view.fullHeight/this.zoom;m+=E*this.view.offsetX,y=m+E*this.view.width,b-=P*this.view.offsetY,T=b-P*this.view.height}this.projectionMatrix.makeOrthographic(m,y,b,T,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},p0=class extends za{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Ba{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new p0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var us=-90,fs=1,ws=class extends hn{constructor(t,n,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let f=new dn(us,fs,t,n);f.layers=this.layers,this.add(f);let m=new dn(us,fs,t,n);m.layers=this.layers,this.add(m);let y=new dn(us,fs,t,n);y.layers=this.layers,this.add(y);let b=new dn(us,fs,t,n);b.layers=this.layers,this.add(b);let T=new dn(us,fs,t,n);T.layers=this.layers,this.add(T);let E=new dn(us,fs,t,n);E.layers=this.layers,this.add(E)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[o,f,m,y,b,T]=n;for(let E of n)this.remove(E);if(t===Rn)o.up.set(0,1,0),o.lookAt(1,0,0),f.up.set(0,1,0),f.lookAt(-1,0,0),m.up.set(0,0,-1),m.lookAt(0,1,0),y.up.set(0,0,1),y.lookAt(0,-1,0),b.up.set(0,1,0),b.lookAt(0,0,1),T.up.set(0,1,0),T.lookAt(0,0,-1);else if(t===ms)o.up.set(0,-1,0),o.lookAt(-1,0,0),f.up.set(0,-1,0),f.lookAt(1,0,0),m.up.set(0,0,1),m.lookAt(0,1,0),y.up.set(0,0,-1),y.lookAt(0,-1,0),b.up.set(0,-1,0),b.lookAt(0,0,1),T.up.set(0,-1,0),T.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let E of n)this.add(E),E.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:f}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[m,y,b,T,E,P]=this.children,N=t.getRenderTarget(),I=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),H=t.xr.enabled;t.xr.enabled=!1;let X=o.texture.mipmapsAutoUpdate;o.texture.mipmapsAutoUpdate=!1;let D=!1;t.isWebGLRenderer===!0?D=t.state.buffers.depth.getReversed():D=t.reversedDepthBuffer,t.setRenderTarget(o,0,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),t.setRenderTarget(o,1,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,y),t.setRenderTarget(o,2,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,b),t.setRenderTarget(o,3,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,T),t.setRenderTarget(o,4,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,E),o.texture.mipmapsAutoUpdate=X,t.setRenderTarget(o,5,f),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,P),t.setRenderTarget(N,I,k),t.xr.enabled=H,o.texture.needsPMREMUpdate=!0}},Ha=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},pr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=qh.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qh(){this._document.hidden===!1&&this.reset()}var z0="\\[\\]\\.:\\/",Wh=new RegExp("["+z0+"]","g"),H0="[^"+z0+"]",Xh="[^"+z0.replace("\\.","")+"]",Yh=/((?:WC+[\/:])*)/.source.replace("WC",H0),Zh=/(WCOD+)?/.source.replace("WCOD",Xh),Qh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",H0),Jh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",H0),$h=new RegExp("^"+Yh+Zh+Qh+Jh+"$"),Kh=["material","materials","bones","map"],m0=class{constructor(t,n,o){let f=o||we.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,f)}getValue(t,n){this.bind();let o=this._targetGroup.nCachedObjects_,f=this._bindings[o];f!==void 0&&f.getValue(t,n)}setValue(t,n){let o=this._bindings;for(let f=this._targetGroup.nCachedObjects_,m=o.length;f!==m;++f)o[f].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].unbind()}},we=class c{constructor(t,n,o){this.path=n,this.parsedPath=o||c.parseTrackName(n),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,o){return t&&t.isAnimationObjectGroup?new c.Composite(t,n,o):new c(t,n,o)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wh,"")}static parseTrackName(t){let n=$h.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let o={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},f=o.nodeName&&o.nodeName.lastIndexOf(".");if(f!==void 0&&f!==-1){let m=o.nodeName.substring(f+1);Kh.indexOf(m)!==-1&&(o.nodeName=o.nodeName.substring(0,f),o.objectName=m)}if(o.propertyName===null||o.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return o}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let o=t.skeleton.getBoneByName(n);if(o!==void 0)return o}if(t.children){let o=function(m){for(let y=0;y<m.length;y++){let b=m[y];if(b.name===n||b.uuid===n)return b;let T=o(b.children);if(T)return T}return null},f=o(t.children);if(f)return f}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let o=this.resolvedProperty;for(let f=0,m=o.length;f!==m;++f)t[n++]=o[f]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let o=this.resolvedProperty;for(let f=0,m=o.length;f!==m;++f)o[f]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let o=this.resolvedProperty;for(let f=0,m=o.length;f!==m;++f)o[f]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let o=this.resolvedProperty;for(let f=0,m=o.length;f!==m;++f)o[f]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,o=n.objectName,f=n.propertyName,m=n.propertyIndex;if(t||(t=c.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let E=n.objectIndex;switch(o){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let P=0;P<t.length;P++)if(t[P].name===E){E=P;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[o]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[o]}if(E!==void 0){if(t[E]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[E]}}let y=t[f];if(y===void 0){let E=n.nodeName;ne("PropertyBinding: Trying to update property for track: "+E+"."+f+" but it wasn't found.",t);return}let b=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?b=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(b=this.Versioning.MatrixWorldNeedsUpdate);let T=this.BindingType.Direct;if(m!==void 0){if(f==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[m]!==void 0&&(m=t.morphTargetDictionary[m])}T=this.BindingType.ArrayElement,this.resolvedProperty=y,this.propertyIndex=m}else y.fromArray!==void 0&&y.toArray!==void 0?(T=this.BindingType.HasFromToArray,this.resolvedProperty=y):Array.isArray(y)?(T=this.BindingType.EntireArray,this.resolvedProperty=y):this.propertyName=f;this.getValue=this.GetterByBindingType[T],this.setValue=this.SetterByBindingTypeAndVersioning[T][b]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=m0;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var g0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,o,f){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,o,f)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let o=0;o<4;o++)this.elements[o]=t[o+n];return this}set(t,n,o,f){let m=this.elements;return m[0]=t,m[2]=n,m[1]=o,m[3]=f,this}};function V0(c,t,n,o){let f=jh(o);switch(n){case R0:return c*t;case Za:return c*t/f.components*f.byteLength;case Qa:return c*t/f.components*f.byteLength;case Ci:return c*t*2/f.components*f.byteLength;case Ja:return c*t*2/f.components*f.byteLength;case C0:return c*t*3/f.components*f.byteLength;case zn:return c*t*4/f.components*f.byteLength;case $a:return c*t*4/f.components*f.byteLength;case br:case Ar:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case Er:case Tr:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case ja:case eo:return Math.max(c,16)*Math.max(t,8)/4;case Ka:case to:return Math.max(c,8)*Math.max(t,8)/2;case no:case io:case ro:case ao:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case so:case wr:case oo:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case vo:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case bo:case Ao:case Eo:return Math.ceil(c/4)*Math.ceil(t/4)*16;case To:case wo:return Math.ceil(c/4)*Math.ceil(t/4)*8;case Rr:case Ro:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function jh(c){switch(c){case yn:case A0:return{byteLength:1,components:1};case Is:case E0:case Xe:return{byteLength:2,components:1};case Xa:case Ya:return{byteLength:2,components:4};case Bn:case Wa:case Pn:return{byteLength:4,components:1};case T0:case w0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${c}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gc(){let c=null,t=!1,n=null,o=null;function f(m,y){o=c.requestAnimationFrame(f),n(m,y)}return{start:function(){t!==!0&&n!==null&&c!==null&&(o=c.requestAnimationFrame(f),t=!0)},stop:function(){c!==null&&c.cancelAnimationFrame(o),t=!1},setAnimationLoop:function(m){n=m},setContext:function(m){c=m}}}function eu(c){let t=new WeakMap;function n(b,T){let E=b.array,P=b.usage,N=E.byteLength,I=c.createBuffer();c.bindBuffer(T,I),c.bufferData(T,E,P),b.onUploadCallback();let k;if(E instanceof Float32Array)k=c.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)k=c.HALF_FLOAT;else if(E instanceof Uint16Array)b.isFloat16BufferAttribute?k=c.HALF_FLOAT:k=c.UNSIGNED_SHORT;else if(E instanceof Int16Array)k=c.SHORT;else if(E instanceof Uint32Array)k=c.UNSIGNED_INT;else if(E instanceof Int32Array)k=c.INT;else if(E instanceof Int8Array)k=c.BYTE;else if(E instanceof Uint8Array)k=c.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)k=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:I,type:k,bytesPerElement:E.BYTES_PER_ELEMENT,version:b.version,size:N}}function o(b,T,E){let P=T.array,N=T.updateRanges;if(c.bindBuffer(E,b),N.length===0)c.bufferSubData(E,0,P);else{N.sort((k,H)=>k.start-H.start);let I=0;for(let k=1;k<N.length;k++){let H=N[I],X=N[k];X.start<=H.start+H.count+1?H.count=Math.max(H.count,X.start+X.count-H.start):(++I,N[I]=X)}N.length=I+1;for(let k=0,H=N.length;k<H;k++){let X=N[k];c.bufferSubData(E,X.start*P.BYTES_PER_ELEMENT,P,X.start,X.count)}T.clearUpdateRanges()}T.onUploadCallback()}function f(b){return b.isInterleavedBufferAttribute&&(b=b.data),t.get(b)}function m(b){b.isInterleavedBufferAttribute&&(b=b.data);let T=t.get(b);T&&(c.deleteBuffer(T.buffer),t.delete(b))}function y(b,T){if(b.isInterleavedBufferAttribute&&(b=b.data),b.isGLBufferAttribute){let P=t.get(b);(!P||P.version<b.version)&&t.set(b,{buffer:b.buffer,type:b.type,bytesPerElement:b.elementSize,version:b.version});return}let E=t.get(b);if(E===void 0)t.set(b,n(b,T));else if(E.version<b.version){if(E.size!==b.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(E.buffer,b,T),E.version=b.version}}return{get:f,remove:m,update:y}}var nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iu=`#ifdef USE_ALPHAHASH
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
#endif`,su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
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
#endif`,cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mu=`#ifdef USE_IRIDESCENCE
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
#endif`,gu=`#ifdef USE_BUMPMAP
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eu=`#define PI 3.141592653589793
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
} // validated`,Tu=`vec3 transformedNormal = objectNormal;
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
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ku=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vu=`#ifdef USE_GRADIENTMAP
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
}`,Gu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ku=`PhysicalMaterial material;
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
#endif`,ju=`uniform sampler2D dfgLUT;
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
}`,tf=`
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,If=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ed=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,id=`uniform sampler2D t2D;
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rd=`uniform float backgroundBlurriness;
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ld=`#include <common>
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
}`,cd=`#if DEPTH_PACKING == 3200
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
}`,hd=`#define DISTANCE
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
}`,ud=`#define DISTANCE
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pd=`uniform float scale;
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#include <common>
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
}`,Md=`uniform vec3 diffuse;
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
}`,_d=`#define LAMBERT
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
}`,xd=`#define LAMBERT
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
}`,yd=`#define MATCAP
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
}`,vd=`#define MATCAP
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
}`,Sd=`#define NORMAL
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
}`,bd=`#define NORMAL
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
}`,Ad=`#define PHONG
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
}`,Ed=`#define PHONG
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
}`,Td=`#define STANDARD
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
}`,wd=`#define STANDARD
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
}`,Rd=`#define TOON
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
}`,Cd=`#define TOON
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
}`,Pd=`uniform float size;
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
}`,Id=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,kd=`uniform vec3 color;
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
}`,Ld=`uniform float rotation;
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
}`,Nd=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:nu,alphahash_pars_fragment:iu,alphamap_fragment:su,alphamap_pars_fragment:ru,alphatest_fragment:au,alphatest_pars_fragment:ou,aomap_fragment:lu,aomap_pars_fragment:cu,batching_pars_vertex:hu,batching_vertex:uu,begin_vertex:fu,beginnormal_vertex:du,bsdfs:pu,iridescence_fragment:mu,bumpmap_pars_fragment:gu,clipping_planes_fragment:Mu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:xu,clipping_planes_vertex:yu,color_fragment:vu,color_pars_fragment:Su,color_pars_vertex:bu,color_vertex:Au,common:Eu,defaultnormal_vertex:Tu,displacementmap_pars_vertex:wu,displacementmap_vertex:Ru,emissivemap_fragment:Cu,emissivemap_pars_fragment:Pu,colorspace_fragment:Iu,colorspace_pars_fragment:Fu,envmap_fragment:ku,envmap_common_pars_fragment:Lu,envmap_pars_fragment:Nu,envmap_pars_vertex:Du,envmap_physical_pars_fragment:Yu,envmap_vertex:Uu,fog_vertex:Ou,fog_pars_vertex:Bu,fog_fragment:zu,fog_pars_fragment:Hu,gradientmap_pars_fragment:Vu,lightmap_pars_fragment:Gu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Wu,lights_pars_begin:Xu,lights_toon_fragment:Zu,lights_toon_pars_fragment:Qu,lights_phong_fragment:Ju,lights_phong_pars_fragment:$u,lights_physical_fragment:Ku,lights_physical_pars_fragment:ju,lights_fragment_begin:tf,lights_fragment_maps:ef,lights_fragment_end:nf,lightprobes_pars_fragment:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:uf,map_particle_pars_fragment:ff,metalnessmap_fragment:df,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:Mf,morphtarget_pars_vertex:_f,morphtarget_vertex:xf,normal_fragment_begin:yf,normal_fragment_maps:vf,normal_pars_fragment:Sf,normal_pars_vertex:bf,normal_vertex:Af,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Cf,opaque_fragment:Pf,packing:If,premultiplied_alpha_fragment:Ff,project_vertex:kf,dithering_fragment:Lf,dithering_pars_fragment:Nf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:Bf,shadowmap_vertex:zf,shadowmask_pars_fragment:Hf,skinbase_vertex:Vf,skinning_pars_vertex:Gf,skinning_vertex:qf,skinnormal_vertex:Wf,specularmap_fragment:Xf,specularmap_pars_fragment:Yf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Qf,transmission_fragment:Jf,transmission_pars_fragment:$f,uv_pars_fragment:Kf,uv_pars_vertex:jf,uv_vertex:td,worldpos_vertex:ed,background_vert:nd,background_frag:id,backgroundCube_vert:sd,backgroundCube_frag:rd,cube_vert:ad,cube_frag:od,depth_vert:ld,depth_frag:cd,distance_vert:hd,distance_frag:ud,equirect_vert:fd,equirect_frag:dd,linedashed_vert:pd,linedashed_frag:md,meshbasic_vert:gd,meshbasic_frag:Md,meshlambert_vert:_d,meshlambert_frag:xd,meshmatcap_vert:yd,meshmatcap_frag:vd,meshnormal_vert:Sd,meshnormal_frag:bd,meshphong_vert:Ad,meshphong_frag:Ed,meshphysical_vert:Td,meshphysical_frag:wd,meshtoon_vert:Rd,meshtoon_frag:Cd,points_vert:Pd,points_frag:Id,shadow_vert:Fd,shadow_frag:kd,sprite_vert:Ld,sprite_frag:Nd},Ht={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Jn={basic:{uniforms:un([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:un([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:un([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:un([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:un([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Gt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:un([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:un([Ht.points,Ht.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:un([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:un([Ht.common,Ht.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:un([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:un([Ht.sprite,Ht.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:un([Ht.common,Ht.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:un([Ht.lights,Ht.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Jn.physical={uniforms:un([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Po={r:0,b:0,g:0},Dd=new Se,qc=new ie;qc.set(-1,0,0,0,1,0,0,0,1);function Ud(c,t,n,o,f,m){let y=new Gt(0),b=f===!0?0:1,T,E,P=null,N=0,I=null;function k(z){let q=z.isScene===!0?z.background:null;if(q&&q.isTexture){let Z=z.backgroundBlurriness>0;q=t.get(q,Z)}return q}function H(z){let q=!1,Z=k(z);Z===null?D(y,b):Z&&Z.isColor&&(D(Z,1),q=!0);let nt=c.xr.getEnvironmentBlendMode();nt==="additive"?n.buffers.color.setClear(0,0,0,1,m):nt==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,m),(c.autoClear||q)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function X(z,q){let Z=k(q);Z&&Z.isCubeTexture?(E===void 0&&(E=new ke(new Yn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Yi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(nt,K,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(E)),E.material.uniforms.envMap.value=Z,E.material.uniforms.backgroundBlurriness.value=q.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(q.backgroundRotation)).transpose(),Z.isRenderTargetTexture===!1&&E.material.uniforms.backgroundRotation.value.premultiply(qc),E.material.toneMapped=le.getTransfer(Z.colorSpace)!==ye,(P!==Z||N!==Z.version||I!==c.toneMapping)&&(E.material.needsUpdate=!0,P=Z,N=Z.version,I=c.toneMapping),E.layers.enableAll(),z.unshift(E,E.geometry,E.material,0,0,null)):Z&&Z.isTexture&&(T===void 0&&(T=new ke(new Cn(2,2),new Le({name:"BackgroundMaterial",uniforms:Yi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),Object.defineProperty(T.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(T)),T.material.uniforms.t2D.value=Z,T.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,T.material.toneMapped=le.getTransfer(Z.colorSpace)!==ye,Z.matrixAutoUpdate===!0&&Z.updateMatrix(),T.material.uniforms.uvTransform.value.copy(Z.matrix),(P!==Z||N!==Z.version||I!==c.toneMapping)&&(T.material.needsUpdate=!0,P=Z,N=Z.version,I=c.toneMapping),T.layers.enableAll(),z.unshift(T,T.geometry,T.material,0,0,null))}function D(z,q){z.getRGB(Po,B0(c)),n.buffers.color.setClear(Po.r,Po.g,Po.b,q,m)}function L(){E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0),T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0)}return{getClearColor:function(){return y},setClearColor:function(z,q=1){y.set(z),b=q,D(y,b)},getClearAlpha:function(){return b},setClearAlpha:function(z){b=z,D(y,b)},render:H,addToRenderList:X,dispose:L}}function Od(c,t){let n=c.getParameter(c.MAX_VERTEX_ATTRIBS),o={},f=I(null),m=f,y=!1;function b(B,J,C,j,gt){let ft=!1,et=N(B,j,C,J);m!==et&&(m=et,E(m.object)),ft=k(B,j,C,gt),ft&&H(B,j,C,gt),gt!==null&&t.update(gt,c.ELEMENT_ARRAY_BUFFER),(ft||y)&&(y=!1,Z(B,J,C,j),gt!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function T(){return c.createVertexArray()}function E(B){return c.bindVertexArray(B)}function P(B){return c.deleteVertexArray(B)}function N(B,J,C,j){let gt=j.wireframe===!0,ft=o[J.id];ft===void 0&&(ft={},o[J.id]=ft);let et=B.isInstancedMesh===!0?B.id:0,wt=ft[et];wt===void 0&&(wt={},ft[et]=wt);let _t=wt[C.id];_t===void 0&&(_t={},wt[C.id]=_t);let bt=_t[gt];return bt===void 0&&(bt=I(T()),_t[gt]=bt),bt}function I(B){let J=[],C=[],j=[];for(let gt=0;gt<n;gt++)J[gt]=0,C[gt]=0,j[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:C,attributeDivisors:j,object:B,attributes:{},index:null}}function k(B,J,C,j){let gt=m.attributes,ft=J.attributes,et=0,wt=C.getAttributes();for(let _t in wt)if(wt[_t].location>=0){let At=gt[_t],Xt=ft[_t];if(Xt===void 0&&(_t==="instanceMatrix"&&B.instanceMatrix&&(Xt=B.instanceMatrix),_t==="instanceColor"&&B.instanceColor&&(Xt=B.instanceColor)),At===void 0||At.attribute!==Xt||Xt&&At.data!==Xt.data)return!0;et++}return m.attributesNum!==et||m.index!==j}function H(B,J,C,j){let gt={},ft=J.attributes,et=0,wt=C.getAttributes();for(let _t in wt)if(wt[_t].location>=0){let At=ft[_t];At===void 0&&(_t==="instanceMatrix"&&B.instanceMatrix&&(At=B.instanceMatrix),_t==="instanceColor"&&B.instanceColor&&(At=B.instanceColor));let Xt={};Xt.attribute=At,At&&At.data&&(Xt.data=At.data),gt[_t]=Xt,et++}m.attributes=gt,m.attributesNum=et,m.index=j}function X(){let B=m.newAttributes;for(let J=0,C=B.length;J<C;J++)B[J]=0}function D(B){L(B,0)}function L(B,J){let C=m.newAttributes,j=m.enabledAttributes,gt=m.attributeDivisors;C[B]=1,j[B]===0&&(c.enableVertexAttribArray(B),j[B]=1),gt[B]!==J&&(c.vertexAttribDivisor(B,J),gt[B]=J)}function z(){let B=m.newAttributes,J=m.enabledAttributes;for(let C=0,j=J.length;C<j;C++)J[C]!==B[C]&&(c.disableVertexAttribArray(C),J[C]=0)}function q(B,J,C,j,gt,ft,et){et===!0?c.vertexAttribIPointer(B,J,C,gt,ft):c.vertexAttribPointer(B,J,C,j,gt,ft)}function Z(B,J,C,j){X();let gt=j.attributes,ft=C.getAttributes(),et=J.defaultAttributeValues;for(let wt in ft){let _t=ft[wt];if(_t.location>=0){let bt=gt[wt];if(bt===void 0&&(wt==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),wt==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor)),bt!==void 0){let At=bt.normalized,Xt=bt.itemSize,te=t.get(bt);if(te===void 0)continue;let yt=te.buffer,Dt=te.type,R=te.bytesPerElement,Rt=Dt===c.INT||Dt===c.UNSIGNED_INT||bt.gpuType===Wa;if(bt.isInterleavedBufferAttribute){let zt=bt.data,lt=zt.isInterleavedBuffer===!0?zt.stride:zt.itemSize,Vt=bt.offset;if(zt.isInstancedInterleavedBuffer||zt.isInstancedBufferAttribute){for(let qt=0;qt<_t.locationSize;qt++)L(_t.location+qt,zt.meshPerAttribute);B.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let qt=0;qt<_t.locationSize;qt++)D(_t.location+qt);c.bindBuffer(c.ARRAY_BUFFER,yt);for(let qt=0;qt<_t.locationSize;qt++)q(_t.location+qt,Xt/_t.locationSize,Dt,At,lt*R,(Vt+Xt/_t.locationSize*qt)*R,Rt)}else{if(bt.isInstancedBufferAttribute){for(let zt=0;zt<_t.locationSize;zt++)L(_t.location+zt,bt.meshPerAttribute);B.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let zt=0;zt<_t.locationSize;zt++)D(_t.location+zt);c.bindBuffer(c.ARRAY_BUFFER,yt);for(let zt=0;zt<_t.locationSize;zt++)q(_t.location+zt,Xt/_t.locationSize,Dt,At,Xt*R,Xt/_t.locationSize*zt*R,Rt)}}else if(et!==void 0){let At=et[wt];if(At!==void 0)switch(At.length){case 2:c.vertexAttrib2fv(_t.location,At);break;case 3:c.vertexAttrib3fv(_t.location,At);break;case 4:c.vertexAttrib4fv(_t.location,At);break;default:c.vertexAttrib1fv(_t.location,At)}}}}z()}function nt(){ht();for(let B in o){let J=o[B];for(let C in J){let j=J[C];for(let gt in j){let ft=j[gt];for(let et in ft)P(ft[et].object),delete ft[et];delete j[gt]}}delete o[B]}}function K(B){if(o[B.id]===void 0)return;let J=o[B.id];for(let C in J){let j=J[C];for(let gt in j){let ft=j[gt];for(let et in ft)P(ft[et].object),delete ft[et];delete j[gt]}}delete o[B.id]}function U(B){for(let J in o){let C=o[J];for(let j in C){let gt=C[j];if(gt[B.id]===void 0)continue;let ft=gt[B.id];for(let et in ft)P(ft[et].object),delete ft[et];delete gt[B.id]}}}function Y(B){for(let J in o){let C=o[J],j=B.isInstancedMesh===!0?B.id:0,gt=C[j];if(gt!==void 0){for(let ft in gt){let et=gt[ft];for(let wt in et)P(et[wt].object),delete et[wt];delete gt[ft]}delete C[j],Object.keys(C).length===0&&delete o[J]}}}function ht(){rt(),y=!0,m!==f&&(m=f,E(m.object))}function rt(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:b,reset:ht,resetDefaultState:rt,dispose:nt,releaseStatesOfGeometry:K,releaseStatesOfObject:Y,releaseStatesOfProgram:U,initAttributes:X,enableAttribute:D,disableUnusedAttributes:z}}function Bd(c,t,n){let o;function f(T){o=T}function m(T,E){c.drawArrays(o,T,E),n.update(E,o,1)}function y(T,E,P){P!==0&&(c.drawArraysInstanced(o,T,E,P),n.update(E,o,P))}function b(T,E,P){if(P===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,T,0,E,0,P);let I=0;for(let k=0;k<P;k++)I+=E[k];n.update(I,o,1)}this.setMode=f,this.render=m,this.renderInstances=y,this.renderMultiDraw=b}function zd(c,t,n,o){let f;function m(){if(f!==void 0)return f;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");f=c.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function y(U){return!(U!==zn&&o.convert(U)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function b(U){let Y=U===Xe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==yn&&U!==Pn&&!Y&&o.convert(U)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE))}function T(U){if(U==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=n.precision!==void 0?n.precision:"highp",P=T(E);P!==E&&(Kt("WebGLRenderer:",E,"not supported, using",P,"instead."),E=P);let N=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),I=n.logarithmicDepthBuffer===!0&&N===!1;n.reversedDepthBuffer===!0&&N===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&N===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let k=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),H=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),X=c.getParameter(c.MAX_TEXTURE_SIZE),D=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),L=c.getParameter(c.MAX_VERTEX_ATTRIBS),z=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),q=c.getParameter(c.MAX_VARYING_VECTORS),Z=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),nt=c.getParameter(c.MAX_SAMPLES),K=c.getParameter(c.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:m,getMaxPrecision:T,textureFormatReadable:y,textureTypeReadable:b,precision:E,logarithmicDepthBuffer:I,reversedDepthBuffer:N,maxTextures:k,maxVertexTextures:H,maxTextureSize:X,maxCubemapSize:D,maxAttributes:L,maxVertexUniforms:z,maxVaryings:q,maxFragmentUniforms:Z,maxSamples:nt,samples:K}}function Hd(c){let t=this,n=null,o=0,f=!1,m=!1,y=new Dn,b=new ie,T={value:null,needsUpdate:!1};this.uniform=T,this.numPlanes=0,this.numIntersection=0,this.init=function(N,I){let k=N.length!==0||I||o!==0||f;return f=I,o=N.length,k},this.beginShadows=function(){m=!0,P(null)},this.endShadows=function(){m=!1},this.setGlobalState=function(N,I){n=P(N,I,0)},this.setState=function(N,I,k){let H=N.clippingPlanes,X=N.clipIntersection,D=N.clipShadows,L=c.get(N);if(!f||H===null||H.length===0||m&&!D)m?P(null):E();else{let z=m?0:o,q=z*4,Z=L.clippingState||null;T.value=Z,Z=P(H,I,q,k);for(let nt=0;nt!==q;++nt)Z[nt]=n[nt];L.clippingState=Z,this.numIntersection=X?this.numPlanes:0,this.numPlanes+=z}};function E(){T.value!==n&&(T.value=n,T.needsUpdate=o>0),t.numPlanes=o,t.numIntersection=0}function P(N,I,k,H){let X=N!==null?N.length:0,D=null;if(X!==0){if(D=T.value,H!==!0||D===null){let L=k+X*4,z=I.matrixWorldInverse;b.getNormalMatrix(z),(D===null||D.length<L)&&(D=new Float32Array(L));for(let q=0,Z=k;q!==X;++q,Z+=4)y.copy(N[q]).applyMatrix4(z,b),y.normal.toArray(D,Z),D[Z+3]=y.constant}T.value=D,T.needsUpdate=!0}return t.numPlanes=X,t.numIntersection=0,D}}var Ir=class extends Fe{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let o={width:t,height:t,depth:1},f=[o,o,o,o,o,o];this.texture=new or(f),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},f=new Yn(5,5,5),m=new Le({name:"CubemapFromEquirect",uniforms:Yi(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:mn,blending:ui});m.uniforms.tEquirect.value=n;let y=new ke(f,m),b=n.minFilter;return n.minFilter===fi&&(n.minFilter=pn),new ws(1,10,this).update(t,y),n.minFilter=b,y.geometry.dispose(),y.material.dispose(),this}clear(t,n=!0,o=!0,f=!0){let m=t.getRenderTarget();for(let y=0;y<6;y++)t.setRenderTarget(this,y),t.clear(n,o,f);t.setRenderTarget(m)}},Sc=256,Vd=3,Gd=20,Wc=256,Xc=16,qd=3,Wd=new ot,Xd=new Gt,Ls=class c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new ke(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,o=.1,f=100,m={}){let{size:y=256,position:b=Wd}=m,T=this._renderer;this._setSize(y);let E=this._allocateTarget(),P=this._getSourceTarget(!0);n>0&&(P.texture.mipmapsAutoUpdate=!1);let N=T.autoClear,I=T.autoClearColor,k=T.autoClearDepth,H=T.autoClearStencil,X=t.background;T.autoClear=!0,T.autoClearColor=!0,T.autoClearDepth=!0,T.autoClearStencil=!0,X===null&&(t.background=T.getClearColor(Xd));let D=new ws(o,f,P);return D.position.copy(b),D.update(T,t),T.autoClear=N,T.autoClearColor=I,T.autoClearDepth=k,T.autoClearStencil=H,t.background=X,n>0&&(P.texture.mipmapsAutoUpdate=!0,this._blur(E,n)),this._applyPMREM(E),E}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Sc,D0(t))}_fromTexture(t,n){t.mapping===Wi||t.mapping===Ps?this._setSize(t.image.length===0?Sc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let o=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(o),o}_allocateTarget(){let t=this._cubeSize,n=bc(t,!1,!1),o=Math.log2(t)-Vd;for(let f=0;f<=o;f++)n.texture.mipmaps.push({width:t>>f,height:t>>f});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,o=this._sourceTarget;return(o===null||o.width!==n||t&&o.depthBuffer===!1)&&(o!==null&&o.dispose(),this._sourceTarget=bc(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,o){let f=this._boxMesh,m=this._cubeCamera;f.material=o,m.renderTarget=t,m.activeMipmapLevel=n;let y=t.width>>n;t.viewport.set(0,0,y,y),m.update(this._renderer,f),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Wi||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ac()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yd(),this._integrationMaterial=Zd());let n=this._cubeSize,o=t.texture.mipmaps.length-1,f=this._ggxMaterial.uniforms;f.envMap.value=this._sourceTarget.texture;let m=this._integrationMaterial.uniforms;m.envMap.value=this._sourceTarget.texture,m.sourceLod.value=Math.log2(n/Xc);for(let y=0;y<=o;y++){let b=c.lodToRoughness(y,o);if(y>o-qd)m.roughness.value=b,this._renderCube(t,y,this._integrationMaterial);else{let T=b>0?Math.log2(n)+.5*Math.log2(6/(Wc*Math.pow(b,4)))+.5:0;f.roughness.value=b,f.lodBias.value=T,this._renderCube(t,y,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Qd());let o=this._blurMaterial,f=o.uniforms,m=this._sourceTarget;f.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,f.envMap.value=m.texture,this._renderCube(t,0,o),f.envMap.value=t.texture,this._renderCube(m,0,o)}};function bc(c,t,n){return new Ir(c,{minFilter:fi,generateMipmaps:t,type:Xe,colorSpace:$s,depthBuffer:n})}function Fr(c,t,n){return new Le({name:c,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:n,side:mn,blending:ui,depthTest:!1,depthWrite:!1})}function Yd(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wc}u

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
	`)}function Zd(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xc}},`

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
	`)}function Qd(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gd}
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
	`)}function Ac(){return Fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ec(){return Fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jd(c){let t=new WeakMap,n=new WeakMap,o=null;function f(I,k=!1){return I==null?null:k?y(I):m(I)}function m(I){if(I&&I.isTexture){let k=I.mapping;if(k===Va||k===Ga)if(t.has(I)){let H=t.get(I).texture;return b(H,I.mapping)}else{let H=I.image;if(H&&H.height>0){let X=new Ir(H.height);return X.fromEquirectangularTexture(c,I),t.set(I,X),I.addEventListener("dispose",E),b(X.texture,I.mapping)}else return null}}return I}function y(I){if(I&&I.isTexture&&I.isPMREMTexture!==!0){let k=I.mapping,H=k===Va||k===Ga,X=k===Wi||k===Ps;if(H||X){let D=n.get(I),L=D!==void 0?D.texture.pmremVersion:0;if(I.isRenderTargetTexture&&I.pmremVersion!==L)return o===null&&(o=new Ls(c)),D=H?o.fromEquirectangular(I,D):o.fromCubemap(I,D),D.texture.pmremVersion=I.pmremVersion,n.set(I,D),D.texture;if(D!==void 0)return D.texture;{let z=I.image;return H&&z&&z.height>0||X&&z&&T(z)?(o===null&&(o=new Ls(c)),D=H?o.fromEquirectangular(I):o.fromCubemap(I),D.texture.pmremVersion=I.pmremVersion,n.set(I,D),I.addEventListener("dispose",P),D.texture):null}}}return I}function b(I,k){return k===Va?I.mapping=Wi:k===Ga&&(I.mapping=Ps),I}function T(I){let k=0,H=6;for(let X=0;X<H;X++)I[X]!==void 0&&k++;return k===H}function E(I){let k=I.target;k.removeEventListener("dispose",E);let H=t.get(k);H!==void 0&&(t.delete(k),H.dispose())}function P(I){let k=I.target;k.removeEventListener("dispose",P);let H=n.get(k);H!==void 0&&(n.delete(k),H.dispose())}function N(){t=new WeakMap,n=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:f,dispose:N}}function $d(c){let t={};function n(o){if(t[o]!==void 0)return t[o];let f=c.getExtension(o);return t[o]=f,f}return{has:function(o){return n(o)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(o){let f=n(o);return f===null&&Ys("WebGLRenderer: "+o+" extension not supported."),f}}}function Kd(c,t,n,o){let f={},m=new WeakMap,y=new FinalizationRegistry(H=>delete f[H]);function b(H){T(H.target)}function T(H){H.index!==null&&t.remove(H.index);for(let D in H.attributes)t.remove(H.attributes[D]);H.removeEventListener("dispose",b),delete f[H.id],y.unregister(H);let X=m.get(H);X&&(t.remove(X),m.delete(H)),o.releaseStatesOfGeometry(H),H.isInstancedBufferGeometry===!0&&delete H._maxInstanceCount,n.memory.geometries--}function E(H,X){return f[X.id]!==void 0||(X.addEventListener("dispose",b),f[X.id]=new WeakRef(X),y.register(X,X.id,X),n.memory.geometries++),X}function P(H){let X=H.attributes;for(let D in X)t.update(X[D],c.ARRAY_BUFFER)}function N(H){let X=H.index,D=H.attributes.position,L=0;if(D===void 0)return;let z=X!==null?X.array.length:D.array.length/3-1,q=D.count>=65535?ir:nr,Z=new q(Math.ceil(z/3)*6,1),nt=Z.array;if(X!==null){let U=X.array;L=X.version;for(let Y=0,ht=0;Y<z;Y+=3){let rt=U[Y+0],B=U[Y+1],J=U[Y+2];nt[ht++]=rt,nt[ht++]=B,nt[ht++]=B,nt[ht++]=J,nt[ht++]=J,nt[ht++]=rt}}else{L=D.version;for(let U=0,Y=0;U<z;U+=3){let ht=U+0,rt=U+1,B=U+2;nt[Y++]=ht,nt[Y++]=rt,nt[Y++]=rt,nt[Y++]=B,nt[Y++]=B,nt[Y++]=ht}}Z.version=L;let K=m.get(H);K&&t.remove(K),m.set(H,Z)}function I(H){let X=m.get(H);if(X){let D=H.index;D!==null&&X.version<D.version&&N(H)}else N(H);return m.get(H)}function k(){for(let H in f){let X=f[H].deref();X!==void 0&&T(X)}}return{get:E,update:P,getWireframeAttribute:I,dispose:k}}function jd(c,t,n){let o;function f(N){o=N}let m,y;function b(N){m=N.type,y=N.bytesPerElement}function T(N,I){c.drawElements(o,I,m,N*y),n.update(I,o,1)}function E(N,I,k){k!==0&&(c.drawElementsInstanced(o,I,m,N*y,k),n.update(I,o,k))}function P(N,I,k){if(k===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,I,0,m,N,0,k);let X=0;for(let D=0;D<k;D++)X+=I[D];n.update(X,o,1)}this.setMode=f,this.setIndex=b,this.render=T,this.renderInstances=E,this.renderMultiDraw=P}function tp(c){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function o(m,y,b){switch(n.calls++,y){case c.TRIANGLES:n.triangles+=b*(m/3);break;case c.LINES:n.lines+=b*(m/2);break;case c.LINE_STRIP:n.lines+=b*(m-1);break;case c.LINE_LOOP:n.lines+=b*m;break;case c.POINTS:n.points+=b*m;break;default:ne("WebGLInfo: Unknown draw mode:",y);break}}function f(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:f,update:o}}function ep(c,t,n){let o=new WeakMap,f=new Ce;function m(y,b,T){let E=y.morphTargetInfluences,P=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=P!==void 0?P.length:0,I=o.get(b);if(I===void 0||I.count!==N){let ht=function(){U.dispose(),o.delete(b),b.removeEventListener("dispose",ht)};I!==void 0&&I.texture.dispose();let k=b.morphAttributes.position!==void 0,H=b.morphAttributes.normal!==void 0,X=b.morphAttributes.color!==void 0,D=b.morphAttributes.position||[],L=b.morphAttributes.normal||[],z=b.morphAttributes.color||[],q=0;k===!0&&(q=1),H===!0&&(q=2),X===!0&&(q=3);let Z=b.attributes.position.count*q,nt=1;Z>t.maxTextureSize&&(nt=Math.ceil(Z/t.maxTextureSize),Z=t.maxTextureSize);let K=new Float32Array(Z*nt*4*N),U=new js(K,Z,nt,N);U.type=Pn,U.needsUpdate=!0;let Y=q*4;for(let rt=0;rt<N;rt++){let B=D[rt],J=L[rt],C=z[rt],j=Z*nt*4*rt;for(let gt=0;gt<B.count;gt++){let ft=gt*Y;k===!0&&(f.fromBufferAttribute(B,gt),K[j+ft+0]=f.x,K[j+ft+1]=f.y,K[j+ft+2]=f.z,K[j+ft+3]=0),H===!0&&(f.fromBufferAttribute(J,gt),K[j+ft+4]=f.x,K[j+ft+5]=f.y,K[j+ft+6]=f.z,K[j+ft+7]=0),X===!0&&(f.fromBufferAttribute(C,gt),K[j+ft+8]=f.x,K[j+ft+9]=f.y,K[j+ft+10]=f.z,K[j+ft+11]=C.itemSize===4?f.w:1)}}I={count:N,texture:U,size:new Jt(Z,nt)},o.set(b,I),b.addEventListener("dispose",ht)}if(y.isInstancedMesh===!0&&y.morphTexture!==null)T.getUniforms().setValue(c,"morphTexture",y.morphTexture,n);else{let k=0;for(let X=0;X<E.length;X++)k+=E[X];let H=b.morphTargetsRelative?1:1-k;T.getUniforms().setValue(c,"morphTargetBaseInfluence",H),T.getUniforms().setValue(c,"morphTargetInfluences",E)}T.getUniforms().setValue(c,"morphTargetsTexture",I.texture,n),T.getUniforms().setValue(c,"morphTargetsTextureSize",I.size)}return{update:m}}function np(c,t,n,o,f){let m=new WeakMap;function y(E){let P=f.render.frame,N=E.geometry,I=t.get(E,N);if(m.get(I)!==P&&(t.update(I),m.set(I,P)),E.isInstancedMesh&&(E.hasEventListener("dispose",T)===!1&&E.addEventListener("dispose",T),m.get(E)!==P&&(n.update(E.instanceMatrix,c.ARRAY_BUFFER),E.instanceColor!==null&&n.update(E.instanceColor,c.ARRAY_BUFFER),m.set(E,P))),E.isSkinnedMesh){let k=E.skeleton;m.get(k)!==P&&(k.update(),m.set(k,P))}return I}function b(){m=new WeakMap}function T(E){let P=E.target;P.removeEventListener("dispose",T),o.releaseStatesOfObject(P),n.remove(P.instanceMatrix),P.instanceColor!==null&&n.remove(P.instanceColor)}return{update:y,dispose:b}}var ip={[gr]:"LINEAR_TONE_MAPPING",[Mr]:"REINHARD_TONE_MAPPING",[_r]:"CINEON_TONE_MAPPING",[qi]:"ACES_FILMIC_TONE_MAPPING",[yr]:"AGX_TONE_MAPPING",[vr]:"NEUTRAL_TONE_MAPPING",[xr]:"CUSTOM_TONE_MAPPING"};function sp(c,t,n,o,f,m){let y=new Fe(t,n,{type:c,depthBuffer:f,stencilBuffer:m,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),b=null,T=null,E=null,P=new _n;P.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),P.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let N=new As({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),I=new ke(P,N),k=new Hi(-1,1,1,-1,0,1),H=null,X=null,D=!1,L,z=null,q=[],Z=!1;this.setSize=function(nt,K){y.setSize(nt,K),b!==null&&b.setSize(nt,K),T!==null&&T.setSize(nt,K);for(let U=0;U<q.length;U++){let Y=q[U];Y.setSize&&Y.setSize(nt,K)}},this.setEffects=function(nt){q=nt,Z=q.length>0&&q[0].isRenderPass===!0;let K=y.width,U=y.height;q.length>0&&b===null&&(b=new Fe(K,U,{type:Xe,depthBuffer:!1,stencilBuffer:!1}),T=new Fe(K,U,{type:Xe,depthBuffer:!1,stencilBuffer:!1}));let Y=f===!0&&q.some(ht=>ht.needsDepthTexture===!0);Y!==(y.depthTexture!==null)&&(Y===!0&&E===null&&(E=new hi(K,U),m===!0&&(E.format=di,E.type=Xi)),y.dispose(),y.depthTexture=Y?E:null,y.resolveDepthBuffer=Y,y.storeMultisampledDepthBuffer=Y);for(let ht=0;ht<q.length;ht++){let rt=q[ht];rt.setSize&&rt.setSize(K,U),Y&&rt.needsDepthTexture===!0&&rt.setDepthTexture&&rt.setDepthTexture(E)}},this.begin=function(nt,K){if(D||nt.toneMapping===Zn&&q.length===0)return!1;if(z=K,K!==null){let U=K.width,Y=K.height;(y.width!==U||y.height!==Y)&&this.setSize(U,Y)}return Z===!1&&nt.setRenderTarget(y),L=nt.toneMapping,nt.toneMapping=Zn,!0},this.hasRenderPass=function(){return Z},this.end=function(nt,K){nt.toneMapping=L,D=!0;let U=y,Y=b;for(let ht=0;ht<q.length;ht++){let rt=q[ht];rt.enabled!==!1&&(rt.render(nt,Y,U,K),rt.needsSwap!==!1&&(U=Y,Y=Y===b?T:b))}if(H!==nt.outputColorSpace||X!==nt.toneMapping){H=nt.outputColorSpace,X=nt.toneMapping,N.defines={},le.getTransfer(H)===ye&&(N.defines.SRGB_TRANSFER="");let ht=ip[X];ht&&(N.defines[ht]=""),N.needsUpdate=!0}N.uniforms.tDiffuse.value=U.texture,nt.setRenderTarget(z),nt.render(I,k),z=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){y.dispose(),b!==null&&b.dispose(),T!==null&&T.dispose(),P.dispose(),N.dispose()}}var Yc=new cn,Zc=new hi(1,1),Qc=new lr(1),Jc=new js,$c=new Aa,Kc=new or,Tc=[],wc=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function Ns(c,t,n){let o=c[0];if(o<=0||o>0)return c;let f=t*n,m=Tc[f];if(m===void 0&&(m=new Float32Array(f),Tc[f]=m),t!==0){o.toArray(m,0);for(let y=1,b=0;y!==t;++y)b+=n,c[y].toArray(m,b)}return m}function Ye(c,t){if(c.length!==t.length)return!1;for(let n=0,o=c.length;n<o;n++)if(c[n]!==t[n])return!1;return!0}function Ze(c,t){for(let n=0,o=t.length;n<o;n++)c[n]=t[n]}function ko(c,t){let n=wc[t];n===void 0&&(n=new Int32Array(t),wc[t]=n);for(let o=0;o!==t;++o)n[o]=c.allocateTextureUnit();return n}function rp(c,t){let n=this.cache;n[0]!==t&&(c.uniform1f(this.addr,t),n[0]=t)}function ap(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ye(n,t))return;c.uniform2fv(this.addr,t),Ze(n,t)}}function op(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ye(n,t))return;c.uniform3fv(this.addr,t),Ze(n,t)}}function lp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ye(n,t))return;c.uniform4fv(this.addr,t),Ze(n,t)}}function cp(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Ye(n,t))return;c.uniformMatrix2fv(this.addr,!1,t),Ze(n,t)}else{if(Ye(n,o))return;Pc.set(o),c.uniformMatrix2fv(this.addr,!1,Pc),Ze(n,o)}}function hp(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Ye(n,t))return;c.uniformMatrix3fv(this.addr,!1,t),Ze(n,t)}else{if(Ye(n,o))return;Cc.set(o),c.uniformMatrix3fv(this.addr,!1,Cc),Ze(n,o)}}function up(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Ye(n,t))return;c.uniformMatrix4fv(this.addr,!1,t),Ze(n,t)}else{if(Ye(n,o))return;Rc.set(o),c.uniformMatrix4fv(this.addr,!1,Rc),Ze(n,o)}}function fp(c,t){let n=this.cache;n[0]!==t&&(c.uniform1i(this.addr,t),n[0]=t)}function dp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ye(n,t))return;c.uniform2iv(this.addr,t),Ze(n,t)}}function pp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ye(n,t))return;c.uniform3iv(this.addr,t),Ze(n,t)}}function mp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ye(n,t))return;c.uniform4iv(this.addr,t),Ze(n,t)}}function gp(c,t){let n=this.cache;n[0]!==t&&(c.uniform1ui(this.addr,t),n[0]=t)}function Mp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ye(n,t))return;c.uniform2uiv(this.addr,t),Ze(n,t)}}function _p(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ye(n,t))return;c.uniform3uiv(this.addr,t),Ze(n,t)}}function xp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ye(n,t))return;c.uniform4uiv(this.addr,t),Ze(n,t)}}function Lo(c){return c.version===0&&(c.compareFunction=F0,c.needsUpdate=!0),c}function yp(c,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(c.uniform1i(this.addr,f),o[0]=f);let m;this.type===c.SAMPLER_2D_SHADOW?m=Lo(Zc):m=Yc,n.setTexture2D(t||m,f)}function vp(c,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(c.uniform1i(this.addr,f),o[0]=f),n.setTexture3D(t||$c,f)}function Sp(c,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(c.uniform1i(this.addr,f),o[0]=f);let m;this.type===c.SAMPLER_CUBE_SHADOW?m=Lo(Qc):m=Kc,n.setTextureCube(t||m,f)}function bp(c,t,n){let o=this.cache,f=n.allocateTextureUnit();o[0]!==f&&(c.uniform1i(this.addr,f),o[0]=f),n.setTexture2DArray(t||Jc,f)}function Ap(c){switch(c){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return lp;case 35674:return cp;case 35675:return hp;case 35676:return up;case 5124:case 35670:return fp;case 35667:case 35671:return dp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return Mp;case 36295:return _p;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return bp}}function Ep(c,t){c.uniform1fv(this.addr,t)}function Tp(c,t){let n=Ns(t,this.size,2);c.uniform2fv(this.addr,n)}function wp(c,t){let n=Ns(t,this.size,3);c.uniform3fv(this.addr,n)}function Rp(c,t){let n=Ns(t,this.size,4);c.uniform4fv(this.addr,n)}function Cp(c,t){let n=Ns(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,n)}function Pp(c,t){let n=Ns(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,n)}function Ip(c,t){let n=Ns(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,n)}function Fp(c,t){c.uniform1iv(this.addr,t)}function kp(c,t){c.uniform2iv(this.addr,t)}function Lp(c,t){c.uniform3iv(this.addr,t)}function Np(c,t){c.uniform4iv(this.addr,t)}function Dp(c,t){c.uniform1uiv(this.addr,t)}function Up(c,t){c.uniform2uiv(this.addr,t)}function Op(c,t){c.uniform3uiv(this.addr,t)}function Bp(c,t){c.uniform4uiv(this.addr,t)}function zp(c,t,n){let o=this.cache,f=t.length,m=ko(n,f);Ye(o,m)||(c.uniform1iv(this.addr,m),Ze(o,m));let y;this.type===c.SAMPLER_2D_SHADOW?y=Lo(Zc):y=Yc;for(let b=0;b!==f;++b)n.setTexture2D(t[b]||y,m[b])}function Hp(c,t,n){let o=this.cache,f=t.length,m=ko(n,f);Ye(o,m)||(c.uniform1iv(this.addr,m),Ze(o,m));for(let y=0;y!==f;++y)n.setTexture3D(t[y]||$c,m[y])}function Vp(c,t,n){let o=this.cache,f=t.length,m=ko(n,f);Ye(o,m)||(c.uniform1iv(this.addr,m),Ze(o,m));let y;this.type===c.SAMPLER_CUBE_SHADOW?y=Lo(Qc):y=Kc;for(let b=0;b!==f;++b)n.setTextureCube(t[b]||y,m[b])}function Gp(c,t,n){let o=this.cache,f=t.length,m=ko(n,f);Ye(o,m)||(c.uniform1iv(this.addr,m),Ze(o,m));for(let y=0;y!==f;++y)n.setTexture2DArray(t[y]||Jc,m[y])}function qp(c){switch(c){case 5126:return Ep;case 35664:return Tp;case 35665:return wp;case 35666:return Rp;case 35674:return Cp;case 35675:return Pp;case 35676:return Ip;case 5124:case 35670:return Fp;case 35667:case 35671:return kp;case 35668:case 35672:return Lp;case 35669:case 35673:return Np;case 5125:return Dp;case 36294:return Up;case 36295:return Op;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Gp}}var W0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.setValue=Ap(n.type)}},X0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=qp(n.type)}},Y0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,o){let f=this.seq;for(let m=0,y=f.length;m!==y;++m){let b=f[m];b.setValue(t,n[b.id],o)}}},G0=/(\w+)(\])?(\[|\.)?/g;function Ic(c,t){c.seq.push(t),c.map[t.id]=t}function Wp(c,t,n){let o=c.name,f=o.length;for(G0.lastIndex=0;;){let m=G0.exec(o),y=G0.lastIndex,b=m[1],T=m[2]==="]",E=m[3];if(T&&(b=b|0),E===void 0||E==="["&&y+2===f){Ic(n,E===void 0?new W0(b,c,t):new X0(b,c,t));break}else{let N=n.map[b];N===void 0&&(N=new Y0(b),Ic(n,N)),n=N}}}var ks=class{constructor(t,n){this.seq=[],this.map={};let o=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let y=0;y<o;++y){let b=t.getActiveUniform(n,y),T=t.getUniformLocation(n,b.name);Wp(b,T,this)}let f=[],m=[];for(let y of this.seq)y.type===t.SAMPLER_2D_SHADOW||y.type===t.SAMPLER_CUBE_SHADOW||y.type===t.SAMPLER_2D_ARRAY_SHADOW?f.push(y):m.push(y);f.length>0&&(this.seq=f.concat(m))}setValue(t,n,o,f){let m=this.map[n];m!==void 0&&m.setValue(t,o,f)}setOptional(t,n,o){let f=n[o];f!==void 0&&this.setValue(t,o,f)}static upload(t,n,o,f){for(let m=0,y=n.length;m!==y;++m){let b=n[m],T=o[b.id];T.needsUpdate!==!1&&b.setValue(t,T.value,f)}}static seqWithValue(t,n){let o=[];for(let f=0,m=t.length;f!==m;++f){let y=t[f];y.id in n&&o.push(y)}return o}};function Fc(c,t,n){let o=c.createShader(t);return c.shaderSource(o,n),c.compileShader(o),o}var Xp=37297,Yp=0;function Zp(c,t){let n=c.split(`
`),o=[],f=Math.max(t-6,0),m=Math.min(t+6,n.length);for(let y=f;y<m;y++){let b=y+1;o.push(`${b===t?">":" "} ${b}: ${n[y]}`)}return o.join(`
`)}var kc=new ie;function Qp(c){le._getMatrix(kc,le.workingColorSpace,c);let t=`mat3( ${kc.elements.map(n=>n.toFixed(4))} )`;switch(le.getTransfer(c)){case Ks:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function Lc(c,t,n){let o=c.getShaderParameter(t,c.COMPILE_STATUS),m=(c.getShaderInfoLog(t)||"").trim();if(o&&m==="")return"";let y=/ERROR: 0:(\d+)/.exec(m);if(y){let b=parseInt(y[1]);return n.toUpperCase()+`

`+m+`

`+Zp(c.getShaderSource(t),b)}else return m}function Jp(c,t){let n=Qp(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $p={[gr]:"Linear",[Mr]:"Reinhard",[_r]:"Cineon",[qi]:"ACESFilmic",[yr]:"AgX",[vr]:"Neutral",[xr]:"Custom"};function Kp(c,t){let n=$p[t];return n===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+c+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+c+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Io=new ot;function jp(){le.getLuminanceCoefficients(Io);let c=Io.x.toFixed(4),t=Io.y.toFixed(4),n=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function e1(c){let t=[];for(let n in c){let o=c[n];o!==!1&&t.push("#define "+n+" "+o)}return t.join(`
`)}function n1(c,t){let n={},o=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let f=0;f<o;f++){let m=c.getActiveAttrib(t,f),y=m.name,b=1;m.type===c.FLOAT_MAT2&&(b=2),m.type===c.FLOAT_MAT3&&(b=3),m.type===c.FLOAT_MAT4&&(b=4),n[y]={type:m.type,location:c.getAttribLocation(t,y),locationSize:b}}return n}function Pr(c){return c!==""}function Nc(c,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dc(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Z0(c){return c.replace(i1,s1)}function s1(c,t){let n=oe[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Z0(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(c){return c.replace(r1,a1)}function a1(c,t,n,o){let f="";for(let m=parseInt(t);m<parseInt(n);m++)f+=o.replace(/\[\s*i\s*\]/g,"[ "+m+" ]").replace(/UNROLLED_LOOP_INDEX/g,m);return f}function Oc(c){let t=`precision ${c.precision} float;
	precision ${c.precision} int;
	precision ${c.precision} sampler2D;
	precision ${c.precision} samplerCube;
	precision ${c.precision} sampler3D;
	precision ${c.precision} sampler2DArray;
	precision ${c.precision} sampler2DShadow;
	precision ${c.precision} samplerCubeShadow;
	precision ${c.precision} sampler2DArrayShadow;
	precision ${c.precision} isampler2D;
	precision ${c.precision} isampler3D;
	precision ${c.precision} isamplerCube;
	precision ${c.precision} isampler2DArray;
	precision ${c.precision} usampler2D;
	precision ${c.precision} usampler3D;
	precision ${c.precision} usamplerCube;
	precision ${c.precision} usampler2DArray;
	`;return c.precision==="highp"?t+=`
#define HIGH_PRECISION`:c.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:c.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var o1={[mr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function l1(c){return o1[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c1={[Ps]:"ENVMAP_MODE_REFRACTION"};function h1(c){return c.envMap===!1?"ENVMAP_MODE_REFLECTION":c1[c.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u1={[S0]:"ENVMAP_BLENDING_MULTIPLY",[ec]:"ENVMAP_BLENDING_MIX",[nc]:"ENVMAP_BLENDING_ADD"};function f1(c){return c.envMap===!1?"ENVMAP_BLENDING_NONE":u1[c.combine]||"ENVMAP_BLENDING_NONE"}function d1(c,t,n,o){let f=c.getContext(),m=n.defines,y=n.vertexShader,b=n.fragmentShader,T=l1(n),E=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",P=h1(n),N=f1(n),I=t1(n),k=e1(m),H=f.createProgram(),X,D,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(X=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k].filter(Pr).join(`
`),X.length>0&&(X+=`
`),D=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k].filter(Pr).join(`
`),D.length>0&&(D+=`
`)):(X=[Oc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+P:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),D=[Oc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,k,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+E:"",n.envMap?"#define "+P:"",n.envMap?"#define "+N:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zn?"#define TONE_MAPPING":"",n.toneMapping!==Zn?oe.tonemapping_pars_fragment:"",n.toneMapping!==Zn?Kp("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Jp("linearToOutputTexel",n.outputColorSpace),jp(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Pr).join(`
`)),y=Z0(y),y=Nc(y,n),y=Dc(y,n),b=Z0(b),b=Nc(b,n),b=Dc(b,n),y=Uc(y),b=Uc(b),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,X=[I,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+X,D=["#define varying in",n.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D);let z=L+X+y,q=L+D+b,Z=Fc(f,f.VERTEX_SHADER,z),nt=Fc(f,f.FRAGMENT_SHADER,q);f.attachShader(H,Z),f.attachShader(H,nt),n.index0AttributeName!==void 0?f.bindAttribLocation(H,0,n.index0AttributeName):n.hasPositionAttribute===!0&&f.bindAttribLocation(H,0,"position"),f.linkProgram(H);function K(rt){if(c.debug.checkShaderErrors){let B=f.getProgramInfoLog(H)||"",J=f.getShaderInfoLog(Z)||"",C=f.getShaderInfoLog(nt)||"",j=B.trim(),gt=J.trim(),ft=C.trim(),et=!0,wt=!0;if(f.getProgramParameter(H,f.LINK_STATUS)===!1)if(et=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(f,H,Z,nt);else{let _t=Lc(f,Z,"vertex"),bt=Lc(f,nt,"fragment");ne("WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(H,f.VALIDATE_STATUS)+`

Material Name: `+rt.name+`
Material Type: `+rt.type+`

Program Info Log: `+j+`
`+_t+`
`+bt)}else j!==""?Kt("WebGLProgram: Program Info Log:",j):(gt===""||ft==="")&&(wt=!1);wt&&(rt.diagnostics={runnable:et,programLog:j,vertexShader:{log:gt,prefix:X},fragmentShader:{log:ft,prefix:D}})}f.deleteShader(Z),f.deleteShader(nt),U=new ks(f,H),Y=n1(f,H)}let U;this.getUniforms=function(){return U===void 0&&K(this),U};let Y;this.getAttributes=function(){return Y===void 0&&K(this),Y};let ht=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ht===!1&&(ht=f.getProgramParameter(H,Xp)),ht},this.destroy=function(){o.releaseStatesOfProgram(this),f.deleteProgram(H),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yp++,this.cacheKey=t,this.usedTimes=1,this.program=H,this.vertexShader=Z,this.fragmentShader=nt,this}var p1=0,Q0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,o){let f=this._getShaderCacheForMaterial(t);return f.has(n)===!1&&(f.add(n),n.usedTimes++),f.has(o)===!1&&(f.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let o of n)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,o=n.get(t);return o===void 0&&(o=new Set,n.set(t,o)),o}_getShaderStage(t){let n=this.shaderCache,o=n.get(t);return o===void 0&&(o=new J0(t),n.set(t,o)),o}},J0=class{constructor(t){this.id=p1++,this.code=t,this.usedTimes=0}};function m1(c){return c===Ci||c===wr||c===Rr}function g1(c,t,n,o,f,m){let y=new tr,b=new Q0,T=new Set,E=[],P=new Map,N=o.logarithmicDepthBuffer,I={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function k(U){return T.add(U),U===0?"uv":`uv${U}`}function H(U,Y,ht,rt,B,J){let C=rt.fog,j=B.geometry,gt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?rt.environment:null,ft=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,et=t.get(U.envMap||gt,ft),wt=I[U.type],_t=o.precision;U.precision!==null&&(_t=o.getMaxPrecision(U.precision),_t!==U.precision&&Kt("WebGLProgram.getParameters:",U.precision,"not supported, using",_t,"instead."));let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,At=bt!==void 0?bt.length:0,Xt=0;j.morphAttributes.position!==void 0&&(Xt=1),j.morphAttributes.normal!==void 0&&(Xt=2),j.morphAttributes.color!==void 0&&(Xt=3);let te,yt,Dt,R;if(wt){let Ot=Jn[wt];te=Ot.vertexShader,yt=Ot.fragmentShader}else{te=U.vertexShader,yt=U.fragmentShader;let Ot=b.getVertexShaderStage(U),_e=b.getFragmentShaderStage(U);b.update(U,Ot,_e),Dt=Ot.id,R=_e.id}let Rt=c.getRenderTarget(),zt=c.state.buffers.depth.getReversed(),lt=B.isInstancedMesh===!0,Vt=B.isBatchedMesh===!0,qt=!!U.map,ge=!!U.matcap,ve=!!et,se=ve&&et.isPMREMTexture===!0,qe=!!U.aoMap,Ne=!!U.lightMap,tn=!!U.bumpMap&&U.wireframe===!1,Te=!!U.normalMap,En=!!U.displacementMap,De=!!U.emissiveMap,Mn=!!U.metalnessMap,en=!!U.roughnessMap,fn=U.anisotropy>0,at=U.clearcoat>0,an=U.diffuseRoughness>0,Ee=U.dispersion>0,Me=U.retroreflectivity>0,Ut=U.iridescence>0,Ue=U.sheen>0,$t=U.transmission>0,ee=fn&&!!U.anisotropyMap,Q=at&&!!U.clearcoatMap,O=at&&!!U.clearcoatNormalMap,ut=at&&!!U.clearcoatRoughnessMap,Et=an&&!!U.diffuseRoughnessMap,St=Ut&&!!U.iridescenceMap,Tt=Ut&&!!U.iridescenceThicknessMap,kt=Ue&&!!U.sheenColorMap,mt=Ue&&!!U.sheenRoughnessMap,xt=!!U.specularMap,Lt=!!U.specularColorMap,it=!!U.specularIntensityMap,Mt=$t&&!!U.transmissionMap,dt=$t&&!!U.thicknessMap,Ft=!!U.gradientMap,Pt=!!U.alphaMap,It=U.alphaTest>0,Wt=!!U.alphaHash,re=!!U.extensions,Ct=Zn;U.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Ct=c.toneMapping);let Zt=se?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,ae={shaderID:wt,shaderType:U.type,shaderName:U.name,vertexShader:te,fragmentShader:yt,defines:U.defines,customVertexShaderID:Dt,customFragmentShaderID:R,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:_t,batching:Vt,batchingColor:Vt&&B._colorsTexture!==null,instancing:lt,instancingColor:lt&&B.instanceColor!==null,instancingMorph:lt&&B.morphTexture!==null,outputColorSpace:Rt===null?c.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!U.alphaToCoverage,map:qt,matcap:ge,envMap:ve,envMapMode:ve&&et.mapping,envMapPMREM:se,envMapMaxLod:se?Zt.length-1:null,envMapSize:se?Zt[0].width:null,aoMap:qe,lightMap:Ne,bumpMap:tn,normalMap:Te,displacementMap:En,emissiveMap:De,normalMapObjectSpace:Te&&U.normalMapType===rc,normalMapTangentSpace:Te&&U.normalMapType===Co,packedNormalMap:Te&&U.normalMapType===Co&&m1(U.normalMap.format),metalnessMap:Mn,roughnessMap:en,anisotropy:fn,anisotropyMap:ee,clearcoat:at,clearcoatMap:Q,clearcoatNormalMap:O,clearcoatRoughnessMap:ut,diffuseRoughness:an,diffuseRoughnessMap:Et,dispersion:Ee,retroreflection:Me,iridescence:Ut,iridescenceMap:St,iridescenceThicknessMap:Tt,sheen:Ue,sheenColorMap:kt,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:Lt,specularIntensityMap:it,transmission:$t,transmissionMap:Mt,thicknessMap:dt,gradientMap:Ft,opaque:U.transparent===!1&&U.blending===Cs&&U.alphaToCoverage===!1,alphaMap:Pt,alphaTest:It,alphaHash:Wt,combine:U.combine,mapUv:qt&&k(U.map.channel),aoMapUv:qe&&k(U.aoMap.channel),lightMapUv:Ne&&k(U.lightMap.channel),bumpMapUv:tn&&k(U.bumpMap.channel),normalMapUv:Te&&k(U.normalMap.channel),displacementMapUv:En&&k(U.displacementMap.channel),emissiveMapUv:De&&k(U.emissiveMap.channel),metalnessMapUv:Mn&&k(U.metalnessMap.channel),roughnessMapUv:en&&k(U.roughnessMap.channel),anisotropyMapUv:ee&&k(U.anisotropyMap.channel),clearcoatMapUv:Q&&k(U.clearcoatMap.channel),clearcoatNormalMapUv:O&&k(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&k(U.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&k(U.diffuseRoughnessMap.channel),iridescenceMapUv:St&&k(U.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&k(U.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&k(U.sheenColorMap.channel),sheenRoughnessMapUv:mt&&k(U.sheenRoughnessMap.channel),specularMapUv:xt&&k(U.specularMap.channel),specularColorMapUv:Lt&&k(U.specularColorMap.channel),specularIntensityMapUv:it&&k(U.specularIntensityMap.channel),transmissionMapUv:Mt&&k(U.transmissionMap.channel),thicknessMapUv:dt&&k(U.thicknessMap.channel),alphaMapUv:Pt&&k(U.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Te||fn),vertexNormals:!!j.attributes.normal,vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(qt||Pt),fog:!!C,useFog:U.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:U.wireframe===!1&&(U.flatShading===!0||j.attributes.normal===void 0&&Te===!1&&(U.isMeshLambertMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isMeshPhysicalMaterial)),sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:zt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Xt,numSunLights:Y.sun.length,numDirLights:Y.directional.length,numPointLights:Y.point.length,numSpotLights:Y.spot.length,numSpotLightMaps:Y.spotLightMap.length,numRectAreaLights:Y.rectArea.length,numHemiLights:Y.hemi.length,numSunLightShadows:Y.sunShadowMap.length,numDirLightShadows:Y.directionalShadowMap.length,numPointLightShadows:Y.pointShadowMap.length,numSpotLightShadows:Y.spotShadowMap.length,numSpotLightShadowsWithMaps:Y.numSpotLightShadowsWithMaps,numLightProbes:Y.numLightProbes,numLightProbeGrids:J.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:m.numPlanes,numClipIntersection:m.numIntersection,dithering:U.dithering,shadowMapEnabled:c.shadowMap.enabled&&ht.length>0,shadowMapType:c.shadowMap.type,toneMapping:Ct,decodeVideoTexture:qt&&U.map.isVideoTexture===!0&&le.getTransfer(U.map.colorSpace)===ye,decodeVideoTextureEmissive:De&&U.emissiveMap.isVideoTexture===!0&&le.getTransfer(U.emissiveMap.colorSpace)===ye,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===xn,flipSided:U.side===mn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:re&&U.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&U.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return ae.vertexUv1s=T.has(1),ae.vertexUv2s=T.has(2),ae.vertexUv3s=T.has(3),T.clear(),ae}function X(U){let Y=[];if(U.shaderID?Y.push(U.shaderID):(Y.push(U.customVertexShaderID),Y.push(U.customFragmentShaderID)),U.defines!==void 0)for(let ht in U.defines)Y.push(ht),Y.push(U.defines[ht]);return U.isRawShaderMaterial===!1&&(D(Y,U),L(Y,U),Y.push(c.outputColorSpace)),Y.push(U.customProgramCacheKey),Y.join()}function D(U,Y){U.push(Y.precision),U.push(Y.outputColorSpace),U.push(Y.envMapMode),U.push(Y.envMapPMREM),U.push(Y.envMapMaxLod),U.push(Y.envMapSize),U.push(Y.mapUv),U.push(Y.alphaMapUv),U.push(Y.lightMapUv),U.push(Y.aoMapUv),U.push(Y.bumpMapUv),U.push(Y.normalMapUv),U.push(Y.displacementMapUv),U.push(Y.emissiveMapUv),U.push(Y.metalnessMapUv),U.push(Y.roughnessMapUv),U.push(Y.anisotropyMapUv),U.push(Y.clearcoatMapUv),U.push(Y.clearcoatNormalMapUv),U.push(Y.clearcoatRoughnessMapUv),U.push(Y.diffuseRoughnessMapUv),U.push(Y.iridescenceMapUv),U.push(Y.iridescenceThicknessMapUv),U.push(Y.sheenColorMapUv),U.push(Y.sheenRoughnessMapUv),U.push(Y.specularMapUv),U.push(Y.specularColorMapUv),U.push(Y.specularIntensityMapUv),U.push(Y.transmissionMapUv),U.push(Y.thicknessMapUv),U.push(Y.combine),U.push(Y.fogExp2),U.push(Y.sizeAttenuation),U.push(Y.morphTargetsCount),U.push(Y.numSunLights),U.push(Y.numDirLights),U.push(Y.numPointLights),U.push(Y.numSpotLights),U.push(Y.numSpotLightMaps),U.push(Y.numHemiLights),U.push(Y.numRectAreaLights),U.push(Y.numSunLightShadows),U.push(Y.numDirLightShadows),U.push(Y.numPointLightShadows),U.push(Y.numSpotLightShadows),U.push(Y.numSpotLightShadowsWithMaps),U.push(Y.numLightProbes),U.push(Y.numLightProbeGrids),U.push(Y.shadowMapType),U.push(Y.toneMapping),U.push(Y.numClippingPlanes),U.push(Y.numClipIntersection),U.push(Y.depthPacking)}function L(U,Y){y.disableAll(),Y.instancing&&y.enable(0),Y.instancingColor&&y.enable(1),Y.instancingMorph&&y.enable(2),Y.matcap&&y.enable(3),Y.envMap&&y.enable(4),Y.normalMapObjectSpace&&y.enable(5),Y.normalMapTangentSpace&&y.enable(6),Y.clearcoat&&y.enable(7),Y.iridescence&&y.enable(8),Y.alphaTest&&y.enable(9),Y.vertexColors&&y.enable(10),Y.vertexAlphas&&y.enable(11),Y.vertexUv1s&&y.enable(12),Y.vertexUv2s&&y.enable(13),Y.vertexUv3s&&y.enable(14),Y.vertexTangents&&y.enable(15),Y.anisotropy&&y.enable(16),Y.alphaHash&&y.enable(17),Y.batching&&y.enable(18),Y.dispersion&&y.enable(19),Y.retroreflection&&y.enable(24),Y.diffuseRoughness&&y.enable(25),Y.batchingColor&&y.enable(20),Y.gradientMap&&y.enable(21),Y.packedNormalMap&&y.enable(22),Y.vertexNormals&&y.enable(23),U.push(y.mask),y.disableAll(),Y.fog&&y.enable(0),Y.useFog&&y.enable(1),Y.flatShading&&y.enable(2),Y.logarithmicDepthBuffer&&y.enable(3),Y.reversedDepthBuffer&&y.enable(4),Y.skinning&&y.enable(5),Y.morphTargets&&y.enable(6),Y.morphNormals&&y.enable(7),Y.morphColors&&y.enable(8),Y.premultipliedAlpha&&y.enable(9),Y.shadowMapEnabled&&y.enable(10),Y.doubleSided&&y.enable(11),Y.flipSided&&y.enable(12),Y.useDepthPacking&&y.enable(13),Y.dithering&&y.enable(14),Y.transmission&&y.enable(15),Y.sheen&&y.enable(16),Y.opaque&&y.enable(17),Y.pointsUvs&&y.enable(18),Y.decodeVideoTexture&&y.enable(19),Y.decodeVideoTextureEmissive&&y.enable(20),Y.alphaToCoverage&&y.enable(21),Y.numLightProbeGrids>0&&y.enable(22),Y.hasPositionAttribute&&y.enable(23),U.push(y.mask)}function z(U){let Y=I[U.type],ht;if(Y){let rt=Jn[Y];ht=mi.clone(rt.uniforms)}else ht=U.uniforms;return ht}function q(U,Y){let ht=P.get(Y);return ht!==void 0?++ht.usedTimes:(ht=new d1(c,Y,U,f),E.push(ht),P.set(Y,ht)),ht}function Z(U){if(--U.usedTimes===0){let Y=E.indexOf(U);E[Y]=E[E.length-1],E.pop(),P.delete(U.cacheKey),U.destroy()}}function nt(U){b.remove(U)}function K(){b.dispose()}return{getParameters:H,getProgramCacheKey:X,getUniforms:z,acquireProgram:q,releaseProgram:Z,releaseShaderCache:nt,programs:E,dispose:K}}function M1(){let c=new WeakMap;function t(y){return c.has(y)}function n(y){let b=c.get(y);return b===void 0&&(b={},c.set(y,b)),b}function o(y){c.delete(y)}function f(y,b,T){c.get(y)[b]=T}function m(){c=new WeakMap}return{has:t,get:n,remove:o,update:f,dispose:m}}function _1(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.materialVariant!==t.materialVariant?c.materialVariant-t.materialVariant:c.z!==t.z?c.z-t.z:c.id-t.id}function Bc(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function zc(){let c=[],t=0,n=[],o=[],f=[];function m(){t=0,n.length=0,o.length=0,f.length=0}function y(I){let k=0;return I.isInstancedMesh&&(k+=2),I.isSkinnedMesh&&(k+=1),k}function b(I,k,H,X,D,L){let z=c[t];return z===void 0?(z={id:I.id,object:I,geometry:k,material:H,materialVariant:y(I),groupOrder:X,renderOrder:I.renderOrder,z:D,group:L},c[t]=z):(z.id=I.id,z.object=I,z.geometry=k,z.material=H,z.materialVariant=y(I),z.groupOrder=X,z.renderOrder=I.renderOrder,z.z=D,z.group=L),t++,z}function T(I,k,H,X,D,L,z){z.reversedDepth===!0&&(D=-D);let q=b(I,k,H,X,D,L);H.transmission>0?o.push(q):H.transparent===!0?f.push(q):n.push(q)}function E(I,k,H,X,D,L){let z=b(I,k,H,X,D,L);H.transmission>0?o.unshift(z):H.transparent===!0?f.unshift(z):n.unshift(z)}function P(I,k){n.length>1&&n.sort(I||_1),o.length>1&&o.sort(k||Bc),f.length>1&&f.sort(k||Bc)}function N(){for(let I=t,k=c.length;I<k;I++){let H=c[I];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:n,transmissive:o,transparent:f,init:m,push:T,unshift:E,finish:N,sort:P}}function x1(){let c=new WeakMap;function t(o,f){let m=c.get(o),y;return m===void 0?(y=new zc,c.set(o,[y])):f>=m.length?(y=new zc,m.push(y)):y=m[f],y}function n(){c=new WeakMap}return{get:t,dispose:n}}function y1(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new ot,color:new Gt};break;case"SpotLight":n={position:new ot,direction:new ot,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ot,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ot,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":n={color:new Gt,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return c[t.id]=n,n}}}function v1(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=n,n}}}var S1=0;function b1(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function A1(c){let t=new y1,n=v1(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)o.probe.push(new ot);let f=new ot,m=new Se,y=new Se;function b(E){let P=0,N=0,I=0;for(let J=0;J<9;J++)o.probe[J].set(0,0,0);let k=0,H=0,X=0,D=0,L=0,z=0,q=0,Z=0,nt=0,K=0,U=0,Y=0,ht=0,rt=0;E.sort(b1);for(let J=0,C=E.length;J<C;J++){let j=E[J],gt=j.color,ft=j.intensity,et=j.distance,wt=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===Ci?wt=j.shadow.map.texture:wt=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)P+=gt.r*ft,N+=gt.g*ft,I+=gt.b*ft;else if(j.isLightProbe){for(let _t=0;_t<9;_t++)o.probe[_t].addScaledVector(j.sh.coefficients[_t],ft);rt++}else if(j.isSunLight){let _t=t.get(j);if(_t.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let bt=j.shadow,At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),o.sunShadow[H]=At,o.sunShadowMap[H]=wt;let Xt=bt.getViewportCount();for(let te=0;te<Xt;te++)o.sunShadowMatrix[X+te]=bt.getMatrix(te),o.sunShadowCascade[X+te]=bt._cascadeData[te];X+=Xt,H++}o.sun[k]=_t,k++}else if(j.isDirectionalLight){let _t=t.get(j);if(_t.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let bt=j.shadow,At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,o.directionalShadow[D]=At,o.directionalShadowMap[D]=wt,o.directionalShadowMatrix[D]=j.shadow.matrix,nt++}o.directional[D]=_t,D++}else if(j.isSpotLight){let _t=t.get(j);_t.position.setFromMatrixPosition(j.matrixWorld),_t.color.copy(gt).multiplyScalar(ft),_t.distance=et,_t.coneCos=Math.cos(j.angle),_t.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),_t.decay=j.decay,o.spot[z]=_t;let bt=j.shadow;if(j.map&&(o.spotLightMap[Y]=j.map,Y++,bt.updateMatrices(j),j.castShadow&&ht++),o.spotLightMatrix[z]=bt.matrix,j.castShadow){let At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,o.spotShadow[z]=At,o.spotShadowMap[z]=wt,U++}z++}else if(j.isRectAreaLight){let _t=t.get(j);_t.color.copy(gt).multiplyScalar(ft),_t.halfWidth.set(j.width*.5,0,0),_t.halfHeight.set(0,j.height*.5,0),o.rectArea[q]=_t,q++}else if(j.isPointLight){let _t=t.get(j);if(_t.color.copy(j.color).multiplyScalar(j.intensity),_t.distance=j.distance,_t.decay=j.decay,j.castShadow){let bt=j.shadow,At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,At.shadowCameraNear=bt.camera.near,At.shadowCameraFar=bt.camera.far,o.pointShadow[L]=At,o.pointShadowMap[L]=wt,o.pointShadowMatrix[L]=j.shadow.matrix,K++}o.point[L]=_t,L++}else if(j.isHemisphereLight){let _t=t.get(j);_t.skyColor.copy(j.color).multiplyScalar(ft),_t.groundColor.copy(j.groundColor).multiplyScalar(ft),o.hemi[Z]=_t,Z++}}q>0&&(c.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ht.LTC_FLOAT_1,o.rectAreaLTC2=Ht.LTC_FLOAT_2):(o.rectAreaLTC1=Ht.LTC_HALF_1,o.rectAreaLTC2=Ht.LTC_HALF_2)),o.ambient[0]=P,o.ambient[1]=N,o.ambient[2]=I;let B=o.hash;(B.sunLength!==k||B.directionalLength!==D||B.pointLength!==L||B.spotLength!==z||B.rectAreaLength!==q||B.hemiLength!==Z||B.numSunShadows!==H||B.numDirectionalShadows!==nt||B.numPointShadows!==K||B.numSpotShadows!==U||B.numSpotMaps!==Y||B.numLightProbes!==rt)&&(o.sun.length=k,o.directional.length=D,o.spot.length=z,o.rectArea.length=q,o.point.length=L,o.hemi.length=Z,o.sunShadow.length=H,o.sunShadowMap.length=H,o.sunShadowMatrix.length=X,o.sunShadowCascade.length=X,o.directionalShadow.length=nt,o.directionalShadowMap.length=nt,o.directionalShadowMatrix.length=nt,o.pointShadow.length=K,o.pointShadowMap.length=K,o.pointShadowMatrix.length=K,o.spotShadow.length=U,o.spotShadowMap.length=U,o.spotLightMatrix.length=U+Y-ht,o.spotLightMap.length=Y,o.numSpotLightShadowsWithMaps=ht,o.numLightProbes=rt,B.sunLength=k,B.directionalLength=D,B.pointLength=L,B.spotLength=z,B.rectAreaLength=q,B.hemiLength=Z,B.numSunShadows=H,B.numDirectionalShadows=nt,B.numPointShadows=K,B.numSpotShadows=U,B.numSpotMaps=Y,B.numLightProbes=rt,o.version=S1++)}function T(E,P){let N=0,I=0,k=0,H=0,X=0,D=0,L=P.matrixWorldInverse;for(let z=0,q=E.length;z<q;z++){let Z=E[z];if(Z.isSunLight){let nt=o.sun[N];nt.direction.setFromMatrixPosition(Z.matrixWorld),nt.direction.transformDirection(L),N++}else if(Z.isDirectionalLight){let nt=o.directional[I];nt.direction.setFromMatrixPosition(Z.matrixWorld),f.setFromMatrixPosition(Z.target.matrixWorld),nt.direction.sub(f),nt.direction.transformDirection(L),I++}else if(Z.isSpotLight){let nt=o.spot[H];nt.position.setFromMatrixPosition(Z.matrixWorld),nt.position.applyMatrix4(L),nt.direction.setFromMatrixPosition(Z.matrixWorld),f.setFromMatrixPosition(Z.target.matrixWorld),nt.direction.sub(f),nt.direction.transformDirection(L),H++}else if(Z.isRectAreaLight){let nt=o.rectArea[X];nt.position.setFromMatrixPosition(Z.matrixWorld),nt.position.applyMatrix4(L),y.identity(),m.copy(Z.matrixWorld),m.premultiply(L),y.extractRotation(m),nt.halfWidth.set(Z.width*.5,0,0),nt.halfHeight.set(0,Z.height*.5,0),nt.halfWidth.applyMatrix4(y),nt.halfHeight.applyMatrix4(y),X++}else if(Z.isPointLight){let nt=o.point[k];nt.position.setFromMatrixPosition(Z.matrixWorld),nt.position.applyMatrix4(L),k++}else if(Z.isHemisphereLight){let nt=o.hemi[D];nt.direction.setFromMatrixPosition(Z.matrixWorld),nt.direction.transformDirection(L),D++}}}return{setup:b,setupView:T,state:o}}function Hc(c){let t=new A1(c),n=[],o=[],f=[];function m(N){P.camera=N,n.length=0,o.length=0,f.length=0}function y(N){N.isLightProbeGrid?f.push(N):n.push(N)}function b(N){o.push(N)}function T(){t.setup(n),f.sort((N,I)=>N.priority-I.priority||N.id-I.id)}function E(N){t.setupView(n,N)}let P={lightsArray:n,shadowsArray:o,lightProbeGridArray:f,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:m,state:P,setupLights:T,setupLightsView:E,pushLight:y,pushShadow:b}}function E1(c){let t=new WeakMap;function n(f,m=0){let y=t.get(f),b;return y===void 0?(b=new Hc(c),t.set(f,[b])):m>=y.length?(b=new Hc(c),y.push(b)):b=y[m],b}function o(){t=new WeakMap}return{get:n,dispose:o}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,R1=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],C1=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],Vc=new Se,Cr=new ot,q0=new ot;function P1(c,t,n){let o=new Ai,f=new Jt,m=new Jt,y=new Ce,b=new wa,T=new Ra,E={},P=n.maxTextureSize,N={[Ri]:mn,[mn]:Ri,[xn]:xn},I=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:T1,fragmentShader:w1}),k=I.clone();k.defines.HORIZONTAL_PASS=1;let H=new _n;H.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let X=new ke(H,I),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let L=this.type;this.render=function(K,U,Y){if(D.enabled===!1||D.autoUpdate===!1&&D.needsUpdate===!1||K.length===0)return;this.type===Dl&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let ht=c.getRenderTarget(),rt=c.getActiveCubeFace(),B=c.getActiveMipmapLevel(),J=c.state;J.setBlending(ui),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let C=L!==this.type;C&&U.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(gt=>gt.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,gt=K.length;j<gt;j++){let ft=K[j],et=ft.shadow;if(et===void 0){Kt("WebGLShadowMap:",ft,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;f.copy(et.mapSize);let wt=et.getFrameExtents();f.multiply(wt),m.copy(et.mapSize),(f.x>P||f.y>P)&&(f.x>P&&(m.x=Math.floor(P/wt.x),f.x=m.x*wt.x,et.mapSize.x=m.x),f.y>P&&(m.y=Math.floor(P/wt.y),f.y=m.y*wt.y,et.mapSize.y=m.y));let _t=c.state.buffers.depth.getReversed();if(et.camera._reversedDepth=_t,et.map===null||C===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===Rs){if(ft.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new Fe(f.x,f.y,{format:Ci,type:Xe,minFilter:pn,magFilter:pn,generateMipmaps:!1}),et.map.texture.name=ft.name+".shadowMap",et.map.depthTexture=new hi(f.x,f.y,Pn),et.map.depthTexture.name=ft.name+".shadowMapDepth",et.map.depthTexture.format=oi,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=je,et.map.depthTexture.magFilter=je}else ft.isPointLight?(et.map=new Ir(f.x),et.map.depthTexture=new lr(f.x,Bn)):(et.map=new Fe(f.x,f.y),et.map.depthTexture=new hi(f.x,f.y,Bn)),et.map.depthTexture.name=ft.name+".shadowMap",et.map.depthTexture.format=oi,this.type===mr?(et.map.depthTexture.compareFunction=_t?I0:P0,et.map.depthTexture.minFilter=pn,et.map.depthTexture.magFilter=pn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=je,et.map.depthTexture.magFilter=je);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==f.x||et.map.height!==f.y)&&et.map.setSize(f.x,f.y);let bt=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();ft.isPointLight!==!0&&et.updateMatrices(ft,Y);let At=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:Y.layers;for(let Xt=0;Xt<bt;Xt++){let te=et.getCamera(Xt);if(ft.isPointLight){let yt=et.camera,Dt=et.matrix,R=ft.distance||yt.far;R!==yt.far&&(yt.far=R,yt.updateProjectionMatrix()),Cr.setFromMatrixPosition(ft.matrixWorld),yt.position.copy(Cr),q0.copy(yt.position),q0.add(R1[Xt]),yt.up.copy(C1[Xt]),yt.lookAt(q0),yt.updateMatrixWorld(),Dt.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Vc.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(Vc,yt.coordinateSystem,yt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)c.setRenderTarget(et.map,Xt),c.clear();else{Xt===0&&(c.setRenderTarget(et.map),c.clear());let yt=et.getViewport(Xt);y.set(m.x*yt.x,m.y*yt.y,m.x*yt.z,m.y*yt.w),J.viewport(y)}o=et.getFrustum(Xt),Z(U,Y,te,ft,At,this.type)}et.isPointLightShadow!==!0&&this.type===Rs&&z(et,Y),et.needsUpdate=!1}L=this.type,D.needsUpdate=!1,c.setRenderTarget(ht,rt,B)};function z(K,U){let Y=t.update(X);I.defines.VSM_SAMPLES!==K.blurSamples&&(I.defines.VSM_SAMPLES=K.blurSamples,k.defines.VSM_SAMPLES=K.blurSamples,I.needsUpdate=!0,k.needsUpdate=!0),K.mapPass===null?K.mapPass=new Fe(f.x,f.y,{format:Ci,type:Xe}):(K.mapPass.width!==K.map.width||K.mapPass.height!==K.map.height)&&K.mapPass.setSize(K.map.width,K.map.height),I.uniforms.shadow_pass.value=K.map.depthTexture,I.uniforms.resolution.value.set(K.map.width,K.map.height),I.uniforms.radius.value=K.radius,c.setRenderTarget(K.mapPass),c.clear(),c.renderBufferDirect(U,null,Y,I,X,null),k.uniforms.shadow_pass.value=K.mapPass.texture,k.uniforms.resolution.value.set(K.map.width,K.map.height),k.uniforms.radius.value=K.radius,c.setRenderTarget(K.map),c.clear(),c.renderBufferDirect(U,null,Y,k,X,null)}function q(K,U,Y,ht){let rt=null,B=Y.isPointLight===!0?K.customDistanceMaterial:K.customDepthMaterial;if(B!==void 0)rt=B;else if(rt=Y.isPointLight===!0?T:b,c.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let J=rt.uuid,C=U.uuid,j=E[J];j===void 0&&(j={},E[J]=j);let gt=j[C];gt===void 0&&(gt=rt.clone(),j[C]=gt,U.addEventListener("dispose",nt)),rt=gt}if(rt.visible=U.visible,rt.wireframe=U.wireframe,ht===Rs?rt.side=U.shadowSide!==null?U.shadowSide:U.side:rt.side=U.shadowSide!==null?U.shadowSide:N[U.side],rt.alphaMap=U.alphaMap,rt.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,rt.map=U.map,rt.clipShadows=U.clipShadows,rt.clippingPlanes=U.clippingPlanes,rt.clipIntersection=U.clipIntersection,rt.displacementMap=U.displacementMap,rt.displacementScale=U.displacementScale,rt.displacementBias=U.displacementBias,rt.wireframeLinewidth=U.wireframeLinewidth,rt.linewidth=U.linewidth,Y.isPointLight===!0&&rt.isMeshDistanceMaterial===!0){let J=c.properties.get(rt);J.light=Y}return rt}function Z(K,U,Y,ht,rt,B){if(K.visible===!1)return;if(K.layers.test(rt)&&(K.isMesh||K.isLine||K.isPoints)&&(K.castShadow||K.receiveShadow&&B===Rs)&&(!K.frustumCulled||K.intersectsFrustum(o))){K.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,K.matrixWorld);let j=t.update(K),gt=K.material;if(Array.isArray(gt)){let ft=j.groups;for(let et=0,wt=ft.length;et<wt;et++){let _t=ft[et],bt=gt[_t.materialIndex];if(bt&&bt.visible){let At=q(K,bt,ht,B);K.onBeforeShadow(c,K,U,Y,j,At,_t),c.renderBufferDirect(Y,null,j,At,K,_t),K.onAfterShadow(c,K,U,Y,j,At,_t)}}}else if(gt.visible){let ft=q(K,gt,ht,B);K.onBeforeShadow(c,K,U,Y,j,ft,null),c.renderBufferDirect(Y,null,j,ft,K,null),K.onAfterShadow(c,K,U,Y,j,ft,null)}}let C=K.children;for(let j=0,gt=C.length;j<gt;j++)Z(C[j],U,Y,ht,rt,B)}function nt(K){K.target.removeEventListener("dispose",nt);for(let Y in E){let ht=E[Y],rt=K.target.uuid;rt in ht&&(ht[rt].dispose(),delete ht[rt])}}}function I1(c,t){function n(){let it=!1,Mt=new Ce,dt=null,Ft=new Ce(0,0,0,0);return{setMask:function(Pt){dt!==Pt&&!it&&(c.colorMask(Pt,Pt,Pt,Pt),dt=Pt)},setLocked:function(Pt){it=Pt},setClear:function(Pt,It,Wt,re,Ct){Ct===!0&&(Pt*=re,It*=re,Wt*=re),Mt.set(Pt,It,Wt,re),Ft.equals(Mt)===!1&&(c.clearColor(Pt,It,Wt,re),Ft.copy(Mt))},reset:function(){it=!1,dt=null,Ft.set(-1,0,0,0)}}}function o(){let it=!1,Mt=!1,dt=null,Ft=null,Pt=null;return{setReversed:function(It){if(Mt!==It){let Wt=t.get("EXT_clip_control");It?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Mt=It;let re=Pt;Pt=null,this.setClear(re)}},getReversed:function(){return Mt},setTest:function(It){It?zt(c.DEPTH_TEST):lt(c.DEPTH_TEST)},setMask:function(It){dt!==It&&!it&&(c.depthMask(It),dt=It)},setFunc:function(It){if(Mt&&(It=gc[It]),Ft!==It){switch(It){case fa:c.depthFunc(c.NEVER);break;case da:c.depthFunc(c.ALWAYS);break;case pa:c.depthFunc(c.LESS);break;case ps:c.depthFunc(c.LEQUAL);break;case ma:c.depthFunc(c.EQUAL);break;case ga:c.depthFunc(c.GEQUAL);break;case Ma:c.depthFunc(c.GREATER);break;case _a:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}Ft=It}},setLocked:function(It){it=It},setClear:function(It){Pt!==It&&(Pt=It,Mt&&(It=1-It),c.clearDepth(It))},reset:function(){it=!1,dt=null,Ft=null,Pt=null,Mt=!1}}}function f(){let it=!1,Mt=null,dt=null,Ft=null,Pt=null,It=null,Wt=null,re=null,Ct=null;return{setTest:function(Zt){it||(Zt?zt(c.STENCIL_TEST):lt(c.STENCIL_TEST))},setMask:function(Zt){Mt!==Zt&&!it&&(c.stencilMask(Zt),Mt=Zt)},setFunc:function(Zt,ae,Ot){(dt!==Zt||Ft!==ae||Pt!==Ot)&&(c.stencilFunc(Zt,ae,Ot),dt=Zt,Ft=ae,Pt=Ot)},setOp:function(Zt,ae,Ot){(It!==Zt||Wt!==ae||re!==Ot)&&(c.stencilOp(Zt,ae,Ot),It=Zt,Wt=ae,re=Ot)},setLocked:function(Zt){it=Zt},setClear:function(Zt){Ct!==Zt&&(c.clearStencil(Zt),Ct=Zt)},reset:function(){it=!1,Mt=null,dt=null,Ft=null,Pt=null,It=null,Wt=null,re=null,Ct=null}}}let m=new n,y=new o,b=new f,T={},E=new WeakMap,P={},N={},I={},k=new WeakMap,H=[],X=null,D=!1,L=null,z=null,q=null,Z=null,nt=null,K=null,U=null,Y=new Gt(0,0,0),ht=0,rt=!1,B=null,J=null,C=null,j=null,gt=null,ft=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,wt=0,_t=c.getParameter(c.VERSION);_t.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(_t)[1]),et=wt>=1):_t.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(_t)[1]),et=wt>=2);let bt=null,At={},Xt=c.getParameter(c.SCISSOR_BOX),te=c.getParameter(c.VIEWPORT),yt=new Ce().fromArray(Xt),Dt=new Ce().fromArray(te);function R(it,Mt,dt,Ft){let Pt=new Uint8Array(4),It=c.createTexture();c.bindTexture(it,It),c.texParameteri(it,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(it,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let Wt=0;Wt<dt;Wt++)it===c.TEXTURE_3D||it===c.TEXTURE_2D_ARRAY?c.texImage3D(Mt,0,c.RGBA,1,1,Ft,0,c.RGBA,c.UNSIGNED_BYTE,Pt):c.texImage2D(Mt+Wt,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,Pt);return It}let Rt={};Rt[c.TEXTURE_2D]=R(c.TEXTURE_2D,c.TEXTURE_2D,1),Rt[c.TEXTURE_CUBE_MAP]=R(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[c.TEXTURE_2D_ARRAY]=R(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),Rt[c.TEXTURE_3D]=R(c.TEXTURE_3D,c.TEXTURE_3D,1,1),m.setClear(0,0,0,1),y.setClear(1),b.setClear(0),zt(c.DEPTH_TEST),y.setFunc(ps),tn(!1),Te(M0),zt(c.CULL_FACE),qe(ui);function zt(it){P[it]!==!0&&(c.enable(it),P[it]=!0)}function lt(it){P[it]!==!1&&(c.disable(it),P[it]=!1)}function Vt(it,Mt){return I[it]!==Mt?(c.bindFramebuffer(it,Mt),I[it]=Mt,it===c.DRAW_FRAMEBUFFER&&(I[c.FRAMEBUFFER]=Mt),it===c.FRAMEBUFFER&&(I[c.DRAW_FRAMEBUFFER]=Mt),!0):!1}function qt(it,Mt){let dt=H,Ft=!1;if(it){dt=k.get(Mt),dt===void 0&&(dt=[],k.set(Mt,dt));let Pt=it.textures;if(dt.length!==Pt.length||dt[0]!==c.COLOR_ATTACHMENT0){for(let It=0,Wt=Pt.length;It<Wt;It++)dt[It]=c.COLOR_ATTACHMENT0+It;dt.length=Pt.length,Ft=!0}}else dt[0]!==c.BACK&&(dt[0]=c.BACK,Ft=!0);Ft&&c.drawBuffers(dt)}function ge(it){return X!==it?(c.useProgram(it),X=it,!0):!1}let ve={[Gi]:c.FUNC_ADD,[Ol]:c.FUNC_SUBTRACT,[Bl]:c.FUNC_REVERSE_SUBTRACT};ve[zl]=c.MIN,ve[Hl]=c.MAX;let se={[Vl]:c.ZERO,[Gl]:c.ONE,[ql]:c.SRC_COLOR,[y0]:c.SRC_ALPHA,[Jl]:c.SRC_ALPHA_SATURATE,[Zl]:c.DST_COLOR,[Xl]:c.DST_ALPHA,[Wl]:c.ONE_MINUS_SRC_COLOR,[v0]:c.ONE_MINUS_SRC_ALPHA,[Ql]:c.ONE_MINUS_DST_COLOR,[Yl]:c.ONE_MINUS_DST_ALPHA,[$l]:c.CONSTANT_COLOR,[Kl]:c.ONE_MINUS_CONSTANT_COLOR,[jl]:c.CONSTANT_ALPHA,[tc]:c.ONE_MINUS_CONSTANT_ALPHA};function qe(it,Mt,dt,Ft,Pt,It,Wt,re,Ct,Zt){if(it===ui){D===!0&&(lt(c.BLEND),D=!1);return}if(D===!1&&(zt(c.BLEND),D=!0),it!==Ul){if(it!==L||Zt!==rt){if((z!==Gi||nt!==Gi)&&(c.blendEquation(c.FUNC_ADD),z=Gi,nt=Gi),Zt)switch(it){case Cs:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Vi:c.blendFunc(c.ONE,c.ONE);break;case _0:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case x0:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:ne("WebGLState: Invalid blending: ",it);break}else switch(it){case Cs:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Vi:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case _0:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case x0:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",it);break}q=null,Z=null,K=null,U=null,Y.set(0,0,0),ht=0,L=it,rt=Zt}return}Pt=Pt||Mt,It=It||dt,Wt=Wt||Ft,(Mt!==z||Pt!==nt)&&(c.blendEquationSeparate(ve[Mt],ve[Pt]),z=Mt,nt=Pt),(dt!==q||Ft!==Z||It!==K||Wt!==U)&&(c.blendFuncSeparate(se[dt],se[Ft],se[It],se[Wt]),q=dt,Z=Ft,K=It,U=Wt),(re.equals(Y)===!1||Ct!==ht)&&(c.blendColor(re.r,re.g,re.b,Ct),Y.copy(re),ht=Ct),L=it,rt=!1}function Ne(it,Mt){it.side===xn?lt(c.CULL_FACE):zt(c.CULL_FACE);let dt=it.side===mn;Mt&&(dt=!dt),tn(dt),it.blending===Cs&&it.transparent===!1?qe(ui):qe(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),y.setFunc(it.depthFunc),y.setTest(it.depthTest),y.setMask(it.depthWrite),m.setMask(it.colorWrite);let Ft=it.stencilWrite;b.setTest(Ft),Ft&&(b.setMask(it.stencilWriteMask),b.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),b.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),De(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?zt(c.SAMPLE_ALPHA_TO_COVERAGE):lt(c.SAMPLE_ALPHA_TO_COVERAGE)}function tn(it){B!==it&&(it?c.frontFace(c.CW):c.frontFace(c.CCW),B=it)}function Te(it){it!==Ll?(zt(c.CULL_FACE),it!==J&&(it===M0?c.cullFace(c.BACK):it===Nl?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):lt(c.CULL_FACE),J=it}function En(it){it!==C&&(et&&c.lineWidth(it),C=it)}function De(it,Mt,dt){it?(zt(c.POLYGON_OFFSET_FILL),(j!==Mt||gt!==dt)&&(j=Mt,gt=dt,y.getReversed()&&(Mt=-Mt,dt=-dt),c.polygonOffset(Mt,dt))):lt(c.POLYGON_OFFSET_FILL)}function Mn(it){it?zt(c.SCISSOR_TEST):lt(c.SCISSOR_TEST)}function en(it){it===void 0&&(it=c.TEXTURE0+ft-1),bt!==it&&(c.activeTexture(it),bt=it)}function fn(it,Mt,dt){dt===void 0&&(bt===null?dt=c.TEXTURE0+ft-1:dt=bt);let Ft=At[dt];Ft===void 0&&(Ft={type:void 0,texture:void 0},At[dt]=Ft),(Ft.type!==it||Ft.texture!==Mt)&&(bt!==dt&&(c.activeTexture(dt),bt=dt),c.bindTexture(it,Mt||Rt[it]),Ft.type=it,Ft.texture=Mt)}function at(){let it=At[bt];it!==void 0&&it.type!==void 0&&(c.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function an(){try{c.compressedTexImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function Ee(){try{c.compressedTexImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function Me(){try{c.texSubImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function Ut(){try{c.texSubImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function Ue(){try{c.compressedTexSubImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function $t(){try{c.compressedTexSubImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function ee(){try{c.texStorage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function Q(){try{c.texStorage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function O(){try{c.texImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function ut(){try{c.texImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function Et(it){return N[it]!==void 0?N[it]:c.getParameter(it)}function St(it,Mt){N[it]!==Mt&&(c.pixelStorei(it,Mt),N[it]=Mt)}function Tt(it){yt.equals(it)===!1&&(c.scissor(it.x,it.y,it.z,it.w),yt.copy(it))}function kt(it){Dt.equals(it)===!1&&(c.viewport(it.x,it.y,it.z,it.w),Dt.copy(it))}function mt(it,Mt){let dt=E.get(Mt);dt===void 0&&(dt=new WeakMap,E.set(Mt,dt));let Ft=dt.get(it);Ft===void 0&&(Ft=c.getUniformBlockIndex(Mt,it.name),c.uniformBlockBinding(Mt,Ft,Ft),dt.set(it,Ft))}function xt(it,Mt,dt){let Pt=E.get(Mt).get(it);T[Pt]!==dt&&(c.bindBufferBase(c.UNIFORM_BUFFER,Pt,dt),T[Pt]=dt)}function Lt(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),y.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),c.pixelStorei(c.PACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,c.BROWSER_DEFAULT_WEBGL),c.pixelStorei(c.PACK_ROW_LENGTH,0),c.pixelStorei(c.PACK_SKIP_PIXELS,0),c.pixelStorei(c.PACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_ROW_LENGTH,0),c.pixelStorei(c.UNPACK_IMAGE_HEIGHT,0),c.pixelStorei(c.UNPACK_SKIP_PIXELS,0),c.pixelStorei(c.UNPACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_SKIP_IMAGES,0),P={},N={},bt=null,At={},I={},T={},k=new WeakMap,H=[],X=null,D=!1,L=null,z=null,q=null,Z=null,nt=null,K=null,U=null,Y=new Gt(0,0,0),ht=0,rt=!1,B=null,J=null,C=null,j=null,gt=null,yt.set(0,0,c.canvas.width,c.canvas.height),Dt.set(0,0,c.canvas.width,c.canvas.height),m.reset(),y.reset(),b.reset()}return{buffers:{color:m,depth:y,stencil:b},enable:zt,disable:lt,bindFramebuffer:Vt,drawBuffers:qt,useProgram:ge,setBlending:qe,setMaterial:Ne,setFlipSided:tn,setCullFace:Te,setLineWidth:En,setPolygonOffset:De,setScissorTest:Mn,activeTexture:en,bindTexture:fn,unbindTexture:at,compressedTexImage2D:an,compressedTexImage3D:Ee,texImage2D:O,texImage3D:ut,pixelStorei:St,getParameter:Et,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:ee,texStorage3D:Q,texSubImage2D:Me,texSubImage3D:Ut,compressedTexSubImage2D:Ue,compressedTexSubImage3D:$t,scissor:Tt,viewport:kt,reset:Lt}}function F1(c,t,n,o,f,m,y){let b=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,T=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new Jt,P=new WeakMap,N=new Set,I,k=new WeakMap,H=new Set,X=new FinalizationRegistry(Q=>H.delete(Q)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(Q,O){return D?new OffscreenCanvas(Q,O):gs("canvas")}function z(Q,O,ut){let Et=1,St=ee(Q);if((St.width>ut||St.height>ut)&&(Et=ut/Math.max(St.width,St.height)),Et<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let Tt=Math.floor(Et*St.width),kt=Math.floor(Et*St.height);I===void 0&&(I=L(Tt,kt));let mt=O?L(Tt,kt):I;return mt.width=Tt,mt.height=kt,mt.getContext("2d").drawImage(Q,0,0,Tt,kt),Kt("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Tt+"x"+kt+")."),mt}else return"data"in Q&&Kt("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),Q;return Q}function q(Q){return Q.generateMipmaps}function Z(Q){c.generateMipmap(Q)}function nt(Q){return Q.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?c.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function K(Q,O,ut,Et,St,Tt=!1){if(Q!==null){if(c[Q]!==void 0)return c[Q];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let kt;Et&&(kt=t.get("EXT_texture_norm16"),kt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=O;if(O===c.RED&&(ut===c.FLOAT&&(mt=c.R32F),ut===c.HALF_FLOAT&&(mt=c.R16F),ut===c.UNSIGNED_BYTE&&(mt=c.R8),ut===c.UNSIGNED_SHORT&&kt&&(mt=kt.R16_EXT),ut===c.SHORT&&kt&&(mt=kt.R16_SNORM_EXT)),O===c.RED_INTEGER&&(ut===c.UNSIGNED_BYTE&&(mt=c.R8UI),ut===c.UNSIGNED_SHORT&&(mt=c.R16UI),ut===c.UNSIGNED_INT&&(mt=c.R32UI),ut===c.BYTE&&(mt=c.R8I),ut===c.SHORT&&(mt=c.R16I),ut===c.INT&&(mt=c.R32I)),O===c.RG&&(ut===c.FLOAT&&(mt=c.RG32F),ut===c.HALF_FLOAT&&(mt=c.RG16F),ut===c.UNSIGNED_BYTE&&(mt=c.RG8),ut===c.UNSIGNED_SHORT&&kt&&(mt=kt.RG16_EXT),ut===c.SHORT&&kt&&(mt=kt.RG16_SNORM_EXT)),O===c.RG_INTEGER&&(ut===c.UNSIGNED_BYTE&&(mt=c.RG8UI),ut===c.UNSIGNED_SHORT&&(mt=c.RG16UI),ut===c.UNSIGNED_INT&&(mt=c.RG32UI),ut===c.BYTE&&(mt=c.RG8I),ut===c.SHORT&&(mt=c.RG16I),ut===c.INT&&(mt=c.RG32I)),O===c.RGB_INTEGER&&(ut===c.UNSIGNED_BYTE&&(mt=c.RGB8UI),ut===c.UNSIGNED_SHORT&&(mt=c.RGB16UI),ut===c.UNSIGNED_INT&&(mt=c.RGB32UI),ut===c.BYTE&&(mt=c.RGB8I),ut===c.SHORT&&(mt=c.RGB16I),ut===c.INT&&(mt=c.RGB32I)),O===c.RGBA_INTEGER&&(ut===c.UNSIGNED_BYTE&&(mt=c.RGBA8UI),ut===c.UNSIGNED_SHORT&&(mt=c.RGBA16UI),ut===c.UNSIGNED_INT&&(mt=c.RGBA32UI),ut===c.BYTE&&(mt=c.RGBA8I),ut===c.SHORT&&(mt=c.RGBA16I),ut===c.INT&&(mt=c.RGBA32I)),O===c.RGB&&(ut===c.UNSIGNED_SHORT&&kt&&(mt=kt.RGB16_EXT),ut===c.SHORT&&kt&&(mt=kt.RGB16_SNORM_EXT),ut===c.UNSIGNED_INT_5_9_9_9_REV&&(mt=c.RGB9_E5),ut===c.UNSIGNED_INT_10F_11F_11F_REV&&(mt=c.R11F_G11F_B10F)),O===c.RGBA){let xt=Tt?Ks:le.getTransfer(St);ut===c.FLOAT&&(mt=c.RGBA32F),ut===c.HALF_FLOAT&&(mt=c.RGBA16F),ut===c.UNSIGNED_BYTE&&(mt=xt===ye?c.SRGB8_ALPHA8:c.RGBA8),ut===c.UNSIGNED_SHORT&&kt&&(mt=kt.RGBA16_EXT),ut===c.SHORT&&kt&&(mt=kt.RGBA16_SNORM_EXT),ut===c.UNSIGNED_SHORT_4_4_4_4&&(mt=c.RGBA4),ut===c.UNSIGNED_SHORT_5_5_5_1&&(mt=c.RGB5_A1)}return(mt===c.R16F||mt===c.R32F||mt===c.RG16F||mt===c.RG32F||mt===c.RGBA16F||mt===c.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function U(Q,O){let ut;return Q?O===null||O===Bn||O===Xi?ut=c.DEPTH24_STENCIL8:O===Pn?ut=c.DEPTH32F_STENCIL8:O===Is&&(ut=c.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):O===null||O===Bn||O===Xi?ut=c.DEPTH_COMPONENT24:O===Pn?ut=c.DEPTH_COMPONENT32F:O===Is&&(ut=c.DEPTH_COMPONENT16),ut}function Y(Q,O){return q(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==je&&Q.minFilter!==pn?Math.log2(Math.max(O.width,O.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?O.mipmaps.length:1}function ht(Q){let O=new WeakRef(Q);o.get(Q).__ref=O,H.add(O),X.register(Q,O,O)}function rt(Q){let O=o.get(Q).__ref;O!==void 0&&(H.delete(O),X.unregister(O))}function B(Q){C(Q.target)}function J(Q){j(Q.target)}function C(Q){Q.removeEventListener("dispose",B),rt(Q),ft(Q),Q.isVideoTexture&&P.delete(Q),Q.isHTMLTexture&&N.delete(Q)}function j(Q){Q.removeEventListener("dispose",J),rt(Q),wt(Q)}function gt(){for(let Q of H){let O=Q.deref();O!==void 0&&(O.isRenderTarget===!0?j(O):C(O))}H.clear(),N.clear()}function ft(Q){let O=o.get(Q);if(O.__webglInit===void 0)return;let ut=Q.source,Et=k.get(ut);if(Et){let St=Et[O.__cacheKey];St.usedTimes--,St.usedTimes===0&&et(Q),Object.keys(Et).length===0&&k.delete(ut)}o.remove(Q)}function et(Q){let O=o.get(Q);c.deleteTexture(O.__webglTexture);let ut=Q.source,Et=k.get(ut);delete Et[O.__cacheKey],y.memory.textures--}function wt(Q){let O=o.get(Q);O.__depthDisposeCallback&&O.__depthDisposeCallback();let ut=Q.depthTexture;if(ut&&ut.renderTarget===Q&&C(ut),Q.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(O.__webglFramebuffer[St]))for(let Tt=0;Tt<O.__webglFramebuffer[St].length;Tt++)c.deleteFramebuffer(O.__webglFramebuffer[St][Tt]);else c.deleteFramebuffer(O.__webglFramebuffer[St]);O.__webglDepthbuffer&&c.deleteRenderbuffer(O.__webglDepthbuffer[St])}else{if(Array.isArray(O.__webglFramebuffer))for(let St=0;St<O.__webglFramebuffer.length;St++)c.deleteFramebuffer(O.__webglFramebuffer[St]);else c.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&c.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&c.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let St=0;St<O.__webglColorRenderbuffer.length;St++)O.__webglColorRenderbuffer[St]&&c.deleteRenderbuffer(O.__webglColorRenderbuffer[St]);O.__webglDepthRenderbuffer&&c.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let Et=Q.textures;for(let St=0,Tt=Et.length;St<Tt;St++){let kt=o.get(Et[St]);kt.__webglTexture&&(c.deleteTexture(kt.__webglTexture),y.memory.textures--),o.remove(Et[St])}o.remove(Q)}let _t=0;function bt(){_t=0}function At(){return _t}function Xt(Q){_t=Q}function te(){let Q=_t;return Q>=f.maxTextures&&Kt("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+f.maxTextures),_t+=1,Q}function yt(Q){let O=[];return O.push(Q.wrapS),O.push(Q.wrapT),O.push(Q.wrapR||0),O.push(Q.magFilter),O.push(Q.minFilter),O.push(Q.anisotropy),O.push(Q.internalFormat),O.push(Q.format),O.push(Q.type),O.push(Q.generateMipmaps),O.push(Q.mipmapsAutoUpdate),O.push(Q.premultiplyAlpha),O.push(Q.flipY),O.push(Q.unpackAlignment),O.push(Q.colorSpace),O.join()}function Dt(Q,O){let ut=o.get(Q);if(Q.isVideoTexture&&Ue(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&ut.__version!==Q.version){let Et=Q.image;if(Et===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(ut,Q,O);return}}else Q.isExternalTexture&&(ut.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);n.bindTexture(c.TEXTURE_2D,ut.__webglTexture,c.TEXTURE0+O)}function R(Q,O){let ut=o.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ut.__version!==Q.version){Ne(ut,Q,O);return}else Q.isExternalTexture&&(ut.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);n.bindTexture(c.TEXTURE_2D_ARRAY,ut.__webglTexture,c.TEXTURE0+O)}function Rt(Q,O){let ut=o.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ut.__version!==Q.version){Ne(ut,Q,O);return}n.bindTexture(c.TEXTURE_3D,ut.__webglTexture,c.TEXTURE0+O)}function zt(Q,O){let ut=o.get(Q);if(Q.version>0&&ut.__version!==Q.version){tn(ut,Q,O);return}n.bindTexture(c.TEXTURE_CUBE_MAP,ut.__webglTexture,c.TEXTURE0+O)}let lt={[xa]:c.REPEAT,[qn]:c.CLAMP_TO_EDGE,[ya]:c.MIRRORED_REPEAT},Vt={[je]:c.NEAREST,[ic]:c.NEAREST_MIPMAP_NEAREST,[Sr]:c.NEAREST_MIPMAP_LINEAR,[pn]:c.LINEAR,[qa]:c.LINEAR_MIPMAP_NEAREST,[fi]:c.LINEAR_MIPMAP_LINEAR},qt={[oc]:c.NEVER,[F0]:c.ALWAYS,[lc]:c.LESS,[P0]:c.LEQUAL,[cc]:c.EQUAL,[I0]:c.GEQUAL,[hc]:c.GREATER,[uc]:c.NOTEQUAL};function ge(Q,O){if(O.type===Pn&&t.has("OES_texture_float_linear")===!1&&(O.magFilter===pn||O.magFilter===qa||O.magFilter===Sr||O.magFilter===fi||O.minFilter===pn||O.minFilter===qa||O.minFilter===Sr||O.minFilter===fi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),c.texParameteri(Q,c.TEXTURE_WRAP_S,lt[O.wrapS]),c.texParameteri(Q,c.TEXTURE_WRAP_T,lt[O.wrapT]),(Q===c.TEXTURE_3D||Q===c.TEXTURE_2D_ARRAY)&&c.texParameteri(Q,c.TEXTURE_WRAP_R,lt[O.wrapR]),c.texParameteri(Q,c.TEXTURE_MAG_FILTER,Vt[O.magFilter]),c.texParameteri(Q,c.TEXTURE_MIN_FILTER,Vt[O.minFilter]),O.compareFunction&&(c.texParameteri(Q,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(Q,c.TEXTURE_COMPARE_FUNC,qt[O.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===je||O.minFilter!==Sr&&O.minFilter!==fi||O.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||o.get(O).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");c.texParameterf(Q,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,f.getMaxAnisotropy())),o.get(O).__currentAnisotropy=O.anisotropy}}}function ve(Q,O){let ut=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,O.addEventListener("dispose",B),ht(O));let Et=O.source,St=k.get(Et);St===void 0&&(St={},k.set(Et,St));let Tt=yt(O);if(Tt!==Q.__cacheKey){St[Tt]===void 0&&(St[Tt]={texture:c.createTexture(),usedTimes:0},y.memory.textures++,ut=!0),St[Tt].usedTimes++;let kt=St[Q.__cacheKey];kt!==void 0&&(St[Q.__cacheKey].usedTimes--,kt.usedTimes===0&&et(O)),Q.__cacheKey=Tt,Q.__webglTexture=St[Tt].texture}return ut}function se(Q,O,ut){return Math.floor(Math.floor(Q/ut)/O)}function qe(Q,O,ut,Et){let Tt=Q.updateRanges;if(Tt.length===0)n.texSubImage2D(c.TEXTURE_2D,0,0,0,O.width,O.height,ut,Et,O.data);else{Tt.sort((it,Mt)=>it.start-Mt.start);let kt=0;for(let it=1;it<Tt.length;it++){let Mt=Tt[kt],dt=Tt[it],Ft=Mt.start+Mt.count,Pt=se(dt.start,O.width,4),It=se(Mt.start,O.width,4);dt.start<=Ft+1&&Pt===It&&se(dt.start+dt.count-1,O.width,4)===Pt?Mt.count=Math.max(Mt.count,dt.start+dt.count-Mt.start):(++kt,Tt[kt]=dt)}Tt.length=kt+1;let mt=n.getParameter(c.UNPACK_ROW_LENGTH),xt=n.getParameter(c.UNPACK_SKIP_PIXELS),Lt=n.getParameter(c.UNPACK_SKIP_ROWS);n.pixelStorei(c.UNPACK_ROW_LENGTH,O.width);for(let it=0,Mt=Tt.length;it<Mt;it++){let dt=Tt[it],Ft=Math.floor(dt.start/4),Pt=Math.ceil(dt.count/4),It=Ft%O.width,Wt=Math.floor(Ft/O.width),re=Pt,Ct=1;n.pixelStorei(c.UNPACK_SKIP_PIXELS,It),n.pixelStorei(c.UNPACK_SKIP_ROWS,Wt),n.texSubImage2D(c.TEXTURE_2D,0,It,Wt,re,Ct,ut,Et,O.data)}Q.clearUpdateRanges(),n.pixelStorei(c.UNPACK_ROW_LENGTH,mt),n.pixelStorei(c.UNPACK_SKIP_PIXELS,xt),n.pixelStorei(c.UNPACK_SKIP_ROWS,Lt)}}function Ne(Q,O,ut){let Et=c.TEXTURE_2D;(O.isDataArrayTexture||O.isCompressedArrayTexture)&&(Et=c.TEXTURE_2D_ARRAY),O.isData3DTexture&&(Et=c.TEXTURE_3D);let St=ve(Q,O),Tt=O.source;n.bindTexture(Et,Q.__webglTexture,c.TEXTURE0+ut);let kt=o.get(Tt);if(Tt.version!==kt.__version||St===!0){if(n.activeTexture(c.TEXTURE0+ut),(typeof ImageBitmap<"u"&&O.image instanceof ImageBitmap)===!1){let Ct=le.getPrimaries(le.workingColorSpace),Zt=O.colorSpace===pi?null:le.getPrimaries(O.colorSpace),ae=O.colorSpace===pi||Ct===Zt?c.NONE:c.BROWSER_DEFAULT_WEBGL;n.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}n.pixelStorei(c.UNPACK_ALIGNMENT,O.unpackAlignment);let xt=z(O.image,!1,f.maxTextureSize);xt=$t(O,xt);let Lt=m.convert(O.format,O.colorSpace),it=m.convert(O.type),Mt=K(O.internalFormat,Lt,it,O.normalized,O.colorSpace,O.isVideoTexture);ge(Et,O);let dt,Ft=O.mipmaps,Pt=O.isVideoTexture!==!0,It=kt.__version===void 0||St===!0,Wt=Tt.dataReady,re=Y(O,xt);if(O.isDepthTexture)Mt=U(O.format===di,O.type),It&&(Pt?n.texStorage2D(c.TEXTURE_2D,1,Mt,xt.width,xt.height):n.texImage2D(c.TEXTURE_2D,0,Mt,xt.width,xt.height,0,Lt,it,null));else if(O.isDataTexture)if(Ft.length>0){Pt&&It&&n.texStorage2D(c.TEXTURE_2D,re,Mt,Ft[0].width,Ft[0].height);for(let Ct=0,Zt=Ft.length;Ct<Zt;Ct++)dt=Ft[Ct],Pt?Wt&&n.texSubImage2D(c.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Lt,it,dt.data):n.texImage2D(c.TEXTURE_2D,Ct,Mt,dt.width,dt.height,0,Lt,it,dt.data);O.generateMipmaps=!1}else Pt?(It&&n.texStorage2D(c.TEXTURE_2D,re,Mt,xt.width,xt.height),Wt&&qe(O,xt,Lt,it)):n.texImage2D(c.TEXTURE_2D,0,Mt,xt.width,xt.height,0,Lt,it,xt.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){Pt&&It&&n.texStorage3D(c.TEXTURE_2D_ARRAY,re,Mt,Ft[0].width,Ft[0].height,xt.depth);for(let Ct=0,Zt=Ft.length;Ct<Zt;Ct++)if(dt=Ft[Ct],O.format!==zn)if(Lt!==null)if(Pt){if(Wt)if(O.layerUpdates.size>0){let ae=V0(dt.width,dt.height,O.format,O.type);for(let Ot of O.layerUpdates){let _e=dt.data.subarray(Ot*ae/dt.data.BYTES_PER_ELEMENT,(Ot+1)*ae/dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,Ct,0,0,Ot,dt.width,dt.height,1,Lt,_e)}}else n.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,Ct,0,0,0,dt.width,dt.height,xt.depth,Lt,dt.data)}else n.compressedTexImage3D(c.TEXTURE_2D_ARRAY,Ct,Mt,dt.width,dt.height,xt.depth,0,dt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?Wt&&n.texSubImage3D(c.TEXTURE_2D_ARRAY,Ct,0,0,0,dt.width,dt.height,xt.depth,Lt,it,dt.data):n.texImage3D(c.TEXTURE_2D_ARRAY,Ct,Mt,dt.width,dt.height,xt.depth,0,Lt,it,dt.data);O.layerUpdates.size>0&&O.clearLayerUpdates()}else{Pt&&It&&n.texStorage2D(c.TEXTURE_2D,re,Mt,Ft[0].width,Ft[0].height);for(let Ct=0,Zt=Ft.length;Ct<Zt;Ct++)dt=Ft[Ct],O.format!==zn?Lt!==null?Pt?Wt&&n.compressedTexSubImage2D(c.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Lt,dt.data):n.compressedTexImage2D(c.TEXTURE_2D,Ct,Mt,dt.width,dt.height,0,dt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?Wt&&n.texSubImage2D(c.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Lt,it,dt.data):n.texImage2D(c.TEXTURE_2D,Ct,Mt,dt.width,dt.height,0,Lt,it,dt.data)}else if(O.isDataArrayTexture)if(Pt){if(It&&n.texStorage3D(c.TEXTURE_2D_ARRAY,re,Mt,xt.width,xt.height,xt.depth),Wt)if(O.layerUpdates.size>0){let Ct=V0(xt.width,xt.height,O.format,O.type);for(let Zt of O.layerUpdates){let ae=xt.data.subarray(Zt*Ct/xt.data.BYTES_PER_ELEMENT,(Zt+1)*Ct/xt.data.BYTES_PER_ELEMENT);n.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,Zt,xt.width,xt.height,1,Lt,it,ae)}O.clearLayerUpdates()}else n.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Lt,it,xt.data)}else n.texImage3D(c.TEXTURE_2D_ARRAY,0,Mt,xt.width,xt.height,xt.depth,0,Lt,it,xt.data);else if(O.isData3DTexture)Pt?(It&&n.texStorage3D(c.TEXTURE_3D,re,Mt,xt.width,xt.height,xt.depth),Wt&&n.texSubImage3D(c.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Lt,it,xt.data)):n.texImage3D(c.TEXTURE_3D,0,Mt,xt.width,xt.height,xt.depth,0,Lt,it,xt.data);else if(O.isFramebufferTexture){if(It)if(Pt)n.texStorage2D(c.TEXTURE_2D,re,Mt,xt.width,xt.height);else{let Ct=xt.width,Zt=xt.height;for(let ae=0;ae<re;ae++)n.texImage2D(c.TEXTURE_2D,ae,Mt,Ct,Zt,0,Lt,it,null),Ct>>=1,Zt>>=1}}else if(O.isHTMLTexture){if("texElementImage2D"in c){let Ct=c.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),xt.parentNode!==Ct){Ct.appendChild(xt),N.add(O),Ct.onpaint=Zt=>{let ae=Zt.changedElements;for(let Ot of N)ae.includes(Ot.image)&&(Ot.needsUpdate=!0)},Ct.requestPaint();return}if(c.texElementImage2D.length===3)c.texElementImage2D(c.TEXTURE_2D,c.RGBA8,xt);else{let ae=c.RGBA,Ot=c.RGBA,_e=c.UNSIGNED_BYTE;c.texElementImage2D(c.TEXTURE_2D,0,ae,Ot,_e,xt)}c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Pt&&It){let Ct=ee(Ft[0]);n.texStorage2D(c.TEXTURE_2D,re,Mt,Ct.width,Ct.height)}for(let Ct=0,Zt=Ft.length;Ct<Zt;Ct++)dt=Ft[Ct],Pt?Wt&&n.texSubImage2D(c.TEXTURE_2D,Ct,0,0,Lt,it,dt):n.texImage2D(c.TEXTURE_2D,Ct,Mt,Lt,it,dt);O.generateMipmaps=!1}else if(Pt){if(It){let Ct=ee(xt);n.texStorage2D(c.TEXTURE_2D,re,Mt,Ct.width,Ct.height)}Wt&&n.texSubImage2D(c.TEXTURE_2D,0,0,0,Lt,it,xt)}else n.texImage2D(c.TEXTURE_2D,0,Mt,Lt,it,xt);q(O)&&O.mipmapsAutoUpdate===!0&&Z(Et),kt.__version=Tt.version,O.onUpdate&&O.onUpdate(O)}Q.__version=O.version}function tn(Q,O,ut){if(O.image.length!==6)return;let Et=ve(Q,O),St=O.source;n.bindTexture(c.TEXTURE_CUBE_MAP,Q.__webglTexture,c.TEXTURE0+ut);let Tt=o.get(St);if(St.version!==Tt.__version||Et===!0){n.activeTexture(c.TEXTURE0+ut);let kt=le.getPrimaries(le.workingColorSpace),mt=O.colorSpace===pi?null:le.getPrimaries(O.colorSpace),xt=O.colorSpace===pi||kt===mt?c.NONE:c.BROWSER_DEFAULT_WEBGL;n.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(c.UNPACK_ALIGNMENT,O.unpackAlignment),n.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Lt=O.isCompressedTexture||O.image[0].isCompressedTexture,it=O.image[0]&&O.image[0].isDataTexture,Mt=[];for(let Ot=0;Ot<6;Ot++)!Lt&&!it?Mt[Ot]=z(O.image[Ot],!0,f.maxCubemapSize):Mt[Ot]=it?O.image[Ot].image:O.image[Ot],Mt[Ot]=$t(O,Mt[Ot]);let dt=Mt[0],Ft=m.convert(O.format,O.colorSpace),Pt=m.convert(O.type),It=K(O.internalFormat,Ft,Pt,O.normalized,O.colorSpace),Wt=O.isVideoTexture!==!0,re=Tt.__version===void 0||Et===!0,Ct=St.dataReady,Zt=Y(O,dt);ge(c.TEXTURE_CUBE_MAP,O);let ae;if(O.isDepthTexture){if(It=U(O.format===di,O.type),re)if(Wt)n.texStorage2D(c.TEXTURE_CUBE_MAP,1,It,dt.width,dt.height);else for(let Ot=0;Ot<6;Ot++)n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,dt.width,dt.height,0,Ft,Pt,null)}else if(Lt){Wt&&re&&n.texStorage2D(c.TEXTURE_CUBE_MAP,Zt,It,dt.width,dt.height);for(let Ot=0;Ot<6;Ot++){ae=Mt[Ot].mipmaps;for(let _e=0;_e<ae.length;_e++){let xe=ae[_e];O.format!==zn?Ft!==null?Wt?Ct&&n.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e,0,0,xe.width,xe.height,Ft,xe.data):n.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e,It,xe.width,xe.height,0,xe.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?Ct&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e,0,0,xe.width,xe.height,Ft,Pt,xe.data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e,It,xe.width,xe.height,0,Ft,Pt,xe.data)}}}else{if(ae=O.mipmaps,Wt&&re){ae.length>0&&Zt++;let Ot=ee(Mt[0]);n.texStorage2D(c.TEXTURE_CUBE_MAP,Zt,It,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(it){Wt?Ct&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Mt[Ot].width,Mt[Ot].height,Ft,Pt,Mt[Ot].data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,Mt[Ot].width,Mt[Ot].height,0,Ft,Pt,Mt[Ot].data);for(let _e=0;_e<ae.length;_e++){let Hn=ae[_e].image[Ot].image;Wt?Ct&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e+1,0,0,Hn.width,Hn.height,Ft,Pt,Hn.data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e+1,It,Hn.width,Hn.height,0,Ft,Pt,Hn.data)}}else{Wt?Ct&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Ft,Pt,Mt[Ot]):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,Ft,Pt,Mt[Ot]);for(let _e=0;_e<ae.length;_e++){let xe=ae[_e];Wt?Ct&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e+1,0,0,Ft,Pt,xe.image[Ot]):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,_e+1,It,Ft,Pt,xe.image[Ot])}}}q(O)&&O.mipmapsAutoUpdate===!0&&Z(c.TEXTURE_CUBE_MAP),Tt.__version=St.version,O.onUpdate&&O.onUpdate(O)}Q.__version=O.version}function Te(Q,O,ut,Et,St,Tt){let kt=m.convert(ut.format,ut.colorSpace),mt=m.convert(ut.type),xt=K(ut.internalFormat,kt,mt,ut.normalized,ut.colorSpace),Lt=o.get(O),it=o.get(ut);if(it.__renderTarget=O,!Lt.__hasExternalTextures){let Mt=Math.max(1,O.width>>Tt),dt=Math.max(1,O.height>>Tt);St===c.TEXTURE_3D||St===c.TEXTURE_2D_ARRAY?n.texImage3D(St,Tt,xt,Mt,dt,O.depth,0,kt,mt,null):n.texImage2D(St,Tt,xt,Mt,dt,0,kt,mt,null)}n.bindFramebuffer(c.FRAMEBUFFER,Q),Ut(O)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Et,St,it.__webglTexture,0,Me(O)):(St===c.TEXTURE_2D||St>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,Et,St,it.__webglTexture,Tt),n.bindFramebuffer(c.FRAMEBUFFER,null)}function En(Q,O,ut){if(c.bindRenderbuffer(c.RENDERBUFFER,Q),O.depthBuffer){let Et=O.depthTexture,St=Et&&Et.isDepthTexture?Et.type:null,Tt=U(O.stencilBuffer,St),kt=O.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;Ut(O)?b.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,Me(O),Tt,O.width,O.height):ut?c.renderbufferStorageMultisample(c.RENDERBUFFER,Me(O),Tt,O.width,O.height):c.renderbufferStorage(c.RENDERBUFFER,Tt,O.width,O.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,kt,c.RENDERBUFFER,Q)}else{let Et=O.textures;for(let St=0;St<Et.length;St++){let Tt=Et[St],kt=m.convert(Tt.format,Tt.colorSpace),mt=m.convert(Tt.type),xt=K(Tt.internalFormat,kt,mt,Tt.normalized,Tt.colorSpace);Ut(O)?b.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,Me(O),xt,O.width,O.height):ut?c.renderbufferStorageMultisample(c.RENDERBUFFER,Me(O),xt,O.width,O.height):c.renderbufferStorage(c.RENDERBUFFER,xt,O.width,O.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function De(Q,O,ut){let Et=O.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(c.FRAMEBUFFER,Q),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=o.get(O.depthTexture);St.__renderTarget=O;let Tt=Et?O.depthTexture.image[0]:O.depthTexture.image;(!St.__webglTexture||Tt.width!==O.width||Tt.height!==O.height)&&(Tt.width=O.width,Tt.height=O.height,O.depthTexture.needsUpdate=!0),Et?zt(O.depthTexture,0):Dt(O.depthTexture,0);let kt=St.__webglTexture,mt=Me(O),xt=Et?c.TEXTURE_CUBE_MAP_POSITIVE_X+ut:c.TEXTURE_2D,Lt=O.depthTexture.format===di?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;if(O.depthTexture.format===oi)Ut(O)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Lt,xt,kt,0,mt):c.framebufferTexture2D(c.FRAMEBUFFER,Lt,xt,kt,0);else if(O.depthTexture.format===di)Ut(O)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Lt,xt,kt,0,mt):c.framebufferTexture2D(c.FRAMEBUFFER,Lt,xt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(Q){let O=o.get(Q),ut=Q.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==Q.depthTexture){let Et=Q.depthTexture;if(O.__depthDisposeCallback&&O.__depthDisposeCallback(),Et){let St=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,Et.removeEventListener("dispose",St)};Et.addEventListener("dispose",St),O.__depthDisposeCallback=St}O.__boundDepthTexture=Et}if(Q.depthTexture&&!O.__autoAllocateDepthBuffer)if(ut)for(let Et=0;Et<6;Et++)De(O.__webglFramebuffer[Et],Q,Et);else Q.texture.mipmaps.length>0?De(O.__webglFramebuffer[0],Q,0):De(O.__webglFramebuffer,Q,0);else if(ut){O.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(n.bindFramebuffer(c.FRAMEBUFFER,O.__webglFramebuffer[Et]),O.__webglDepthbuffer[Et]===void 0)O.__webglDepthbuffer[Et]=c.createRenderbuffer(),En(O.__webglDepthbuffer[Et],Q,!1);else{let St=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Tt=O.__webglDepthbuffer[Et];c.bindRenderbuffer(c.RENDERBUFFER,Tt),c.framebufferRenderbuffer(c.FRAMEBUFFER,St,c.RENDERBUFFER,Tt)}}else if(Q.texture.mipmaps.length>0?n.bindFramebuffer(c.FRAMEBUFFER,O.__webglFramebuffer[0]):n.bindFramebuffer(c.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=c.createRenderbuffer(),En(O.__webglDepthbuffer,Q,!1);else{let St=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Tt=O.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,Tt),c.framebufferRenderbuffer(c.FRAMEBUFFER,St,c.RENDERBUFFER,Tt)}n.bindFramebuffer(c.FRAMEBUFFER,null)}function en(Q,O,ut){let Et=o.get(Q);O!==void 0&&Te(Et.__webglFramebuffer,Q,Q.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),ut!==void 0&&Mn(Q)}function fn(Q){let O=Q.texture,ut=o.get(Q),Et=o.get(O);Q.addEventListener("dispose",J),ht(Q);let St=Q.textures,Tt=Q.isWebGLCubeRenderTarget===!0,kt=St.length>1;if(kt||(Et.__webglTexture===void 0&&(Et.__webglTexture=c.createTexture()),Et.__version=O.version,y.memory.textures++),Tt){ut.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(O.mipmaps.length>0){ut.__webglFramebuffer[mt]=[];for(let xt=0;xt<O.mipmaps.length;xt++)ut.__webglFramebuffer[mt][xt]=c.createFramebuffer()}else ut.__webglFramebuffer[mt]=c.createFramebuffer()}else{if(O.mipmaps.length>0){ut.__webglFramebuffer=[];for(let mt=0;mt<O.mipmaps.length;mt++)ut.__webglFramebuffer[mt]=c.createFramebuffer()}else ut.__webglFramebuffer=c.createFramebuffer();if(kt)for(let mt=0,xt=St.length;mt<xt;mt++){let Lt=o.get(St[mt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=c.createTexture(),y.memory.textures++)}if(Q.samples>0&&Ut(Q)===!1){ut.__webglMultisampledFramebuffer=c.createFramebuffer(),ut.__webglColorRenderbuffer=[],n.bindFramebuffer(c.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let mt=0;mt<St.length;mt++){let xt=St[mt];ut.__webglColorRenderbuffer[mt]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);let Lt=m.convert(xt.format,xt.colorSpace),it=m.convert(xt.type),Mt=K(xt.internalFormat,Lt,it,xt.normalized,xt.colorSpace,Q.isXRRenderTarget===!0),dt=Me(Q);c.renderbufferStorageMultisample(c.RENDERBUFFER,dt,Mt,Q.width,Q.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+mt,c.RENDERBUFFER,ut.__webglColorRenderbuffer[mt])}c.bindRenderbuffer(c.RENDERBUFFER,null),Q.depthBuffer&&(ut.__webglDepthRenderbuffer=c.createRenderbuffer(),En(ut.__webglDepthRenderbuffer,Q,!0)),n.bindFramebuffer(c.FRAMEBUFFER,null)}}if(Tt){n.bindTexture(c.TEXTURE_CUBE_MAP,Et.__webglTexture),ge(c.TEXTURE_CUBE_MAP,O);for(let mt=0;mt<6;mt++)if(O.mipmaps.length>0)for(let xt=0;xt<O.mipmaps.length;xt++)Te(ut.__webglFramebuffer[mt][xt],Q,O,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Te(ut.__webglFramebuffer[mt],Q,O,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);q(O)?Z(c.TEXTURE_CUBE_MAP):O.mipmaps.length>0&&c.texParameteri(c.TEXTURE_CUBE_MAP,c.TEXTURE_MAX_LEVEL,O.mipmaps.length-1),n.unbindTexture()}else if(kt){for(let mt=0,xt=St.length;mt<xt;mt++){let Lt=St[mt],it=o.get(Lt),Mt=c.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(Mt=Q.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),n.bindTexture(Mt,it.__webglTexture),ge(Mt,Lt),Te(ut.__webglFramebuffer,Q,Lt,c.COLOR_ATTACHMENT0+mt,Mt,0),q(Lt)&&Z(Mt)}n.unbindTexture()}else{let mt=c.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(mt=Q.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),n.bindTexture(mt,Et.__webglTexture),ge(mt,O),O.mipmaps.length>0)for(let xt=0;xt<O.mipmaps.length;xt++)Te(ut.__webglFramebuffer[xt],Q,O,c.COLOR_ATTACHMENT0,mt,xt);else Te(ut.__webglFramebuffer,Q,O,c.COLOR_ATTACHMENT0,mt,0);q(O)?Z(mt):O.mipmaps.length>0&&c.texParameteri(mt,c.TEXTURE_MAX_LEVEL,O.mipmaps.length-1),n.unbindTexture()}Q.depthBuffer&&Mn(Q)}function at(Q){let O=Q.textures;for(let ut=0,Et=O.length;ut<Et;ut++){let St=O[ut];if(q(St)&&St.mipmapsAutoUpdate===!0){let Tt=nt(Q),kt=o.get(St).__webglTexture;n.bindTexture(Tt,kt),Z(Tt),n.unbindTexture()}}}let an=[];function Ee(Q){if(Q.samples>0){if(Ut(Q)===!1){let O=Q.textures,ut=Q.width,Et=Q.height,St=c.COLOR_BUFFER_BIT,Tt=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,kt=o.get(Q),mt=O.length>1;if(mt)for(let Lt=0;Lt<O.length;Lt++)n.bindFramebuffer(c.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Lt,c.RENDERBUFFER,null),n.bindFramebuffer(c.FRAMEBUFFER,kt.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+Lt,c.TEXTURE_2D,null,0);n.bindFramebuffer(c.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?n.bindFramebuffer(c.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):n.bindFramebuffer(c.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<O.length;Lt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(St|=c.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(St|=c.STENCIL_BUFFER_BIT)),mt){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let it=o.get(O[Lt]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,it,0)}c.blitFramebuffer(0,0,ut,Et,0,0,ut,Et,St,c.NEAREST),T===!0&&(an.length=0,an.push(c.COLOR_ATTACHMENT0+Lt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&an.push(Tt),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,an))}if(n.bindFramebuffer(c.READ_FRAMEBUFFER,null),n.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),mt)for(let Lt=0;Lt<O.length;Lt++){n.bindFramebuffer(c.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Lt,c.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let it=o.get(O[Lt]).__webglTexture;n.bindFramebuffer(c.FRAMEBUFFER,kt.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+Lt,c.TEXTURE_2D,it,0)}n.bindFramebuffer(c.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&T){let O=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[O])}}}function Me(Q){return Math.min(f.maxSamples,Q.samples)}function Ut(Q){let O=o.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function Ue(Q){let O=y.render.frame;P.get(Q)!==O&&(P.set(Q,O),Q.update())}function $t(Q,O){let ut=Q.colorSpace,Et=Q.format,St=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||ut!==$s&&ut!==pi&&(le.getTransfer(ut)===ye?(Et!==zn||St!==yn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",ut)),O}function ee(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(E.width=Q.naturalWidth||Q.width,E.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(E.width=Q.displayWidth,E.height=Q.displayHeight):(E.width=Q.width,E.height=Q.height),E}this.allocateTextureUnit=te,this.resetTextureUnits=bt,this.getTextureUnits=At,this.setTextureUnits=Xt,this.setTexture2D=Dt,this.setTexture2DArray=R,this.setTexture3D=Rt,this.setTextureCube=zt,this.rebindTextures=en,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ut,this.dispose=gt}function k1(c,t){function n(o,f=pi){let m,y=le.getTransfer(f);if(o===yn)return c.UNSIGNED_BYTE;if(o===Xa)return c.UNSIGNED_SHORT_4_4_4_4;if(o===Ya)return c.UNSIGNED_SHORT_5_5_5_1;if(o===T0)return c.UNSIGNED_INT_5_9_9_9_REV;if(o===w0)return c.UNSIGNED_INT_10F_11F_11F_REV;if(o===A0)return c.BYTE;if(o===E0)return c.SHORT;if(o===Is)return c.UNSIGNED_SHORT;if(o===Wa)return c.INT;if(o===Bn)return c.UNSIGNED_INT;if(o===Pn)return c.FLOAT;if(o===Xe)return c.HALF_FLOAT;if(o===R0)return c.ALPHA;if(o===C0)return c.RGB;if(o===zn)return c.RGBA;if(o===oi)return c.DEPTH_COMPONENT;if(o===di)return c.DEPTH_STENCIL;if(o===Za)return c.RED;if(o===Qa)return c.RED_INTEGER;if(o===Ci)return c.RG;if(o===Ja)return c.RG_INTEGER;if(o===$a)return c.RGBA_INTEGER;if(o===br||o===Ar||o===Er||o===Tr)if(y===ye)if(m=t.get("WEBGL_compressed_texture_s3tc_srgb"),m!==null){if(o===br)return m.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Ar)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Er)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Tr)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(m=t.get("WEBGL_compressed_texture_s3tc"),m!==null){if(o===br)return m.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Ar)return m.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Er)return m.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Tr)return m.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Ka||o===ja||o===to||o===eo)if(m=t.get("WEBGL_compressed_texture_pvrtc"),m!==null){if(o===Ka)return m.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===ja)return m.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===to)return m.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===eo)return m.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===no||o===io||o===so||o===ro||o===ao||o===wr||o===oo)if(m=t.get("WEBGL_compressed_texture_etc"),m!==null){if(o===no||o===io)return y===ye?m.COMPRESSED_SRGB8_ETC2:m.COMPRESSED_RGB8_ETC2;if(o===so)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:m.COMPRESSED_RGBA8_ETC2_EAC;if(o===ro)return m.COMPRESSED_R11_EAC;if(o===ao)return m.COMPRESSED_SIGNED_R11_EAC;if(o===wr)return m.COMPRESSED_RG11_EAC;if(o===oo)return m.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===lo||o===co||o===ho||o===uo||o===fo||o===po||o===mo||o===go||o===Mo||o===_o||o===xo||o===yo||o===vo||o===So)if(m=t.get("WEBGL_compressed_texture_astc"),m!==null){if(o===lo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:m.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===co)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:m.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===ho)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:m.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===uo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:m.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===fo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:m.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===po)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:m.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===mo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:m.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===go)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:m.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Mo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:m.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===_o)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:m.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===xo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:m.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===yo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:m.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===vo)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:m.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===So)return y===ye?m.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:m.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===bo||o===Ao||o===Eo)if(m=t.get("EXT_texture_compression_bptc"),m!==null){if(o===bo)return y===ye?m.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:m.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Ao)return m.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Eo)return m.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===To||o===wo||o===Rr||o===Ro)if(m=t.get("EXT_texture_compression_rgtc"),m!==null){if(o===To)return m.COMPRESSED_RED_RGTC1_EXT;if(o===wo)return m.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Rr)return m.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Ro)return m.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Xi?c.UNSIGNED_INT_24_8:c[o]!==void 0?c[o]:null}return{convert:n}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,$0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let o=new cr(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,o=new Le({vertexShader:L1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ke(new Cn(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},K0=class extends Wn{constructor(t,n){super();let o=this,f=null,m=1,y=null,b="local-floor",T=1,E=null,P=null,N=null,I=null,k=null,H=null,X=typeof XRWebGLBinding<"u",D=new $0,L={},z=n.getContextAttributes(),q=null,Z=null,nt=[],K=[],U=new Jt,Y=null,ht=null,rt=new dn;rt.viewport=new Ce;let B=new dn;B.viewport=new Ce;let J=[rt,B],C=new Ha,j=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Dt=nt[yt];return Dt===void 0&&(Dt=new ys,nt[yt]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Dt=nt[yt];return Dt===void 0&&(Dt=new ys,nt[yt]=Dt),Dt.getGripSpace()},this.getHand=function(yt){let Dt=nt[yt];return Dt===void 0&&(Dt=new ys,nt[yt]=Dt),Dt.getHandSpace()};function ft(yt){let Dt=K.indexOf(yt.inputSource);if(Dt===-1)return;let R=nt[Dt];R!==void 0&&(R.update(yt.inputSource,yt.frame,E||y),R.dispatchEvent({type:yt.type,data:yt.inputSource}))}function et(){f.removeEventListener("select",ft),f.removeEventListener("selectstart",ft),f.removeEventListener("selectend",ft),f.removeEventListener("squeeze",ft),f.removeEventListener("squeezestart",ft),f.removeEventListener("squeezeend",ft),f.removeEventListener("end",et),f.removeEventListener("inputsourceschange",wt);for(let yt=0;yt<nt.length;yt++){let Dt=K[yt];Dt!==null&&(K[yt]=null,nt[yt].disconnect(Dt))}j=null,gt=null,D.reset();for(let yt in L)delete L[yt];if(t.setRenderTarget(q),k=null,I=null,N=null,f=null,Z=null,te.stop(),o.isPresenting=!1,t.setPixelRatio(Y),t.setSize(U.width,U.height,!1),ht!==null){let yt=ht.camera;yt.fov=ht.fov,yt.zoom=ht.zoom,yt.updateProjectionMatrix(),ht=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){m=yt,o.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){b=yt,o.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||y},this.setReferenceSpace=function(yt){E=yt},this.getBaseLayer=function(){return I!==null?I:k},this.getBinding=function(){return N===null&&X&&(N=new XRWebGLBinding(f,n)),N},this.getFrame=function(){return H},this.getSession=function(){return f},this.setSession=async function(yt){if(f=yt,f!==null){if(q=t.getRenderTarget(),f.addEventListener("select",ft),f.addEventListener("selectstart",ft),f.addEventListener("selectend",ft),f.addEventListener("squeeze",ft),f.addEventListener("squeezestart",ft),f.addEventListener("squeezeend",ft),f.addEventListener("end",et),f.addEventListener("inputsourceschange",wt),z.xrCompatible!==!0&&await n.makeXRCompatible(),Y=t.getPixelRatio(),t.getSize(U),X&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,Rt=null,zt=null;z.depth&&(zt=z.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,R=z.stencil?di:oi,Rt=z.stencil?Xi:Bn);let lt={colorFormat:n.RGBA8,depthFormat:zt,scaleFactor:m};N=this.getBinding(),I=N.createProjectionLayer(lt),f.updateRenderState({layers:[I]}),t.setPixelRatio(1),t.setSize(I.textureWidth,I.textureHeight,!1),Z=new Fe(I.textureWidth,I.textureHeight,{format:zn,type:yn,depthTexture:new hi(I.textureWidth,I.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:z.stencil,colorSpace:t.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:I.ignoreDepthValues===!1,resolveStencilBuffer:I.ignoreDepthValues===!1,storeMultisampledDepthBuffer:I.ignoreDepthValues===!1,storeMultisampledStencilBuffer:I.ignoreDepthValues===!1})}else{let R={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:m};k=new XRWebGLLayer(f,n,R),f.updateRenderState({baseLayer:k}),t.setPixelRatio(1),t.setSize(k.framebufferWidth,k.framebufferHeight,!1),Z=new Fe(k.framebufferWidth,k.framebufferHeight,{format:zn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:k.ignoreDepthValues===!1,resolveStencilBuffer:k.ignoreDepthValues===!1,storeMultisampledDepthBuffer:k.ignoreDepthValues===!1,storeMultisampledStencilBuffer:k.ignoreDepthValues===!1})}Z.isXRRenderTarget=!0,this.setFoveation(T),E=null,y=await f.requestReferenceSpace(b),te.setContext(f),te.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function wt(yt){for(let Dt=0;Dt<yt.removed.length;Dt++){let R=yt.removed[Dt],Rt=K.indexOf(R);Rt>=0&&(K[Rt]=null,nt[Rt].disconnect(R))}for(let Dt=0;Dt<yt.added.length;Dt++){let R=yt.added[Dt],Rt=K.indexOf(R);if(Rt===-1){for(let lt=0;lt<nt.length;lt++)if(lt>=K.length){K.push(R),Rt=lt;break}else if(K[lt]===null){K[lt]=R,Rt=lt;break}if(Rt===-1)break}let zt=nt[Rt];zt&&zt.connect(R)}}function _t(yt,Dt){Dt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Dt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(f===null)return;let Dt=yt.near,R=yt.far;D.texture!==null&&(D.depthNear>0&&(Dt=D.depthNear),D.depthFar>0&&(R=D.depthFar)),C.near=B.near=rt.near=Dt,C.far=B.far=rt.far=R,(j!==C.near||gt!==C.far)&&(f.updateRenderState({depthNear:C.near,depthFar:C.far}),j=C.near,gt=C.far),C.layers.mask=yt.layers.mask|6,rt.layers.mask=C.layers.mask&-5,B.layers.mask=C.layers.mask&-3;let Rt=yt.parent,zt=C.cameras;_t(C,Rt);for(let lt=0;lt<zt.length;lt++)_t(zt[lt],Rt);C.projectionMatrix.copy(rt.projectionMatrix),C.projectionMatrixInverse.copy(rt.projectionMatrixInverse),ht===null&&yt.isPerspectiveCamera&&(ht={camera:yt,fov:yt.fov,zoom:yt.zoom}),bt(yt,C,Rt)};function bt(yt,Dt,R){R===null?yt.matrix.copy(Dt.matrixWorld):(yt.matrix.copy(R.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Dt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Dt.projectionMatrix),yt.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=_s*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(I===null&&k===null))return T},this.setFoveation=function(yt){T=yt,I!==null&&(I.fixedFoveation=yt),k!==null&&k.fixedFoveation!==void 0&&(k.fixedFoveation=yt)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(C)},this.getCameraTexture=function(yt){return L[yt]};let At=null;function Xt(yt,Dt){if(P=Dt.getViewerPose(E||y),H=Dt,P!==null){let R=P.views;k!==null&&(t.setRenderTargetFramebuffer(Z,k.framebuffer),t.setRenderTarget(Z));let Rt=!1;R.length!==C.cameras.length&&(C.cameras.length=0,Rt=!0);for(let qt=0;qt<R.length;qt++){let ge=R[qt],ve=null;if(k!==null)ve=k.getViewport(ge);else{let qe=N.getViewSubImage(I,ge);ve=qe.viewport,qt===0&&(t.setRenderTargetTextures(Z,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(Z))}let se=J[qt];se===void 0&&(se=new dn,se.layers.enable(qt),se.viewport=new Ce,J[qt]=se),se.matrix.fromArray(ge.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ge.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ve.x,ve.y,ve.width,ve.height),qt===0&&(C.matrix.copy(se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Rt===!0&&C.cameras.push(se)}let zt=f.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&X){N=o.getBinding();let qt=N.getDepthInformation(R[0]);qt&&qt.isValid&&qt.texture&&D.init(qt,f.renderState)}if(zt&&zt.includes("camera-access")&&X){t.state.unbindTexture(),N=o.getBinding();for(let qt=0;qt<R.length;qt++){let ge=R[qt].camera;if(ge){let ve=L[ge];ve||(ve=new cr,L[ge]=ve);let se=N.getCameraImage(ge);ve.sourceTexture=se}}}}for(let R=0;R<nt.length;R++){let Rt=K[R],zt=nt[R];Rt!==null&&zt!==void 0&&zt.update(Rt,Dt,E||y)}At&&At(yt,Dt),Dt.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:Dt}),H=null}let te=new Gc;te.setAnimationLoop(Xt),this.setAnimationLoop=function(yt){At=yt},this.dispose=function(){}}},D1=new Se,jc=new ie;jc.set(-1,0,0,0,1,0,0,0,1);function U1(c,t){function n(D,L){D.matrixAutoUpdate===!0&&D.updateMatrix(),L.value.copy(D.matrix)}function o(D,L){L.color.getRGB(D.fogColor.value,B0(c)),L.isFog?(D.fogNear.value=L.near,D.fogFar.value=L.far):L.isFogExp2&&(D.fogDensity.value=L.density)}function f(D,L,z,q,Z){L.isNodeMaterial?L.uniformsNeedUpdate=!1:L.isMeshBasicMaterial?m(D,L):L.isMeshLambertMaterial?(m(D,L),L.envMap&&(D.envMapIntensity.value=L.envMapIntensity)):L.isMeshToonMaterial?(m(D,L),N(D,L)):L.isMeshPhongMaterial?(m(D,L),P(D,L),L.envMap&&(D.envMapIntensity.value=L.envMapIntensity)):L.isMeshStandardMaterial?(m(D,L),I(D,L),L.isMeshPhysicalMaterial&&k(D,L,Z)):L.isMeshMatcapMaterial?(m(D,L),H(D,L)):L.isMeshDepthMaterial?m(D,L):L.isMeshDistanceMaterial?(m(D,L),X(D,L)):L.isMeshNormalMaterial?m(D,L):L.isLineBasicMaterial?(y(D,L),L.isLineDashedMaterial&&b(D,L)):L.isPointsMaterial?T(D,L,z,q):L.isSpriteMaterial?E(D,L):L.isShadowMaterial?(D.color.value.copy(L.color),D.opacity.value=L.opacity):L.isShaderMaterial&&(L.uniformsNeedUpdate=!1)}function m(D,L){D.opacity.value=L.opacity,L.color&&D.diffuse.value.copy(L.color),L.emissive&&D.emissive.value.copy(L.emissive).multiplyScalar(L.emissiveIntensity),L.map&&(D.map.value=L.map,n(L.map,D.mapTransform)),L.alphaMap&&(D.alphaMap.value=L.alphaMap,n(L.alphaMap,D.alphaMapTransform)),L.bumpMap&&(D.bumpMap.value=L.bumpMap,n(L.bumpMap,D.bumpMapTransform),D.bumpScale.value=L.bumpScale,L.side===mn&&(D.bumpScale.value*=-1)),L.normalMap&&(D.normalMap.value=L.normalMap,n(L.normalMap,D.normalMapTransform),D.normalScale.value.copy(L.normalScale),L.side===mn&&D.normalScale.value.negate()),L.displacementMap&&(D.displacementMap.value=L.displacementMap,n(L.displacementMap,D.displacementMapTransform),D.displacementScale.value=L.displacementScale,D.displacementBias.value=L.displacementBias),L.emissiveMap&&(D.emissiveMap.value=L.emissiveMap,n(L.emissiveMap,D.emissiveMapTransform)),L.specularMap&&(D.specularMap.value=L.specularMap,n(L.specularMap,D.specularMapTransform)),L.alphaTest>0&&(D.alphaTest.value=L.alphaTest);let z=t.get(L),q=z.envMap,Z=z.envMapRotation;q&&(D.envMap.value=q,D.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Z)).transpose(),q.isCubeTexture&&q.isRenderTargetTexture===!1&&D.envMapRotation.value.premultiply(jc),D.reflectivity.value=L.reflectivity,D.ior.value=L.ior,D.refractionRatio.value=L.refractionRatio),L.lightMap&&(D.lightMap.value=L.lightMap,D.lightMapIntensity.value=L.lightMapIntensity,n(L.lightMap,D.lightMapTransform)),L.aoMap&&(D.aoMap.value=L.aoMap,D.aoMapIntensity.value=L.aoMapIntensity,n(L.aoMap,D.aoMapTransform))}function y(D,L){D.diffuse.value.copy(L.color),D.opacity.value=L.opacity,L.map&&(D.map.value=L.map,n(L.map,D.mapTransform))}function b(D,L){D.dashSize.value=L.dashSize,D.totalSize.value=L.dashSize+L.gapSize,D.scale.value=L.scale}function T(D,L,z,q){D.diffuse.value.copy(L.color),D.opacity.value=L.opacity,D.size.value=L.size*z,D.scale.value=q*.5,L.map&&(D.map.value=L.map,n(L.map,D.uvTransform)),L.alphaMap&&(D.alphaMap.value=L.alphaMap,n(L.alphaMap,D.alphaMapTransform)),L.alphaTest>0&&(D.alphaTest.value=L.alphaTest)}function E(D,L){D.diffuse.value.copy(L.color),D.opacity.value=L.opacity,D.rotation.value=L.rotation,L.map&&(D.map.value=L.map,n(L.map,D.mapTransform)),L.alphaMap&&(D.alphaMap.value=L.alphaMap,n(L.alphaMap,D.alphaMapTransform)),L.alphaTest>0&&(D.alphaTest.value=L.alphaTest)}function P(D,L){D.specular.value.copy(L.specular),D.shininess.value=Math.max(L.shininess,1e-4)}function N(D,L){L.gradientMap&&(D.gradientMap.value=L.gradientMap)}function I(D,L){D.metalness.value=L.metalness,L.metalnessMap&&(D.metalnessMap.value=L.metalnessMap,n(L.metalnessMap,D.metalnessMapTransform)),D.roughness.value=L.roughness,L.roughnessMap&&(D.roughnessMap.value=L.roughnessMap,n(L.roughnessMap,D.roughnessMapTransform)),L.envMap&&(D.envMapIntensity.value=L.envMapIntensity)}function k(D,L,z){D.ior.value=L.ior,L.diffuseRoughness>0&&(D.diffuseRoughness.value=L.diffuseRoughness,L.diffuseRoughnessMap&&(D.diffuseRoughnessMap.value=L.diffuseRoughnessMap,n(L.diffuseRoughnessMap,D.diffuseRoughnessMapTransform))),L.sheen>0&&(D.sheenColor.value.copy(L.sheenColor).multiplyScalar(L.sheen),D.sheenRoughness.value=L.sheenRoughness,L.sheenColorMap&&(D.sheenColorMap.value=L.sheenColorMap,n(L.sheenColorMap,D.sheenColorMapTransform)),L.sheenRoughnessMap&&(D.sheenRoughnessMap.value=L.sheenRoughnessMap,n(L.sheenRoughnessMap,D.sheenRoughnessMapTransform))),L.clearcoat>0&&(D.clearcoat.value=L.clearcoat,D.clearcoatRoughness.value=L.clearcoatRoughness,L.clearcoatMap&&(D.clearcoatMap.value=L.clearcoatMap,n(L.clearcoatMap,D.clearcoatMapTransform)),L.clearcoatRoughnessMap&&(D.clearcoatRoughnessMap.value=L.clearcoatRoughnessMap,n(L.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform)),L.clearcoatNormalMap&&(D.clearcoatNormalMap.value=L.clearcoatNormalMap,n(L.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(L.clearcoatNormalScale),L.side===mn&&D.clearcoatNormalScale.value.negate())),L.dispersion>0&&(D.dispersion.value=L.dispersion),L.retroreflectivity>0&&(D.retroreflectivity.value=L.retroreflectivity),L.iridescence>0&&(D.iridescence.value=L.iridescence,D.iridescenceIOR.value=L.iridescenceIOR,D.iridescenceThicknessMinimum.value=L.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=L.iridescenceThicknessMaximum,L.iridescenceMap&&(D.iridescenceMap.value=L.iridescenceMap,n(L.iridescenceMap,D.iridescenceMapTransform)),L.iridescenceThicknessMap&&(D.iridescenceThicknessMap.value=L.iridescenceThicknessMap,n(L.iridescenceThicknessMap,D.iridescenceThicknessMapTransform))),L.transmission>0&&(D.transmission.value=L.transmission,D.transmissionSamplerMap.value=z.texture,D.transmissionSamplerSize.value.set(z.width,z.height),L.transmissionMap&&(D.transmissionMap.value=L.transmissionMap,n(L.transmissionMap,D.transmissionMapTransform)),D.thickness.value=L.thickness,L.thicknessMap&&(D.thicknessMap.value=L.thicknessMap,n(L.thicknessMap,D.thicknessMapTransform)),D.attenuationDistance.value=L.attenuationDistance,D.attenuationColor.value.copy(L.attenuationColor)),L.anisotropy>0&&(D.anisotropyVector.value.set(L.anisotropy*Math.cos(L.anisotropyRotation),L.anisotropy*Math.sin(L.anisotropyRotation)),L.anisotropyMap&&(D.anisotropyMap.value=L.anisotropyMap,n(L.anisotropyMap,D.anisotropyMapTransform))),D.specularIntensity.value=L.specularIntensity,D.specularColor.value.copy(L.specularColor),L.specularColorMap&&(D.specularColorMap.value=L.specularColorMap,n(L.specularColorMap,D.specularColorMapTransform)),L.specularIntensityMap&&(D.specularIntensityMap.value=L.specularIntensityMap,n(L.specularIntensityMap,D.specularIntensityMapTransform))}function H(D,L){L.matcap&&(D.matcap.value=L.matcap)}function X(D,L){let z=t.get(L).light;D.referencePosition.value.setFromMatrixPosition(z.matrixWorld),D.nearDistance.value=z.shadow.camera.near,D.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:f}}function O1(c,t,n,o){let f={},m={};function y(z,q){let Z=q.program;o.uniformBlockBinding(z,Z,f[z.id])}function b(z,q){let Z=f[z.id];Z===void 0&&(H(z),Z=T(z),f[z.id]=Z,z.addEventListener("dispose",D));let nt=q.program;o.updateUBOMapping(z,nt);let K=t.render.frame;m[z.id]!==K&&(E(z),m[z.id]=K)}function T(z){let q=c.createBuffer(),Z=z.__size,nt=z.usage;return c.bindBuffer(c.UNIFORM_BUFFER,q),c.bufferData(c.UNIFORM_BUFFER,Z,nt),c.bindBuffer(c.UNIFORM_BUFFER,null),q}function E(z){let q=f[z.id],Z=z.uniforms,nt=z.__cache;c.bindBuffer(c.UNIFORM_BUFFER,q);for(let K=0,U=Z.length;K<U;K++){let Y=Z[K];if(Array.isArray(Y))for(let ht=0,rt=Y.length;ht<rt;ht++)P(Y[ht],K,ht,nt);else P(Y,K,0,nt)}c.bindBuffer(c.UNIFORM_BUFFER,null)}function P(z,q,Z,nt){if(I(z,q,Z,nt)===!0){let K=z.__offset,U=z.value;if(Array.isArray(U)){let Y=0;for(let ht=0;ht<U.length;ht++){let rt=U[ht],B=X(rt,!0);N(rt,z.__data,Y),Y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else N(U,z.__data,0);c.bufferSubData(c.UNIFORM_BUFFER,K,z.__data)}}function N(z,q,Z){typeof z=="number"||typeof z=="boolean"?q[Z]=z:z.isMatrix3?(q[Z]=z.elements[0],q[Z+1]=z.elements[1],q[Z+2]=z.elements[2],q[Z+3]=0,q[Z+4]=z.elements[3],q[Z+5]=z.elements[4],q[Z+6]=z.elements[5],q[Z+7]=0,q[Z+8]=z.elements[6],q[Z+9]=z.elements[7],q[Z+10]=z.elements[8],q[Z+11]=0):ArrayBuffer.isView(z)?q.set(z.subarray(0,q.length-Z),Z):z.toArray(q,Z)}function I(z,q,Z,nt){let K=z.value,U=q+"_"+Z;if(Array.isArray(K)){nt[U]===void 0&&(nt[U]=[]);let Y=nt[U],ht=!1;for(let rt=0;rt<K.length;rt++)k(K[rt],Y,rt)===!0&&(ht=!0);return ht}return k(K,nt,U)}function k(z,q,Z){if(q[Z]===void 0)return typeof z=="number"||typeof z=="boolean"?q[Z]=z:ArrayBuffer.isView(z)?q[Z]=z.slice():q[Z]=z.clone(),!0;{let nt=q[Z];if(typeof z=="number"||typeof z=="boolean"){if(nt!==z)return q[Z]=z,!0}else{if(ArrayBuffer.isView(z))return!0;if(nt.equals(z)===!1)return nt.copy(z),!0}}return!1}function H(z){let q=z.uniforms,Z=0,nt=16;for(let U=0,Y=q.length;U<Y;U++){let ht=Array.isArray(q[U])?q[U]:[q[U]];for(let rt=0,B=ht.length;rt<B;rt++){let J=ht[rt],C=Array.isArray(J.value)?J.value:[J.value],j=Array.isArray(q[U])||Array.isArray(J.value),gt=Z;for(let et=0,wt=C.length;et<wt;et++){let _t=C[et],bt=X(_t,j),At=Z%nt,Xt=At%bt.boundary,te=At+Xt;Z+=Xt,te!==0&&nt-te<bt.storage&&(Z+=nt-te),et===0&&(gt=Z),Z+=bt.storage}let ft=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ft((Z-gt)/Float32Array.BYTES_PER_ELEMENT),J.__offset=gt}}let K=Z%nt;return K>0&&(Z+=nt-K),z.__size=Z,z.__cache={},this}function X(z,q){let Z={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(Z.boundary=4,Z.storage=4):z.isVector2?(Z.boundary=8,Z.storage=8):z.isVector3||z.isColor?(Z.boundary=16,Z.storage=12):z.isVector4?(Z.boundary=16,Z.storage=16):z.isMatrix3?(Z.boundary=16,Z.storage=48):z.isMatrix4?(Z.boundary=16,Z.storage=64):z.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(z)?(Z.boundary=16,Z.storage=z.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",z),q===!0&&(Z.boundary=16,Z.storage=Math.ceil(Z.storage/16)*16),Z}function D(z){let q=z.target;q.removeEventListener("dispose",D),c.deleteBuffer(f[q.id]),delete f[q.id],delete m[q.id]}function L(){for(let z in f)c.deleteBuffer(f[z]);f={},m={}}return{bind:y,update:b,dispose:L}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function z1(){return Qn===null&&(Qn=new bi(B1,16,16,Ci,Xe),Qn.name="DFG_LUT",Qn.minFilter=pn,Qn.magFilter=pn,Qn.wrapS=qn,Qn.wrapT=qn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Fo=class{constructor(t={}){let{canvas:n=dc(),context:o=null,depth:f=!0,stencil:m=!1,alpha:y=!1,antialias:b=!1,premultipliedAlpha:T=!0,preserveDrawingBuffer:E=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:I=!1,outputBufferType:k=yn}=t;this.isWebGLRenderer=!0;let H;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");H=o.getContextAttributes().alpha}else H=y;let X=k,D=new Set([$a,Ja,Qa]),L=new Set([yn,Bn,Is,Xi,Xa,Ya]),z=new Uint32Array(4),q=new Int32Array(4),Z={textures:[],min:[],max:[],resolution:[]},nt=null,K=null,U=[],Y=[],ht=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let rt=this,B=!1,J=null,C=null,j=null,gt=null;this._outputColorSpace=rn;let ft=0,et=0,wt=null,_t=-1,bt=null,At=new Ce,Xt=new Ce,te=null,yt=new Gt(0),Dt=0,R=n.width,Rt=n.height,zt=1,lt=null,Vt=null,qt=new Ce(0,0,R,Rt),ge=new Ce(0,0,R,Rt),ve=!1,se=new Ai,qe=new Ea,Ne=!1,tn=!1,Te=new Se,En=new ot,De=new Ce,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function fn(){return wt===null?zt:1}let at=o;function an(u,x){return n.getContext(u,x)}let Ee,Me,Ut,Ue,$t,ee,Q,O,ut,Et,St,Tt,kt,mt,xt,Lt,it,Mt,dt,Ft,Pt,It,Wt;try{let u={alpha:!0,depth:f,stencil:m,antialias:b,premultipliedAlpha:T,preserveDrawingBuffer:E,powerPreference:P,failIfMajorPerformanceCaveat:N};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Zt,!1),n.addEventListener("webglcontextrestored",ae,!1),n.addEventListener("webglcontextcreationerror",Ot,!1),at===null){let x="webgl2";if(at=an(x,u),at===null)throw an(x)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(u){throw n.removeEventListener("webglcontextlost",Zt,!1),n.removeEventListener("webglcontextrestored",ae,!1),n.removeEventListener("webglcontextcreationerror",Ot,!1),ne("WebGLRenderer: "+u.message),u}function re(){Ee=new $d(at),Ee.init(),Pt=new k1(at,Ee),Me=new zd(at,Ee,t,Pt),Ut=new I1(at,Ee),Me.reversedDepthBuffer&&I&&Ut.buffers.depth.setReversed(!0),C=at.createFramebuffer(),j=at.createFramebuffer(),gt=at.createFramebuffer(),Ue=new tp(at),$t=new M1,ee=new F1(at,Ee,Ut,$t,Me,Pt,Ue),Q=new Jd(rt),O=new eu(at),It=new Od(at,O),ut=new Kd(at,O,Ue,It),Et=new np(at,ut,O,It,Ue),Mt=new ep(at,Me,ee),xt=new Hd($t),St=new g1(rt,Q,Ee,Me,It,xt),Tt=new U1(rt,$t),kt=new x1,mt=new E1(Ee),it=new Ud(rt,Q,Ut,Et,H,T),Lt=new P1(rt,Et,Me),Wt=new O1(at,Ue,Me,Ut),dt=new Bd(at,Ee,Ue),Ft=new jd(at,Ee,Ue),Ue.programs=St.programs,rt.capabilities=Me,rt.extensions=Ee,rt.properties=$t,rt.renderLists=kt,rt.shadowMap=Lt,rt.state=Ut,rt.info=Ue}X!==yn&&(ht=new sp(X,n.width,n.height,b,f,m));let Ct=new K0(rt,at);this.xr=Ct,this.getContext=function(){return at},this.getContextAttributes=function(){return at.getContextAttributes()},this.forceContextLoss=function(){let u=Ee.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){let u=Ee.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return zt},this.setPixelRatio=function(u){u!==void 0&&(zt=u,this.setSize(R,Rt,!1))},this.getSize=function(u){return u.set(R,Rt)},this.setSize=function(u,x,S=!0){if(Ct.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}R=u,Rt=x,n.width=Math.floor(u*zt),n.height=Math.floor(x*zt),S===!0&&(n.style.width=u+"px",n.style.height=x+"px"),ht!==null&&ht.setSize(n.width,n.height),this.setViewport(0,0,u,x)},this.getDrawingBufferSize=function(u){return u.set(R*zt,Rt*zt).floor()},this.setDrawingBufferSize=function(u,x,S){R=u,Rt=x,zt=S,n.width=Math.floor(u*S),n.height=Math.floor(x*S),this.setViewport(0,0,u,x)},this.setEffects=function(u){if(X===yn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let x=0;x<u.length;x++)if(u[x].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ht.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(At)},this.getViewport=function(u){return u.copy(qt)},this.setViewport=function(u,x,S,A){u.isVector4?qt.set(u.x,u.y,u.z,u.w):qt.set(u,x,S,A),Ut.viewport(At.copy(qt).multiplyScalar(fn()).round())},this.getScissor=function(u){return u.copy(ge)},this.setScissor=function(u,x,S,A){u.isVector4?ge.set(u.x,u.y,u.z,u.w):ge.set(u,x,S,A),Ut.scissor(Xt.copy(ge).multiplyScalar(fn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(u){Ut.setScissorTest(ve=u)},this.setOpaqueSort=function(u){lt=u},this.setTransparentSort=function(u){Vt=u},this.getClearColor=function(u){return u.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(u=!0,x=!0,S=!0){let A=0;if(u){let w=!1;if(wt!==null){let V=wt.texture.format;w=D.has(V)}if(w){let V=wt.texture.type,W=L.has(V),$=it.getClearColor(),tt=it.getClearAlpha(),st=$.r,ct=$.g,pt=$.b;W?(z[0]=st,z[1]=ct,z[2]=pt,z[3]=tt,at.clearBufferuiv(at.COLOR,0,z)):(q[0]=st,q[1]=ct,q[2]=pt,q[3]=tt,at.clearBufferiv(at.COLOR,0,q))}else A|=at.COLOR_BUFFER_BIT}x&&(A|=at.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),S&&(A|=at.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A!==0&&at.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),J=u},this.dispose=function(){n.removeEventListener("webglcontextlost",Zt,!1),n.removeEventListener("webglcontextrestored",ae,!1),n.removeEventListener("webglcontextcreationerror",Ot,!1),it.dispose(),kt.dispose(),mt.dispose(),ee.dispose(),$t.dispose(),Q.dispose(),Et.dispose(),ut.dispose(),It.dispose(),Wt.dispose(),St.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Vn),Ct.removeEventListener("sessionend",Fi),Kn.stop()};function Zt(u){u.preventDefault(),L0("WebGLRenderer: Context Lost."),B=!0}function ae(){L0("WebGLRenderer: Context Restored."),B=!1;let u=Ue.autoReset,x=Lt.enabled,S=Lt.autoUpdate,A=Lt.needsUpdate,w=Lt.type;re(),Ue.autoReset=u,Lt.enabled=x,Lt.autoUpdate=S,Lt.needsUpdate=A,Lt.type=w}function Ot(u){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function _e(u){let x=u.target;x.removeEventListener("dispose",_e),xe(x)}function xe(u){Hn(u),$t.remove(u)}function Hn(u){let x=$t.get(u).programs;x!==void 0&&(x.forEach(function(S){St.releaseProgram(S)}),u.isShaderMaterial&&St.releaseShaderCache(u))}this.renderBufferDirect=function(u,x,S,A,w,V){x===null&&(x=Mn);let W=w.isMesh&&w.matrixWorld.determinantAffine()<0,$=h(u,x,S,A,w);Ut.setMaterial(A,W);let tt=S.index,st=1;if(A.wireframe===!0){if(tt=ut.getWireframeAttribute(S),tt===void 0)return;st=2}let ct=S.drawRange,pt=S.attributes.position,vt=ct.start*st,Bt=(ct.start+ct.count)*st;V!==null&&(vt=Math.max(vt,V.start*st),Bt=Math.min(Bt,(V.start+V.count)*st)),tt!==null?(vt=Math.max(vt,0),Bt=Math.min(Bt,tt.count)):pt!=null&&(vt=Math.max(vt,0),Bt=Math.min(Bt,pt.count));let ce=Bt-vt;if(ce<0||ce===1/0)return;It.setup(w,A,$,S,tt);let he,me=dt;if(tt!==null&&(he=O.get(tt),me=Ft,me.setIndex(he)),w.isMesh)A.wireframe===!0?(Ut.setLineWidth(A.wireframeLinewidth*fn()),me.setMode(at.LINES)):me.setMode(at.TRIANGLES);else if(w.isLine){let Re=A.linewidth;Re===void 0&&(Re=1),Ut.setLineWidth(Re*fn()),w.isLineSegments?me.setMode(at.LINES):w.isLineLoop?me.setMode(at.LINE_LOOP):me.setMode(at.LINE_STRIP)}else w.isPoints?me.setMode(at.POINTS):w.isSprite&&me.setMode(at.TRIANGLES);if(w.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))me.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{let Re=w._multiDrawStarts,Nt=w._multiDrawCounts,Oe=w._multiDrawCount,fe=tt?O.get(tt).bytesPerElement:1,nn=$t.get(A).currentProgram.getUniforms();for(let We=0;We<Oe;We++)nn.setValue(at,"_gl_DrawID",We),me.render(Re[We]/fe,Nt[We])}else if(w.isInstancedMesh)me.renderInstances(vt,ce,w.count);else if(S.isInstancedBufferGeometry){let Re=S._maxInstanceCount!==void 0?S._maxInstanceCount:1/0,Nt=Math.min(S.instanceCount,Re);me.renderInstances(vt,ce,Nt)}else me.render(vt,ce)};function Ii(u,x,S,A){J!==null&&u.isNodeMaterial&&J.setObject(A,u),Ne===!0&&xt.setState(u,S,!1),u.transparent===!0&&u.side===xn&&u.forceSinglePass===!1?(u.side=mn,u.needsUpdate=!0,i(u,x,A),u.side=Ri,u.needsUpdate=!0,i(u,x,A),u.side=xn):i(u,x,A)}this.compile=function(u,x,S=null){S===null&&(S=u),J!==null&&J.renderStart(u,x,S),K=mt.get(S),K.init(x),Y.push(K),S.traverseVisible(function(w){w.isLight&&w.layers.test(x.layers)&&(K.pushLight(w),w.castShadow&&K.pushShadow(w))}),u!==S&&u.traverseVisible(function(w){w.isLight&&w.layers.test(x.layers)&&(K.pushLight(w),w.castShadow&&K.pushShadow(w))}),K.setupLights(),J!==null&&J.updateLights(K.state.lightsArray),tn=this.localClippingEnabled,Ne=xt.init(this.clippingPlanes,tn),Ne===!0&&xt.setGlobalState(this.clippingPlanes,x),J!==null&&Lt.render(K.state.shadowsArray,S,x);let A=new Set;return u.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;let V=w.material;if(V)if(Array.isArray(V))for(let W=0;W<V.length;W++){let $=V[W];Ii($,S,x,w),A.add($)}else Ii(V,S,x,w),A.add(V)}),K=Y.pop(),J!==null&&J.renderEnd(),A},this.compileAsync=function(u,x,S=null){let A=this.compile(u,x,S);return new Promise(w=>{function V(){if(A.forEach(function(W){let tt=$t.get(W).currentProgram;(tt===void 0||tt.isReady())&&A.delete(W)}),A.size===0){w(u);return}setTimeout(V,10)}Ee.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Qe=null;function Os(u){Qe&&Qe(u)}function Vn(){Kn.stop()}function Fi(){Kn.start()}let Kn=new Gc;Kn.setAnimationLoop(Os),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(u){Qe=u,Ct.setAnimationLoop(u),u===null?Kn.stop():Kn.start()},Ct.addEventListener("sessionstart",Vn),Ct.addEventListener("sessionend",Fi),this.render=function(u,x){if(x!==void 0&&x.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;J!==null&&J.renderStart(u,x);let S=Ct.enabled===!0&&Ct.isPresenting===!0,A=ht!==null&&(wt===null||S)&&ht.begin(rt,wt);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(ht===null||ht.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(x),x=Ct.getCamera()),u.isScene===!0&&u.onBeforeRender(rt,u,x,wt),K=mt.get(u,Y.length),K.init(x),K.state.textureUnits=ee.getTextureUnits(),Y.push(K),Te.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),x.isArrayCamera?qe.setFromArrayCamera(x):se.setFromProjectionMatrix(Te,Rn,x.reversedDepth),tn=this.localClippingEnabled,Ne=xt.init(this.clippingPlanes,tn),nt=kt.get(u,U.length),nt.init(),U.push(nt),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let W=rt.xr.getDepthSensingMesh();W!==null&&Qi(W,x,-1/0,rt.sortObjects)}Qi(u,x,0,rt.sortObjects),nt.finish(),J!==null&&J.updateLights(K.state.lightsArray),rt.sortObjects===!0&&nt.sort(lt,Vt),en=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,en&&it.addToRenderList(nt,u),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&xt.beginShadows();let w=K.state.shadowsArray;if(Lt.render(w,u,x),Ne===!0&&xt.endShadows(),(A&&ht.hasRenderPass())===!1){let W=nt.opaque,$=nt.transmissive;if(K.setupLights(),x.isArrayCamera){let tt=x.cameras;if($.length>0)for(let st=0,ct=tt.length;st<ct;st++){let pt=tt[st];v(W,$,u,pt)}en&&it.render(u);for(let st=0,ct=tt.length;st<ct;st++){let pt=tt[st];M(nt,u,pt,pt.viewport)}}else $.length>0&&v(W,$,u,x),en&&it.render(u),M(nt,u,x)}wt!==null&&et===0&&(ee.updateMultisampleRenderTarget(wt),ee.updateRenderTargetMipmap(wt)),A&&ht.end(rt),u.isScene===!0&&u.onAfterRender(rt,u,x),It.resetDefaultState(),_t=-1,bt=null,Y.pop(),Y.length>0?(K=Y[Y.length-1],ee.setTextureUnits(K.state.textureUnits),Ne===!0&&xt.setGlobalState(rt.clippingPlanes,K.state.camera)):K=null,U.pop(),U.length>0?nt=U[U.length-1]:nt=null,J!==null&&J.renderEnd()};function Qi(u,x,S,A){if(u.visible===!1)return;if(u.layers.test(x.layers)){if(u.isGroup)S=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(x);else if(u.isLight)K.pushLight(u),u.castShadow&&K.pushShadow(u);else if(u.isSprite){let W=x.isArrayCamera?qe:se;if(!u.frustumCulled||u.intersectsFrustum(W)){A&&De.setFromMatrixPosition(u.matrixWorld).applyMatrix4(Te);let $=Et.update(u),tt=u.material;tt.visible&&nt.push(u,$,tt,S,De.z,null,x)}}else if(u.isMesh||u.isLine||u.isPoints){let W=x.isArrayCamera?qe:se;if(!u.frustumCulled||u.intersectsFrustum(W)){let $=Et.update(u),tt=u.material;if(A&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),De.copy(u.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),De.copy($.boundingSphere.center)),De.applyMatrix4(u.matrixWorld).applyMatrix4(Te)),Array.isArray(tt)){let st=$.groups;for(let ct=0,pt=st.length;ct<pt;ct++){let vt=st[ct],Bt=tt[vt.materialIndex];Bt&&Bt.visible&&nt.push(u,$,Bt,S,De.z,vt,x)}}else tt.visible&&nt.push(u,$,tt,S,De.z,null,x)}}}let V=u.children;for(let W=0,$=V.length;W<$;W++)Qi(V[W],x,S,A)}function M(u,x,S,A){let{opaque:w,transmissive:V,transparent:W}=u;K.setupLightsView(S),Ne===!0&&xt.setGlobalState(rt.clippingPlanes,S),A&&Ut.viewport(At.copy(A)),w.length>0&&a(w,x,S),V.length>0&&a(V,x,S),W.length>0&&a(W,x,S),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function v(u,x,S,A){if((S.isScene===!0?S.overrideMaterial:null)!==null)return;if(K.state.transmissionRenderTarget[A.id]===void 0){let vt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");K.state.transmissionRenderTarget[A.id]=new Fe(1,1,{generateMipmaps:!0,type:vt?Xe:yn,minFilter:fi,samples:Math.max(4,Me.samples),stencilBuffer:m,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let V=K.state.transmissionRenderTarget[A.id],W=A.viewport||At;V.setSize(W.z*rt.transmissionResolutionScale,W.w*rt.transmissionResolutionScale);let $=rt.getRenderTarget(),tt=rt.getActiveCubeFace(),st=rt.getActiveMipmapLevel();rt.setRenderTarget(V),rt.getClearColor(yt),Dt=rt.getClearAlpha(),Dt<1&&rt.setClearColor(16777215,.5),rt.clear(),en&&it.render(S);let ct=rt.toneMapping;rt.toneMapping=Zn;let pt=A.viewport;if(A.viewport!==void 0&&(A.viewport=void 0),K.setupLightsView(A),Ne===!0&&xt.setGlobalState(rt.clippingPlanes,A),a(u,S,A),ee.updateMultisampleRenderTarget(V),ee.updateRenderTargetMipmap(V),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Bt=0,ce=x.length;Bt<ce;Bt++){let he=x[Bt],{object:me,geometry:Re,material:Nt,group:Oe}=he;if(Nt.side===xn&&me.layers.test(A.layers)){let fe=Nt.side;Nt.side=mn,Nt.needsUpdate=!0,_(me,S,A,Re,Nt,Oe),Nt.side=fe,Nt.needsUpdate=!0,vt=!0}}vt===!0&&(ee.updateMultisampleRenderTarget(V),ee.updateRenderTargetMipmap(V))}rt.setRenderTarget($,tt,st),rt.setClearColor(yt,Dt),pt!==void 0&&(A.viewport=pt),rt.toneMapping=ct}function a(u,x,S){let A=x.isScene===!0?x.overrideMaterial:null;for(let w=0,V=u.length;w<V;w++){let W=u[w],{object:$,geometry:tt,group:st}=W,ct=W.material;ct.allowOverride===!0&&A!==null&&(ct=A),$.layers.test(S.layers)&&_($,x,S,tt,ct,st)}}function _(u,x,S,A,w,V){J!==null&&w.isNodeMaterial&&J.setObject(u,w),u.onBeforeRender(rt,x,S,A,w,V),u.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),w.onBeforeRender(rt,x,S,A,u,V),w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,rt.renderBufferDirect(S,x,A,w,u,V),w.side=Ri,w.needsUpdate=!0,rt.renderBufferDirect(S,x,A,w,u,V),w.side=xn):rt.renderBufferDirect(S,x,A,w,u,V),u.onAfterRender(rt,x,S,A,w,V)}function g(u){let x=0;for(let S of u)S.texture!==null&&x++;return x}function i(u,x,S){x.isScene!==!0&&(x=Mn);let A=$t.get(u),w=K.state.lights,V=K.state.shadowsArray,W=w.state.version,$=St.getParameters(u,w.state,V,x,S,K.state.lightProbeGridArray),tt=St.getProgramCacheKey($),st=A.programs;A.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?x.environment:null,A.fog=x.fog;let ct=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;A.envMap=Q.get(u.envMap||A.environment,ct),A.envMapRotation=A.environment!==null&&u.envMap===null?x.environmentRotation:u.envMapRotation,st===void 0&&(u.addEventListener("dispose",_e),st=new Map,A.programs=st,A.programVariants=new Map);let pt=st.get(tt);if(pt!==void 0){if(A.currentProgram===pt&&A.lightsStateVersion===W)return r(u,$),pt}else $.uniforms=St.getUniforms(u),J!==null&&u.isNodeMaterial&&J.build(u,S,$),u.onBeforeCompile($,rt),pt=St.acquireProgram($,tt),st.set(tt,pt),A.uniforms=$.uniforms;let vt=A.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(vt.clippingPlanes=xt.uniform),r(u,$),A.needsLights=d(u),A.lightsStateVersion=W,A.needsLights&&(vt.ambientLightColor.value=w.state.ambient,vt.lightProbe.value=w.state.probe,vt.sunLights.value=w.state.sun,vt.sunLightShadows.value=w.state.sunShadow,vt.directionalLights.value=w.state.directional,vt.directionalLightShadows.value=w.state.directionalShadow,vt.spotLights.value=w.state.spot,vt.spotLightShadows.value=w.state.spotShadow,vt.rectAreaLights.value=w.state.rectArea,vt.ltc_1.value=w.state.rectAreaLTC1,vt.ltc_2.value=w.state.rectAreaLTC2,vt.pointLights.value=w.state.point,vt.pointLightShadows.value=w.state.pointShadow,vt.hemisphereLights.value=w.state.hemi,vt.sunShadowMatrix.value=w.state.sunShadowMatrix,vt.sunShadowCascade.value=w.state.sunShadowCascade,vt.directionalShadowMatrix.value=w.state.directionalShadowMatrix,vt.spotLightMatrix.value=w.state.spotLightMatrix,vt.spotLightMap.value=w.state.spotLightMap,vt.pointShadowMatrix.value=w.state.pointShadowMatrix),A.numLightProbeGrids=g(K.state.lightProbeGridArray),A.currentProgram=pt,A.uniformsList=null,pt}function s(u,x,S,A,w){let V=$t.get(u),W=V.currentProgram.id+","+A+","+w,$=V.programVariants.get(W);return $===void 0?($=i(u,x,S),V.programVariants.set(W,$)):(V.currentProgram=$,V.uniformsList=null,V.outputColorSpace=A,V.toneMapping=w),$}function e(u){if(u.uniformsList===null){let x=u.currentProgram.getUniforms();u.uniformsList=ks.seqWithValue(x.seq,u.uniforms)}return u.uniformsList}function r(u,x){let S=$t.get(u);S.outputColorSpace=x.outputColorSpace,S.batching=x.batching,S.batchingColor=x.batchingColor,S.instancing=x.instancing,S.instancingColor=x.instancingColor,S.instancingMorph=x.instancingMorph,S.skinning=x.skinning,S.morphTargets=x.morphTargets,S.morphNormals=x.morphNormals,S.morphColors=x.morphColors,S.morphTargetsCount=x.morphTargetsCount,S.numClippingPlanes=x.numClippingPlanes,S.numIntersection=x.numClipIntersection,S.vertexAlphas=x.vertexAlphas,S.vertexTangents=x.vertexTangents,S.toneMapping=x.toneMapping}function h(u,x,S,A,w){x.isScene!==!0&&(x=Mn),ee.resetTextureUnits();let V=x.fog,W=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?x.environment:null,$=wt===null?rt.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:le.workingColorSpace,tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,st=Q.get(A.envMap||W,tt),ct=A.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pt=!!S.attributes.tangent&&(!!A.normalMap||A.anisotropy>0),vt=!!S.morphAttributes.position,Bt=!!S.morphAttributes.normal,ce=!!S.morphAttributes.color,he=Zn;A.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(he=rt.toneMapping);let me=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,Re=me!==void 0?me.length:0,Nt=$t.get(A),Oe=K.state.lights;if(Ne===!0&&(tn===!0||u!==bt)){let be=u===bt&&A.id===_t;xt.setState(A,u,be)}let fe=!1,nn=!1;A.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Oe.state.version||w.isBatchedMesh&&Nt.batching===!1||!w.isBatchedMesh&&Nt.batching===!0||w.isBatchedMesh&&Nt.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&Nt.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&Nt.instancing===!1||!w.isInstancedMesh&&Nt.instancing===!0||w.isSkinnedMesh&&Nt.skinning===!1||!w.isSkinnedMesh&&Nt.skinning===!0||w.isInstancedMesh&&Nt.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Nt.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Nt.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Nt.instancingMorph===!1&&w.morphTexture!==null||Nt.envMap!==st||A.fog===!0&&Nt.fog!==V||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==xt.numPlanes||Nt.numIntersection!==xt.numIntersection)||Nt.vertexAlphas!==ct||Nt.vertexTangents!==pt||Nt.morphTargets!==vt||Nt.morphNormals!==Bt||Nt.morphColors!==ce||Nt.morphTargetsCount!==Re||Nt.numLightProbeGrids!==g(K.state.lightProbeGridArray)?fe=!0:(Nt.outputColorSpace!==$||Nt.toneMapping!==he)&&(nn=!0):(fe=!0,Nt.__version=A.version);let We=Nt.currentProgram;(fe===!0||nn===!0)&&(We=nn===!0?s(A,x,w,$,he):i(A,x,w),J&&A.isNodeMaterial&&J.onUpdateProgram(A,We,Nt));let ki=!1,Tn=!1,jn=!1,pe=We.getUniforms(),ze=Nt.uniforms;if(Ut.useProgram(We.program)&&(ki=!0,Tn=!0,jn=!0),A.id!==_t&&(_t=A.id,Tn=!0),ki||bt!==u){Ut.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),pe.setValue(at,"projectionMatrix",u.projectionMatrix),pe.setValue(at,"viewMatrix",u.matrixWorldInverse);let He=pe.map.cameraPosition;He!==void 0&&He.setValue(at,En.setFromMatrixPosition(u.matrixWorld)),Me.logarithmicDepthBuffer&&pe.setValue(at,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&pe.setValue(at,"isOrthographic",u.isOrthographicCamera===!0),bt!==u&&(bt=u,Tn=!0,jn=!0)}if(Nt.needsLights&&(Oe.state.sunShadowMap.length>0&&pe.setValue(at,"sunShadowMap",Oe.state.sunShadowMap,ee),Oe.state.directionalShadowMap.length>0&&pe.setValue(at,"directionalShadowMap",Oe.state.directionalShadowMap,ee),Oe.state.spotShadowMap.length>0&&pe.setValue(at,"spotShadowMap",Oe.state.spotShadowMap,ee),Oe.state.pointShadowMap.length>0&&pe.setValue(at,"pointShadowMap",Oe.state.pointShadowMap,ee)),w.isSkinnedMesh){pe.setOptional(at,w,"bindMatrix"),pe.setOptional(at,w,"bindMatrixInverse");let be=w.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),pe.setValue(at,"boneTexture",be.boneTexture,ee))}w.isBatchedMesh&&(pe.setOptional(at,w,"batchingTexture"),pe.setValue(at,"batchingTexture",w._matricesTexture,ee),pe.setOptional(at,w,"batchingIdTexture"),pe.setValue(at,"batchingIdTexture",w._indirectTexture,ee),pe.setOptional(at,w,"batchingColorTexture"),w._colorsTexture!==null&&pe.setValue(at,"batchingColorTexture",w._colorsTexture,ee));let sn=S.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Mt.update(w,S,We),(Tn||Nt.receiveShadow!==w.receiveShadow)&&(Nt.receiveShadow=w.receiveShadow,pe.setValue(at,"receiveShadow",w.receiveShadow)),(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial)&&A.envMap===null&&x.environment!==null&&(ze.envMapIntensity.value=x.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=z1()),Tn){if(pe.setValue(at,"toneMappingExposure",rt.toneMappingExposure),Nt.needsLights&&l(ze,jn),V&&A.fog===!0&&Tt.refreshFogUniforms(ze,V),Tt.refreshMaterialUniforms(ze,A,zt,Rt,K.state.transmissionRenderTarget[u.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let be=Z,He=0;for(let Fn of K.state.lightProbeGridArray)Fn.texture!==null&&(be.textures[He]=Fn.texture,be.min[He]=Fn.boundingBox.min,be.max[He]=Fn.boundingBox.max,be.resolution[He]=Fn.resolution,He++);for(let Fn in be)be[Fn].length=He;ze.probesSH.value=be.textures,ze.probesMin.value=be.min,ze.probesMax.value=be.max,ze.probesResolution.value=be.resolution}ks.upload(at,e(Nt),ze,ee)}if(A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(ks.upload(at,e(Nt),ze,ee),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&pe.setValue(at,"center",w.center),pe.setValue(at,"modelViewMatrix",w.modelViewMatrix),pe.setValue(at,"normalMatrix",w.normalMatrix),pe.setValue(at,"modelMatrix",w.matrixWorld),A.uniformsGroups!==void 0){let be=A.uniformsGroups;for(let He=0,Fn=be.length;He<Fn;He++){let Ji=be[He];Wt.update(Ji,We),Wt.bind(Ji,We)}}return We}function l(u,x){u.ambientLightColor.needsUpdate=x,u.lightProbe.needsUpdate=x,u.sunLights.needsUpdate=x,u.sunLightShadows.needsUpdate=x,u.directionalLights.needsUpdate=x,u.directionalLightShadows.needsUpdate=x,u.pointLights.needsUpdate=x,u.pointLightShadows.needsUpdate=x,u.spotLights.needsUpdate=x,u.spotLightShadows.needsUpdate=x,u.rectAreaLights.needsUpdate=x,u.hemisphereLights.needsUpdate=x}function d(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return wt},this.setRenderTargetTextures=function(u,x,S){let A=$t.get(u);A.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,A.__autoAllocateDepthBuffer===!1&&(A.__useRenderToTexture=!1),$t.get(u.texture).__webglTexture=x,$t.get(u.depthTexture).__webglTexture=A.__autoAllocateDepthBuffer?void 0:S,A.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,x){let S=$t.get(u);S.__webglFramebuffer=x,S.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(u,x=0,S=0){wt=u,ft=x,et=S;let A=null,w=!1,V=!1;if(u){let $=$t.get(u);if($.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(at.FRAMEBUFFER,$.__webglFramebuffer),At.copy(u.viewport),Xt.copy(u.scissor),te=u.scissorTest,Ut.viewport(At),Ut.scissor(Xt),Ut.setScissorTest(te),_t=-1;return}else if($.__webglFramebuffer===void 0)ee.setupRenderTarget(u);else if($.__hasExternalTextures)ee.rebindTextures(u,$t.get(u.texture).__webglTexture,$t.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){let ct=u.depthTexture;if($.__boundDepthTexture!==ct){if(ct!==null&&$t.has(ct)&&(u.width!==ct.image.width||u.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(u)}}let tt=u.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(V=!0);let st=$t.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(st[x])?A=st[x][S]:A=st[x],w=!0):u.samples>0&&ee.useMultisampledRTT(u)===!1?A=$t.get(u).__webglMultisampledFramebuffer:Array.isArray(st)?A=st[S]:A=st,At.copy(u.viewport),Xt.copy(u.scissor),te=u.scissorTest}else At.copy(qt).multiplyScalar(zt).floor(),Xt.copy(ge).multiplyScalar(zt).floor(),te=ve;if(S!==0&&(A=C),Ut.bindFramebuffer(at.FRAMEBUFFER,A)&&Ut.drawBuffers(u,A),Ut.viewport(At),Ut.scissor(Xt),Ut.setScissorTest(te),w){let $=$t.get(u.texture);at.framebufferTexture2D(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_CUBE_MAP_POSITIVE_X+x,$.__webglTexture,S)}else if(V){let $=x;for(let tt=0;tt<u.textures.length;tt++){let st=$t.get(u.textures[tt]);at.framebufferTextureLayer(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0+tt,st.__webglTexture,S,$)}}else if(u!==null&&S!==0){let $=$t.get(u.texture);at.framebufferTexture2D(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,$.__webglTexture,S)}_t=-1};function p(u){let x=$t.get(u);return(x.__readFormat!==u.format||x.__readType!==u.type)&&(x.__readFormat=u.format,x.__readType=u.type,x.__formatReadable=Me.textureFormatReadable(u.format),x.__typeReadable=Me.textureTypeReadable(u.type)),x}this.readRenderTargetPixels=function(u,x,S,A,w,V,W,$=0){if(!(u&&u.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=$t.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&W!==void 0&&(tt=tt[W],Array.isArray(tt)&&(tt=tt[0])),tt){Ut.bindFramebuffer(at.FRAMEBUFFER,tt);try{let st=u.textures[$],ct=st.format,pt=st.type;u.textures.length>1&&at.readBuffer(at.COLOR_ATTACHMENT0+$);let vt=p(st);if(vt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=u.width-A&&S>=0&&S<=u.height-w&&at.readPixels(x,S,A,w,Pt.convert(ct),Pt.convert(pt),V)}finally{let st=wt!==null?$t.get(wt).__webglFramebuffer:null;Ut.bindFramebuffer(at.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(u,x,S,A,w,V,W,$=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=$t.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&W!==void 0&&(tt=tt[W],Array.isArray(tt)&&(tt=tt[0])),tt)if(x>=0&&x<=u.width-A&&S>=0&&S<=u.height-w){Ut.bindFramebuffer(at.FRAMEBUFFER,tt);let st=u.textures[$],ct=st.format,pt=st.type;u.textures.length>1&&at.readBuffer(at.COLOR_ATTACHMENT0+$);let vt=p(st);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=at.createBuffer();at.bindBuffer(at.PIXEL_PACK_BUFFER,Bt),at.bufferData(at.PIXEL_PACK_BUFFER,V.byteLength,at.STREAM_READ),at.readPixels(x,S,A,w,Pt.convert(ct),Pt.convert(pt),0),at.bindBuffer(at.PIXEL_PACK_BUFFER,null);let ce=wt!==null?$t.get(wt).__webglFramebuffer:null;Ut.bindFramebuffer(at.FRAMEBUFFER,ce);let he=at.fenceSync(at.SYNC_GPU_COMMANDS_COMPLETE,0);return at.flush(),await mc(at,he,4),at.bindBuffer(at.PIXEL_PACK_BUFFER,Bt),at.getBufferSubData(at.PIXEL_PACK_BUFFER,0,V),at.bindBuffer(at.PIXEL_PACK_BUFFER,null),at.deleteBuffer(Bt),at.deleteSync(he),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,x=null,S=0){let A=Math.pow(2,-S),w=Math.floor(u.image.width*A),V=Math.floor(u.image.height*A),W=x!==null?x.x:0,$=x!==null?x.y:0;ee.setTexture2D(u,0),at.copyTexSubImage2D(at.TEXTURE_2D,S,0,0,W,$,w,V),Ut.unbindTexture()},this.copyTextureToTexture=function(u,x,S=null,A=null,w=0,V=0){let W,$,tt,st,ct,pt,vt,Bt,ce,he=u.isCompressedTexture?u.mipmaps[V]:u.image;if(S!==null)W=S.max.x-S.min.x,$=S.max.y-S.min.y,tt=S.isBox3?S.max.z-S.min.z:1,st=S.min.x,ct=S.min.y,pt=S.isBox3?S.min.z:0;else{let pe=Math.pow(2,-w);W=Math.floor(he.width*pe),$=Math.floor(he.height*pe),u.isDataArrayTexture?tt=he.depth:u.isData3DTexture?tt=Math.floor(he.depth*pe):tt=1,st=0,ct=0,pt=0}A!==null?(vt=A.x,Bt=A.y,ce=A.z):(vt=0,Bt=0,ce=0);let me=Pt.convert(x.format),Re=Pt.convert(x.type),Nt;x.isData3DTexture?(ee.setTexture3D(x,0),Nt=at.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(ee.setTexture2DArray(x,0),Nt=at.TEXTURE_2D_ARRAY):(ee.setTexture2D(x,0),Nt=at.TEXTURE_2D),Ut.activeTexture(at.TEXTURE0),Ut.pixelStorei(at.UNPACK_FLIP_Y_WEBGL,x.flipY),Ut.pixelStorei(at.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),Ut.pixelStorei(at.UNPACK_ALIGNMENT,x.unpackAlignment);let Oe=Ut.getParameter(at.UNPACK_ROW_LENGTH),fe=Ut.getParameter(at.UNPACK_IMAGE_HEIGHT),nn=Ut.getParameter(at.UNPACK_SKIP_PIXELS),We=Ut.getParameter(at.UNPACK_SKIP_ROWS),ki=Ut.getParameter(at.UNPACK_SKIP_IMAGES);Ut.pixelStorei(at.UNPACK_ROW_LENGTH,he.width),Ut.pixelStorei(at.UNPACK_IMAGE_HEIGHT,he.height),Ut.pixelStorei(at.UNPACK_SKIP_PIXELS,st),Ut.pixelStorei(at.UNPACK_SKIP_ROWS,ct),Ut.pixelStorei(at.UNPACK_SKIP_IMAGES,pt);let Tn=u.isDataArrayTexture||u.isData3DTexture,jn=x.isDataArrayTexture||x.isData3DTexture;if(u.isDepthTexture){let pe=$t.get(u),ze=$t.get(x),sn=$t.get(pe.__renderTarget),be=$t.get(ze.__renderTarget);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,sn.__webglFramebuffer),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let He=0;He<tt;He++)Tn&&(at.framebufferTextureLayer(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,$t.get(u).__webglTexture,w,pt+He),at.framebufferTextureLayer(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,$t.get(x).__webglTexture,V,ce+He)),at.blitFramebuffer(st,ct,st+W,ct+$,vt,Bt,vt+W,Bt+$,at.DEPTH_BUFFER_BIT,at.NEAREST);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,null)}else if(w!==0||u.isRenderTargetTexture||$t.has(u)){let pe=$t.get(u),ze=$t.get(x);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,j),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,gt);for(let sn=0;sn<tt;sn++)Tn?at.framebufferTextureLayer(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,pe.__webglTexture,w,pt+sn):at.framebufferTexture2D(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,pe.__webglTexture,w),jn?at.framebufferTextureLayer(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,ze.__webglTexture,V,ce+sn):at.framebufferTexture2D(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,ze.__webglTexture,V),w!==0?at.blitFramebuffer(st,ct,st+W,ct+$,vt,Bt,vt+W,Bt+$,at.COLOR_BUFFER_BIT,at.NEAREST):jn?at.copyTexSubImage3D(Nt,V,vt,Bt,ce+sn,st,ct,W,$):at.copyTexSubImage2D(Nt,V,vt,Bt,st,ct,W,$);Ut.bindFramebuffer(at.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(at.DRAW_FRAMEBUFFER,null)}else jn?u.isDataTexture||u.isData3DTexture?at.texSubImage3D(Nt,V,vt,Bt,ce,W,$,tt,me,Re,he.data):x.isCompressedArrayTexture?at.compressedTexSubImage3D(Nt,V,vt,Bt,ce,W,$,tt,me,he.data):at.texSubImage3D(Nt,V,vt,Bt,ce,W,$,tt,me,Re,he):u.isDataTexture?at.texSubImage2D(at.TEXTURE_2D,V,vt,Bt,W,$,me,Re,he.data):u.isCompressedTexture?at.compressedTexSubImage2D(at.TEXTURE_2D,V,vt,Bt,he.width,he.height,me,he.data):at.texSubImage2D(at.TEXTURE_2D,V,vt,Bt,W,$,me,Re,he);Ut.pixelStorei(at.UNPACK_ROW_LENGTH,Oe),Ut.pixelStorei(at.UNPACK_IMAGE_HEIGHT,fe),Ut.pixelStorei(at.UNPACK_SKIP_PIXELS,nn),Ut.pixelStorei(at.UNPACK_SKIP_ROWS,We),Ut.pixelStorei(at.UNPACK_SKIP_IMAGES,ki),V===0&&x.generateMipmaps===!0&&x.mipmapsAutoUpdate===!0&&at.generateMipmap(Nt),Ut.unbindTexture()},this.initRenderTarget=function(u){$t.get(u).__webglFramebuffer===void 0&&ee.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?ee.setTextureCube(u,0):u.isData3DTexture?ee.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?ee.setTexture2DArray(u,0):ee.setTexture2D(u,0),Ut.unbindTexture()},this.resetState=function(){ft=0,et=0,wt=null,Ut.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),n.unpackColorSpace=le._getUnpackColorSpace()}};var Ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V1=new Hi(-1,1,1,-1,0,1),j0=class extends _n{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},G1=new j0,$n=class{constructor(t){this._mesh=new ke(G1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var No=class extends gn{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mi.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $n(this.material)}render(t,n,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kr=class extends gn{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,o){let f=t.getContext(),m=t.state;m.buffers.color.setMask(!1),m.buffers.depth.setMask(!1),m.buffers.color.setLocked(!0),m.buffers.depth.setLocked(!0);let y,b;this.inverse?(y=0,b=1):(y=1,b=0),m.buffers.stencil.setTest(!0),m.buffers.stencil.setOp(f.REPLACE,f.REPLACE,f.REPLACE),m.buffers.stencil.setFunc(f.ALWAYS,y,4294967295),m.buffers.stencil.setClear(b),m.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),m.buffers.color.setLocked(!1),m.buffers.depth.setLocked(!1),m.buffers.color.setMask(!0),m.buffers.depth.setMask(!0),m.buffers.stencil.setLocked(!1),m.buffers.stencil.setFunc(f.EQUAL,1,4294967295),m.buffers.stencil.setOp(f.KEEP,f.KEEP,f.KEEP),m.buffers.stencil.setLocked(!0)}},Do=class extends gn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Uo=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let o=t.getSize(new Jt);this._width=o.width,this._height=o.height,n=new Fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xe}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new No(Ds),this.copyPass.material.blending=ui,this.timer=new pr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let n=this.renderer.getRenderTarget(),o=!1;for(let f=0,m=this.passes.length;f<m;f++){let y=this.passes[f];if(y.enabled!==!1){if(y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(f),y.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),y.needsSwap){if(o){let b=this.renderer.getContext(),T=this.renderer.state.buffers.stencil;T.setFunc(b.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),T.setFunc(b.EQUAL,1,4294967295)}this.swapBuffers()}kr!==void 0&&(y instanceof kr?o=!0:y instanceof Do&&(o=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new Jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let o=this._width*this._pixelRatio,f=this._height*this._pixelRatio;this.renderTarget1.setSize(o,f),this.renderTarget2.setSize(o,f);for(let m=0;m<this.passes.length;m++)this.passes[m].setSize(o,f)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oo=class extends gn{constructor(t,n,o=null,f=null,m=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=o,this.clearColor=f,this.clearAlpha=m,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,n,o){let f=t.autoClear;t.autoClear=!1;let m,y;this.overrideMaterial!==null&&(y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(m=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(m),this.overrideMaterial!==null&&(this.scene.overrideMaterial=y),t.autoClear=f}};var th={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Us=class c extends gn{constructor(t,n=1,o,f){super(),this.strength=n,this.radius=o,this.threshold=f,this.resolution=t!==void 0?new Jt(t.x,t.y):new Jt(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let m=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);this.renderTargetBright=new Fe(m,y,{type:Xe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let P=0;P<this.nMips;P++){let N=new Fe(m,y,{type:Xe,depthBuffer:!1});N.texture.name="UnrealBloomPass.h"+P,N.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(N);let I=new Fe(m,y,{type:Xe,depthBuffer:!1});I.texture.name="UnrealBloomPass.v"+P,I.texture.generateMipmaps=!1,this.renderTargetsVertical.push(I),m=Math.round(m/2),y=Math.round(y/2)}let b=th;this.highPassUniforms=mi.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=f,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];let T=[6,10,14,18,22];m=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);for(let P=0;P<this.nMips;P++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(T[P])),this.separableBlurMaterials[P].uniforms.invSize.value=new Jt(1/m,1/y),m=Math.round(m/2),y=Math.round(y/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let E=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=E,this.bloomTintColors=[new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1),new ot(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mi.clone(Ds.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ds.vertexShader,fragmentShader:Ds.fragmentShader,premultipliedAlpha:!0,blending:Vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new On,this._fsQuad=new $n(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let o=Math.round(t/2),f=Math.round(n/2);this.renderTargetBright.setSize(o,f);for(let m=0;m<this.nMips;m++)this.renderTargetsHorizontal[m].setSize(o,f),this.renderTargetsVertical[m].setSize(o,f),this.separableBlurMaterials[m].uniforms.invSize.value=new Jt(1/o,1/f),o=Math.round(o/2),f=Math.round(f/2)}render(t,n,o,f,m){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let y=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),m&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let b=this.renderTargetBright;for(let T=0;T<this.nMips;T++)this._fsQuad.material=this.separableBlurMaterials[T],this.separableBlurMaterials[T].uniforms.colorTexture.value=b.texture,this.separableBlurMaterials[T].uniforms.direction.value=c.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[T]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[T].uniforms.colorTexture.value=this.renderTargetsHorizontal[T].texture,this.separableBlurMaterials[T].uniforms.direction.value=c.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[T]),t.clear(),this._fsQuad.render(t),b=this.renderTargetsVertical[T];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,m&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=y}_getSeparableBlurMaterial(t){let n=[],o=t/3;for(let y=0;y<t;y++)n.push(.39894*Math.exp(-.5*y*y/(o*o))/o);let f=[],m=[];for(let y=1;y<t;y+=2){let b=n[y],T=y+1<t?n[y+1]:0,E=b+T;f.push((y*b+(y+1)*T)/E),m.push(E)}return new Le({defines:{KERNEL_PAIRS:f.length},uniforms:{colorTexture:{value:null},invSize:{value:new Jt(.5,.5)},direction:{value:new Jt(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:f},gaussianWeights:{value:m}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Us.BlurDirectionX=new Jt(1,0);Us.BlurDirectionY=new Jt(0,1);var Lr=new ot;function In(c,t,n,o,f,m){let y=2*Math.PI*f/4,b=Math.max(m-2*f,0),T=Math.PI/4;Lr.copy(t),Lr[o]=0,Lr.normalize();let E=.5*y/(y+b),P=1-Lr.angleTo(c)/T;return Math.sign(Lr[n])===1?P*E:b/(y+b)+E+E*(1-P)}var Bo=class c extends Yn{constructor(t=1,n=1,o=1,f=2,m=.1){let y=f*2+1;if(m=Math.min(t/2,n/2,o/2,m),super(1,1,1,y,y,y),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:o,segments:f,radius:m},y===1)return;let b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;let T=new ot,E=new ot,P=new ot(t,n,o).divideScalar(2).subScalar(m),N=this.attributes.position.array,I=this.attributes.normal.array,k=this.attributes.uv.array,H=N.length/6,X=new ot,D=.5/y;for(let L=0,z=0;L<N.length;L+=3,z+=2)switch(T.fromArray(N,L),E.copy(T),E.x-=Math.sign(E.x)*D,E.y-=Math.sign(E.y)*D,E.z-=Math.sign(E.z)*D,E.normalize(),N[L+0]=P.x*Math.sign(T.x)+E.x*m,N[L+1]=P.y*Math.sign(T.y)+E.y*m,N[L+2]=P.z*Math.sign(T.z)+E.z*m,I[L+0]=E.x,I[L+1]=E.y,I[L+2]=E.z,Math.floor(L/H)){case 0:X.set(1,0,0),k[z+0]=In(X,E,"z","y",m,o),k[z+1]=1-In(X,E,"y","z",m,n);break;case 1:X.set(-1,0,0),k[z+0]=1-In(X,E,"z","y",m,o),k[z+1]=1-In(X,E,"y","z",m,n);break;case 2:X.set(0,1,0),k[z+0]=1-In(X,E,"x","z",m,t),k[z+1]=In(X,E,"z","x",m,o);break;case 3:X.set(0,-1,0),k[z+0]=1-In(X,E,"x","z",m,t),k[z+1]=1-In(X,E,"z","x",m,o);break;case 4:X.set(0,0,1),k[z+0]=1-In(X,E,"x","y",m,t),k[z+1]=1-In(X,E,"y","x",m,n);break;case 5:X.set(0,0,-1),k[z+0]=In(X,E,"x","y",m,t),k[z+1]=1-In(X,E,"y","x",m,n);break}}static fromJSON(t){return new c(t.width,t.height,t.depth,t.segments,t.radius)}};var Nr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var zo=class extends gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=mi.clone(Nr.uniforms),this.material=new As({name:Nr.name,uniforms:this.uniforms,vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader}),this._fsQuad=new $n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ho=[[34.95,29.35],[34.65,28.1],[35.2,28.05],[35.69,27.35],[36.45,26.23],[37.27,25.02],[38.06,24.09],[38.5,23.6],[39.03,22.8],[39.15,21.5],[39.5,20.6],[40.27,20.15],[41.08,19.13],[41.5,18.3],[42.3,17.4],[42.55,16.89],[42.78,16.4],[43.2,16.7],[43.15,17.3],[43.4,17.55],[44.2,17.4],[45.2,17.43],[46.3,17.25],[47,16.95],[47.45,17.1],[48.2,18.15],[49.1,18.6],[52,19],[52.8,17.35],[53.1,16.65],[54.1,17],[54.7,17],[55.3,17.4],[56.3,17.95],[56.7,18.6],[57.8,19],[57.7,19.65],[57.8,20.2],[58.2,20.6],[58.6,20.5],[59.3,21.4],[59.8,22.5],[59.5,22.6],[58.9,23.25],[58.55,23.62],[57.9,23.75],[56.75,24.35],[56.36,25.1],[56.27,25.6],[56.4,26.35],[56.05,26.05],[55.95,25.8],[55.25,25.25],[54.35,24.45],[52.7,24.15],[51.6,24.2],[51.4,24.6],[51.65,25.2],[51.6,25.8],[51.25,26.15],[50.85,25.6],[50.72,25],[50.65,24.8],[50.35,25.4],[50.15,25.7],[50.2,26.3],[50.1,26.6],[49.65,27.05],[49.2,27.5],[48.8,27.8],[48.5,28.4],[48.2,29],[48.05,29.35],[47.8,29.4],[48.1,29.6],[47.95,30],[47.1,30.05],[46.55,29.1],[44.7,29.2],[42,31.1],[40.4,31.95],[39.2,32.15],[37,31.5],[38,30.5],[37.5,30],[36.07,29.2]],el=.3,q1=el*Math.cos(24.6*Math.PI/180),eh=(c,t)=>[(c-51)*q1,(t-24.6)*el],Pi=[["Manama",50.56,26.15],["Riyadh",46.7,24.7],["Kuwait City",47.95,29.3],["Doha",51.5,25.3],["Dubai",55.3,25.15],["Muscat",58.4,23.5]].map(([c,t,n])=>{let[o,f]=eh(t,n);return{name:c,x:o,y:f}}),W1=[[46.7,24.7,1],[39.3,21.5,.9],[39.8,21.4,.8],[39.6,24.5,.6],[49.9,26.4,.9],[49.6,25.3,.6],[47.9,29.3,.9],[51.5,25.3,.9],[54.5,24.4,.8],[55.3,25.1,1],[58.3,23.5,.8],[56.7,24.3,.4],[54.1,17.1,.5],[42.6,18.2,.5],[44,26.3,.5],[41.7,27.5,.4],[36.6,28.4,.4],[42.6,17,.4]],X1=(c,t)=>{let n=!1;for(let o=0,f=Ho.length-1;o<Ho.length;f=o++){let[m,y]=Ho[o],[b,T]=Ho[f];y>t!=T>t&&c<(b-m)*(t-y)/(T-y)+m&&(n=!n)}return n},Dr=[],tl=.36;for(let c=0,t=16.4;t<32.3;t+=tl,c++)for(let n=34.4+c%2*.2;n<60;n+=tl*1.1){if(!X1(n,t))continue;let[o,f]=eh(n,t),m=Math.abs(Math.sin(n*91.7+t*47.3)*43758.5453)%1,y=Math.max(...W1.map(([b,T,E])=>E*Math.exp(-((b-n)**2+(T-t)**2)/.55)));Dr.push({x:o,y:f,luck:m,far:Math.hypot(o-Pi[0].x,f-Pi[0].y),light:y>.12+m*.5?Math.min(1,y+.35):m>.985?.5:0})}var nl=tl*el;var Zi=matchMedia("(prefers-reduced-motion: reduce)").matches,il=document.getElementById("stage"),F=(c,t=0,n=1)=>Math.min(n,Math.max(t,c)),G=c=>c*c*(3-2*c),Ie=O0.lerp;function Y1(){let c=new Fo({canvas:il,antialias:!1,powerPreference:"high-performance"});c.toneMapping=qi,c.toneMappingExposure=1.15;let t=new vs,n=new Gt("#06122b");t.background=n,t.fog=new er(n,11,30);let o=new dn(32,1,.1,80),f=new vs;f.background=new Gt("#081228");let m=(M,v,a,_,g,i,s)=>{let e=new On({color:new Gt(M).multiplyScalar(v),side:xn}),r=new ke(new Cn(a,_),e);r.position.set(g,i,s),r.lookAt(0,0,0),f.add(r)};m("#ffffff",9,10,2.2,0,8,3);let y=document.createElement("canvas");y.width=y.height=512;let b=y.getContext("2d"),T=b.createLinearGradient(0,0,512,420);for(let[M,v]of[[0,"#1a1a1e"],[.2,"#4a4238"],[.32,"#fff6e6"],[.4,"#8d8172"],[.52,"#2a2a30"],[.62,"#c9bda8"],[.7,"#fffaf0"],[.8,"#55504a"],[1,"#16181f"]])T.addColorStop(M,v);b.fillStyle=T,b.fillRect(0,0,512,512);let E=new bs(y);E.colorSpace=rn;let P=new ke(new Cn(13,13),new On({map:E,color:new Gt(2.3,2.3,2.3),side:xn}));P.position.set(-6.5,.5,6),P.lookAt(0,0,0),f.add(P);let N=document.createElement("canvas");N.width=N.height=256;let I=N.getContext("2d"),k=I.createLinearGradient(0,0,256,256);for(let[M,v]of[[0,"#0d1526"],[.3,"#33415e"],[.46,"#dfe7f8"],[.56,"#73829f"],[.75,"#1b2740"],[1,"#4a5b7d"]])k.addColorStop(M,v);I.fillStyle=k,I.fillRect(0,0,256,256);let H=new bs(N);H.colorSpace=rn;let X=new ke(new Cn(18,12),new On({map:H,color:new Gt(1.5,1.5,1.5),side:xn}));X.position.set(3,2,11),X.lookAt(0,0,0),f.add(X),m("#b4c4e8",.4,16,3,0,-8,6),m("#b4c4e8",.8,9,4,2,9,-6),m("#ffffff",5,.8,9,-9,1,1),m("#ffe2ad",6,2.4,7,8,2,2),m("#5f93ff",5,7,5,3,-3,-9),m("#2c62d8",3,12,2,0,-7,3),m("#ffffff",5,5,.6,2,2,9),t.environment=new Ls(c).fromScene(f,.008,.1,100,{size:512}).texture;let D=new Ts("#fff1d6",1.5);D.position.set(4,6,6);let L=new Ts("#4d86ff",1.6);L.position.set(-6,2,-6),t.add(D,L);let z=240,q=Math.PI*2,Z=new Bo(1,.3,.16,3,.035),nt=new zi({color:"#ffffff",metalness:1,roughness:.17}),K=new Bi(Z,nt,z);K.frustumCulled=!1;let U=new ri;U.add(K);let Y=new ke(new hr(.85,4),new zi({color:"#d29a3c",metalness:1,roughness:.2,emissive:"#ffb545",emissiveIntensity:.9}));U.add(Y),t.add(U),U.position.y=-.14;let ht=new Gt("#d69d3d"),rt=new Gt("#2557a8"),B=new ot,J=new ot,C=new ot,j=new ot,gt=new Se,ft=(M,v,a,_)=>M.setFromRotationMatrix(gt.makeBasis(v,a,_)),et=Array.from({length:z},(M,v)=>Math.abs(Math.sin(v*127.1)*43758.5453)%1),wt=[6,9,9,6,9,21,21,9,9,21,21,9,6,9,9,6],_t=[2,3,3,2,3,7,7,3,3,7,7,3,2,3,3,2],bt=[[0,7,0,8],[7,12,0,4],[7,12,4,8],[0,4,8,20],[4,12,8,14],[4,12,14,20]],At=[];[[0,0,26],[1,0,19],[0,1,17],[-1,0,22],[0,-1,20],[1,1,12],[-1,1,14],[-1,-1,15],[1,-1,16],[2,0,9],[-2,0,11],[0,2,8],[0,-2,10],[2,1,6],[-2,-1,7],[-2,1,5],[2,-1,7],[1,2,5],[-1,2,5],[1,-2,3],[-1,-2,3]].forEach(([M,v,a])=>{for(let _=0;_<a;_++)At.push([M,v,_,a])});let Xt=[(()=>{let v=[];for(let i=0;i<7;i++){let s=1-(i+.5)/7,e=Math.sqrt(1-s*s),r=i*2.39996;v.push([Math.cos(r)*e,s,Math.sin(r)*e])}let a=new ot,_=new ot,g=new ot;return(i,s,e)=>{let r=s/11%1;if(i<30){let w=1-(i+.5)/30*2,V=Math.sqrt(1-w*w),W=i*2.39996;C.set(Math.cos(W)*V,w,Math.sin(W)*V),e.p.copy(C).multiplyScalar(.52+Math.sin(s*1.6)*.02),B.set(-C.z,0,C.x),B.lengthSq()<1e-6&&B.set(1,0,0),B.normalize(),J.crossVectors(C,B),ft(e.q,B,J,C),e.k=.36,e.h=1.2,e.d=1.2,e.g=.75+.25*Math.sin(s*1.6);return}let h=i-30,l=h%7,d=Math.floor(h/7);a.set(...v[l]),_.set(0,1,0).cross(a),_.lengthSq()<1e-4&&_.set(1,0,0),_.normalize(),g.crossVectors(a,_);let p=1.35+l*.17,u=d/30*q+s*(.12+l*.025)*(l%2?-1:1);e.p.copy(_).multiplyScalar(Math.cos(u)*p).addScaledVector(g,Math.sin(u)*p),B.copy(_).multiplyScalar(-Math.sin(u)).addScaledVector(g,Math.cos(u)),ft(e.q,B,a,C.crossVectors(B,a)),e.k=q*p/30*.82,e.h=.07/.3/e.k,e.d=.14/.16/e.k;let x=G(F((r-.04-l*.075)/.06)),S=G(F((r-.86)/.1)),A=r>.6&&r<.86?.15*Math.sin((r-.6)/.26*Math.PI):0;e.g=Math.min(1,x*(1-S)*.85+A)}})(),(M,v,a,_)=>{let[g,i,s,e]=At[M],r=F(_*2.1+.45-s/26*.95-et[M]*.1);a.p.set(g*.74,-2.45+s*.19+(1-G(F(r*4)))*(2.4+et[M]*2),i*.74),a.q.identity(),a.k=.62,a.d=6,a.g=s===e-1||g===0&&i===0?1:0},(M,v,a,_)=>{let g=Math.floor(M/20),i=M%20,s=i%2,e=Math.floor(i/2),r=.35+.65*G(F(_*1.8+.1)),h=(g/11-.5)*2.75*r+Math.sin(v*.5+g*.4)*.025;B.set(Math.sin(h),0,Math.cos(h)),a.p.copy(B).multiplyScalar(.62+s*1.06).setY((e-4.5)*.335),a.p.z-=1,J.set(0,1,0),C.crossVectors(B,J),ft(a.q,B,J,C),a.k=1.04,a.d=.3,a.g=g===0||g===11||g%3===1&&e===8?1:0},(M,v,a,_)=>{let g=G(F(_*2));if(M<120){let i=M%60/60*q+v*.05;B.set(Math.cos(i),Math.sin(i),0),a.p.copy(B).multiplyScalar(1.72).setZ(M<60?.13:-.13),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=.46,a.h=1.2,a.d=2.6}else if(M<160){let i=M-120,s=Math.floor(i/4),e=i%4*(Math.PI/2);B.set(Math.SQRT1_2,-Math.SQRT1_2,0),J.set(Math.SQRT1_2,Math.SQRT1_2,0),a.p.copy(B).multiplyScalar(2.2+s*.2).addScaledVector(J,Math.cos(e)*.15).setZ(Math.sin(e)*.15),ft(a.q,J,B.negate(),C.set(0,0,1)),a.k=.36,a.h=1.6,a.d=3,a.g=s<2?1:0}else{let i=M-160,s=Math.sqrt((i+.5)/80),e=i*2.39996,r=G(F(g*1.6-s*1.5));a.p.set(Math.cos(e)*s*1.3,Math.sin(e)*s*1.3,r*.45+Math.sin(v*1.2-s*5)*.06),a.q.identity(),a.k=.21+r*.03,a.h=2.4,a.g=r}},(()=>{let M=[[-2.75,1.95,.6],[2.7,.5,.6],[-2.6,-1.75,.6]];return(v,a,_)=>{if(v<180){let p=Math.floor(v/20),u=v%20/20*q+(p%2?.16:0)+a*.06*(p%3===1?-1:1),x=p%3===1?1.5:1.72;B.set(Math.cos(u),0,Math.sin(u)),_.p.copy(B).multiplyScalar(x).setY((p-4)*.42),C.set(-B.z,0,B.x),ft(_.q,B,J.set(0,1,0),C.negate()),_.k=.9,_.h=1.15,_.g=p%3===1?.85+.15*Math.sin(a*1.4+p):0;return}let g=v-180,i=Math.floor(g/20),s=g%20,[e,r,h]=M[i],l=(p,u,x)=>{_.k=p,_.h=u/.3/p,_.d=x/.16/p};if(_.q.identity(),_.g=0,s<14){let p=(a*.32+s/14+i*.21)%1;B.set(e,r,h),J.set(e,r,h).setLength(1.75).setZ(.35).setY(r*.55),_.p.copy(B).lerp(J,p),l(.11,.11,.11),_.g=.9,_.k*=Math.sin(p*Math.PI)*.9+.1;return}let d=s-14;if(_.p.set(e,r,h),i===0)d===0?l(1,.68,.06):d===1?(l(1,.11,.08),_.p.y+=.29,_.p.z+=.04,_.g=.9):d===2?(l(.42,.34,.06),_.p.x-=.22,_.p.y-=.04,_.p.z+=.05,_.g=.3):d===3?(l(.36,.06,.06),_.p.x+=.24,_.p.y+=.04,_.p.z+=.05,_.g=.15):d===4?(l(.3,.06,.06),_.p.x+=.21,_.p.y-=.1,_.p.z+=.05,_.g=.15):_.k=.001;else if(i===1)if(d===0)l(.9,.58,.06);else if(d===1||d===2){let p=d===1?-1:1;_.q.setFromAxisAngle(C.set(0,0,1),p*.56),l(.53,.07,.06),_.p.x+=p*.22,_.p.y+=.12,_.p.z+=.05,_.g=.9}else _.k=.001;else d===0?l(.58,.95,.06):d<4?(l(.4,.18,.06),_.p.y+=.28-(d-1)*.27,_.p.z+=.05,_.g=d===1?.85:.2):_.k=.001;_.p.y+=Math.sin(a*.8+i*2)*.05}})(),(M,v,a,_)=>{let g=1-(M+.5)/z*2,i=M*2.39996,s=Math.sqrt(1-g*g);C.set(Math.cos(i)*s,g,Math.sin(i)*s);let e=1-G(F(_*1.5-et[M]*.35));a.p.copy(C).multiplyScalar(2.02+e*(.35+et[M]*1.1)),B.set(-C.z,0,C.x).normalize(),J.crossVectors(C,B),ft(a.q,B,J,C),a.q.multiply(R.setFromAxisAngle(B.set(1,0,0),e*1.1)),a.k=.66,a.h=2.1,a.g=M%8===0?1:0},(M,v,a)=>{let _=M%4,g=Math.floor(M/4)/60*q+v*.16,i=(e,r)=>{let h=Math.sin(e),l=Math.cos(e),d=1+h*h*.55;return r.set(l*2.75/d,h*l*3.1/d,h*.85)};i(g,a.p),i(g+.02,B).sub(a.p).normalize(),C.set(0,0,1),J.crossVectors(C,B).normalize(),C.crossVectors(B,J);let s=g*1.5+_*Math.PI/2;a.p.addScaledVector(J,Math.cos(s)*.34).addScaledVector(C,Math.sin(s)*.34),ft(a.q,B,J,C),a.q.multiply(R.setFromAxisAngle(B.set(1,0,0),s)),a.k=.52,a.g=_===0?1:0},(M,v,a,_)=>{let g=Math.floor(M/8),i=M%8,s=g/30*q*1.15+.4,e=.75+i*.235;B.set(Math.cos(s),0,Math.sin(s)),a.p.copy(B).multiplyScalar(e).setY(-2.35+g*.163),C.set(-B.z,0,B.x),ft(a.q,C.clone(),J.set(0,1,0),B.clone().negate()),a.k=.36+i*.085,a.d=1.5,a.g=G(F(_*16-g))*(g<13?1:0)},(M,v,a,_)=>{let g=Math.floor(M/80),i=M%80/80*q+v*.1*(g===1?-1:1),s=Math.cos(i),e=Math.sin(i);g===1?(B.set(0,e,s),J.set(1,0,0)):(B.set(s,e,0),J.set(0,0,1)),C.crossVectors(B,J),a.p.copy(B).multiplyScalar(1.2),a.p.y+=(1-g)*1.62,ft(a.q,B,J,C),a.k=.5,a.h=1.5,a.g=G(F(_*6-g*1.9+.4))},(M,v,a)=>{let _=M%24,g=Math.floor(M/24),i=(_-11.5)*.86,s=3.2-g*1.05,e=Math.sin(i*.55+v*.5)*.28+Math.sin(s*.8-v*.4+i*.2)*.24;a.p.set(i+g%2*.43,-2.75+e,s),a.q.setFromEuler(lt.set(-.5+Math.cos(s*.8-v*.4)*.2,0,Math.cos(i*.55+v*.5)*.18)),a.k=.8,a.g=(_+g*5)%9===0?1:0},(()=>{let _=new Pe,g=new ot;return(i,s,e)=>{R.setFromEuler(lt.set(.1,.35+Math.sin(s*.25)*.15,0)),e.q.copy(R),e.g=0;let r=Math.floor(s/3.2),h=s/3.2%1,l=r%12,d=h>=.4+.02;if(i<66){let p=i%6,u=Math.floor(i/6),x=(p-2.5)*.18,S=(5-u)*.18,A=u>=1&&u<=4&&p>=1&&p<=4,w=u===6&&p<=4||u===7&&p<=2,V=u===9,W=(h-.4)*3.2,$=Math.hypot(x-.1,S+.35),tt=W>0&&W<1.3?Math.exp(-(($-W*1.5)**2)/.015)*(1-W/1.3):0;e.k=.165,e.h=.165/.3/.165,e.d=.04/.16/.165,e.p.set(-.2+x,S,.04+(A?.03:0)+tt*.12),e.g=Math.min(1,(V?.75:A?.22:w?.08:0)+tt)}else if(i===66)e.k=1.24,e.h=2.24/.3/1.24,e.d=.08/.16/1.24,e.p.set(-.2,-.09,-.03);else if(i<74){let p=G(F((h-.2)/.2))-G(F((h-.48)/.27));_.setFromEuler(lt.set(0,-.65+p*.55,.28-p*.22)),g.set(1.3+(-.2+.15-1.3)*p,.35-.7*p,.85-.6*p);let u=i-67;u===0?(e.k=1.6,e.h=1/.3/1.6,e.d=.05/.16/1.6,e.p.set(0,0,0),e.g=.18):u===1?(e.k=.26,e.h=.2/.3/.26,e.d=.03/.16/.26,e.p.set(-.5,.12,.035),e.g=1):u<6?(e.k=.27,e.h=.06/.3/.27,e.d=.03/.16/.27,e.p.set(-.54+(u-2)*.36,-.22,.035),e.g=.55):(e.k=.6,e.h=.05/.3/.6,e.d=.03/.16/.6,e.p.set(-.42,-.38,.035),e.g=.3),e.p.applyQuaternion(_).add(g),e.q.copy(R).multiply(_)}else if(i<90){let p=i-74,u=3+l,x=p<u||p===u&&d,S=l===0&&p>=3&&h<.25;if(!x&&!S){e.k=.001;return}let A=S?1-G(h/.25):1,w=p===u?(1-G(F((h-.4)/.18)))*.7:0;e.k=.62*A+.001,e.h=.1/.3/.62,e.d=.32/.16/.62,e.p.set(-1.45,-1.05+p*.13+w,0),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R)}})(),(()=>{let s={A:[[0,0,0,1],[0,1,1,1],[1,1,1,0],[0,.5,1,.5]],B:[[0,0,0,1],[0,1,.7,1],[.7,1,.7,.52],[0,.52,1,.52],[1,.52,1,0],[0,0,1,0]],C:[[0,0,0,1],[0,1,1,1],[0,0,1,0]],E:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[0,.5,.75,.5]],G:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[1,0,1,.45],[.5,.45,1,.45]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],I:[[.5,0,.5,1],[.15,1,.85,1],[.15,0,.85,0]],L:[[0,0,0,1],[0,0,1,0]],M:[[0,0,0,1],[1,0,1,1],[0,1,.5,.45],[.5,.45,1,1]],N:[[0,0,0,1],[1,0,1,1],[0,1,1,0]],O:[[0,0,0,1],[1,0,1,1],[0,1,1,1],[0,0,1,0]],P:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5]],R:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.4,.5,1,0]],S:[[0,1,1,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]],T:[[0,1,1,1],[.5,0,.5,1]],Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},e=["CONTRACTING COMPANY IN BAHRAIN","BEST CLINIC NEAR ME","CAR RENTAL MANAMA"].map(l=>{let d=[];return[...l].forEach((p,u)=>(s[p]||[]).forEach(([x,S,A,w])=>{let V=-2+u*.135;d.push([u,V+x*.088,-.2/2+S*.2,V+A*.088,-.2/2+w*.2])})),{len:l.length,strokes:d}}),r=(l,d,p,u)=>{l.k=d,l.h=p/.3/d,l.d=u/.16/d},h=(l,d,p,u,x,S,A)=>{let w=u-d,V=x-p;l.p.set((d+u)/2,(p+x)/2,A),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(V,w)),r(l,Math.hypot(w,V)+S,S,S)};return(l,d,p,u)=>{let x=Math.floor(d/9.5),S=d/9.5%1,A=e[x%3],w=Math.max(0,Math.min(A.len,Math.floor((S-.04)/(.34/A.len))+1)),V=S>.42&&S<.47?Math.sin((S-.42)/.05*Math.PI):0,W=S>=.55&&S<.97;if(R.setFromEuler(lt.set(.12,Math.sin(d*.2)*.12,0)),p.q.identity(),p.g=0,l<5){if(l===0)p.p.set(0,0,0),r(p,4.9,.62,.08);else{let $=l<3?-1:1,tt=(l-1)%2;p.p.set($*(2.5+tt*.08),0,0),r(p,.1,tt?.32:.5,.08)}p.g=.05+V*.5}else if(l<14){let $=l-5;if($<8){let tt=$/8*q,st=($+1)/8*q,ct=.085;h(p,-2.27+Math.cos(tt)*ct,.03+Math.sin(tt)*ct,-2.27+Math.cos(st)*ct,.03+Math.sin(st)*ct,.026,.06)}else h(p,-2.21,-.03,-2.14,-.11,.03,.06);p.g=.6}else if(l<19){let $=l-14,tt=2.27;$===0?(p.p.set(tt,.05,.06),r(p,.07,.15,.05)):$===1?h(p,tt-.07,.04,tt-.07,-.04,.02,.06):$===2?h(p,tt+.07,.04,tt+.07,-.04,.02,.06):$===3?h(p,tt-.07,-.05,tt+.07,-.05,.02,.06):h(p,tt,-.05,tt,-.12,.02,.06),p.g=.6}else if(l===19){if(S>=.45||Math.sin(d*9)<0){p.k=.001;return}p.p.set(-2+w*.135-.03,0,.07),r(p,.018,.25,.03),p.g=1}else if(l<28){let $=l-20,tt=$>>1,st=$&1;if(S<.46+tt*.025||S>=.97){p.k=.001;return}let ct=st?2.4-tt*.2:1.6-tt%2*.3;p.p.set(-2+ct/2,-.62-tt*.38-st*.13,.02+(tt===0&&W?.08:0)),r(p,ct,st?.05:.09,.04),p.g=tt===0&&W?1:st?.06:.16}else if(l<100){let $=l-28,tt=$%12,st=Math.floor($/12);if(st>=4&&tt%4===3){p.k=.001;return}let ct=S<.6?0:S<.93?G(F((S-.6)/.16-et[l]*.25)):1-G((S-.93)/.04);if(ct<.01){p.k=.001;return}let pt=1+G(F(u*1.6))*.08,vt=.15+(tt-5.5)*.3*pt,Bt=-1.2+(2.5-st)*.3*pt,ce=st>=1&&st<=3&&tt<=6,he=st>=1&&st<=3&&tt>=8&&st%2===1;p.p.set(-1.2+(vt+1.2)*ct,-.62+(Bt+.62)*ct,.08+(.45+(ce?.05:0))*ct),r(p,.27*pt*ct+.001,.27*pt*ct+.001,.05),p.g=st===0?tt===0?1:.05:ce?.3+.25*Math.sin(tt*.6+st*.5-d*1.2):he?.2:st>=4?.12:0}else{let $=A.strokes[l-100];if(!$||$[0]>=w||S>=.97){p.k=.001;return}h(p,$[1],$[2],$[3],$[4],.03,.06),p.g=.9}p.p.y+=.55,p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(()=>{let v=[-1.2,.5],a=2.7,_=1.7,g=[1.6,.05],i=.86,s=1.72,e=(d,p,u,x)=>{d.k=p,d.h=u/.3/p,d.d=x/.16/p},r=(d,p,u,x,S,A,w)=>{d.p.set((p+x)/2,(u+S)/2,w),d.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(S-u,x-p)),e(d,Math.hypot(x-p,S-u)+A,A,A)},h=[[[0,0,1,.1],[0,0,1,.07],.05],[[.03,.025,.08,.05],[.05,.017,.14,.036],1],[[.6,.04,.08,.025],[.8,.014,.13,.009],.3],[[.72,.04,.08,.025],[.8,.031,.13,.009],.3],[[.84,.04,.08,.025],[.8,.048,.13,.009],.3],[[.05,.15,.55,.4],[.05,.1,.9,.24],.35],[[.65,.2,.3,.05],[.05,.37,.8,.03],.2],[[.65,.28,.24,.05],[.05,.42,.6,.03],.2],[[.65,.38,.16,.07],[.05,.48,.5,.05],1],[[.05,.62,.28,.3],[.05,.57,.9,.12],.12],[[.36,.62,.28,.3],[.05,.71,.9,.12],.12],[[.67,.62,.28,.3],[.05,.85,.9,.12],.12]],l=(d,p,u,x,S)=>S.set(p[0]-u/2+(d[0]+d[2]/2)*u,p[1]+x/2-(d[1]+d[3]/2)*x,.06);return(d,p,u)=>{let x=p/10%1;if(R.setFromEuler(lt.set(.08,Math.sin(p*.2)*.1,0)),u.q.identity(),u.g=0,d<h.length){let[S,A,w]=h[d],V=G(F((x-.12-d*.012)/.2))*(1-G(F((x-.9)/.08))),W=x>.53&&x<.6?0:x>=.6&&x<.7?G(F((x-.6-d*.004)/.04)):1;l(S,v,a,_,B),l(A,g,i,s,J),u.p.copy(B).lerp(J,V),u.p.z+=Math.sin(V*Math.PI)*.6;let $=S[2]*a*(1-V)+A[2]*i*V,tt=S[3]*_*(1-V)+A[3]*s*V,st=V>.99?W:1;e(u,$*st+.001,tt*st+.001,.04),u.g=w}else if(d===12)u.p.set(v[0],v[1],-.02),e(u,a+.14,_+.14,.06);else if(d===13)u.p.set(v[0],v[1]-_/2-.16,.35),u.q.setFromAxisAngle(B.set(1,0,0),-1.25),e(u,a+.45,.9,.06);else if(d===14)u.p.set(g[0],g[1]-.02,-.02),e(u,i+.12,s+.3,.07);else if(d<19){let S=d-15,A=.035+S*.022,w=x>.45&&x<.9&&S>0;u.p.set(g[0]+.22+S*.05,g[1]+s/2+.07+A/2-.035,.05),e(u,.03,A,.03),u.g=w?0:.9}else if(d===19){let S=F((x-.53)/.07);if(x<.53||x>.66){u.k=.001;return}u.p.set(g[0]-i/2+i*S/2,g[1]+s/2-.01,.08),e(u,i*S+.001,.02,.02),u.g=1}else{u.k=.001;return}u.p.applyQuaternion(R),u.q.premultiply(R)}})(),(M,v,a,_)=>{let g;if(M<96){let i=M%48/48*q;B.set(Math.cos(i),Math.sin(i),0),a.p.copy(B).multiplyScalar(.98).setZ(M<48?.12:-.12),g=a.p.x+1,a.p.x-=1.75,ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=.42,a.h=1.05,a.d=2.8}else if(M<192){let i=M-96,s=Math.floor(i/4),e=i%4;a.p.set(-.62+s*.135,(e<2?1:-1)*.105,(e%2?1:-1)*.105),g=a.p.x+2.75,a.q.identity(),a.k=.13,a.h=5.1,a.d=9.5}else{let i=M-192,s=Math.floor(i/16),e=i%16,r=Math.floor(e/4);a.p.set([1.35,1.95,2.42][s]+(e%2?.1:-.1),-.3-r*.17*[1,.72,1.12][s],(e%4<2?1:-1)*.1),g=a.p.x+2.75,a.q.identity(),a.k=.19,a.h=3.1,a.d=6.2}a.g=G(F(_*8-g*.9))},(M,v,a,_)=>{let g=M%80,i=Math.floor(g/2)/39,s=g%2?.62:-.62,e=(i-.5)*6;a.g=0;let r=h=>1.95*Math.sqrt(Math.max(0,1-(h/3.02)**2))-.75;if(a.q.identity(),M<80)a.p.set(e,-.8+Math.cos(e*.5)*.16,s*.52),a.k=.145,a.h=3.4,a.d=27;else if(M<160){let h=Math.PI*(1-i);a.p.set(Math.cos(h)*3.02,Math.sin(h)*1.95-.75,s),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(1.95*Math.cos(h),-3.02*Math.sin(h))+Math.PI),a.k=.3,a.h=1.9,a.d=4,a.g=G(F(_*9-i*5.5))}else{let h=(Math.floor(g/4)/19-.5)*5.5,l=Math.floor(g/2)%2,d=r(h),p=-.7+Math.cos(h*.5)*.16,u=Math.max(.05,d-p);a.p.set(h,p+u*(l?.75:.25),s),a.k=.06,a.h=u*.5/(.3*.06),a.d=5}},(M,v,a)=>{if(a.q.identity(),a.k=.235,a.h=3.5,a.d=2.4,M<220){let _=M%20,g=Math.floor(M/20),i=(_-9.5)*.25,s=(5-g)*.262+.25,e=Math.max(0,Math.abs(_-9.5)-7.5)+Math.max(0,Math.abs(g-5)-3),r=0;for(let h=0;h<3;h++)Math.hypot(i-(h-1)*1.25,s-.25)<.42&&(r=.55+.45*Math.sin(v*2.2-h*.9));a.p.set(i,s,r*.28),e>3&&(a.k=.001),a.g=r?1:0}else{let _=M-220,g=_<8?0:_<14?1:_<18?2:3,i=_-[0,8,14,18][g];a.p.set(-1.65+i*.25,-1.32-g*.262,0)}},(M,v,a)=>{let _=M%16,g=Math.floor(M/16),i=et[M],s=et[(M*7+3)%z],e=et[(M*13+5)%z],r=F((_-6+i*3)/10)**1.5*(1+Math.sin(v*.5+s*q)*.12);a.p.set((_-7.5)*.29+r*s*.7,(7-g)*.225+r*(i-.5)*2.1,r*(e-.35)*2.4),a.q.setFromEuler(lt.set(r*(i-.5)*3,r*(s-.5)*3,r*(e-.5)*2)),a.k=.272,a.h=2.5,a.d=1.5,a.g=g===0||_===0||e>.93?1:0},(M,v,a,_)=>{let g=M<108?0:M<184?1:2,i=M-[0,108,184][g],s=.35+_*.9,e=i/100;a.p.set([-.1,1.45,-1.5][g]+Math.sin(e*3+g*2)*.3*s*e*2+(et[M]-.5)*.12,-2.05+i*.0385,[-.35,.35,.5][g]+(et[M*5%z]-.5)*.12),a.q.setFromEuler(lt.set(0,(et[M*3%z]-.5)*.5*s+g*.2,0)),a.k=1.12,a.h=.085,a.d=8,a.g=(i+g*5)%17<2?1:0},(M,v,a,_)=>{let g=M%6,i=Math.floor(M/6)%8,s=Math.floor(M/48),r=1.03+(1-G(F(_*1.7)))*(.42+et[M]*.25);a.p.set((g-2.5)*.52*r,(i-3.5)*.39*r,(s-2)*.52*r),a.q.identity(),a.k=.5,a.h=2.5,a.d=6.2,a.g=(g+i+s)%5===0?1:0},(M,v,a,_)=>{let g=(s,e)=>e.set((s-.5)*5.4,Math.sin(s*Math.PI*2.5)*1.15,Math.cos(s*Math.PI*2.5)*.5),i;if(M<120){let s=Math.floor(M/24),e=M%24,r=e%12/12*q+v*.35*(s%2?-1:1);i=s/4,g(i,a.p),B.set(Math.cos(r),Math.sin(r),0),a.p.addScaledVector(B,.36).z+=e<12?.1:-.1,ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=.36,a.h=1.35,a.d=3.2}else{let s=M-120;i=(Math.floor(s/2)+.5)/60,g(i,a.p),g(i+.01,B).sub(a.p).normalize(),C.set(0,0,1),J.crossVectors(C,B).normalize(),C.crossVectors(B,J),a.p.addScaledVector(C,s%2?.07:-.07),ft(a.q,B,J,C),a.k=.12,a.h=2.6,a.d=6}a.g=G(F(_*9-i*6))},(M,v,a,_)=>{let g=G(F(_*2.4));if(a.q.identity(),M<144){let i=M%8,s=Math.floor(M/8)%9,e=M>=72;a.p.set((i-3.5)*.37,(4-s)*.265-.85,e?-.24:.24),a.k=(i===0||i===7)&&(s===0||s===8)?.3:.355,a.h=2.4,a.d=8,a.g=0}else if(M<216){let i=M-144,s=(Math.floor(i/2)+.5)/36,e=s*4.9,r=.95,h=Math.PI*.95;if(e<r)a.p.set(-.95,e,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2);else if(e<r+h){let l=Math.PI-(e-r)/.95;a.p.set(Math.cos(l)*.95,r+Math.sin(l)*.95,0),a.q.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)}else a.p.set(.95,r-(e-r-h),0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2);a.p.y+=.2+(1-g)*.75,a.p.z=i%2?.1:-.1,a.k=.16,a.h=5.4,a.d=7.6,a.g=1}else{let i=M-216,s=i/12*q;i<12?(a.p.set(Math.cos(s)*.15,-.68+Math.sin(s)*.15,.5),a.q.setFromAxisAngle(C.set(0,0,1),s),a.k=.24,a.h=1.3):(a.p.set(0,-.86-(i-12)*.045,.5),a.k=.17,a.h=1.1),a.d=2.4,a.g=g}},(M,v,a,_)=>{let g=Pi[0];if(M<180){let i=M%5,s=(Math.floor(M/5)+.5)/36,e=Pi[i+1],r=e.x-g.x,h=e.y-g.y,l=Math.hypot(r,h),d=G(F(_*5-i*.22)),p=(.16+l*.3)*d;a.p.set(g.x+r*s,g.y+h*s,.07+Math.sin(s*Math.PI)*p),B.set(r,h,Math.cos(s*Math.PI)*Math.PI*p).normalize(),J.set(-h,r,0).normalize(),C.crossVectors(B,J),ft(a.q,B,J,C);let u=Math.abs(s-(v*.22+i*.31)%1.25),x=.022+d*.04*F(1-u*9);a.k=l/36*(1+p*.5),a.h=x/.3/a.k,a.d=x/.16/a.k,a.g=F(d*2.2-s*1.2)}else{let i=M-180,s=i<20?0:1+(i-20)%5,e=i<20?i:Math.floor((i-20)/5),r=Pi[s];a.p.set(r.x,r.y,.06+e*(s?.034:.038)),a.q.setFromAxisAngle(C.set(0,0,1),v*(s?.1:.2)+e*.1),a.k=(s?.11:.2)*(1-e*(s?.05:.03)),a.h=1/.3,a.d=.026/.16/a.k,a.g=s?G(F(_*5-(s-1)*.22-.4)):1}},(M,v,a)=>{let _=Math.floor(M/10),g=M%10,i=_%4,s=Math.floor(_/4),e=_===5,r=(i-1.5)*.74,h=(2.5-s)*.74,l=Math.sin(v*.8-i*.6-s*.45)*.14;if(a.q.identity(),g===0)a.p.set(r,h,l),a.k=.56,a.h=.56/.3,a.d=.09/.16/.56,a.g=e?1:0;else if(e&&g===9){let d=1+Math.sin(v*2.4)*.12;a.p.set(r+.27,h+.27,l+.1),a.k=.17*d,a.h=1/.3,a.d=.07/.16/a.k,a.g=1}else{let d=g-1,p=d%3,u=Math.floor(d/3),x=e?u<3&&p!==1:et[(_*9+d)%z]>.4||d===4;a.p.set(r+(p-1)*.15,h+(1-u)*.15,l+.07),a.k=x?.12:.001,a.h=1/.3,a.d=.05/.16/.12,a.g=e?0:et[_*3+1]>.55?1:0}},(M,v,a,_)=>{let g=.24*(1-G(F(_*1.6)))+Math.sin(v*.7)*.025,i=Math.cos(g),s=Math.sin(g),e=(h,l)=>l.set(h*2*i,1.05+h*2*s,0),r=(h,l)=>{a.k=h,a.h=l/.3/h,a.d=l/.16/h};if(a.g=0,a.q.identity(),M<20){let h=M/20*q;B.set(Math.cos(h),0,Math.sin(h)),a.p.copy(B).multiplyScalar(.38).setY(-2.1),ft(a.q,B,J.set(0,1,0),C.set(-B.z,0,B.x).negate()),r(.72,.09)}else if(M<50){let h=M-20;a.p.set(h%2?.05:-.05,-2.02+Math.floor(h/2)*.205,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2),r(.21,.1)}else if(M<90){let h=M-50,l=(Math.floor(h/2)+.5)/20*2-1;e(l,a.p).z=h%2?.06:-.06,a.q.setFromAxisAngle(C.set(0,0,1),g),r(.21,.09),a.g=1}else{let h=M<165?-1:1,l=M-(h<0?90:165);e(h,j);let d=j.y-1.55;if(l<20){let p=l%4,u=Math.floor(l/4),x=p/4*q+.4,S=(u+.5)/5;B.set(Math.cos(x)*.7,d+.08,Math.sin(x)*.7).sub(j),a.p.copy(j).addScaledVector(B,S),B.normalize(),ft(a.q,B,J.set(0,0,1).cross(B).normalize(),C.copy(B).cross(J)),r(.33,.025)}else{let p=l-20,u=p<35,x=(u?p:p-35)/(u?35:20)*q,S=u?.72:.42;B.set(Math.cos(x),0,Math.sin(x)),a.p.copy(B).multiplyScalar(S).add(j).setY(d+(u?.06:-.12)),ft(a.q,C.set(-B.z,0,B.x),J.set(0,1,0),B.clone().negate()),a.q.multiply(R.setFromAxisAngle(B.set(1,0,0),u?.5:.2)),r(u?.14:.15,.1),a.g=u?1:0}}},(M,v,a)=>{if(a.q.identity(),M<216){let _=Math.floor(M/36),g=M%36/36*q+_*.3,i=(v*.22+_/6)%1,s=.55+i*2.7;B.set(Math.cos(g),0,Math.sin(g)),a.p.copy(B).multiplyScalar(s).setY(-.62+Math.sin(i*Math.PI)*.06),ft(a.q,C.set(-B.z,0,B.x),J.set(0,1,0),B.clone().negate()),a.k=s*q/36*.62*Math.sin(i*Math.PI)**.6+.001,a.h=.06/.3/a.k,a.d=.14/.16/a.k,a.g=F(1.25-i*1.5)}else{let _=M-216,g=_%4,i=Math.floor(_/4),s=g===0||g===3||i===0||i===5;a.p.set((g-1.5)*.19,-.05+(5-i)*.19,0),a.k=.17,a.h=1/.3,a.d=.08/.16/.17,a.g=s?0:.6+Math.sin(v*2.4)*.4}},(M,v,a,_)=>{if(a.g=0,M<75){let g=Math.floor(M/15),i=M%15,s=i%3,e=Math.floor(i/3),r=g/5*q;C.set(Math.cos(r),0,Math.sin(r)),B.set(-C.z,0,C.x),a.p.copy(C).multiplyScalar(2.3).addScaledVector(B,(s-1)*.23).setY(-.45+(4-e)*.23+Math.sin(v*.9+g)*.06),ft(a.q,B,J.set(0,1,0),C),a.k=.21,a.h=1/.3,a.d=.05/.16/.21,a.g=s===1&&e>0&&e<4?G(F(_*5-g*.6)):0}else if(M<120){let g=M-75,i=Math.floor(g/15),s=g%15/15*q+v*.1*(i===1?-1:1);B.set(Math.cos(s),0,Math.sin(s)),a.p.copy(B).multiplyScalar(.52).setY((i-1)*.3),ft(a.q,C.set(-B.z,0,B.x),J.set(0,1,0),B.clone().negate()),a.k=.2,a.h=.24/.3/.2,a.d=.1/.16/.2,a.g=i===1?1:0}else{let g=M-120,i=Math.floor(g/24),s=g%24,e=(Math.floor(s/2)+.5)/12,r=i/5*q;B.set(Math.cos(r),0,Math.sin(r)),a.p.copy(B).multiplyScalar(.62+e*1.5).setY(s%2?.04:-.04),ft(a.q,B,J.set(0,1,0),C.set(-B.z,0,B.x).negate()),a.k=.12,a.h=.035/.3/.12,a.d=.035/.16/.12;let h=Math.abs(e-(v*.45+i*.37)%1.4);a.g=F(1-h*7)*G(F(_*5-i*.6))}},(M,v,a,_)=>{let g,i;if(M<96)g=M/96*q+v*.04,i=1.95+M%2*.12,B.set(Math.cos(g),Math.sin(g),0),a.p.copy(B).multiplyScalar(i),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=M%2?.5:.34,a.h=.3,a.d=1.4,a.g=G(F(_*3.2-(g-v*.04)/q%1*2.2));else if(M<168){let s=M-96;g=s%36/36*q-v*.03,B.set(Math.cos(g),Math.sin(g),0),a.p.copy(B).multiplyScalar(1.5).setZ(s<36?.08:-.08),ft(a.q,J.set(-B.y,B.x,0),B.clone().negate(),C.set(0,0,1)),a.k=.27,a.h=.55,a.d=1.6,a.g=0}else{let s=M-168,e=Math.floor(s/24);g=s%24/24*q+e*.13,i=.38+e*.33,B.set(Math.cos(g),Math.sin(g),0),a.p.copy(B).multiplyScalar(i).setZ(.1-e*.04+Math.sin(v*1.1-e)*.03),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=.3,a.h=.45+e*.12,a.d=1.2,a.g=G(F(_*3-.3-e*.35))}},(M,v,a,_)=>{a.q.identity();let g=M>=60,i=g?M-60:M,s=0,e=0,r=0,h=g?wt:_t;for(let u=0;u<16;u++){if(i<h[u]){s=u%4,e=Math.floor(u/4),r=i;break}i-=h[u]}let l=g?.55+G(F(_*1.7))*.45:1,d=g?.5*l:.19,p=g?.165*l:.175;a.p.set((s-1.5)*d+(g?-.55:1.75),-1.9+(r+.5)*p,(e-1.5)*d+(g?-1.1:1.3)),a.k=d*.88,a.h=p*.84/.3/a.k,a.d=1/.16,a.g=g?r===h[e*4+s]-1?1:0:1},(M,v,a,_)=>{let g=Math.floor(M/10),i=M%10,s=.35+G(F(_*1.8+.15))*1.5,e=Math.PI/2+(g/23-.5)*s+Math.sin(v*.4)*.02,r=.55+i*.3;B.set(Math.cos(e),Math.sin(e),0),a.p.copy(B).multiplyScalar(r).setY(Math.sin(e)*r-2).setZ(g*.035-.4),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=.29,a.h=(.36+i*.012)/.3/.29,a.d=.03/.16/.29,a.g=i>6?g/23:0},(()=>{let v=[{c:[-1.6,.05],w:1.1,h:1.5,m:[-.32,.5,.22],b:[[-.05,.15,.75,.06],[-.12,-.1,.6,.06],[-.1,-.32,.7,.06]],d:[-.25,.4,.22],tone:.12,ms:1.5,mo:[.18,-.12],bs:.15},{c:[0,-.25],w:1.3,h:.78,m:[-.4,.12,.26],b:[[.2,.12,.55,.06],[.12,-.12,.7,.06]],d:[.15,-.4,-.3],tone:.5,ms:.6,mo:[.5,.05],bs:-.14},{c:[1.65,.3],w:1.5,h:.62,m:[-.5,0,.3],b:[[.2,.08,.8,.1],[.1,-.13,.6,.06]],d:[.3,.35,.16],tone:.85,ms:1,mo:[.32,-.06],bs:.2}],a=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/9%1,e=1-G(F((s-.92)/.06)),r=G(F((s-.15)/.35)),h=1-r,l=G(F((s-.52)/.08))*e;if(R.setFromEuler(lt.set(.12,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,_>=15||e<=.02){i.k=.001;return}let d=v[Math.floor(_/5)],p=_%5;if(p>1+d.b.length){i.k=.001;return}let u=d.d[2]*h,x=Math.cos(u),S=Math.sin(u),A=d.c[0]+d.d[0]*h,w=d.c[1]+d.d[1]*h,V=(W,$,tt)=>i.p.set(A+(W*x-$*S)*e,w+(W*S+$*x)*e,tt);if(p===0)V(0,0,0),i.q.setFromAxisAngle(C.set(0,0,1),u),a(i,d.w*e,d.h*e,.06),i.g=.04+.08*l;else if(p===1){let W=d.m[2]*(1+(d.ms-1)*h)*e;V(d.m[0]+d.mo[0]*h,d.m[1]+d.mo[1]*h,.08),i.q.setFromAxisAngle(C.set(0,0,1),u+Math.PI/4),a(i,W,W,.08),i.g=d.tone*h+r}else{let W=d.b[p-2];V(W[0]+d.bs*h*(p%2?1:-1),W[1],.05),i.q.setFromAxisAngle(C.set(0,0,1),u),a(i,W[2]*e,W[3]*e,.04),i.g=.18}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(M,v,a,_)=>{if(a.q.identity(),M>=216){let l=M-216;a.p.set(0,1.6-l*.135,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2),a.k=.11,a.h=.05/.3/.11,a.d=.05/.16/.11,a.g=1;return}let g=M>=108,i=M%108,s=Math.floor(i/12),e=i%12,r=s===0?7:6+Math.floor(et[s*3+(g?40:0)]*6.99),h=e<r*G(F(_*2.4+.2-s*.12));a.p.set(g?2.45-e*.19:-2.45+e*.19,1.5-s*.34-(s?.14:0),Math.sin(v*.6+s*.5+(g?1:0))*.04),a.k=h?.195:.001,a.h=(s?.15:.22)/.3/.195,a.d=.1/.16/.195,a.g=s===0?1:0},(M,v,a)=>{if(a.q.identity(),M<200){let r=M>=100,h=M%100;a.p.set(r?.9:-.9,-.6+h*.007,0),a.k=1.7,a.h=.0062/.3/1.7,a.d=2.3/.16/1.7,a.g=h%11===5?1:h===99?.22:0;return}let _=M-200,g=(_+.5)/40*1.7,i=v*.16%1,s=G(F(i*1.35))*Math.PI,e=s-Math.sin(s)*.55*(g/1.7);a.p.set(Math.cos(e)*g,.1+Math.sin(e)*g,0),a.q.setFromAxisAngle(C.set(0,0,1),e),a.k=.048,a.h=.008/.3/.048,a.d=2.3/.16/.048,a.g=1},(M,v,a,_)=>{let g=G(F(_*1.4))*.82+.04,i=s=>Math.PI/2-s*q;if(a.g=0,M<60){let s=i(M/60),e=M%5===0;B.set(Math.cos(s),Math.sin(s),0),a.p.copy(B).multiplyScalar(1.88-(e?.07:0)),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=e?.32:.17,a.h=(e?.07:.045)/.3/a.k,a.d=.08/.16/a.k,a.g=e?1:0}else if(M<132){let s=M-60,e=s%36/36*q;B.set(Math.cos(e),Math.sin(e),0),a.p.copy(B).multiplyScalar(2.18).setZ(s<36?.08:-.08),ft(a.q,J.set(-B.y,B.x,0),B.clone().negate(),C.set(0,0,1)),a.k=.39,a.h=.55,a.d=1.2}else if(M<204){let s=(M-132)/72,e=i(s),r=s<g;B.set(Math.cos(e),Math.sin(e),0),a.p.copy(B).multiplyScalar(1.02).setZ(-.05),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=r?1.35:.001,a.h=.06/.3/1.35,a.d=.03/.16/1.35,a.g=1}else if(M<224){let s=M-204,e=i(g),r=Math.floor(s/2)/10;B.set(Math.cos(e),Math.sin(e),0),a.p.copy(B).multiplyScalar(-.25+r*1.85).setZ(.12+s%2*.04),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=.2,a.h=.07/.3/.2,a.d=.05/.16/.2,a.g=1}else{let s=M-224;if(a.q.identity(),a.p.set(s<8?0:(s<12?-1:1)*0,2.3+s%8*.07,0),s>=8){let e=i(s<12?-.08:.08);a.p.set(Math.cos(e)*(2.32+s%4*.07),Math.sin(e)*(2.32+s%4*.07),0),a.q.setFromAxisAngle(C.set(0,0,1),e)}a.k=s<8?.4-(s===7?0:.12):.07,a.h=s<8?.065/.3/a.k:.22/.3/.07,a.d=.2/.16/a.k,a.g=s===7?1:0}},(M,v,a,_)=>{let g=Math.floor(M/24),i=M%24,e=Math.round(7+g*1.45+Math.sin(g*1.7)*1.6)*G(F(_*1.8+.2-g*.06));a.q.identity(),a.p.set((g-4.5)*.5,-2.05+i*.165,0),a.k=i<e?.4:.001,a.h=.14/.3/.4,a.d=.4/.16/.4,a.g=g===9||i===Math.ceil(e)-1?1:0},(M,v,a,_)=>{let g=M%12,i=Math.floor(M/12),s=_*24-2,e=Math.abs(i-s)<.8;if(a.q.identity(),a.p.set((g-5.5)*.36+(g===11?.12:0),(9.5-i)*.205,e?.16:0),g===11){a.k=i&&i<s?.13:.001,a.h=1/.3,a.d=.06/.16/.13,a.g=1;return}let r=i&&g>1&&et[M]>.84;a.k=r?.001:g===0?.33:.3,a.h=(i?.1:.13)/.3/a.k,a.d=.05/.16/a.k,a.g=i===0?1:e?.4:0},(M,v,a,_)=>{let g=M>=120,i=M%120,s=Math.floor(i/12),e=i%12,r=s===0||s===5,h=r?5:7+Math.floor(et[s*5+(g?61:0)]*4.99),l=.55-G(F(_*1.6))*.3,d=2.55-e*.2,p=g?1:-1;a.p.set(p*d*Math.cos(l),1.3-s*.29-(s>4?.12:0),-d*Math.sin(l)),a.q.setFromAxisAngle(J.set(0,1,0),p*l),a.k=e<h?.18:.001,a.h=(r?.17:.11)/.3/.18,a.d=.06/.16/.18,a.g=r?1:0},(()=>{let a=[[[0,.98,1.2,.18,1],[0,.68,1.5,.06,.3],[0,.52,1.1,.06,.3]],[[-.6,.45,.24,.3,.3],[-.2,.55,.24,.5,.3],[.2,.65,.24,.7,.3],[.6,.77,.24,.95,1],[0,.29,1.6,.03,.3]],[[-.4,.78,.9,.42,.25],[.5,.62,.6,.3,.25],[.15,1,.2,.2,1,Math.PI/4]]],_=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/10%1,r=1-G(F((e-.93)/.05)),h=G(F((e-.1)/.35)),l=G(F((e-.5)/.12))*r;if(R.setFromEuler(lt.set(.42,-.42+Math.sin(i*.2)*.12,0)),s.q.identity(),s.g=0,g===0)s.p.set(0,-.4,0),_(s,4.2,.1,1.5),s.g=.06;else if(g<5){let d=g-1;s.p.set(d%2?1.8:-1.8,-.4-.55,d<3?.55:-.55),_(s,.1,1,.1),s.g=.04}else if(g<17){let d=g-5,p=d>>1,u=d%2,x=[-1.2,0,1.2][p%3],S=p<3?1:-1;u?(s.p.set(x,-.4-.05,S*1.32),_(s,.55,.7,.08)):(s.p.set(x,-.4-.32,S*1.05),_(s,.55,.08,.5)),s.g=.08}else if(g===17)s.p.set(2.6,-.4-.32,0),_(s,.5,.08,.55),s.g=.1+.4*l;else if(g===18)s.p.set(2.88,-.4-.05,0),_(s,.08,.7,.55),s.g=.1+.4*l;else if(g===19)s.p.set(0,.75,-1.95),_(s,2.75,1.6,.05),s.g=0;else if(g===20)s.p.set(0,.75,-1.9),_(s,2.55,1.42,.04),s.g=.1;else if(g<26){let d=Math.max(0,i/10*3),p=Math.floor(d)%3,u=a[p][g-21];if(!u){s.k=.001;return}let x=G(F(d%1/.12));s.p.set(u[0],u[1],-1.85),s.q.setFromAxisAngle(C.set(0,0,1),u[5]||0),_(s,u[2]*x+.001,u[3]*x,.03),s.g=u[4]}else if(g<28){if(r<=.02){s.k=.001;return}let d=-1.7+3.6*h,p=-.4+.09;if(g===26)s.p.set(d,p,0),_(s,.6,.07,.8),s.g=.3;else{let u=l*Math.PI*.96,x=d-.3;s.p.set(x+Math.cos(u)*.3,p+.045+Math.sin(u)*.3,0),s.q.setFromAxisAngle(C.set(0,0,1),u),_(s,.6,.025,.82),s.g=1}}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(M,v,a,_)=>{let g=M%12,i=Math.floor(M/12),s=bt.findIndex(([S,A,w,V])=>g>=S&&g<A&&i>=w&&i<V),[e,r,h,l]=bt[s],d=1-G(F(_*1.7)),p=((e+r)/2-6)*.25,u=(10-(h+l)/2)*.17;a.q.setFromEuler(lt.set(0,(s-2.5)*.12*d,0)),a.p.set((g-5.5)*.25+p*(d*.8+.07),(9.5-i)*.17+u*(d*.8+.1),(s%3-1)*d*.7+(s===1?.12:0));let x=g===e||g===r-1||i===h||i===l-1;a.k=.235,a.h=.16/.3/.235,a.d=(x?.07:.04)/.16/.235,a.g=s===1||s===4&&i===h?1:s===0&&i>h+1&&i<l-1&&g>e&&g<r-1?.18:0},(()=>{let v=[[-.2,.18,.5,.07],[0,.05,.82,.05],[0,-.07,.82,.05],[-.05,-.19,.72,.05]],a=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/10%1,e=1-G(F((s-.92)/.06));if(R.setFromEuler(lt.set(.14,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(_<40){let r=Math.floor(_/5),h=_%5,l=r>>2,d=r%4,p=-1.65+d*1.1,u=l?-.05:.72;if(l===0){let x=.12+d*.08,S=G(F((s-x)/.14));if(h===0)i.p.set(p,u,0),a(i,1,.62,.04),i.g=.06+.06*S;else if(h===1){let A=v[0],w=A[0]*(1-S),V=A[1]*(1-S)+.02*S;i.p.set(p+w,u+V,.04),a(i,A[2]+(.5-A[2])*S,A[3]+(.26-A[3])*S,.05),i.g=.35+.65*S}else{let A=v[h-1],w=-1.2+(d*3+h-2)*.2,V=-1,W=p+A[0]+(w-p-A[0])*S,$=u+A[1]+(V-u-A[1])*S+Math.sin(S*Math.PI)*.35;i.p.set(W,$,.04+.2*Math.sin(S*Math.PI)),a(i,A[2]*(1-.75*S),A[3],.04),i.g=.3}}else{let x=.5+d*.06,S=G(F((s-x)/.14)),A=1-.6*S,w=p+(-1.05+d*.7-p)*S,V=u+(-1-u)*S,W=h?v[h-1]:[0,0,1,.62];i.p.set(w+W[0]*A,V+W[1]*A,(h?.04:0)+.15*Math.sin(S*Math.PI)),a(i,W[2]*A,W[3]*A,.04),i.g=h?.3:.05}}else if(_<43){let r=[[0,-1.12,3.4,.06,.9],[-1.68,-.98,.06,.32,.9],[1.68,-.98,.06,.32,.9]][_-40];i.p.set(r[0],r[1],0),a(i,r[2],r[3],r[4]),i.g=.2}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(M,v,a,_)=>{if(a.q.identity(),M<160){let A=M%10,w=Math.floor(M/10),V=w%4===0?5:7+Math.floor(et[w*7]*3.99);a.p.set((A-4.5)*.26,(7.5-w)*.2,-.1),a.k=A<V?.23:.001,a.h=(w%4===0?.1:.07)/.3/.23,a.d=.04/.16/.23,a.g=0;return}let g=-.95,i=.05,s=-.3,e=-.75,r=1.3,h=1.25,l=Math.hypot(s-g,e-i),d=Math.hypot(r-s,h-e),p=(M-160+.5)/80*(l+d),u=G(F(_*2.2+.05))*(l+d),x=p<l,S=x?p/l:(p-l)/d;a.p.set(x?g+(s-g)*S:s+(r-s)*S,x?i+(e-i)*S:e+(h-e)*S,.35),a.q.setFromAxisAngle(C.set(0,0,1),x?Math.atan2(e-i,s-g):Math.atan2(h-e,r-s)),a.k=p<u?.075:.001,a.h=.24/.3/.075,a.d=.14/.16/.075,a.g=1},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=[-2.4,-.8,.8,2.4],i=(r,h,l,d,p,u,x)=>{a.p.set(r+(p%l-(l-1)/2)*u,h+(Math.floor(p/l)-(d-1)/2)*u,0),a.k=x?u*.9:.001,a.h=1/.3,a.d=.06/.16/a.k},s=(r,h,l,d,p,u)=>{let x=l-r,S=d-h,A=Math.hypot(x,S);a.p.set(r+x*p,h+S*p,-.03),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(S,x)),a.k=u?A/6.5:.001,a.h=.025/.3/a.k,a.d=.025/.16/a.k},e=_*2.4+.25;if(M<20)i(0,1.8,5,4,M,.16,!0),a.g=1;else if(M<84){let r=M-20,h=Math.floor(r/16);i(g[h],.45,4,4,r%16,.14,e>.3),a.g=h===1?1:0}else if(M<192){let r=M-84,h=Math.floor(r/9),l=Math.floor(h/3);i(g[l]+(h%3-1)*.52,-.95,3,3,r%9,.12,e>1+h*.06),a.g=l===1&&h%3===0?1:0}else if(M<216){let r=M-192,h=Math.floor(r/6);s(0,1.5,g[h],.75,(r%6+.5)/6,e>.3),a.g=h===1?.6:0}else{let r=M-216,h=Math.floor(r/2),l=Math.floor(h/3);s(g[l],.17,g[l]+(h%3-1)*.52,-.77,(r%2+.5)/2,e>1+h*.06),a.g=l===1&&h%3===0?.6:0}},(M,v,a,_)=>{a.q.identity();let g=e=>-1.15+(e+2.4)/4.8*2.3+Math.sin(e*2.2)*.18+Math.sin(e*5.1)*.06;if(M<50){let e=M>=30,r=e?M-30:M;a.p.set(e?-2.55:-2.4+r*.165,e?-1.5+r*.15:-1.55,-.05),a.k=e?.03:.15,a.h=(e?.14:.03)/.3/a.k,a.d=.04/.16/a.k,a.g=0;return}let i=-2.4+G(F(_*1.8+.1))*4.8;if(M<230){let e=(M-50+.5)/180,r=-2.4+e*4.8,h=g(r),l=(g(r+.01)-h)/.01;a.p.set(r,h,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan(l)),a.k=r<i?.032*Math.hypot(1,l):.001,a.h=.06/.3/Math.max(a.k,.001),a.d=.06/.16/Math.max(a.k,.001),a.g=.15;return}let s=-2.4+(M-230+.5)/10*4.8;a.p.set(s,g(s),.03),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),a.k=s<i?.15:.001,a.h=1/.3,a.d=.1/.16/.15,a.g=1},(M,v,a,_)=>{let g=1-(M+.5)/z*2,i=M*2.39996+v*.08,s=Math.sqrt(1-g*g),e=G(F(_*1.6-et[M]*.3));C.set(Math.cos(i)*s,g,Math.sin(i)*s),j.set((et[M]-.5)*7,(et[(M*7+1)%z]-.5)*4.6,(et[(M*13+2)%z]-.5)*4),a.p.copy(j).lerp(C.clone().multiplyScalar(1.85),e),B.set(-C.z,0,C.x).normalize(),J.crossVectors(C,B),ft(a.q,B,J,C),a.q.slerp(R.setFromEuler(lt.set(et[M]*6,et[M*3%z]*6,0)),1-e),a.k=.28,a.h=1.15,a.d=.9,a.g=M%7===0?1:0},(()=>{let v=[[-2.3,.85],[2.3,.85],[-2.3,-.85],[2.3,-.85]],a=[.42,.14,-.14,-.42],_=[[[0,0,.95,.68,0,.08],[0,.27,.95,.1,0,.6]],[[0,.12,.34,.34,Math.PI/4,1],[0,-.2,.06,.34,0,.6]],[[0,0,.9,.7,0,.08],[0,.17,.66,.06,0,.35],[0,-.03,.66,.06,0,.35]],[[0,0,.8,.8,0,.08],[0,.14,.24,.24,0,.5],[0,-.17,.5,.06,0,.35]]],g=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.92)/.06)),l=G(F((r-.62)/.08));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)e.p.set(0,0,0),g(e,1.6,1.6,.06),e.g=.07+.08*l;else if(i===1)e.p.set(0,.68,.04),g(e,1.6,.14,.07),e.g=.9;else if(i<6)e.p.set(0,a[i-2],.02),g(e,1.3,.16,.04),e.g=.04;else if(i<16){let d=i-6,p=d<2?0:d<4?1:d<7?2:3,u=_[p][d-[0,2,4,7][p]];e.p.set(v[p][0]+u[0],v[p][1]+u[1],0),e.q.setFromAxisAngle(C.set(0,0,1),u[4]),g(e,u[2],u[3],.06),e.g=u[5]}else if(i<20){let d=i-16,p=G(F((r-.12-d*.1)/.13));if(p<=.01){e.k=.001;return}let u=v[d][0]*(1-p),x=v[d][1]+(a[d]-v[d][1])*p;e.p.set(u,x,.08+.4*Math.sin(p*Math.PI)),g(e,.55+.6*p,.13,.05),e.g=d===2?p<1?.15:.15+.85*l:.75}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(M,v,a,_)=>{let g=v*.9;if(a.g=0,M<120){let i=Math.floor(M/40),s=M%40/40*q,e=.8+i*.7;B.set(Math.cos(s),Math.sin(s),0),a.p.copy(B).multiplyScalar(e),ft(a.q,J.set(-B.y,B.x,0),B.clone().negate(),C.set(0,0,1)),a.k=e*q/40*.8,a.h=.035/.3/a.k,a.d=.05/.16/a.k}else if(M<180){let i=M-120,s=i<24?0:(i-23)*.06,e=g-s,r=i<24?.092:2.2;B.set(Math.cos(e),Math.sin(e),0),a.p.copy(B).multiplyScalar(i<24?.1+i*.092:1.15).setZ(.02),ft(a.q,B,J.set(-B.y,B.x,0),C.set(0,0,1)),a.k=r,a.h=(i<24?.06:.025)/.3/r,a.d=.03/.16/r,a.g=i<24?1:F(.6-s*.9)}else{let i=M-180,s=et[i*3%z]*q,e=.35+et[(i*5+1)%z]*1.8,r=((g-s)%q+q)%q;a.p.set(Math.cos(s)*e,Math.sin(s)*e,.05+F(1-r/2)*.15),a.q.identity(),a.k=i<18+_*42?.13:.001,a.h=1/.3,a.d=.1/.16/.13,a.g=F(1-r/2.2)}},(M,v,a,_)=>{if(M<96){let l=M%12,d=Math.floor(M/12);a.q.identity(),a.p.set((l-5.5)*.38,-2,(d-3.5)*.38),a.k=.34,a.h=.06/.3/.34,a.d=.34/.16/.34,a.g=(l+d)%7===3?.7:0;return}let g=M-96,i=Math.floor(g/3),s=g%3,e=i*.3+v*.4,r=i<_*64+10,h=-1.8+i*.082;if(a.q.setFromAxisAngle(J.set(0,1,0),-e),s<2){let l=s?-1:1;a.p.set(Math.cos(e)*.62*l,h,Math.sin(e)*.62*l),a.k=r?.22:.001,a.h=.08/.3/.22,a.d=.14/.16/.22,a.g=s?0:1}else a.p.set(0,h,0),a.k=r?1.15:.001,a.h=.025/.3/1.15,a.d=.025/.16/1.15,a.g=.2},(M,v,a)=>{a.q.identity(),a.g=0;let _=(l,d,p,u,x,S)=>{a.p.set(l,d,p),a.k=u,a.h=x/.3/u,a.d=S/.16/u},g=M<120?-.8:.8,i=M%120;if(i<4){i<2?_(g+(i?.72:-.72),0,0,.07,3.75,.62):_(g,i===2?1.85:-1.85,0,1.51,.07,.62);return}let s=i-4,e=Math.floor(s/11),r=s%11,h=1.53-e*.34;if(e>9){a.k=.001;return}if(r===0)_(g,h,0,1.34,.29,.5);else if(r<7)_(g-.58+(r-1)*.09,h,.26,.06,.16,.03);else{let l=et[(M*7+r)%z],d=Math.sin(v*(1.5+l*3)+l*20)>.2-l*.6;_(g+.2+(r-7)*.13,h,.27,.07,.07,.04),a.g=d?1:.08}},(M,v,a,_)=>{let g=Math.floor(M/20),i=M%20,s=(g*7+3)%20,e=v*.7%12,r=g===Math.floor(e)&&i===s;a.q.identity(),a.p.set(-2.25+g%4*1.5+(i%5-2)*.25,1.3-Math.floor(g/4)*1.3-(Math.floor(i/5)-1.5)*.25,i===s?.08+(r?.25:0):0),a.k=.21,a.h=.21/.3/.21,a.d=(i===s?.14:.07)/.16/.21,a.g=i===s?g<e?.55:1:g<e?.12:0},(M,v,a)=>{let _=v*.15,g=[.45,.87+_],i=(u,x,S)=>j.set(Math.cos(u)*Math.cos(x)*S,Math.sin(u)*S,Math.cos(u)*Math.sin(x)*S);if(M<200){let u=1-(M+.5)/200*2,x=Math.asin(u),S=M*2.39996+_;i(x,S,1.8),a.p.copy(j),C.copy(j).normalize(),B.set(-C.z,0,C.x).normalize(),J.crossVectors(C,B),ft(a.q,B,J,C);let A=i(g[0],g[1],1).clone(),w=C.dot(A);a.k=.26,a.h=1/.3,a.d=.05/.16/.26,a.g=w>.96?1:w>.9?.35:0;return}let s=M-200,e=Math.floor(s/10),r=(s%10+.5)/10,h=[[.9,-.5],[-.3,1.9],[.15,-1.2],[-.6,.4]][e],l=(v*.35+e*.27)%1.4/1,d=i(g[0],g[1],1).clone(),p=i(g[0]+h[0],g[1]+h[1],1).clone();a.p.copy(d.lerp(p,r).normalize().multiplyScalar(1.85+Math.sin(r*Math.PI)*.55)),a.q.identity(),a.k=r<l?.1:.001,a.h=1/.3,a.d=.1/.16/.1,a.g=1},(M,v,a,_)=>{a.g=0;let g=(S,A,w,V,W,$)=>{a.p.set(S,A,w),a.k=V,a.h=W/.3/V,a.d=$/.16/V};if(a.q.identity(),M<25){g((M%5-2)*.4,-1.6,(Math.floor(M/5)-2)*.4,.38,.05,.38);return}if(M<85){let S=M-25,A=Math.floor(S/15),w=S%15%5,V=Math.floor(S%15/5),W=(w-2)*.4,$=-1.4+V*.4;A<2?g(W,$,A?-1:1,.38,.38,.05):(a.q.setFromAxisAngle(J.set(0,1,0),Math.PI/2),g(A===2?-1:1,$,W,.38,.38,.05)),a.g=V===2&&A===0?.25:0;return}let i=G(F(_*1.6))*1.95;if(M<110){let S=M-85,A=(S%5-2)*.4,w=(Math.floor(S/5)+.5)*.4;a.q.setFromAxisAngle(B.set(1,0,0),-i),g(A,-.4+w*Math.sin(i),-1+w*Math.cos(i),.38,.05,.38);return}let s=G(F(_*1.6-.35)),e=M-110,r=[[-.55,0,.42,.42,.42,1],[.05,.25,.62,.82,.05,0],[.32,.12,.62,.82,.05,0],[.6,-.1,.3,.3,.3,1],[-.05,-.3,.9,.12,.12,1]];if(e>=r.length){a.k=.001;return}let[h,l,d,p,u,x]=r[e];a.q.setFromAxisAngle(J.set(0,1,0),Math.sin(v*.6+e)*.25),g(h,-1.2+s*(1.9+e*.12)+Math.sin(v*1.1+e*1.7)*.05*s,l,d,p,u),a.g=x},(M,v,a,_)=>{let g=Math.floor(M/24),i=M%24,s=(g+v*(.7+_*1.2))%10,e=i/24*q+g*.13,r=-8+s*.95,h=F(s*.8)*F((10-s)*1.5);a.p.set(Math.cos(e)*1.6,Math.sin(e)*1.6,r),ft(a.q,B.set(0,0,1),J.set(-Math.sin(e),Math.cos(e),0),C.set(-Math.cos(e),-Math.sin(e),0)),a.k=.7*h+5e-4,a.h=.3/.3/.7,a.d=.05/.16/.7,a.g=i%6===g%6?h:0},(M,v,a)=>{a.q.identity(),a.g=0;let _=(r,h,l,d,p,u)=>{a.p.set(r,h,l),a.k=d,a.h=p/.3/d,a.d=u/.16/d},g=(v*.16+.62)%1,i=G(F((g-.35)/.2))*(1-G(F((g-.9)/.1)));if(M<84){_((M%12-5.5)*.3,(Math.floor(M/12)-3)*.3,0,.28,.28,.06);return}if(M<120){let r=M-84,h=0;for(;r>=11-h*2;)r-=11-h*2,h++;let l=(r-(10-h*2)/2)*.3,d=(h+.5)*.3,p=Math.PI*.78*(1-i);a.q.setFromAxisAngle(B.set(1,0,0),p),_(l,1.05-d*Math.cos(p),.12-d*Math.sin(p),.28,.28,.05),a.g=h===5?.4:0;return}let s=G(F(g/.32)),e=2.4-s*2.4;if(M===120){_(0,e,-.12,3.1,1.85,.03),a.g=.1;return}if(M<133){let r=M-121;_(-.2+r%2*1.35-(r%2?.35:0),e+.6-Math.floor(r/2)*.22,-.09,r%2?.7:1.9,.07,.02);return}if(M===133){let r=G(F((g-.55)/.08))*(1-G(F((g-.88)/.04)));a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),_(0,-.72,.22,.42*r+5e-4,.42*r+5e-4,.12*r+5e-4),a.g=1;return}a.k=.001},(M,v,a,_)=>{if(a.g=0,M<40){let p=M/40*7.2,u=1.6,x=2,S,A;p<u?(S=1,A=-.8+p):p<u+x?(A=.8,S=1-(p-u)):p<2*u+x?(S=-1,A=.8-(p-u-x)):(A=-.8,S=-1+(p-2*u-x)),a.p.set(0,S,A),a.q.identity(),a.k=.08,a.h=.17/.3/.08,a.d=.17/.16/.08,a.g=.7;return}let g=M-40,i=(et[g]+v*.1)%1,s=-2.9+i*5.8,e=g%4===0,r=(et[(g*7+3)%z]-.5)*1.5,h=(et[(g*13+5)%z]-.5)*1.2,l=!e&&s>0?s*s*.9:0,d=F(i*12)*F((1-i)*12)*(l?F(1-l/2.5):1);a.p.set(s,r*(e&&s>0?1-F(s/2.4)*.6:1)-l,h*(e&&s>0?1-F(s/2.4)*.6:1)),a.q.setFromAxisAngle(C.set(0,0,1),l?-l*.6:0),a.k=.3*d+5e-4,a.h=.2/.3/.3,a.d=.03/.16/.3,a.g=e?1:0},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<120){let i=Math.floor(M/5),s=M%5,e=(i%6-2.5)*.66,r=(1.5-Math.floor(i/6))*.66;s===0?g(e,r,-.25,.62,.62,.03):s<3?g(e,r+(s===1?.31:-.31),0,.64,.03,.5):g(e+(s===3?-.31:.31),r,0,.03,.64,.5),a.g=(i===0||i===9||i===17)&&s===1?.8:0;return}if(M<144){let i=M-120,s=(i%6-2.5)*.66,e=(1.5-Math.floor(i/6))*.66,r=i*7%24,h=G(F(_*1.7*24/20-r/20));a.q.setFromAxisAngle(B.set(1,0,0),-.25*h),g(s,e-.12,1.1-h*1.05,h>.02?.46:.001,.3,.03),a.g=i===0||i===9||i===17?1:.2;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=F(_*1.25)*64,i=(l,d,p)=>{a.p.set(l+(d%4-1.5)*.4,(Math.floor(d/16)-1.5)*.4,(Math.floor(d/4)%4-1.5)*.4),a.k=p?.34:.001,a.h=1/.3,a.d=.34/.16/.34};if(M<64){i(-1.9,63-M,63-M>=g),a.g=0;return}if(M<128){i(1.9,M-64,M-64<g),a.g=(M-64)%9===0?.8:0;return}let s=M-128,e=(s/112+v*.25)%1,r=-1.9+e*3.8,h=g>.5&&g<63.5;a.p.set(r,.9+Math.sin(e*Math.PI)*1.1,Math.sin(e*q*2+s)*.08),a.k=h?.11*Math.sin(e*Math.PI)+5e-4:.001,a.h=1/.3,a.d=.11/.16/.11,a.g=1},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<15){let i=Math.floor(M/5),s=M%5,e=(i-1)*1.1;s<2?g(e,s?-1.12:1.12,0,1.04,.04,1):s<4?g(e+(s===2?-.51:.51),0,0,.04,2.28,1):g(e,0,-.5,1,2.24,.04);return}if(M<75){let i=M-15,s=Math.floor(i/5),e=i%5,r=s%3,h=Math.floor(s/3),l=(r-1)*1.1,d=.825-h*.55,p=s===4,u=p?G(F(_*1.6))*.95:0;e===0?g(l,d,.5+u,.96,.5,.05):e===1?(g(l,d+.08,.56+u,.3,.05,.06),a.g=p?1:.45):e===2?g(l,d-.22,u,p?.9:.001,.03,.95):g(l+(e===3?-.45:.45),d-.1,u,p?.03:.001,.25,.95);return}if(M<83){let i=M-75,s=G(F(_*1.6))*.95;g(0,.275-.05+(i===3?.06:0),s-.38+i*.1,.8,.34,.02),a.g=i===3?1:.15;return}a.k=.001},(M,v,a)=>{if(M<220){let i=M%5,s=Math.floor(M/5),e=[[-1.35,-.05,0,.85],[-.45,.35,.1,1.1],[.6,.28,-.05,1],[1.45,-.1,0,.72],[.1,-.3,.25,.9]][i],r=1-(s+.5)/44*2,h=s*2.39996,l=Math.sqrt(1-r*r),d=e[3]*(.82+et[M]*.22)*(1+Math.sin(v*.7+i)*.03);a.p.set(e[0]+Math.cos(h)*l*d,Math.max(e[1]+r*d*.8,-.65)+Math.sin(v*.6+i)*.05,e[2]+Math.sin(h)*l*d),a.q.setFromEuler(lt.set(et[M]*6+v*.1,et[M*3%z]*6,0)),a.k=.22*(.8+et[M*5%z]*.45),a.h=1/.3,a.d=1/.16,a.g=M%9===0?1:0;return}let _=M-220,g=(v*.45+et[_+30])%1;a.q.identity(),a.p.set(-1.6+_*.17,-.75-g*1.5,(et[_+60]-.5)*.6),a.k=.03,a.h=.22*F((1-g)*4)/.3/.03+.01,a.d=.03/.16/.03,a.g=1},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r)=>{a.p.set(i,s,e),a.k=r,a.h=1/.3,a.d=1/.16};if(M<160){g(-1.5+(M%8-3.5)*.22,(Math.floor(M/8)%5-2)*.22,(Math.floor(M/40)-1.5)*.22,.18);return}if(M<224){let i=M-160,s=G(F(_*1.6)),e=i%4-1.5,r=Math.floor(i/16)-1.5,h=Math.floor(i/4)%4-1.5;j.set(-.6+e*.22,r*.22,h*.22),J.set(1.35+e*.36,r*.36+Math.sin(v*.8)*.05*s,h*.36),a.p.copy(j).lerp(J,s),a.p.y+=Math.sin(s*Math.PI)*.6,a.k=.18+s*.14,a.h=1/.3,a.d=1/.16,a.g=s*(i%5===0?1:.15);return}a.k=.001},(M,v,a)=>{if(a.g=0,M<27){a.q.setFromAxisAngle(J.set(0,1,0),v*.2),a.p.set((M%3-1)*.36,(Math.floor(M/9)-1)*.36,(Math.floor(M/3)%3-1)*.36).applyQuaternion(a.q),a.k=.32,a.h=1/.3,a.d=1/.16,a.g=M===13?1:.1;return}let _=M-27,g=Math.floor(_/48),i=_%48,s=1.45+g*.22;if(g>3){a.k=.001;return}let e=[[1.2,.3],[.4,1.1],[-.9,.6],[.2,-.4]][g];if(R.setFromEuler(lt.set(e[0],e[1]+v*.05,0)),i<40){let l=i/40*q;a.p.set(Math.cos(l)*s,Math.sin(l)*s,0).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)),a.k=.18,a.h=.06/.3/.18,a.d=.06/.16/.18,a.g=.3;return}let r=i-40,h=v*(.35+g*.12)+g*1.6;a.p.set(Math.cos(h)*s+(r%2-.5)*.17,Math.sin(h)*s+(Math.floor(r/2)%2-.5)*.17,(Math.floor(r/4)-.5)*.17).applyQuaternion(R),a.q.copy(R),a.k=.15,a.h=1/.3,a.d=1/.16,a.g=1},(M,v,a,_)=>{let g=Math.floor(M/6),i=M%6;if(a.q.identity(),g>35){a.k=.001;return}let s=1.2+et[g]*1.6+G(F(_*1.5))*(1.4+et[g+40]*1.8)+Math.sin(v*.8+g)*.12,e=F(s-i);a.p.set((g%6-2.5)*.44,-1.3+i*.44,(Math.floor(g/6)-2.5)*.44),a.k=.38*e+5e-4,a.h=1/.3,a.d=1/.16,a.g=s-i>0&&s-i<=1?1:0},(M,v,a,_)=>{if(a.g=0,M<156){let g=M<72?0:M<120?1:2,i=M-[0,72,120][g],s=[6,4,3][g],e=Math.floor(i/s),r=(i%s+.5)/s*2-1,h=[1.6,1.1,.68][g]*(1+(1-G(F(_*1.5)))*.35),l=Math.floor(e/4),d=e&1?1:-1,p=e&2?1:-1,u=[0,0,0],x=[0,1,2].filter(A=>A!==l);u[l]=r*h,u[x[0]]=d*h,u[x[1]]=p*h;let S=g===1?-1:1;R.setFromEuler(lt.set(.5+v*.12*S,v*.17*S+g,0)),a.p.set(u[0],u[1],u[2]).applyQuaternion(R),l===0?Rt.identity():l===1?Rt.setFromAxisAngle(C.set(0,0,1),Math.PI/2):Rt.setFromAxisAngle(J.set(0,1,0),-Math.PI/2),a.q.copy(R).multiply(Rt),a.k=2*h/s*.78,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=g===2?.35:0;return}if(M<183){let g=M-156;a.q.setFromAxisAngle(J.set(0,1,0),-v*.3),a.p.set((g%3-1)*.23,(Math.floor(g/9)-1)*.23,(Math.floor(g/3)%3-1)*.23).applyQuaternion(a.q),a.k=.21,a.h=1/.3,a.d=1/.16,a.g=1;return}a.k=.001},(M,v,a)=>{a.q.identity(),a.g=0;let _=-2.7+v*.45%1.25/1*5.4;if(M<192){let i=(M%16-7.5)*.3,s=(Math.floor(M/16)-5.5)*.3,e=et[M*17%z]<.075&&i<_,r=F(1-Math.abs(i-_)/.35);a.p.set(i,s,e?.16:r*.08),a.k=.27,a.h=1/.3,a.d=(e?.12:.06)/.16/.27,a.g=e?1:r*.25;return}let g=M-192;if(g>=26){a.k=.001;return}a.p.set(_,-1.85+g*.148,.2),a.k=.05,a.h=.13/.3/.05,a.d=.05/.16/.05,a.g=1},(M,v,a)=>{a.q.identity(),a.g=0;let _=[16,29,51,66,80,94],g=u=>[(u%12-5.5)*.34,(Math.floor(u/12)-4)*.34];if(M<108){let[u,x]=g(M);a.p.set(u,x,0),a.k=_.includes(M)?.001:.32,a.h=1/.3,a.d=.14/.16/.32;return}let i=M-108,s=(et[i]+v*.22)%1,e=i%5===0,r,h;e?[r,h]=g(_[Math.floor(i/5)%6]):(r=(et[(i*7+1)%z]-.5)*3.8,h=(et[(i*11+2)%z]-.5)*2.8);let l=2.8-s*5,d=e?l:Math.max(l,.16),p=F(s*10)*F(e?(1-s)*10:1-(.16-l)*2.5);a.p.set(r,h,d),a.k=(e?.13:.09)*p+5e-4,a.h=1/.3,a.d=(e?.35:.09)/.16/(e?.13:.09),a.g=e?1:0},(M,v,a,_)=>{a.q.setFromAxisAngle(J.set(0,1,0),v*.08),a.g=0;let g=.32+G(F(_*1.5))*.5;if(M<144){let i=Math.floor(M/36),s=M%36,e=s===(i*13+7)%36;a.p.set((s%6-2.5)*.4,(i-1.5)*g+(e?.08:0),(Math.floor(s/6)-2.5)*.4).applyQuaternion(a.q),a.k=.36,a.h=(e?.1:.05)/.3/.36,a.d=.36/.16/.36,a.g=e?1:i===3?.08:0;return}if(M<148){let i=M-144;a.p.set((i%2?1:-1)*1.22,0,(i>1?1:-1)*1.22).applyQuaternion(a.q),a.k=.04,a.h=(g*3+.3)/.3/.04,a.d=.04/.16/.04,a.g=.5;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(x,S,A,w,V,W)=>{a.p.set(x,S,A),a.k=w,a.h=V/.3/w,a.d=W/.16/w};if(M===0){a.k=.001;return}let i=M-1,s=Math.floor(i/16),e=i%16;if(s>7){a.k=.001;return}let r=[5,2,7,0,4,1,6,3][s],h=G(F(_*1.6-s*.04)),d=1.45-(r+(s-r)*h)*.41,p=Math.sin(h*Math.PI)*.25*Math.sign(s-r);if(e===0){g(-1.8,d,p+.04,.32,.32,.14),a.g=s<2?1:s<4?.45:.05;return}let u=14-s*1.3;g(-1.48+e*.22,d,p,e<=u?.2:.001,.2,.08),a.g=s<2&&e<3?.5:0},(M,v,a,_)=>{let g=v*.06,i=G(F(_*1.6+.2));if(a.g=0,a.q.setFromAxisAngle(J.set(0,1,0),g),M<140){let l=(M%14-6.5)*.38,d=(Math.floor(M/14)-4.5)*.38,p=Math.hypot(l,d)<1.5;a.p.set(l,-.8+(p?.06:0),d).applyQuaternion(a.q),a.k=p?.34:.2,a.h=(p?.06:.03)/.3/a.k,a.d=1/.16,a.g=p&&et[M*3%z]<.18?1:p?.12:0;return}let s=M-140,e=s<40,r=((e?s:s-40)+(e?0:.5))/40*q,h=1.65;if(s>=80){a.k=.001;return}j.set(Math.cos(r)*h,0,Math.sin(r)*h),e?(a.p.set(j.x,-.75+.42*i,j.z).applyQuaternion(a.q),a.k=.06,a.h=(.84*i+.001)/.3/.06,a.d=.06/.16/.06,a.g=.35):(a.p.set(j.x,-.75+.8*i,j.z).applyQuaternion(a.q),a.q.multiply(Rt.setFromAxisAngle(J.set(0,1,0),-r+Math.PI/2)),a.k=q*h/40,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=1)},(M,v,a)=>{a.g=0;let _=(i,s,e,r,h,l)=>{a.p.set(Math.cos(i)*s,Math.sin(i)*s,h),a.q.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2),a.k=q*s/l*.86,a.h=e/.3/a.k,a.d=r/.16/a.k};if(M<96){let i=[[.55,10],[1,20],[1.45,30],[1.85,36]],s=M,e=0;for(;s>=i[e][1];)s-=i[e][1],e++;let[r,h]=i[e],l=(e%2?-1:1)*v*.05;_(s/h*q+l,r,.38,.14,.12-e*.03,h),a.g=e===2&&s%5===0?.45:0;return}if(M<136){_((M-96)/40*q,2.2,.3,.4,-.05,40),a.g=.1;return}let g=F(Math.sin(v*.7)*2+.5);if(M<144){let i=(M-136)/8*q+Math.PI/8,s=1.9+g*.28;a.p.set(Math.cos(i)*s,Math.sin(i)*s,.02),a.q.setFromAxisAngle(C.set(0,0,1),i),a.k=.5,a.h=.16/.3/.5,a.d=.16/.16/.5,a.g=1;return}if(M<147){let i=(M-144)/3*q+g*1.2;a.p.set(Math.cos(i)*.32,Math.sin(i)*.32,.3),a.q.setFromAxisAngle(C.set(0,0,1),i),a.k=.64,a.h=.09/.3/.64,a.d=.09/.16/.64,a.g=.8;return}if(M===147){a.q.identity(),a.p.set(0,0,.32),a.k=.26,a.h=1/.3,a.d=.2/.16/.26,a.g=1;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(h,l,d,p,u,x)=>{a.p.set(h,l,d),a.k=p,a.h=u/.3/p,a.d=x/.16/p},i=M>=35&&M<70||M>=75&&M<80||M===81,s=i?G(F(_*1.5)):0,e=h=>{a.p.x+=(et[h%z]-.5)*1.3*s,a.p.y-=s*s*(.6+et[h*7%z]*1.4),a.p.z+=et[h*3%z]*s*.8,a.q.setFromEuler(lt.set(et[h*5%z]*3*s,et[h*11%z]*3*s,et[h*13%z]*2*s))},r=Math.sin(v*.7)*.04;if(M<70){let h=M%35;g((i?.9:-.9)+(h%5-2)*.27,.8-Math.floor(h/5)*.27+r,0,.25,.25,.04),i&&e(M);return}if(M<80){let h=M%5;g((i?.9:-.9)-.12+(h===0?-.1:0),.62-h*.32+r,.05,h===0?.6:.95-h%2*.3,.07,.03),a.g=h===0?.3:0,i&&e(M);return}if(M<82){g((i?.9:-.9)+.36,-.75+r,.08,.3,.3,.1),a.g=i?1-s:1,i?e(M):a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+v*.3);return}a.k=.001},(M,v,a)=>{a.q.identity(),a.g=0;let _=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r},g=v*.85%10;if(M===0){_(0,0,0,2.5,3.8,.14);return}if(M===1){_(0,1.7,.09,.5,.06,.03),a.g=.2;return}if(M<10){_(-.84+(M-2)*.24,1.1,.1,.16,.16,.08),a.g=.25;return}if(M<100){let i=M-10,s=Math.floor(i/15),e=i%3,r=Math.floor(i%15/3),l=[[5,5,7,1,1],[7,5,7,5,7],[7,1,7,4,7],[7,5,7,1,7],[2,6,2,2,7],[7,4,7,5,7]][s][r]>>2-e&1,d=g>s*.45+.4;_(-.95+s*.36+(s>2?.1:0)+(e-1)*.105,.45-r*.105,.11,l&&d?.1:.001,.1,.08),a.g=1;return}if(M<102){let i=g>3.4?G(F((g-3.4)*3)):0,s=M===101;a.q.setFromAxisAngle(C.set(0,0,1),s?Math.PI/4:-Math.PI/4),_(s?.16:-.28,s?-.75:-.9,.12,(s?.9:.45)*i+5e-4,.14,.1),a.g=1;return}a.k=.001},(M,v,a,_)=>{a.g=0;let g=G(F(_*1.5)),i=s=>{let e=s<8?0:s<22?1:2,r=s-[0,8,22][e],h=[8,14,20][e],l=r/h*q+v*.08*(e%2?-1:1),d=.85+e*.6,p=(et[s*7%z]-.5)*4.6,u=(et[(s*13+1)%z]-.5)*3.4;return[p+(Math.cos(l)*d-p)*g,u+(Math.sin(l)*d-u)*g,l,d,h,e,r]};if(M<84){let s=Math.floor(M/2),e=M%2,[r,h,l]=i(s);a.q.setFromAxisAngle(J.set(0,1,0),-l),a.p.set(r,e?-.2:-.62,h),a.k=e?.2:.3,a.h=(e?.2:.46)/.3/a.k,a.d=(e?.2:.18)/.16/a.k,a.g=e&&s<8?1:0;return}if(M<126){let s=M-84,[e,r,h,l,d,p,u]=i(s),x=[0,8,22][p]+(u+1)%d,[S,A]=i(x),w=Math.hypot(S-e,A-r),V=F((g-.75)*4);a.p.set((e+S)/2,-.5,(r+A)/2),a.q.setFromAxisAngle(J.set(0,1,0),-Math.atan2(A-r,S-e)),a.k=w*.7*V+5e-4,a.h=.04/.3/Math.max(a.k,.01),a.d=.04/.16/Math.max(a.k,.01),a.g=1;return}if(M<153){let s=M-126;a.q.setFromAxisAngle(J.set(0,1,0),v*.3),a.p.set((s%3-1)*.2,-.45+(Math.floor(s/9)-1)*.2,(Math.floor(s/3)%3-1)*.2).applyQuaternion(a.q),a.k=.18,a.h=1/.3,a.d=1/.16,a.g=1;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(S,A,w,V,W,$)=>{a.p.set(S,A,w),a.k=V,a.h=W/.3/V,a.d=$/.16/V},i=G(F(_*1.6)),s=.9*(1-i);if(M<3){M<2?g(M?1:-1,0,0,.14,2.14,.4):g(0,1.02,0,2.14,.14,.4),a.g=.6;return}if(M<39){let S=M-3,A=S<18?-1:1,w=S%18,V=w%3,W=Math.floor(w/3),$=V===2;g(A*(.15+(2-V)*.3+s),-.75+W*.3,.02,.28,.28,.08),a.g=$?.8:0;return}if(M<81){let S=M-39,A=S<21?-1:1,w=S%21;g(A*(1.4+w%3*.32),-.9+Math.floor(w/3)*.32,-.05,.3,.3,.2);return}let e=M-81,r=(et[e]+v*.2)%1,h=(et[(e*7+1)%z]-.5)*1.6,l=(et[(e*11+3)%z]-.5)*1.6,d=-3+r*5.2,p=Math.abs(h)>s-.05,u=p&&d>-.15?-.15-(d+.15)*.7:d,x=F(r*10)*F((1-r)*10)*(p&&d>-.15?F(1-(d+.15)*.8):1);g(h,l,u,.1*x+5e-4,.1*x+5e-4,.1*x+5e-4)},(M,v,a)=>{let _=M%6,g=Math.floor(M/36),i=Math.floor(M/6)%6,s=_>=3&&g>=3&&i>=3,e=v*.22%1,r=s?G(F((e-.08)/.12))*(1-G(F((e-.5)/.3))):0;R.setFromEuler(lt.set(.35,v*.15,0)),j.set((_-2.5)*.42,(g-2.5)*.42,(i-2.5)*.42),r&&j.add(J.copy(j).normalize().multiplyScalar(r*(1.3+et[M]*1.2)).add(B.set(et[M*7%z]-.5,et[M*3%z]-.5,et[M*5%z]-.5).multiplyScalar(r*1.2))),a.p.copy(j).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromEuler(lt.set(et[M]*5*r,et[M*9%z]*5*r,0))),a.k=.38,a.h=1/.3,a.d=1/.16,a.g=s?1-r*.6:0},(M,v,a)=>{if(a.q.identity(),a.g=0,M<55){let h=0,l=M;for(;l>h;)l-=h+1,h++;let d=(l-h/2)*.3,p=l===0||l===h||h===9,u=Math.abs(d)<.16&&h>=3&&h<=6||Math.abs(d)<.16&&h===8;a.p.set(d,1.35-h*.3,u?.14:p?.06:0),a.k=.28,a.h=1/.3,a.d=(u?.2:.08)/.16/.28,a.g=u?0:p?1:.75;return}let _=M-55,g=Math.floor(_/40);if(g>2){a.k=.001;return}let i=(v*.35+g/3)%1,s=_%40/40*q,e=1.5+i*1.8,r=F((1-i)*2)*F(i*8);a.p.set(Math.cos(s)*e,.05+Math.sin(s)*e,-.25),a.q.setFromAxisAngle(C.set(0,0,1),s+Math.PI/2),a.k=q*e/40*.6*r+5e-4,a.h=.06/.3/Math.max(a.k,.01),a.d=.04/.16/Math.max(a.k,.01),a.g=.8*r},(M,v,a)=>{a.g=0;let _=-.9,g=1.9,i=s=>{let e=.15+et[s+100]*.8,r=s*2.39996+.7,h=Math.sqrt(1-e*e),l=(v*.4+et[s+140])%1;return[Math.cos(r)*h,e,Math.sin(r)*h,l]};if(M<180){let s=(M+.5)/180,e=M*2.39996,r=Math.sqrt(1-s*s);C.set(Math.cos(e)*r,s,Math.sin(e)*r),a.p.copy(C).multiplyScalar(g).setY(_+s*g),B.set(-C.z,0,C.x).normalize(),J.crossVectors(C,B),ft(a.q,B,J,C);let h=0;for(let l=0;l<30;l++){let[d,p,u,x]=i(l);x>.82&&(h=Math.max(h,F(1-(1-(d*C.x+p*C.y+u*C.z))/.03)*(1-(x-.82)/.18)))}a.k=.3,a.h=1/.3,a.d=.04/.16/.3,a.g=.04+h;return}if(M<207){let s=M-180;a.q.identity(),a.p.set((s%3-1)*.3,_+.15+Math.floor(s/9)*.3,(Math.floor(s/3)%3-1)*.3),a.k=.26,a.h=1/.3,a.d=1/.16,a.g=Math.floor(s/9)===2?1:.1;return}if(M<237){let[s,e,r,h]=i(M-207),l=3.6-h*1.65;a.q.identity(),a.p.set(s*l,_+e*l,r*l),a.k=.12*F(h*8)+5e-4,a.h=1/.3,a.d=1/.16;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=-2.8+F(_*1.05)*5.6,i=s=>[(s%14-6.5)*.36,(Math.floor(s/14)-4.5)*.36];if(M<140){let[s,e]=i(M);a.p.set(s,e,0),a.k=.34,a.h=1/.3,a.d=.1/.16/.34,a.g=s<g?.06:0;return}if(M<158){let s=M-140,e=Math.floor(et[(s*31+7)%z]*140),[r,h]=i(e),l=F((g-r)*1.6);a.p.set(r+l*.4,h-l*l*1.8,.2+l*.8),a.q.setFromEuler(lt.set(.4+l*3,.5+et[s]*.6,.3+l*2)),a.k=.3*(1-l)+5e-4,a.h=1/.3,a.d=.3/.16/.3,a.g=1;return}if(M<182){let s=M-158;a.p.set(g,-1.85+s*.16,.25),a.k=.06,a.h=.14/.3/.06,a.d=.06/.16/.06,a.g=1;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(s,e,r,h,l,d)=>{a.p.set(s,e,r),a.k=h,a.h=l/.3/h,a.d=d/.16/h},i=G(F(_*1.6));if(M<40){let s=M%20;g(-2.66+s*.28,-.82,M<20?.15:.55,s<20?.27:.001,.03,.38),a.g=s%4===0?.15:.03;return}if(M===40){g(.25,-.5,-.45,.14,.62,.14),a.g=.3;return}if(M===41){g(.25,-.62,1.25,.08,.38,.08);return}if(M<52){let s=M-42,e=i*1.35,r=.1+s*.17;a.q.setFromAxisAngle(B.set(1,0,0),-e),g(.25,-.22+Math.sin(e)*r,-.45+Math.cos(e)*r,.08,.08,.16),a.g=s%2?1:0;return}if(M<68){let s=M-52,e=Math.floor(s/2),r=s%2,h=-.75-e*.88,l=(v*.7+e*.75)%6-3,d=h+(l-h)*i,p=F((d+2.8)*3)*F((2.8-d)*3);r?g(d-.05,-.38,.35,.38*p+5e-4,.18,.34):g(d,-.6,.35,.72*p+5e-4,.22,.4),a.g=r?.2:e%3===0?.7:.08;return}a.k=.001},(M,v,a)=>{a.g=0;let _=(g,i,s,e,r,h)=>{a.p.set(Math.cos(g)*i,Math.sin(g)*i,h),a.q.setFromAxisAngle(C.set(0,0,1),g),a.k=s,a.h=e/.3/s,a.d=r/.16/s};if(M<48){let g=M/48*q;_(g+Math.PI/2,0,0,0,0,0),a.p.set(Math.cos(g)*1.95,Math.sin(g)*1.95,0),a.k=q*1.95/48*.86,a.h=.2/.3/a.k,a.d=.18/.16/a.k,a.g=.1;return}if(M<64){let g=M-48,i=g%4===0;_(g/16*q,i?1.6:1.68,i?.3:.14,.05,.06,.04),a.g=i?.7:0;return}if(M<96){let g=M-64,i=Math.floor(g/8),s=g%8;_(i/4*q+Math.PI/2,.22+s*.16,.15,.4*(1-s/8)+.04,.07,-.02),a.g=i===0?.25:0;return}if(M<110){let g=v*.35%5,i=.9+Math.sin(v*2.4)*Math.exp(-g*1.1)*1.4,s=M-96,e=-1.3+s*.2;_(i,e,.19,.2*(1-Math.abs(e)/1.45)+.04,.06,.16),a.g=e>0?1:.05;return}if(M===110){a.q.identity(),a.p.set(0,0,.22),a.k=.22,a.h=1/.3,a.d=.14/.16/.22,a.g=1;return}a.k=.001},(M,v,a,_)=>{let g=Math.floor(M/24),i=M%24,s=G(F(_*1.5)),e=d=>{let p=Math.sin(d*Math.PI),u=(g-3.5)*.36,x=u+(Math.sin(d*7+g*1.3+v*.4)*.9+Math.sin(d*13+g*2.1)*.4)*p,S=Math.cos(d*9+g+v*.3)*.8*p;return j.set(-2.4+d*4.8,x+(u-x)*s,S*(1-s)).clone()},r=e(i/24),h=e((i+1)/24);B.copy(h).sub(r);let l=B.length();B.normalize(),J.set(0,1,0).addScaledVector(B,-B.y).normalize(),C.crossVectors(B,J),ft(a.q,B,J,C),a.p.copy(r).add(h).multiplyScalar(.5),a.k=l*1.04,a.h=.07/.3/a.k,a.d=.07/.16/a.k,a.g=g===3?1:0},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=G(F(_*1.5)),i=[[-2.4,0],[-1.35,.7],[-1.35,-.7],[-.25,0],[.85,0],[1.9,.7],[1.9,-.7]],s=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[4,6]];if(M<63){let e=Math.floor(M/9),r=M%9,h=e===3,l=h?1+Math.sin(v*3)*.08*(1-g):1;a.p.set(i[e][0]+(r%3-1)*.2*l,i[e][1]+(Math.floor(r/3)-1)*.2*l,0),a.k=.18*l,a.h=1/.3,a.d=.14/.16/a.k,a.g=h?1-g*.5:.08;return}if(M<105){let e=M-63,[r,h]=s[Math.floor(e/6)],l=.22+(e%6+.5)/6*.56,d=i[h][0]-i[r][0],p=i[h][1]-i[r][1];a.p.set(i[r][0]+d*l,i[r][1]+p*l,-.02),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p,d)),a.k=.07,a.h=.03/.3/.07,a.d=.03/.16/.07,a.g=.2;return}if(M<145){let e=M-105,r=(et[e]+v*.07)%1,h=.85*(1-g),l=F(r+h*Math.sin(q*(r+.05))/q),d=e%2?1:2,p=e%2?5:6,u=[[0,d],[d,3],[3,4],[4,p]],x=Math.min(3,Math.floor(l*4)),S=l*4-x,[A,w]=u[x];a.p.set(i[A][0]+(i[w][0]-i[A][0])*S,i[A][1]+(i[w][1]-i[A][1])*S,.12),a.k=.11*F(r*20)*F((1-r)*20)+5e-4,a.h=1/.3,a.d=1/.16,a.g=.4;return}a.k=.001},(M,v,a,_)=>{a.q.setFromAxisAngle(J.set(0,1,0),.3);let g=Math.floor(M/18),i=M%18;if(g>5){a.k=.001;return}let s=3+g*3,e=F(_*1.6*6.5-g),r=i<s*e;a.p.set((g-2.5)*.72+(et[M]-.5)*.03,-1.25+i*.11,(et[M*3%z]-.5)*.03),a.k=r?.52:.001,a.h=.09/.3/.52,a.d=.52/.16/.52,a.g=i%2?1:.65},(M,v,a,_)=>{a.g=0;let g=[2.75,.15,.95],i=(s,e,r,h,l,d,p,u)=>{a.q.setFromAxisAngle(J.set(0,1,0),s),u&&a.q.multiply(Rt.setFromAxisAngle(C.set(0,0,1),u)),a.p.set(e*Math.cos(s),h+r,-e*Math.sin(s)),a.k=l,a.h=d/.3/l,a.d=p/.16/l};if(M===0){a.q.identity(),a.p.set(0,-.2,0),a.k=.12,a.h=3/.3/.12,a.d=.12/.16/.12,a.g=.2;return}if(M<43){let s=M-1,e=Math.floor(s/14),r=s%14,h=1-e*.5;r<12?i(g[e],.22+r%6*.22,(Math.floor(r/6)-.5)*.2,h,.21,.19,.06,0):i(g[e],1.5,r===12?.07:-.07,h,.2,.06,.06,r===12?-.7:.7),a.g=e===1?1:0;return}if(M<85){let s=M-43,e=Math.floor(s/14),r=s%14,h=.3+r*.16,l=g[e];a.q.setFromAxisAngle(J.set(0,1,0),l),a.p.set(Math.cos(l)*h,-1.7,-Math.sin(l)*h),a.k=.2,a.h=.03/.3/.2,a.d=.3/.16/.2,a.g=e===1&&r<_*1.7*14?1:.04;return}a.k=.001},(M,v,a)=>{a.q.identity(),a.g=0;let _=v*.14%1,g=G(F(_/.3))*(1-G(F((_-.86)/.14)));if(M<36){a.p.set((M%6-2.5)*.42,-.75,(Math.floor(M/6)-2.5)*.42),a.k=.38,a.h=.06/.3/.38,a.d=.38/.16/.38,a.g=M%6===0||M%6===5||M<6||M>=30?.25+g*.75:.03;return}let i=[36,53,67,79,95],s=i.findIndex((W,$)=>M>=W&&M<i[$+1]);if(s<0){a.k=.001;return}let e=M-i[s],r=0,h=0,l=.16,d=.12,p=0,u=0;if(s===0)e<15?(r=(e%5-2)*.18,h=Math.floor(e/5)*.14+.28,u=Math.floor(e/5)===2?.6:0):(h=e===15?.15:.06,l=e===15?.05:.3,d=e===15?.14:.04);else if(s===1)e<12?(r=(e%4-1.5)*.18,h=Math.floor(e/4)*.14+.12):(r=e===12?-.15:.15,h=.36,l=.36,d=.05,p=e===12?-.5:.5,u=1);else if(s===2)if(e<9){let W=e/8*q;r=e<8?Math.cos(W)*.15:0,h=.45+(e<8?Math.sin(W)*.15:0),l=d=e<8?.1:.12,u=1}else h=.26-(e-9)*.08,l=d=.1-(e-9)*.025,u=1;else{if(e<12){let W=e/12*q;r=Math.cos(W)*.24,h=.32+Math.sin(W)*.24,l=.12,d=.05,p=W+Math.PI/2}else r=e<14?(e-12.5)*.16:0,h=.32+(e<14?0:(e-14.5)*.16),l=e<14?.45:.04,d=e<14?.04:.45;u=e>=12?.4:0}let x=s*(Math.PI/2)+v*.4,S=2.1-g*.45,A=Math.cos(x)*2.2*(1-g)+(s%2?.62:-.62)*g,w=.1*(1-g)-.72*g,V=Math.sin(x)*1.4*(1-g)+(s<2?.5:-.5)*g;a.p.set(A+r*S,w+h*S,V),a.q.setFromAxisAngle(C.set(0,0,1),p),a.k=l*S,a.h=d/.3/l,a.d=.06/.16/l,a.g=u},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=G(F(_*1.5)),i=[[-2,1.25],[2,1.25],[-2,-1.25],[2,-1.25]],s=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],e=(r,h,l,d,p,u,x)=>{let S=l-r,A=d-h,w=Math.hypot(S,A);a.p.set(r+S*p,h+A*p,-.03),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A,S)),a.k=w/10*.62*u+5e-4,a.h=x/.3/Math.max(a.k,.01),a.d=x/.16/Math.max(a.k,.01)};if(M<36){let r=Math.floor(M/9),h=M%9;a.p.set(i[r][0]+(h%3-1)*.22,i[r][1]+(Math.floor(h/3)-1)*.22,0),a.k=.2,a.h=1/.3,a.d=1/.16,a.g=.08;return}if(M<52){let r=M-36,h=g;a.p.set((r%4-1.5)*.24*h,(Math.floor(r/4)-1.5)*.24*h,.05),a.k=.22*h+5e-4,a.h=1/.3,a.d=1/.16,a.g=1;return}if(M<112){let r=M-52,[h,l]=s[Math.floor(r/10)],d=Math.sin(v*1.3+r)*.12*(1-g);e(i[h][0],i[h][1]+d,i[l][0],i[l][1]-d,(r%10+.5)/10,1-g,.04),a.g=.15;return}if(M<152){let r=M-112,h=Math.floor(r/10);e(i[h][0],i[h][1],0,0,(r%10+.5)/10,g,.06),a.g=.7;return}if(M<192){let r=M-152,h=(et[r]+v*.3)%1,l=r%2===0?g:1-g,d,p,u,x;if(r%2===0){let S=i[r%4];d=S[0],p=S[1],u=0,x=0}else{let[S,A]=s[r%6];d=i[S][0],p=i[S][1],u=i[A][0],x=i[A][1]}a.p.set(d+(u-d)*h,p+(x-p)*h,.06),a.k=.1*l*F(h*10)*F((1-h)*10)+5e-4,a.h=1/.3,a.d=1/.16,a.g=r%2===0?1:.2;return}a.k=.001},(M,v,a,_)=>{let g=G(F(_*1.5)),i=Math.floor(M/20),s=M%20;if(i>3){a.k=.001;return}let e=i%2?1:-1,r=i<2?1:-1,h=(1-g)*.35*e*r,l=e*(.78+(1-g)*.7),d=r*(.78+(1-g)*.45),p=(1-g)*(et[i+9]-.5)*1.2,u,x,S=0,A=.36,w=0;s<16?(u=(s%4-1.5)*.39,x=(Math.floor(s/4)-1.5)*.39):(u=(s%2-.5)*.2,x=(Math.floor((s-16)/2)-.5)*.2,S=.12,A=.18,w=1);let V=Math.cos(h),W=Math.sin(h);a.p.set(l+u*V-x*W,d+u*W+x*V,p+S),a.q.setFromAxisAngle(C.set(0,0,1),h),a.k=A,a.h=1/.3,a.d=(w?.14:.08)/.16/A,a.g=w?1:.04},(()=>{let M=[];for(let v=-4;v<=4;v++)for(let a=-4;a<=4;a++)for(let _=-4;_<=4;_++){let g=Math.hypot(v,a*1.15,_)+Math.abs(Math.sin(v*12.9+a*78.2+_*37.7))*.9;M.push([v,a,_,g])}return M.sort((v,a)=>v[3]-a[3]),(v,a,_,g)=>{let[i,s,e]=M[v],r=20+G(F(g*1.5))*220,h=r-v;R.setFromEuler(lt.set(.3,a*.12,0)),_.p.set(i*.36,s*.36,e*.36).applyQuaternion(R),_.q.copy(R),_.k=.32*F(h)+5e-4,_.h=1/.3,_.d=1/.16,_.g=h>0&&h<18?1-h/18:v<8?.6:0}})(),(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<63){g((M%7-3)*.37,(Math.floor(M/7)-4)*.37,-.06,.35,.35,.03),a.g=.02;return}if(M===63){g(-.3,1.32,.02,1.4,.13,.04),a.g=.3;return}if(M===64){g(.9,1.32,.02,.24,.24,.05),a.g=1;return}if(M<89){let i=M-65,s=Math.floor(i/4),e=i%4,r=.82-s*.42,h=F(_*1.7*6-s);if(e===0)g(-.92,r,.03,.24,.24,.05),a.g=.25;else if(e===1)g(.25-s%3*.12,r,.02,1.5-s%3*.25,.09,.03),a.g=h>.9?.15:0;else{let l=e===3,d=G(h);a.q.setFromAxisAngle(C.set(0,0,1),l?.9:-.75),g(l?-.86:-1,l?r+.03:r-.04,.12,(l?.32:.16)*d+5e-4,.06,.05),a.g=1}return}a.k=.001},(M,v,a)=>{a.q.identity(),a.g=0;let _=(d,p,u,x,S,A)=>{a.p.set(d,p,u),a.k=x,a.h=S/.3/x,a.d=A/.16/x};if(M<4){M<2?_(M?1.42:-1.42,0,0,.08,4.4,.16):_(0,M===2?2.2:-2.2,0,2.92,.08,.16),a.g=.3;return}let g=M-4,i=Math.floor(g/15),s=g%15;if(i>7){a.k=.001;return}let e=i%2===1,r=3+i*5%4,h=-2.1+(v*.45+i*.52)%4.16,l=F((h+2)*4)*F((1.85-h)*4);if(s<14){let d=Math.floor(s/7),p=s%7;_(e?1.1-p*.22:-1.1+p*.22,h+(.5-d)*.2,.05,p<r?.2*l+5e-4:.001,.18,.06)}else a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),_(e?1.2:-1.2,h-.24,.05,.12*l+5e-4,.12,.06);a.g=e?1:.04},(M,v,a,_)=>{if(a.g=0,M<9){a.q.identity(),a.p.set((M%3-1)*.26,(Math.floor(M/3)-1)*.26,0),a.k=.24*(1+Math.sin(v*3)*.04),a.h=1/.3,a.d=1/.16,a.g=1;return}let g=M-9,i=et[g]*q,s=(et[(g*7+3)%z]-.5)*3.2,e=(et[(g*13+5)%z]+v*.2)%1,r=et[(g*17+9)%z]<.15+_*1,h=e>.5;j.set(Math.cos(i)*2.7,s,Math.sin(i)*1.5);let l=h?G((e-.5)*2):1-G(e*2);a.p.copy(j).multiplyScalar(.12+l*.88),a.q.setFromAxisAngle(C.set(0,0,1),(et[g]-.5)*.4);let d=h?r?F(l*6):0:F(l*6);a.k=.22*d+5e-4,a.h=.15/.3/.22,a.d=.06/.16/.22,a.g=h?1:0},(M,v,a)=>{a.q.identity(),a.g=0;let _=[-.55,0],g=[[2,1.15],[2,0],[2,-1.15]],i=(s,e,r,h,l,d)=>{let p=r-s,u=h-e,x=Math.hypot(p,u);a.p.set(s+p*l,e+u*l,-.02),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(u,p)),a.k=x/d*.6,a.h=.05/.3/a.k,a.d=.05/.16/a.k};if(M<27){let s=Math.floor(M/9),e=M%9,r=F(1-(v*.35+s/3)%1*5);a.p.set(g[s][0]+(e%3-1)*.24,g[s][1]+(Math.floor(e/3)-1)*.24,0),a.k=.22,a.h=1/.3,a.d=.16/.16/.22,a.g=.08+r*.8;return}if(M<31){a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+v*.4);let s=M-27;a.p.set(_[0]+(s%2-.5)*.24,_[1]+(Math.floor(s/2)-.5)*.24,.02).sub(J.set(_[0],_[1],.02)).applyQuaternion(a.q).add(J),a.k=.22,a.h=1/.3,a.d=.2/.16/.22,a.g=1;return}if(M<41){i(-2.6,0,_[0]-.25,0,(M-31+.5)/10,10),a.g=.2;return}if(M<71){let s=M-41,e=Math.floor(s/10);i(_[0]+.25,0,g[e][0]-.38,g[e][1],(s%10+.5)/10,10),a.g=.2;return}if(M<101){let s=M-71,e=(v*.35+s/30)%1,r=s%3,h,l;if(e<.45){let d=e/.45;h=-2.6+(_[0]+2.6)*d,l=0}else{let d=(e-.45)/.55;h=_[0]+(g[r][0]-.38-_[0])*d,l=g[r][1]*d}a.p.set(h,l,.08),a.k=.12*F(e*15)*F((1-e)*15)+5e-4,a.h=.09/.3/.12,a.d=.05/.16/.12,a.g=.6;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=1+Math.floor(F(_*1.6)*5.99),i=v*.1,s=e=>{let r=e/6*q+i;return[Math.cos(r)*1.9,Math.sin(r)*1.9]};if(M===0){a.p.set(0,-.2,0),a.k=.8,a.h=.14/.3/.8,a.d=1.4/.16/.8,a.g=.1;return}if(M<7){a.p.set((M-1)%2?.12:-.12,-.11,.42-Math.floor((M-1)/2)*.32),a.k=.3,a.h=.04/.3/.3,a.d=.16/.16/.3,a.g=1;return}if(M<19){let e=Math.floor((M-7)/2),r=(M-7)%2,[h,l]=s(e),d=e<g;a.p.set(h,r?.32:-.08,l),a.k=d?r?.22:.32:.001,a.h=(r?.22:.5)/.3/Math.max(a.k,.01),a.d=(r?.22:.2)/.16/Math.max(a.k,.01),a.g=r?.5:0;return}if(M<67){let e=M-19,r=Math.floor(e/8),h=.22+(e%8+.5)/8*.62,[l,d]=s(r);a.p.set(l*h,-.12,d*h),a.q.setFromAxisAngle(J.set(0,1,0),-Math.atan2(d,l)),a.k=r<g?.12:.001,a.h=.035/.3/Math.max(a.k,.01),a.d=.035/.16/Math.max(a.k,.01),a.g=.5;return}if(M<79){let e=M-67,r=e%6,h=(v*.5+e/12)%1,[l,d]=s(r),u=.22+(e<6?h:1-h)*.62;a.p.set(l*u,-.06,d*u),a.k=r<g?.1:.001,a.h=1/.3,a.d=1/.16,a.g=1;return}a.k=.001},(M,v,a,_)=>{let g=Math.sin(v*.5)*.25;if(R.setFromEuler(lt.set(0,g,0)),a.g=0,M<24){let i=M/24*q;a.p.set(Math.cos(i)*1.62,Math.sin(i)*1.62,0).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/4)),a.k=.36,a.h=1/.3,a.d=.12/.16/.36,a.g=.9;return}if(M<144){let i=M-24,s=Math.sqrt((i+.5)/120)*1.42,e=i*2.39996;a.p.set(Math.cos(e)*s,Math.sin(e)*s,.02).applyQuaternion(R),a.q.copy(R),a.k=.21,a.h=1/.3,a.d=.1/.16/.21,a.g=i%3?.85:1;return}if(M<160){let i=M-144,s=i<6?[-.62,.02,-.15,-.46,i/5]:[-.15,-.46,.78,.56,(i-6)/9],e=s[0]+(s[2]-s[0])*s[4],r=s[1]+(s[3]-s[1])*s[4],h=i<_*1.8*16;a.p.set(e,r,.2).applyQuaternion(R),a.q.copy(R),a.k=h?.2:.001,a.h=1/.3,a.d=.2/.16/.2,a.g=0;return}if(M<208){let i=(M-160)/48*q;a.p.set(Math.cos(i)*1.92,Math.sin(i)*1.92,-.05).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2)),a.k=q*1.92/48*.7,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=.2;return}a.k=.001},(M,v,a)=>{a.q.identity(),a.g=0;let _=v*.12%1,g=G(F(_/.25)),i=1-G(F((_-.9)/.1));if(M<48){let s=M%12,e=Math.floor(M/12),r=s>=7,h=(s-5.5)*.32,l=-.55+(e-1.5)*.32,d=F(g*13-s)*(r?1:i+(1-i)),p=h,u=l,x=0;if(r){let S=G(F((_-.42)/.38)),A=-1.12+(s-7-2)*.32,w=1+(e-1.5)*.32;p=h+(A-h)*S,u=l+(w-l)*S+Math.sin(S*Math.PI)*1,x=Math.sin(S*Math.PI)*.6,a.g=F((_-.3)/.1)*i,a.q.setFromAxisAngle(C.set(0,0,1),Math.sin(S*Math.PI)*.6)}else a.g=.03;a.p.set(p,u,x),a.k=.3*(r?d*i+5e-4:d+5e-4),a.h=1/.3,a.d=.3/.16/.3;return}if(M<72){let s=M-48,e=s/24*q+v*.3;a.p.set(Math.cos(e)*2.6,-.55+Math.sin(e)*.35,Math.sin(e)*1.2-.4),a.k=.07,a.h=1/.3,a.d=1/.16,a.g=.3;return}a.k=.001},(()=>{let M=[];for(let _=-1.45;_<=-.19;_+=.15)for(let g=-.9;g<=.91;g+=.15)for(let i=-.9;i<=.91;i+=.15)Math.hypot(g,i)<=.08+.85*(-.2-_)/1.25&&M.push([g,_,i]);let v=M.slice().sort((_,g)=>_[1]+.55*Math.hypot(_[0],_[2])-(g[1]+.55*Math.hypot(g[0],g[2]))).slice(0,70),a=M.slice().sort((_,g)=>g[1]-_[1]).slice(0,70).map(([_,g,i])=>[_,-g,i]);return(_,g,i)=>{let s=g*.07%1;R.setFromEuler(lt.set(0,g*.15,0)),i.q.copy(R),i.g=0;let e=(h,l,d)=>i.p.set(h,l,d).applyQuaternion(R),r=(h,l,d,p,u,x,S,A)=>{J.set(p-h,u-l,x-d);let w=J.length();e(h+(p-h)*S,l+(u-l)*S,d+(x-d)*S),i.q.setFromUnitVectors(j.set(1,0,0),J.normalize()).premultiply(R),i.k=w*.22,i.h=A/.3/i.k,i.d=A/.16/i.k};if(_<70){let[h,l,d]=a[_];e(h,l,d),i.k=_<(1-s)*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(_<140){let[h,l,d]=v[_-70];e(h,l,d),i.k=_-70<s*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=.85;return}if(_<150){let h=_-140,l=(h/10+g*1.2)%1;e(0,.15-l*1.4,0),i.k=s<.97?.07:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(_<174){let h=_-150,l=h%12/12*q,d=h<12?1.58:-1.58,p=Math.cos(l)*1.05,u=Math.sin(l)*1.05,x=l+q/12;r(p,d,u,Math.cos(x)*1.05,d,Math.sin(x)*1.05,.5,.12),i.k=i.k/.22*.9,i.h=.12/.3/i.k,i.d=.12/.16/i.k,i.g=.35;return}if(_<222){let h=_-174,l=h<24?1:-1,d=h%24,p=Math.floor(d/4)/6*q+q/12;r(0,l*.12,0,Math.cos(p)*1,l*1.55,Math.sin(p)*1,(d%4+.5)/4,.035),i.g=.12;return}i.k=.001}})(),(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<24){g((M%6-2.5)*.36,-.82+Math.floor(M/6)*.36,-.5,.34,.34,.04),a.g=.04;return}if(M<42){let i=M-24;a.q.setFromAxisAngle(j.set(1,0,0),Math.PI/2),g((i%6-2.5)*.36,-1.02,-.36+Math.floor(i/6)*.36,.34,.34,.04),a.g=.02;return}if(M<54){let i=M-42;a.q.setFromAxisAngle(j.set(1,0,0),-.18),g((i%6-2.5)*.36,-.82+Math.floor(i/6)*.36,.48,.34,.34,.04),a.g=.06;return}if(M<56){g(-.72+(M-54)*.36,.62,-.5,.34,.2,.05),a.g=1;return}if(M<80){let i=M-56,s=Math.floor(i/3),e=i%3,r=G(F(1.5+_*1.7*7-s)),h=0,l=-.45+s%2*.06,d=-.36+s*.1,p=(et[s+40]-.5)*4,u=2.6+et[s+50],x=1.2,S=p+(h-p)*r,A=u+(l-u)*r,w=x+(d-x)*r;a.q.setFromAxisAngle(C.set(0,0,1),(1-r)*(et[s+60]-.5)*2.4);let V=F(r*6);e===0?(g(S,A,w,1.7*V+5e-4,1.1,.02),a.g=.18):(j.set(-.2+(e===2?-.15:0),.3-(e-1)*.18,.02).applyQuaternion(a.q),g(S+j.x,A+j.y,w+j.z,(e===1?1:.7)*V+5e-4,.06,.02),a.g=s===Math.floor(1.5+_*1.7*7)-1?1:.5);return}a.k=.001},(M,v,a)=>{a.q.identity(),a.g=0;let _=v*.09%1,g=[-1.9,-.95],i=[1.4,-.55],s=(d,p,u)=>{a.p.set(d,p,u),a.k=.46,a.h=.09/.3/.46,a.d=.46/.16/.46},e=Math.floor(F(_/.4)*6),r=Math.floor(F((_-.65)/.3)*4.999),h=F((_-.96)/.04);if(M<10){s(g[0],g[1]+M*.11,0),M>=10-e&&h<.5&&(a.k=.001),a.g=.15;return}if(M<15){let d=M-10;s(g[0],g[1]+(10-e+d)*.11,0),a.k=d<r&&h<.5?.46:.001,a.g=1;return}if(M<42){let d=M-15,p=F(_/.4)*27;a.p.set(i[0]+(d%3-1)*.3,i[1]-.3+Math.floor(d/9)*.3,(Math.floor(d/3)%3-1)*.3),a.k=d<p&&h<.5?.28:.001,a.h=1/.3,a.d=1/.16,a.g=.12;return}if(M<62){let d=M-42,p=d/20*q,u=d<F((_-.4)/.25)*20&&h<.5;a.p.set(i[0]+Math.cos(p)*.95,i[1]+Math.sin(p)*.95,-.3),a.q.setFromAxisAngle(C.set(0,0,1),p+Math.PI/2),a.k=.22,a.h=.07/.3/.22,a.d=.07/.16/.22,a.g=u?1:.05;return}let l=(d,p)=>[g[0]+(i[0]-g[0])*d,g[1]+.6+(i[1]+.2-(g[1]+.6))*d+Math.sin(d*Math.PI)*(p?1.5:-.7),p?0:.5];if(M<70){let d=M-62,p=_/.4*1.4-d*.06,u=F(p),[x,S,A]=l(u,!0);s(x,S,A),a.q.setFromAxisAngle(j.set(1,0,0),1.2),a.k=p>0&&p<1&&_<.4?.36:.001,a.h=.08/.3/.36,a.d=.36/.16/.36,a.g=.1;return}if(M<75){let d=M-70,p=F((_-.65)/.3*4.999-d),[u,x,S]=l(1-p,!1);s(u,x,S),a.q.setFromAxisAngle(j.set(1,0,0),1.2),a.k=p>0&&p<1?.36:.001,a.h=.08/.3/.36,a.d=.36/.16/.36,a.g=1;return}if(M<99){let d=M-75,p=d<12,u=(d%12+.5)/12,[x,S,A]=l(u,p);a.p.set(x,S,A-.1),a.k=.09,a.h=1/.3,a.d=1/.16,a.g=p?.15:.45;return}a.k=.001},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=G(F(_*1.6)),i=(1-g)*.32*Math.cos(v*.9)+(1-g)*.08,s=[0,1.15],e=h=>[s[0]+h*1.55*Math.cos(i),s[1]+h*1.55*Math.sin(i)],r=(h,l,d,p,u,x)=>{a.p.set(h,l,d),a.k=p,a.h=u/.3/p,a.d=x/.16/p};if(M<6){r((M%3-1)*.34,-1.55+Math.floor(M/3)*.12,0,.32,.1,.6),a.g=.1;return}if(M<14){r(0,-1.32+(M-6)*.31,0,.12,.3,.12),a.g=.05;return}if(M<26){let h=M-14,l=(h-5.5)/6*1.55;a.q.setFromAxisAngle(C.set(0,0,1),i),r(s[0]+l*Math.cos(i),s[1]+l*Math.sin(i),0,.25,.08,.1),a.g=.15;return}if(M<28){r(0,s[1]+.1+(M-26)*.14,.02,.16,.16,.16),a.g=1;return}if(M<36){let h=M-28,l=h<4?-1:1,[d,p]=e(l);r(d,p-.14-h%4*.24,0,.03,.2,.03),a.g=.4;return}if(M<60){let h=M-36,l=h<12?-1:1,d=h%12/12*q,[p,u]=e(l);a.q.setFromAxisAngle(j.set(0,1,0),-d),r(p+Math.cos(d)*.5,u-1.08,Math.sin(d)*.5,.27,.06,.08),a.g=.3;return}if(M<72){let h=M-60,l=h<6?-1:1,d=h%6,[p,u]=e(l);r(p+(d%3-1)*.2,u-.98+Math.floor(d/3)*.2,0,.18,.18,.18),a.g=l>0?1:.05;return}a.k=.001},(M,v,a)=>{let _=Math.floor(M/20),g=M%20;if(_>6){a.k=.001;return}let i=(_-3)*.3+Math.sin(v*.2)*.08,s=Math.sin(i)*2.9,e=2.2-Math.cos(i)*2.9,r=Math.floor(v*.3)%7,h=v*.3%1,l=_===r?F(Math.sin(h*Math.PI)*2.5):0;R.setFromAxisAngle(j.set(0,1,0),-i);let d,p,u,x,S;if(g<12)d=(g%4-1.5)*.25,p=(Math.floor(g/4)-1)*.25,u=x=.23,S=.05;else{let A=g-12,w=Math.floor(A/2),V=A%2?1:-1;w<2?(d=V*.28,p=w?.43:-.43,u=.56,x=.05):(d=w===2?-.59:.59,p=V*.22,u=.05,x=.44),S=.09}a.p.set(d,p+.05*Math.sin(v*.6+_),0).applyQuaternion(R).add(J.set(s,-.1,e)),a.q.copy(R),a.k=u,a.h=x/.3/u,a.d=S/.16/u,a.g=g<12?.04+l*.96:.25+l*.5},(M,v,a,_)=>{a.q.identity(),a.g=0;let g=(l,d,p,u,x,S)=>{a.p.set(l,d,p),a.k=u,a.h=x/.3/u,a.d=S/.16/u},i=G(F(_*3.2))*(1-G(F((_-.42)*4))),s=F((_-.3)*10),e=.5,r=-.75,h=.12+(1-i)*1.9;if(M<35){g((M%5-2)*.37,(Math.floor(M/5)-3)*.37,-.05,.35,.35,.03),a.g=.1;return}if(M<41){let l=M-35;g(-.15-l%2*.12,1-l*.24,0,1.2-l%3*.2,.07,.03),a.g=.15;return}if(M<55){let l=M-41,d=l/14*q;a.q.setFromAxisAngle(C.set(0,0,1),d+Math.PI/2),g(e+Math.cos(d)*.4,r+Math.sin(d)*.4,.02,.18*s+5e-4,.07,.04),a.g=1;return}if(M<60){let l=M-55;g(e+(l===4?0:(l%2-.5)*.2),r+(l===4?0:(Math.floor(l/2)-.5)*.2),.03,(l===4?.16:.13)*s+5e-4,l===4?.16:.13,.04),a.g=1;return}if(M<72){let l=M-60,d=l/12*q;a.q.setFromAxisAngle(C.set(0,0,1),d+Math.PI/2),g(e+Math.cos(d)*.4,r+Math.sin(d)*.4,h+.06,.22,.12,.12),a.g=.2;return}if(M<76){g(e,r,h+.22+(M-72)*.2,.2,.2,.2),a.g=.06;return}if(M<80){let l=M-76;g(e+(l%2-.5)*.2,r+(Math.floor(l/2)-.5)*.2,h+1.08,.2,.2,.2),a.g=.5;return}a.k=.001},(M,v,a)=>{if(a.q.identity(),a.g=0,M<8){a.p.set((M%2-.5)*.24,(Math.floor(M/2)%2-.5)*.24,(Math.floor(M/4)-.5)*.24),a.k=.22*(1+Math.sin(v*2.4)*.06),a.h=1/.3,a.d=1/.16,a.g=1;return}if(M<104){let _=M-8,g=Math.floor(_/24),i=_%24/24*q,s=(v*.28+g/4)%1,e=.45+s*2.5;a.p.set(Math.cos(i)*e,Math.sin(i)*e*.55,Math.sin(i)*e*.35),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(Math.sin(i)*.55,Math.cos(i))+Math.PI/2);let r=Math.sin(s*Math.PI);a.k=(.22+s*.25)*r+5e-4,a.h=.06/.3/.3,a.d=.06/.16/.3,a.g=.15+(1-s)*.75;return}if(M<128){let _=M-104,g=_/24*q+v*.15,i=2+et[_]*.9;a.p.set(Math.cos(g)*i,(et[_+30]-.5)*1.6,Math.sin(g)*i*.5),a.k=.08,a.h=1/.3,a.d=1/.16,a.g=_%4===0?.8:.1;return}a.k=.001},(()=>{let M=[];for(let a=0;a<5;a++)for(let _=0;_<5-a;_++)M.push([-.6+a*.3,(_+.5)*.17]);let v=(a,_)=>_.set(2.1*Math.sin(a),.45*Math.sin(2*a),.9*Math.sin(2*a)*.8);return(a,_,g)=>{let i=_*.45;if(v(i,j),v(i+.01,J),J.sub(j).normalize(),R.setFromUnitVectors(C.set(1,0,0),J),a<35){let s,e,r,h=.16,l=0;if(a<30){let[d,p]=M[a%15],u=a<15?1:-1;s=d,r=p*u,e=p*.3}else s=-.5+(a-30)*.28,e=-.07,r=0,l=1;g.p.set(s,e,r).multiplyScalar(1.3).applyQuaternion(R).add(j),g.q.copy(R),g.k=h*1.3,g.h=.03/.3/g.k,g.d=.16*1.3/.16/g.k,g.g=l?1:.12;return}if(a<95){let s=a-35,e=i-.1-s*.05;v(e,g.p),g.q.identity();let r=1-s/60;g.k=.09*r+5e-4,g.h=1/.3,g.d=1/.16,g.g=r;return}g.k=.001}})(),(M,v,a,_)=>{a.q.identity(),a.g=0;let g=G(F(_*2.4)),i=Math.abs(Math.sin(F(_*2.4-1)*Math.PI*2))*.3*(1-F(_*2.4-1)),s=(1-g)*3.2+(g>=1?i:0),e=-1,r=_*2.4>=1;if(M<81){let h=(M%9-4)*.38,l=(Math.floor(M/9)-4)*.38,d=Math.hypot(h,l),p=v*.5%1;a.p.set(h,e+Math.sin(d*2-v)*.03,l),a.k=.35,a.h=.06/.3/.35,a.d=.35/.16/.35,a.g=r?Math.max(.03,.8*F(1-Math.abs(d-p*1.8)*3)*(1-p)):.03;return}if(R.setFromAxisAngle(j.set(0,1,0),Math.sin(v*.5)*.6),M<93){let h=M-81,l=h/10*q;h<10?(a.p.set(Math.cos(l)*.36,Math.sin(l)*.36,0),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)),a.k=.24,a.h=.14/.3/.24,a.d=.14/.16/.24):(a.p.set(0,0,(h-10.5)*.1),a.q.copy(R),a.k=.2,a.h=1/.3,a.d=.1/.16/.2),a.p.applyQuaternion(R).add(J.set(0,e+1.05+s,0)),a.g=1;return}if(M<97){let h=M-93,l=.2-h*.045;a.p.set(0,e+.62-h*.16+s,0),a.q.copy(R),a.k=l,a.h=.16/.3/l,a.d=l*.6/.16/l,a.g=1;return}a.k=.001},(M,v,a)=>{if(R.setFromEuler(lt.set(0,.5+Math.sin(v*.25)*.35,0)),a.g=0,M<120){let _=M%5,g=Math.floor(M/5)%12,i=Math.floor(M/60),s=1-.015*(.5+.5*Math.sin(v*.7+g*.4))*et[M],e=et[M+7]*q,r=Math.cos(e)*(3+et[M+3]*2),h=(et[M+11]-.5)*5,l=Math.sin(e)*3,d=(_-2)*.29,p=(g-5.5)*.29,u=(i-.5)*.29;a.p.set(r+(d-r)*s,h+(p-h)*s,l+(u-l)*s).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(1,1,0).normalize(),(1-s)*3)),a.k=.27,a.h=1/.3,a.d=1/.16;let x=v*3%18-3;a.g=_===2?.4+.6*F(1-Math.abs(g-x)/2.2):.02;return}if(M<144){let _=M-120,g=_/24*q;a.p.set(Math.cos(g)*1.25,-1.95,Math.sin(g)*1.25).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-g+Math.PI/2)),a.k=.3,a.h=.05/.3/.3,a.d=.1/.16/.3,a.g=.35;return}a.k=.001},(()=>{let M=[];for(let v=0;v<70;v++){let a=1-(v+.5)/35,_=Math.sqrt(1-a*a),g=v*2.39996;M.push([Math.cos(g)*_,a,Math.sin(g)*_])}return(v,a,_,g)=>{R.setFromEuler(lt.set(0,a*.12,0)),_.g=0;let i=G(F(.15+g*1.6)),s=(e,r,h)=>_.p.set(e,r,h).applyQuaternion(R);if(v<70){let[e,r,h]=M[v];s(e*.95,.95+r*.8,h*.95),_.q.copy(R),_.k=.22,_.h=1/.3,_.d=1/.16,_.g=v%9===0?1:.06;return}if(v<76){s(0,-.2+(v-70)*.2,0),_.q.copy(R),_.k=.2,_.h=1/.3,_.d=1/.16,_.g=.1;return}if(v<100){let e=(v-76)/24*q;s(Math.cos(e)*1.5,-.32,Math.sin(e)*1.5),_.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-e+Math.PI/2)),_.k=.36,_.h=.04/.3/.36,_.d=.08/.16/.36,_.g=.2;return}if(v<160){let e=v-100,r=Math.floor(e/10),h=e%10,l=r/6*q+.3,d=(h+.5)/10,p=d<i,u=d*1.7,x=Math.cos(l+d*.6)*u,S=Math.sin(l+d*.6)*u,A=-.38-Math.sqrt(d)*1.2;s(x,A,S),_.q.copy(R),_.k=p?.17*(1-d*.5):.001,_.h=1/.3,_.d=1/.16,_.g=p&&Math.abs(d-i)<.15?1:.35;return}_.k=.001}})(),(M,v,a)=>{R.setFromEuler(lt.set(0,v*.08,0)),a.q.copy(R),a.g=0;let _=(s,e,r)=>a.p.set(s,e,r).applyQuaternion(R),g=[.3,1.5,2.6,3.9,5.1].map((s,e)=>[Math.cos(s)*(1.7+e%2*.35),Math.sin(s)*(1.7+e%2*.35)]);if(M<80){let s=M<8?0:M<24?1:M<48?2:3,e=[0,8,24,48][s],r=[8,16,24,32][s],h=(M-e)/r*q+s*.2,l=.55+s*.55;_(Math.cos(h)*l,-.6,Math.sin(h)*l),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-h+Math.PI/2)),a.k=.3,a.h=.04/.3/.3,a.d=.24/.16/.3,a.g=.04;return}if(M<84){let s=M-80;_((s%2-.5)*.24,-.45,(Math.floor(s/2)-.5)*.24),a.k=.22,a.h=1/.3,a.d=1/.16,a.g=1;return}let i=(s,e)=>{let[r,h]=g[s];return[r*e,-.45+Math.sin(e*Math.PI)*(1+s%3*.25)+e*-.1,h*e]};if(M<144){let s=M-84,e=Math.floor(s/12),r=(s%12+.5)/12,[h,l,d]=i(e,r);_(h,l,d),a.k=.1,a.h=1/.3,a.d=1/.16,a.g=.55;return}if(M<159){let s=M-144,e=s%5,r=(v*.35+e*.2+Math.floor(s/5)*.06)%1,[h,l,d]=i(e,r);_(h,l,d),a.k=.13*Math.sin(r*Math.PI)+5e-4,a.h=1/.3,a.d=1/.16,a.g=1;return}if(M<169){let s=M-159,e=s%5,[r,h]=g[e];_(r,-.5+Math.floor(s/5)*.2,h),a.k=.18,a.h=1/.3,a.d=1/.16,a.g=.6;return}a.k=.001},(()=>{let M=[];for(let a=0;a<18;a++){let _=a*2.39996,g=.6+1.6*Math.sqrt((a+.5)/18);M.push([Math.cos(_)*g,Math.sin(a*1.7)*.9,Math.sin(_)*g*.6])}let v=[];for(let a=0;a<18;a++){let _=M.map((g,i)=>[i,Math.hypot(g[0]-M[a][0],g[1]-M[a][1],g[2]-M[a][2])]).filter(([g])=>g>a).sort((g,i)=>g[1]-i[1]).slice(0,2);for(let[g]of _)v.push([a,g])}return(a,_,g)=>{R.setFromEuler(lt.set(.15,_*.1,0)),g.q.copy(R),g.g=0;let i=Math.floor(_*.8)%18,s=_*.8%1;if(a<18){g.p.set(...M[a]).applyQuaternion(R);let l=a===i?Math.sin(s*Math.PI):0;g.k=.27+l*.1,g.h=1/.3,g.d=1/.16,g.g=(a%4===0?.7:.12)+l*.6;return}let e=a-18,r=v.length;if(e<r*5){let[l,d]=v[Math.floor(e/5)],p=(e%5+.5)/5,u=M[l],x=M[d];J.set(x[0]-u[0],x[1]-u[1],x[2]-u[2]);let S=J.length();g.p.set(u[0]+J.x*p,u[1]+J.y*p,u[2]+J.z*p).applyQuaternion(R),g.q.setFromUnitVectors(j.set(1,0,0),J.normalize()).premultiply(R),g.k=S/5*.6,g.h=.05/.3/g.k,g.d=.05/.16/g.k,g.g=.45;return}let h=e-r*5;if(h<r){let[l,d]=v[h],p=(_*.4+h*.37)%1,u=M[l],x=M[d];g.p.set(u[0]+(x[0]-u[0])*p,u[1]+(x[1]-u[1])*p,u[2]+(x[2]-u[2])*p).applyQuaternion(R),g.k=.12*Math.sin(p*Math.PI)+5e-4,g.h=1/.3,g.d=1/.16,g.g=1;return}g.k=.001}})(),(M,v,a)=>{R.setFromEuler(lt.set(0,.55+Math.sin(v*.2)*.3,0)),a.q.copy(R),a.g=0;let _=(g,i,s,e,r,h)=>{a.p.set(g,i,s).applyQuaternion(R),a.k=e,a.h=r/.3/e,a.d=h/.16/e};if(M<64){let g=Math.floor(M/16),i=M%16,s=i%4,e=Math.floor(i/4),r=(g-1.5)*.85,h=s/4*q+Math.PI/4,l=(v*1.6-g*1.2)%6;_(r+Math.cos(h)*.09,-.95+e*.48+.22,Math.sin(h)*.09,.16,.46,.16),a.g=.04+.9*F(1-Math.abs(e-l)/1.2);return}if(M<68){_((M-64-1.5)*.85,1.05,0,.36,.12,.36),a.g=1;return}if(M<86){let g=M-68;_((g%6-2.5)*.62,1.22,(Math.floor(g/6)-1)*.36,.6,.12,.34),a.g=.08;return}if(M<92){let g=M-86,i=g%3,s=Math.floor(g/3);_((i-1)*1.05,1.36+s*.1,0,1-s*.3,.09,.9-s*.4),a.g=s?.6:.15;return}if(M<110){let g=M-92,i=Math.floor(g/6),s=g%6;_((s-2.5)*(.62+i*.06),-1.08-i*.12,0,.6+i*.06,.11,.9+i*.25),a.g=.05;return}a.k=.001},(()=>{let M=(a,_)=>Math.hypot(a,_-.55)<.62||_>-1.25&&_<.45&&Math.abs(a)<.2+(.45-_)*.13,v=[];for(let a=0;a<12;a++)for(let _=0;_<9;_++){let g=(_-4)*.34,i=(a-5.5)*.34;M(g,i)||v.push([g,i])}return(a,_,g)=>{R.setFromEuler(lt.set(0,Math.sin(_*.3)*.45,0)),g.q.copy(R),g.g=0;let i=(e,r,h)=>g.p.set(e,r,h).applyQuaternion(R);if(a<v.length){let[e,r]=v[a];i(e,r,0),g.k=.32,g.h=1/.3,g.d=.16/.16/.32,g.g=.03;return}let s=a-v.length;if(s<22){let e=s/22*q;if(Math.sin(e)<-.32&&Math.abs(Math.cos(e))<.4){g.k=.001;return}i(Math.cos(e)*.58,.55+Math.sin(e)*.58,.06),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),e+Math.PI/2)),g.k=.18,g.h=.07/.3/.18,g.d=.2/.16/.18,g.g=1;return}if(s<32){let e=s-22,r=e<5?-1:1,h=e%5/4,l=-1.2+h*1.5,d=r*(.22+(.45-l)*.13);i(d,l,.06),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.PI/2-r*.13)),g.k=.34,g.h=.07/.3/.34,g.d=.2/.16/.34,g.g=1;return}if(s<47){let e=s-32,r=(e%3-1)*.3,h=.9-Math.floor(e/3)*.45,l=.5+.5*Math.sin(_*1.8-Math.floor(e/3)*.6);i(r,h,-.55),g.k=.26,g.h=1/.3,g.d=.1/.16/.26,g.g=.35+l*.65;return}g.k=.001}})(),(M,v,a)=>{R.setFromEuler(lt.set(0,-.45+Math.sin(v*.2)*.2,0)),a.q.copy(R),a.g=0;let _=(i,s,e)=>a.p.set(i,s,e).applyQuaternion(R),g=(i,s,e)=>{a.k=i,a.h=s/.3/i,a.d=e/.16/i};if(M<14){let i=M<7?-1:1;_(i*.72,-1.05+M%7*.36,0),g(.18,.34,.24),a.g=.2;return}if(M<19){_((M-16)*.36,1.5,0),g(.34,.18,.24),a.g=.2;return}if(M<37){let i=M-19,s=i%3,e=Math.floor(i/3),r=1.15+Math.sin(v*.6)*.12;Rt.setFromAxisAngle(j.set(0,1,0),r),J.set(.21+s*.42,-1+e*.42,0).applyQuaternion(Rt).add(j.set(-.62,0,0)),_(J.x,J.y,J.z),a.q.copy(R).multiply(Rt),g(.4,.4,.06),a.g=s===2&&e===3?1:.05;return}if(M<46){let i=M-37;_((i%3-1)*.42,-.4+Math.floor(i/3)*.6,-.4),g(.4,.56,.05),a.g=.75+.25*Math.sin(v*1.5+i);return}if(M<86){let i=M-46,s=Math.floor(i/8),e=i%8,r=.45+s*.22,h=(e-3.5)/3.5*r,l=.35+s*.42;_(h,-1.3,l),g(.36*(.6+r*.25),.04,.36),a.g=F(1-s/5)*(.6+.4*Math.sin(v*1.2-s))*F(1.3-Math.abs(h)/r);return}a.k=.001},(M,v,a)=>{if(R.setFromEuler(lt.set(.35+Math.sin(v*.3)*.1,Math.sin(v*.25)*.3,v*.15)),a.g=0,M<160){let _=M%32/32*q,g=Math.floor(M/32)/5*q,i=1.25,s=.38;J.set(Math.cos(_),Math.sin(_),0),a.p.copy(J).multiplyScalar(i+Math.cos(g)*s).add(j.set(0,0,Math.sin(g)*s)).applyQuaternion(R),Rt.setFromAxisAngle(C.set(0,0,1),_),a.q.copy(R).multiply(Rt).multiply(zt.setFromAxisAngle(j.set(0,1,0),-g)),a.k=.27,a.h=.26/.3/.27,a.d=.08/.16/.27,a.g=Math.floor(M%32/4)%2===0&&M%32%8<3?1:.06;return}if(M<208){let _=M-160,g=_/48*q,i=1.82+Math.sin(g*4+v)*.04;a.p.set(Math.cos(g)*i,Math.sin(g)*i,Math.sin(g*4)*.08).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),g+Math.PI/2)),a.k=q*1.82/48*.75,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=.35;return}a.k=.001},(M,v,a)=>{let _=Math.sin(v*.7)*.12;R.setFromEuler(lt.set(0,Math.sin(v*.25)*.5,_)),a.g=0;let g=(s,e,r)=>a.p.set(s,e+.2,r).applyQuaternion(R),i=(s,e,r,h,l)=>{g((s+r)/2,(e+h)/2,0),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s))),a.k=Math.hypot(r-s,h-e)*1.08,a.h=l/.3/a.k,a.d=l/.16/a.k};if(M<14){let s=2.2-M*.14;i(0,s,0,s-.12,.03),a.g=.25;return}if(M<16){let s=(M-14)*Math.PI,e=.12;i(Math.cos(s)*e,.32+Math.sin(s)*e,Math.cos(s+Math.PI)*e,.32+Math.sin(s+Math.PI)*e,.09),a.g=.85;return}if(M<26){let s=M-16,e=.2-s*.13;i(0,e,0,e-.13,.15),a.g=.85;return}if(M<44){let s=M-26,e=Math.PI+s/18*Math.PI*1.15,r=Math.PI+(s+1)/18*Math.PI*1.15,h=.62,l=.62,d=-1.1;i(l+Math.cos(e)*h,d+Math.sin(e)*h,l+Math.cos(r)*h,d+Math.sin(r)*h,.15-s*.004),a.g=.85;return}if(M<47){let s=M-44,e=1.24+Math.cos(.15*Math.PI)*0,r=[1.3,-.62];i(r[0]-.05*s,r[1]-.06-s*.06,r[0]-.13-.05*s,r[1]-.2-s*.06,.08),a.g=.85;return}if(M<62){let s=M-47,e=s%5,r=Math.floor(s/5),h=Math.sin(v*.9)*.04;Rt.setFromAxisAngle(C.set(0,0,1),.3),J.set((e-2)*.27,(r-1)*.27+h,0).applyQuaternion(Rt).add(j.set(1.05,-.4,.1)),a.p.copy(J).applyQuaternion(R),a.q.copy(R).multiply(Rt),a.k=.26,a.h=1/.3,a.d=.16/.16/.26,a.g=.03;return}if(M<68){let s=M-62,e=s<3?-1:1,r=(s%3+.5)/3,h=Math.sin(v*.9)*.04;Rt.setFromAxisAngle(C.set(0,0,1),.3),J.set(e*.68*(1-r),.38-r*.42+h,.1).applyQuaternion(Rt).add(j.set(1.05,-.4,.1)),a.p.copy(J).applyQuaternion(R),a.q.copy(R).multiply(Rt).multiply(zt.setFromAxisAngle(C.set(0,0,1),e*.55)),a.k=.27,a.h=.06/.3/.27,a.d=.08/.16/.27,a.g=1;return}a.k=.001},(()=>{let M=[[-.3,1.75],[.12,1.05],[-.22,.4],[.26,-.25],[-.06,-.9],[.3,-1.75]],v=a=>{for(let _=0;_<M.length-1;_++){let[g,i]=M[_],[s,e]=M[_+1];if(a<=i&&a>=e)return g+(s-g)*(i-a)/(i-e)}return a>0?M[0][0]:M[M.length-1][0]};return(a,_,g)=>{R.setFromEuler(lt.set(0,Math.sin(_*.3)*.4,0)),g.q.copy(R),g.g=0;let i=(e,r,h)=>g.p.set(e,r,h).applyQuaternion(R),s=.07+.04*Math.sin(_*.8);if(a<120){let e=a%10,r=Math.floor(a/10),h=(e-4.5)*.3,l=(r-5.5)*.28,d=v(l);if(Math.abs(h-d)<.1){g.k=.001;return}i(h+(h<d?-s:s),l,0),g.k=.28,g.h=.26/.3/.28,g.d=.16/.16/.28,g.g=.03;return}if(a<150){let e=a-120,r=1.6-e/30*3.2,h=r-3.2/30,l=v(r),d=v(h);i((l+d)/2,(r+h)/2,.02),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-r,d-l))),g.k=Math.hypot(d-l,h-r)*1.05,g.h=.07/.3/g.k,g.d=.18/.16/g.k,g.g=.6+.4*Math.sin(_*2-e*.3);return}g.k=.001}})(),(M,v,a)=>{R.setFromEuler(lt.set(.05,-.35+Math.sin(v*.25)*.3,0)),a.q.copy(R),a.g=0;let _=(g,i,s)=>a.p.set(g,i,s).applyQuaternion(R);if(M<36){let g=M%6,i=Math.floor(M/6),s=(g-2.5)*.48,e=(i-2.5)*.48;if(Math.hypot(s,e)<.62){a.k=.001;return}_(s,e,0),a.k=.46,a.h=1/.3,a.d=.3/.16/.46,a.g=.03;return}if(M<60){let g=M-36,i=g/24*q+v*.5;_(Math.cos(i)*.5,Math.sin(i)*.5,.12),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2)),a.k=.14,a.h=.1/.3/.14,a.d=.14/.16/.14,a.g=g%6===0?.35:1;return}if(M<64){let g=(M-60)/4*q+v*.5;_(Math.cos(g)*.2,Math.sin(g)*.2,.16),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),g)),a.k=.36,a.h=.06/.3/.36,a.d=.08/.16/.36,a.g=1;return}if(M<76){let g=M-64,i=g<6?-1:1,s=.5+.5*Math.sin(v*.8);_(i*(1.45+s*.35),(g%6-2.5)*.4,-.02),a.k=.5,a.h=.12/.3/.5,a.d=.12/.16/.5,a.g=.85;return}if(M<104){let g=M-76,i=Math.floor(g/7),s=g%7/6,e=1.44,r,h,l,d;i<2?(r=(s-.5)*2*e,h=(i?1:-1)*1.56,l=.48,d=.18):(r=(i===2?-1:1)*1.56,h=(s-.5)*2*e,l=.18,d=.48),_(r,h,-.05),a.k=l,a.h=d/.3/l,a.d=.42/.16/l,a.g=.12;return}a.k=.001},(M,v,a)=>{R.setFromEuler(lt.set(.32,v*.2,0)),a.g=0;let _=.95,g=30;if(M<180){let s=M%g,e=Math.floor(M/g),r=s/g*q,h=-1.15+e*.38,l=e===5?_*.82:_;a.p.set(Math.cos(r)*l,h,Math.sin(r)*l).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-r+Math.PI/2)),a.k=q*l/g*.34,a.h=.37/.3/a.k,a.d=.05/.16/a.k,a.g=e===0||e===5?.3:.06;return}let i=.12+.18*(.5+.5*Math.sin(v*.9));if(M<204){let s=(M-180)/24*q;a.p.set(Math.cos(s)*_*.9,1+i,Math.sin(s)*_*.9).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-s+Math.PI/2)),a.k=q*_*.9/24*1.02,a.h=.16/.3/a.k,a.d=.14/.16/a.k,a.g=1;return}if(M<213){let s=M-204,e=s%3,r=Math.floor(s/3);a.p.set((e-1)*.5,1.1+i,(r-1)*.5).applyQuaternion(R),a.q.copy(R),a.k=.5,a.h=.05/.3/.5,a.d=.5/.16/.5,a.g=.9;return}if(M<217){let s=(M-213)/4*q;a.p.set(Math.cos(s)*.08,1.24+i,Math.sin(s)*.08).applyQuaternion(R),a.q.copy(R),a.k=.16,a.h=.16/.3/.16,a.d=.16/.16/.16,a.g=1;return}a.k=.001},(M,v,a)=>{R.setFromEuler(lt.set(.12,-.3+Math.sin(v*.25)*.3,.04)),a.g=0;let _=1.35*(.78+.22*Math.sin(v*.6)),g=(i,s,e)=>a.p.set(i,s,e).applyQuaternion(R);if(M<64){let i=M<32?1:-1,s=M%32,e=s%4,r=Math.floor(s/4)/8*q+i*v*.6;g((e-1.5)*.56,i*(_+.16)+Math.cos(r)*.18,Math.sin(r)*.18),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(1,0,0),r)),a.k=.55,a.h=.06/.3/.55,a.d=.16/.16/.55,a.g=.1;return}if(M<68){let i=M-64,s=i<2?1:-1,e=i%2?1:-1;g(e*1.18,s*(_+.16),0),a.q.copy(R),a.k=.1,a.h=.46/.3/.1,a.d=.46/.16/.1,a.g=1;return}if(M<116){let i=M-68,s=i%6,e=Math.floor(i/6),r=2*_/8;g((s-2.5)*.37,(e-3.5)*r,0),a.q.copy(R),a.k=.36,a.h=r*.96/.3/.36,a.d=.03/.16/.36,a.g=.03;return}if(M<123){let i=M-116,s=[1.7,1.5,1.8,1.3,1.6,1.1,.6],e=s[i],r=2*_/8;g(-1+e/2,(3-i)*r,.04),a.q.copy(R),a.k=e,a.h=.05/.3/e,a.d=.03/.16/e,a.g=i===6?1:.75;return}a.k=.001},(()=>{let M=[[0,1.35,0]],v=[];for(let a=0;a<4;a++)M.push([(a-1.5)*1.05,.25,0]),v.push([0,1+a]);for(let a=0;a<4;a++)for(let _=0;_<3;_++)M.push([(a-1.5)*1.05+(_-1)*.34,-.95,(_-1)*.12]),v.push([1+a,5+a*3+_]);return(a,_,g)=>{if(R.setFromEuler(lt.set(.08,Math.sin(_*.25)*.5,0)),g.q.copy(R),g.g=0,a<M.length){let[s,e,r]=M[a],h=a===0?0:a<5?1:2,l=[.42,.3,.2][h];g.p.set(s,e,r).applyQuaternion(R),g.k=l,g.h=1/.3,g.d=1/.16,g.g=h===0?1:h===1?.12:.2+.6*Math.max(0,Math.sin(_*1.4-2.2-a%3*.3));return}let i=a-M.length;if(i<v.length*2){let[s,e]=v[i%v.length],r=M[s],h=M[e],l=h[0]-r[0],d=h[1]-r[1],p=Math.hypot(l,d);if(i<v.length)g.p.set((r[0]+h[0])/2,(r[1]+h[1])/2,(r[2]+h[2])/2).applyQuaternion(R),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.atan2(d,l))),g.k=p,g.h=.035/.3/p,g.d=.035/.16/p,g.g=.3;else{let u=(_*.45+(e<5?0:.5))%1;g.p.set(r[0]+l*u,r[1]+d*u,r[2]+(h[2]-r[2])*u).applyQuaternion(R),g.k=.09,g.h=1/.3,g.d=1/.16,g.g=1}return}g.k=.001}})(),(M,v,a,_)=>{let g=Math.floor(M/60),i=M%60,s=i%10,e=Math.floor(i/10),r=.55+.3*G(F(_*1.8+.1));Rt.setFromAxisAngle(J.set(0,1,0),v*.12*(g%2?-1:1)+g*.5),R.setFromAxisAngle(B.set(1,0,0),.5),a.p.set((s-4.5)*.33,0,(e-2.5)*.33).applyQuaternion(Rt),a.p.y+=(1.5-g)*r+Math.sin(v*.8+et[M]*6)*.02,a.p.applyQuaternion(R),a.q.copy(R).multiply(Rt),a.k=.29,a.h=.045/.3/.29,a.d=.29/.16/.29;let h=Math.max(0,Math.sin(v*.9+g*1.3-et[M]*.6));a.g=(s===0||s===9||e===0||e===5?.25:0)+h*h*h*.85},(()=>{let _=(r,h,l,d)=>{r.k=h,r.h=l/.3/h,r.d=d/.16/h},g=(r,h,l,d,p,u,x)=>{r.p.set((h+d)/2,(l+p)/2,x),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p-l,d-h)),_(r,Math.hypot(d-h,p-l)+u,u,u)},i=[[[0,1.33,2.4,.24,.05],[-.95,1.33,.32,.1,1]],[[0,.62,2.4,.95,.3],[-.4,.75,1.2,.1,.95]],[[-.1,0,2.2,.06,.12],[-.2,-.12,2,.06,.12],[-.5,-.24,1.4,.06,.12]],[[-.85,-.47,.7,.2,.6]],[[-.82,-.95,.72,.6,.15],[0,-.95,.72,.6,.15],[.82,-.95,.72,.6,.15]],[[0,-1.47,2.4,.16,.05]]],s=[];i.forEach((r,h)=>r.forEach(l=>s.push([h,...l])));let e=i.map(r=>[r.reduce((h,l)=>h+l[0],0)/r.length,r.reduce((h,l)=>h+l[1],0)/r.length]);return(r,h,l)=>{let d=h/10%1;R.setFromEuler(lt.set(.06,-.25+Math.sin(h*.2)*.12,0)),l.q.identity(),l.g=0;let p=s.length;if(r<2*p){let[u,x,S,A,w,V]=s[r%p],[W,$]=e[u],tt=r>=p,st=-1.75+(x-W)*.28,ct=1.15-u*.47+(S-$)*.28;if(tt)l.p.set(st,ct,.02),_(l,A*.28,w*.28,.03),l.g=.04;else{let pt=G(F((d-.08-u*.1)/.09))*(1-G(F((d-.9)/.07)));if(pt<.005){l.k=.001;return}let vt=.28+.72*pt;l.p.set(st+(.6+x-st)*pt,ct+(S-ct)*pt,.06+Math.sin(pt*Math.PI)*.7),_(l,A*vt,w*vt,.05),l.g=pt<.98?Math.max(V,.6):V}}else if(r===2*p)l.p.set(.6,0,-.03),_(l,2.65,3.3,.06);else if(r===2*p+1)l.p.set(-1.75,-.02,-.03),_(l,.95,3.1,.06);else if(r===2*p+2){let u=d>.7&&d<.9?.5+.5*Math.sin((d-.7)*40):0;l.p.set(.6+.95,1.85,.03),_(l,.6,.2,.06),l.g=.25+u*.75}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let v=[{x:-2.05,y:-1.35,w:1.25,h:.74,mx:-.2,my:0,ms:.3,lines:[[.25,.1,.45],[.25,-.08,.35]]},{x:2.1,y:-.25,w:1.05,h:1.45,mx:0,my:.3,ms:.36,lines:[[0,-.28,.6],[0,-.45,.45]]},{x:-1.85,y:1.45,w:1.55,h:.88,mx:-.24,my:.02,ms:.32,lines:[[.3,.12,.55],[.3,-.06,.45]]}],a=(_,g,i,s,e)=>{if(_<g){let d=_/g*q;return e.set(Math.cos(d)*s,Math.sin(d)*s,0),d+Math.PI/2}let r=_-g,h=r<i?-1:1,l=(r%i+.5)/i;return e.set(h*.42*s*(1-l),s*(-.28+.62*l),0),Math.atan2(.62,-h*.42)};return(_,g,i)=>{let s=g/8.5%1,e=Math.sin(g*.25)*.18;R.setFromEuler(lt.set(.05,e,0));let r=G(F((s-.9)/.08)),h=(d,p,u)=>{i.k=d,i.h=p/.3/d,i.d=u/.16/d};i.g=0;let l=0;if(_<28){l=a(_,20,4,.78,B),B.y+=.1,B.z=.35;let d=G(F(s/.22-et[_]*.35))*(1-r);J.set((et[_]-.5)*7,(et[(_+7)%z]-.5)*5,-2-et[(_+3)%z]*2),i.p.copy(J).lerp(B,d),h(_<20?.27:.25,.13,.1),i.g=1}else if(_<82){let d=_-28,p=v[Math.floor(d/18)],u=d%18,x=G(F((s-.22)/.12))*(1-r);if(x<.01){i.k=.001;return}if(u===0)i.p.set(p.x,p.y,-.25),h(p.w*x,p.h*x,.06);else if(u<3){let[S,A,w]=p.lines[u-1];i.p.set(p.x+S*p.w,p.y+A*p.h-(p.h>1,0),-.19),h(w*p.w*x,.06,.05),i.g=.15}else{let S=u-3;l=a(S,11,2,p.ms,B),B.x+=p.x+p.mx*p.w,B.y+=p.y+p.my*p.h,B.z=-.17;let A=S<11?Math.round(S*20/11):20+(S-11)*2;a(A,20,4,.78,J),J.y+=.1,J.z=.35;let w=G(F((s-.36)/.2-et[_]*.2));if(w<.01){i.k=.001;return}i.p.copy(J).lerp(B,w),i.p.z+=Math.sin(w*Math.PI)*.6;let V=S<11?q*p.ms/11*.9:p.ms*.36;h((S<11?.27:.25)+(V-(S<11?.27:.25))*w,.13-.055*w,.07),i.g=1}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.setFromAxisAngle(C.set(0,0,1),l).premultiply(R)}})(),(()=>{let _=[[.45,0],[1.1,.35],[1.75,0],[1.1,-.4]],g=-.95,i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r,h,l,d,p,u)=>{e.p.set((r+l)/2,(h+d)/2,u),e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-h,l-r)),i(e,Math.hypot(l-r,d-h)+p,p,p)};return(e,r,h)=>{let l=r/9.5%1,d=G(F((l-.42)/.06))*(1-G(F((l-.92)/.06)));if(h.q.identity(),h.g=0,e<10)if(e===0)h.p.set(-1.25,.05,0),i(h,1.35,1.8,.06);else if(e===1)h.p.set(-1.25,.05+.72,.04),i(h,1.35,.16,.08),h.g=.85;else if(e<7){let p=[.9,.7,.95,.6,.8][e-2];h.p.set(-1.25-.5+p/2,.05+.42-(e-2)*.17,.04),i(h,p,.05,.05),h.g=.08}else if(e===7)h.p.set(-1.25+.2,.05-.6,.04),i(h,.7,.09,.06),h.g=.15+d*.85;else{let p=G(F((l-.46)/.05))*(1-G(F((l-.92)/.06)));if(p<.01){h.k=.001;return}e===8?s(h,-1.25-.45,.05-.6,-1.25-.33,.05-.72,.05*p,.08):s(h,-1.25-.33,.05-.72,-1.25-.1,.05-.42,.05*p,.08),h.g=1}else if(e<50){let p=e-10,u=Math.floor(p/10),x=p%10,[S,A]=_[u];B.set(S,g+x*.085,A),J.set(-1.25+(et[e]-.5)*.5,.05+(et[(e+5)%z]-.5)*.6,.05);let w=G(F((l-.12-(u*10+9-x)*.006)/.14)),V=u===0?G(F((l-.56-x*.012)/.16)):0,W=G(F((l-.9-et[e]*.04)/.06)),$=w*(1-V),tt=$;W>0&&($=(u===0?0:1)*(1-W),tt=$),h.p.copy(B).lerp(J,$),h.p.y+=Math.sin($*Math.PI)*.9;let st=1-G(F((tt-.85)/.15))*.999;h.q.setFromAxisAngle(J.set(0,1,0),et[e]*.6),i(h,.46*st+.001,.07,.46),h.g=1}else{h.k=.001;return}}})(),(()=>{let M=[[-2.3,1.15],[-2.3,0],[-2.3,-1.15]],v=1.6,a=-.15,_=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},g=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),_(i,Math.hypot(r-s,h-e)+l,l,l)};return(i,s,e)=>{if(R.setFromEuler(lt.set(.08,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<15){let r=Math.floor(i/5),h=i%5,[l,d]=M[r],p=Math.sin(s*.8+r*2)*.05;e.p.set(l,d+p,0),r<2?h===0?(_(e,1,.63,.04),e.g=r?.3:.08):h===1?(e.p.y+=.18,e.p.z+=.03,_(e,1,.1,.04),e.g=.02):h===2?(e.p.x-=.27,e.p.z+=.03,_(e,.17,.13,.04),e.g=1):h===3?(e.p.y-=.17,e.p.z+=.03,_(e,.6,.05,.03),e.g=.5):r===1?(e.p.x+=.33,e.p.y-=.17,e.p.z+=.03,_(e,.16,.1,.03),e.g=1):e.k=.001:h===0?_(e,.48,.9,.05):h===1?(e.p.z+=.03,_(e,.4,.74,.03),e.g=.25+.15*Math.sin(s*2)):h===2?(e.p.z+=.06,_(e,.2,.2,.03),e.g=1):e.k=.001}else if(i<75){let r=i-15,h=Math.floor(r/20),l=r%20,[d,p]=M[h],u=(s*.3+l/20+h*.17)%1,x=d+.6,S=v-.75;e.p.set(x+(S-x)*u,p+(a-p)*G(u),.05+Math.sin(u*Math.PI)*.3),_(e,.1,.1,.1),e.g=.95,e.k*=.2+.8*Math.sin(u*Math.PI)}else if(i<85){let r=i-75,h=.65+.2*Math.sin(s*1.8);r===0?(e.p.set(v,a-.78,0),_(e,1.75,.1,.5)):r===1?(e.p.set(v,a-.66,0),_(e,1.55,.1,.45)):r<6?(e.p.set(v-.6+(r-2)*.4,a-.1,0),_(e,.15,1,.15),e.g=h):r===6?(e.p.set(v,a+.46,0),_(e,1.7,.12,.45)):r===7?(g(e,v-.85,a+.55,v,a+.95,.09,0),e.g=1):r===8?(g(e,v,a+.95,v+.85,a+.55,.09,0),e.g=1):(e.p.set(v,a+.68,.1),_(e,.18,.12,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let M=[[-2.35,1.3],[2.35,1.3],[-2.35,-1.3],[2.35,-1.3]],v=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g},a=(_,g,i,s,e,r,h)=>{_.p.set((g+s)/2,(i+e)/2,h),_.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(e-i,s-g)),v(_,Math.hypot(s-g,e-i)+r,r,r)};return(_,g,i)=>{if(R.setFromEuler(lt.set(.1,Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,_<6)_===0?(i.p.set(0,0,0),v(i,1.7,1.2,.06)):_===1?(i.p.set(0,.48,.04),v(i,1.7,.14,.06),i.g=.9):_===2?(i.p.set(-.38,.02,.05),v(i,.75,.6,.05),i.g=.3):(i.p.set(.42,.18-(_-3)*.17,.05),v(i,.6-(_-3)*.1,.06,.05),i.g=.12);else if(_<26){let s=_-6,e=Math.floor(s/5),r=s%5,[h,l]=M[e],d=Math.sin(g*.8+e*1.7)*.05;i.p.set(h,l+d,0),e===0?r===0?(v(i,.95,.6,.04),i.g=.15):r===1?(i.p.x-=.25,i.p.z+=.03,v(i,.16,.12,.04),i.g=1):r===2?(i.p.y-=.16,i.p.z+=.03,v(i,.6,.05,.03),i.g=.5):i.k=.001:e===1?r===0?(v(i,.9,.6,.05),i.g=.1):r<4?(i.p.x+=(r-2)*.22,i.p.z+=.04,v(i,.1,.1,.05),i.g=r-1===Math.floor(g*2.5)%3?1:.4):a(i,h-.25,l+d-.3,h-.38,l+d-.48,.09,0):e===2?r===0?(v(i,.9,.58,.05),i.g=.1):r<3?(a(i,h+(r===1?-1:1)*.42,l+d+.25,h,l+d-.02,.06,.04),i.g=.9):i.k=.001:r===0?(i.p.x-=.12,v(i,.65,.45,.35),i.g=.12):r===1?(i.p.x+=.37,i.p.y-=.06,v(i,.3,.33,.33),i.g=.5):r<4?(i.p.x+=r===2?-.28:.35,i.p.y-=.28,i.p.z+=.18,v(i,.16,.16,.06),i.g=.9):i.k=.001}else if(_<98){let s=_-26,e=Math.floor(s/18),r=s%18,[h,l]=M[e],d=Math.sign(h)*.85,p=Math.sign(l)*.35,u=h-Math.sign(h)*.55,x=l-Math.sign(l)*.1;if(r<10){let S=(r+.5)/10;i.p.set(d+(u-d)*S,p+(x-p)*S,0),v(i,.07,.03,.03),i.g=.15}else{let S=r<14?1:-1,A=(g*.35+r%4/4+e*.13)%1,w=S>0?A:1-A;i.p.set(d+(u-d)*w,p+(x-p)*w,.04),v(i,.11,.11,.11),i.g=1,i.k*=.3+.7*Math.sin(A*Math.PI)}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let _=[[-.485,.395],[.955,.395],[-.485,-.555],[.955,-.555]],g=1.33,i=.85,s=(r,h,l,d)=>{r.k=h,r.h=l/.3/h,r.d=d/.16/h},e=[.1,.25,.2,.42,.38,.55,.5,.7,.66,.85,.92];return(r,h,l)=>{let d=h/12%1,p=G(F((d-.9)/.07));R.setFromEuler(lt.set(.12,-.25+Math.sin(h*.2)*.12,0)),l.q.identity(),l.g=0;let u=A=>{let w=1-G(F((d-.06-A*.07)/.16));return[_[A][0],_[A][1]+w*.9+p*.3,w*1.6+p*1.2,(1-w*.3)*(1-p)]},x=A=>G(F((d-.32-A*.07)/.2)),S=(A,w,V,W,$,tt)=>{let[st,ct,pt,vt]=u(A);l.p.set(st+w*vt,ct+V*vt,.05+tt+pt),s(l,W*vt+.001,$*vt+.001,.03)};if(r===0)l.p.set(0,0,-.04),s(l,3.4,2.1,.06);else if(r===1)l.p.set(-3.4/2+.25,0,.01),s(l,.42,2.1-.1,.04),l.g=.05;else if(r<6){let A=r-2;l.p.set(-3.4/2+.25,.45-A*.24,.04),s(l,.26,.07,.03),l.g=A===Math.floor(h*.5)%4?.9:.15}else if(r===6)l.p.set(.25,2.1/2-.09,.01),s(l,3.4-.55,.1,.04),l.g=.05;else if(r===7)l.p.set(-3.4/2+.25,2.1/2-.16,.04),s(l,.16,.16,.04),l.g=1;else if(r<12){let[A,w,V,W]=u(r-8);l.p.set(A,w,.02+V),s(l,g*W+.001,i*W+.001,.04),l.g=.04}else if(r<17){let A=r-12,w=x(0);S(0,-.12-(1-w)*.3,.3-A*.15,(.8-A%2*.2)*w,.05,0),l.g=.15}else if(r<22){let A=r-17,w=x(0);S(0,.5,.3-A*.15,.1*w,.08,0),l.g=A%2?.2:1}else if(r<32){let A=r-22,w=F(x(1)*10-A),[V,W,$,tt]=u(1);if(w<=0){l.k=.001;return}let st=-.55+A*.11,ct=-.3+e[A]*.6,pt=st+.11*w,vt=ct+(e[A+1]-e[A])*.6*w;l.p.set(V+(st+pt)/2*tt,W+(ct+vt)/2*tt,.08+$),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(vt-ct,pt-st)),s(l,(Math.hypot(pt-st,vt-ct)+.04)*tt,.045*tt,.045),l.g=1}else if(r<36){let A=r-32;S(1,0,-.3+A*.2,1.15,.012,-.01),l.g=.05}else if(r<42){let A=r-36,w=(.2+A*37%5*.11)*x(2);S(2,-.5+A*.2,-.32+w/2,.12,w,0),l.g=A===3?.9:.25}else if(r<46){let A=r-42,w=x(3),V=-.55+A*.2,W=(.35+A%2*.1)*w;S(3,V+W/2,.27-A*.15,W,.08,0),l.g=.3}else if(r<48){let A=r-46,w=G(F((d-.62)/.06)),[V,W,$,tt]=u(3);if(w<=0){l.k=.001;return}let st=A===0?[.34,-.25,.42,-.33]:[.42,-.33,.58,-.12];l.p.set(V+(st[0]+st[2])/2*tt,W+(st[1]+st[3])/2*tt,.09+$),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(st[3]-st[1],st[2]-st[0])),s(l,(Math.hypot(st[2]-st[0],st[3]-st[1])+.06)*tt*w,.06*tt,.05),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let v=[-2.1,-.7],a=[2.1,.7],_=44,g=[.17,.33,.5,.67,.83],i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r)=>r.set(v[0]+(a[0]-v[0])*e,v[1]+(a[1]-v[1])*e+.55*Math.sin(e*Math.PI*3),0);return(e,r,h)=>{let l=r/11%1,d=G(F((l-.92)/.06)),p=G(F((l-.45)/.3))*(1-d);if(R.setFromEuler(lt.set(.35,Math.sin(r*.2)*.12,0)),h.q.identity(),h.g=0,e<3){let u=[[0,0,.5,.92,.1,.05],[0,.04,.38,.66,.11,.3],[0,-.38,.12,.05,.11,.9]][e];h.p.set(v[0]-.45+u[0],v[1]+u[1],u[4]-.05),i(h,u[2],u[3],.06),h.g=u[5]}else if(e<6||e>=93&&e<96)h.p.set(a[0]+.45,a[1],0),h.q.setFromAxisAngle(C.set(0,0,1),(e<6?e-3:e-90)*(Math.PI/12)),i(h,.56,.56,.1),h.g=.6+.4*G(F((l-.72)/.06))*(1-d);else if(e<6+_){let u=e-6;s(u/_,B),s((u+1)/_,J),h.p.copy(B).add(J).multiplyScalar(.5),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(J.y-B.y,J.x-B.x)),i(h,B.distanceTo(J)*.62,.085,.085),h.g=.12*(1-p*.5)}else if(e<6+_+10){let u=e-6-_,x=Math.floor(u/2),S=x===2;s(g[x],h.p),h.p.z=.04,h.q.setFromAxisAngle(C.set(0,0,1),u%2*(Math.PI/4));let A=S?F((l-.12)/.05)*(1-F((l-.55)/.08)):0,w=1+A*.5*Math.abs(Math.sin(r*4));i(h,.22*w,.22*w,.1),h.g=S?.2+A*.8:.15}else if(e<6+_+10+30){let u=e-6-_-10,x=u/30,S=(u+1)/30,A=F(p*30-u);if(A<=0){h.k=.001;return}let w=0,V=.95,W=v[0]+(a[0]-v[0])*x,$=v[1]+(a[1]-v[1])*x+V,tt=v[0]+(a[0]-v[0])*(x+(S-x)*A),st=v[1]+(a[1]-v[1])*(x+(S-x)*A)+V,ct=Math.sin(x*Math.PI);h.p.set((W+tt)/2+w,($+st)/2-V*(1-ct)*0,.3+ct*.2),h.p.y-=V*(1-ct),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(st-$,tt-W)),i(h,Math.hypot(tt-W,st-$)*.75+.001,.1,.1);let pt=r*.6%1;h.g=.75+.25*(Math.abs(x-pt)<.05?1:0)}else if(e<93){let u=e-90,x=(r*1.5-u*.25)%1;h.p.set(v[0]-.05+u*.12,v[1]+.35+u*.05,0),i(h,.04,.12+u*.08,.04),h.g=x<.5?.9:.2}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let v=[1.6,0,-1.6],a=1.45,_=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/12%1,r=G(F((e-.92)/.06));if(R.setFromEuler(lt.set(.32,-.45+Math.sin(i*.2)*.1,0)),s.q.identity(),s.g=0,g<2)s.p.set(0,-.78,g?.3:-.3),_(s,5.8,.06,.06),s.g=.12;else if(g<16){let h=g-2,l=((h*.41-i*.7)%5.74+5.74)%5.74-2.87;s.p.set(l,-.84,0),_(s,.12,.05,.9),s.g=.03}else if(g<37){let h=g-16,l=Math.floor(h/7),d=h%7,p=G(F(l===0?e/.08:(e-(l===1?.2:.48))/.18));if(p<=0){s.k=.001;return}let u=l===0?1:F((e-(l===1?.38:.66))/.04),x=v[l]-(1-p)*4.6,S=1-r,A=-.25,w=l===0?1:u;if(d===0)s.p.set(x,A,0),_(s,a*S+.001,.72*S,.56),s.g=.06;else if(d===1)s.p.set(x,A+.39*S,0),_(s,(a-.08)*S+.001,.06*S,.5),s.g=.2+w*.6;else if(d===2)s.p.set(x,A+.1*S,.29),_(s,(a-.26)*S+.001,.2*S,.02),s.g=.1+w*.9;else if(d<5)s.p.set(x+(d===3?-.45:.45)*S,-.66,.29),s.q.setFromAxisAngle(C.set(0,0,1),-i*3*(1+(1-p)*3)),_(s,.24*S+.001,.24*S,.06),s.g=.3;else if(d===5){if(l===0){s.k=.001;return}let V=u>0&&u<1?1:F(1-(e-(l===1?.42:.7))/.1);s.p.set(x+a/2+.07,A-.18,0),_(s,.18*S*(.3+u*.7)+.001,.07*S,.07),s.g=.3+V*.7}else s.p.set(x,A-.34*S,0),_(s,(a-.1)*S+.001,.04,.5),s.g=w*.8}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let s=(h,l,d,p)=>{h.k=l,h.h=d/.3/l,h.d=p/.16/l},e=(h,l,d,p,u,x,S)=>{h.p.set((l+p)/2,(d+u)/2,S),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(u-d,p-l)),s(h,Math.hypot(p-l,u-d)+x,x,x)},r=(h,l)=>l.set(-.42+h%4*.28,.78-Math.floor(h/4)*.3,.05);return(h,l,d)=>{let p=l/9%1,u=G(F((p-.18)/.08))*(1-G(F((p-.3)/.03))),x=p>.3&&p<.34?.85:1,S=G(F((p-.33)/.1))*(1-G(F((p-.82)/.08)));if(R.setFromEuler(lt.set(.05,-.35+Math.sin(l*.25)*.15,.04)),d.q.identity(),d.g=0,h===0)d.p.set(0,0,-.06),s(d,1.25,2.45,.12),d.g=.05;else if(h===1)d.p.set(0,0,.005),s(d,1.1,2.2,.02),d.g=.03;else if(h===2)d.p.set(0,2.2/2-.07,.03),s(d,.3,.07,.03);else if(h===3)d.p.set(0,-2.2/2+.05,.03),s(d,.34,.025,.02),d.g=.4;else if(h<24){let A=h-4,w=A===9;r(A,d.p);let V=w?(1+u*.2)*x:1;w&&(d.p.z+=u*.18),s(d,.2*V,.2*V,.05),d.g=w?1:.08+A*7%5*.04}else if(h<28)d.p.set(-.42+(h-24)*.28,-.84,.06),s(d,.2,.2,.05),d.g=.12;else if(h===28)d.p.set(0,-.84,.025),s(d,1.1-.1,.3,.02),d.g=.06;else if(h===29){if(S<=0){d.k=.001;return}r(9,B),d.p.set(B.x*(1-S),B.y*(1-S),.12),s(d,.2+(1.1-.2)*S,.2+(2.2-.2)*S,.03),d.g=.08+(1-S)*.9}else if(h<35){let A=h-30,w=S>.98?G(F((p-.45-A*.04)/.08))*(1-G(F((p-.8)/.03))):0;if(w<=0){d.k=.001;return}let V=[[0,.9,1,.22,.85],[0,.45,.9,.45,.2],[0,-.1,.9,.45,.2],[0,-.55,.9,.3,.15],[0,-.88,.7,.16,1]][A];d.p.set(V[0]+(1-w)*.6,V[1],.16),s(d,V[2]*w+.001,V[3],.03),d.g=V[4]}else{d.k=.001;return}d.p.applyQuaternion(R),d.q.premultiply(R)}})(),(()=>{let _=[9,35],g=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},i=(s,e,r,h,l,d,p)=>{s.p.set((e+h)/2,(r+l)/2,p),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),g(s,Math.hypot(h-e,l-r)+d,d,d)};return(s,e,r)=>{let h=e/11%1,l=F((h-.05)/.7)*52,d=G(F((h-.92)/.06));if(R.setFromEuler(lt.set(.3,-.3+Math.sin(e*.2)*.12,0)),r.q.identity(),r.g=0,s<104){let p=s>=52,u=s%52,x=u%13,S=Math.floor(u/13),A=p?-.6:.7,w=l>u+.5,V=p||_.includes(u),W=w&&V?G(F(l-u-.5))*(1-d):0;r.p.set(-1+x*.21,A+.315-S*.21,W*.12);let $=Math.abs(l-u-.5)<.5&&h<.76?1:0;g(r,.17,.17,.05+W*.08),r.g=V&&W>0?.3+W*.7:.06+$*.25}else if(s<107){let p=[[0,0,.62,.48,.05],[0,.2,.62,.08,.25],[-.12,-.05,.28,.2,.12]][s-104];r.p.set(-1.75+p[0],.7+p[1],.02*(s-104)),g(r,p[2],p[3],.05),r.g=p[4]}else if(s<110){let p=[[0,0,.36,.66,.05],[0,.02,.28,.52,.2],[0,.12,.1,.1,1]][s-107];r.p.set(-1.75+p[0],-.6+p[1],.02*(s-107)),g(r,p[2],p[3],.06),r.g=p[4]}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},g=[[[-1,1,0,.1],[1,1,0,.1],[0,.1,0,-1]],[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],[[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]],[[-1,-1,-1,1],[-1,1,1,1],[1,1,1,0],[1,0,-1,0],[-.3,0,1,-1]],[[1,1,-1,1],[-1,1,-1,0],[-1,0,1,0],[1,0,1,-1],[1,-1,-1,-1]]].flatMap((i,s)=>i.map(e=>[s,...e]));return(i,s,e)=>{let r=s/10%1,h=G(F((r-.92)/.06)),l=G(F((r-.52)/.1))*(1-h);R.setFromEuler(lt.set(.1,-.3+Math.sin(s*.22)*.12,0)),e.q.identity(),e.g=0;let d=.78,p=1.12+(1-l)*.9,u=.2+(1-l)*1.2;if(i===0)e.p.set(0,0,-.04),v(e,2.2,2.7,.06),e.g=.03;else if(i===1)e.p.set(-.6,.75,.04),v(e,.6,.6,.08),e.g=1;else if(i<4)e.p.set(i===2?.25:.12,i===2?.92:.76,.02),v(e,i===2?.95:.7,.09,.03),e.g=.2;else if(i===4){let x=1+.05*Math.sin(s*3);e.p.set(0,.55,.04),v(e,.5*x,.18*x,.05),e.g=1}else if(i<15){let x=i-5,S=Math.floor(x/2),A=G(F((r-.15-S*.06)/.05))*(1-h);e.p.set(-.8+S*.3,.15,.04+A*.06),e.q.setFromAxisAngle(C.set(0,0,1),x%2*(Math.PI/4));let w=1+A*.25*(1-F((r-.2-S*.06)/.05));v(e,.17*w,.17*w,.05),e.g=.1+A*.9}else if(i<18)e.p.set(-.68+(i-15)*.68,-.5,.02),v(e,.56,.9,.04),e.g=.12+(i===16?.1:0);else if(i<21)e.p.set(-.25+(i===20?-.2:0),-1.08-(i-18)*.1,.02),v(e,1.5-(i-18)*.25,.04,.02),e.g=.1;else if(i===21){if(l<=0){e.k=.001;return}e.p.set(d,p,u),v(e,1,.4,.06),e.g=.9}else if(i<22+g.length){if(l<=0){e.k=.001;return}let[x,S,A,w,V]=g[i-22],W=d-.36+x*.18,$=.05,tt=.1;a(e,W+S*$,p+A*tt,W+w*$,p+V*tt,.03,u+.04),e.g=.04}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},g=(s,e,r,h,l,d,p)=>{s.p.set((e+h)/2,(r+l)/2,p),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),_(s,Math.hypot(h-e,l-r)+d,d,d)},i=[[0,.62,.8,.22],[0,.12,.8,.6],[0,-.48,.8,.4]];return(s,e,r)=>{let h=e/14%1,l=1-G(F((h-.93)/.05)),d=F(h/.2),p=G(F((h-.24)/.1)),u=G(F((h-.36)/.12)),x=G(F((h-.76)/.06));if(R.setFromEuler(lt.set(.08,Math.sin(e*.22)*.18,0)),r.q.identity(),r.g=0,s<20){let S=s<10?-1:1,A=s%10,w=S*.72*u,V=l;if(A<4){let W=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]][A],$=F(d*4-A);if($<=0){r.k=.001;return}let tt=w+W[0]*.95/2*V,st=W[1]*1.9/2*V,ct=tt+(W[2]-W[0])*.95/2*V*$,pt=st+(W[3]-W[1])*1.9/2*V*$;g(r,tt,st,ct,pt,.05,.07),r.g=.85-p*.5}else if(A===4){if(p<=0){r.k=.001;return}r.p.set(w,0,-.02),_(r,.95*V*p+.001,1.9*V,.1),r.g=.05}else if(A===5){if(p<=0){r.k=.001;return}r.p.set(w,0,.035),_(r,(.95-.1)*V*p+.001,(1.9-.14)*V,.02),r.g=.04+x*.25}else if(A<9){let W=i[A-6],$=F(d*3-(A-6));if($<=0){r.k=.001;return}r.p.set(w+W[0],W[1]*V,.06),_(r,W[2]*V*$+.001,(.025+(W[3]-.025)*p)*V,.03),r.g=A===6?.3+p*.6:.4-p*.25+x*.2}else{if(u<=.5){r.k=.001;return}r.p.set(w,(1.9/2-.12)*V,.07),_(r,S<0?.26:.07,.06,.03)}}else if(s<26){let S=s-20,A=Math.floor(S/2),w=G(F((h-.52-A*.05)/.05))*(1-x);if(w<=0){r.k=.001;return}let V=[-.95,0,.95][A],W=1.25+(A===1?.2:0),$=.22*w;S%2===0?g(r,V-$*.8,W,V-$*.2,W-$*.6,.06,.3):g(r,V-$*.2,W-$*.6,V+$,W+$*.7,.06,.3),r.g=1}else if(s<29){if(x<=0){r.k=.001;return}r.p.set(0,1.25,.3+(1-x)*.8),r.q.setFromAxisAngle(C.set(0,0,1),(s-26)*(Math.PI/6)+e*.4);let S=.5*x*l;_(r,S+.001,S,.08),r.g=1}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let v=[[-2.15,.85],[2.15,.85],[-2.15,-.8],[2.15,-.8]],a=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},_=(g,i,s,e,r,h,l)=>{g.p.set((i+e)/2,(s+r)/2,l),g.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(r-s,e-i)),a(g,Math.hypot(e-i,r-s)+h,h,h)};return(g,i,s)=>{let e=i/11%1,r=1-G(F((e-.92)/.06)),h=e>.1?(e<.16?Math.sin(e*300)>0?1:.2:1)*r:0;R.setFromEuler(lt.set(.18,-.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0;let l=d=>G(F((e-.24-d*.1)/.08))*r;if(g<10){let d=[[0,-.86,0,2.2,.06,1.3,.04],[0,-.2,0,1.6,1.25,.8,.05],[0,.47,0,1.78,.1,.95,.1],[0,-.55,.41,.36,.55,.02,.02],[0,.2,.42,.9,.16,.04,.1+h*.9],[-.5,0,.41,.34,.24,.02,0],[.5,0,.41,.34,.24,.02,0],[-.5,-.45,.41,.34,.24,.02,0],[.5,-.45,.41,.34,.24,.02,0],[.12,-.56,.43,.04,.04,.02,.9]][g];s.p.set(d[0],d[1],d[2]),a(s,d[3],d[4],d[5]),s.g=d[6],g>=5&&g<9&&(s.g=.1+.7*G(F((e-.18-(g-5)*.03)/.05))*r)}else if(g<24){let d=g<14?0:g<17?1:g<20?2:3,p=l(d),[u,x]=v[d];if(p<=0){s.k=.001;return}let S=(1-p)*1.2,A=p;if(d===0){let w=[[0,0,.9,.62,.08],[0,.25,.9,.1,.9],[-.1,.02,.6,.06,.25],[-.18,-.14,.44,.06,.25]][g-10];s.p.set(u+w[0]*A,x+w[1]*A,S+(g>10?.04:0)),a(s,w[2]*A+.001,w[3]*A,.05),s.g=w[4]}else if(d===1)g===14?(s.p.set(u,x,S),a(s,.9*A+.001,.58*A,.06),s.g=.1):(_(s,u+(g===15?-1:1)*.42*A,x+.27*A,u,x-.04*A,.06*A+.001,S+.05),s.g=.9);else if(d===2)g===17?(s.p.set(u,x+.12*A,S),s.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),a(s,.42*A+.001,.42*A,.1),s.g=1):g===18?(s.p.set(u,x+.12*A,S+.06),a(s,.14*A+.001,.14*A,.04),s.g=.05):(_(s,u,x-.1*A,u,x-.32*A,.07*A+.001,S),s.g=.9);else{let w=[[0,0,.92,.54,.1],[-.3,.12,.2,.2,1],[.15,.14,.45,.05,.3],[.1,-.1,.6,.05,.2]][g-20];s.p.set(u+w[0]*A,x+w[1]*A,S+(g>20?.04:0)),a(s,w[2]*A+.001,w[3]*A,.04),s.g=w[4]}}else if(g<56){let d=g-24,p=Math.floor(d/8),u=d%8,[x,S]=v[p],A=F((e-.3-p*.1)*14-u*.3)*r;if(A<=0){s.k=.001;return}let w=x-Math.sign(x)*.55,V=S,W=Math.sign(x)*.9,$=S*.35,tt=(u+.5)/8;s.p.set(w+(W-w)*tt,V+($-V)*tt,.1),a(s,.08*A+.001,.05,.05),s.g=.9}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let a=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},_=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),a(i,Math.hypot(r-s,h-e)+l,l,l)},g=(i,s,e,r,h)=>{let l=.9-i*.6;return h.set(-1.95+2.15*s,l*(1-s)+e*Math.sin(s*Math.PI)*.55*Math.sin(s*9+i*1.7+r*.6),e*Math.sin(s*Math.PI)*.45*Math.cos(s*7+i*2.1)),h};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.32)/.2))+G(F((r-.9)/.08)),l=F((r-.55)/.15),d=G(F((r-.7)/.05))*(1-G(F((r-.9)/.05)));if(R.setFromEuler(lt.set(.2,-.25+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<8){let p=i%4,u=i>=4,x=.9-p*.6;e.p.set(-2.3,x+(u?.2:-.05),0),a(e,u?.16:.26,u?.16:.26,u?.16:.2),e.g=u?.5:.15}else if(i<56){let p=i-8,u=Math.floor(p/12),x=p%12;g(u,x/12,h,s,B),g(u,(x+1)/12,h,s,J),e.p.copy(B).add(J).multiplyScalar(.5),j.copy(J).sub(B).normalize(),e.q.setFromUnitVectors(C.set(1,0,0),j),a(e,B.distanceTo(J)+.03,.05,.05),e.g=.12+(1-h)*.6}else if(i<66){let p=i-8-48,u=F(l*10-p);if(u<=0){e.k=.001;return}let x=.2+p*.17;e.p.set(x+.085*u,0,0),a(e,.17*u+.001,.07,.07),e.g=1}else if(i<69){let p=[[0,0,.52,.98,.1,.05],[0,.02,.42,.8,.12,.05+d*.9],[0,.42,.12,.04,.13,.3]][i-8-48-10];e.p.set(2.25+p[0],p[1],.02*(i-8-48-10)),a(e,p[2],p[3],p[4]),e.g=p[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g},a=(_,g,i,s,e,r,h)=>{_.p.set((g+s)/2,(i+e)/2,h),_.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(e-i,s-g)),v(_,Math.hypot(s-g,e-i)+r,r,r)};return(_,g,i)=>{let s=g/11%1,e=1-G(F((s-.92)/.06)),r=l=>G(F((s-.1-l*.15)/.04))*e,h=G(F((s-.72)/.06))*e;if(R.setFromEuler(lt.set(.32,Math.sin(g*.2)*.2,0)),i.q.identity(),i.g=0,_===0)i.p.set(0,-.35,-.1),v(i,3.4,1.5,.16),i.g=.04;else if(_<5){let l=_-1;i.p.set(-1.2+l*.8,-.55,.02),v(i,.42,.62,.12),i.g=.08}else if(_<9){let l=_-5,d=-.6+r(l)*1.2;i.p.set(-1.2+l*.8,-.55+Math.sin(d)*.18,.12+Math.cos(d)*.18),i.q.setFromAxisAngle(B.set(1,0,0),d),v(i,.12,.08,.42),i.g=.2+r(l)*.8}else if(_<13){let l=_-9;i.p.set(-1.2+l*.8,0,.02),v(i,.16,.16,.1+r(l)*.08),i.g=.1+r(l)*.9}else if(_<16){i.p.set(0,.95,0),i.q.setFromAxisAngle(C.set(0,0,1),(_-13)*(Math.PI/6));let l=.55*(1+h*.12);v(i,l,l,.12+h*.1),i.g=.15+h*.85}else if(_<28){if(h<=0){i.k=.001;return}let l=_-16,d=l/12*Math.PI*2+g*.3,p=.5+h*.25+.05*Math.sin(g*4+l);a(i,Math.cos(d)*p,.95+Math.sin(d)*p,Math.cos(d)*(p+.18*h),.95+Math.sin(d)*(p+.18*h),.05,.02),i.g=1}else if(_===28)i.p.set(0,.45,-.05),v(i,.08,.5,.08),i.g=.1+h*.5;else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let g=[-2.3,.35],i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r,h,l,d,p,u)=>{e.p.set((r+l)/2,(h+d)/2,u),e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-h,l-r)),i(e,Math.hypot(l-r,d-h)+p,p,p)};return(e,r,h)=>{let l=r/10%1,d=1-G(F((l-.92)/.06));if(R.setFromEuler(lt.set(.12,-.3+Math.sin(r*.2)*.12,0)),h.q.identity(),h.g=0,e===0)h.p.set(1.25,0,-.05),i(h,1.9,2.3,.08),h.g=.04;else if(e===1)h.p.set(1.25,2.3/2-.16,.01),i(h,1.9-.12,.16,.04),h.g=.9;else if(e<27){let p=e-2,u=Math.floor(p/5),x=p%5,S=.06+u*.13,A=G(F((l-S)/.1));if(l<S||d<=.02){h.k=.001;return}let w=F((A-.8)/.2),V=2.3/2-.5-u*.38,W=g[0]+(1.25-g[0])*A,$=g[1]+(V-g[1])*A+Math.sin(A*Math.PI)*.5,tt=.06+Math.sin(A*Math.PI)*.4,st=.7+(1.9-.3-.7)*w,ct=.45+(.28-.45)*w;if(x===0)h.p.set(W,$,tt),i(h,st*d+.001,ct,.04),h.g=.12+(1-w)*.1;else if(x<3){if(w>=1){h.k=.001;return}let pt=x===1?-1:1,vt=1-w;s(h,W+pt*st/2*.95,$+ct/2*.9,W,$-ct*.08,.05*vt+.001,tt+.03),h.g=.9}else{let pt=F((l-S-.1)/.03)*d;if(pt<=0){h.k=.001;return}let vt=1.25+1.9/2-.32,Bt=.1*pt;x===3?s(h,vt-Bt,$,vt-Bt*.3,$-Bt*.8,.045,tt+.04):s(h,vt-Bt*.3,$-Bt*.8,vt+Bt*1.2,$+Bt,.045,tt+.04),h.g=1}}else if(e<31){let p=[[0,-.28,.62,.05,.4],[-.3,0,.05,.56,.4],[.3,0,.05,.56,.4],[0,0,.62,.56,.05]][e-27];h.p.set(-.55+p[0],-1+p[1],e===30?-.2:0),i(h,p[2],p[3],p[4]),h.g=.05}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let v=[.25,.55,.85],a=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},_=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),a(i,Math.hypot(r-s,h-e)+l,l,l)},g=(i,s)=>s.set(-2.3+4.1*i,-.65+.55*i+.28*Math.sin(i*Math.PI*2),0);return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.92)/.06)),l=G(F((r-.06)/.72)),d=G(F((r-.78)/.06))*h;if(R.setFromEuler(lt.set(.45,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<30)g(i/30,B),g((i+.6)/30,J),e.p.copy(B).add(J).multiplyScalar(.5),e.p.z=-.1,e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(J.y-B.y,J.x-B.x)),a(e,B.distanceTo(J),.05,.3),e.g=(i+.5)/30<l?.55:.08;else if(i<36){let p=Math.floor((i-30)/2),u=(i-30)%2,x=l>v[p]?h:0;g(v[p],e.p),e.p.y+=.32+(u?.24:0),e.p.z=.2,u?(a(e,.16,.16,.16),e.g=.1+x*.9):(a(e,.05,.5,.05),e.g=.1)}else if(i<39){let p=1-d*.9;g(Math.min(l,.98),e.p),e.p.y+=.22*p,e.p.z=.05,i===36?(a(e,.42*p+.001,.42*p,.42),e.g=.3):i===37?(e.p.z+=.02,a(e,.08*p+.001,.43*p,.44),e.g=1):(e.p.x+=.1*p,e.p.y-=.05*p,e.p.z+=.22,a(e,.14*p+.001,.1*p,.01),e.g=.6)}else if(i<43){let p=[[0,.1,.9,.85,.7,.05],[0,.6,1.05,.12,.8,.2],[0,-.12,.26,.4,.02,.1+d*.9],[0,-.34,.5,.05,.3,.1]][i-39];g(1,B),e.p.set(B.x+.35+p[0],B.y+.1+p[1],i===41?.36:0),a(e,p[2],p[3],p[4]),e.g=p[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},g=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),_(i,Math.hypot(r-s,h-e)+l,l,l)};return(i,s,e)=>{let r=s/8%1,h=Math.floor(s/8*4)%6,l=6-h;if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,i<5){let d=[[0,0,1.4,1.7,.06,.04],[0,.72,1.4,.14,.07,.9],[-.38,.25,.42,.5,.08,.2],[.12,.25,.42,.5,.08,.2],[-.13,-.32,.9,.3,.08,.15]][i];e.p.set(-1.55+d[0],d[1],i?.04:-.03),_(e,d[2],d[3],d[4]),e.g=d[5]}else if(i<11){let d=i-5,p=d===0?[0,0,1.4,1.7,.3,.04]:d===1?[0,.72,1.4,.14,.31,.5]:[-.1,.4-(d-2)*.28,1-d*3%4*.12,.08,.31,.18];e.p.set(1.55+p[0],p[1],d?.12:-.03),_(e,p[2],p[3],p[4]),e.g=p[5]}else if(i<23){let d=i-11,p=d<6?-1:1,u=d%6,x=(p<0?-1.55:1.55)+p*.95;e.p.set(x,-.7+u*.22,.05),_(e,.22,.16,.16),e.g=u<l?.75:.05}else if(i<29){let d=i-23,p=d>=3,u=(s*.25+d%3/3)%1,x=p?1.55-.75-(1.55- -1.55-1.5)*u:-1.55+.75+(1.55- -1.55-1.5)*u,S=p?-.38:.38;e.p.set(x,S+Math.sin(u*Math.PI)*.15,.25),_(e,.34,.22,.03),e.g=p?.35:1,e.k*=.3+.7*Math.sin(u*Math.PI)}else if(i<31)e.p.set(0,i===29?.38:-.38,.1),_(e,1.55- -1.55-1.5,.02,.02),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=[Array.from({length:8},(s,e)=>{let r=e/8*Math.PI*2;return[Math.cos(r)*.27,.12+Math.sin(r)*.27,.22,.07,r+Math.PI/2]}),[[0,.12,.4,.4,Math.PI/4],[0,.12,.16,.16,Math.PI/4]],[[-.2,.02,.09,.42,0],[.2,.02,.09,.42,0],[0,.27,.49,.09,0],[0,.36,.25,.09,0]]],g=[[0,0,1.7,1.15,0],[0,-.38,.9,.07,0]],i=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e};return(s,e,r)=>{let h=e/11%1,l=1-G(F((h-.92)/.06)),d=G(F((h-.03)/.15)),p=G(F((h-.3)/.14)),u=G(F((h-.44)/.12)),x=G(F((h-.6)/.2));if(R.setFromEuler(lt.set(.15,.2+Math.sin(e*.2)*.15,0)),r.q.identity(),r.g=0,s<33){let S=Math.floor(s/11),A=s%11,w=S-1,V=S===1,W=-w*.18*d,$=A<2?g[A]:_[S][A-2];if(!$){r.k=.001;return}let tt=w*1.85*d,st=-Math.abs(w)*.12*d,ct=l;if(V?(ct*=1+.15*u,tt-=.9*x):(st-=2.4*p,tt+=w*.5*p,ct*=1-p),ct<=.02){r.k=.001;return}let pt=Math.cos(W),vt=Math.sin(W);r.p.set(tt+($[0]*pt-$[1]*vt)*ct,st+($[0]*vt+$[1]*pt)*ct,(A?.06:0)+(V?.1:0)),r.q.setFromAxisAngle(C.set(0,0,1),W+$[4]),i(r,$[2]*ct,$[3]*ct,A?.06:.05),r.g=A===0?.05:A===1?.15:V?.6+.4*u:.6}else if(s<39){let S=s-33,A=F(x*1.3-S*.06)*l;if(A<=.02){r.k=.001;return}r.p.set(-.9*x+(.75+S*.3)*A,.15-S*.1*A,-.12-S*.06),r.q.setFromAxisAngle(C.set(0,0,1),-.1*S*A),i(r,1*A,1.35*A,.04),r.g=S%2?.15:.5}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let v=[{at:[-1.9,.7,.3],p:[[0,0,.9,.7,0,.08],[0,.02,.75,.5,0,.25],[.22,.12,.12,.12,Math.PI/4,1]]},{at:[1.8,.8,-.25],p:[[0,0,.8,1.05,0,.12],[0,.3,.5,.05,0,.3],[0,.16,.56,.04,0,.3],[.18,-.26,.2,.2,Math.PI/4,1],[.18,-.42,.06,.2,0,.9]]},{at:[-1.6,-.75,-.2],p:[[0,0,1,.75,0,.1],[0,.15,.9,.025,0,.4],[0,-.05,.9,.025,0,.4],[0,-.25,.9,.025,0,.4],[-.18,0,.025,.7,0,.4]]},{at:[1.7,-.65,.28],p:[[0,0,.75,1,0,.2],[0,.3,.5,.1,0,.8],[0,.12,.5,.04,0,.3]]}],a=[[[0,0,1,1.25,0,.15,.22],[-.46,0,.08,1.25,0,1,.24],[.05,.3,.55,.1,0,.8,.24]],[[0,0,1.2,.8,0,.12,.04],[-.3,.2,.72,.05,-.588,1,.06],[.3,.2,.72,.05,.588,1,.06],[0,-.22,.4,.08,0,.6,.06]],[[0,0,.85,1.1,0,.1,.04],[-.05,.3,.5,.05,0,.35,.06],[-.05,.15,.5,.05,0,.35,.06],[.12,-.22,.7,.08,.8,1,.1]]],_=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},g=(i,s,e,r,h,l,d,p)=>{let u=Math.cos(h),x=Math.sin(h);i.p.set(s+(d[0]*u-d[1]*x)*l,e+(d[0]*x+d[1]*u)*l,r+p),i.q.setFromAxisAngle(C.set(0,0,1),h+d[4])};return(i,s,e)=>{let r=s/11%1,h=1-G(F((r-.92)/.06)),l=G(F((r-.04)/.14)),d=G(F((r-.24)/.18)),p=G(F((r-.45)/.1)),u=G(F((r-.6)/.15));if(R.setFromEuler(lt.set(.12,.26+Math.sin(s*.2)*.15,0)),e.q.identity(),e.g=0,i<24){let x=Math.floor(i/6),S=v[x],A=S.p[i%6],w=l*(1-p)*h;if(!A||w<=.02){e.k=.001;return}let V=1-d,W=S.at[0]*V,$=.05+(S.at[1]-.05)*V+.06*x*d,tt=S.at[2]*V;g(e,W,$,x*.09*d,tt,w,A,i%6?.04:0),_(e,A[2]*w,A[3]*w,.04),e.g=A[5]}else if(i<35){let x=i-24,S=x<3?0:x<7?1:2,A=a[S][S===0?x:S===1?x-3:x-7],w=(S===0?p:u)*h;if(w<=.02){e.k=.001;return}let V=S===0?-1.7*u:S===1?0:1.7*u,W=S===0?.05:-.05+.1*(1-u);g(e,V,W,S?.25*(1-u):0,0,w,A,0),_(e,A[2]*w,A[3]*w,A[6]),e.g=A[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=[1,4],a=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},_=(g,i,s,e,r,h,l)=>{g.p.set((i+e)/2,(s+r)/2,l),g.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(r-s,e-i)),a(g,Math.hypot(e-i,r-s)+h,h,h)};return(g,i,s)=>{let e=i/11%1,r=1-G(F((e-.92)/.06)),h=F((e-.05)/.22),l=G(F((e-.3)/.14)),d=F((e-.7)/.18);if(R.setFromEuler(lt.set(.2,.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,r<=.02){s.k=.001;return}if(g<6){let p=-1.5+g*.6,u=v.includes(g);if(u&&l<=.01){s.k=.001;return}s.p.set(p,-.95+(u?1.2*(1-l):0),u?.6*(1-l):0),a(s,.56,.3,.5),s.g=u?1:.1}else if(g<8){let p=-1.5+v[g-6]*.6,u=F(h*3.6-v[g-6]*.6)*(1-l);if(u<=.02){s.k=.001;return}s.p.set(p,-.95,.27),a(s,.5,.25,.02),s.g=.4+.5*Math.abs(Math.sin(i*4))*u}else if(g===8)s.p.set(0,-.3,0),a(s,3.5,.95,.5),s.g=.07;else if(g===9)s.p.set(0,.1,.27),a(s,3.3,.12,.02),s.g=.6;else if(g===10){if(h<=0||h>=1){s.k=.001;return}s.p.set(-1.95+3.9*h,-.45,.32),a(s,.04,1.5,.04),s.g=1}else if(g<18){let p=g-11,u=p>>1,x=p%2,S=G(F((e-.5-u*.045)/.08));if(S<=.01){s.k=.001;return}let A=-1.2+u*.8;x?(s.p.set(A-.05,.55+.42*S-.12,.2),a(s,.36,.05,.02),s.g=1):(s.p.set(A,.18+.4*S,0),a(s,.62,.8*S,.4),s.g=.18)}else if(g<25){let p=Math.PI*(1-(g-18)/7),u=Math.PI*(1-(g-17)/7);_(s,2.55+Math.cos(p)*.5,0+Math.sin(p)*.5,2.55+Math.cos(u)*.5,Math.sin(u)*.5,.06,0),s.g=.25}else if(g===25){let p=d<=0?-1.3:-1.3+2.2*G(Math.min(1,d*1.4))-.35*Math.sin(Math.min(1,d)*Math.PI)*(d>.7?1:0),u=Math.PI/2-Math.min(1.3,Math.max(-1.3,p));_(s,2.55,0,2.55+Math.cos(u)*.42,Math.sin(u)*.42,.05,.05),s.g=1}else if(g===26)s.p.set(2.55,0,.05),a(s,.12,.12,.12),s.g=.8;else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let _=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/11%1,r=1-G(F((e-.93)/.05)),h=G(F((e-.1)/.1)),l=G(F((e-.3)/.1)),d=G(F((e-.45)/.1)),p=F((e-.58)/.14),u=G(F((e-.74)/.08)),x=e>.72&&e<.8?.5+.5*Math.sin(i*12):0;if(R.setFromEuler(lt.set(.12,.25+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,r<=.02){s.k=.001;return}if(g===0)s.p.set(-1.35,.95,.05),_(s,1.5,.5,.08),s.g=.3+.6*x;else if(g===1)s.p.set(-.9,.66,.05),s.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),_(s,.18,.18,.08),s.g=.3+.6*x;else if(g===2){if(h<=.01){s.k=.001;return}s.p.set(.45,-.25,0),_(s,2.1*h,1.3*h,.06),s.g=.06}else if(g<7){if(h<=.5){s.k=.001;return}let S=-.25+[.32,.02,.02,-.28][g-3];if(g===3)s.p.set(.45-.1,S,.05),_(s,1.5,.12,.04),s.g=.5+.5*u;else if(g===4){if(l>=.99){s.k=.001;return}s.p.set(.45-.1+1.8*l,S,.05+.3*l),_(s,1.5*(1-l)+.001,.12,.04),s.g=.1}else if(g===5){if(l<=.01){s.k=.001;return}s.p.set(.45-.1-1.2*(1-l),S,.05),_(s,1.5*l,.12,.04),s.g=.6+.4*u}else{let A=.2+1.1*d;s.p.set(.45-.85+A/2,S,.05),_(s,A,d>.01?.12:.03,.04),s.g=d>.01?.6+.4*u:.15}}else if(g<19){let S=g-7,A=Math.PI/2-S/12*Math.PI*2,w=Math.PI/2-(S+.8)/12*Math.PI*2,V=.42,W=p*12>S?1:0;s.p.set(2.25+Math.cos((A+w)/2)*V,.95+Math.sin((A+w)/2)*V,0),s.q.setFromAxisAngle(C.set(0,0,1),(A+w)/2+Math.PI/2),_(s,.18,.07,.07),s.g=.15+.85*W}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let g=[[0,.28,1.1,.12],[-.27,0,.5,.32],[.27,0,.5,.32],[0,-.28,1.1,.1]],i=new Pe().setFromAxisAngle(new ot(0,0,1),Math.PI/4),s=(r,h,l,d)=>{r.k=h,r.h=l/.3/h,r.d=d/.16/h},e=(r,h,l,d,p,u,x)=>{r.p.set((h+d)/2,(l+p)/2,x),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p-l,d-h)),s(r,Math.hypot(d-h,p-l)+u,u,u)};return(r,h,l)=>{let d=h/12%1,p=1-G(F((d-.93)/.05)),u=F((d-.04)/.16),x=G(F((d-.48)/.06)),S=G(F((d-.6)/.1)),A=d>.74?.55+.45*Math.sin(h*2.5):0;if(R.setFromEuler(lt.set(.15,.28+Math.sin(h*.2)*.15,0)),l.q.identity(),l.g=0,p<=.02){l.k=.001;return}if(r<8){let w=r>=4,V=w?1.55:-1.55,W=r%4;W===0?(l.p.set(V,-.4,0),s(l,.9,1.3,.7),l.g=w?.08:.08*(1-.6*S)):W<3?(l.p.set(V,-.4+(W===1?.25:-.05),.36),s(l,.7,.06,.02),l.g=.25):(l.p.set(V+.3,-.85,.36),s(l,.1,.1,.04),l.g=w?d>.6?.4+.6*Math.max(S,A):.15:.8*(1-S)+.1)}else if(r<13){let w=r-8,V=1-.7*S;if(w===0)l.p.set(-1.55,.95,-.03),s(l,1.25,.82,.05),l.g=.05;else{let W=g[w-1],$=u*4>w-1?1:0;l.p.set(-1.55+W[0],.95+W[1],.03),s(l,W[2],W[3],.04),l.g=(.15+.35*$)*V}}else if(r<18){let w=r-13;if(w===0){let V=G(F((d-.2)/.05));if(V<=.01){l.k=.001;return}l.p.set(1.55,.95,-.03),s(l,1.25*V,.82*V,.05),l.g=.05+.1*x}else{let V=g[w-1],W=G(F((d-.22-(w-1)*.055)/.09));if(W<=.01){l.k=.001;return}l.p.set(-1.55+V[0]+(1.55- -1.55)*W,.95+V[1]+Math.sin(W*Math.PI)*.75,.03+Math.sin(W*Math.PI)*.3),s(l,V[2],V[3],.04),l.g=.5+.4*x}}else if(r===18){if(u<=0||u>=1){l.k=.001;return}l.p.set(-1.55,.95+.4-.8*u,.1),s(l,1.3,.03,.03),l.g=1}else if(r<27){let w=r-19;if(!(d>.2&&d<.5?1:0)){l.k=.001;return}let W=(w+.5)/8,$=-1.55+(1.55- -1.55)*(W-.03),tt=-1.55+(1.55- -1.55)*(W+.03),st=ct=>.95+.6+Math.sin(ct*Math.PI)*.75;e(l,$,st(W-.03),tt,st(W+.03),.04,0),l.g=.7}else if(r<29){if(x<=.01||d>.6){l.k=.001;return}let w=.18*x,V=1.55+.75,W=.95+.45;r===27?e(l,V-w,W,V-w*.3,W-w*.8,.06,.2):e(l,V-w*.3,W-w*.8,V+w*1.2,W+w,.06,.2),l.g=1}else if(r===29)l.p.set(0,-.5,0),s(l,.07,1.1,.07),l.g=.2;else if(r<32){let w=Math.PI*(1-S),V=r===31,W=V?.86:.42;l.p.set(Math.cos(w)*W,.05,-Math.sin(w)*W),l.q.setFromAxisAngle(J.set(0,1,0),w),V?(l.q.multiply(i),s(l,.2,.2,.06)):s(l,.8,.24,.06),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let v=[.66,.22,-.22,-.66],a=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/13%1,e=1-G(F((s-.93)/.05)),r=s>.86&&s<.93?Math.sin((s-.86)/.07*Math.PI):0;if(R.setFromEuler(lt.set(.12,Math.sin(g*.2)*.16,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(_===0)i.p.set(0,0,-.05),a(i,3.9,2.1,.05),i.g=.05+.25*r;else if(_===1){let h=G(F((s-.1)/.05));if(h<=.01){i.k=.001;return}i.p.set(-1.78,v[1],.03),i.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),a(i,.13*h,.13*h,.05),i.g=.9}else if(_<30){let h=Math.floor((_-2)/7),l=(_-2)%7,d=v[h];if(l===0){let p=G(F((s-.04-h*.04)/.06));if(p<=.01){i.k=.001;return}let u=1.1*p;i.p.set(-1.6+u/2,d,.02),a(i,u,.12,.04),i.g=.3+.3*r}else if(l===1){let p=G(F((s-.24-h*.04)/.06));if(p<=.01){i.k=.001;return}let u=F((s-.42-h*.02)/.18);i.p.set(.05,d,.02),a(i,.46*p,.32*p,.12),i.g=.25+.55*u+.2*r}else if(l===2){let p=.42+h*.02;if(s<p||s>.6){i.k=.001;return}let u=(s-p)/.06%1,x=G(u);i.p.set(-.45+.45*x,d,.1),a(i,.2*(1-.6*x),.13*(1-.6*x),.03),i.g=.8}else{let p=.62+h*.06+(l===3?0:l===6?.03:.015),u=G(F((s-p)/.04));if(u<=.01){i.k=.001;return}l===3?(i.p.set(.75,d,.02),a(i,.16*u,.3*u,.05),i.g=.35+.45*u):l===4?(i.p.set(1.4,d+.04,.02),a(i,.5*u,.28*u,.03),i.g=.35+.45*u):l===5?(i.p.set(1.4,d-.13,.08),a(i,.58*u,.035,.18),i.g=.2):(i.p.set(.75,d-.02,.07),a(i,.08*u,.09*u,.03),i.g=1)}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let e=[[-1.5,.67],[-.5,.67],[.5,-.33000000000000007],[1.45,-.33000000000000007]],r=e.slice(1).map((u,x)=>Math.hypot(u[0]-e[x][0],u[1]-e[x][1])),h=r.reduce((u,x)=>u+x,0),l=u=>{let x=u*h;for(let S=0;S<3;S++){if(x<=r[S]||S===2){let A=Math.min(1,x/r[S]);return[e[S][0]+(e[S+1][0]-e[S][0])*A,e[S][1]+(e[S+1][1]-e[S][1])*A]}x-=r[S]}},d=(u,x,S,A)=>{u.k=x,u.h=S/.3/x,u.d=A/.16/x},p=(u,x,S,A,w,V,W)=>{u.p.set((x+A)/2,(S+w)/2,W),u.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(w-S,A-x)),d(u,Math.hypot(A-x,w-S)+V,V,V)};return(u,x,S)=>{let A=x/12%1,w=1-G(F((A-.93)/.05)),V=F((A-.04)/.16),W=G(F((A-.48)/.04)),$=G(F((A-.52)/.18)),tt=F((A-.7)/.03),st=ct=>G(F((A-ct)/.05));if(R.setFromEuler(lt.set(.15,Math.sin(x*.2)*.16,0)),S.q.identity(),S.g=0,w<=.02){S.k=.001;return}if(u===0)S.p.set(-1.5,.45,0),d(S,.75,.12,.5),S.g=.12*(1-.5*$);else if(u===1)p(S,-1.5+.35,.45,-.5,.45,.09,0),S.g=.5-.3*$;else if(u===2){let ct=l($);S.p.set(ct[0],ct[1],.05),d(S,.48,.3,.36),S.g=.75+.25*tt}else if(u===3){if(V<=0||V>=1){S.k=.001;return}S.p.set(-1.5-.3+.6*V,.45+.2,.25),d(S,.05,.6,.05),S.g=1}else if(u===4)S.p.set(-.5,.45+.06,.28),d(S,.18,.08,.08),S.g=.2;else if(u===5){let ct=Math.PI/2+.5-1*W;p(S,-.5,.45+.08,-.5+Math.cos(ct)*.3,.45+.08+Math.sin(ct)*.3,.045,.28),S.g=.4+.6*W}else if(u===6||u===7){let ct=st(u===6?.22:.28);if(ct<=.01){S.k=.001;return}let pt=u===6?-.5:.5,vt=u===6?.45:-.55,Bt=u===6?.5:1.45-.35;p(S,pt,vt,pt+(Bt-pt)*ct,vt+(-.55-vt)*ct,.09,0),S.g=.3+.5*tt}else if(u<14){let ct=u-8,pt=st(.22+ct*.022);if(pt<=.01){S.k=.001;return}let vt=ct<4?[-.5+(.5- -.5)*(ct+.6)/4,.45+(-.55-.45)*(ct+.6)/4]:[.5+(1.45-.35-.5)*(ct-3.4)/2,-.55],Bt=ct<4?Math.atan2(-.55-.45,.5- -.5)+Math.PI/2:Math.PI/2;S.p.set(vt[0],vt[1],0),S.q.setFromAxisAngle(C.set(0,0,1),Bt),d(S,.3*pt,.07,.07),S.g=.25}else if(u<18){let ct=st(u===14?.34:u===17?.42:.38);if(ct<=.01){S.k=.001;return}u===14?(S.p.set(1.45,-.55,0),d(S,.75*ct,.12,.5)):u<17?(S.p.set(1.45+(u===15?-.3:.3),-.55+.06+.25*ct,-.18),d(S,.08,.5*ct,.08)):(S.p.set(1.45,-.55+.58,-.05),d(S,.85*ct,.07,.45)),S.g=.12+.2*tt}else if(u<24){let ct=u-18,pt=st(.72+ct*.012);if(pt<=.01){S.k=.001;return}let vt=Math.PI*(.15+.7*ct/5),Bt=Math.floor((A-.74)/.025)%6===ct&&A>.74;S.p.set(1.45+Math.cos(vt)*.75,-.55+.15+Math.sin(vt)*.75,0),d(S,.12*pt,.12*pt,.12),S.g=Bt?1:.3}else{S.k=.001;return}S.p.applyQuaternion(R),S.q.premultiply(R)}})(),(()=>{let v=[[-1.1,.45],[0,.45],[1.1,.45],[-1.1,-.45],[0,-.45],[1.1,-.45]],a=[0,1,3,4],_={1:[-.55,-1.35],3:[.55,-1.35]},g=[[-1.7,.98,.6,.98],[.6,.98,.6,-.98],[.6,-.98,-1.7,-.98],[-1.7,-.98,-1.7,.98]],i=(r,h,l,d)=>{r.k=h,r.h=l/.3/h,r.d=d/.16/h},s=(r,h,l,d,p,u,x)=>{r.p.set((h+d)/2,(l+p)/2,x),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p-l,d-h)),i(r,Math.hypot(d-h,p-l)+u,u,u)},e=(r,h,l)=>G(F((r-h)/(l-h)));return(r,h,l)=>{let d=h/13%1,p=1-G(F((d-.93)/.05)),u=e(d,.46,.55),x=e(d,.62,.71),S=F((d-.7)/.03),A=F((d-.2)/.22),w=F((d-.77)/.1);if(R.setFromEuler(lt.set(.15,Math.sin(h*.2)*.16,0)),l.q.identity(),l.g=0,p<=.02){l.k=.001;return}if(r===0)l.p.set(0,0,-.12),i(l,3.5,2.2,.06),l.g=.05;else if(r<25){let V=Math.floor((r-1)/4),W=(r-1)%4,$=a.includes(V),tt=_[V],st=a.indexOf(V),ct=tt&&A*4>st+.5&&d<.7,pt=v[V][0],vt=v[V][1],Bt=1;if(tt){let Nt=u*(1-x);pt+=(tt[0]-pt)*Nt,vt+=(tt[1]-vt)*Nt,Bt=1-.2*Nt}let ce=ct?.16:0,he=tt?.35*u*(1-x):0,me=$?d>.04?.35:.2:.1,Re=tt&&S>0?1:0;if(W===0)l.p.set(pt,vt-.1*Bt,he),i(l,.42*Bt,.34*Bt,.2),l.g=ct?.75:Re?.95:me;else{let Nt=pt-.13*Bt,Oe=pt+.13*Bt,fe=vt+.07*Bt,nn=vt+.27*Bt+ce;if(W===1)s(l,Nt,fe+ce,Nt,nn,.06*Bt,he);else if(W===2){if(ct){l.k=.001;return}s(l,Oe,fe,Oe,nn,.06*Bt,he)}else s(l,Nt,nn,Oe,nn,.06*Bt,he);l.g=Re?1:me+.1}}else if(r<29){let V=g[r-25],W=e(d,.04+(r-25)*.03,.08+(r-25)*.03);if(W<=.01){l.k=.001;return}s(l,V[0],V[1],V[0]+(V[2]-V[0])*W,V[1]+(V[3]-V[1])*W,.04,.05),l.g=.9}else if(r===29){let V=A>0&&A<1?A:w>0&&w<1?w:-1;if(V<0){l.k=.001;return}let W=Math.min(3,Math.floor(V*4)),$=v[a[W]],tt=V*4%1;l.p.set($[0]+.32,$[1]+.1+.08*Math.sin(tt*Math.PI),.4),i(l,.1,.1,.1),l.g=1}else if(r===30){let V=u*(1-x);if(V<=.01){l.k=.001;return}l.p.set(0,-1.42,.2),i(l,2.3*V,.62,.05),l.g=.12}else if(r<33){let V=e(d,.88,.9);if(V<=.01){l.k=.001;return}let W=.95,$=1.15,tt=.16*V;r===31?s(l,W-tt,$,W-tt*.3,$-tt*.8,.07,.2):s(l,W-tt*.3,$-tt*.8,W+tt*1.2,$+tt,.07,.2),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let g=[1,4],i=[228,246,264,282,300,318].map(h=>h*Math.PI/180),s=140*Math.PI/180,e=(h,l,d,p)=>{h.k=l,h.h=d/.3/l,h.d=p/.16/l},r=(h,l,d)=>G(F((h-l)/(d-l)));return(h,l,d)=>{let p=l/12%1,u=1-G(F((p-.93)/.05)),x=p>.66&&p<.88?.55*Math.sin((p-.66)/.22*Math.PI):0,S=p>.86&&p<.93?Math.sin((p-.86)/.07*Math.PI):0,A=(w,V,W,$)=>{let tt=Math.cos(x),st=Math.sin(x),ct=w-0,pt=V-.5;d.p.set(0+ct*tt-pt*st,.5+ct*st+pt*tt,$),d.q.setFromAxisAngle(C.set(0,0,1),W+x)};if(R.setFromEuler(lt.set(.15,Math.sin(l*.2)*.18,0)),d.q.identity(),d.g=0,u<=.02){d.k=.001;return}if(h<16){let w=r(p,.02+h*.004,.06+h*.004);if(w<=.01){d.k=.001;return}let V=(h+.5)/16*Math.PI*2;A(0+Math.cos(V)*.5,.5+Math.sin(V)*.5,V+Math.PI/2,0),e(d,.23*w,.06,.06),d.g=.3+.5*S}else if(h<34){let w=Math.floor((h-16)/3),V=(h-16)%3,W=i[w],$=g.includes(w),tt=$?1.15:.8,st=r(p,.1+w*.04,.17+w*.04);if(st<=.01){d.k=.001;return}let ct=Math.cos(W),pt=Math.sin(W),vt=.6*(1-st),Bt=0+ct*(.5+vt),ce=.5+pt*(.5+vt),he=$?r(p,.36,.4):r(p,.44+w*.015,.48+w*.015),me=Math.floor((p-.68)/.03),Re=p>.68&&p<.86&&me===w;if(V===0){let Nt=$?.3:.23;A(Bt+ct*.17,ce+pt*.17,W+Math.PI/4,.02),e(d,Nt,Nt,.08),d.g=.2+.8*he+.3*S}else if(V===1){let Nt=(.27+tt)/2;A(Bt+ct*Nt,ce+pt*Nt,W,.02),e(d,tt-.27,.075,.075),d.g=Re?1:.25+.2*S}else{let Nt=tt-.12;A(Bt+ct*Nt-pt*.08,ce+pt*Nt+ct*.08,W,.02),e(d,.12,.15,.075),d.g=Re?1:.25+.2*S}}else if(h<36){let w=r(p,.06,.1),V=r(p,.58,.64);if(w<=.01){d.k=.001;return}let W=Math.cos(s),$=Math.sin(s),tt=.5+.12+.12*(1-V);if(h===34)A(0+W*tt,.5+$*tt,s,.01),e(d,.22,.05,.05),d.g=.2+.7*V;else{let st=tt+.32;A(0+W*st,.5+$*st,s,.01),e(d,.46*w,.3*w,.05),d.g=.12+.88*V+.2*S}}else{d.k=.001;return}d.p.applyQuaternion(R),d.q.premultiply(R)}})(),(()=>{let v=[-.62,0,.62],a=[0,1],_=1,g=1.18,i=.62,s=(p,u,x,S)=>{p.k=u,p.h=x/.3/u,p.d=S/.16/u},e=(p,u,x,S,A,w,V)=>{p.p.set((u+S)/2,(x+A)/2,V),p.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A-x,S-u)),s(p,Math.hypot(S-u,A-x)+w,w,w)},r=(p,u,x)=>G(F((p-u)/(x-u))),h=(p,u,x,S,A)=>e(p,u[0],u[1],u[0]+(u[2]-u[0])*x,u[1]+(u[3]-u[1])*x,S,A),l=[[-.97,.97,.35,.97],[.35,.97,.35,.27],[.35,.27,-.97,.27],[-.97,.27,-.97,.97]],d=[[-g,g,g,g],[g,g,g,-g],[g,-g,-g,-g],[-g,-g,-g,g]];return(p,u,x)=>{let S=u/12%1,A=1-G(F((S-.93)/.05)),w=r(S,.5,.6),V=r(S,.2,.3)*(1-r(S,.62,.67)),W=r(S,.66,.7),$=.5+.5*Math.sin(u*17);if(R.setFromEuler(lt.set(.15,Math.sin(u*.2)*.18,0)),x.q.identity(),x.g=0,A<=.02){x.k=.001;return}if(p<9){let tt=v[p%3],st=v[2-Math.floor(p/3)],ct=a.includes(p);if(x.p.set(tt,st,0),ct){let pt=r(S,.04+p*.05,.08+p*.05)*(1-(w>.5?1:0));x.q.setFromAxisAngle(J.set(0,1,0),Math.PI*w),x.g=pt>.01?.12*$*(S<.3?1:.3):w>.5?.6+.4*(1-r(S,.62,.75)):.6}else p===4?x.g=S>.16&&S<.27?.15+.45*$:.6:x.g=.6;s(x,.5,.5,.14)}else if(p<14){let tt=[[-_,_,_,_],[_,_,_,-_],[_,-_,-_,-_],[-_,-_,-_,i-.2],[-_,i+.2,-_,_]][p-9];h(x,tt,1,.08,0),x.g=.2+.3*W}else if(p<18){if(V<=.01){x.k=.001;return}h(x,l[p-14],V,.09,.14),x.g=1}else if(p===18){let tt=r(S,.34,.46);if(tt<=.01||S>.5){x.k=.001;return}x.p.set(-.3+(-_+.3)*tt,i,.3),s(x,.15,.15,.15),x.g=1}else if(p===19){let tt=r(S,.44,.48);if(tt<=.01){x.k=.001;return}let st=S<.66?.5+.5*Math.sin(u*8):1;x.p.set(-_,i,.02),s(x,.07,.4*Math.max(tt,.15),.07+.05*W),x.g=.4+.6*st,W<.01&&(x.h*=.6)}else if(p<24){let tt=r(S,.68+(p-20)*.02,.72+(p-20)*.02);if(tt<=.01){x.k=.001;return}h(x,d[p-20],tt,.08,-.05),x.g=.9}else if(p===24){if(S<.77){x.k=.001;return}let tt=(S-.77)/.15*4%4,st=Math.floor(tt),ct=d[st],pt=tt-st;x.p.set(ct[0]+(ct[2]-ct[0])*pt,ct[1]+(ct[3]-ct[1])*pt,.05),s(x,.17,.17,.17),x.g=1}else{x.k=.001;return}x.p.applyQuaternion(R),x.q.premultiply(R)}})(),(()=>{let v=[2,5],a=[[-1.4,.7,.25],[.2,.95,-.18],[1.3,.55,.12],[-.9,-.55,-.2],[.45,-.25,.3],[1.45,-.7,-.1]],_=[[-.75,.4],[0,.4],[.75,.4],[-.75,-.15],[0,-.15],[.75,-.15]],g={2:[-1.05,.42],5:[-1.05,-.05],0:[0,.42],1:[0,-.05],3:[1.05,.42],4:[1.05,-.05]},i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r,h)=>G(F((e-r)/(h-r)));return(e,r,h)=>{let l=r/12%1,d=1-G(F((l-.93)/.05)),p=s(l,.28,.38),u=s(l,.42,.5),x=s(l,.54,.6);if(R.setFromEuler(lt.set(.12,Math.sin(r*.2)*.18,0)),h.q.identity(),h.g=0,d<=.02){h.k=.001;return}if(e<12){let S=e%6,A=e>=6,w=s(l,.04+S*.03,.08+S*.03);if(w<=.01){h.k=.001;return}let V=v.includes(S),W=s(l,.6+S*.015,.7+S*.015),$=a[S][0]+(_[S][0]-a[S][0])*p,tt=a[S][1]+(_[S][1]-a[S][1])*p;$+=(g[S][0]-$)*W,tt+=(g[S][1]-tt)*W;let st=V?.25*u*(1-W):0,ct=a[S][2]*(1-p);h.q.setFromAxisAngle(C.set(0,0,1),ct),A?(h.p.set($-.02,tt+.04,st+.04),i(h,.28*w,.04,.02),h.g=V&&u>.5?.3:.6):(h.p.set($,tt,st),i(h,.46*w,.36*w,.05),h.g=V?.25+.75*u:.25)}else if(e<14){let S=v[e-12],A=s(l,.6+S*.015,.7+S*.015);if(u<=.01){h.k=.001;return}let w=_[S][0]+(g[S][0]-_[S][0])*A,V=_[S][1]+(g[S][1]-_[S][1])*A;h.p.set(w,V+.14,.12+.25*(1-A)),i(h,.09*u,.09*u,.09),h.g=1}else if(e<20){if(x<=.01){h.k=.001;return}let S=(e-14)%3,A=e>=17,w=[-1.05,0,1.05][S];A?(h.p.set(w,.82,-.02),i(h,.6*x,.09,.05),h.g=S===0?.9:.35):(h.p.set(w,.18,-.1),i(h,.78,1.45*x,.03),h.g=.05)}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let v=[.72,.26,-.2,-.66],a=-.95,_=.95,g=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},i=(s,e,r)=>G(F((s-e)/(r-e)));return(s,e,r)=>{let h=e/12%1,l=1-G(F((h-.93)/.05)),d=i(h,.22,.28),p=i(h,.66,.84),u=i(h,.7,.75),x=i(h,.76,.82);if(R.setFromEuler(lt.set(.12,Math.sin(e*.2)*.18,0)),r.q.identity(),r.g=0,l<=.02){r.k=.001;return}if(s<8){let S=s%4,A=s>=4,w=i(h,.04+S*.04,.09+S*.04);if(w<=.01){r.k=.001;return}let V=v[S],W=a-.4*(1-w);A?(r.p.set(W-.43,V-.14,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),g(r,.11,.11,.08)):(r.p.set(W,V,0),g(r,.95,.3,.08)),r.g=.3}else if(s<20){let S=(s-8)%4,A=Math.floor((s-8)/4),w=i(h,.38+S*.06,.44+S*.06);if(w<=.01){r.k=.001;return}let V=v[S],W=_-.6*(1-w),$=.95,tt=.4+.6*w;S===2&&($=.95-.45*u+.25*x,tt=tt*(1-.7*u+.7*x)),A===0?(r.p.set(W+(.95-$)/2,V,0),g(r,$,.3,.08),r.g=tt):A===1?(r.p.set(W+.43,V-.14,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),g(r,.11,.11,.08),r.g=tt):(r.p.set(0,V,-.02),g(r,.9*w,.04,.04),r.g=.5)}else if(s===20){if(d<=.01){r.k=.001;return}r.p.set(0,1.2,0),g(r,1.1*d,.26,.08),r.g=.12}else if(s<24){let S=s-21,A=i(h,.28+S*.025,.31+S*.025);if(d<=.01){r.k=.001;return}r.p.set(-.3+S*.3,1.2,.06),g(r,.1,.1,.06),r.g=.15+.85*A}else if(s===24){let S=i(h,.62,.66);if(S<=.01){r.k=.001;return}r.p.set(0,-1.15,0),g(r,1.6*S,.05,.05),r.g=.3}else if(s===25){let S=i(h,.64,.67);if(S<=.01){r.k=.001;return}r.p.set(-.75+1.5*p,-1.15,.04),g(r,.16*S,.16*S,.12),r.g=1}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.05,.2)*(1-_(r,.84,.92)),d=_(r,.55,.64),p=_(r,.62,.72);if(i<25){let u=Math.floor(i/5),x=i%5,S=-(u-2)*.3*l,A=0,w=-.9,V=u*.02,W=1;if(u===2&&(w-=1.4*d,W=1-d,V=.1),W<=.02){e.k=.001;return}let $=A+Math.sin(-S)*.95,tt=w+Math.cos(S)*.95,st=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][x];g(e,$,tt,S,st[0],st[1],V+(x?.05:0)),v(e,st[2],st[3],st[4]);let ct=u===2&&r>.22&&r<.56?.5+.5*Math.sin(s*9):0;e.g=x===0?.08:x===4?u===2?.2+.8*ct:.3:.45}else if(i<30){if(p<=.01){e.k=.001;return}let u=i-25,x=.05+1.3*(1-p),S=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][u];g(e,0,x,0,S[0],S[1],.12+(u?.05:0)),v(e,S[2],S[3],S[4]),e.g=u===0?.12:u===4?1:.55}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/9%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<7){let l=-1.65+i*.5,d=i<4?1.05*_(r,.2+i*.07,.27+i*.07):0,p=l+.07,u=Math.cos(-d),x=Math.sin(-d),S=-.07,A=.42;e.p.set(p+S*u-A*x,-.5+S*x+A*u,0),e.q.setFromAxisAngle(C.set(0,0,1),-d),v(e,.14,.84,.36),e.g=i<4?.12:.3+.2*_(r,.5,.6),i===3&&(e.k*=1)}else if(i===7){let l=_(r,.24,.34);if(l<=.01){e.k=.001;return}e.p.set(.25,-.5+.28*l,0),v(e,.22,.56*l,.42),e.g=1}else if(i===8)e.p.set(0,-.53,0),v(e,3.7,.04,.5),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.2,-.4,.4,1.2],d=Math.floor(r*4.4)%4;if(i===0)e.p.set(0,.95,0),v(e,3.2,.07,.07),e.g=.3;else if(i<21){let p=(i-1)%4,u=Math.floor((i-1)/4),x=.12*Math.sin(s*1.2+p*1.3),S=l[p],A=.95,w=S+Math.sin(x)*.62,V=A-Math.cos(x)*.62,W=d===p?1:0;if(u===0)a(e,S,A,S+Math.sin(x)*.25,A-Math.cos(x)*.25,.03,0),e.g=.3;else if(u===1)g(e,w,V,x,0,0,0),v(e,.62,.78,.05),e.g=.07;else{let $=[[[0,0,.4,.26],[-.1,0,.1,.12],[.08,.04,.14,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[0,-.04,.2,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[.07,-.12,.1,.1]],[[0,.03,.44,.16],[-.12,-.08,.1,.1],[.12,-.08,.1,.1]]][p][u-2];g(e,w,V,x+(p===2&&u===4?Math.PI/4:0),$[0],$[1],.05),v(e,$[2],$[3],.05),e.g=u===2?.2+.8*W:.4+.6*W}}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=-1.5,d=.2,p=.4,u=-.35,x=1.4,S=.6,A=_(r,.12,.26),w=_(r,.44,.56),V=_(r,.56,.66),W=_(r,.72,.76),$=r>.1&&r<.2||r>.42&&r<.52;if(i===0)e.p.set(l,d+.1,0),v(e,.36,.4,.3),e.g=$?.9:.3;else if(i===1)e.p.set(l,d-.12,0),v(e,.56,.07,.36),e.g=.3;else if(i===2)e.p.set(l+($?.06*Math.sin(s*30):0),d-.2,.05),v(e,.09,.09,.09),e.g=.6;else if(i<7){let tt=i>=5,st=tt?x:p,ct=tt?S:u,pt=i%2===0,vt=tt?_(r,.64,.68):r>.26&&r<.4?.15:W;e.p.set(st,pt?ct+.42:ct,0),v(e,pt?.24:.36,pt?.24:.56,.24),e.g=.2+.8*vt}else if(i<10){let tt=i===7?A:i===8?w:V;if(tt<=.01||tt>=.99){e.k=.001;return}let st=i===9?p:l,ct=i===9?u+.4:d,pt=i===9?x:p,vt=i===9?S+.2:u+.3;e.p.set(st+(pt-st)*tt,ct+(vt-ct)*tt+.3*Math.sin(tt*Math.PI),.15),v(e,.12,.12,.12),e.g=1}else if(i<18){if(!$){e.k=.001;return}let tt=(i-10)/8*Math.PI*2,st=.45+.35*(s*1.5%1);e.p.set(l+Math.cos(tt)*st,d+Math.sin(tt)*st,0),e.q.setFromAxisAngle(C.set(0,0,1),tt+Math.PI/2),v(e,.14,.04,.04),e.g=.7}else if(i<20){if(W<=.01){e.k=.001;return}let tt=p+.55,st=u+.75,ct=.15*W;i===18?a(e,tt-ct,st,tt-ct*.3,st-ct*.8,.06,.1):a(e,tt-ct*.3,st-ct*.8,tt+ct*1.2,st+ct,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.75,0,-.75],d=[.7,.44,.18,-.08,-.34,-.6],p=[3,0,5,1,4,2];if(i<3)e.p.set(-1.6,l[i],0),v(e,.5,.5,.3),e.g=.15+.3*(r>.1&&r<.45&&Math.floor(r*20)%3===i?1:0);else if(i===3)e.p.set(.6,.05,-.05),v(e,1.75,1.85,.05),e.g=.05;else if(i<10){let u=i-4,x=_(r,.1+u*.05,.18+u*.05),S=_(r,.5,.64);if(x<=.01){e.k=.001;return}let A=p.indexOf(u),w=d[u],V=d[A],W=w+(V-w)*S,$=-1.6,tt=l[u%3];e.p.set($+(.6-$)*x,tt+(W-tt)*x,.04+.2*Math.sin(x*Math.PI)),v(e,1.45*(.4+.6*x),.17,.05),e.g=A===0&&S>.5?1:.3}else if(i<13)e.p.set(-1.6+.12*(i-11),l[i-10]+.1,.17),v(e,.08,.08,.04),e.g=.6;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=new Pe,a=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},_=(s,e,r,h,l,d,p)=>{s.p.set((e+h)/2,(r+l)/2,p),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),a(s,Math.hypot(h-e,l-r)+d,d,d)},g=(s,e,r)=>G(F((s-e)/(r-e))),i=(s,e,r,h,l,d,p)=>{let u=Math.cos(h),x=Math.sin(h);s.p.set(e+l*u-d*x,r+l*x+d*u,p),s.q.setFromAxisAngle(C.set(0,0,1),h)};return(s,e,r)=>{let h=e/12%1,l=1-G(F((h-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(e*.2)*.18,0)),r.q.identity(),r.g=0,l<=.02){r.k=.001;return}let d=[.75,.45,.15,-.15,-.45,-.75],p=[[-1.6,1.1],[1.5,1],[-1.4,-1],[1.6,-.9],[-.2,1.3],[.2,-1.3]];if(s<12){let u=s%6,x=s>=6,S=g(h,.04+u*.03,.14+u*.03);if(S<=.01){r.k=.001;return}let A=x?-.95:0,w=p[u][0]+(A-p[u][0])*S,V=p[u][1]+(d[u]-p[u][1])*S;if(r.p.set(w,V,0),r.q.setFromAxisAngle(C.set(0,0,1),(1-S)*(u%2?.6:-.6)),x){let W=u===2?g(h,.72,.8):0;r.q.multiply(v.setFromAxisAngle(B.set(1,0,0),Math.PI*W)),a(r,.42,.22,.06),r.g=W>.5?1:.35}else a(r,1.3,.22,.05),r.g=.12}else if(s<18){let u=s-12,x=g(h,.3+u*.025,.34+u*.025);if(x<=.01){r.k=.001;return}r.p.set(.9,d[u],.05),a(r,.16*x,.16*x,.16),r.g=.5}else if(s<20){let u=g(h,.5,.56),x=h>.56&&h<.68;if(u<=.01){r.k=.001;return}r.p.set(1.55+(x?.04*Math.sin(e*28):0),s===18?.95:.76,0),a(r,s===18?.3*u:.44*u,s===18?.32:.06,.26),r.g=.3+.7*(x||h>.68?1:0)}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r>.2&&r<.26?1-(r-.2)/.06:0,d=_(r,.24,.3);if(i<6)i===0?(e.p.set(-1.35,0,0),v(e,.95,1.3,.04),e.g=.14):(e.p.set(-1.4+(i===1?0:.06),.42-(i-1)*.2,.03),v(e,i===1?.5:.7,.06,.02),e.g=.5);else if(i===6)e.p.set(.2,0,0),v(e,.82,1.5,.1),e.g=.1;else if(i===7)e.p.set(.2,.02,.06),v(e,.68,1.28,.02),e.g=.05+l;else if(i===8){if(d<=.01){e.k=.001;return}e.p.set(.2,.05,.08),v(e,.42*d,.58*d,.02),e.g=.35}else if(i<12){let p=i-9,u=_(r,.36+p*.08,.44+p*.08);if(u<=.01){e.k=.001;return}e.p.set(.2+(1.4-.2)*u,.05+(.5-p*.48-.05)*u,.1+.3*Math.sin(u*Math.PI)),v(e,.75*u,.26,.06),e.g=.6+.4*u}else if(i<14){let p=_(r,.66,.7);if(p<=.01){e.k=.001;return}let u=1.95,x=.95,S=.15*p;i===12?a(e,u-S,x,u-S*.3,x-S*.8,.06,.1):a(e,u-S*.3,x-S*.8,u+S*1.2,x+S,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/12%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<18){let l=Math.floor(i/6),d=i%6,p=Math.floor(s*7+i*5.3)%9===0;e.p.set(-1.75+d*.32+l*.08,-.45-l*.3,p?-.05:.02),v(e,.26,.24,.12),e.g=p?.55:.12}else if(i===18)e.p.set(-1,-.75,-.08),v(e,2.1,1.05,.06),e.g=.05;else if(i<28){let l=i-19,d=r*3%1;if(l===8){let u=G(F(d/.6));e.p.set(1+.9*u,-.7+8*.09+(-0-8*.09)*u+.4*Math.sin(u*Math.PI),0),v(e,.8,.05,.6),e.g=.3}else e.p.set(1,-.7+l*.09,0),v(e,.8,.05,.6),e.g=.12+.02*l}else if(i<31)e.p.set(1.9,-.7+(i-28)*.09,0),v(e,.8,.05,.6),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.8,.55],[.8,.55],[-.8,-.65],[.8,-.65]],d=Math.floor(r*4.4)%4,p=[[.8,1],[.42,1.15],[.8,1],[.8,1]];if(i<4)e.p.set(l[i][0],l[i][1],0),v(e,p[i][0],p[i][1],.04),e.g=.1;else if(i<16){let u=(i-4)%4,x=Math.floor((i-4)/4),S=d===u&&x===1,A=p[u][0]*.7;u===3&&x===2?(e.p.set(l[u][0]+.18,l[u][1]-.3,.04),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),v(e,.16,.16,.05),e.g=d===3?1:.4):u===2&&x===2?(e.p.set(l[u][0]+.22,l[u][1]-.3,.04),v(e,.14,.14,.05),e.g=d===2?1:.4):(e.p.set(l[u][0],l[u][1]+.25-x*.25,.03),v(e,A,.07,.02),e.g=S?1:.4)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.26,.32),d=_(r,.32,.42),p=_(r,.48,.58),u=_(r,.6,.68);if(i<5)if(i===0)e.p.set(-1.15,.15,0),v(e,.95,1.25,.04),e.g=.1;else{let x=.5-(i-1)*.24,S=i===2;e.p.set(-1.15,x,.03),v(e,.7,.09,.02),e.g=S?l>.5?1:.15+.6*(.5+.5*Math.sin(s*9)):.4}else if(i===5){let x=_(r,.18,.26)*(1-_(r,.34,.4));if(x<=.01){e.k=.001;return}e.p.set(-1.15+.6-.2*x,.26+.3*(1-x),.2),e.q.setFromAxisAngle(C.set(0,0,1),-.8),v(e,.5,.06,.06),e.g=.8}else if(i===6)e.p.set(0,-.85,0),v(e,.5,.3,.3),e.g=.15+.75*d;else if(i<9){let x=i===7?d:u;if(x<=.01||x>=.99){e.k=.001;return}let S=i===7?-1.15:0,A=i===7?.26:-.85,w=i===7?0:1.15,V=i===7?-.85:.26;e.p.set(S+(w-S)*x,A+(V-A)*x,.2),v(e,.11,.11,.11),e.g=1}else if(i<14){if(p<=.01){e.k=.001;return}let x=1.15+1.2*(1-p);i===9?(e.p.set(x,.15,0),v(e,.95,1.25,.04),e.g=.1):(e.p.set(x,.5-(i-10)*.24,.03),v(e,.7,.09,.02),e.g=i===11?.15+.85*u:.4)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.24),d=r>.24&&r<.3?1:0,p=-1.4,u=1.15;if(i===0)e.p.set(p,0,0),v(e,.8,.8,.5),e.g=.15;else if(i===1)e.p.set(p,.1,.26),v(e,.5,.08,.04),e.g=.9;else if(i===2)e.p.set(u,0,0),v(e,1.1,1.5,.5),e.g=.08;else if(i<6){let x=i-3,S=r>.3&&Math.floor((r-.3)*12)%3===x;e.p.set(u+.05,.4-x*.32,.26),v(e,.65,.12,.04),e.g=S?1:.25}else if(i===6)e.p.set(u-.56,-.2,0),v(e,.06,.24,.24),e.g=d?1:.3;else if(i<13){let x=i-6,S=p+.4+(u-.6-p-.4)*l,A=p+.4+(S-p-.4)*((x-1)/6),w=p+.4+(S-p-.4)*(x/6),V=W=>-.2-.35*Math.sin((W-p-.4)/(u-.6-p-.4)*Math.PI)*l;a(e,A,V(A),w,V(w),.06,0),e.g=.3}else if(i===13)e.p.set(p+.4+(u-.66-p-.4)*l,-.2,0),v(e,.16,.14,.14),e.g=.5;else if(i<17){if(r<.3){e.k=.001;return}let x=((r-.3)*3+(i-14)/3)%1,S=p+.4+(u-.6-p-.4)*x;e.p.set(S,-.2-.35*Math.sin(x*Math.PI),.08),v(e,.1,.1,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/12%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.22,.3),d=_(r,.34,.42),p=r>.46;if(i<5){if(_(r,.04+i*.03,.08+i*.03)<=.01){e.k=.001;return}e.p.set(-1.7,-.3+i*.12,0),v(e,.6,.06,.8),e.g=.2}else if(i===5){if(l<=.01){e.k=.001;return}a(e,-1.35,0,-1.35+.95*l,0,.06,0),e.g=.6}else if(i<8){if(d<=.01){e.k=.001;return}e.p.set(-.3,i===6?.25:-.25,0),v(e,.14,.42*d,.3),e.g=.5}else if(i<10){if(d<=.01){e.k=.001;return}let u=i===8;a(e,-.2,u?.12:-.12,-.2+2*d,u?.6:-.6,.05,-.05),e.g=u?.9:.2}else if(i<16){if(!p){e.k=.001;return}let u=i-10,x=((r-.46)*4+u/6)%1,S=u===0||u===3&&r<.7,A,w;if(x<.4)A=-1.35+1.15*x/.4,w=0;else{let V=(x-.4)/.6;A=-.2+2*V,w=(S?-.6:.6)*V}e.p.set(A,w,.1),v(e,.22,.16,.05),e.g=x>.4&&!S?1:.3}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.5,.62),d=_(r,.6,.66);if(i<5)i===0?(e.p.set(-1.2,0,0),v(e,.95,1.25,.05),e.g=.1+.5*d):i<4?(e.p.set(-1.25,.35-(i-1)*.25,.04),v(e,.6,.07,.02),e.g=.4+.6*d):(e.p.set(-.85,.48,.05),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),v(e,.14,.14,.05),e.g=.9);else if(i<8){let p=i-5,u=_(r,.08+p*.14,.24+p*.14);if(u<=.01||u>=.99){e.k=.001;return}e.p.set(-.6+2.3*u,.1*p-.1+.5*Math.sin(u*Math.PI),.1),e.q.setFromAxisAngle(C.set(0,0,1),.2*Math.sin(u*6)),v(e,.4,.26,.05),e.g=.45}else if(i===8){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(1.7-2.6*l,.2+.5*Math.sin(l*Math.PI),.1),e.q.setFromAxisAngle(J.set(0,1,0),s*6),v(e,.28,.28,.07),e.g=1}else if(i<11){if(d<=.01){e.k=.001;return}let p=-.55,u=-.45,x=.2*d;i===9?a(e,p-x,u,p-x*.3,u-x*.8,.07,.12):a(e,p-x*.3,u-x*.8,p+x*1.2,u+x,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.max(0,Math.sin(s*1.6))*.25*(Math.sin(s*.55)>-.2?1:0);if(i===0)e.p.set(-.9,-.4,0),v(e,1.1,.34,.6),e.g=.1;else if(i===1)e.p.set(-.9,-.1+l,.05),e.q.setFromAxisAngle(C.set(0,0,1),l*.6),v(e,1.15,.16,.24),e.g=.3+l;else if(i<4)e.p.set(-.9+(i===2?-.42:.42),-.16+l*(i===2?.6:1.4),.05),v(e,.22,.2,.28),e.g=.3;else if(i<14){let d=i-4,p=_(r,.05+d*.08,.09+d*.08);if(p<=.01){e.k=.001;return}e.p.set(1.1+(d%2?.04:-.03),-.55+d*.1+.6*(1-p),0),e.q.setFromAxisAngle(C.set(0,0,1),(d%3-1)*.06),v(e,.85,.06,.62),e.g=.12+.03*d}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F((r-.08)/.5),d=_(r,.64,.72),p=_(r,.72,.78),u=[-1.4,-.45,.5,1.45],x=S=>(l*4>S+.3?1:0)*(1-p);if(i===0)e.p.set(0,0,-.05),v(e,3.3,.04,.04),e.g=.25;else if(i===1)e.p.set(u[0],0,0),v(e,.16,.16,.16),e.g=.2+.8*x(0);else if(i===2)e.p.set(u[1],0,0),v(e,.26,.26,.26),e.g=.2+.8*x(1);else if(i<5)e.p.set(u[2]+(i===4?.12:0),i===4?.1:0,i===4?.06:0),v(e,i===4?.22:.44,i===4?.28:.3,.06),e.g=(i===4?.3:.15)+.7*x(2);else if(i<7)e.p.set(u[3],i===5?.02:.42,0),v(e,i===5?.34:.24,i===5?.52:.24,.24),e.g=.2+.8*x(3);else if(i===7){if(l<=0||l>=1||p>0){e.k=.001;return}e.p.set(-1.6+3.2*l,0,.12),v(e,.1,.1,.1),e.g=1}else if(i===8){if(d<=.01){e.k=.001;return}e.p.set(0,1.2-1.05*d,.1),e.q.setFromAxisAngle(J.set(0,1,0),s*5),v(e,.26,.26,.07),e.g=1}else if(i<11){if(p<=.01){e.k=.001;return}let S=0,A=.55,w=.2*p;i===9?a(e,S-w,A,S-w*.3,A-w*.8,.07,.12):a(e,S-w*.3,A-w*.8,S+w*1.2,A+w,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F((r-.05)/.5),d=Math.exp(-l*4),p=.55,u=r<.05?0:p+(0-p)*d*Math.cos(l*14),x=_(r,.5,.58);if(i<9){let S=Math.PI-(i+.5)/9*Math.PI,A=1.15;e.p.set(Math.cos(S)*A,-.4+Math.sin(S)*A,0),e.q.setFromAxisAngle(C.set(0,0,1),S+Math.PI/2),v(e,.34,.12+.03*i,.12),e.g=.1+.04*i+(i===Math.round(p*9-.5)?.8*x:0)}else if(i===9){let S=Math.PI-u*Math.PI;a(e,0,-.4,Math.cos(S)*.95,-.4+Math.sin(S)*.95,.06,.08),e.g=.9}else if(i===10)e.p.set(0,-.4,.1),v(e,.22,.22,.2),e.g=.6;else if(i===11)e.p.set(0,-.55,0),v(e,2.7,.06,.3),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.7,0,-.7],d=[4,3,2],p=_(r,.55,.68);if(i<3)e.p.set(-.15,l[i]-.22,0),v(e,2.3,.05,.4),e.g=.2;else if(i<6)e.p.set(-1.5,l[i-3],0),v(e,.18,.36,.1),e.g=.2+.35*(i-3);else if(i<15){let u=i-6,x=0;for(;u>=d[x];)u-=d[x],x++;let S=_(r,.06+(i-6)*.035,.12+(i-6)*.035);if(S<=.01){e.k=.001;return}let A=-1+u*.42,w=l[x],V=0;A=A+2.5*(1-S);let W=x===1&&u===1;W&&(A+=(1.65-A)*p,w+=.35*Math.sin(p*Math.PI)-0*p,V=.2*p),e.p.set(A,w,V),v(e,.3,.4,.05),e.g=W?.3+.7*p:.15+.12*x}else if(i===15){let u=_(r,.72,.78);if(u<=.01){e.k=.001;return}e.p.set(-1,l[2]+.38+.05*Math.sin(s*4),.05),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),v(e,.13*u,.13*u,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/12%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.95,.55],[.95,.55],[-.95,-.6],[.95,-.6]],d=_(r,.04,.16),p=S=>_(r,.22+S*.05,.27+S*.05),u=_(r,.42,.52),x=_(r,.6,.66);if(i<4){let S=(i-1.5)*.28*d;g(e,l[0][0],l[0][1]-.5,S,0,.5,i*.02),v(e,.5,.66,.04),e.g=.12+.05*i}else if(i===4)e.p.set(l[1][0],l[1][1],0),v(e,1,.75,.05),e.g=.1;else if(i<8){let S=i-5,A=p(S);if(A<=.01){e.k=.001;return}let w=.7*A;e.p.set(l[1][0]-.35+w/2,l[1][1]+.2-S*.2,.04),v(e,w,.07,.02),e.g=.6}else if(i<10){let S=i===8,A=l[2][0]+(S?-.45-.2*(1-u):.45+.2*(1-u));e.p.set(A,l[2][1],0),v(e,.5,.5,.3),e.g=.15+.4*u}else if(i<12){let S=i===10,A=l[2][0]+(S?-.13-.2*(1-u):.13+.2*(1-u));e.p.set(A,l[2][1]+(S?.06:-.06),0),v(e,.3,.08,.12),e.g=u>.95?1:.4}else if(i===12)e.p.set(l[3][0]-.3,l[3][1]-.2,0),v(e,.5,.18,.3),e.g=.15;else if(i===13){let S=.7-1.4*x;g(e,l[3][0]-.3,l[3][1]-.12,S,0,.3,.05),v(e,.07,.6,.07),e.g=.3+.7*x}else if(i<16){if(x<.99){e.k=.001;return}let S=((r-.66)*4+(i-14)*.5)%1;e.p.set(l[3][0]+.1+.8*S,l[3][1]+.4*Math.sin(S*Math.PI),.1),v(e,.3,.2,.04),e.g=.7*(1-S)+.2}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.42,.14,-.14,-.42],d=_(r,.62,.7),p=_(r,.7,.76);if(i===0)e.p.set(-.35,0,-.04),v(e,2.3,1.45,.06),e.g=.06;else if(i===1)e.p.set(-1.15,.12,0),v(e,.42,.5,.04),e.g=.3;else if(i<26){let u=i-2,x=Math.floor(u/6),S=u%6,A=_(r,.14+x*.1,.2+x*.1),w=-.7+S*.24+0,V=.17*(1-A)+.09*A,W=.1*(1-A)+.09*A;e.p.set(w,l[x],.03),v(e,V,W,.04+.04*A),e.g=A>.5?.25:.55}else if(i===26){if(d<=.01){e.k=.001;return}e.p.set(1.25,-.25+.6*(1-d),.1),v(e,.55,.45,.3),e.g=.6+.4*p}else if(i<30){if(d<=.01){e.k=.001;return}let u=-.25+.6*(1-d)+.22,x=.16*(1-p),S=1.25,A=u+.32+x;i===27?a(e,S-.17,u+0+x*.3,S-.17,A,.07,.1):i===28?a(e,S+.17,u+x,S+.17,A,.07,.1):a(e,S-.17,A,S+.17,A,.07,.1),e.g=.6+.4*p}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.2,.5);if(i<2)e.p.set(i?1.3:-1.3,-.35,0),v(e,.75,.9,.5),e.g=i?.15:.1+.3*l;else if(i===2)e.p.set(0,-.83,0),v(e,3.5,.06,.6),e.g=.2;else if(i===3)e.p.set(1.3,.25,.27),v(e,.42,.2,.04),e.g=.6;else if(i<7){let d=1.3-2.6*l,p=.5+.35*Math.sin(l*Math.PI),u=i-4;u===0?(e.p.set(d-.22,p,.1),v(e,.26,.26,.08)):u===1?(e.p.set(d+.1,p,.1),v(e,.48,.07,.07)):(e.p.set(d+.28,p-.09,.1),v(e,.07,.14,.07)),e.g=l>.98?1:.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=(d,p)=>[Math.cos(d)*p,-.25+Math.sin(d)*p*.38,Math.sin(d)*p*.7];if(i<12){let d=i/12*Math.PI*2+s*.15,p=(i+1)/12*Math.PI*2+s*.15,u=l(d,.95),x=l(p,.95);a(e,u[0],u[1],x[0],x[1],.07,(u[2]+x[2])/2),e.g=.3}else if(i<18){let d=i-12,p=d/6*Math.PI*2+s*.15,u=l(p,1.45),x=Math.floor(r*6.6)%6===d;e.p.set(u[0],u[1]+.12,u[2]),v(e,.3,.42,.3),e.g=x?1:.3}else if(i===18)e.p.set(0,-.25,0),v(e,.22,.22,.22),e.g=.9;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*2%1,d=1.8-1.45*_(l,0,.4)+1.3*_(l,.45,.72),p=l>.38&&l<.5;if(i<3){if(l>.8){e.k=.001;return}i===0?(e.p.set(d,.1,0),v(e,.52,.34,.05),e.g=.25):(a(e,d+(i===1?-.24:.24),.25,d,.08,.04,.04),e.g=.5)}else if(i===3)e.p.set(.12,.1,0),v(e,.1,1.3,.4),e.g=p?1:.45;else if(i===4)e.p.set(-1.25,0,0),v(e,.95,1.2,.06),e.g=.08;else if(i<10){let u=i-5,x=.7*_(r,.05+u*.12,.13+u*.12);if(x<=.01){e.k=.001;return}e.p.set(-1.6+x/2,.4-u*.2,.04),v(e,x,.06,.02),e.g=.55}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.45),d=_(r,.55,.85);if(i<2)a(e,i?.32:-.32,-1.05,i?.32:-.32,.75,.06,0),e.g=.25;else if(i<6){let p=-.8+(i-2)*.45;a(e,-.32,p,.32,p,.05,0),e.g=.2}else if(i===6)e.p.set(0,1.05,0),v(e,.8,.38,.4),e.g=.15+.85*(l>.98?1:0);else if(i<9){if(l<=.01||l>=.99){e.k=.001;return}let p=-1+1.75*l;i===7?(e.p.set(0,p,.2),v(e,.34,.24,.06)):(e.p.set(-.1,p-.15,.2),v(e,.08,.08,.06)),e.g=.55}else if(i<11){if(d<=.01||d>=.99){e.k=.001;return}let p=.85-1.85*d;i===9?(e.p.set(.9,p,.2),v(e,.34,.24,.06)):(e.p.set(1,p-.15,.2),v(e,.08,.08,.06)),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=u=>_(r,.15+u*.1,.2+u*.1),d=_(r,.5,.56),p=_(r,.6,.7)*(1-_(r,.84,.92));if(i<3)i===0?a(e,-.65,-.85,-.65,.85,.08,0):i===1?a(e,.6,-.85,.6,.85,.08,0):a(e,-.65,.85,.6,.85,.08,0),e.g=.3;else if(i===3){let u=-1.1*p;e.p.set(-.62+.6*Math.cos(u),-.02,-.6*Math.sin(u)),e.q.setFromAxisAngle(J.set(0,1,0),u),v(e,1.2,1.62,.07),e.g=.08}else if(i<6)e.p.set(.42,i===4?.22:-.22,.1+(1-p)*0),v(e,.16,.2,.12),e.g=i===4?1:.3+.7*d;else if(i===6)e.p.set(1.55,-.05,0),v(e,.5,.88,.07),e.g=.1;else if(i<10){let u=i-7,x=l(u);e.p.set(1.43+u*.12,.05,.05),v(e,.08,.08,.04),e.g=.2+.8*x}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.9,1.2],[1.9,1.1],[-1.8,-1.2],[1.9,-1.1]],d=[[-.8,.9],[.8,.9],[-.8,-.9],[.8,-.9]];if(i===0)e.p.set(0,0,-.05),v(e,1.5,1.85,.05),e.g=.07;else if(i===1)e.p.set(0,-.6,.05),v(e,.22,.22,.22),e.g=1;else if(i<6){let p=i-2,u=1.05*_(r,.1+p*.1,.18+p*.1);if(u<=.01){e.k=.001;return}e.p.set(0,.6-p*.27,.04),v(e,u,.12,.03),e.g=.55}else if(i<10){let p=i-6,u=(r*1.5+p/4)%1,x=u<.5?G(u*2):G((1-u)*2);e.p.set(l[p][0]+(d[p][0]-l[p][0])*x,l[p][1]+(d[p][1]-l[p][1])*x,.05),v(e,.14,.14,.14),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.25,.45),d=_(r,.55,.68),p=r<.5&&Math.sin(s*10)>0;if(i<8){let u=i<4?i:i+1,x=Math.floor(u/3),S=u%3;e.p.set(-1.4+S*.46,.4-x*.46,0),v(e,.42,.42,.12),e.g=.18}else if(i===8)e.p.set(-.94,.95,0),v(e,.2,.2,.2),e.g=p?1:.2;else if(i===9){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(-.7+2*l,.3+.4*Math.sin(l*Math.PI),.15),v(e,.36,.24,.05),e.g=.6}else if(i<12)e.p.set(1.45,i===10?.58:.1,0),v(e,i===10?.26:.38,i===10?.26:.6,.26),e.g=.25+.5*(l>.98?1:0);else if(i===12){if(d<=.01){e.k=.001;return}e.p.set(-.94,-.06-1*(1-d),.02),v(e,.42,.42,.14),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.5),d=_(r,.5,.6),p=r>.6&&r<.75?1:0;if(i===0)e.p.set(.45,-.55,0),v(e,1.3,.85,.8),e.g=.12+.6*p;else if(i===1)e.p.set(.45,-.12,0),v(e,.6,.03,.08),e.g=0;else if(i<4){if(d>=.99){e.k=.001;return}let u=-1.6+2.05*l,x=0+.8*Math.sin(l*Math.PI*.5)+.05*(l>=1?1:0)-.9*d;e.p.set(u,x,0),e.q.setFromAxisAngle(C.set(0,0,1),l>=1?Math.PI/2:0),i===2?(v(e,.5,.34,.05),e.g=.3):(e.p.z=.05,v(e,.1,.1,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],d=r*5,p=Math.floor(d)%4,u=d%1,x=G(F((u-.8)/.2)),S=l[p]+(l[(p+1)%4]-l[p])*x;if(i<4)e.p.set(l[i],.25,0),v(e,.72,.36,.14),e.g=Math.abs(S-l[i])<.2?.55:.15;else if(i<8){let A=i-4,w=.44,V=.27;A===0?a(e,S-w,.25+V,S+w,.25+V,.05,.08):A===1?a(e,S-w,.25-V,S+w,.25-V,.05,.08):A===2?a(e,S-w,.25-V,S-w,.25+V,.05,.08):a(e,S+w,.25-V,S+w,.25+V,.05,.08),e.g=1}else if(i===8)e.p.set(-.9,-.6,u>.75?-.06:0),v(e,.8,.38,.18),e.g=u>.75?.6:.2;else if(i===9)a(e,-1.1,-.6,-.72,-.6,.05,.12),e.g=.7;else if(i===10)a(e,-.72,-.72,-.72,-.48,.05,.12),e.g=.7;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)a(e,-2,-.55,2,-.55,.05,0),e.g=.2;else if(i<4)i===1?a(e,-.05,-.55,-.05,.75,.08,0):i===2?a(e,.65,-.55,.65,.75,.08,0):a(e,-.05,.75,.65,.75,.08,0),e.g=.4;else if(i<16){let l=(i-4)%4,d=Math.floor((i-4)/4),p=(r*1.1+l/4)%1,u=-2+4*p,x=u>.75;if(d===0)e.p.set(u,-.15,0),v(e,.42,.62,.04),e.g=x?.85:.15;else{if(!x){e.k=.001;return}let S=u,A=.45,w=.12;d===1?a(e,S-w,A,S-w*.3,A-w*.8,.05,.05):a(e,S-w*.3,A-w*.8,S+w*1.2,A+w,.05,.05),e.g=1}}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.45,.6);if(i<2){if(!(i===0?r<.25||r>.7:r>.2&&r<.45)){e.k=.001;return}e.p.set(i?1.35:-1.35,i?.6:.85,0),v(e,.6,.36,.08),e.g=i?.6:.3}else if(i<6){let d=i-2,p=d===2;e.p.set(p?.4*(1-l):0,-.95+d*.42,0),e.q.setFromAxisAngle(C.set(0,0,1),p?.25*(1-l):0),v(e,.62,.38,.4),e.g=p&&l>.95?1:.2}else if(i===6)e.p.set(.98-.25*l,-.11,0),v(e,.5,.12,.12),e.g=.5;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*1.6%1,d=1.9-.95*_(l,0,.4)+1*_(l,.45,.7),p=l>.38&&l<.48;if(i===0)e.p.set(-.3,0,-.03),v(e,1.7,1.05,.06),e.g=.06;else if(i<16){let u=i-1,x=Math.floor(u/5),S=u%5;e.p.set(-.85+S*.24,.27-x*.27,.03),v(e,.16,.14,.04),e.g=.75}else if(i===16)e.p.set(.35,.3,.05),v(e,.2,.18,.12),e.g=p?1:.55;else if(i<19){if(l>.8){e.k=.001;return}i===17?(e.p.set(d,0,.12),v(e,.6,.3,.06)):(e.p.set(d+.2,-.2,.12),v(e,.1,.12,.06)),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=-1.25+6*.27,d=-.4,p=_(r,.2,.4)*(1-_(r,.85,.92));if(i<2)e.p.set(0,i?-.4:.4,-.03),v(e,3,.4,.04),e.g=.07;else if(i<22){let u=i-2,x=Math.floor(u/10),S=u%10,A=x===1&&S===6;e.p.set(-1.25+S*.27,x?-.4+(A?.04:0):.4,.02),v(e,.17,A?.26:.18,.04),e.g=A?r>.4&&Math.sin(s*8)>0?1:.6:.4}else if(i<30){if(p<=.01){e.k=.001;return}let u=l+1.2*(1-p),x=d,S=i-22,A=S/8*Math.PI*2,w=(S+1)/8*Math.PI*2;a(e,u+Math.cos(A)*.3,x+Math.sin(A)*.3,u+Math.cos(w)*.3,x+Math.sin(w)*.3,.05,.12),e.g=.9}else if(i===30){if(p<=.01){e.k=.001;return}let u=l+1.2*(1-p);a(e,u+.22,d-.22,u+.55,d-.6,.08,.12),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.4),d=l>.98,p=-.7,u=.15;if(i<8){let x=i/8*Math.PI*2+Math.PI/8,S=(i+1)/8*Math.PI*2+Math.PI/8;a(e,p+Math.cos(x)*.85,u+Math.sin(x)*.85,p+Math.cos(S)*.85,u+Math.sin(S)*.85,.1,.02),e.g=d?1:.35}else if(i<10)e.p.set(p,u,0),e.q.setFromAxisAngle(C.set(0,0,1),i===8?0:Math.PI/4),v(e,1.15,1.15,.06),e.g=.1;else if(i===10)e.p.set(p,u,.06),v(e,.8,.14,.04),e.g=d?.9:.3;else if(i===11)a(e,p,u-.85,p,-1.2,.08,-.05),e.g=.2;else if(i===12){let x=2-1.55*l;e.p.set(x,-.95,.1),e.q.setFromAxisAngle(C.set(0,0,1),(1-l)*9),v(e,.34,.34,.08),e.g=1}else if(i===13)a(e,-1.6,-1.15,2.2,-1.15,.04,0),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.25),d=-1.4+3*.5,p=-.7+2*.45;if(i<20){let u=Math.floor(i/5),x=i%5,S=x===3&&u===2;e.p.set(-1.4+x*.5,-.7+u*.45,0),v(e,.42,.38,.05),e.g=S&&l>.98?1:.12}else if(i<22){let u=p+.3+1.6*(1-l);i===20?(e.p.set(d,u+.32,.15),v(e,.2,.2,.2)):a(e,d,u,d,u+.26,.04,.15),e.g=.9}else if(i<25){let u=i-22,x=_(r,.35+u*.08,.4+u*.08);e.p.set(1.3,-.6+u*.32,0),v(e,.3+u*.14,.18,.2),e.g=.15+.75*x}else if(i===25){let u=_(r,.62,.7);if(u<=.01){e.k=.001;return}e.p.set(1.45,.75,0),v(e,.6*u,.38,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=1.75*_(r,.15,.35)*(1-_(r,.58,.78)),d=l>1.7;if(i<12){let p=Math.floor(i/4),u=i%4;e.p.set(.35+u*.5+p%2*.25,-.45+p*.32,0),v(e,.46,.28,.4),e.g=i===5&&d?1:.15}else if(i===12){if(l<=.02){e.k=.001;return}a(e,-1.85,-.13,-1.85+l,-.13,.05,0),e.g=.45}else if(i===13)e.p.set(-1.95,-.13,0),v(e,.3,.3,.3),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.3,0,1.3],d=_(r,.15,.3),p=_(r,.4,.55),u=_(r,.6,.66);if(i===0)a(e,-1.8,-.45,1.8,-.45,.05,0),e.g=.2;else if(i<4){let x=i-1,S=x===0?1:x===1?d>.98?1:0:p>.98?1:0;e.p.set(l[x],-.62,0),v(e,.64,.28,.4),e.g=.15+.85*S}else if(i===4){let x=l[0]+1.3*d+1.3*p;e.p.set(x,0,.05),v(e,.48,.6,.05),e.g=.3}else if(i<7){if(u<=.01){e.k=.001;return}let x=.2*u;i===5?a(e,1.3-x,.75,1.3-x*.3,.75-x*.8,.07,.12):a(e,1.3-x*.3,.75-x*.8,1.3+x*1.2,.75+x,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*1.5%1,d=-.95+1.9*(l<.5?G(l*2):G((1-l)*2));if(i<2)e.p.set(i?1.35:-1.35,0,0),v(e,.7,.9,.6),e.g=.15+.4*(Math.abs(d-(i?.95:-.95))<.05?1:0);else if(i<4)a(e,-1,i===2?.17:-.17,1,i===2?.17:-.17,.05,0),e.g=.35;else if(i<9){let p=-.8+(i-4)*.4;e.p.set(p,0,0),v(e,.04,.4,.4),e.g=.2}else if(i===9)e.p.set(d,0,.02),v(e,.42,.18,.18),e.g=.3;else if(i===10)e.p.set(d,0,.02),v(e,.08,.2,.2),e.g=1;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.3,.5),d=[0,2,5];if(i===0)e.p.set(0,0,-.03),v(e,1.7,2.1,.05),e.g=.07;else if(i<9){let p=i-1,u=d.includes(p),x=u?1.3:1.3*(1-l);if(x<=.02){e.k=.001;return}e.p.set(0,.84-p*.24,.03),v(e,x,.13,.03),e.g=u?.35+.65*l:.3}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.55,-.5],[-.5,.05],[.5,-.35],[1.55,.2]],d=F((r-.05)/.6)*3,p=Math.min(2,Math.floor(d)),u=d-p;if(i<3)a(e,l[i][0],l[i][1],l[i+1][0],l[i+1][1],.06,0),e.g=.3;else if(i<7){let x=i-3;e.p.set(l[x][0],l[x][1],0),v(e,.26,.26,.26),e.g=d>=x?.9:.2}else if(i===7)a(e,-.5,.05,-.5,1.1,.04,-.05),e.g=.1;else if(i===8)e.p.set(-.5,.65,.05),v(e,.55,.1,.14),e.g=1;else if(i===9){if(r>.7){e.k=.001;return}let x=l[p],S=l[p+1];e.p.set(x[0]+(S[0]-x[0])*u,x[1]+(S[1]-x[1])*u+.25,.1),v(e,.16,.16,.16),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.45,.75],[1.45,.75],[-1.45,-.75],[1.45,-.75]],d=Math.floor(r*4.4)%4,p=r*4.4%1;if(i===0)e.p.set(0,0,0),v(e,.6,.6,.6),e.g=.35;else if(i<5){let u=i-1;a(e,0,0,l[u][0]*.82,l[u][1]*.82,.04,-.05),e.g=u===d?.5:.12}else if(i<9){let u=i-5;e.p.set(l[u][0],l[u][1],0),v(e,.42,.42,.3),e.g=u===d&&p>.5?1:.15}else if(i===9){let u=G(F(p/.5));e.p.set(l[d][0]*u,l[d][1]*u,.1),v(e,.12,.12,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.05,.55),d=_(r,.55,.65),p=r>.62&&r<.72?1:0;if(i<13){let u=-1.7+i*.25;a(e,u,-.1,u,i%3?0:.08,.03,0),e.g=.25}else if(i===13)a(e,-1.75,-.1,1.3,-.1,.04,0),e.g=.2;else if(i===14)e.p.set(1.55,-.8,0),v(e,.7,.6,.6),e.g=.12;else if(i===15)e.p.set(1.55,-.48,0),v(e,.76,.06,.66),e.g=.2+.8*p;else if(i===16){if(d>=.99){e.k=.001;return}e.p.set(-1.6+3.15*l,.3-1*d,0),v(e,.42*(1-.5*d),.5*(1-.5*d),.04),e.g=.4}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(r*4.4)%4,d=[[.6,.35],[1.3,.35],[.6,-.35],[1.3,-.35]];if(i===0)e.p.set(-.9,0,-.03),v(e,1.05,1.35,.05),e.g=.07;else if(i<5){let p=i-1;e.p.set(-.9,.42-p*.28,.03),v(e,.75,.1,.03),e.g=p===l?1:.35}else if(i<9){let p=i-5;e.p.set(d[p][0],d[p][1],p===l?-.08:0),v(e,.56,.5,.2),e.g=p===l?1:.15}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.4,.6)*(1-_(r,.8,.88));if(i<4)i===0?a(e,-1.3,.85,.9,.85,.06,0):i===1?a(e,-1.3,-.85,.9,-.85,.06,0):a(e,i===2?-1.3:.9,-.85,i===2?-1.3:.9,.85,.06,0),e.g=.3;else if(i===4)e.p.set(-.2,.68,0),v(e,2.2,.28,.04),e.g=.12;else if(i<10){let d=i-5,p=_(r,.05+d*.06,.15+d*.06);if(p<=.01){e.k=.001;return}e.p.set(-.95+d*.33,.6-1.25*p,0),e.q.setFromAxisAngle(C.set(0,0,1),(1-p)*3),v(e,.16,.16,.16),e.g=.6}else if(i===10)e.p.set(1.75,.2,0),v(e,.3,.3,.3),e.g=.1;else if(i===11){if(l<=.01){e.k=.001;return}a(e,1.6,.2,1.6-.62*l,.2,.04,0),e.g=.1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<4)e.p.set(-.1,.6-i*.4,0),v(e,1.7,.14,.04),e.g=i===3?.5:.25;else if(i<8)e.p.set(-1.2,.6-(i-4)*.4,0),v(e,.22,.22,.1),e.g=.15;else if(i<11){let l=i-8,d=_(r,.1+l*.12,.18+l*.12);if(d<=.01){e.k=.001;return}let p=.6-l*.4;a(e,-1.35,p,-1.35+2.4*d,p,.05,.06),e.g=.35}else if(i<13){let l=_(r,.5,.56);if(l<=.01){e.k=.001;return}let d=.14*l;i===11?a(e,-1.2-d,-.6,-1.2-d*.3,-.6-d*.8,.07,.12):a(e,-1.2-d*.3,-.6-d*.8,-1.2+d*1.2,-.6+d,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.3,.7),d=-1.5+3.1*l,p=_(r,.82,.9);if(i===0)e.p.set(0,-.5,0),v(e,3.1,.08,.9),e.g=.2;else if(i===1){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(d,-.2,0),v(e,.08,.5,.9),e.g=.9}else if(i<8){let u=i-2,x=-1.1+u*.42,S=Math.max(x,d+.14),A=-.36;if(r>.8?(S=x,A=-.36+1.2*(1-p)):S>1.55&&(A-=(S-1.55)*3),A<-1.4){e.k=.001;return}e.p.set(Math.min(S,1.9),A,0),v(e,.2,.2,.2),e.g=.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.3,.45);if(i<4)i===0?a(e,-1.2,.8,1,.8,.09,0):i===1?a(e,-1.2,-.8,1,-.8,.09,0):a(e,i===2?-1.2:1,-.8,i===2?-1.2:1,.8,.09,0),e.g=.35;else if(i===4)e.p.set(-.1,0,-.04),v(e,2.1,1.5,.04),e.g=.06;else if(i<7)i===5?a(e,-1,-.65,-.3,.2,.07,.02):a(e,-.3,.2,.6,-.65,.07,.02),e.g=.4;else if(i===7)e.p.set(.55,.4,.02),v(e,.22,.22,.05),e.g=.6;else if(i===8){if(l<=.01){e.k=.001;return}e.p.set(1+.6*(1-l),-.8-.5*(1-l),.12+.4*(1-l)),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+(1-l)*4),v(e,.36,.36,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.15,.6),d=.14*Math.sin(s*2.2)*(1-l),p=-d*4;if(i===0)g(e,0,0,d,0,0,0),v(e,3,.42,.42),e.g=.12;else if(i===1)g(e,0,0,d,0,0,.22),v(e,.9,.22,.04),e.g=.05;else if(i<4)g(e,0,0,d,i===2?-.16:.16,0,.23),v(e,.03,.24,.04),e.g=.5;else if(i===4)g(e,0,0,d,F(p,-.36,.36),0,.25),v(e,.18,.15,.04),e.g=.4+.6*l;else if(i<7)g(e,0,0,d,i===5?-1.1:1.1,0,.22),v(e,.24,.24,.04),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*2%1,d=l<.3?-.7*G(l/.3):-.7+.7*G(F((l-.3)/.12)),p=l>.42&&l<.7?(l-.42)/.28:-1,u=1.2,x=.25,S=.7+d;if(i===0)e.p.set(-.3,-.75,0),v(e,.9,.3,.7),e.g=p>=0&&p<.2?1:.25;else if(i===1){let A=u-Math.cos(S)*1.35,w=x-Math.sin(S)*1.35;a(e,u,x,A,w,.08,.05),e.g=.35}else if(i===2){let A=u-Math.cos(S)*1.45,w=x-Math.sin(S)*1.45;e.p.set(A,w,.05),e.q.setFromAxisAngle(C.set(0,0,1),S),v(e,.3,.6,.3),e.g=.5}else if(i<14){if(p<0){e.k=.001;return}let A=i-3,w=A/11*Math.PI*2,V=.5+1.1*p;e.p.set(-.3+Math.cos(w)*V,-.75+Math.sin(w)*V*.35,Math.sin(w)*V*.5),v(e,.12,.05,.05),e.g=1-p*.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.2,.45),d=_(r,.45,.6);if(i<5){let p=i-d;if(i===0&&d>.98){e.k=.001;return}e.p.set(-.2+p*.12,-.55+p*.16,p*.05),v(e,1.3,.05,1),e.g=.1+.05*i}else if(i===5){if(l<=.01){e.k=.001;return}let p=5-d;e.p.set(-.2+p*.12+1.8*(1-l),-.55+p*.16+.5*Math.sin((1-l)*Math.PI),p*.05),v(e,1.3,.05,1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(r*3.3)%3,d=[-1.25,0,1.25];if(i<3)e.p.set(d[i],0,-.06),v(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<7){let p=i-3,u=d[0],x=p<2?-1:1,S=p%2===0;a(e,u+x*.35,0,u+x*.15,S?.22:-.22,.06,.04),e.g=l===0?1:.35}else if(i<12){let p=i-7,u=p/5*Math.PI*2;e.p.set(d[1]+Math.cos(u)*.3,Math.sin(u)*.3,.04),v(e,.14,.14,.08),e.g=l===1?1:.35}else if(i<15){let p=i-12,u=.2+p*.18+(l===2?.08*Math.sin(s*4+p):0);e.p.set(d[2]-.25+p*.25,-.35+u/2,.04),v(e,.16,u,.1),e.g=l===2?1:.35}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(r*3.3)%3,d=[-1.25,0,1.25];if(i<3)e.p.set(d[i],0,-.06),v(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<6){let p=i-3;e.p.set(d[0],.25-p*.25,.04),v(e,.62,.18,.2),e.g=.25}else if(i<9){let p=i-6,u=l===0&&Math.sin(s*7+p*2)>0;e.p.set(d[0]+.2,.25-p*.25,.16),v(e,.06,.06,.04),e.g=u?1:.3}else if(i<13){let p=i-9,u=[[-.3,.3],[.3,.3],[.3,0],[0,-.35],[-.3,0],[-.3,.3]],x=u[p],S=u[p+1];a(e,d[1]+x[0],x[1],d[1]+S[0],S[1],.07,.04),e.g=l===1?1:.35}else if(i<21){let p=i-13,u=p/8*Math.PI*2+(l===2?s*1.5:0);g(e,d[2],0,u,.3,0,.04),v(e,.14,.12,.1),e.g=l===2?1:.35}else if(i===21)e.p.set(d[2],0,.04),v(e,.38,.38,.1),e.g=l===2?.6:.25;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)e.p.set(-.4,-.1,-.05),v(e,1.3,1.9,.5),e.g=.08;else if(i<13){let l=i-1,d=Math.floor(l/3),p=l%3,u=Math.floor(s*1.3+l*2.7)%4===0;e.p.set(-.75+p*.35,.55-d*.38,.22),v(e,.22,.24,.04),e.g=u?1:.2}else if(i===13)e.p.set(-.4,-.88,.22),v(e,.3,.34,.04),e.g=.4;else if(i===14)a(e,-.4,.85,-.4,1.35,.04,0),e.g=.4;else if(i===15)e.p.set(-.25,1.24+.02*Math.sin(s*3),0),e.q.setFromAxisAngle(J.set(0,1,0),.3*Math.sin(s*3)),v(e,.3,.18,.03),e.g=.8;else if(i===16){let l=_(r,.3,.45);e.p.set(1.2,.1,0),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+l*Math.PI/2),v(e,.6,.6,.12),e.g=.2+.8*l}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.35,.45],[-.2,.75],[.1,.82],[.35,.62],[.32,.35],[.05,.15],[0,-.15]];if(i<6)a(e,l[i][0]-.9,l[i][1],l[i+1][0]-.9,l[i+1][1],.11,0),e.g=.55;else if(i===6)e.p.set(-.9,-.5,0),v(e,.18,.18,.18),e.g=.5+.5*Math.sin(s*3);else if(i<9){let d=i===7?-1:1;e.p.set(1+d*.38,-.25,0),e.q.setFromAxisAngle(C.set(0,0,1),d*.18),v(e,.75,.06,.95),e.g=.2}else if(i<13){let d=i-9,p=d<2?-1:1;e.p.set(1+p*.38,-.15-.002,-.2+d%2*.3),e.q.setFromAxisAngle(C.set(0,0,1),p*.18),v(e,.5,.03,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.25,.5),d=_(r,.85,.93);if(i<5){let p=i,u=p===3,x=u?l*(1-d):0,S=-.8+p*.62,A=-.2,w=0;u?(S=S+(-.8-.62-S)*x,A+=.7*Math.sin(x*Math.PI),w=.3*x):p<3&&(S+=.62*l*(1-d)),e.p.set(S,A,w),v(e,.5,.66,.06),e.g=u?.5:.15}else if(i<7){let p=l*(1-d),u=-.8+3*.62+(-.8-.62-(-.8+3*.62))*p,x=-.2+.7*Math.sin(p*Math.PI);i===5?a(e,u+.18,x+.3,u+.18,x+.72,.04,.35*p+.05):(e.p.set(u+.32,x+.62,.35*p+.05),v(e,.26,.17,.03)),e.g=1}else if(i===7)a(e,-1.6,-.6,2,-.6,.04,0),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],d=F((r-.05)/.7)*3,p=u=>d>=u?1:0;if(i<4)e.p.set(l[i],-.45,0),v(e,.62,.62,.2),e.g=.1+.25*p(i);else if(i===4)e.p.set(l[0],-.45,.12),v(e,.14,.14,.08),e.g=.3+.7*p(0);else if(i<12){let u=i-5,x=u/7*Math.PI*2,S=(u+1)/7*Math.PI*2;a(e,l[1]+Math.cos(x)*.17,-.45+Math.sin(x)*.17,l[1]+Math.cos(S)*.17,-.45+Math.sin(S)*.17,.05,.12),e.g=.3+.7*p(1)}else if(i<14){let u=i===12?1:-1;a(e,l[2]-.18,-.45-.18*u,l[2]+.18,-.45+.18*u,.07,.12),e.g=.3+.7*p(2)}else if(i<16)i===14?a(e,l[3]-.02-.15,-.45,l[3]-.02-.15*.3,-.45-.15*.8,.07,.12):a(e,l[3]-.02-.15*.3,-.45-.15*.8,l[3]-.02+.15*1.2,-.45+.15,.07,.12),e.g=.3+.7*p(3);else if(i===16){if(r>.82){e.k=.001;return}let u=Math.min(2,Math.floor(d)),x=d-u,S=l[u]+(l[u+1]-l[u])*G(F(x*1.6));e.p.set(S,.3,.05),v(e,.5,.32,.05),e.g=.45}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=s*.7;if(i===0)e.p.set(0,0,0),v(e,1.1,.8,.12),e.g=.1;else if(i<4)e.p.set(-.1,.22-(i-1)*.2,.08),v(e,i===1?.8:.6,.07,.03),e.g=.45;else if(i<13){let d=Math.floor((i-4)/3),p=(i-4)%3,u=l+d/3*Math.PI*2,x=Math.cos(u)*1.5,S=Math.sin(u)*.55,A=Math.sin(u)*.9,w=.3+.7*F(Math.sin(u)*-1+.2);if(d===0)p===0?a(e,x-.2,S-.2,x+.12,S+.12,.07,A):p===1?(e.p.set(x+.16,S+.16,A),v(e,.16,.16,.08)):(e.p.set(x-.22,S-.22,A),v(e,.1,.1,.08));else if(d===1){let V=p*1.8,W=V+1.4;a(e,x+Math.cos(V)*.18,S+Math.sin(V)*.18,x+Math.cos(W)*.18,S+Math.sin(W)*.18,.06,A)}else if(p===0)a(e,x-.15,S,x-.05,S-.12,.06,A);else if(p===1)a(e,x-.05,S-.12,x+.18,S+.15,.06,A);else{e.k=.001;return}e.g=w}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=d=>_(r,.08+d*.13,.16+d*.13);if(i===0)e.p.set(0,-.05,0),v(e,1.4,1.85,.06),e.g=.07;else if(i===1)e.p.set(0,.92,.04),v(e,.6,.18,.12),e.g=.5;else if(i<5){let d=i-2,p=.95*l(d);if(p<=.01){e.k=.001;return}e.p.set(-.45+p/2,.55-d*.3,.04),v(e,p,.09,.02),e.g=.55}else if(i<8){let d=i-5;e.p.set(-.55,.55-d*.3,.05),v(e,.1,.1,.05),e.g=.2+.8*l(d)}else if(i<12){let d=l(3);if(d<=.01){e.k=.001;return}let p=i-8,u=-.5,x=.85*d,S=.45*d;p===0?a(e,-x/2,u+S/2,x/2,u+S/2,.04,.05):p===1?a(e,-x/2,u-S/2,x/2,u-S/2,.04,.05):a(e,p===2?-x/2:x/2,u-S/2,p===2?-x/2:x/2,u+S/2,.04,.05),e.g=.8}else if(i<14){if(l(3)<=.01){e.k=.001;return}i===12?a(e,-.3,-.65,-.05,-.38,.04,.05):a(e,-.05,-.38,.25,-.65,.04,.05),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=new Pe,a=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},_=(s,e,r,h,l,d,p)=>{s.p.set((e+h)/2,(r+l)/2,p),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),a(s,Math.hypot(h-e,l-r)+d,d,d)},g=(s,e,r)=>G(F((s-e)/(r-e))),i=(s,e,r,h,l,d,p)=>{let u=Math.cos(h),x=Math.sin(h);s.p.set(e+l*u-d*x,r+l*x+d*u,p),s.q.setFromAxisAngle(C.set(0,0,1),h)};return(s,e,r)=>{let h=e/10%1,l=1-G(F((h-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(e*.2)*.18,0)),r.q.identity(),r.g=0,l<=.02){r.k=.001;return}let d=x=>g(h,.05+x*.07,.11+x*.07),p=g(h,.4,.5),u=g(h,.5,.85);if(s<5){if(p>.98){r.k=.001;return}if(s===0)r.p.set(0,0,0),a(r,1.2*(1-.7*p),1.5*(1-.7*p),.04),r.g=.12;else{let x=s-1,S=.9*d(x)*(1-p);if(S<=.01){r.k=.001;return}r.p.set(-.45+S/2,.45-x*.28,.03),a(r,S,.08,.02),r.g=.55}}else if(s<8){if(p<.98){r.k=.001;return}let x=1.9*u,S=.9*Math.sin(u*Math.PI*.8)-.1,A=.5*Math.cos(u*Math.PI*.8),w=[[.45,0],[-.35,.22],[-.2,0],[-.35,-.12]];s===5?(i(r,x,S,A,.05,.11,.05),a(r,.8,.04,.04),r.q.multiply(v.setFromAxisAngle(C.set(0,0,1),-.27))):s===6?(i(r,x,S,A,.05,-.05,.05),a(r,.7,.04,.04),r.q.multiply(v.setFromAxisAngle(C.set(0,0,1),.15))):(i(r,x,S,A,-.05,.03,0),a(r,.62,.2,.03)),r.g=.6+.4*u}else if(s<14){if(p<.98||u<.05){r.k=.001;return}let x=s-8,S=u-x*.05;if(S<=0){r.k=.001;return}r.p.set(1.9*S,.9*Math.sin(S*Math.PI*.8)-.1,0),a(r,.06,.06,.06),r.g=.9-x*.12}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let v=[-.746,-.972,-.596,-.972,-.446,-.972,-.296,-.972,-.146,-.972,.004,-.972,.154,-.972,.304,-.972,.454,-.972,.604,-.972,.754,-.972,-1.046,-.822,-.896,-.822,-.746,-.822,-.596,-.822,-.446,-.822,-.296,-.822,-.146,-.822,.004,-.822,.154,-.822,.304,-.822,.454,-.822,.604,-.822,.754,-.822,-1.196,-.672,-1.046,-.672,-.896,-.672,-.746,-.672,-.596,-.672,-.446,-.672,-.296,-.672,-.146,-.672,.004,-.672,.154,-.672,.304,-.672,.454,-.672,.604,-.672,.754,-.672,-1.346,-.522,-1.196,-.522,-1.046,-.522,-.896,-.522,-.746,-.522,-.596,-.522,-.446,-.522,-.296,-.522,-.146,-.522,.004,-.522,.154,-.522,.304,-.522,.454,-.522,.604,-.522,.754,-.522,.904,-.522,-1.346,-.372,-1.196,-.372,-1.046,-.372,-.896,-.372,-.746,-.372,-.596,-.372,-.446,-.372,-.296,-.372,-.146,-.372,.004,-.372,.154,-.372,.304,-.372,.454,-.372,.604,-.372,.754,-.372,.904,-.372,-1.496,-.222,-1.346,-.222,-1.196,-.222,-1.046,-.222,-.896,-.222,-.746,-.222,-.596,-.222,-.446,-.222,-.296,-.222,-.146,-.222,.004,-.222,.154,-.222,.304,-.222,.454,-.222,.604,-.222,.754,-.222,.904,-.222,1.054,-.222,1.204,-.222,.154,-.072,.304,-.072,.454,-.072,.604,-.072,.754,-.072,.904,-.072,1.054,-.072,1.204,-.072,.454,.078,.604,.078,.754,.078,.904,.078,1.054,.078,1.204,.078,.604,.228,.754,.228,.904,.228,1.054,.228,1.204,.228,.754,.378,.904,.378,1.054,.378,1.204,.378,1.354,.378,1.504,.378,.904,.528,1.054,.528,1.204,.528,1.354,.528,1.504,.528,1.054,.678,1.204,.678,1.354,.678,1.504,.678,1.204,.828,1.354,.828,1.504,.828,1.354,.978],a=127,_=1.34,g=.972,i=[],s=0;for(let d=0;d<a;d++)i[d]=Math.hypot(v[2*d]-_,v[2*d+1]-g),s=Math.max(s,i[d]);let e=(d,p,u,x)=>{d.k=p,d.h=u/.3/p,d.d=x/.16/p},r=(d,p,u,x,S,A,w)=>{d.p.set((p+x)/2,(u+S)/2,w),d.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(S-u,x-p)),e(d,Math.hypot(x-p,S-u)+A,A,A)},h=(d,p,u)=>G(F((d-p)/(u-p))),l=(d,p,u,x,S,A,w)=>{let V=Math.cos(x),W=Math.sin(x);d.p.set(p+S*V-A*W,u+S*W+A*V,w),d.q.setFromAxisAngle(C.set(0,0,1),x)};return(d,p,u)=>{let x=p/10%1,S=1-G(F((x-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(p*.2)*.18,0)),u.q.identity(),u.g=0,S<=.02){u.k=.001;return}let A=F(x/.45),w=h(x,.4,.55),V=(x-.55)*2.2%1;if(d<a){let W=G(F(A*1.6-i[d]/s*.6));if(W<=.01){u.k=.001;return}let $=Math.max(0,1-i[d]/(.15*3));u.p.set(v[2*d],v[2*d+1],-.15+.15*W+.05*$*Math.sin(p*2-i[d]*4)),e(u,.15*.82*W,.15*.82*W,.06+.1*$),u.g=.12+.5*$*w}else if(d===a){if(w<=.01){u.k=.001;return}let W=g+.45+.6*(1-w)-.06*Math.abs(Math.sin(w*Math.PI*2))*(1-w);u.p.set(_,W,.35),e(u,.24,.24,.24),u.g=1}else if(d===a+1){if(w<=.01){u.k=.001;return}r(u,_,g+.05,_,g+.33+.6*(1-w),.06,.3),u.g=.9}else if(d<a+18){if(x<.55){u.k=.001;return}let W=d-a-2,$=.12+V*.6,tt=W/16*Math.PI*2,st=(W+1)/16*Math.PI*2;r(u,_+Math.cos(tt)*$,g+Math.sin(tt)*$,_+Math.cos(st)*$,g+Math.sin(st)*$,.035,.05),u.g=.9*(1-V)}else{u.k=.001;return}u.p.applyQuaternion(R),u.q.premultiply(R)}})(),(()=>{let v=[.012,-1.181,.105,-1.181,-.081,-1.088,.012,-1.088,.105,-1.088,-.081,-.995,.012,-.995,.105,-.995,.198,-.995,-.174,-.902,-.081,-.902,.012,-.902,.105,-.902,.198,-.902,-.174,-.809,-.081,-.809,.012,-.809,.105,-.809,.198,-.809,-.267,-.716,-.174,-.716,-.081,-.716,.012,-.716,.105,-.716,.198,-.716,.291,-.716,-.267,-.623,-.174,-.623,-.081,-.623,.012,-.623,.105,-.623,.198,-.623,.291,-.623,-.36,-.53,-.267,-.53,-.174,-.53,-.081,-.53,.012,-.53,.105,-.53,.198,-.53,.291,-.53,-.36,-.437,-.267,-.437,-.174,-.437,-.081,-.437,.012,-.437,.105,-.437,.198,-.437,.291,-.437,-.36,-.344,-.267,-.344,-.174,-.344,-.081,-.344,.012,-.344,.105,-.344,.198,-.344,.291,-.344,-.453,-.251,-.36,-.251,-.267,-.251,-.174,-.251,-.081,-.251,.012,-.251,.105,-.251,.198,-.251,.291,-.251,-.453,-.158,-.36,-.158,-.267,-.158,-.174,-.158,-.081,-.158,.012,-.158,.105,-.158,.198,-.158,.291,-.158,-.453,-.065,-.36,-.065,-.267,-.065,-.174,-.065,-.081,-.065,.012,-.065,.105,-.065,.198,-.065,.291,-.065,-.453,.028,-.36,.028,-.267,.028,-.174,.028,-.081,.028,.012,.028,.105,.028,.198,.028,.291,.028,-.453,.121,-.36,.121,-.267,.121,-.174,.121,-.081,.121,.012,.121,.105,.121,.198,.121,.291,.121,-.453,.214,-.36,.214,-.267,.214,-.174,.214,-.081,.214,.012,.214,.105,.214,.198,.214,.291,.214,-.453,.307,-.36,.307,-.267,.307,-.174,.307,-.081,.307,.012,.307,.105,.307,.198,.307,.291,.307,-.453,.4,-.36,.4,-.267,.4,-.174,.4,-.081,.4,.012,.4,.105,.4,.198,.4,.291,.4,-.453,.493,-.36,.493,-.267,.493,-.174,.493,-.081,.493,.012,.493,.105,.493,.198,.493,.291,.493,.384,.493,.477,.493,-.453,.586,-.36,.586,-.267,.586,-.174,.586,-.081,.586,.012,.586,.105,.586,.198,.586,.291,.586,.384,.586,.477,.586,-.453,.679,-.36,.679,-.267,.679,-.174,.679,-.081,.679,.012,.679,.105,.679,.198,.679,.291,.679,.384,.679,-.36,.772,-.267,.772,-.174,.772,-.081,.772,.012,.772,.105,.772,.198,.772,.291,.772,-.36,.865,-.267,.865,-.174,.865,-.081,.865,.012,.865,.105,.865,.198,.865,.291,.865,-.267,.958,-.174,.958,-.081,.958,.012,.958,.105,.958,.198,.958,-.081,1.051,.012,1.051,.384,1.051,.291,1.144,.384,1.144,.477,1.144,.57,1.144,.291,1.237,.384,1.237,.477,1.237],a=193,_=-.208,g=.754,i=[],s=0;for(let d=0;d<a;d++)i[d]=Math.hypot(v[2*d]-_,v[2*d+1]-g),s=Math.max(s,i[d]);let e=(d,p,u,x)=>{d.k=p,d.h=u/.3/p,d.d=x/.16/p},r=(d,p,u,x,S,A,w)=>{d.p.set((p+x)/2,(u+S)/2,w),d.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(S-u,x-p)),e(d,Math.hypot(x-p,S-u)+A,A,A)},h=(d,p,u)=>G(F((d-p)/(u-p))),l=(d,p,u,x,S,A,w)=>{let V=Math.cos(x),W=Math.sin(x);d.p.set(p+S*V-A*W,u+S*W+A*V,w),d.q.setFromAxisAngle(C.set(0,0,1),x)};return(d,p,u)=>{let x=p/10%1,S=1-G(F((x-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(p*.2)*.18,0)),u.q.identity(),u.g=0,S<=.02){u.k=.001;return}let A=F(x/.45),w=h(x,.4,.55),V=(x-.55)*2.2%1;if(d<a){let W=G(F(A*1.6-i[d]/s*.6));if(W<=.01){u.k=.001;return}let $=Math.max(0,1-i[d]/(.093*3));u.p.set(v[2*d],v[2*d+1],-.15+.15*W+.05*$*Math.sin(p*2-i[d]*4)),e(u,.093*.82*W,.093*.82*W,.06+.1*$),u.g=.12+.5*$*w}else if(d===a){if(w<=.01){u.k=.001;return}let W=g+.45+.6*(1-w)-.06*Math.abs(Math.sin(w*Math.PI*2))*(1-w);u.p.set(_,W,.35),e(u,.24,.24,.24),u.g=1}else if(d===a+1){if(w<=.01){u.k=.001;return}r(u,_,g+.05,_,g+.33+.6*(1-w),.06,.3),u.g=.9}else if(d<a+18){if(x<.55){u.k=.001;return}let W=d-a-2,$=.12+V*.6,tt=W/16*Math.PI*2,st=(W+1)/16*Math.PI*2;r(u,_+Math.cos(tt)*$,g+Math.sin(tt)*$,_+Math.cos(st)*$,g+Math.sin(st)*$,.035,.05),u.g=.9*(1-V)}else{u.k=.001;return}u.p.applyQuaternion(R),u.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.6),d=-1.6,p=1.6,u=x=>[d+(p-d)*x,-.4+1.3*Math.sin(x*Math.PI)];if(i<2)e.p.set(i?p:d,-.55,0),v(e,i?.42:.5,i?.42:.5,.4),e.g=i?.15+.85*(l>.98?1:0):.6;else if(i<16){let x=i-2,S=u((x+.5)/14);e.p.set(S[0],S[1],0),v(e,.07,.07,.07),e.g=(x+.5)/14<l?.7:.2}else if(i===16){if(l<=.01||l>=.99){e.k=.001;return}let x=u(l);e.p.set(x[0],x[1],.08),v(e,.18,.18,.18),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.5)*(1-_(r,.86,.94)),d=Math.abs(Math.sin(s*6))*.04*(l>.02&&l<.98?1:0);if(i===0)e.p.set(0,.05,-.1),v(e,.9,1,.5),e.g=.1;else if(i===1)e.p.set(0,-.25,.16),v(e,.26,.4,.04),e.g=.3+.5*(l>.98?1:0);else if(i===2)a(e,.3,.55,.3,1,.04,0),e.g=.4;else if(i===3)e.p.set(.44,.92+.02*Math.sin(s*3),0),v(e,.26,.15,.03),e.g=1;else if(i<8){let p=i-4,u=p<2?-1:1,x=p%2===0,S=u*(1.7-1.2*l);e.p.set(S,x?-.1+d:-.4+d,.2),v(e,x?.2:.26,x?.2:.42,.2),e.g=u<0?.55:.3}else if(i===8)a(e,-2,-.65,2,-.65,.04,0),e.g=.18;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=p=>_(r,.1+p*.1,.22+p*.1),d=(p,u,x,S)=>{let A=[[-.12,.12],[.12,.12],[-.12,-.12],[.12,-.12]][S];p.p.set(u+A[0],x+A[1],.04),v(p,.16,.16,.06)};if(i<5){let p=i,u=-1.7+.9*p;e.p.set(u,0,0),v(e,.6,.6,.12),e.g=p===0?.3:.08}else if(i<25){let p=Math.floor((i-5)/4),u=(i-5)%4,x=p===0?1:l(p-1);if(x<=.01){e.k=.001;return}let S=-1.7+.9*p*x;d(e,S,0+.3*Math.sin(x*Math.PI)*(p?1:0),u),e.g=u===1?1:.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.55,.38],[.55,.38],[-.55,-.38],[.55,-.38]],d=Math.floor(r*4.4)%4,p=_(r,.55,.65)*(1-_(r,.88,.94));if(i<4)e.p.set(l[i][0],l[i][1],0),v(e,1,.68,.06),e.g=.08;else if(i<12){let u=Math.floor((i-4)/2),x=(i-4)%2===0;e.p.set(l[u][0],l[u][1]+(x?.08:-.2),.04),v(e,x?.2:.42,.2,.08),e.g=u===d?.7:.3}else if(i<16){let u=i-12,x=l[d],S=.52,A=.36;u===0?a(e,x[0]-S,x[1]+A,x[0]+S,x[1]+A,.05,.06):u===1?a(e,x[0]-S,x[1]-A,x[0]+S,x[1]-A,.05,.06):a(e,u===2?x[0]-S:x[0]+S,x[1]-A,u===2?x[0]-S:x[0]+S,x[1]+A,.05,.06),e.g=1}else if(i<19){if(p<=.01){e.k=.001;return}let u=1.55+.8*(1-p);i===16?(e.p.set(u,0,0),v(e,.5,.7,.04),e.g=.15):(e.p.set(u,.12-(i-17)*.2,.03),v(e,.32,.06,.02),e.g=.6)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F(r/.7)*10,d=Math.floor(i/20),p=i%20;if(d<10){let u=.26+d*.15,x=F(l-d);if(x<=.01){e.k=.001;return}let S=p/20*Math.PI*2,A=(p+1)/20*Math.PI*2,w=u*(.85+.15*x),V=W=>1+.05*Math.sin(W*3+d);a(e,Math.cos(S)*w*V(S),Math.sin(S)*w*V(S)*.95,Math.cos(A)*w*V(A),Math.sin(A)*w*V(A)*.95,.065+.025*(d===9?1:0),-d*.02),e.g=d===9?.4+.6*x:.2+.03*d}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.15,.45),d=_(r,.45,.55),p=1-l*(1-_(r,.85,.93)),u=[[-1.4,.7,.5],[1.3,.8,-.4],[-1.2,-.8,-.3],[1.4,-.6,.6]];if(i<4){let x=i,S=u[x][0]*p,A=-.3+x*.12+(u[x][1]-(-.3+x*.12))*p;e.p.set(S,A,x*.03),e.q.setFromAxisAngle(C.set(0,0,1),u[x][2]*p),v(e,1.1,.08,.75),e.g=x===3?.2+.8*d*(1-p):.15+.05*x}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.15,.4)*(1-_(r,.8,.92)),d=[[-1.5,.7],[1.4,.8],[-1.3,-.8],[1.5,-.6],[0,1.1]];if(i<5){let p=d[i][0]*(1-l),u=d[i][1]*(1-l);e.p.set(p,u,0),e.q.setFromAxisAngle(C.set(0,0,1),(1-l)*(i-2)*.3),v(e,.45+.35*l,.45+.35*l,.4),e.g=l>.95?1:.18}else if(i<10){if(l>.9){e.k=.001;return}let p=d[i-5],u=d[(i-3)%5];a(e,p[0]*(1-l),p[1]*(1-l),u[0]*(1-l),u[1]*(1-l),.03,-.1),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*2%1,d=-1.8+1.2*_(l,0,.4)-1*_(l,.45,.72),p=l>.38&&l<.5;if(i===0)e.p.set(1.1,0,0),v(e,.95,1.2,.05),e.g=.1;else if(i<4)e.p.set(1.1,.35-(i-1)*.25,.04),v(e,.6,.07,.02),e.g=.45;else if(i===4)e.p.set(-.3,0,.05),e.q.setFromAxisAngle(C.set(0,0,1),.4),v(e,.14,1.4,.3),e.g=p?1:.8;else if(i===5){if(l>.8){e.k=.001;return}e.p.set(d,0,.05),e.q.setFromAxisAngle(J.set(0,1,0),s*5),v(e,.34,.34,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,d)=>{i.p.set((s+r)/2,(e+h)/2,d),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),v(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>G(F((i-s)/(e-s))),g=(i,s,e,r,h,l,d)=>{let p=Math.cos(r),u=Math.sin(r);i.p.set(s+h*p-l*u,e+h*u+l*p,d),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-G(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=p=>_(r,.08+p*.17,.22+p*.17),d=_(r,.62,.7);if(i<3)e.p.set(0,.55-i*.55,-.04),v(e,2.4,.28,.06),e.g=.06;else if(i<6){let p=i-3,u=2.3*l(p);if(u<=.01){e.k=.001;return}e.p.set(-1.15+u/2,.55-p*.55,.02),v(e,u,.2,.08),e.g=l(p)>.98?.7:.35}else if(i===6){if(d<=.01){e.k=.001;return}e.p.set(1.38,-.55,.1),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+s*2),v(e,.16*d,.16*d,.1),e.g=1}else if(i<9){if(d<=.01||d>=.99){e.k=.001;return}let p=s*9+(i-7)*Math.PI;e.p.set(1.38+Math.cos(p)*.25,-.55+Math.sin(p)*.25,.1),v(e,.05,.05,.05),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(M,v,a)=>{a.p.set(0,0,0),a.q.identity(),a.k=.001,a.g=0},(M,v,a)=>{R.setFromEuler(lt.set(.12,-.35+Math.sin(v*.15)*.1,0)),a.q.copy(R),a.g=0;let _=(s,e,r)=>a.p.set(s,e,r).applyQuaternion(R),g=(s,e,r)=>{a.k=s,a.h=e/.3/s,a.d=r/.16/s},i=s=>a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-s));if(M<96){let s=Math.floor(M/8),e=M%8/8*q+s*.2,r=.62-s*.024,h=-1.45+s*.2;_(Math.cos(e)*r,h,Math.sin(e)*r),i(e+Math.PI/2),g(.46-s*.012,.19,.08),a.g=s===3||s===4||s===8||s===9?.55:.04;return}if(M<108){let s=M-96,e=s/12*q;_(Math.cos(e)*.36,1.08,Math.sin(e)*.36),i(e+Math.PI/2),g(.18,.28,.04),a.g=.85+.15*Math.sin(v*2+s);return}if(M<116){let s=M-108,e=s/8*q;_(Math.cos(e)*.26,1.34,Math.sin(e)*.26),i(e+Math.PI/2),a.q.multiply(Rt.setFromAxisAngle(j.set(1,0,0),.6)),g(.24,.2,.05),a.g=.1;return}if(M<196){let s=M-116,e=s%16,r=Math.floor(s/16),h=v*.5,l=.45+e*.19,d=(r-2)*.045*l;_(Math.cos(h)*l-Math.sin(h)*d,1.08-e*.02,Math.sin(h)*l+Math.cos(h)*d),i(h),g(.15,.05+l*.03,.04),a.g=.55+.45*F(1-e/14)-Math.abs(r-2)*.12;return}if(M<232){let s=M-196,e=Math.floor(s/12),r=s%12/12*q+e*.26,h=.85+e*.38;_(Math.cos(r)*h,-1.6-e*.05,Math.sin(r)*h),i(r+Math.PI/2),g(.42+e*.1,.06,.3),a.g=.03;return}a.k=.001}],te=M=>(v,a,_,g)=>{M(v,a,_,g),_.k<.003&&(_.h=_.d=1)},yt={spin:0,warm:0,core:0,full:0,up:0},Dt=Object.fromEntries([["sevenrings",{pose:[.25,.3,0],bulk:.95}],["tower",{pose:[.42,.7,0],bulk:.92,spin:.09}],["report",{pose:[.3,.12,-.06],bulk:.95}],["lens",{pose:[-.12,.42,.04],bulk:.9}],["server",{pose:[.34,.2,-.16],bulk:.74}],["shield",{pose:[.12,.2,0],bulk:.95,spin:.1,warm:.8,core:1}],["loop",{pose:[.18,-.4,.1],bulk:.86}],["stair",{pose:[.36,.1,0],bulk:.88,spin:.12,warm:.5}],["rings",{pose:[.16,-.65,.1],bulk:.8}],["sea",{pose:[.05,0,0],bulk:1,full:1}],["tap",{pose:[.1,0,0],bulk:1.15}],["lookup",{pose:[.1,0,0],bulk:.96}],["reflow",{pose:[.12,-.3,0],bulk:.95}],["key",{pose:[.2,-.45,.5],bulk:.88}],["bridge",{pose:[.26,.6,0],bulk:.82,up:.055}],["bubble",{pose:[.08,-.42,.02],bulk:.8,up:.055}],["cells",{pose:[.12,-.42,.02],bulk:.92}],["piles",{pose:[.3,.4,0],bulk:.92}],["block",{pose:[.45,.6,0],bulk:.95,spin:.1}],["flow",{pose:[.18,-.35,0],bulk:.76}],["lock",{pose:[.12,.5,0],bulk:1}],["gulf",{pose:[-.74,-.1,0],bulk:1}],["icons",{pose:[.1,-.45,.04],bulk:.95}],["scale",{pose:[.14,.3,0],bulk:.86,spin:.08}],["waves",{pose:[.42,.2,0],bulk:.94}],["devices",{pose:[.5,.3,0],bulk:1,spin:.12}],["seal",{pose:[.18,-.38,.05],bulk:.86}],["double",{pose:[.3,.6,0],bulk:.95}],["fan",{pose:[.1,-.3,.02],bulk:.95}],["squareup",{pose:[.14,.42,0],bulk:1.25}],["mirror",{pose:[.06,-.22,0],bulk:.9}],["book",{pose:[.62,-.35,.05],bulk:1}],["watch",{pose:[.1,-.35,.03],bulk:.92}],["chart",{pose:[.25,.5,0],bulk:.95}],["ledger",{pose:[.16,.42,0],bulk:.95}],["spread",{pose:[.15,0,0],bulk:.92}],["meetroom",{pose:[.14,-.72,.02],bulk:.8}],["frame",{pose:[.12,-.4,.02],bulk:.95}],["sorter",{pose:[.1,.3,0],bulk:.95}],["proof",{pose:[.1,-.35,.02],bulk:.92}],["tree",{pose:[.1,-.3,0],bulk:.9}],["graph",{pose:[.1,-.35,0],bulk:.92}],["orb",{pose:[.2,.3,0],bulk:.95,spin:.06}],["sources",{pose:[.12,-.6,.02],bulk:.9}],["radar",{pose:[.55,.25,0],bulk:.95}],["helix",{pose:[.25,.5,0],bulk:.95}],["rack",{pose:[.12,-.5,0],bulk:.95}],["year",{pose:[.1,.35,.02],bulk:.92}],["globe",{pose:[.25,-.3,0],bulk:.92}],["box",{pose:[.5,-.6,0],bulk:.9}],["tunnel",{pose:[0,-.25,0],bulk:.95}],["envelope",{pose:[.12,-.35,.02],bulk:.95}],["sort",{pose:[.15,.45,0],bulk:.92}],["pigeon",{pose:[.12,-.4,0],bulk:.92}],["stream",{pose:[.25,.35,0],bulk:.92}],["drawer",{pose:[.3,-.55,0],bulk:.95}],["cloud",{pose:[.15,-.3,0],bulk:.95}],["apart",{pose:[.25,.4,0],bulk:.92}],["orbit",{pose:[.1,-.3,0],bulk:.9}],["grow",{pose:[.45,.6,0],bulk:.92}],["nest",{pose:[.1,-.3,0],bulk:.9}],["scan",{pose:[.1,-.35,.02],bulk:.95}],["gaps",{pose:[.15,.75,0],bulk:.9}],["layers",{pose:[.45,-.5,0],bulk:.92}],["findings",{pose:[.1,.35,0],bulk:.92}],["fence",{pose:[.5,-.3,0],bulk:.92}],["vault",{pose:[.12,-.4,.02],bulk:.92}],["twin",{pose:[.1,.3,0],bulk:.95}],["code",{pose:[.08,-.35,.03],bulk:.88}],["crowd",{pose:[.55,.3,0],bulk:.95}],["gate",{pose:[.12,-.55,0],bulk:.92}],["mend",{pose:[.1,-.3,0],bulk:.9}],["alarm",{pose:[.1,.35,.02],bulk:.95}],["dome",{pose:[.35,-.3,0],bulk:.92}],["purge",{pose:[.12,.45,0],bulk:.92}],["barrier",{pose:[.4,-.95,0],bulk:.9}],["compass",{pose:[.45,-.3,0],bulk:.92}],["tangle",{pose:[.15,.4,0],bulk:.92}],["process",{pose:[.1,-.3,0],bulk:.92}],["coins",{pose:[.25,.35,0],bulk:.92}],["sign",{pose:[.3,-.5,0],bulk:.92}],["kit",{pose:[.3,-.4,0],bulk:.92}],["funnel",{pose:[.1,.35,0],bulk:.92}],["quad",{pose:[.15,-.35,0],bulk:.92}],["expand",{pose:[.2,.4,0],bulk:.9}],["checklist",{pose:[.08,-.35,.02],bulk:.92}],["thread",{pose:[.08,-.35,.02],bulk:.88}],["flood",{pose:[.15,.3,0],bulk:.92}],["router",{pose:[.1,-.3,0],bulk:.98}],["hub",{pose:[.5,.3,0],bulk:.95}],["verified",{pose:[.05,-.3,0],bulk:.9}],["split",{pose:[.25,-.35,0],bulk:.92}],["hourglass",{pose:[.12,.3,0],bulk:.88}],["folder",{pose:[.3,-.45,0],bulk:1.15}],["payback",{pose:[.2,.25,0],bulk:1.12}],["scales",{pose:[.1,-.3,0],bulk:.9}],["gallery",{pose:[.12,-.2,0],bulk:.85}],["stamp",{pose:[.3,-.45,0],bulk:1.05}],["signal",{pose:[.2,-.3,0],bulk:.9}],["plane",{pose:[.15,.3,0],bulk:.9}],["pin",{pose:[.45,-.4,0],bulk:.95}],["monolith",{pose:[.1,0,0],bulk:.9}],["roots",{pose:[.12,0,0],bulk:.9}],["radiate",{pose:[.4,0,0],bulk:.95}],["constellation",{pose:[.1,0,0],bulk:1.15}],["pillars",{pose:[.15,0,0],bulk:.95}],["keyhole",{pose:[.05,0,0],bulk:.95}],["doorway",{pose:[.25,0,0],bulk:.95}],["lifebuoy",{pose:[0,0,0],bulk:.95}],["lure",{pose:[.2,0,0],bulk:1.18}],["crack",{pose:[.05,0,0],bulk:.95}],["safe",{pose:[.1,0,0],bulk:.95}],["jar",{pose:[.15,0,0],bulk:.95}],["scroll",{pose:[.1,0,0],bulk:.95}],["linktree",{pose:[.1,0,0],bulk:1.05}],["stack",{pose:[.1,0,0],bulk:.95}],["editor",{pose:[.1,0,0],bulk:.68}],["brandmark",{pose:[.1,0,0],bulk:.95}],["refund",{pose:[.32,-.35,0],bulk:.95,warm:.5}],["paystreams",{pose:[.1,0,0],bulk:.84}],["plugs",{pose:[.1,0,0],bulk:.88}],["dash",{pose:[.1,-.2,0],bulk:1.12}],["route",{pose:[.1,0,0],bulk:.86}],["carriages",{pose:[.1,0,0],bulk:.82}],["homephone",{pose:[.1,0,0],bulk:1.3}],["weeks",{pose:[.1,0,0],bulk:1.05}],["listing",{pose:[.1,0,0],bulk:.9}],["buildstages",{pose:[.1,0,0],bulk:1.3}],["openday",{pose:[.1,0,0],bulk:.8,up:.05}],["untangle",{pose:[.1,0,0],bulk:.9}],["switches",{pose:[.1,0,0],bulk:.9}],["inboxtray",{pose:[.1,0,0],bulk:.9}],["parcel",{pose:[.1,0,0],bulk:.9}],["sync",{pose:[.1,0,0],bulk:1.08}],["directions",{pose:[.1,0,0],bulk:.95}],["filesdeck",{pose:[.1,0,0],bulk:.9}],["rebuild",{pose:[.1,0,0],bulk:1}],["askagain",{pose:[.1,0,0],bulk:1.1}],["move",{pose:[.1,0,0],bulk:.8,up:.055}],["teamboard",{pose:[.1,0,0],bulk:1.1,up:.055}],["switchtrack",{pose:[.1,0,0],bulk:1.2,up:.055}],["lockboard",{pose:[.1,0,0],bulk:1.05,up:.055}],["keyring",{pose:[.1,0,0],bulk:1.4,up:.055}],["quarantine",{pose:[.1,0,0],bulk:1.2,up:.055}],["planboard",{pose:[.1,0,0],bulk:1.35,up:.055}],["replydeck",{pose:[.1,0,0],bulk:1.35,up:.055}],["cardfan",{pose:[.08,-.3,.02],bulk:1}],["dominoes",{pose:[.15,.3,0],bulk:1}],["tagrail",{pose:[.1,-.3,0],bulk:.95}],["escalate",{pose:[.12,.3,0],bulk:1.25}],["grouppanel",{pose:[.1,-.3,0],bulk:1}],["datelist",{pose:[.1,0,0],bulk:1.2,up:.055}],["snapbill",{pose:[.08,-.3,.02],bulk:1.15}],["keypile",{pose:[.15,.3,0],bulk:1}],["docquartet",{pose:[.1,-.3,0],bulk:.95}],["relearn",{pose:[.12,.3,0],bulk:1.25}],["socket",{pose:[.1,-.3,0],bulk:1}],["twolane",{pose:[.1,0,0],bulk:1.2,up:.055}],["dunning",{pose:[.08,-.3,.02],bulk:1.15}],["putoff",{pose:[.15,.3,0],bulk:1}],["sequence",{pose:[.1,-.3,0],bulk:.95}],["tonedial",{pose:[.12,.3,0],bulk:1}],["ageshelf",{pose:[.1,-.3,0],bulk:1}],["paysteps",{pose:[.1,0,0],bulk:1.2,up:.055}],["masked",{pose:[.08,-.3,.02],bulk:1.1}],["handkey",{pose:[.15,.3,0],bulk:1.35}],["roundtable",{pose:[.1,-.3,0],bulk:1.35}],["pushback",{pose:[.15,.3,0],bulk:1.35}],["upline",{pose:[.1,-.3,0],bulk:1.35}],["twostep",{pose:[.15,.3,0],bulk:1.35}],["selfload",{pose:[.1,-.3,0],bulk:1.35}],["patchnote",{pose:[.15,.3,0],bulk:1.35}],["slotbox",{pose:[.1,-.3,0],bulk:1.35}],["focusring",{pose:[.15,.3,0],bulk:1.35}],["pagegate",{pose:[.1,-.3,0],bulk:1.2}],["fixblock",{pose:[.15,.3,0],bulk:1.35}],["lockedrows",{pose:[.15,.3,0],bulk:1.35}],["oddletter",{pose:[.1,-.3,0],bulk:1.2}],["haltcoin",{pose:[.15,.3,0],bulk:1.35}],["gridpin",{pose:[.15,.3,0],bulk:1.35}],["gentleprobe",{pose:[.1,-.3,0],bulk:1.2}],["threestages",{pose:[.15,.3,0],bulk:1.2}],["tubecapsule",{pose:[.1,-.3,0],bulk:1.2}],["fewfields",{pose:[.15,.3,0],bulk:1.35}],["onepath",{pose:[.1,-.3,0],bulk:1.35}],["spokes4",{pose:[.15,.3,0],bulk:1.35}],["expiry",{pose:[.1,-.3,0],bulk:1.2}],["rightsboard",{pose:[.15,.3,0],bulk:1.35}],["crumbs",{pose:[.15,.3,0],bulk:1.35}],["strikelist",{pose:[.1,-.3,0],bulk:1.35}],["sweepbar",{pose:[.15,.3,0],bulk:1.2}],["cornerseal",{pose:[.15,.3,0],bulk:1.35}],["spiritlevel",{pose:[.1,-.3,0],bulk:1.2}],["gavel",{pose:[.15,.3,0],bulk:1.35}],["newleaf",{pose:[.1,-.3,0],bulk:1.35}],["buildtrio",{pose:[.15,.3,0],bulk:1.35}],["runtrio",{pose:[.1,-.3,0],bulk:1.35}],["officeblock",{pose:[.15,.3,0],bulk:1.35}],["askbook",{pose:[.1,-.3,0],bulk:1.35}],["urgentflag",{pose:[.15,.3,0],bulk:1.35}],["ticketflow",{pose:[.1,-.3,0],bulk:1.3,up:.055}],["orbitcare",{pose:[.1,-.3,0],bulk:1.35}],["clipboardfill",{pose:[.15,.3,0],bulk:1.35}],["paperplane",{pose:[.08,-.3,.02],bulk:1.15}],["uaemap",{pose:[.15,.3,0],bulk:1.25}],["bahrainmap",{pose:[.1,-.3,0],bulk:1.45}],["longarc",{pose:[.1,-.3,0],bulk:1.35}],["meetup",{pose:[.15,.3,0],bulk:1.35}],["copyrow",{pose:[.1,-.3,0],bulk:1.35}],["callgrid",{pose:[.15,.3,0],bulk:1.35}],["treerings",{pose:[.1,-.3,0],bulk:1.3}],["neatstack",{pose:[.1,-.3,0],bulk:1.35}],["merge5",{pose:[.15,.3,0],bulk:1.35}],["nocoin",{pose:[.15,.3,0],bulk:1.35}],["finishbar",{pose:[.15,.3,0],bulk:1.35}],["quiet",{pose:[0,0,0],bulk:1}],["beacon",{pose:[.12,-.3,0],bulk:.95}]].map(([M,v],a)=>[M,{...yt,...v,place:te(Xt[a])}])),R=new Pe,Rt=new Pe,zt=new Pe,lt=new Un,Vt={p:new ot,q:new Pe,k:1,g:0,h:1,d:1,c:null,col:new Gt},qt={p:new ot,q:new Pe,k:1,g:0,h:1,d:1,c:null,col:new Gt},ge=new ot,ve=new Gt,se=new Bi(new Yn(nl*.86,nl*.86,.05),new zi({color:"#ffffff",metalness:.9,roughness:.42}),Dr.length);se.frustumCulled=se.visible=!1;let qe=new Gt("#143168"),Ne=new Gt("#ff9d2e").multiplyScalar(1.9);Dr.forEach((M,v)=>se.setColorAt(v,ve.copy(qe).multiplyScalar(.55+M.luck*.6).lerp(Ne,M.light))),U.add(se);let tn=-1,Te=M=>{se.visible=M>.01,!(Math.abs(M-tn)<5e-4)&&(tn=M,Dr.forEach((v,a)=>{let _=G(F(M*2.6-v.far/5.6*1.3-v.luck*.3));Vt.q.setFromEuler(lt.set((v.luck-.5)*.3,(v.luck*7%1-.5)*.3,0)),se.setMatrixAt(a,gt.compose(Vt.p.set(v.x,v.y,(_-1)*.8),Vt.q,ge.setScalar(Math.max(1e-4,_))))}),se.instanceMatrix.needsUpdate=!0)},En=[...document.querySelectorAll(".places li")],De=document.querySelector(".plinth"),Mn=(M,v)=>{M&&!ut&&(M-=F(1-De.getBoundingClientRect().top/O-.3)*4),En.forEach((a,_)=>{let g=F(F(M)*4-3)*(_?F((v*5-(_-1)*.22-.5)*2):1);(g||a.style.opacity!=="0")&&(a.style.opacity=g),g&&(Vt.p.set(Pi[_].x,Pi[_].y,_?.2:.75).applyMatrix4(U.matrixWorld).project(o),a.style.transform=`translate(${(Vt.p.x+1)/2*Q}px,${(1-Vt.p.y)/2*O}px)`)})},en=new ke(new Cn(26,20),new Le({transparent:!0,depthWrite:!1,blending:Vi,uniforms:{warm:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float warm;
        void main(){
          float l=pow(max(0.,1.-length(p)),2.);
          float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/255.;
          gl_FragColor=vec4(mix(vec3(.004,.022,.085),vec3(.03,.024,.05),warm)*l+grain,1.);
        }`}));en.position.z=-6,t.add(en);let fn=innerWidth<700?350:900,at=new Float32Array(fn*3);for(let M=0;M<fn;M++){let v=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*9;at[M*3]=Math.cos(v)*a,at[M*3+1]=(Math.random()-.5)*16,at[M*3+2]=Math.sin(v)*a}let an=new ar(new _n().setAttribute("position",new bn(at,3)),new Ss({color:"#8fb0ee",size:.018,transparent:!0,opacity:.55,depthWrite:!1}));t.add(an);let Ee=new Fe(1,1,{type:Xe,samples:4}),Me=new Uo(c,Ee);Me.addPass(new Oo(t,o));let Ut=new Us(new Jt(1,1),.14,.5,1.1);Me.addPass(Ut),Me.addPass(new zo);let Ue=(()=>{let a=[-.6,.2],_=3.2/16,g=2/12,i=.82,s=1.776,e=[1.72,-.06],r=.22,h=new Gt("#0b0d12"),l=new Gt("#15181e"),d=new Gt("#8c929c"),p=new Gt("#a3a9b2"),u=new Gt("#262b33"),x=new Pe().setFromAxisAngle(new ot(1,0,0),-1.25),S=new ot(a[0],a[1]-2/2-.11,0),A=Array.from({length:192},(Qt,Yt)=>Math.abs(Math.sin(Yt*91.7+3.1)*15731.743)%1),w=(Qt,Yt)=>G(F((Yt-.12-A[Qt]*.2)/.07)),V=(Qt,Yt,jt,Ae)=>{Qt.k=Yt,Qt.h=jt/.3/Yt,Qt.d=Ae/.16/Yt},W=[],$=a[1]+2/2,tt=a[1]-2/2,st=a[0]-3.2/2,ct=a[0]+3.2/2,pt=.11;for(let Qt=0;Qt<16;Qt++)W.push([st+(Qt+.5)*_,$+pt/2,0,_,pt,.06,h,0]),W.push([st+(Qt+.5)*_,tt-pt/2,0,_,pt,.06,h,0]);for(let Qt=0;Qt<12;Qt++)W.push([st-pt/2,$-(Qt+.5)*g,0,pt,g,.06,h,0]),W.push([ct+pt/2,$-(Qt+.5)*g,0,pt,g,.06,h,0]);for(let[Qt,Yt]of[[st-pt/2,$+pt/2],[ct+pt/2,$+pt/2],[st-pt/2,tt-pt/2],[ct+pt/2,tt-pt/2]])W.push([Qt,Yt,0,pt,pt,.06,h,0]);let vt=3.2+.3,Bt=1.3;for(let Qt=0;Qt<6;Qt++)for(let Yt=0;Yt<16;Yt++)W.push([-1.5+(Yt+.5)*.1875,(Qt+.5)*.085+.1,.025,.165,.07,.03,l,1]);for(let Qt=0;Qt<4;Qt++)for(let Yt=0;Yt<9;Yt++){let jt=Qt>=2&&Yt>=3&&Yt<=5;W.push([-vt/2+(Yt+.5)*(vt/9),(Qt+.5)*(Bt/4),-.02,vt/9+.002,Bt/4+.002,.05,jt?p:d,1])}let ce=(Qt,Yt,jt,Ae)=>Ae.set(Qt,-Yt,jt).applyQuaternion(x).add(S),he=Array.from({length:192},(Qt,Yt)=>Yt*67%192),me=new Gt,Re=new Gt,Nt=new ot,Oe=(Qt,Yt)=>(jt,Ae,Be,Je)=>{fe(Qt,jt,Be,Je),Be.p.x*=Yt},fe=(Qt,Yt,jt,Ae)=>{if(jt.q.identity(),jt.g=0,Yt<192){let Je=Yt%16,ue=Math.floor(Yt/16),Ve=w(Yt,Ae),[Li,Bs,Ur,zs,$i,Vo,gi,Or]=W[he[Yt]];Nt.set(st+(Je+.5)*_,$-(ue+.5)*g,.06),Or?ce(Li,Bs,Ur,jt.p):jt.p.set(Li,Bs,Ur),jt.p.lerpVectors(Nt,jt.p,Ve),jt.p.z+=Math.sin(Ve*Math.PI)*(.5+A[Yt]*.6),Or&&Ve>0&&jt.q.slerpQuaternions(jt.q.identity(),x,Ve),V(jt,Ie(_-.012,zs,Ve),Ie(g-.012,$i,Ve),Ie(.05,Vo,Ve)),jt.c=me.copy(Qt[Yt]).lerp(Re.copy(gi),Ve);return}let Be=G(F((Ae-.4)/.16));if(Yt===192){jt.p.set(a[0],a[1],-.045),V(jt,3.2+.26,2+.26,.04),jt.c=u;return}if(Yt===193){jt.p.set(e[0]+(1-Be)*1.2,e[1],r),V(jt,(i+.09)*Math.max(.001,Be),(s+.12)*Math.max(.001,Be),.09),jt.c=h;return}jt.p.set(a[0],a[1],-.2),jt.k=.001},nn=new bi(new Uint8Array([0,0,0,255]),1,1);nn.needsUpdate=!0;let We=new bi(new Uint8Array(A.flatMap(Qt=>[Math.round(Qt*255),0,0,255])),16,12);We.needsUpdate=!0;let ki=(Qt,Yt,jt,Ae)=>new Le({transparent:!0,depthWrite:!1,uniforms:{t0:{value:nn},t1:{value:nn},t2:{value:nn},lags:{value:We},h:{value:new ot(1,0,0)},view:{value:Qt},scroll:{value:0},reveal:{value:1},alpha:{value:0},grid:{value:new Jt(...Ae)},size:{value:new Jt(...Yt)},radius:{value:jt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t0,t1,t2,lags;uniform vec3 h;uniform float view,scroll,reveal,alpha,radius;uniform vec2 grid,size;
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
        }`}),Tn=[];for(let Qt of document.querySelectorAll('[data-scene^="case-"]')){let Yt=Qt.dataset.scene,jt=Array.from({length:192},(ue,Ve)=>new Gt(`#${Qt.dataset.mosaic.slice(Ve*6,Ve*6+6)}`)),Ae=Qt.classList.contains("right")?-1:1;Dt[Yt]={...yt,pose:[.14,-.42*Ae,0],bulk:1.2,flip:!0,place:te(Oe(jt,Ae))};let Be=new ke(new Cn(3.2,2),ki(2/3.2,[3.2,2],.008,[16,12]));Be.position.set(a[0]*Ae,a[1],.03);let Je=new ke(new Cn(i,s),ki(s/i,[i,s],.08,[1,1]));for(let ue of[Be,Je])ue.layers.set(1),ue.visible=!1,U.add(ue);Tn.push({el:Qt,shape:Dt[Yt],laptop:Be,phone:Je,side:Ae,asked:!1})}let jn=new Pe,pe=new ot(0,1,0);Dt.clientele={...yt,pose:[.32,0,0],bulk:1,full:1,flip:!0,place:te((Qt,Yt,jt)=>{let Ae=Qt%80,Be=Math.floor(Qt/80),Je=Ae/80*Math.PI*2+Yt*.04*(Be===1?-1:1),ue=3.3+Be*.36;jt.p.set(Math.sin(Je)*ue,-2.05,Math.cos(Je)*ue-1.6),jt.q.copy(jn.setFromAxisAngle(pe,Je)),V(jt,.22,.035,.28),jt.g=Math.abs(Math.sin(Qt*12.9898)*43758.5453)%1>.88?1:0,jt.c=null})};let ze=(Qt,Yt)=>{let jt=new fr;Promise.all(Yt.split(" ").map(Ae=>jt.loadAsync(Ae))).then(Ae=>{let Be=Qt.uniforms,Je=[0,0,0];Ae.slice(0,3).forEach((ue,Ve)=>{ue.colorSpace=rn,ue.anisotropy=c.capabilities.getMaxAnisotropy(),Je[Ve]=ue.image.height/ue.image.width,Be[`t${Ve}`].value=ue}),Be.h.value.set(...Je),Qt.userData.ready=!0},Ae=>console.warn("A project picture did not load.",Ae))},sn=new Bi(Z,new On({colorWrite:!1}),z);sn.instanceMatrix=K.instanceMatrix,sn.frustumCulled=!1,sn.layers.set(1),sn.renderOrder=-1,U.add(sn);let be=!1,He=(Qt,Yt,jt,Ae,Be)=>{be=!1;for(let ue of Tn){let Ve=(Qt===ue.shape?1-jt:0)+(Yt===ue.shape?jt:0),Li=Qt===ue.shape?Ae:Be,Bs=Tt.indexOf(ue.el);!ue.asked&&Bs>=0&&Math.abs(Bs-dt)<1.6&&(ue.asked=!0,ze(ue.laptop.material,ue.el.dataset.desk),ze(ue.phone.material,ue.el.dataset.phone));let Ur=G(F((Li-.4)/.56)),zs=G(F((Li-.4)/.16)),$i=Qt===ue.shape&&Yt!==ue.shape?jt:0,Vo=$i?Math.min(Li,.39-.27*F($i*2.4)):Li;for(let[gi,Or,nh]of[[ue.laptop,Vo,1],[ue.phone,1,zs*(1-F($i*4))]]){let Br=gi.material.uniforms,sl=gi.material.userData.ready?Math.min(1,(gi.material.userData.fade??0)+.04):0;gi.material.userData.fade=sl,Br.alpha.value=($i?1:Ve)*nh*sl,Br.reveal.value=Or,Br.scroll.value=Ur,gi.visible=Br.alpha.value>.002,be||=gi.visible}ue.phone.position.set((e[0]+(1-zs)*1.2)*ue.side,e[1],r+.05),ue.phone.scale.setScalar(Math.max(.001,zs))}let Je=Tn.reduce((ue,Ve)=>ue+((Qt===Ve.shape?1-jt:0)+(Yt===Ve.shape?jt:0))*(1-F(((Qt===Ve.shape?Ae:Be)-.12)/.27)),0);nt.metalness=1-.72*F(Je),nt.roughness=.17+.33*F(Je),Ji.enabled=be};class Fn extends gn{constructor(){super(),this.needsSwap=!0,this.target=new Fe(1,1,{samples:4}),this.quad=new $n(new Le({uniforms:{base:{value:null},over:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D base,over;
            vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
            void main(){vec4 b=texture2D(base,v),o=texture2D(over,v);gl_FragColor=vec4(mix(b.rgb,srgb(o.rgb/max(o.a,1e-4)),o.a),1.);}`}))}setSize(Yt,jt){this.target.setSize(Yt,jt)}render(Yt,jt,Ae){let Be=t.background,Je=Yt.getClearColor(new Gt),ue=Yt.getClearAlpha();t.background=null,o.layers.set(1),Yt.setRenderTarget(this.target),Yt.setClearColor(0,0),Yt.clear(),Yt.render(t,o),o.layers.set(0),t.background=Be,Yt.setClearColor(Je,ue),this.quad.material.uniforms.base.value=Ae.texture,this.quad.material.uniforms.over.value=this.target.texture,Yt.setRenderTarget(this.renderToScreen?null:jt),this.quad.render(Yt)}}let Ji=new Fn;return Ji.enabled=!1,Me.addPass(Ji),He})(),$t=[1,1.25,1.5,1.5,2],ee=[!1,!1,!1,!0,!0],Q=1,O=1,ut=!0,Et=innerWidth*innerHeight>15e5?3:4,St=()=>{Q=il.clientWidth,O=il.clientHeight,ut=Q>900;let M=F(devicePixelRatio,ut?1.5:1,ut?2:1.75),v=Math.max(1,Math.min(M,$t[Et]));Ut.enabled=ee[Et],c.setPixelRatio(v),c.setSize(Q,O,!1),Me.setPixelRatio(v),Me.setSize(Q,O),o.aspect=Q/O,o.updateProjectionMatrix()};addEventListener("resize",St),St();let Tt,kt,mt=[],xt=[],Lt=()=>{Tt=[...document.querySelectorAll("main:not([hidden]) [data-scene], .foot")],kt=Tt.map(()=>0),mt=Tt.map(()=>0),xt=Tt.map(()=>!1)};Lt();let it=()=>{let M=scrollY,v=0;return Tt.forEach((a,_)=>{let g=a.offsetTop,i=g+a.offsetHeight-innerHeight;M>=g&&(v=_),kt[_]=F((M-g)/Math.max(1,i-g));let s=Tt[_+1]?.offsetTop;s&&M>i&&M<s&&(v=_+G(F((M-i)/(s-i))))}),v},Mt={x:0,y:0,tx:0,ty:0};matchMedia("(pointer: fine)").matches&&addEventListener("pointermove",M=>{Mt.tx=M.clientX/innerWidth-.5,Mt.ty=M.clientY/innerHeight-.5});let dt=it(),Ft=[...kt],Pt=0,It=0,Wt=0,re=performance.now(),Ct=re;addEventListener("pagechange",()=>{Lt(),dt=it(),Ft=[...kt],Os=!0});let Zt=()=>({p:new ot,q:new Pe,k:0,g:0,h:1,d:1,col:new Gt}),ae=(M,v)=>{M.p.copy(v.p),M.q.copy(v.q),M.k=v.k,M.g=v.g,M.h=v.h,M.d=v.d,M.col.copy(v.col)},Ot=Array.from({length:z},Zt),_e=Array.from({length:z},Zt),xe={x:0,y:0,z:0,size:1,slide:0,rise:0,core:0,land:0},Hn=document.querySelector(".view"),Ii={...xe},Qe="",Os=!1,Vn=1,Fi=0,Kn=(M,v,a)=>{let _=document.documentElement.dataset.menu??"";(_!==Qe||Os)&&(_!==Qe&&(Fi=Zi?.9:0),Qe=_,Os=!1,Ot.forEach((st,ct)=>ae(_e[ct],st)),Ii={...xe},Vn=Zi?1:0),Vn=Math.min(1,Vn+a/1.1),Fi=Math.min(.9,Fi+a/2.2);let g=Tt.length-1,i=Math.min(g,Math.floor(dt)),s=Math.min(g,i+1),e=Qe?0:dt-i,r=G(e),h=Dt[Qe||Tt[i].dataset.scene],l=Dt[Qe||Tt[s].dataset.scene],d=Qe?Fi:Ft[i],p=Qe?0:Ft[s],u=(st,ct)=>ct.full?0:st.classList.contains("right")?-.22:.238,x=Qe||ut?0:Ie(+(Tt[i].dataset.tight??0),+(Tt[s].dataset.tight??0),r),S=st=>Ie(h[st],l[st],r),A=st=>G(F(Math.max(h[st]&&1-e*1.6,l[st]&&1-(1-e)*1.6)));for(let st=0;st<z;st++){Vt.h=Vt.d=qt.h=qt.d=1,Vt.c=qt.c=null,h.place(st,Wt,Vt,d),Vt.col.copy(Vt.c??ve.copy(rt).lerp(ht,Vt.g));let ct=G(F(e*1.5-et[st]*.5));if(ct>0){l.place(st,Wt,qt,p),Vt.p.lerp(qt.p,ct),Vt.q.slerp(qt.q,ct),Vt.k=Ie(Vt.k,qt.k,ct),Vt.g=Ie(Vt.g,qt.g,ct),Vt.h=Ie(Vt.h,qt.h,ct),Vt.d=Ie(Vt.d,qt.d,ct),qt.col.copy(qt.c??ve.copy(rt).lerp(ht,qt.g));let pt=Math.sin(ct*Math.PI);h.flip&&l.flip&&!Qe&&st<192?(ct>=.5&&Vt.col.copy(qt.col),Vt.p.z+=pt*.35,Vt.q.multiply(R.setFromAxisAngle(J.set(0,1,0),ct*Math.PI))):(Vt.col.lerp(qt.col,ct),Vt.p.multiplyScalar(1+pt*(.12+et[st*7%z]*.4)),Vt.q.multiply(R.setFromAxisAngle(B.set(.6,.8,0),pt*(et[st]-.5)*3)))}if(Vn<1){let pt=G(F(Vn*1.5-et[st]*.5)),vt=_e[st],Bt=Math.sin(pt*Math.PI);Vt.p.lerpVectors(vt.p,Vt.p,pt).multiplyScalar(1+Bt*(.1+et[st*7%z]*.35)),Vt.q.copy(Rt.copy(vt.q).slerp(Vt.q,pt)).multiply(R.setFromAxisAngle(B.set(.6,.8,0),Bt*(et[st]-.5)*2.5));for(let ce of["k","g","h","d"])Vt[ce]=Ie(vt[ce],Vt[ce],pt);Vt.col.lerpColors(vt.col,Vt.col,pt)}if(ae(Ot[st],Vt),v<1){let pt=1-G(F(v*1.5-et[st]*.5));Vt.p.multiplyScalar(1+pt*(1.5+et[st]*4)),Vt.k*=1-pt}K.setMatrixAt(st,gt.compose(Vt.p,Vt.q,ge.set(Vt.k,Vt.k*Vt.h,Vt.k*Vt.d))),K.setColorAt(st,Vt.col)}K.instanceMatrix.needsUpdate=K.instanceColor.needsUpdate=!0,Ue(h,l,r,d,p);let w=st=>Ie(h.pose[st],l.pose[st],r),V=S("spin")*Wt,W=Qe&&!ut?Hn.getBoundingClientRect():null,$={x:w(0),y:w(1)+V,z:w(2),size:W?h.bulk*Math.min(W.height*1.1,W.width*1.05)/O:Qe?h.bulk*Math.min(.74,.4*Q/O):Ie(M,1,S("full"))*S("bulk")*(1-x*.3),slide:W?(W.left+W.width/2)/Q-.5:Qe?.325:ut?Ie(u(Tt[i],h),u(Tt[s],l),r):0,rise:W?.5-(W.top+W.height/2)/O:ut?0:Ie(.22,.12,S("full"))+S("up")+x*.065,core:A("core"),land:Qe?0:Ie(+(h===Dt.gulf),+(l===Dt.gulf),r)};if($.land>0){let st=F(1-De.getBoundingClientRect().top/O),ct=O/6.54,pt=ut?Math.min(1.06,Q/1340/(O/810))*Math.min(1,(1-st)*1.4):.7*Q/390/(O/844),vt={size:pt,slide:.45-2.5*ct*pt/Q,rise:ut?st/2-.02:st*.3-.12};for(let Bt in vt)$[Bt]=Ie($[Bt],vt[Bt],$.land)}Ii.y+=Math.round(($.y-Ii.y)/q)*q;let tt=G(Vn);en.material.uniforms.warm.value=Ie(en.material.uniforms.warm.value,S("warm"),Zi?1:.12);for(let st in $)xe[st]=Ie(Ii[st],$[st],tt);Y.visible=xe.core>.01,Y.scale.setScalar(Math.max(.001,xe.core)*(1+Math.sin(Wt*1.6)*.03)),U.rotation.set(xe.x+Mt.y*.22,xe.y+Mt.x*.45+Math.sin(Wt*.25)*.06,xe.z),U.scale.setScalar(xe.size),o.setViewOffset(Q,O,-Q*xe.slide,O*xe.rise,Q,O),Te(xe.land)},Qi=M=>{requestAnimationFrame(Qi);let v=M-re,a=Math.min(.05,v/1e3);Vn<1?It=Pt=0:M-Ct>900&&v<400&&(It++,Pt+=v,It===20&&(Et>0&&Pt/It>21&&(Et=Math.max(0,Et-(Pt/It>34?2:1)),St()),It=Pt=0)),re=M,Zi||(Wt+=a);let _=it();Tt.forEach((e,r)=>{if(!e.dataset.scene?.startsWith("case-"))return;let h=Math.abs(e.getBoundingClientRect().top);h<innerHeight*.35?mt[r]=Zi?1:Math.min(1,Math.max(mt[r],.1)+a*(mt[r]<.4?.22:.11)):h>innerHeight*.98&&mt[r]>.4&&(mt[r]=.4),kt[r]=mt[r],xt[r]||=mt[r]>.9,e.classList.toggle("read",xt[r])});let g=Zi?1:1-Math.exp(-a*7);dt=Ie(dt,_,g),kt.forEach((e,r)=>{Ft[r]=Ie(Ft[r],e,g)}),Mt.x=Ie(Mt.x,Mt.tx,g*.5),Mt.y=Ie(Mt.y,Mt.ty,g*.5);let i=Zi?1:1-Math.pow(1-F((M-Ct)/2600),3),s=ut?1:F(Q/430,.72,1.15)*.6;Kn(s,i,a),an.rotation.y=Wt*.012+dt*.2,an.position.y=dt*.25,o.position.set(Mt.x*.6,.25-Mt.y*.5,Ie(12.5,11.4,i)),o.lookAt(0,0,0),se.visible&&(U.updateMatrixWorld(),o.updateMatrixWorld()),Mn(xe.land,Ft[Tt.length-1]),Me.render(a)};requestAnimationFrame(Qi)}try{Y1()}catch(c){console.warn("3D is not available here; showing the plain page.",c),document.documentElement.classList.add("flat")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
