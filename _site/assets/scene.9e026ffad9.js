(()=>{var Fl=0,m0=1,kl=2;var fr=1,Ll=2,As=3,wi=0,mn=1,xn=2,hi=0,Es=1,Oi=2,g0=3,M0=4,Nl=5;var Bi=100,Dl=101,Ul=102,Ol=103,Bl=104,zl=200,Hl=201,Vl=202,Gl=203,_0=204,x0=205,ql=206,Wl=207,Xl=208,Yl=209,Zl=210,Ql=211,Jl=212,$l=213,Kl=214,ha=0,ua=1,fa=2,hs=3,da=4,pa=5,ma=6,ga=7,y0=0,jl=1,tc=2,Qn=0,dr=1,pr=2,mr=3,zi=4,gr=5,Mr=6,_r=7;var v0=300,Hi=301,Ts=302,za=303,Ha=304,Ma=1e3,Wn=1001,_a=1002,en=1003,ec=1004;var xr=1005;var pn=1006,Va=1007;var ui=1008;var yn=1009,S0=1010,b0=1011,ws=1012,Ga=1013,Bn=1014,Pn=1015,Qe=1016,qa=1017,Wa=1018,Vi=1020,A0=35902,E0=35899,T0=1021,w0=1022,zn=1023,ai=1026,fi=1027,Xa=1028,Ya=1029,Ri=1030,Za=1031;var Qa=1033,yr=33776,vr=33777,Sr=33778,br=33779,Ja=35840,$a=35841,Ka=35842,ja=35843,to=36196,eo=37492,no=37496,io=37488,so=37489,Ar=37490,ro=37491,ao=37808,oo=37809,lo=37810,co=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,Mo=37818,_o=37819,xo=37820,yo=37821,vo=36492,So=36494,bo=36495,Ao=36283,Eo=36284,Er=36285,To=36286;var Ys=2300,xa=2301,oa=2302,o0=2303,l0=2400,c0=2401,h0=2402;var nc=3200;var wo=0,ic=1,di="",rn="srgb",Zs="srgb-linear",Qs="linear",xe="srgb";var la=7680;var sc=519,rc=512,ac=513,oc=514,R0=515,lc=516,cc=517,C0=518,P0=519,hc=35044;var I0="300 es",Rn=2e3,us=2001;function eh(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}function nh(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function fs(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function uc(){let c=fs("canvas");return c.style.display="block",c}var il={},ds=null;function F0(...c){let t="THREE."+c.shift();ds?ds("log",t,...c):console.log(t,...c)}function fc(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=c[1];n&&n.isStackTrace?c[0]+=" "+n.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function jt(...c){c=fc(c);let t="THREE."+c.shift();if(ds)ds("warn",t,...c);else{let n=c[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...c)}}function re(...c){c=fc(c);let t="THREE."+c.shift();if(ds)ds("error",t,...c);else{let n=c[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...c)}}function qs(...c){let t=c.join(" ");t in il||(il[t]=!0,jt(...c))}function dc(c,t,n){return new Promise(function(o,u){function m(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:u();break;case c.TIMEOUT_EXPIRED:setTimeout(m,n);break;default:o()}}setTimeout(m,n)})}var pc={[ha]:ha,[fa]:ma,[da]:da,[hs]:pa,[ua]:ua,[ma]:fa,[ga]:ga,[pa]:hs},Xn=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[t]===void 0&&(o[t]=[]),o[t].indexOf(n)===-1&&o[t].push(n)}hasEventListener(t,n){let o=this._listeners;return o===void 0?!1:o[t]!==void 0&&o[t].indexOf(n)!==-1}removeEventListener(t,n){let o=this._listeners;if(o===void 0)return;let u=o[t];if(u!==void 0){let m=u.indexOf(n);m!==-1&&u.splice(m,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let o=n[t.type];if(o!==void 0){t.target=this;let u=o.slice(0);for(let m=0,y=u.length;m<y;m++)u[m].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sl=1234567,Ws=Math.PI/180,ps=180/Math.PI;function Rs(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(on[c&255]+on[c>>8&255]+on[c>>16&255]+on[c>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[o&255]+on[o>>8&255]+on[o>>16&255]+on[o>>24&255]).toLowerCase()}function pe(c,t,n){return Math.max(t,Math.min(n,c))}function k0(c,t){return(c%t+t)%t}function ih(c,t,n,o,u){return o+(c-t)*(u-o)/(n-t)}function sh(c,t,n){return c!==t?(n-c)/(t-c):0}function Xs(c,t,n){return(1-n)*c+n*t}function rh(c,t,n,o){return Xs(c,t,1-Math.exp(-n*o))}function ah(c,t=1){return t-Math.abs(k0(c,t*2)-t)}function oh(c,t,n){return c<=t?0:c>=n?1:(c=(c-t)/(n-t),c*c*(3-2*c))}function lh(c,t,n){return c<=t?0:c>=n?1:(c=(c-t)/(n-t),c*c*c*(c*(c*6-15)+10))}function ch(c,t){return c+Math.floor(Math.random()*(t-c+1))}function hh(c,t){return c+Math.random()*(t-c)}function uh(c){return c*(.5-Math.random())}function fh(c){c!==void 0&&(sl=c);let t=sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dh(c){return c*Ws}function ph(c){return c*ps}function mh(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function gh(c){return Math.pow(2,Math.ceil(Math.log(c)/Math.LN2))}function L0(c){return Math.pow(2,Math.floor(Math.log(c)/Math.LN2))}function Mh(c,t,n,o,u){let m=Math.cos,y=Math.sin,b=m(n/2),T=y(n/2),E=m((t+o)/2),P=y((t+o)/2),D=m((t-o)/2),I=y((t-o)/2),L=m((o-t)/2),G=y((o-t)/2);switch(u){case"XYX":c.set(b*P,T*D,T*I,b*E);break;case"YZY":c.set(T*I,b*P,T*D,b*E);break;case"ZXZ":c.set(T*D,T*I,b*P,b*E);break;case"XZX":c.set(b*P,T*G,T*L,b*E);break;case"YXY":c.set(T*L,b*P,T*G,b*E);break;case"ZYZ":c.set(T*G,T*L,b*P,b*E);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function N0(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mc(c,t){if(t.constructor===Float32Array)return c;let n=N0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/n,-1)}function gc(c,t){if(t.constructor===Float32Array)return c;let n=N0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*n)}var D0={DEG2RAD:Ws,RAD2DEG:ps,generateUUID:Rs,clamp:pe,euclideanModulo:k0,mapLinear:ih,inverseLerp:sh,lerp:Xs,damp:rh,pingpong:ah,smoothstep:oh,smootherstep:lh,randInt:ch,randFloat:hh,randFloatSpread:uh,seededRandom:fh,degToRad:dh,radToDeg:ph,isPowerOfTwo:mh,ceilPowerOfTwo:gh,floorPowerOfTwo:L0,setQuaternionFromProperEuler:Mh,normalize:gc,denormalize:mc},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,o=this.y,u=t.elements;return this.x=u[0]*n+u[3]*o+u[6],this.y=u[1]*n+u[4]*o+u[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(pe(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(pe(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y;return n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let o=Math.cos(n),u=Math.sin(n),m=this.x-t.x,y=this.y-t.y;return this.x=m*o-y*u+t.x,this.y=m*u+y*o+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,n=0,o=0,u=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=o,this._w=u}static slerpFlat(t,n,o,u,m,y,b){let T=o[u+0],E=o[u+1],P=o[u+2],D=o[u+3],I=m[y+0],L=m[y+1],G=m[y+2],X=m[y+3];if(D!==X||T!==I||E!==L||P!==G){let U=T*I+E*L+P*G+D*X;U<0&&(I=-I,L=-L,G=-G,X=-X,U=-U);let N=1-b;if(U<.9995){let V=Math.acos(U),W=Math.sin(V);N=Math.sin(N*V)/W,b=Math.sin(b*V)/W,T=T*N+I*b,E=E*N+L*b,P=P*N+G*b,D=D*N+X*b}else{T=T*N+I*b,E=E*N+L*b,P=P*N+G*b,D=D*N+X*b;let V=1/Math.sqrt(T*T+E*E+P*P+D*D);T*=V,E*=V,P*=V,D*=V}}t[n]=T,t[n+1]=E,t[n+2]=P,t[n+3]=D}static multiplyQuaternionsFlat(t,n,o,u,m,y){let b=o[u],T=o[u+1],E=o[u+2],P=o[u+3],D=m[y],I=m[y+1],L=m[y+2],G=m[y+3];return t[n]=b*G+P*D+T*L-E*I,t[n+1]=T*G+P*I+E*D-b*L,t[n+2]=E*G+P*L+b*I-T*D,t[n+3]=P*G-b*D-T*I-E*L,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,o,u){return this._x=t,this._y=n,this._z=o,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let o=t._x,u=t._y,m=t._z,y=t._order,b=Math.cos,T=Math.sin,E=b(o/2),P=b(u/2),D=b(m/2),I=T(o/2),L=T(u/2),G=T(m/2);switch(y){case"XYZ":this._x=I*P*D+E*L*G,this._y=E*L*D-I*P*G,this._z=E*P*G+I*L*D,this._w=E*P*D-I*L*G;break;case"YXZ":this._x=I*P*D+E*L*G,this._y=E*L*D-I*P*G,this._z=E*P*G-I*L*D,this._w=E*P*D+I*L*G;break;case"ZXY":this._x=I*P*D-E*L*G,this._y=E*L*D+I*P*G,this._z=E*P*G+I*L*D,this._w=E*P*D-I*L*G;break;case"ZYX":this._x=I*P*D-E*L*G,this._y=E*L*D+I*P*G,this._z=E*P*G-I*L*D,this._w=E*P*D+I*L*G;break;case"YZX":this._x=I*P*D+E*L*G,this._y=E*L*D+I*P*G,this._z=E*P*G-I*L*D,this._w=E*P*D-I*L*G;break;case"XZY":this._x=I*P*D-E*L*G,this._y=E*L*D-I*P*G,this._z=E*P*G+I*L*D,this._w=E*P*D+I*L*G;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+y)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let o=n/2,u=Math.sin(o);return this._x=t.x*u,this._y=t.y*u,this._z=t.z*u,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,o=n[0],u=n[4],m=n[8],y=n[1],b=n[5],T=n[9],E=n[2],P=n[6],D=n[10],I=o+b+D;if(I>0){let L=.5/Math.sqrt(I+1);this._w=.25/L,this._x=(P-T)*L,this._y=(m-E)*L,this._z=(y-u)*L}else if(o>b&&o>D){let L=2*Math.sqrt(1+o-b-D);this._w=(P-T)/L,this._x=.25*L,this._y=(u+y)/L,this._z=(m+E)/L}else if(b>D){let L=2*Math.sqrt(1+b-o-D);this._w=(m-E)/L,this._x=(u+y)/L,this._y=.25*L,this._z=(T+P)/L}else{let L=2*Math.sqrt(1+D-o-b);this._w=(y-u)/L,this._x=(m+E)/L,this._y=(T+P)/L,this._z=.25*L}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let o=t.dot(n)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,n){let o=this.angleTo(t);if(o===0)return this;let u=Math.min(1,n/o);return this.slerp(t,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let o=t._x,u=t._y,m=t._z,y=t._w,b=n._x,T=n._y,E=n._z,P=n._w;return this._x=o*P+y*b+u*E-m*T,this._y=u*P+y*T+m*b-o*E,this._z=m*P+y*E+o*T-u*b,this._w=y*P-o*b-u*T-m*E,this._onChangeCallback(),this}slerp(t,n){let o=t._x,u=t._y,m=t._z,y=t._w,b=this.dot(t);b<0&&(o=-o,u=-u,m=-m,y=-y,b=-b);let T=1-n;if(b<.9995){let E=Math.acos(b),P=Math.sin(E);T=Math.sin(T*E)/P,n=Math.sin(n*E)/P,this._x=this._x*T+o*n,this._y=this._y*T+u*n,this._z=this._z*T+m*n,this._w=this._w*T+y*n,this._onChangeCallback()}else this._x=this._x*T+o*n,this._y=this._y*T+u*n,this._z=this._z*T+m*n,this._w=this._w*T+y*n,this.normalize();return this}slerpQuaternions(t,n,o){return this.copy(t).slerp(n,o)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),o=Math.random(),u=Math.sqrt(1-o),m=Math.sqrt(o);return this.set(u*Math.sin(t),u*Math.cos(t),m*Math.sin(n),m*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,o=0){this.x=t,this.y=n,this.z=o}set(t,n,o){return o===void 0&&(o=this.z),this.x=t,this.y=n,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(rl.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,o=this.y,u=this.z,m=t.elements;return this.x=m[0]*n+m[3]*o+m[6]*u,this.y=m[1]*n+m[4]*o+m[7]*u,this.z=m[2]*n+m[5]*o+m[8]*u,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,o=this.y,u=this.z,m=t.elements,y=1/(m[3]*n+m[7]*o+m[11]*u+m[15]);return this.x=(m[0]*n+m[4]*o+m[8]*u+m[12])*y,this.y=(m[1]*n+m[5]*o+m[9]*u+m[13])*y,this.z=(m[2]*n+m[6]*o+m[10]*u+m[14])*y,this}applyQuaternion(t){let n=this.x,o=this.y,u=this.z,m=t.x,y=t.y,b=t.z,T=t.w,E=2*(y*u-b*o),P=2*(b*n-m*u),D=2*(m*o-y*n);return this.x=n+T*E+y*D-b*P,this.y=o+T*P+b*E-m*D,this.z=u+T*D+m*P-y*E,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,o=this.y,u=this.z,m=t.elements;return this.x=m[0]*n+m[4]*o+m[8]*u,this.y=m[1]*n+m[5]*o+m[9]*u,this.z=m[2]*n+m[6]*o+m[10]*u,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(pe(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let o=t.x,u=t.y,m=t.z,y=n.x,b=n.y,T=n.z;return this.x=u*T-m*b,this.y=m*y-o*T,this.z=o*b-u*y,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let o=t.dot(this)/n;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(pe(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y,u=this.z-t.z;return n*n+o*o+u*u}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,o){let u=Math.sin(n)*t;return this.x=u*Math.sin(o),this.y=Math.cos(n)*t,this.z=u*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,o){return this.x=t*Math.sin(n),this.y=o,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),u=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=o,this.z=u,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,o=Math.sqrt(1-n*n);return this.x=o*Math.cos(t),this.y=n,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ho=new lt,rl=new ke,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,n,o,u,m,y,b,T,E){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,o,u,m,y,b,T,E)}set(t,n,o,u,m,y,b,T,E){let P=this.elements;return P[0]=t,P[1]=u,P[2]=b,P[3]=n,P[4]=m,P[5]=T,P[6]=o,P[7]=y,P[8]=E,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],this}extractBasis(t,n,o){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,u=n.elements,m=this.elements,y=o[0],b=o[3],T=o[6],E=o[1],P=o[4],D=o[7],I=o[2],L=o[5],G=o[8],X=u[0],U=u[3],N=u[6],V=u[1],W=u[4],Z=u[7],nt=u[2],K=u[5],O=u[8];return m[0]=y*X+b*V+T*nt,m[3]=y*U+b*W+T*K,m[6]=y*N+b*Z+T*O,m[1]=E*X+P*V+D*nt,m[4]=E*U+P*W+D*K,m[7]=E*N+P*Z+D*O,m[2]=I*X+L*V+G*nt,m[5]=I*U+L*W+G*K,m[8]=I*N+L*Z+G*O,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[1],u=t[2],m=t[3],y=t[4],b=t[5],T=t[6],E=t[7],P=t[8];return n*y*P-n*b*E-o*m*P+o*b*T+u*m*E-u*y*T}invert(){let t=this.elements,n=t[0],o=t[1],u=t[2],m=t[3],y=t[4],b=t[5],T=t[6],E=t[7],P=t[8],D=P*y-b*E,I=b*T-P*m,L=E*m-y*T,G=n*D+o*I+u*L;if(G===0)return this.set(0,0,0,0,0,0,0,0,0);let X=1/G;return t[0]=D*X,t[1]=(u*E-P*o)*X,t[2]=(b*o-u*y)*X,t[3]=I*X,t[4]=(P*n-u*T)*X,t[5]=(u*m-b*n)*X,t[6]=L*X,t[7]=(o*T-E*n)*X,t[8]=(y*n-o*m)*X,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,o,u,m,y,b){let T=Math.cos(m),E=Math.sin(m);return this.set(o*T,o*E,-o*(T*y+E*b)+y+t,-u*E,u*T,-u*(-E*y+T*b)+b+n,0,0,1),this}scale(t,n){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vo.makeScale(t,n)),this}rotate(t){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vo.makeRotation(-t)),this}translate(t,n){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vo.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,o,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,o=t.elements;for(let u=0;u<9;u++)if(n[u]!==o[u])return!1;return!0}fromArray(t,n=0){for(let o=0;o<9;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new ae,al=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _h(){let c={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(u,m,y){return this.enabled===!1||m===y||!m||!y||(this.spaces[m].transfer===xe&&(u.r=ri(u.r),u.g=ri(u.g),u.b=ri(u.b)),this.spaces[m].primaries!==this.spaces[y].primaries&&(u.applyMatrix3(this.spaces[m].toXYZ),u.applyMatrix3(this.spaces[y].fromXYZ)),this.spaces[y].transfer===xe&&(u.r=cs(u.r),u.g=cs(u.g),u.b=cs(u.b))),u},workingToColorSpace:function(u,m){return this.convert(u,this.workingColorSpace,m)},colorSpaceToWorking:function(u,m){return this.convert(u,m,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===di?Qs:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,m=this.workingColorSpace){return u.fromArray(this.spaces[m].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,m,y){return u.copy(this.spaces[y].fromXYZ).multiply(this.spaces[m].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],o=[.3127,.329];return c.define({[Zs]:{primaries:t,whitePoint:o,transfer:Qs,toXYZ:al,fromXYZ:ol,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:o,transfer:xe,toXYZ:al,fromXYZ:ol,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),c}var fe=_h();function ri(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function cs(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var Zi,ya=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let o;if(t instanceof HTMLCanvasElement)o=t;else{Zi===void 0&&(Zi=fs("canvas")),Zi.width=t.width,Zi.height=t.height;let u=Zi.getContext("2d");t instanceof ImageData?u.putImageData(t,0,0):u.drawImage(t,0,0,t.width,t.height),o=Zi}return o.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=fs("canvas");n.width=t.width,n.height=t.height;let o=n.getContext("2d");o.drawImage(t,0,0,t.width,t.height);let u=o.getImageData(0,0,t.width,t.height),m=u.data;for(let y=0;y<m.length;y++)m[y]=ri(m[y]/255)*255;return o.putImageData(u,0,0),n}else if(t.data){let n=t.data.slice(0);for(let o=0;o<n.length;o++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[o]=Math.floor(ri(n[o]/255)*255):n[o]=ri(n[o]);return{data:n,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xh=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let o={uuid:this.uuid,url:""},u=this.data;if(u!==null){let m;if(Array.isArray(u)){m=[];for(let y=0,b=u.length;y<b;y++)u[y].isDataTexture?m.push(Go(u[y].image)):m.push(Go(u[y]))}else m=Go(u);o.url=m}return n||(t.images[this.uuid]=o),o}};function Go(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?ya.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var yh=0,qo=new lt,cn=class c extends Xn{constructor(t=c.DEFAULT_IMAGE,n=c.DEFAULT_MAPPING,o=Wn,u=Wn,m=pn,y=ui,b=zn,T=yn,E=c.DEFAULT_ANISOTROPY,P=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Rs(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=o,this.wrapT=u,this.magFilter=m,this.minFilter=y,this.anisotropy=E,this.format=b,this.internalFormat=null,this.type=T,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=P,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let o=t[n];if(o===void 0){jt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let u=this[n];if(u===void 0){jt(`Texture.setValues(): property '${n}' does not exist.`);continue}u&&o&&u.isVector2&&o.isVector2||u&&o&&u.isVector3&&o.isVector3||u&&o&&u.isMatrix3&&o.isMatrix3?u.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),n||(t.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==v0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=v0;cn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,o=0,u=1){this.x=t,this.y=n,this.z=o,this.w=u}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,o,u){return this.x=t,this.y=n,this.z=o,this.w=u,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,o=this.y,u=this.z,m=this.w,y=t.elements;return this.x=y[0]*n+y[4]*o+y[8]*u+y[12]*m,this.y=y[1]*n+y[5]*o+y[9]*u+y[13]*m,this.z=y[2]*n+y[6]*o+y[10]*u+y[14]*m,this.w=y[3]*n+y[7]*o+y[11]*u+y[15]*m,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,o,u,m,T=t.elements,E=T[0],P=T[4],D=T[8],I=T[1],L=T[5],G=T[9],X=T[2],U=T[6],N=T[10];if(Math.abs(P-I)<.01&&Math.abs(D-X)<.01&&Math.abs(G-U)<.01){if(Math.abs(P+I)<.1&&Math.abs(D+X)<.1&&Math.abs(G+U)<.1&&Math.abs(E+L+N-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let W=(E+1)/2,Z=(L+1)/2,nt=(N+1)/2,K=(P+I)/4,O=(D+X)/4,Y=(G+U)/4;return W>Z&&W>nt?W<.01?(o=0,u=.707106781,m=.707106781):(o=Math.sqrt(W),u=K/o,m=O/o):Z>nt?Z<.01?(o=.707106781,u=0,m=.707106781):(u=Math.sqrt(Z),o=K/u,m=Y/u):nt<.01?(o=.707106781,u=.707106781,m=0):(m=Math.sqrt(nt),o=O/m,u=Y/m),this.set(o,u,m,n),this}let V=Math.sqrt((U-G)*(U-G)+(D-X)*(D-X)+(I-P)*(I-P));return Math.abs(V)<.001&&(V=1),this.x=(U-G)/V,this.y=(D-X)/V,this.z=(I-P)/V,this.w=Math.acos((E+L+N-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this.w=pe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this.w=pe(this.w,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(pe(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this.w=t.w+(n.w-t.w)*o,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Xn{constructor(t=1,n=1,o={}){super(),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},o),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=o.depth,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n),this.textures=[];let u=o.count;for(let m=0;m<u;m++)this.textures[m]=new cn({width:t,height:n,depth:o.depth}),this.textures[m].isRenderTargetTexture=!0,this.textures[m].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,o=1){if(this.width!==t||this.height!==n||this.depth!==o){this.width=t,this.height=n,this.depth=o;for(let u=0,m=this.textures.length;u<m;u++)this.textures[u].image.width=t,this.textures[u].image.height=n,this.textures[u].image.depth=o,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let u=Object.assign({},t.textures[n].image);this.textures[n].source=new ms(u)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends va{constructor(t=1,n=1,o={}){super(t,n,o),this.isWebGLRenderTarget=!0}},Js=class extends cn{constructor(t=null,n=1,o=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:o,depth:u},this.magFilter=en,this.minFilter=en,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends cn{constructor(t=null,n=1,o=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:o,depth:u},this.magFilter=en,this.minFilter=en,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class c{static{this.prototype.isMatrix4=!0}constructor(t,n,o,u,m,y,b,T,E,P,D,I,L,G,X,U){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,o,u,m,y,b,T,E,P,D,I,L,G,X,U)}set(t,n,o,u,m,y,b,T,E,P,D,I,L,G,X,U){let N=this.elements;return N[0]=t,N[4]=n,N[8]=o,N[12]=u,N[1]=m,N[5]=y,N[9]=b,N[13]=T,N[2]=E,N[6]=P,N[10]=D,N[14]=I,N[3]=L,N[7]=G,N[11]=X,N[15]=U,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],n[9]=o[9],n[10]=o[10],n[11]=o[11],n[12]=o[12],n[13]=o[13],n[14]=o[14],n[15]=o[15],this}copyPosition(t){let n=this.elements,o=t.elements;return n[12]=o[12],n[13]=o[13],n[14]=o[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,o){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),o.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this)}makeBasis(t,n,o){return this.set(t.x,n.x,o.x,0,t.y,n.y,o.y,0,t.z,n.z,o.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,o=t.elements,u=1/Qi.setFromMatrixColumn(t,0).length(),m=1/Qi.setFromMatrixColumn(t,1).length(),y=1/Qi.setFromMatrixColumn(t,2).length();return n[0]=o[0]*u,n[1]=o[1]*u,n[2]=o[2]*u,n[3]=0,n[4]=o[4]*m,n[5]=o[5]*m,n[6]=o[6]*m,n[7]=0,n[8]=o[8]*y,n[9]=o[9]*y,n[10]=o[10]*y,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,o=t.x,u=t.y,m=t.z,y=Math.cos(o),b=Math.sin(o),T=Math.cos(u),E=Math.sin(u),P=Math.cos(m),D=Math.sin(m);if(t.order==="XYZ"){let I=y*P,L=y*D,G=b*P,X=b*D;n[0]=T*P,n[4]=-T*D,n[8]=E,n[1]=L+G*E,n[5]=I-X*E,n[9]=-b*T,n[2]=X-I*E,n[6]=G+L*E,n[10]=y*T}else if(t.order==="YXZ"){let I=T*P,L=T*D,G=E*P,X=E*D;n[0]=I+X*b,n[4]=G*b-L,n[8]=y*E,n[1]=y*D,n[5]=y*P,n[9]=-b,n[2]=L*b-G,n[6]=X+I*b,n[10]=y*T}else if(t.order==="ZXY"){let I=T*P,L=T*D,G=E*P,X=E*D;n[0]=I-X*b,n[4]=-y*D,n[8]=G+L*b,n[1]=L+G*b,n[5]=y*P,n[9]=X-I*b,n[2]=-y*E,n[6]=b,n[10]=y*T}else if(t.order==="ZYX"){let I=y*P,L=y*D,G=b*P,X=b*D;n[0]=T*P,n[4]=G*E-L,n[8]=I*E+X,n[1]=T*D,n[5]=X*E+I,n[9]=L*E-G,n[2]=-E,n[6]=b*T,n[10]=y*T}else if(t.order==="YZX"){let I=y*T,L=y*E,G=b*T,X=b*E;n[0]=T*P,n[4]=X-I*D,n[8]=G*D+L,n[1]=D,n[5]=y*P,n[9]=-b*P,n[2]=-E*P,n[6]=L*D+G,n[10]=I-X*D}else if(t.order==="XZY"){let I=y*T,L=y*E,G=b*T,X=b*E;n[0]=T*P,n[4]=-D,n[8]=E*P,n[1]=I*D+X,n[5]=y*P,n[9]=L*D-G,n[2]=G*D-L,n[6]=b*P,n[10]=X*D+I}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,Sh)}lookAt(t,n,o){let u=this.elements;return Sn.subVectors(t,n),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),gi.crossVectors(o,Sn),gi.lengthSq()===0&&(Math.abs(o.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),gi.crossVectors(o,Sn)),gi.normalize(),Or.crossVectors(Sn,gi),u[0]=gi.x,u[4]=Or.x,u[8]=Sn.x,u[1]=gi.y,u[5]=Or.y,u[9]=Sn.y,u[2]=gi.z,u[6]=Or.z,u[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,u=n.elements,m=this.elements,y=o[0],b=o[4],T=o[8],E=o[12],P=o[1],D=o[5],I=o[9],L=o[13],G=o[2],X=o[6],U=o[10],N=o[14],V=o[3],W=o[7],Z=o[11],nt=o[15],K=u[0],O=u[4],Y=u[8],ht=u[12],rt=u[1],H=u[5],J=u[9],C=u[13],j=u[2],mt=u[6],dt=u[10],et=u[14],Ct=u[3],gt=u[7],St=u[11],At=u[15];return m[0]=y*K+b*rt+T*j+E*Ct,m[4]=y*O+b*H+T*mt+E*gt,m[8]=y*Y+b*J+T*dt+E*St,m[12]=y*ht+b*C+T*et+E*At,m[1]=P*K+D*rt+I*j+L*Ct,m[5]=P*O+D*H+I*mt+L*gt,m[9]=P*Y+D*J+I*dt+L*St,m[13]=P*ht+D*C+I*et+L*At,m[2]=G*K+X*rt+U*j+N*Ct,m[6]=G*O+X*H+U*mt+N*gt,m[10]=G*Y+X*J+U*dt+N*St,m[14]=G*ht+X*C+U*et+N*At,m[3]=V*K+W*rt+Z*j+nt*Ct,m[7]=V*O+W*H+Z*mt+nt*gt,m[11]=V*Y+W*J+Z*dt+nt*St,m[15]=V*ht+W*C+Z*et+nt*At,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[4],u=t[8],m=t[12],y=t[1],b=t[5],T=t[9],E=t[13],P=t[2],D=t[6],I=t[10],L=t[14],G=t[3],X=t[7],U=t[11],N=t[15],V=T*L-E*I,W=b*L-E*D,Z=b*I-T*D,nt=y*L-E*P,K=y*I-T*P,O=y*D-b*P;return n*(X*V-U*W+N*Z)-o*(G*V-U*nt+N*K)+u*(G*W-X*nt+N*O)-m*(G*Z-X*K+U*O)}determinantAffine(){let t=this.elements,n=t[0],o=t[4],u=t[8],m=t[1],y=t[5],b=t[9],T=t[2],E=t[6],P=t[10];return n*(y*P-b*E)-o*(m*P-b*T)+u*(m*E-y*T)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,o){let u=this.elements;return t.isVector3?(u[12]=t.x,u[13]=t.y,u[14]=t.z):(u[12]=t,u[13]=n,u[14]=o),this}invert(){let t=this.elements,n=t[0],o=t[1],u=t[2],m=t[3],y=t[4],b=t[5],T=t[6],E=t[7],P=t[8],D=t[9],I=t[10],L=t[11],G=t[12],X=t[13],U=t[14],N=t[15],V=n*b-o*y,W=n*T-u*y,Z=n*E-m*y,nt=o*T-u*b,K=o*E-m*b,O=u*E-m*T,Y=P*X-D*G,ht=P*U-I*G,rt=P*N-L*G,H=D*U-I*X,J=D*N-L*X,C=I*N-L*U,j=V*C-W*J+Z*H+nt*rt-K*ht+O*Y;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let mt=1/j;return t[0]=(b*C-T*J+E*H)*mt,t[1]=(u*J-o*C-m*H)*mt,t[2]=(X*O-U*K+N*nt)*mt,t[3]=(I*K-D*O-L*nt)*mt,t[4]=(T*rt-y*C-E*ht)*mt,t[5]=(n*C-u*rt+m*ht)*mt,t[6]=(U*Z-G*O-N*W)*mt,t[7]=(P*O-I*Z+L*W)*mt,t[8]=(y*J-b*rt+E*Y)*mt,t[9]=(o*rt-n*J-m*Y)*mt,t[10]=(G*K-X*Z+N*V)*mt,t[11]=(D*Z-P*K-L*V)*mt,t[12]=(b*ht-y*H-T*Y)*mt,t[13]=(n*H-o*ht+u*Y)*mt,t[14]=(X*W-G*nt-U*V)*mt,t[15]=(P*nt-D*W+I*V)*mt,this}scale(t){let n=this.elements,o=t.x,u=t.y,m=t.z;return n[0]*=o,n[4]*=u,n[8]*=m,n[1]*=o,n[5]*=u,n[9]*=m,n[2]*=o,n[6]*=u,n[10]*=m,n[3]*=o,n[7]*=u,n[11]*=m,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],u=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,o,u))}makeTranslation(t,n,o){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,o,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),o=Math.sin(t);return this.set(1,0,0,0,0,n,-o,0,0,o,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,0,o,0,0,1,0,0,-o,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,0,o,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let o=Math.cos(n),u=Math.sin(n),m=1-o,y=t.x,b=t.y,T=t.z,E=m*y,P=m*b;return this.set(E*y+o,E*b-u*T,E*T+u*b,0,E*b+u*T,P*b+o,P*T-u*y,0,E*T-u*b,P*T+u*y,m*T*T+o,0,0,0,0,1),this}makeScale(t,n,o){return this.set(t,0,0,0,0,n,0,0,0,0,o,0,0,0,0,1),this}makeShear(t,n,o,u,m,y){return this.set(1,o,m,0,t,1,y,0,n,u,1,0,0,0,0,1),this}compose(t,n,o){let u=this.elements,m=n._x,y=n._y,b=n._z,T=n._w,E=m+m,P=y+y,D=b+b,I=m*E,L=m*P,G=m*D,X=y*P,U=y*D,N=b*D,V=T*E,W=T*P,Z=T*D,nt=o.x,K=o.y,O=o.z;return u[0]=(1-(X+N))*nt,u[1]=(L+Z)*nt,u[2]=(G-W)*nt,u[3]=0,u[4]=(L-Z)*K,u[5]=(1-(I+N))*K,u[6]=(U+V)*K,u[7]=0,u[8]=(G+W)*O,u[9]=(U-V)*O,u[10]=(1-(I+X))*O,u[11]=0,u[12]=t.x,u[13]=t.y,u[14]=t.z,u[15]=1,this}decompose(t,n,o){let u=this.elements;t.x=u[12],t.y=u[13],t.z=u[14];let m=this.determinantAffine();if(m===0)return o.set(1,1,1),n.identity(),this;let y=Qi.set(u[0],u[1],u[2]).length(),b=Qi.set(u[4],u[5],u[6]).length(),T=Qi.set(u[8],u[9],u[10]).length();m<0&&(y=-y),kn.copy(this);let E=1/y,P=1/b,D=1/T;return kn.elements[0]*=E,kn.elements[1]*=E,kn.elements[2]*=E,kn.elements[4]*=P,kn.elements[5]*=P,kn.elements[6]*=P,kn.elements[8]*=D,kn.elements[9]*=D,kn.elements[10]*=D,n.setFromRotationMatrix(kn),o.x=y,o.y=b,o.z=T,this}makePerspective(t,n,o,u,m,y,b=Rn,T=!1){let E=this.elements,P=2*m/(n-t),D=2*m/(o-u),I=(n+t)/(n-t),L=(o+u)/(o-u),G,X;if(T)G=m/(y-m),X=y*m/(y-m);else if(b===Rn)G=-(y+m)/(y-m),X=-2*y*m/(y-m);else if(b===us)G=-y/(y-m),X=-y*m/(y-m);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+b);return E[0]=P,E[4]=0,E[8]=I,E[12]=0,E[1]=0,E[5]=D,E[9]=L,E[13]=0,E[2]=0,E[6]=0,E[10]=G,E[14]=X,E[3]=0,E[7]=0,E[11]=-1,E[15]=0,this}makeOrthographic(t,n,o,u,m,y,b=Rn,T=!1){let E=this.elements,P=2/(n-t),D=2/(o-u),I=-(n+t)/(n-t),L=-(o+u)/(o-u),G,X;if(T)G=1/(y-m),X=y/(y-m);else if(b===Rn)G=-2/(y-m),X=-(y+m)/(y-m);else if(b===us)G=-1/(y-m),X=-m/(y-m);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+b);return E[0]=P,E[4]=0,E[8]=0,E[12]=I,E[1]=0,E[5]=D,E[9]=0,E[13]=L,E[2]=0,E[6]=0,E[10]=G,E[14]=X,E[3]=0,E[7]=0,E[11]=0,E[15]=1,this}equals(t){let n=this.elements,o=t.elements;for(let u=0;u<16;u++)if(n[u]!==o[u])return!1;return!0}fromArray(t,n=0){for(let o=0;o<16;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t[n+9]=o[9],t[n+10]=o[10],t[n+11]=o[11],t[n+12]=o[12],t[n+13]=o[13],t[n+14]=o[14],t[n+15]=o[15],t}},Qi=new lt,kn=new Se,vh=new lt(0,0,0),Sh=new lt(1,1,1),gi=new lt,Or=new lt,Sn=new lt,ll=new Se,cl=new ke,Un=class c{constructor(t=0,n=0,o=0,u=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=o,this._order=u}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,o,u=this._order){return this._x=t,this._y=n,this._z=o,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,o=!0){let u=t.elements,m=u[0],y=u[4],b=u[8],T=u[1],E=u[5],P=u[9],D=u[2],I=u[6],L=u[10];switch(n){case"XYZ":this._y=Math.asin(pe(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(-P,L),this._z=Math.atan2(-y,m)):(this._x=Math.atan2(I,E),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(P,-1,1)),Math.abs(P)<.9999999?(this._y=Math.atan2(b,L),this._z=Math.atan2(T,E)):(this._y=Math.atan2(-D,m),this._z=0);break;case"ZXY":this._x=Math.asin(pe(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-D,L),this._z=Math.atan2(-y,E)):(this._y=0,this._z=Math.atan2(T,m));break;case"ZYX":this._y=Math.asin(-pe(D,-1,1)),Math.abs(D)<.9999999?(this._x=Math.atan2(I,L),this._z=Math.atan2(T,m)):(this._x=0,this._z=Math.atan2(-y,E));break;case"YZX":this._z=Math.asin(pe(T,-1,1)),Math.abs(T)<.9999999?(this._x=Math.atan2(-P,E),this._y=Math.atan2(-D,m)):(this._x=0,this._y=Math.atan2(b,L));break;case"XZY":this._z=Math.asin(-pe(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(I,E),this._y=Math.atan2(b,m)):(this._x=Math.atan2(-P,L),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,o===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,o){return ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ll,n,o)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bh=0,hl=new lt,Ji=new ke,jn=new Se,Br=new lt,Os=new lt,Ah=new lt,Eh=new ke,ul=new lt(1,0,0),fl=new lt(0,1,0),dl=new lt(0,0,1),pl={type:"added"},Th={type:"removed"},$i={type:"childadded",child:null},Wo={type:"childremoved",child:null},hn=class c extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new lt,n=new Un,o=new ke,u=new lt(1,1,1);function m(){o.setFromEuler(n,!1)}function y(){n.setFromQuaternion(o,void 0,!1)}n._onChange(m),o._onChange(y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Se},normalMatrix:{value:new ae}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ji.setFromAxisAngle(t,n),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,n){return Ji.setFromAxisAngle(t,n),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(fl,t)}rotateZ(t){return this.rotateOnAxis(dl,t)}translateOnAxis(t,n){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(fl,t)}translateZ(t){return this.translateOnAxis(dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,n,o){t.isVector3?Br.copy(t):Br.set(t,n,o);let u=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Os,Br,this.up):jn.lookAt(Br,Os,this.up),this.quaternion.setFromRotationMatrix(jn),u&&(jn.extractRotation(u.matrixWorld),Ji.setFromRotationMatrix(jn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),$i.child=t,this.dispatchEvent($i),$i.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Th),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let o=0,u=this.children.length;o<u;o++){let y=this.children[o].getObjectByProperty(t,n);if(y!==void 0)return y}}getObjectsByProperty(t,n,o=[]){this[t]===n&&o.push(this);let u=this.children;for(let m=0,y=u.length;m<y;m++)u[m].getObjectsByProperty(t,n,o);return o}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Ah),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Eh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let o=0,u=n.length;o<u;o++)n[o].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let o=0,u=n.length;o<u;o++)n[o].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,o=t.y,u=t.z,m=this.matrix.elements;m[12]+=n-m[0]*n-m[4]*o-m[8]*u,m[13]+=o-m[1]*n-m[5]*o-m[9]*u,m[14]+=u-m[2]*n-m[6]*o-m[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let o=0,u=n.length;o<u;o++)n[o].updateMatrixWorld(t)}updateWorldMatrix(t,n,o=!1){let u=this.parent;if(t===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||o)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,o=!0),n===!0){let m=this.children;for(let y=0,b=m.length;y<b;y++)m[y].updateWorldMatrix(!1,!0,o)}}toJSON(t){let n=t===void 0||typeof t=="string",o={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(b=>({...b,boundingBox:b.boundingBox?b.boundingBox.toJSON():void 0,boundingSphere:b.boundingSphere?b.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(b=>({...b})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(t),u.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function m(b,T){return b[T.uuid]===void 0&&(b[T.uuid]=T.toJSON(t)),T.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=m(t.geometries,this.geometry);let b=this.geometry.parameters;if(b!==void 0&&b.shapes!==void 0){let T=b.shapes;if(Array.isArray(T))for(let E=0,P=T.length;E<P;E++){let D=T[E];m(t.shapes,D)}else m(t.shapes,T)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(m(t.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let b=[];for(let T=0,E=this.material.length;T<E;T++)b.push(m(t.materials,this.material[T]));u.material=b}else u.material=m(t.materials,this.material);if(this.children.length>0){u.children=[];for(let b=0;b<this.children.length;b++)u.children.push(this.children[b].toJSON(t).object)}if(this.animations.length>0){u.animations=[];for(let b=0;b<this.animations.length;b++){let T=this.animations[b];u.animations.push(m(t.animations,T))}}if(n){let b=y(t.geometries),T=y(t.materials),E=y(t.textures),P=y(t.images),D=y(t.shapes),I=y(t.skeletons),L=y(t.animations),G=y(t.nodes);b.length>0&&(o.geometries=b),T.length>0&&(o.materials=T),E.length>0&&(o.textures=E),P.length>0&&(o.images=P),D.length>0&&(o.shapes=D),I.length>0&&(o.skeletons=I),L.length>0&&(o.animations=L),G.length>0&&(o.nodes=G)}return o.object=u,o;function y(b){let T=[];for(let E in b){let P=b[E];delete P.metadata,T.push(P)}return T}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let o=0;o<t.children.length;o++){let u=t.children[o];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new lt(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wh={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let o of t.hand.values())this._getHandJoint(n,o)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,o){let u=null,m=null,y=null,b=this._targetRay,T=this._grip,E=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(E&&t.hand){y=!0;for(let X of t.hand.values()){let U=n.getJointPose(X,o),N=this._getHandJoint(E,X);U!==null&&(N.matrix.fromArray(U.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=U.radius),N.visible=U!==null}let P=E.joints["index-finger-tip"],D=E.joints["thumb-tip"],I=P.position.distanceTo(D.position),L=.02,G=.005;E.inputState.pinching&&I>L+G?(E.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!E.inputState.pinching&&I<=L-G&&(E.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else T!==null&&t.gripSpace&&(m=n.getPose(t.gripSpace,o),m!==null&&(T.matrix.fromArray(m.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.matrixWorldNeedsUpdate=!0,m.linearVelocity?(T.hasLinearVelocity=!0,T.linearVelocity.copy(m.linearVelocity)):T.hasLinearVelocity=!1,m.angularVelocity?(T.hasAngularVelocity=!0,T.angularVelocity.copy(m.angularVelocity)):T.hasAngularVelocity=!1,T.eventsEnabled&&T.dispatchEvent({type:"gripUpdated",data:t,target:this})));b!==null&&(u=n.getPose(t.targetRaySpace,o),u===null&&m!==null&&(u=m),u!==null&&(b.matrix.fromArray(u.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,u.linearVelocity?(b.hasLinearVelocity=!0,b.linearVelocity.copy(u.linearVelocity)):b.hasLinearVelocity=!1,u.angularVelocity?(b.hasAngularVelocity=!0,b.angularVelocity.copy(u.angularVelocity)):b.hasAngularVelocity=!1,this.dispatchEvent(wh)))}return b!==null&&(b.visible=u!==null),T!==null&&(T.visible=m!==null),E!==null&&(E.visible=y!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let o=new si;o.matrixAutoUpdate=!1,o.visible=!1,t.joints[n.jointName]=o,t.add(o)}return t.joints[n.jointName]}},Mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Xo(c,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?c+(t-c)*6*n:n<1/2?t:n<2/3?c+(t-c)*6*(2/3-n):c}var qt=class{constructor(t,n,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,o)}set(t,n,o){if(n===void 0&&o===void 0){let u=t;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(t,n,o);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,o,u=fe.workingColorSpace){return this.r=t,this.g=n,this.b=o,fe.colorSpaceToWorking(this,u),this}setHSL(t,n,o,u=fe.workingColorSpace){if(t=k0(t,1),n=pe(n,0,1),o=pe(o,0,1),n===0)this.r=this.g=this.b=o;else{let m=o<=.5?o*(1+n):o+n-o*n,y=2*o-m;this.r=Xo(y,m,t+1/3),this.g=Xo(y,m,t),this.b=Xo(y,m,t-1/3)}return fe.colorSpaceToWorking(this,u),this}setStyle(t,n=rn){function o(m){m!==void 0&&parseFloat(m)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(t)){let m,y=u[1],b=u[2];switch(y){case"rgb":case"rgba":if(m=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setRGB(Math.min(255,parseInt(m[1],10))/255,Math.min(255,parseInt(m[2],10))/255,Math.min(255,parseInt(m[3],10))/255,n);if(m=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setRGB(Math.min(100,parseFloat(m[1]))/100,Math.min(100,parseFloat(m[2]))/100,Math.min(100,parseFloat(m[3]))/100,n);break;case"hsl":case"hsla":if(m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setHSL(parseFloat(m[1])/360,parseFloat(m[2])/100,parseFloat(m[3])/100,n);break;default:jt("Color: Unknown color model "+t)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(t)){let m=u[1],y=m.length;if(y===3)return this.setRGB(parseInt(m.charAt(0),16)/15,parseInt(m.charAt(1),16)/15,parseInt(m.charAt(2),16)/15,n);if(y===6)return this.setHex(parseInt(m,16),n);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=rn){let o=Mc[t.toLowerCase()];return o!==void 0?this.setHex(o,n):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return fe.workingToColorSpace(ln.copy(this),t),Math.round(pe(ln.r*255,0,255))*65536+Math.round(pe(ln.g*255,0,255))*256+Math.round(pe(ln.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(ln.copy(this),n);let o=ln.r,u=ln.g,m=ln.b,y=Math.max(o,u,m),b=Math.min(o,u,m),T,E,P=(b+y)/2;if(b===y)T=0,E=0;else{let D=y-b;switch(E=P<=.5?D/(y+b):D/(2-y-b),y){case o:T=(u-m)/D+(u<m?6:0);break;case u:T=(m-o)/D+2;break;case m:T=(o-u)/D+4;break}T/=6}return t.h=T,t.s=E,t.l=P,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(ln.copy(this),n),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=rn){fe.workingToColorSpace(ln.copy(this),t);let n=ln.r,o=ln.g,u=ln.b;return t!==rn?`color(${t} ${n.toFixed(3)} ${o.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(o*255)},${Math.round(u*255)})`}offsetHSL(t,n,o){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+n,Mi.l+o)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,o){return this.r=t.r+(n.r-t.r)*o,this.g=t.g+(n.g-t.g)*o,this.b=t.b+(n.b-t.b)*o,this}lerpHSL(t,n){this.getHSL(Mi),t.getHSL(zr);let o=Xs(Mi.h,zr.h,n),u=Xs(Mi.s,zr.s,n),m=Xs(Mi.l,zr.l,n);return this.setHSL(o,u,m),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,o=this.g,u=this.b,m=t.elements;return this.r=m[0]*n+m[3]*o+m[6]*u,this.g=m[1]*n+m[4]*o+m[7]*u,this.b=m[2]*n+m[5]*o+m[8]*u,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new qt;qt.NAMES=Mc;var Ks=class c{constructor(t,n=1,o=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=n,this.far=o}clone(){return new c(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ms=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ln=new lt,ti=new lt,Yo=new lt,ei=new lt,Ki=new lt,ji=new lt,ml=new lt,Zo=new lt,Qo=new lt,Jo=new lt,$o=new Pe,Ko=new Pe,jo=new Pe,vi=class c{constructor(t=new lt,n=new lt,o=new lt){this.a=t,this.b=n,this.c=o}static getNormal(t,n,o,u){u.subVectors(o,n),Ln.subVectors(t,n),u.cross(Ln);let m=u.lengthSq();return m>0?u.multiplyScalar(1/Math.sqrt(m)):u.set(0,0,0)}static getBarycoord(t,n,o,u,m){Ln.subVectors(u,n),ti.subVectors(o,n),Yo.subVectors(t,n);let y=Ln.dot(Ln),b=Ln.dot(ti),T=Ln.dot(Yo),E=ti.dot(ti),P=ti.dot(Yo),D=y*E-b*b;if(D===0)return m.set(0,0,0),null;let I=1/D,L=(E*T-b*P)*I,G=(y*P-b*T)*I;return m.set(1-L-G,G,L)}static containsPoint(t,n,o,u){return this.getBarycoord(t,n,o,u,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,n,o,u,m,y,b,T){return this.getBarycoord(t,n,o,u,ei)===null?(T.x=0,T.y=0,"z"in T&&(T.z=0),"w"in T&&(T.w=0),null):(T.setScalar(0),T.addScaledVector(m,ei.x),T.addScaledVector(y,ei.y),T.addScaledVector(b,ei.z),T)}static getInterpolatedAttribute(t,n,o,u,m,y){return $o.setScalar(0),Ko.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,o),jo.fromBufferAttribute(t,u),y.setScalar(0),y.addScaledVector($o,m.x),y.addScaledVector(Ko,m.y),y.addScaledVector(jo,m.z),y}static isFrontFacing(t,n,o,u){return Ln.subVectors(o,n),ti.subVectors(t,n),Ln.cross(ti).dot(u)<0}set(t,n,o){return this.a.copy(t),this.b.copy(n),this.c.copy(o),this}setFromPointsAndIndices(t,n,o,u){return this.a.copy(t[n]),this.b.copy(t[o]),this.c.copy(t[u]),this}setFromAttributeAndIndices(t,n,o,u){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,o),this.c.fromBufferAttribute(t,u),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Ln.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return c.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,o,u,m){return c.getInterpolation(t,this.a,this.b,this.c,n,o,u,m)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let o=this.a,u=this.b,m=this.c,y,b;Ki.subVectors(u,o),ji.subVectors(m,o),Zo.subVectors(t,o);let T=Ki.dot(Zo),E=ji.dot(Zo);if(T<=0&&E<=0)return n.copy(o);Qo.subVectors(t,u);let P=Ki.dot(Qo),D=ji.dot(Qo);if(P>=0&&D<=P)return n.copy(u);let I=T*D-P*E;if(I<=0&&T>=0&&P<=0&&T-P>0)return y=T/(T-P),n.copy(o).addScaledVector(Ki,y);Jo.subVectors(t,m);let L=Ki.dot(Jo),G=ji.dot(Jo);if(G>=0&&L<=G)return n.copy(m);let X=L*E-T*G;if(X<=0&&E>=0&&G<=0)return b=E/(E-G),n.copy(o).addScaledVector(ji,b);let U=P*G-L*D;if(U<=0&&D-P>=0&&L-G>=0)return ml.subVectors(m,u),b=(D-P)/(D-P+(L-G)),n.copy(u).addScaledVector(ml,b);let N=1/(U+X+I);return y=X*N,b=I*N,n.copy(o).addScaledVector(Ki,y).addScaledVector(ji,b)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new lt(1/0,1/0,1/0),n=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n+=3)this.expandByPoint(Nn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,o=t.count;n<o;n++)this.expandByPoint(Nn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let o=Nn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(o),this.max.copy(t).add(o),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let o=t.geometry;if(o!==void 0){let m=o.getAttribute("position");if(n===!0&&m!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let y=0,b=m.count;y<b;y++)t.isMesh===!0?t.getVertexPosition(y,Nn):Nn.fromBufferAttribute(m,y),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),Hr.copy(o.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let u=t.children;for(let m=0,y=u.length;m<y;m++)this.expandByObject(u[m],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,o;return t.normal.x>0?(n=t.normal.x*this.min.x,o=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,o=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,o+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,o+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,o+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,o+=t.normal.z*this.min.z),n<=-t.constant&&o>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Vr.subVectors(this.max,Bs),ts.subVectors(t.a,Bs),es.subVectors(t.b,Bs),ns.subVectors(t.c,Bs),_i.subVectors(es,ts),xi.subVectors(ns,es),Ii.subVectors(ts,ns);let n=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Ii.z,Ii.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Ii.z,0,-Ii.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Ii.y,Ii.x,0];return!t0(n,ts,es,ns,Vr)||(n=[1,0,0,0,1,0,0,0,1],!t0(n,ts,es,ns,Vr))?!1:(Gr.crossVectors(_i,xi),n=[Gr.x,Gr.y,Gr.z],t0(n,ts,es,ns,Vr))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Nn=new lt,Hr=new Yn,ts=new lt,es=new lt,ns=new lt,_i=new lt,xi=new lt,Ii=new lt,Bs=new lt,Vr=new lt,Gr=new lt,Fi=new lt;function t0(c,t,n,o,u){for(let m=0,y=c.length-3;m<=y;m+=3){Fi.fromArray(c,m);let b=u.x*Math.abs(Fi.x)+u.y*Math.abs(Fi.y)+u.z*Math.abs(Fi.z),T=t.dot(Fi),E=n.dot(Fi),P=o.dot(Fi);if(Math.max(-Math.max(T,E,P),Math.min(T,E,P))>b)return!1}return!0}var Ye=new lt,qr=new $t,Rh=0,An=class extends Xn{constructor(t,n,o=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rh++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=o,this.usage=hc,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?N0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,o){t*=this.itemSize,o*=n.itemSize;for(let u=0,m=this.itemSize;u<m;u++)this.array[t+u]=n.array[o+u];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,o=this.count;n<o;n++)qr.fromBufferAttribute(this,n),qr.applyMatrix3(t),this.setXY(n,qr.x,qr.y);else if(this.itemSize===3)for(let n=0,o=this.count;n<o;n++)Ye.fromBufferAttribute(this,n),Ye.applyMatrix3(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let n=0,o=this.count;n<o;n++)Ye.fromBufferAttribute(this,n),Ye.applyMatrix4(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let n=0,o=this.count;n<o;n++)Ye.fromBufferAttribute(this,n),Ye.applyNormalMatrix(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let n=0,o=this.count;n<o;n++)Ye.fromBufferAttribute(this,n),Ye.transformDirection(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let o=this.array[t*this.itemSize+n];return this.normalized&&(o=this._denormalize(o)),o}setComponent(t,n,o){return this.normalized&&(o=this._normalize(o)),this.array[t*this.itemSize+n]=o,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=o,this}setXYZ(t,n,o,u){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),u=this._normalize(u)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=u,this}setXYZW(t,n,o,u,m){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),u=this._normalize(u),m=this._normalize(m)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=u,this.array[t+3]=m,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):mc(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):gc(t,this.array)}};var js=class extends An{constructor(t,n,o){super(new Uint16Array(t),n,o)}};var tr=class extends An{constructor(t,n,o){super(new Uint32Array(t),n,o)}};var tn=class extends An{constructor(t,n,o){super(new Float32Array(t),n,o)}},Ch=new Yn,zs=new lt,e0=new lt,oi=class{constructor(t=new lt,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let o=this.center;n!==void 0?o.copy(n):Ch.setFromPoints(t).getCenter(o);let u=0;for(let m=0,y=t.length;m<y;m++)u=Math.max(u,o.distanceToSquared(t[m]));return this.radius=Math.sqrt(u),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let o=this.center.distanceToSquared(t);return n.copy(t),o>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let n=zs.lengthSq();if(n>this.radius*this.radius){let o=Math.sqrt(n),u=(o-this.radius)*.5;this.center.addScaledVector(zs,u/o),this.radius+=u}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(e0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(e0)),this.expandByPoint(zs.copy(t.center).sub(e0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ph=0,wn=new Se,n0=new hn,is=new lt,bn=new Yn,Hs=new Yn,je=new lt,_n=class c extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,o=0){this.groups.push({start:t,count:n,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let m=new ae().getNormalMatrix(t);o.applyNormalMatrix(m),o.needsUpdate=!0}let u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(t),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,n,o){return wn.makeTranslation(t,n,o),this.applyMatrix4(wn),this}scale(t,n,o){return wn.makeScale(t,n,o),this.applyMatrix4(wn),this}lookAt(t){return n0.lookAt(t),n0.updateMatrix(),this.applyMatrix4(n0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let o=[];for(let u=0,m=t.length;u<m;u++){let y=t[u];o.push(y.x,y.y,y.z||0)}this.setAttribute("position",new tn(o,3))}else{let o=Math.min(t.length,n.count);for(let u=0;u<o;u++){let m=t[u];n.setXYZ(u,m.x,m.y,m.z||0)}t.length>n.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let o=0,u=n.length;o<u;o++){let m=n[o];bn.setFromBufferAttribute(m),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let o=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),n)for(let m=0,y=n.length;m<y;m++){let b=n[m];Hs.setFromBufferAttribute(b),this.morphTargetsRelative?(je.addVectors(bn.min,Hs.min),bn.expandByPoint(je),je.addVectors(bn.max,Hs.max),bn.expandByPoint(je)):(bn.expandByPoint(Hs.min),bn.expandByPoint(Hs.max))}bn.getCenter(o);let u=0;for(let m=0,y=t.count;m<y;m++)je.fromBufferAttribute(t,m),u=Math.max(u,o.distanceToSquared(je));if(n)for(let m=0,y=n.length;m<y;m++){let b=n[m],T=this.morphTargetsRelative;for(let E=0,P=b.count;E<P;E++)je.fromBufferAttribute(b,E),T&&(is.fromBufferAttribute(t,E),je.add(is)),u=Math.max(u,o.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=n.position,u=n.normal,m=n.uv,y=this.getAttribute("tangent");(y===void 0||y.count!==o.count)&&(y=new An(new Float32Array(4*o.count),4),this.setAttribute("tangent",y));let b=[],T=[],E=new Uint8Array(o.count);for(let ht=0;ht<o.count;ht++)b[ht]=new lt,T[ht]=new lt;let P=new lt,D=new lt,I=new lt,L=new $t,G=new $t,X=new $t,U=new lt,N=new lt;function V(ht,rt,H){E[ht]=E[rt]=E[H]=1,P.fromBufferAttribute(o,ht),D.fromBufferAttribute(o,rt),I.fromBufferAttribute(o,H),L.fromBufferAttribute(m,ht),G.fromBufferAttribute(m,rt),X.fromBufferAttribute(m,H),D.sub(P),I.sub(P),G.sub(L),X.sub(L);let J=1/(G.x*X.y-X.x*G.y);isFinite(J)&&(U.copy(D).multiplyScalar(X.y).addScaledVector(I,-G.y).multiplyScalar(J),N.copy(I).multiplyScalar(G.x).addScaledVector(D,-X.x).multiplyScalar(J),b[ht].add(U),b[rt].add(U),b[H].add(U),T[ht].add(N),T[rt].add(N),T[H].add(N))}let W=this.groups;W.length===0&&(W=[{start:0,count:t.count}]);for(let ht=0,rt=W.length;ht<rt;++ht){let H=W[ht],J=H.start,C=H.count;for(let j=J,mt=J+C;j<mt;j+=3)V(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let Z=new lt,nt=new lt,K=new lt,O=new lt;function Y(ht){K.fromBufferAttribute(u,ht),O.copy(K);let rt=b[ht];Z.copy(rt),Z.sub(K.multiplyScalar(K.dot(rt))).normalize(),nt.crossVectors(O,rt);let J=nt.dot(T[ht])<0?-1:1;y.setXYZW(ht,Z.x,Z.y,Z.z,J)}for(let ht=0,rt=o.count;ht<rt;++ht)E[ht]&&Y(ht);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let o=this.getAttribute("normal");if(o===void 0||o.count!==n.count)o=new An(new Float32Array(n.count*3),3),this.setAttribute("normal",o);else for(let I=0,L=o.count;I<L;I++)o.setXYZ(I,0,0,0);let u=new lt,m=new lt,y=new lt,b=new lt,T=new lt,E=new lt,P=new lt,D=new lt;if(t)for(let I=0,L=t.count;I<L;I+=3){let G=t.getX(I+0),X=t.getX(I+1),U=t.getX(I+2);u.fromBufferAttribute(n,G),m.fromBufferAttribute(n,X),y.fromBufferAttribute(n,U),P.subVectors(y,m),D.subVectors(u,m),P.cross(D),b.fromBufferAttribute(o,G),T.fromBufferAttribute(o,X),E.fromBufferAttribute(o,U),b.add(P),T.add(P),E.add(P),o.setXYZ(G,b.x,b.y,b.z),o.setXYZ(X,T.x,T.y,T.z),o.setXYZ(U,E.x,E.y,E.z)}else for(let I=0,L=n.count;I<L;I+=3)u.fromBufferAttribute(n,I+0),m.fromBufferAttribute(n,I+1),y.fromBufferAttribute(n,I+2),P.subVectors(y,m),D.subVectors(u,m),P.cross(D),o.setXYZ(I+0,P.x,P.y,P.z),o.setXYZ(I+1,P.x,P.y,P.z),o.setXYZ(I+2,P.x,P.y,P.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,o=t.count;n<o;n++)je.fromBufferAttribute(t,n),je.normalize(),t.setXYZ(n,je.x,je.y,je.z)}toNonIndexed(){function t(b,T){let E=b.array,P=b.itemSize,D=b.normalized,I=new E.constructor(T.length*P),L=0,G=0;for(let X=0,U=T.length;X<U;X++){b.isInterleavedBufferAttribute?L=T[X]*b.data.stride+b.offset:L=T[X]*P;for(let N=0;N<P;N++)I[G++]=E[L++]}return new An(I,P,D)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new c,o=this.index.array,u=this.attributes;for(let b in u){let T=u[b],E=t(T,o);n.setAttribute(b,E)}let m=this.morphAttributes;for(let b in m){let T=[],E=m[b];for(let P=0,D=E.length;P<D;P++){let I=E[P],L=t(I,o);T.push(L)}n.morphAttributes[b]=T}n.morphTargetsRelative=this.morphTargetsRelative;let y=this.groups;for(let b=0,T=y.length;b<T;b++){let E=y[b];n.addGroup(E.start,E.count,E.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let T=this.parameters;for(let E in T)T[E]!==void 0&&(t[E]=T[E]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let o=this.attributes;for(let T in o){let E=o[T];t.data.attributes[T]=E.toJSON(t.data)}let u={},m=!1;for(let T in this.morphAttributes){let E=this.morphAttributes[T],P=[];for(let D=0,I=E.length;D<I;D++){let L=E[D];P.push(L.toJSON(t.data))}P.length>0&&(u[T]=P,m=!0)}m&&(t.data.morphAttributes=u,t.data.morphTargetsRelative=this.morphTargetsRelative);let y=this.groups;y.length>0&&(t.data.groups=JSON.parse(JSON.stringify(y)));let b=this.boundingSphere;return b!==null&&(t.data.boundingSphere=b.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let o=t.index;o!==null&&this.setIndex(o.clone());let u=t.attributes;for(let E in u){let P=u[E];this.setAttribute(E,P.clone(n))}let m=t.morphAttributes;for(let E in m){let P=[],D=m[E];for(let I=0,L=D.length;I<L;I++)P.push(D[I].clone(n));this.morphAttributes[E]=P}this.morphTargetsRelative=t.morphTargetsRelative;let y=t.groups;for(let E=0,P=y.length;E<P;E++){let D=y[E];this.addGroup(D.start,D.count,D.materialIndex)}let b=t.boundingBox;b!==null&&(this.boundingBox=b.clone());let T=t.boundingSphere;return T!==null&&(this.boundingSphere=T.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var i0=new lt,Ih=new lt,Fh=new ae,Dn=class{constructor(t=new lt(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,o,u){return this.normal.set(t,n,o),this.constant=u,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,o){let u=i0.subVectors(o,n).cross(Ih.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(u,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,o=!0){let u=t.delta(i0),m=this.normal.dot(u);if(m===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let y=-(t.start.dot(this.normal)+this.constant)/m;return o===!0&&(y<0||y>1)?null:n.copy(t.start).addScaledVector(u,y)}intersectsLine(t){let n=this.distanceToPoint(t.start),o=this.distanceToPoint(t.end);return n<0&&o>0||o<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let o=n||Fh.getNormalMatrix(t),u=this.coplanarPoint(i0).applyMatrix4(t),m=this.normal.applyMatrix3(o).normalize();return this.constant=-u.dot(m),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kh=0,li=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_0,this.blendDst=x0,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let o=t[n];if(o===void 0){jt(`Material: parameter '${n}' has value of undefined.`);continue}let u=this[n];if(u===void 0){jt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(o):u&&u.isVector2&&o&&o.isVector2||u&&u.isEuler&&o&&o.isEuler||u&&u.isVector3&&o&&o.isVector3?u.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,o.blending=this.blending,o.side=this.side,o.shadowSide=this.shadowSide,o.vertexColors=this.vertexColors,o.opacity=this.opacity,o.transparent=this.transparent,o.blendSrc=this.blendSrc,o.blendDst=this.blendDst,o.blendEquation=this.blendEquation,o.blendSrcAlpha=this.blendSrcAlpha,o.blendDstAlpha=this.blendDstAlpha,o.blendEquationAlpha=this.blendEquationAlpha,o.blendColor=this.blendColor.getHex(),o.blendAlpha=this.blendAlpha,o.depthFunc=this.depthFunc,o.depthTest=this.depthTest,o.depthWrite=this.depthWrite,o.colorWrite=this.colorWrite,o.clipIntersection=this.clipIntersection,o.clipShadows=this.clipShadows,o.stencilWriteMask=this.stencilWriteMask,o.stencilFunc=this.stencilFunc,o.stencilRef=this.stencilRef,o.stencilFuncMask=this.stencilFuncMask,o.stencilFail=this.stencilFail,o.stencilZFail=this.stencilZFail,o.stencilZPass=this.stencilZPass,o.stencilWrite=this.stencilWrite,o.polygonOffset=this.polygonOffset,o.polygonOffsetFactor=this.polygonOffsetFactor,o.polygonOffsetUnits=this.polygonOffsetUnits,o.dithering=this.dithering,o.alphaTest=this.alphaTest,o.alphaHash=this.alphaHash,o.alphaToCoverage=this.alphaToCoverage,o.premultipliedAlpha=this.premultipliedAlpha,o.forceSinglePass=this.forceSinglePass,o.allowOverride=this.allowOverride,o.visible=this.visible,o.toneMapped=this.toneMapped,o.name=this.name,this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(o.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(o.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(o.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(o.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(t).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(t).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(t).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(t).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(t).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(o.clippingPlanes=this.clippingPlanes.map(m=>m.toJSON())),this.rotation!==void 0&&(o.rotation=this.rotation),this.depthPacking!==void 0&&(o.depthPacking=this.depthPacking),this.linewidth!==void 0&&(o.linewidth=this.linewidth),this.linecap!==void 0&&(o.linecap=this.linecap),this.linejoin!==void 0&&(o.linejoin=this.linejoin),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.wireframe!==void 0&&(o.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(o.flatShading=this.flatShading),this.fog!==void 0&&(o.fog=this.fog),Object.keys(this.userData).length>0&&(o.userData=this.userData);function u(m){let y=[];for(let b in m){let T=m[b];delete T.metadata,y.push(T)}return y}if(n){let m=u(t.textures),y=u(t.images);m.length>0&&(o.textures=m),y.length>0&&(o.images=y)}return o}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(o=>new Dn().fromJSON(o))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let o=t.normalScale;Array.isArray(o)===!1&&(o=[o,o]),this.normalScale=new $t().fromArray(o)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,o=null;if(n!==null){let u=n.length;o=new Array(u);for(let m=0;m!==u;++m)o[m]=n[m].clone()}return this.clippingPlanes=o,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ii=new lt,s0=new lt,Wr=new lt,Xr=new lt,er=class{constructor(t=new lt,n=new lt(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let o=n.dot(this.direction);return o<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ii.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,n),ii.distanceToSquared(t))}distanceSqToSegment(t,n,o,u){s0.copy(t).add(n).multiplyScalar(.5),Wr.copy(n).sub(t).normalize(),Xr.copy(this.origin).sub(s0);let m=t.distanceTo(n)*.5,y=-this.direction.dot(Wr),b=Xr.dot(this.direction),T=-Xr.dot(Wr),E=Xr.lengthSq(),P=Math.abs(1-y*y),D,I,L,G;if(P>0)if(D=y*T-b,I=y*b-T,G=m*P,D>=0)if(I>=-G)if(I<=G){let X=1/P;D*=X,I*=X,L=D*(D+y*I+2*b)+I*(y*D+I+2*T)+E}else I=m,D=Math.max(0,-(y*I+b)),L=-D*D+I*(I+2*T)+E;else I=-m,D=Math.max(0,-(y*I+b)),L=-D*D+I*(I+2*T)+E;else I<=-G?(D=Math.max(0,-(-y*m+b)),I=D>0?-m:Math.min(Math.max(-m,-T),m),L=-D*D+I*(I+2*T)+E):I<=G?(D=0,I=Math.min(Math.max(-m,-T),m),L=I*(I+2*T)+E):(D=Math.max(0,-(y*m+b)),I=D>0?m:Math.min(Math.max(-m,-T),m),L=-D*D+I*(I+2*T)+E);else I=y>0?-m:m,D=Math.max(0,-(y*I+b)),L=-D*D+I*(I+2*T)+E;return o&&o.copy(this.origin).addScaledVector(this.direction,D),u&&u.copy(s0).addScaledVector(Wr,I),L}intersectSphere(t,n){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let o=ii.dot(this.direction),u=ii.dot(ii)-o*o,m=t.radius*t.radius;if(u>m)return null;let y=Math.sqrt(m-u),b=o-y,T=o+y;return T<0?null:b<0?this.at(T,n):this.at(b,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(t.normal)+t.constant)/n;return o>=0?o:null}intersectPlane(t,n){let o=this.distanceToPlane(t);return o===null?null:this.at(o,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let o,u,m,y,b,T,E=1/this.direction.x,P=1/this.direction.y,D=1/this.direction.z,I=this.origin;return E>=0?(o=(t.min.x-I.x)*E,u=(t.max.x-I.x)*E):(o=(t.max.x-I.x)*E,u=(t.min.x-I.x)*E),P>=0?(m=(t.min.y-I.y)*P,y=(t.max.y-I.y)*P):(m=(t.max.y-I.y)*P,y=(t.min.y-I.y)*P),o>y||m>u||((m>o||isNaN(o))&&(o=m),(y<u||isNaN(u))&&(u=y),D>=0?(b=(t.min.z-I.z)*D,T=(t.max.z-I.z)*D):(b=(t.max.z-I.z)*D,T=(t.min.z-I.z)*D),o>T||b>u)||((b>o||o!==o)&&(o=b),(T<u||u!==u)&&(u=T),u<0)?null:this.at(o>=0?o:u,n)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,n,o,u,m){let y=this.origin,b=this.direction,T=b.x,E=b.y,P=b.z,D=t.x-y.x,I=t.y-y.y,L=t.z-y.z,G=n.x-y.x,X=n.y-y.y,U=n.z-y.z,N=o.x-y.x,V=o.y-y.y,W=o.z-y.z,Z=Math.abs(T),nt=Math.abs(E),K=Math.abs(P),O,Y,ht,rt,H,J,C,j,mt,dt,et,Ct;if(Z>=nt&&Z>=K?(ht=T,J=D,mt=G,Ct=N,T>=0?(O=E,Y=P,rt=I,H=L,C=X,j=U,dt=V,et=W):(O=P,Y=E,rt=L,H=I,C=U,j=X,dt=W,et=V)):nt>=K?(ht=E,J=I,mt=X,Ct=V,E>=0?(O=P,Y=T,rt=L,H=D,C=U,j=G,dt=W,et=N):(O=T,Y=P,rt=D,H=L,C=G,j=U,dt=N,et=W)):(ht=P,J=L,mt=U,Ct=W,P>=0?(O=T,Y=E,rt=D,H=I,C=G,j=X,dt=N,et=V):(O=E,Y=T,rt=I,H=D,C=X,j=G,dt=V,et=N)),ht===0)return null;let gt=O/ht,St=Y/ht,At=1/ht,Zt=rt-gt*J,ee=H-St*J,yt=C-gt*mt,Dt=j-St*mt,R=dt-gt*Ct,Pt=et-St*Ct,zt=R*Dt-Pt*yt,ct=Zt*Pt-ee*R,Vt=yt*ee-Dt*Zt;if(u){if(zt<0||ct<0||Vt<0)return null}else if((zt<0||ct<0||Vt<0)&&(zt>0||ct>0||Vt>0))return null;let Xt=zt+ct+Vt;if(Xt===0)return null;let Me=At*(zt*J+ct*mt+Vt*Ct);return(Xt>0?Me<0:Me>0)?null:this.at(Me/Xt,m)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gl=new Se,ki=new er,Yr=new oi,Ml=new lt,Zr=new lt,Qr=new lt,Jr=new lt,r0=new lt,$r=new lt,_l=new lt,Kr=new lt,Oe=class extends hn{constructor(t=new _n,n=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let u=n[o[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let m=0,y=u.length;m<y;m++){let b=u[m].name||String(m);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=m}}}}getVertexPosition(t,n){let o=this.geometry,u=o.attributes.position,m=o.morphAttributes.position,y=o.morphTargetsRelative;n.fromBufferAttribute(u,t);let b=this.morphTargetInfluences;if(m&&b){$r.set(0,0,0);for(let T=0,E=m.length;T<E;T++){let P=b[T],D=m[T];P!==0&&(r0.fromBufferAttribute(D,t),y?$r.addScaledVector(r0,P):$r.addScaledVector(r0.sub(n),P))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,u=this.material,m=this.matrixWorld;u!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Yr.copy(o.boundingSphere),Yr.applyMatrix4(m),ki.copy(t.ray).recast(t.near),!(Yr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Yr,Ml)===null||ki.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(gl.copy(m).invert(),ki.copy(t.ray).applyMatrix4(gl),!(o.boundingBox!==null&&ki.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(t,n,ki)))}_computeIntersections(t,n,o){let u,m=this.geometry,y=this.material,b=m.index,T=m.attributes.position,E=m.attributes.uv,P=m.attributes.uv1,D=m.attributes.normal,I=m.groups,L=m.drawRange;if(b!==null)if(Array.isArray(y))for(let G=0,X=I.length;G<X;G++){let U=I[G],N=y[U.materialIndex],V=Math.max(U.start,L.start),W=Math.min(b.count,Math.min(U.start+U.count,L.start+L.count));for(let Z=V,nt=W;Z<nt;Z+=3){let K=b.getX(Z),O=b.getX(Z+1),Y=b.getX(Z+2);u=jr(this,N,t,o,E,P,D,K,O,Y),u&&(u.faceIndex=Math.floor(Z/3),u.face.materialIndex=U.materialIndex,n.push(u))}}else{let G=Math.max(0,L.start),X=Math.min(b.count,L.start+L.count);for(let U=G,N=X;U<N;U+=3){let V=b.getX(U),W=b.getX(U+1),Z=b.getX(U+2);u=jr(this,y,t,o,E,P,D,V,W,Z),u&&(u.faceIndex=Math.floor(U/3),n.push(u))}}else if(T!==void 0)if(Array.isArray(y))for(let G=0,X=I.length;G<X;G++){let U=I[G],N=y[U.materialIndex],V=Math.max(U.start,L.start),W=Math.min(T.count,Math.min(U.start+U.count,L.start+L.count));for(let Z=V,nt=W;Z<nt;Z+=3){let K=Z,O=Z+1,Y=Z+2;u=jr(this,N,t,o,E,P,D,K,O,Y),u&&(u.faceIndex=Math.floor(Z/3),u.face.materialIndex=U.materialIndex,n.push(u))}}else{let G=Math.max(0,L.start),X=Math.min(T.count,L.start+L.count);for(let U=G,N=X;U<N;U+=3){let V=U,W=U+1,Z=U+2;u=jr(this,y,t,o,E,P,D,V,W,Z),u&&(u.faceIndex=Math.floor(U/3),n.push(u))}}}};function Lh(c,t,n,o,u,m,y,b){let T;if(t.side===mn?T=o.intersectTriangle(y,m,u,!0,b):T=o.intersectTriangle(u,m,y,t.side===wi,b),T===null)return null;Kr.copy(b),Kr.applyMatrix4(c.matrixWorld);let E=n.ray.origin.distanceTo(Kr);return E<n.near||E>n.far?null:{distance:E,point:Kr.clone(),object:c}}function jr(c,t,n,o,u,m,y,b,T,E){c.getVertexPosition(b,Zr),c.getVertexPosition(T,Qr),c.getVertexPosition(E,Jr);let P=Lh(c,t,n,o,Zr,Qr,Jr,_l);if(P){let D=new lt;vi.getBarycoord(_l,Zr,Qr,Jr,D),u&&(P.uv=vi.getInterpolatedAttribute(u,b,T,E,D,new $t)),m&&(P.uv1=vi.getInterpolatedAttribute(m,b,T,E,D,new $t)),y&&(P.normal=vi.getInterpolatedAttribute(y,b,T,E,D,new lt),P.normal.dot(o.direction)>0&&P.normal.multiplyScalar(-1));let I={a:b,b:T,c:E,normal:new lt,materialIndex:0};vi.getNormal(Zr,Qr,Jr,I.normal),P.face=I,P.barycoord=D}return P}var Si=class extends cn{constructor(t=null,n=1,o=1,u,m,y,b,T,E=en,P=en,D,I){super(null,y,b,T,E,P,u,m,D,I),this.isDataTexture=!0,this.image={data:t,width:n,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends An{constructor(t,n,o,u=1){super(t,n,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ss=new Se,xl=new Se,ta=[],yl=new Yn,Nh=new Se,Vs=new Oe,Gs=new oi,Ni=class extends Oe{constructor(t,n,o){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(o*16),16),this.instanceColor=null,this.morphTexture=null,this.count=o,this.boundingBox=null,this.boundingSphere=null;for(let u=0;u<o;u++)this.setMatrixAt(u,Nh)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,ss),yl.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(yl)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,ss),Gs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Gs)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let o=n.morphTargetInfluences,u=this.morphTexture.source.data.data,m=o.length+1,y=t*m+1;for(let b=0;b<o.length;b++)o[b]=u[y+b]}raycast(t,n){let o=this.matrixWorld,u=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(o),t.ray.intersectsSphere(Gs)!==!1))for(let m=0;m<u;m++){this.getMatrixAt(m,ss),xl.multiplyMatrices(o,ss),Vs.matrixWorld=xl,Vs.raycast(t,ta);for(let y=0,b=ta.length;y<b;y++){let T=ta[y];T.instanceId=m,T.object=this,n.push(T)}ta.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let o=n.morphTargetInfluences,u=o.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(u*this.count),u,this.count,Xa,Pn));let m=this.morphTexture.source.data.data,y=0;for(let E=0;E<o.length;E++)y+=o[E];let b=this.geometry.morphTargetsRelative?1:1-y,T=u*t;return m[T]=b,m.set(o,T+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Li=new oi,Dh=new $t(.5,.5),ea=new lt,bi=class{constructor(t=new Dn,n=new Dn,o=new Dn,u=new Dn,m=new Dn,y=new Dn){this.planes=[t,n,o,u,m,y]}set(t,n,o,u,m,y){let b=this.planes;return b[0].copy(t),b[1].copy(n),b[2].copy(o),b[3].copy(u),b[4].copy(m),b[5].copy(y),this}copy(t){let n=this.planes;for(let o=0;o<6;o++)n[o].copy(t.planes[o]);return this}setFromProjectionMatrix(t,n=Rn,o=!1){let u=this.planes,m=t.elements,y=m[0],b=m[1],T=m[2],E=m[3],P=m[4],D=m[5],I=m[6],L=m[7],G=m[8],X=m[9],U=m[10],N=m[11],V=m[12],W=m[13],Z=m[14],nt=m[15];if(u[0].setComponents(E-y,L-P,N-G,nt-V).normalize(),u[1].setComponents(E+y,L+P,N+G,nt+V).normalize(),u[2].setComponents(E+b,L+D,N+X,nt+W).normalize(),u[3].setComponents(E-b,L-D,N-X,nt-W).normalize(),o)u[4].setComponents(T,I,U,Z).normalize(),u[5].setComponents(E-T,L-I,N-U,nt-Z).normalize();else if(u[4].setComponents(E-T,L-I,N-U,nt-Z).normalize(),n===Rn)u[5].setComponents(E+T,L+I,N+U,nt+Z).normalize();else if(n===us)u[5].setComponents(T,I,U,Z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let n=Dh.distanceTo(t.center);return Li.radius=.7071067811865476+n,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let n=this.planes,o=t.center,u=-t.radius;for(let m=0;m<6;m++)if(n[m].distanceToPoint(o)<u)return!1;return!0}intersectsBox(t){let n=this.planes;for(let o=0;o<6;o++){let u=n[o];if(ea.x=u.normal.x>0?t.max.x:t.min.x,ea.y=u.normal.y>0?t.max.y:t.min.y,ea.z=u.normal.z>0?t.max.z:t.min.z,u.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let o=0;o<6;o++)if(n[o].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vl=new Se,ba=class c{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,o=this._frustums;for(let u=0;u<n.length;u++){let m=n[u];vl.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),o[u]===void 0&&(o[u]=new bi),o[u].setFromProjectionMatrix(vl,m.coordinateSystem,m.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,o=t._frustums;for(let u=0;u<t._count;u++)n[u]===void 0&&(n[u]=new bi),n[u].copy(o[u]);return this._count=t._count,this}clone(){return new c().copy(this)}};var _s=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sl=new Se,u0=new er,na=new oi,ia=new lt,ir=class extends hn{constructor(t=new _n,n=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,u=this.matrixWorld,m=t.params.Points.threshold,y=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),na.copy(o.boundingSphere),na.applyMatrix4(u),na.radius+=m,t.ray.intersectsSphere(na)===!1)return;Sl.copy(u).invert(),u0.copy(t.ray).applyMatrix4(Sl);let b=m/((this.scale.x+this.scale.y+this.scale.z)/3),T=b*b,E=o.index,D=o.attributes.position;if(E!==null){let I=Math.max(0,y.start),L=Math.min(E.count,y.start+y.count);for(let G=I,X=L;G<X;G++){let U=E.getX(G);ia.fromBufferAttribute(D,U),bl(ia,U,T,u,t,n,this)}}else{let I=Math.max(0,y.start),L=Math.min(D.count,y.start+y.count);for(let G=I,X=L;G<X;G++)ia.fromBufferAttribute(D,G),bl(ia,G,T,u,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let u=n[o[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let m=0,y=u.length;m<y;m++){let b=u[m].name||String(m);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=m}}}}};function bl(c,t,n,o,u,m,y){let b=u0.distanceSqToPoint(c);if(b<n){let T=new lt;u0.closestPointToPoint(c,T),T.applyMatrix4(o);let E=u.ray.origin.distanceTo(T);if(E<u.near||E>u.far)return;m.push({distance:E,distanceToRay:Math.sqrt(b),point:T,index:t,face:null,faceIndex:null,barycoord:null,object:y})}}var sr=class extends cn{constructor(t=[],n=Hi,o,u,m,y,b,T,E,P){super(t,n,o,u,m,y,b,T,E,P),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends cn{constructor(t,n,o,u,m,y,b,T,E){super(t,n,o,u,m,y,b,T,E),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends cn{constructor(t,n,o=Bn,u,m,y,b=en,T=en,E,P=ai,D=1){if(P!==ai&&P!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let I={width:t,height:n,depth:D};super(I,u,m,y,b,T,P,o,E),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},rr=class extends ci{constructor(t,n=Bn,o=Hi,u,m,y=en,b=en,T,E=ai){let P={width:t,height:t,depth:1},D=[P,P,P,P,P,P];super(t,t,n,o,u,m,y,b,T,E),this.image=D,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class c extends _n{constructor(t=1,n=1,o=1,u=1,m=1,y=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:o,widthSegments:u,heightSegments:m,depthSegments:y};let b=this;u=Math.floor(u),m=Math.floor(m),y=Math.floor(y);let T=[],E=[],P=[],D=[],I=0,L=0;G("z","y","x",-1,-1,o,n,t,y,m,0),G("z","y","x",1,-1,o,n,-t,y,m,1),G("x","z","y",1,1,t,o,n,u,y,2),G("x","z","y",1,-1,t,o,-n,u,y,3),G("x","y","z",1,-1,t,n,o,u,m,4),G("x","y","z",-1,-1,t,n,-o,u,m,5),this.setIndex(T),this.setAttribute("position",new tn(E,3)),this.setAttribute("normal",new tn(P,3)),this.setAttribute("uv",new tn(D,2));function G(X,U,N,V,W,Z,nt,K,O,Y,ht){let rt=Z/O,H=nt/Y,J=Z/2,C=nt/2,j=K/2,mt=O+1,dt=Y+1,et=0,Ct=0,gt=new lt;for(let St=0;St<dt;St++){let At=St*H-C;for(let Zt=0;Zt<mt;Zt++){let ee=Zt*rt-J;gt[X]=ee*V,gt[U]=At*W,gt[N]=j,E.push(gt.x,gt.y,gt.z),gt[X]=0,gt[U]=0,gt[N]=K>0?1:-1,P.push(gt.x,gt.y,gt.z),D.push(Zt/O),D.push(1-St/Y),et+=1}}for(let St=0;St<Y;St++)for(let At=0;At<O;At++){let Zt=I+At+mt*St,ee=I+At+mt*(St+1),yt=I+(At+1)+mt*(St+1),Dt=I+(At+1)+mt*St;T.push(Zt,ee,Dt),T.push(ee,yt,Dt),Ct+=6}b.addGroup(L,Ct,ht),L+=Ct,I+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Aa=class c extends _n{constructor(t=[],n=[],o=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:o,detail:u};let m=[],y=[];b(u),E(o),P(),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(m.slice(),3)),this.setAttribute("uv",new tn(y,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function b(V){let W=new lt,Z=new lt,nt=new lt;for(let K=0;K<n.length;K+=3)L(n[K+0],W),L(n[K+1],Z),L(n[K+2],nt),T(W,Z,nt,V)}function T(V,W,Z,nt){let K=nt+1,O=[];for(let Y=0;Y<=K;Y++){O[Y]=[];let ht=V.clone().lerp(Z,Y/K),rt=W.clone().lerp(Z,Y/K),H=K-Y;for(let J=0;J<=H;J++)J===0&&Y===K?O[Y][J]=ht:O[Y][J]=ht.clone().lerp(rt,J/H)}for(let Y=0;Y<K;Y++)for(let ht=0;ht<2*(K-Y)-1;ht++){let rt=Math.floor(ht/2);ht%2===0?(I(O[Y][rt+1]),I(O[Y+1][rt]),I(O[Y][rt])):(I(O[Y][rt+1]),I(O[Y+1][rt+1]),I(O[Y+1][rt]))}}function E(V){let W=new lt;for(let Z=0;Z<m.length;Z+=3)W.x=m[Z+0],W.y=m[Z+1],W.z=m[Z+2],W.normalize().multiplyScalar(V),m[Z+0]=W.x,m[Z+1]=W.y,m[Z+2]=W.z}function P(){let V=new lt;for(let W=0;W<m.length;W+=3){V.x=m[W+0],V.y=m[W+1],V.z=m[W+2];let Z=U(V)/2/Math.PI+.5,nt=N(V)/Math.PI+.5;y.push(Z,1-nt)}G(),D()}function D(){for(let V=0;V<y.length;V+=6){let W=y[V+0],Z=y[V+2],nt=y[V+4],K=Math.max(W,Z,nt),O=Math.min(W,Z,nt);K>.9&&O<.1&&(W<.2&&(y[V+0]+=1),Z<.2&&(y[V+2]+=1),nt<.2&&(y[V+4]+=1))}}function I(V){m.push(V.x,V.y,V.z)}function L(V,W){let Z=V*3;W.x=t[Z+0],W.y=t[Z+1],W.z=t[Z+2]}function G(){let V=new lt,W=new lt,Z=new lt,nt=new lt,K=new $t,O=new $t,Y=new $t;for(let ht=0,rt=0;ht<m.length;ht+=9,rt+=6){V.set(m[ht+0],m[ht+1],m[ht+2]),W.set(m[ht+3],m[ht+4],m[ht+5]),Z.set(m[ht+6],m[ht+7],m[ht+8]),K.set(y[rt+0],y[rt+1]),O.set(y[rt+2],y[rt+3]),Y.set(y[rt+4],y[rt+5]),nt.copy(V).add(W).add(Z).divideScalar(3);let H=U(nt);X(K,rt+0,V,H),X(O,rt+2,W,H),X(Y,rt+4,Z,H)}}function X(V,W,Z,nt){nt<0&&V.x===1&&(y[W]=V.x-1),Z.x===0&&Z.z===0&&(y[W]=nt/2/Math.PI+.5)}function U(V){return Math.atan2(V.z,-V.x)}function N(V){return Math.atan2(-V.y,Math.sqrt(V.x*V.x+V.z*V.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.vertices,t.indices,t.radius,t.detail)}};var or=class c extends Aa{constructor(t=1,n=0){let o=(1+Math.sqrt(5))/2,u=[-1,o,0,1,o,0,-1,-o,0,1,-o,0,0,-1,o,0,1,o,0,-1,-o,0,1,-o,o,0,-1,o,0,1,-o,0,-1,-o,0,1],m=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(u,m,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new c(t.radius,t.detail)}};var Cn=class c extends _n{constructor(t=1,n=1,o=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:o,heightSegments:u};let m=t/2,y=n/2,b=Math.floor(o),T=Math.floor(u),E=b+1,P=T+1,D=t/b,I=n/T,L=[],G=[],X=[],U=[];for(let N=0;N<P;N++){let V=N*I-y;for(let W=0;W<E;W++){let Z=W*D-m;G.push(Z,-V,0),X.push(0,0,1),U.push(W/b),U.push(1-N/T)}}for(let N=0;N<T;N++)for(let V=0;V<b;V++){let W=V+E*N,Z=V+E*(N+1),nt=V+1+E*(N+1),K=V+1+E*N;L.push(W,Z,K),L.push(Z,nt,K)}this.setIndex(L),this.setAttribute("position",new tn(G,3)),this.setAttribute("normal",new tn(X,3)),this.setAttribute("uv",new tn(U,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gi(c){let t={};for(let n in c){t[n]={};for(let o in c[n]){let u=c[n][o];if(Al(u))u.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][o]=null):t[n][o]=u.clone();else if(Array.isArray(u))if(Al(u[0])){let m=[];for(let y=0,b=u.length;y<b;y++)m[y]=u[y].clone();t[n][o]=m}else t[n][o]=u.slice();else t[n][o]=u}}return t}function un(c){let t={};for(let n=0;n<c.length;n++){let o=Gi(c[n]);for(let u in o)t[u]=o[u]}return t}function Al(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function Uh(c){let t=[];for(let n=0;n<c.length;n++)t.push(c[n].clone());return t}function U0(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var pi={clone:Gi,merge:un},Oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oh,this.fragmentShader=Bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Uh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let u in this.uniforms){let y=this.uniforms[u].value;y&&y.isTexture?n.uniforms[u]={type:"t",value:y.toJSON(t).uuid}:y&&y.isColor?n.uniforms[u]={type:"c",value:y.getHex()}:y&&y.isVector2?n.uniforms[u]={type:"v2",value:y.toArray()}:y&&y.isVector3?n.uniforms[u]={type:"v3",value:y.toArray()}:y&&y.isVector4?n.uniforms[u]={type:"v4",value:y.toArray()}:y&&y.isMatrix3?n.uniforms[u]={type:"m3",value:y.toArray()}:y&&y.isMatrix4?n.uniforms[u]={type:"m4",value:y.toArray()}:n.uniforms[u]={value:y}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let o={};for(let u in this.extensions)this.extensions[u]===!0&&(o[u]=!0);return Object.keys(o).length>0&&(n.extensions=o),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let o in t.uniforms){let u=t.uniforms[o];switch(this.uniforms[o]={},u.type){case"t":this.uniforms[o].value=n[u.value]||null;break;case"c":this.uniforms[o].value=new qt().setHex(u.value);break;case"v2":this.uniforms[o].value=new $t().fromArray(u.value);break;case"v3":this.uniforms[o].value=new lt().fromArray(u.value);break;case"v4":this.uniforms[o].value=new Pe().fromArray(u.value);break;case"m3":this.uniforms[o].value=new ae().fromArray(u.value);break;case"m4":this.uniforms[o].value=new Se().fromArray(u.value);break;default:this.uniforms[o].value=u.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let o in t.extensions)this.extensions[o]=t.extensions[o];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ys=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Di=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ea=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rs(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function sa(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var Ai=class{constructor(t,n,o,u){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=u!==void 0?u:new n.constructor(o),this.sampleValues=n,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,o=this._cachedIndex,u=n[o],m=n[o-1];n:{t:{let y;e:{i:if(!(t<u)){for(let b=o+2;;){if(u===void 0){if(t<m)break i;return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===b)break;if(m=u,u=n[++o],t<u)break t}y=n.length;break e}if(!(t>=m)){let b=n[1];t<b&&(o=2,m=b);for(let T=o-2;;){if(m===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===T)break;if(u=m,m=n[--o-1],t>=m)break t}y=o,o=0;break e}break n}for(;o<y;){let b=o+y>>>1;t<n[b]?y=b:o=b+1}if(u=n[o],m=n[o-1],m===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(u===void 0)return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,m,u)}return this.interpolate_(o,m,t,u)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,o=this.sampleValues,u=this.valueSize,m=t*u;for(let y=0;y!==u;++y)n[y]=o[m+y];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends Ai{constructor(t,n,o,u){super(t,n,o,u),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:l0,endingEnd:l0}}intervalChanged_(t,n,o){let u=this.parameterPositions,m=t-2,y=t+1,b=u[m],T=u[y];if(b===void 0)switch(this.getSettings_().endingStart){case c0:m=t,b=2*n-o;break;case h0:m=u.length-2,b=n+u[m]-u[m+1];break;default:m=t,b=o}if(T===void 0)switch(this.getSettings_().endingEnd){case c0:y=t,T=2*o-n;break;case h0:y=1,T=o+u[1]-u[0];break;default:y=t-1,T=n}let E=(o-n)*.5,P=this.valueSize;this._weightPrev=E/(n-b),this._weightNext=E/(T-o),this._offsetPrev=m*P,this._offsetNext=y*P}interpolate_(t,n,o,u){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=this._offsetPrev,D=this._offsetNext,I=this._weightPrev,L=this._weightNext,G=(o-n)/(u-n),X=G*G,U=X*G,N=-I*U+2*I*X-I*G,V=(1+I)*U+(-1.5-2*I)*X+(-.5+I)*G+1,W=(-1-L)*U+(1.5+L)*X+.5*G,Z=L*U-L*X;for(let nt=0;nt!==b;++nt)m[nt]=N*y[P+nt]+V*y[E+nt]+W*y[T+nt]+Z*y[D+nt];return m}},Ra=class extends Ai{constructor(t,n,o,u){super(t,n,o,u)}interpolate_(t,n,o,u){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=(o-n)/(u-n),D=1-P;for(let I=0;I!==b;++I)m[I]=y[E+I]*D+y[T+I]*P;return m}},Ca=class extends Ai{constructor(t,n,o,u){super(t,n,o,u)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends Ai{interpolate_(t,n,o,u){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=this.inTangents,D=this.outTangents;if(!P||!D){let G=(o-n)/(u-n),X=1-G;for(let U=0;U!==b;++U)m[U]=y[E+U]*X+y[T+U]*G;return m}let I=b*2,L=t-1;for(let G=0;G!==b;++G){let X=y[E+G],U=y[T+G],N=L*I+G*2,V=D[N],W=D[N+1],Z=t*I+G*2,nt=P[Z],K=P[Z+1],O=Hh(o,n,V,nt,u);m[G]=_c(O,X,W,K,U)}return m}};function _c(c,t,n,o,u){let m=1-c;return m*m*m*t+3*m*m*c*n+3*m*c*c*o+c*c*c*u}function zh(c,t,n,o,u){let m=1-c;return 3*m*m*(n-t)+6*m*c*(o-n)+3*c*c*(u-o)}function Hh(c,t,n,o,u){let m=(c-t)/(u-t);for(let y=0;y<8;y++){let b=_c(m,t,n,o,u)-c;if(Math.abs(b)<1e-10)break;let T=zh(m,t,n,o,u);if(Math.abs(T)<1e-10)break;m=Math.max(0,Math.min(1,m-b/T))}return m}var En=class{constructor(t,n,o,u){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(n,this.TimeBufferType),this.values=rs(o,this.ValueBufferType),this.setInterpolation(u||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,o;if(n.toJSON!==this.toJSON)o=n.toJSON(t);else{o={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let u=t.getInterpolation();u!==t.DefaultInterpolation&&(o.interpolation=u),sa(t.settings)&&(o.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)})}return o.type=t.ValueTypeName,o}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Ys:n=this.InterpolantFactoryMethodDiscrete;break;case xa:n=this.InterpolantFactoryMethodLinear;break;case oa:n=this.InterpolantFactoryMethodSmooth;break;case o0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(o);return jt("KeyframeTrack:",o),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return o0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let o=0,u=n.length;o!==u;++o)n[o]+=t;sa(this.settings)&&(El(this.settings.inTangents,t),El(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let o=0,u=n.length;o!==u;++o)n[o]*=t;sa(this.settings)&&(Tl(this.settings.inTangents,t),Tl(this.settings.outTangents,t))}return this}trim(t,n){let o=this.times,u=o.length,m=0,y=u-1;for(;m!==u&&o[m]<t;)++m;for(;y!==-1&&o[y]>n;)--y;if(++y,m!==0||y!==u){m>=y&&(y=Math.max(y,1),m=y-1);let b=this.getValueSize();this.times=o.slice(m,y),this.values=this.values.slice(m*b,y*b)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let o=this.times,u=this.values,m=o.length;m===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let y=null;for(let b=0;b!==m;b++){let T=o[b];if(typeof T=="number"&&isNaN(T)){re("KeyframeTrack: Time is not a valid number.",this,b,T),t=!1;break}if(y!==null&&y>T){re("KeyframeTrack: Out of order keys.",this,b,T,y),t=!1;break}y=T}if(u!==void 0&&nh(u))for(let b=0,T=u.length;b!==T;++b){let E=u[b];if(isNaN(E)){re("KeyframeTrack: Value is not a valid number.",this,b,E),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),o=this.getValueSize(),u=this.getInterpolation()===oa,m=t.length-1,y=1;for(let b=1;b<m;++b){let T=!1,E=t[b],P=t[b+1];if(E!==P&&(b!==1||E!==t[0]))if(u)T=!0;else{let D=b*o,I=D-o,L=D+o;for(let G=0;G!==o;++G){let X=n[D+G];if(X!==n[I+G]||X!==n[L+G]){T=!0;break}}}if(T){if(b!==y){t[y]=t[b];let D=b*o,I=y*o;for(let L=0;L!==o;++L)n[I+L]=n[D+L]}++y}}if(m>0){t[y]=t[m];for(let b=m*o,T=y*o,E=0;E!==o;++E)n[T+E]=n[b+E];++y}return y!==t.length?(this.times=t.slice(0,y),this.values=n.slice(0,y*o)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),o=this.constructor,u=new o(this.name,t,n);return u.createInterpolant=this.createInterpolant,sa(this.settings)&&(u.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),u}};function El(c,t){for(let n=0,o=c.length;n!==o;n+=2)c[n]+=t}function Tl(c,t){for(let n=0,o=c.length;n!==o;n+=2)c[n]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=xa;var Ei=class extends En{constructor(t,n,o){super(t,n,o)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ys;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends En{constructor(t,n,o,u){super(t,n,o,u)}};Ia.prototype.ValueTypeName="color";var Fa=class extends En{constructor(t,n,o,u){super(t,n,o,u)}};Fa.prototype.ValueTypeName="number";var ka=class extends Ai{constructor(t,n,o,u){super(t,n,o,u)}interpolate_(t,n,o,u){let m=this.resultBuffer,y=this.sampleValues,b=this.valueSize,T=(o-n)/(u-n),E=t*b;for(let P=E+b;E!==P;E+=4)ke.slerpFlat(m,0,y,E-b,y,E,T);return m}},lr=class extends En{constructor(t,n,o,u){super(t,n,o,u)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends En{constructor(t,n,o){super(t,n,o)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ys;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends En{constructor(t,n,o,u){super(t,n,o,u)}};La.prototype.ValueTypeName="vector";var ca={enabled:!1,files:{},add:function(c,t){this.enabled!==!1&&(wl(c)||(this.files[c]=t))},get:function(c){if(this.enabled!==!1&&!wl(c))return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}};function wl(c){try{let t=c.slice(c.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Na=class{constructor(t,n,o){let u=this,m=!1,y=0,b=0,T,E=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=o,this._abortController=null,this.itemStart=function(P){b++,m===!1&&u.onStart!==void 0&&u.onStart(P,y,b),m=!0},this.itemEnd=function(P){y++,u.onProgress!==void 0&&u.onProgress(P,y,b),y===b&&(m=!1,u.onLoad!==void 0&&u.onLoad())},this.itemError=function(P){u.onError!==void 0&&u.onError(P)},this.resolveURL=function(P){return P=P.normalize("NFC"),T?T(P):P},this.setURLModifier=function(P){return T=P,this},this.addHandler=function(P,D){return E.push(P,D),this},this.removeHandler=function(P){let D=E.indexOf(P);return D!==-1&&E.splice(D,2),this},this.getHandler=function(P){for(let D=0,I=E.length;D<I;D+=2){let L=E[D],G=E[D+1];if(L.global&&(L.lastIndex=0),L.test(P))return G}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xc=new Na,vs=class{constructor(t){this.manager=t!==void 0?t:xc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let o=this;return new Promise(function(u,m){o.load(t,u,n,m)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=new WeakMap,Da=class extends vs{constructor(t){super(t)}load(t,n,o,u){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let m=this,y=ca.get(`image:${t}`);if(y!==void 0){if(y.complete===!0)m.manager.itemStart(t),setTimeout(function(){n&&n(y),m.manager.itemEnd(t)},0);else{let D=as.get(y);D===void 0&&(D=[],as.set(y,D)),D.push({onLoad:n,onError:u})}return y}let b=fs("img");function T(){P(),n&&n(this);let D=as.get(this)||[];for(let I=0;I<D.length;I++){let L=D[I];L.onLoad&&L.onLoad(this)}as.delete(this),m.manager.itemEnd(t)}function E(D){P(),u&&u(D),ca.remove(`image:${t}`);let I=as.get(this)||[];for(let L=0;L<I.length;L++){let G=I[L];G.onError&&G.onError(D)}as.delete(this),m.manager.itemError(t),m.manager.itemEnd(t)}function P(){b.removeEventListener("load",T,!1),b.removeEventListener("error",E,!1)}return b.addEventListener("load",T,!1),b.addEventListener("error",E,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(b.crossOrigin=this.crossOrigin),ca.add(`image:${t}`,b),m.manager.itemStart(t),b.fetchPriority=this.priority,b.src=t,b}};var cr=class extends vs{constructor(t){super(t)}load(t,n,o,u){let m=new cn,y=new Da(this.manager);return y.setPriority(this.priority),y.setCache(this.cache),y.setCrossOrigin(this.crossOrigin),y.setPath(this.path),y.load(t,function(b){m.image=b,m.needsUpdate=!0,n!==void 0&&n(m)},o,u),m}},Ua=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var a0=new Se,Rl=new lt,Cl=new lt,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Rl.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rl),Cl.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Cl),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,o,u){a0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o.setFromProjectionMatrix(a0,t.coordinateSystem,t.reversedDepth);let m=this._frameExtents,y=u?u.z/m.x:1,b=u?u.w/m.y:1,T=u?u.x/m.x:0,E=u?u.y/m.y:0;t.coordinateSystem===us||t.reversedDepth?n.set(.5*y,0,0,.5*y+T,0,.5*b,0,.5*b+E,0,0,1,0,0,0,0,1):n.set(.5*y,0,0,.5*y+T,0,.5*b,0,.5*b+E,0,0,.5,.5,0,0,0,1),n.multiply(a0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new lt,aa=new ke,qn=new lt,hr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,aa,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,qn.set(1,1,1)).invert()}updateWorldMatrix(t,n,o=!1){super.updateWorldMatrix(t,n,o),this.matrixWorld.decompose(ra,aa,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yi=new lt,Pl=new $t,Il=new $t,dn=class extends hr{constructor(t=50,n=1,o=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=o,this.far=u,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,o){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,n){return this.getViewBounds(t,Pl,Il),n.subVectors(Il,Pl)}setViewOffset(t,n,o,u,m,y){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=u,this.view.width=m,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ws*.5*this.fov)/this.zoom,o=2*n,u=this.aspect*o,m=-.5*u,y=this.view;if(this.view!==null&&this.view.enabled){let T=y.fullWidth,E=y.fullHeight;m+=y.offsetX*u/T,n-=y.offsetY*o/E,u*=y.width/T,o*=y.height/E}let b=this.filmOffset;b!==0&&(m+=t*b/this.getFilmWidth()),this.projectionMatrix.makePerspective(m,m+u,n,n-o,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Ui=class extends hr{constructor(t=-1,n=1,o=1,u=-1,m=.1,y=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=o,this.bottom=u,this.near=m,this.far=y,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,o,u,m,y){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=u,this.view.width=m,this.view.height=y,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,u=(this.top+this.bottom)/2,m=o-t,y=o+t,b=u+n,T=u-n;if(this.view!==null&&this.view.enabled){let E=(this.right-this.left)/this.view.fullWidth/this.zoom,P=(this.top-this.bottom)/this.view.fullHeight/this.zoom;m+=E*this.view.offsetX,y=m+E*this.view.width,b-=P*this.view.offsetY,T=b-P*this.view.height}this.projectionMatrix.makeOrthographic(m,y,b,T,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},f0=class extends Oa{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Ua{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new f0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var os=-90,ls=1,bs=class extends hn{constructor(t,n,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let u=new dn(os,ls,t,n);u.layers=this.layers,this.add(u);let m=new dn(os,ls,t,n);m.layers=this.layers,this.add(m);let y=new dn(os,ls,t,n);y.layers=this.layers,this.add(y);let b=new dn(os,ls,t,n);b.layers=this.layers,this.add(b);let T=new dn(os,ls,t,n);T.layers=this.layers,this.add(T);let E=new dn(os,ls,t,n);E.layers=this.layers,this.add(E)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[o,u,m,y,b,T]=n;for(let E of n)this.remove(E);if(t===Rn)o.up.set(0,1,0),o.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),m.up.set(0,0,-1),m.lookAt(0,1,0),y.up.set(0,0,1),y.lookAt(0,-1,0),b.up.set(0,1,0),b.lookAt(0,0,1),T.up.set(0,1,0),T.lookAt(0,0,-1);else if(t===us)o.up.set(0,-1,0),o.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),m.up.set(0,0,1),m.lookAt(0,1,0),y.up.set(0,0,-1),y.lookAt(0,-1,0),b.up.set(0,-1,0),b.lookAt(0,0,1),T.up.set(0,-1,0),T.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let E of n)this.add(E),E.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:u}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[m,y,b,T,E,P]=this.children,D=t.getRenderTarget(),I=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),G=t.xr.enabled;t.xr.enabled=!1;let X=o.texture.mipmapsAutoUpdate;o.texture.mipmapsAutoUpdate=!1;let U=!1;t.isWebGLRenderer===!0?U=t.state.buffers.depth.getReversed():U=t.reversedDepthBuffer,t.setRenderTarget(o,0,u),U&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),t.setRenderTarget(o,1,u),U&&t.autoClear===!1&&t.clearDepth(),t.render(n,y),t.setRenderTarget(o,2,u),U&&t.autoClear===!1&&t.clearDepth(),t.render(n,b),t.setRenderTarget(o,3,u),U&&t.autoClear===!1&&t.clearDepth(),t.render(n,T),t.setRenderTarget(o,4,u),U&&t.autoClear===!1&&t.clearDepth(),t.render(n,E),o.texture.mipmapsAutoUpdate=X,t.setRenderTarget(o,5,u),U&&t.autoClear===!1&&t.clearDepth(),t.render(n,P),t.setRenderTarget(D,I,L),t.xr.enabled=G,o.texture.needsPMREMUpdate=!0}},Ba=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ur=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Vh.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Vh(){this._document.hidden===!1&&this.reset()}var O0="\\[\\]\\.:\\/",Gh=new RegExp("["+O0+"]","g"),B0="[^"+O0+"]",qh="[^"+O0.replace("\\.","")+"]",Wh=/((?:WC+[\/:])*)/.source.replace("WC",B0),Xh=/(WCOD+)?/.source.replace("WCOD",qh),Yh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B0),Zh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B0),Qh=new RegExp("^"+Wh+Xh+Yh+Zh+"$"),Jh=["material","materials","bones","map"],d0=class{constructor(t,n,o){let u=o||Ce.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,u)}getValue(t,n){this.bind();let o=this._targetGroup.nCachedObjects_,u=this._bindings[o];u!==void 0&&u.getValue(t,n)}setValue(t,n){let o=this._bindings;for(let u=this._targetGroup.nCachedObjects_,m=o.length;u!==m;++u)o[u].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].unbind()}},Ce=class c{constructor(t,n,o){this.path=n,this.parsedPath=o||c.parseTrackName(n),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,o){return t&&t.isAnimationObjectGroup?new c.Composite(t,n,o):new c(t,n,o)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gh,"")}static parseTrackName(t){let n=Qh.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let o={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},u=o.nodeName&&o.nodeName.lastIndexOf(".");if(u!==void 0&&u!==-1){let m=o.nodeName.substring(u+1);Jh.indexOf(m)!==-1&&(o.nodeName=o.nodeName.substring(0,u),o.objectName=m)}if(o.propertyName===null||o.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return o}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let o=t.skeleton.getBoneByName(n);if(o!==void 0)return o}if(t.children){let o=function(m){for(let y=0;y<m.length;y++){let b=m[y];if(b.name===n||b.uuid===n)return b;let T=o(b.children);if(T)return T}return null},u=o(t.children);if(u)return u}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)t[n++]=o[u]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)o[u]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)o[u]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)o[u]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,o=n.objectName,u=n.propertyName,m=n.propertyIndex;if(t||(t=c.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let E=n.objectIndex;switch(o){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let P=0;P<t.length;P++)if(t[P].name===E){E=P;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[o]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[o]}if(E!==void 0){if(t[E]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[E]}}let y=t[u];if(y===void 0){let E=n.nodeName;re("PropertyBinding: Trying to update property for track: "+E+"."+u+" but it wasn't found.",t);return}let b=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?b=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(b=this.Versioning.MatrixWorldNeedsUpdate);let T=this.BindingType.Direct;if(m!==void 0){if(u==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[m]!==void 0&&(m=t.morphTargetDictionary[m])}T=this.BindingType.ArrayElement,this.resolvedProperty=y,this.propertyIndex=m}else y.fromArray!==void 0&&y.toArray!==void 0?(T=this.BindingType.HasFromToArray,this.resolvedProperty=y):Array.isArray(y)?(T=this.BindingType.EntireArray,this.resolvedProperty=y):this.propertyName=u;this.getValue=this.GetterByBindingType[T],this.setValue=this.SetterByBindingTypeAndVersioning[T][b]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=d0;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X1=new Float32Array(1);var p0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,o,u){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,o,u)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let o=0;o<4;o++)this.elements[o]=t[o+n];return this}set(t,n,o,u){let m=this.elements;return m[0]=t,m[2]=n,m[1]=o,m[3]=u,this}};function z0(c,t,n,o){let u=$h(o);switch(n){case T0:return c*t;case Xa:return c*t/u.components*u.byteLength;case Ya:return c*t/u.components*u.byteLength;case Ri:return c*t*2/u.components*u.byteLength;case Za:return c*t*2/u.components*u.byteLength;case w0:return c*t*3/u.components*u.byteLength;case zn:return c*t*4/u.components*u.byteLength;case Qa:return c*t*4/u.components*u.byteLength;case yr:case vr:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case $a:case ja:return Math.max(c,16)*Math.max(t,8)/4;case Ja:case Ka:return Math.max(c,8)*Math.max(t,8)/2;case to:case eo:case io:case so:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case no:case Ar:case ro:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case co:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case po:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case mo:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case go:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case yo:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case vo:case So:case bo:return Math.ceil(c/4)*Math.ceil(t/4)*16;case Ao:case Eo:return Math.ceil(c/4)*Math.ceil(t/4)*8;case Er:case To:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function $h(c){switch(c){case yn:case S0:return{byteLength:1,components:1};case ws:case b0:case Qe:return{byteLength:2,components:1};case qa:case Wa:return{byteLength:2,components:4};case Bn:case Ga:case Pn:return{byteLength:4,components:1};case A0:case E0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${c}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hc(){let c=null,t=!1,n=null,o=null;function u(m,y){o=c.requestAnimationFrame(u),n(m,y)}return{start:function(){t!==!0&&n!==null&&c!==null&&(o=c.requestAnimationFrame(u),t=!0)},stop:function(){c!==null&&c.cancelAnimationFrame(o),t=!1},setAnimationLoop:function(m){n=m},setContext:function(m){c=m}}}function jh(c){let t=new WeakMap;function n(b,T){let E=b.array,P=b.usage,D=E.byteLength,I=c.createBuffer();c.bindBuffer(T,I),c.bufferData(T,E,P),b.onUploadCallback();let L;if(E instanceof Float32Array)L=c.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)L=c.HALF_FLOAT;else if(E instanceof Uint16Array)b.isFloat16BufferAttribute?L=c.HALF_FLOAT:L=c.UNSIGNED_SHORT;else if(E instanceof Int16Array)L=c.SHORT;else if(E instanceof Uint32Array)L=c.UNSIGNED_INT;else if(E instanceof Int32Array)L=c.INT;else if(E instanceof Int8Array)L=c.BYTE;else if(E instanceof Uint8Array)L=c.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)L=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:I,type:L,bytesPerElement:E.BYTES_PER_ELEMENT,version:b.version,size:D}}function o(b,T,E){let P=T.array,D=T.updateRanges;if(c.bindBuffer(E,b),D.length===0)c.bufferSubData(E,0,P);else{D.sort((L,G)=>L.start-G.start);let I=0;for(let L=1;L<D.length;L++){let G=D[I],X=D[L];X.start<=G.start+G.count+1?G.count=Math.max(G.count,X.start+X.count-G.start):(++I,D[I]=X)}D.length=I+1;for(let L=0,G=D.length;L<G;L++){let X=D[L];c.bufferSubData(E,X.start*P.BYTES_PER_ELEMENT,P,X.start,X.count)}T.clearUpdateRanges()}T.onUploadCallback()}function u(b){return b.isInterleavedBufferAttribute&&(b=b.data),t.get(b)}function m(b){b.isInterleavedBufferAttribute&&(b=b.data);let T=t.get(b);T&&(c.deleteBuffer(T.buffer),t.delete(b))}function y(b,T){if(b.isInterleavedBufferAttribute&&(b=b.data),b.isGLBufferAttribute){let P=t.get(b);(!P||P.version<b.version)&&t.set(b,{buffer:b.buffer,type:b.type,bytesPerElement:b.elementSize,version:b.version});return}let E=t.get(b);if(E===void 0)t.set(b,n(b,T));else if(E.version<b.version){if(E.size!==b.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(E.buffer,b,T),E.version=b.version}}return{get:u,remove:m,update:y}}var tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eu=`#ifdef USE_ALPHAHASH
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
#endif`,nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,au=`#ifdef USE_AOMAP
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
#endif`,ou=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lu=`#ifdef USE_BATCHING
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
#endif`,cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,du=`#ifdef USE_IRIDESCENCE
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
#endif`,pu=`#ifdef USE_BUMPMAP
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bu=`#define PI 3.141592653589793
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
} // validated`,Au=`vec3 transformedNormal = objectNormal;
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
#endif`,Eu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zu=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ju=`PhysicalMaterial material;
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
#endif`,$u=`uniform sampler2D dfgLUT;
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
}`,Ku=`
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hf=`#if defined( USE_POINTS_UV )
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
#endif`,uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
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
#endif`,mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,td=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ed=`uniform sampler2D t2D;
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
}`,nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,id=`uniform float backgroundBlurriness;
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ad=`#include <common>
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
}`,od=`#if DEPTH_PACKING == 3200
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
}`,ld=`#define DISTANCE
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
}`,cd=`#define DISTANCE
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
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`uniform float scale;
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
}`,dd=`uniform vec3 diffuse;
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
}`,pd=`#include <common>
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#define LAMBERT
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
}`,Md=`#define LAMBERT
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
}`,_d=`#define MATCAP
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
}`,xd=`#define MATCAP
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
}`,yd=`#define NORMAL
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
}`,vd=`#define NORMAL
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
}`,Sd=`#define PHONG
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
}`,bd=`#define PHONG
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
}`,Ad=`#define STANDARD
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
}`,Ed=`#define STANDARD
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
}`,Td=`#define TOON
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
}`,wd=`#define TOON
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
}`,Rd=`uniform float size;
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
}`,Cd=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Id=`uniform vec3 color;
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
}`,Fd=`uniform float rotation;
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
}`,kd=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:tu,alphahash_pars_fragment:eu,alphamap_fragment:nu,alphamap_pars_fragment:iu,alphatest_fragment:su,alphatest_pars_fragment:ru,aomap_fragment:au,aomap_pars_fragment:ou,batching_pars_vertex:lu,batching_vertex:cu,begin_vertex:hu,beginnormal_vertex:uu,bsdfs:fu,iridescence_fragment:du,bumpmap_pars_fragment:pu,clipping_planes_fragment:mu,clipping_planes_pars_fragment:gu,clipping_planes_pars_vertex:Mu,clipping_planes_vertex:_u,color_fragment:xu,color_pars_fragment:yu,color_pars_vertex:vu,color_vertex:Su,common:bu,defaultnormal_vertex:Au,displacementmap_pars_vertex:Eu,displacementmap_vertex:Tu,emissivemap_fragment:wu,emissivemap_pars_fragment:Ru,colorspace_fragment:Cu,colorspace_pars_fragment:Pu,envmap_fragment:Iu,envmap_common_pars_fragment:Fu,envmap_pars_fragment:ku,envmap_pars_vertex:Lu,envmap_physical_pars_fragment:Wu,envmap_vertex:Nu,fog_vertex:Du,fog_pars_vertex:Uu,fog_fragment:Ou,fog_pars_fragment:Bu,gradientmap_pars_fragment:zu,lightmap_pars_fragment:Hu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Gu,lights_pars_begin:qu,lights_toon_fragment:Xu,lights_toon_pars_fragment:Yu,lights_phong_fragment:Zu,lights_phong_pars_fragment:Qu,lights_physical_fragment:Ju,lights_physical_pars_fragment:$u,lights_fragment_begin:Ku,lights_fragment_maps:ju,lights_fragment_end:tf,lightprobes_pars_fragment:ef,logdepthbuf_fragment:nf,logdepthbuf_pars_fragment:sf,logdepthbuf_pars_vertex:rf,logdepthbuf_vertex:af,map_fragment:of,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:hf,metalnessmap_fragment:uf,metalnessmap_pars_fragment:ff,morphinstance_vertex:df,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:Mf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:yf,normal_pars_vertex:vf,normal_vertex:Sf,normalmap_pars_fragment:bf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:wf,opaque_fragment:Rf,packing:Cf,premultiplied_alpha_fragment:Pf,project_vertex:If,dithering_fragment:Ff,dithering_pars_fragment:kf,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Uf,shadowmap_vertex:Of,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:Hf,skinning_vertex:Vf,skinnormal_vertex:Gf,specularmap_fragment:qf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:Yf,transmission_fragment:Zf,transmission_pars_fragment:Qf,uv_pars_fragment:Jf,uv_pars_vertex:$f,uv_vertex:Kf,worldpos_vertex:jf,background_vert:td,background_frag:ed,backgroundCube_vert:nd,backgroundCube_frag:id,cube_vert:sd,cube_frag:rd,depth_vert:ad,depth_frag:od,distance_vert:ld,distance_frag:cd,equirect_vert:hd,equirect_frag:ud,linedashed_vert:fd,linedashed_frag:dd,meshbasic_vert:pd,meshbasic_frag:md,meshlambert_vert:gd,meshlambert_frag:Md,meshmatcap_vert:_d,meshmatcap_frag:xd,meshnormal_vert:yd,meshnormal_frag:vd,meshphong_vert:Sd,meshphong_frag:bd,meshphysical_vert:Ad,meshphysical_frag:Ed,meshtoon_vert:Td,meshtoon_frag:wd,points_vert:Rd,points_frag:Cd,shadow_vert:Pd,shadow_frag:Id,sprite_vert:Fd,sprite_frag:kd},Ht={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},$n={basic:{uniforms:un([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:un([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:un([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:un([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:un([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:un([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:un([Ht.points,Ht.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:un([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:un([Ht.common,Ht.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:un([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:un([Ht.sprite,Ht.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:un([Ht.common,Ht.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:un([Ht.lights,Ht.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};$n.physical={uniforms:un([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ro={r:0,b:0,g:0},Ld=new Se,Vc=new ae;Vc.set(-1,0,0,0,1,0,0,0,1);function Nd(c,t,n,o,u,m){let y=new qt(0),b=u===!0?0:1,T,E,P=null,D=0,I=null;function L(V){let W=V.isScene===!0?V.background:null;if(W&&W.isTexture){let Z=V.backgroundBlurriness>0;W=t.get(W,Z)}return W}function G(V){let W=!1,Z=L(V);Z===null?U(y,b):Z&&Z.isColor&&(U(Z,1),W=!0);let nt=c.xr.getEnvironmentBlendMode();nt==="additive"?n.buffers.color.setClear(0,0,0,1,m):nt==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,m),(c.autoClear||W)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function X(V,W){let Z=L(W);Z&&Z.isCubeTexture?(E===void 0&&(E=new Oe(new Zn(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Gi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(nt,K,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(E)),E.material.uniforms.envMap.value=Z,E.material.uniforms.backgroundBlurriness.value=W.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=W.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(Ld.makeRotationFromEuler(W.backgroundRotation)).transpose(),Z.isRenderTargetTexture===!1&&E.material.uniforms.backgroundRotation.value.premultiply(Vc),E.material.toneMapped=fe.getTransfer(Z.colorSpace)!==xe,(P!==Z||D!==Z.version||I!==c.toneMapping)&&(E.material.needsUpdate=!0,P=Z,D=Z.version,I=c.toneMapping),E.layers.enableAll(),V.unshift(E,E.geometry,E.material,0,0,null)):Z&&Z.isTexture&&(T===void 0&&(T=new Oe(new Cn(2,2),new Be({name:"BackgroundMaterial",uniforms:Gi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),Object.defineProperty(T.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(T)),T.material.uniforms.t2D.value=Z,T.material.uniforms.backgroundIntensity.value=W.backgroundIntensity,T.material.toneMapped=fe.getTransfer(Z.colorSpace)!==xe,Z.matrixAutoUpdate===!0&&Z.updateMatrix(),T.material.uniforms.uvTransform.value.copy(Z.matrix),(P!==Z||D!==Z.version||I!==c.toneMapping)&&(T.material.needsUpdate=!0,P=Z,D=Z.version,I=c.toneMapping),T.layers.enableAll(),V.unshift(T,T.geometry,T.material,0,0,null))}function U(V,W){V.getRGB(Ro,U0(c)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,W,m)}function N(){E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0),T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0)}return{getClearColor:function(){return y},setClearColor:function(V,W=1){y.set(V),b=W,U(y,b)},getClearAlpha:function(){return b},setClearAlpha:function(V){b=V,U(y,b)},render:G,addToRenderList:X,dispose:N}}function Dd(c,t){let n=c.getParameter(c.MAX_VERTEX_ATTRIBS),o={},u=I(null),m=u,y=!1;function b(H,J,C,j,mt){let dt=!1,et=D(H,j,C,J);m!==et&&(m=et,E(m.object)),dt=L(H,j,C,mt),dt&&G(H,j,C,mt),mt!==null&&t.update(mt,c.ELEMENT_ARRAY_BUFFER),(dt||y)&&(y=!1,Z(H,J,C,j),mt!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(mt).buffer))}function T(){return c.createVertexArray()}function E(H){return c.bindVertexArray(H)}function P(H){return c.deleteVertexArray(H)}function D(H,J,C,j){let mt=j.wireframe===!0,dt=o[J.id];dt===void 0&&(dt={},o[J.id]=dt);let et=H.isInstancedMesh===!0?H.id:0,Ct=dt[et];Ct===void 0&&(Ct={},dt[et]=Ct);let gt=Ct[C.id];gt===void 0&&(gt={},Ct[C.id]=gt);let St=gt[mt];return St===void 0&&(St=I(T()),gt[mt]=St),St}function I(H){let J=[],C=[],j=[];for(let mt=0;mt<n;mt++)J[mt]=0,C[mt]=0,j[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:C,attributeDivisors:j,object:H,attributes:{},index:null}}function L(H,J,C,j){let mt=m.attributes,dt=J.attributes,et=0,Ct=C.getAttributes();for(let gt in Ct)if(Ct[gt].location>=0){let At=mt[gt],Zt=dt[gt];if(Zt===void 0&&(gt==="instanceMatrix"&&H.instanceMatrix&&(Zt=H.instanceMatrix),gt==="instanceColor"&&H.instanceColor&&(Zt=H.instanceColor)),At===void 0||At.attribute!==Zt||Zt&&At.data!==Zt.data)return!0;et++}return m.attributesNum!==et||m.index!==j}function G(H,J,C,j){let mt={},dt=J.attributes,et=0,Ct=C.getAttributes();for(let gt in Ct)if(Ct[gt].location>=0){let At=dt[gt];At===void 0&&(gt==="instanceMatrix"&&H.instanceMatrix&&(At=H.instanceMatrix),gt==="instanceColor"&&H.instanceColor&&(At=H.instanceColor));let Zt={};Zt.attribute=At,At&&At.data&&(Zt.data=At.data),mt[gt]=Zt,et++}m.attributes=mt,m.attributesNum=et,m.index=j}function X(){let H=m.newAttributes;for(let J=0,C=H.length;J<C;J++)H[J]=0}function U(H){N(H,0)}function N(H,J){let C=m.newAttributes,j=m.enabledAttributes,mt=m.attributeDivisors;C[H]=1,j[H]===0&&(c.enableVertexAttribArray(H),j[H]=1),mt[H]!==J&&(c.vertexAttribDivisor(H,J),mt[H]=J)}function V(){let H=m.newAttributes,J=m.enabledAttributes;for(let C=0,j=J.length;C<j;C++)J[C]!==H[C]&&(c.disableVertexAttribArray(C),J[C]=0)}function W(H,J,C,j,mt,dt,et){et===!0?c.vertexAttribIPointer(H,J,C,mt,dt):c.vertexAttribPointer(H,J,C,j,mt,dt)}function Z(H,J,C,j){X();let mt=j.attributes,dt=C.getAttributes(),et=J.defaultAttributeValues;for(let Ct in dt){let gt=dt[Ct];if(gt.location>=0){let St=mt[Ct];if(St===void 0&&(Ct==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),Ct==="instanceColor"&&H.instanceColor&&(St=H.instanceColor)),St!==void 0){let At=St.normalized,Zt=St.itemSize,ee=t.get(St);if(ee===void 0)continue;let yt=ee.buffer,Dt=ee.type,R=ee.bytesPerElement,Pt=Dt===c.INT||Dt===c.UNSIGNED_INT||St.gpuType===Ga;if(St.isInterleavedBufferAttribute){let zt=St.data,ct=zt.isInterleavedBuffer===!0?zt.stride:zt.itemSize,Vt=St.offset;if(zt.isInstancedInterleavedBuffer||zt.isInstancedBufferAttribute){for(let Xt=0;Xt<gt.locationSize;Xt++)N(gt.location+Xt,zt.meshPerAttribute);H.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let Xt=0;Xt<gt.locationSize;Xt++)U(gt.location+Xt);c.bindBuffer(c.ARRAY_BUFFER,yt);for(let Xt=0;Xt<gt.locationSize;Xt++)W(gt.location+Xt,Zt/gt.locationSize,Dt,At,ct*R,(Vt+Zt/gt.locationSize*Xt)*R,Pt)}else{if(St.isInstancedBufferAttribute){for(let zt=0;zt<gt.locationSize;zt++)N(gt.location+zt,St.meshPerAttribute);H.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let zt=0;zt<gt.locationSize;zt++)U(gt.location+zt);c.bindBuffer(c.ARRAY_BUFFER,yt);for(let zt=0;zt<gt.locationSize;zt++)W(gt.location+zt,Zt/gt.locationSize,Dt,At,Zt*R,Zt/gt.locationSize*zt*R,Pt)}}else if(et!==void 0){let At=et[Ct];if(At!==void 0)switch(At.length){case 2:c.vertexAttrib2fv(gt.location,At);break;case 3:c.vertexAttrib3fv(gt.location,At);break;case 4:c.vertexAttrib4fv(gt.location,At);break;default:c.vertexAttrib1fv(gt.location,At)}}}}V()}function nt(){ht();for(let H in o){let J=o[H];for(let C in J){let j=J[C];for(let mt in j){let dt=j[mt];for(let et in dt)P(dt[et].object),delete dt[et];delete j[mt]}}delete o[H]}}function K(H){if(o[H.id]===void 0)return;let J=o[H.id];for(let C in J){let j=J[C];for(let mt in j){let dt=j[mt];for(let et in dt)P(dt[et].object),delete dt[et];delete j[mt]}}delete o[H.id]}function O(H){for(let J in o){let C=o[J];for(let j in C){let mt=C[j];if(mt[H.id]===void 0)continue;let dt=mt[H.id];for(let et in dt)P(dt[et].object),delete dt[et];delete mt[H.id]}}}function Y(H){for(let J in o){let C=o[J],j=H.isInstancedMesh===!0?H.id:0,mt=C[j];if(mt!==void 0){for(let dt in mt){let et=mt[dt];for(let Ct in et)P(et[Ct].object),delete et[Ct];delete mt[dt]}delete C[j],Object.keys(C).length===0&&delete o[J]}}}function ht(){rt(),y=!0,m!==u&&(m=u,E(m.object))}function rt(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:b,reset:ht,resetDefaultState:rt,dispose:nt,releaseStatesOfGeometry:K,releaseStatesOfObject:Y,releaseStatesOfProgram:O,initAttributes:X,enableAttribute:U,disableUnusedAttributes:V}}function Ud(c,t,n){let o;function u(T){o=T}function m(T,E){c.drawArrays(o,T,E),n.update(E,o,1)}function y(T,E,P){P!==0&&(c.drawArraysInstanced(o,T,E,P),n.update(E,o,P))}function b(T,E,P){if(P===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,T,0,E,0,P);let I=0;for(let L=0;L<P;L++)I+=E[L];n.update(I,o,1)}this.setMode=u,this.render=m,this.renderInstances=y,this.renderMultiDraw=b}function Od(c,t,n,o){let u;function m(){if(u!==void 0)return u;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");u=c.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function y(O){return!(O!==zn&&o.convert(O)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function b(O){let Y=O===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==yn&&O!==Pn&&!Y&&o.convert(O)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE))}function T(O){if(O==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=n.precision!==void 0?n.precision:"highp",P=T(E);P!==E&&(jt("WebGLRenderer:",E,"not supported, using",P,"instead."),E=P);let D=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),I=n.logarithmicDepthBuffer===!0&&D===!1;n.reversedDepthBuffer===!0&&D===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&D===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let L=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),G=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),X=c.getParameter(c.MAX_TEXTURE_SIZE),U=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),N=c.getParameter(c.MAX_VERTEX_ATTRIBS),V=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),W=c.getParameter(c.MAX_VARYING_VECTORS),Z=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),nt=c.getParameter(c.MAX_SAMPLES),K=c.getParameter(c.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:m,getMaxPrecision:T,textureFormatReadable:y,textureTypeReadable:b,precision:E,logarithmicDepthBuffer:I,reversedDepthBuffer:D,maxTextures:L,maxVertexTextures:G,maxTextureSize:X,maxCubemapSize:U,maxAttributes:N,maxVertexUniforms:V,maxVaryings:W,maxFragmentUniforms:Z,maxSamples:nt,samples:K}}function Bd(c){let t=this,n=null,o=0,u=!1,m=!1,y=new Dn,b=new ae,T={value:null,needsUpdate:!1};this.uniform=T,this.numPlanes=0,this.numIntersection=0,this.init=function(D,I){let L=D.length!==0||I||o!==0||u;return u=I,o=D.length,L},this.beginShadows=function(){m=!0,P(null)},this.endShadows=function(){m=!1},this.setGlobalState=function(D,I){n=P(D,I,0)},this.setState=function(D,I,L){let G=D.clippingPlanes,X=D.clipIntersection,U=D.clipShadows,N=c.get(D);if(!u||G===null||G.length===0||m&&!U)m?P(null):E();else{let V=m?0:o,W=V*4,Z=N.clippingState||null;T.value=Z,Z=P(G,I,W,L);for(let nt=0;nt!==W;++nt)Z[nt]=n[nt];N.clippingState=Z,this.numIntersection=X?this.numPlanes:0,this.numPlanes+=V}};function E(){T.value!==n&&(T.value=n,T.needsUpdate=o>0),t.numPlanes=o,t.numIntersection=0}function P(D,I,L,G){let X=D!==null?D.length:0,U=null;if(X!==0){if(U=T.value,G!==!0||U===null){let N=L+X*4,V=I.matrixWorldInverse;b.getNormalMatrix(V),(U===null||U.length<N)&&(U=new Float32Array(N));for(let W=0,Z=L;W!==X;++W,Z+=4)y.copy(D[W]).applyMatrix4(V,b),y.normal.toArray(U,Z),U[Z+3]=y.constant}T.value=U,T.needsUpdate=!0}return t.numPlanes=X,t.numIntersection=0,U}}var Rr=class extends Ue{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let o={width:t,height:t,depth:1},u=[o,o,o,o,o,o];this.texture=new sr(u),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Zn(5,5,5),m=new Be({name:"CubemapFromEquirect",uniforms:Gi(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:mn,blending:hi});m.uniforms.tEquirect.value=n;let y=new Oe(u,m),b=n.minFilter;return n.minFilter===ui&&(n.minFilter=pn),new bs(1,10,this).update(t,y),n.minFilter=b,y.geometry.dispose(),y.material.dispose(),this}clear(t,n=!0,o=!0,u=!0){let m=t.getRenderTarget();for(let y=0;y<6;y++)t.setRenderTarget(this,y),t.clear(n,o,u);t.setRenderTarget(m)}},yc=256,zd=3,Hd=20,Gc=256,qc=16,Vd=3,Gd=new lt,qd=new qt,Ps=class c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Oe(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,o=.1,u=100,m={}){let{size:y=256,position:b=Gd}=m,T=this._renderer;this._setSize(y);let E=this._allocateTarget(),P=this._getSourceTarget(!0);n>0&&(P.texture.mipmapsAutoUpdate=!1);let D=T.autoClear,I=T.autoClearColor,L=T.autoClearDepth,G=T.autoClearStencil,X=t.background;T.autoClear=!0,T.autoClearColor=!0,T.autoClearDepth=!0,T.autoClearStencil=!0,X===null&&(t.background=T.getClearColor(qd));let U=new bs(o,u,P);return U.position.copy(b),U.update(T,t),T.autoClear=D,T.autoClearColor=I,T.autoClearDepth=L,T.autoClearStencil=G,t.background=X,n>0&&(P.texture.mipmapsAutoUpdate=!0,this._blur(E,n)),this._applyPMREM(E),E}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(yc,L0(t))}_fromTexture(t,n){t.mapping===Hi||t.mapping===Ts?this._setSize(t.image.length===0?yc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let o=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(o),o}_allocateTarget(){let t=this._cubeSize,n=vc(t,!1,!1),o=Math.log2(t)-zd;for(let u=0;u<=o;u++)n.texture.mipmaps.push({width:t>>u,height:t>>u});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,o=this._sourceTarget;return(o===null||o.width!==n||t&&o.depthBuffer===!1)&&(o!==null&&o.dispose(),this._sourceTarget=vc(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,o){let u=this._boxMesh,m=this._cubeCamera;u.material=o,m.renderTarget=t,m.activeMipmapLevel=n;let y=t.width>>n;t.viewport.set(0,0,y,y),m.update(this._renderer,u),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Hi||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wd(),this._integrationMaterial=Xd());let n=this._cubeSize,o=t.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;let m=this._integrationMaterial.uniforms;m.envMap.value=this._sourceTarget.texture,m.sourceLod.value=Math.log2(n/qc);for(let y=0;y<=o;y++){let b=c.lodToRoughness(y,o);if(y>o-Vd)m.roughness.value=b,this._renderCube(t,y,this._integrationMaterial);else{let T=b>0?Math.log2(n)+.5*Math.log2(6/(Gc*Math.pow(b,4)))+.5:0;u.roughness.value=b,u.lodBias.value=T,this._renderCube(t,y,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Yd());let o=this._blurMaterial,u=o.uniforms,m=this._sourceTarget;u.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,u.envMap.value=m.texture,this._renderCube(t,0,o),u.envMap.value=t.texture,this._renderCube(m,0,o)}};function vc(c,t,n){return new Rr(c,{minFilter:ui,generateMipmaps:t,type:Qe,colorSpace:Zs,depthBuffer:n})}function Cr(c,t,n){return new Be({name:c,uniforms:t,vertexShader:he.cube_vert,fragmentShader:n,side:mn,blending:hi,depthTest:!1,depthWrite:!1})}function Wd(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gc}u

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
	`)}function Xd(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qc}},`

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
	`)}function Yd(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hd}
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
	`)}function Sc(){return Cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bc(){return Cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zd(c){let t=new WeakMap,n=new WeakMap,o=null;function u(I,L=!1){return I==null?null:L?y(I):m(I)}function m(I){if(I&&I.isTexture){let L=I.mapping;if(L===za||L===Ha)if(t.has(I)){let G=t.get(I).texture;return b(G,I.mapping)}else{let G=I.image;if(G&&G.height>0){let X=new Rr(G.height);return X.fromEquirectangularTexture(c,I),t.set(I,X),I.addEventListener("dispose",E),b(X.texture,I.mapping)}else return null}}return I}function y(I){if(I&&I.isTexture&&I.isPMREMTexture!==!0){let L=I.mapping,G=L===za||L===Ha,X=L===Hi||L===Ts;if(G||X){let U=n.get(I),N=U!==void 0?U.texture.pmremVersion:0;if(I.isRenderTargetTexture&&I.pmremVersion!==N)return o===null&&(o=new Ps(c)),U=G?o.fromEquirectangular(I,U):o.fromCubemap(I,U),U.texture.pmremVersion=I.pmremVersion,n.set(I,U),U.texture;if(U!==void 0)return U.texture;{let V=I.image;return G&&V&&V.height>0||X&&V&&T(V)?(o===null&&(o=new Ps(c)),U=G?o.fromEquirectangular(I):o.fromCubemap(I),U.texture.pmremVersion=I.pmremVersion,n.set(I,U),I.addEventListener("dispose",P),U.texture):null}}}return I}function b(I,L){return L===za?I.mapping=Hi:L===Ha&&(I.mapping=Ts),I}function T(I){let L=0,G=6;for(let X=0;X<G;X++)I[X]!==void 0&&L++;return L===G}function E(I){let L=I.target;L.removeEventListener("dispose",E);let G=t.get(L);G!==void 0&&(t.delete(L),G.dispose())}function P(I){let L=I.target;L.removeEventListener("dispose",P);let G=n.get(L);G!==void 0&&(n.delete(L),G.dispose())}function D(){t=new WeakMap,n=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:u,dispose:D}}function Qd(c){let t={};function n(o){if(t[o]!==void 0)return t[o];let u=c.getExtension(o);return t[o]=u,u}return{has:function(o){return n(o)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(o){let u=n(o);return u===null&&qs("WebGLRenderer: "+o+" extension not supported."),u}}}function Jd(c,t,n,o){let u={},m=new WeakMap,y=new FinalizationRegistry(G=>delete u[G]);function b(G){T(G.target)}function T(G){G.index!==null&&t.remove(G.index);for(let U in G.attributes)t.remove(G.attributes[U]);G.removeEventListener("dispose",b),delete u[G.id],y.unregister(G);let X=m.get(G);X&&(t.remove(X),m.delete(G)),o.releaseStatesOfGeometry(G),G.isInstancedBufferGeometry===!0&&delete G._maxInstanceCount,n.memory.geometries--}function E(G,X){return u[X.id]!==void 0||(X.addEventListener("dispose",b),u[X.id]=new WeakRef(X),y.register(X,X.id,X),n.memory.geometries++),X}function P(G){let X=G.attributes;for(let U in X)t.update(X[U],c.ARRAY_BUFFER)}function D(G){let X=G.index,U=G.attributes.position,N=0;if(U===void 0)return;let V=X!==null?X.array.length:U.array.length/3-1,W=U.count>=65535?tr:js,Z=new W(Math.ceil(V/3)*6,1),nt=Z.array;if(X!==null){let O=X.array;N=X.version;for(let Y=0,ht=0;Y<V;Y+=3){let rt=O[Y+0],H=O[Y+1],J=O[Y+2];nt[ht++]=rt,nt[ht++]=H,nt[ht++]=H,nt[ht++]=J,nt[ht++]=J,nt[ht++]=rt}}else{N=U.version;for(let O=0,Y=0;O<V;O+=3){let ht=O+0,rt=O+1,H=O+2;nt[Y++]=ht,nt[Y++]=rt,nt[Y++]=rt,nt[Y++]=H,nt[Y++]=H,nt[Y++]=ht}}Z.version=N;let K=m.get(G);K&&t.remove(K),m.set(G,Z)}function I(G){let X=m.get(G);if(X){let U=G.index;U!==null&&X.version<U.version&&D(G)}else D(G);return m.get(G)}function L(){for(let G in u){let X=u[G].deref();X!==void 0&&T(X)}}return{get:E,update:P,getWireframeAttribute:I,dispose:L}}function $d(c,t,n){let o;function u(D){o=D}let m,y;function b(D){m=D.type,y=D.bytesPerElement}function T(D,I){c.drawElements(o,I,m,D*y),n.update(I,o,1)}function E(D,I,L){L!==0&&(c.drawElementsInstanced(o,I,m,D*y,L),n.update(I,o,L))}function P(D,I,L){if(L===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,I,0,m,D,0,L);let X=0;for(let U=0;U<L;U++)X+=I[U];n.update(X,o,1)}this.setMode=u,this.setIndex=b,this.render=T,this.renderInstances=E,this.renderMultiDraw=P}function Kd(c){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function o(m,y,b){switch(n.calls++,y){case c.TRIANGLES:n.triangles+=b*(m/3);break;case c.LINES:n.lines+=b*(m/2);break;case c.LINE_STRIP:n.lines+=b*(m-1);break;case c.LINE_LOOP:n.lines+=b*m;break;case c.POINTS:n.points+=b*m;break;default:re("WebGLInfo: Unknown draw mode:",y);break}}function u(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:u,update:o}}function jd(c,t,n){let o=new WeakMap,u=new Pe;function m(y,b,T){let E=y.morphTargetInfluences,P=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=P!==void 0?P.length:0,I=o.get(b);if(I===void 0||I.count!==D){let ht=function(){O.dispose(),o.delete(b),b.removeEventListener("dispose",ht)};I!==void 0&&I.texture.dispose();let L=b.morphAttributes.position!==void 0,G=b.morphAttributes.normal!==void 0,X=b.morphAttributes.color!==void 0,U=b.morphAttributes.position||[],N=b.morphAttributes.normal||[],V=b.morphAttributes.color||[],W=0;L===!0&&(W=1),G===!0&&(W=2),X===!0&&(W=3);let Z=b.attributes.position.count*W,nt=1;Z>t.maxTextureSize&&(nt=Math.ceil(Z/t.maxTextureSize),Z=t.maxTextureSize);let K=new Float32Array(Z*nt*4*D),O=new Js(K,Z,nt,D);O.type=Pn,O.needsUpdate=!0;let Y=W*4;for(let rt=0;rt<D;rt++){let H=U[rt],J=N[rt],C=V[rt],j=Z*nt*4*rt;for(let mt=0;mt<H.count;mt++){let dt=mt*Y;L===!0&&(u.fromBufferAttribute(H,mt),K[j+dt+0]=u.x,K[j+dt+1]=u.y,K[j+dt+2]=u.z,K[j+dt+3]=0),G===!0&&(u.fromBufferAttribute(J,mt),K[j+dt+4]=u.x,K[j+dt+5]=u.y,K[j+dt+6]=u.z,K[j+dt+7]=0),X===!0&&(u.fromBufferAttribute(C,mt),K[j+dt+8]=u.x,K[j+dt+9]=u.y,K[j+dt+10]=u.z,K[j+dt+11]=C.itemSize===4?u.w:1)}}I={count:D,texture:O,size:new $t(Z,nt)},o.set(b,I),b.addEventListener("dispose",ht)}if(y.isInstancedMesh===!0&&y.morphTexture!==null)T.getUniforms().setValue(c,"morphTexture",y.morphTexture,n);else{let L=0;for(let X=0;X<E.length;X++)L+=E[X];let G=b.morphTargetsRelative?1:1-L;T.getUniforms().setValue(c,"morphTargetBaseInfluence",G),T.getUniforms().setValue(c,"morphTargetInfluences",E)}T.getUniforms().setValue(c,"morphTargetsTexture",I.texture,n),T.getUniforms().setValue(c,"morphTargetsTextureSize",I.size)}return{update:m}}function tp(c,t,n,o,u){let m=new WeakMap;function y(E){let P=u.render.frame,D=E.geometry,I=t.get(E,D);if(m.get(I)!==P&&(t.update(I),m.set(I,P)),E.isInstancedMesh&&(E.hasEventListener("dispose",T)===!1&&E.addEventListener("dispose",T),m.get(E)!==P&&(n.update(E.instanceMatrix,c.ARRAY_BUFFER),E.instanceColor!==null&&n.update(E.instanceColor,c.ARRAY_BUFFER),m.set(E,P))),E.isSkinnedMesh){let L=E.skeleton;m.get(L)!==P&&(L.update(),m.set(L,P))}return I}function b(){m=new WeakMap}function T(E){let P=E.target;P.removeEventListener("dispose",T),o.releaseStatesOfObject(P),n.remove(P.instanceMatrix),P.instanceColor!==null&&n.remove(P.instanceColor)}return{update:y,dispose:b}}var ep={[dr]:"LINEAR_TONE_MAPPING",[pr]:"REINHARD_TONE_MAPPING",[mr]:"CINEON_TONE_MAPPING",[zi]:"ACES_FILMIC_TONE_MAPPING",[Mr]:"AGX_TONE_MAPPING",[_r]:"NEUTRAL_TONE_MAPPING",[gr]:"CUSTOM_TONE_MAPPING"};function np(c,t,n,o,u,m){let y=new Ue(t,n,{type:c,depthBuffer:u,stencilBuffer:m,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),b=null,T=null,E=null,P=new _n;P.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),P.setAttribute("uv",new tn([0,2,0,0,2,0],2));let D=new ys({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),I=new Oe(P,D),L=new Ui(-1,1,1,-1,0,1),G=null,X=null,U=!1,N,V=null,W=[],Z=!1;this.setSize=function(nt,K){y.setSize(nt,K),b!==null&&b.setSize(nt,K),T!==null&&T.setSize(nt,K);for(let O=0;O<W.length;O++){let Y=W[O];Y.setSize&&Y.setSize(nt,K)}},this.setEffects=function(nt){W=nt,Z=W.length>0&&W[0].isRenderPass===!0;let K=y.width,O=y.height;W.length>0&&b===null&&(b=new Ue(K,O,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),T=new Ue(K,O,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let Y=u===!0&&W.some(ht=>ht.needsDepthTexture===!0);Y!==(y.depthTexture!==null)&&(Y===!0&&E===null&&(E=new ci(K,O),m===!0&&(E.format=fi,E.type=Vi)),y.dispose(),y.depthTexture=Y?E:null,y.resolveDepthBuffer=Y,y.storeMultisampledDepthBuffer=Y);for(let ht=0;ht<W.length;ht++){let rt=W[ht];rt.setSize&&rt.setSize(K,O),Y&&rt.needsDepthTexture===!0&&rt.setDepthTexture&&rt.setDepthTexture(E)}},this.begin=function(nt,K){if(U||nt.toneMapping===Qn&&W.length===0)return!1;if(V=K,K!==null){let O=K.width,Y=K.height;(y.width!==O||y.height!==Y)&&this.setSize(O,Y)}return Z===!1&&nt.setRenderTarget(y),N=nt.toneMapping,nt.toneMapping=Qn,!0},this.hasRenderPass=function(){return Z},this.end=function(nt,K){nt.toneMapping=N,U=!0;let O=y,Y=b;for(let ht=0;ht<W.length;ht++){let rt=W[ht];rt.enabled!==!1&&(rt.render(nt,Y,O,K),rt.needsSwap!==!1&&(O=Y,Y=Y===b?T:b))}if(G!==nt.outputColorSpace||X!==nt.toneMapping){G=nt.outputColorSpace,X=nt.toneMapping,D.defines={},fe.getTransfer(G)===xe&&(D.defines.SRGB_TRANSFER="");let ht=ep[X];ht&&(D.defines[ht]=""),D.needsUpdate=!0}D.uniforms.tDiffuse.value=O.texture,nt.setRenderTarget(V),nt.render(I,L),V=null,U=!1},this.isCompositing=function(){return U},this.dispose=function(){y.dispose(),b!==null&&b.dispose(),T!==null&&T.dispose(),P.dispose(),D.dispose()}}var Wc=new cn,Xc=new ci(1,1),Yc=new rr(1),Zc=new Js,Qc=new Sa,Jc=new sr,Ac=[],Ec=[],Tc=new Float32Array(16),wc=new Float32Array(9),Rc=new Float32Array(4);function Is(c,t,n){let o=c[0];if(o<=0||o>0)return c;let u=t*n,m=Ac[u];if(m===void 0&&(m=new Float32Array(u),Ac[u]=m),t!==0){o.toArray(m,0);for(let y=1,b=0;y!==t;++y)b+=n,c[y].toArray(m,b)}return m}function Je(c,t){if(c.length!==t.length)return!1;for(let n=0,o=c.length;n<o;n++)if(c[n]!==t[n])return!1;return!0}function $e(c,t){for(let n=0,o=t.length;n<o;n++)c[n]=t[n]}function Io(c,t){let n=Ec[t];n===void 0&&(n=new Int32Array(t),Ec[t]=n);for(let o=0;o!==t;++o)n[o]=c.allocateTextureUnit();return n}function ip(c,t){let n=this.cache;n[0]!==t&&(c.uniform1f(this.addr,t),n[0]=t)}function sp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;c.uniform2fv(this.addr,t),$e(n,t)}}function rp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Je(n,t))return;c.uniform3fv(this.addr,t),$e(n,t)}}function ap(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;c.uniform4fv(this.addr,t),$e(n,t)}}function op(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Je(n,t))return;c.uniformMatrix2fv(this.addr,!1,t),$e(n,t)}else{if(Je(n,o))return;Rc.set(o),c.uniformMatrix2fv(this.addr,!1,Rc),$e(n,o)}}function lp(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Je(n,t))return;c.uniformMatrix3fv(this.addr,!1,t),$e(n,t)}else{if(Je(n,o))return;wc.set(o),c.uniformMatrix3fv(this.addr,!1,wc),$e(n,o)}}function cp(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Je(n,t))return;c.uniformMatrix4fv(this.addr,!1,t),$e(n,t)}else{if(Je(n,o))return;Tc.set(o),c.uniformMatrix4fv(this.addr,!1,Tc),$e(n,o)}}function hp(c,t){let n=this.cache;n[0]!==t&&(c.uniform1i(this.addr,t),n[0]=t)}function up(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;c.uniform2iv(this.addr,t),$e(n,t)}}function fp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;c.uniform3iv(this.addr,t),$e(n,t)}}function dp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;c.uniform4iv(this.addr,t),$e(n,t)}}function pp(c,t){let n=this.cache;n[0]!==t&&(c.uniform1ui(this.addr,t),n[0]=t)}function mp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;c.uniform2uiv(this.addr,t),$e(n,t)}}function gp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;c.uniform3uiv(this.addr,t),$e(n,t)}}function Mp(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;c.uniform4uiv(this.addr,t),$e(n,t)}}function Fo(c){return c.version===0&&(c.compareFunction=P0,c.needsUpdate=!0),c}function _p(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u);let m;this.type===c.SAMPLER_2D_SHADOW?m=Fo(Xc):m=Wc,n.setTexture2D(t||m,u)}function xp(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u),n.setTexture3D(t||Qc,u)}function yp(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u);let m;this.type===c.SAMPLER_CUBE_SHADOW?m=Fo(Yc):m=Jc,n.setTextureCube(t||m,u)}function vp(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u),n.setTexture2DArray(t||Zc,u)}function Sp(c){switch(c){case 5126:return ip;case 35664:return sp;case 35665:return rp;case 35666:return ap;case 35674:return op;case 35675:return lp;case 35676:return cp;case 5124:case 35670:return hp;case 35667:case 35671:return up;case 35668:case 35672:return fp;case 35669:case 35673:return dp;case 5125:return pp;case 36294:return mp;case 36295:return gp;case 36296:return Mp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return vp}}function bp(c,t){c.uniform1fv(this.addr,t)}function Ap(c,t){let n=Is(t,this.size,2);c.uniform2fv(this.addr,n)}function Ep(c,t){let n=Is(t,this.size,3);c.uniform3fv(this.addr,n)}function Tp(c,t){let n=Is(t,this.size,4);c.uniform4fv(this.addr,n)}function wp(c,t){let n=Is(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,n)}function Rp(c,t){let n=Is(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,n)}function Cp(c,t){let n=Is(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,n)}function Pp(c,t){c.uniform1iv(this.addr,t)}function Ip(c,t){c.uniform2iv(this.addr,t)}function Fp(c,t){c.uniform3iv(this.addr,t)}function kp(c,t){c.uniform4iv(this.addr,t)}function Lp(c,t){c.uniform1uiv(this.addr,t)}function Np(c,t){c.uniform2uiv(this.addr,t)}function Dp(c,t){c.uniform3uiv(this.addr,t)}function Up(c,t){c.uniform4uiv(this.addr,t)}function Op(c,t,n){let o=this.cache,u=t.length,m=Io(n,u);Je(o,m)||(c.uniform1iv(this.addr,m),$e(o,m));let y;this.type===c.SAMPLER_2D_SHADOW?y=Fo(Xc):y=Wc;for(let b=0;b!==u;++b)n.setTexture2D(t[b]||y,m[b])}function Bp(c,t,n){let o=this.cache,u=t.length,m=Io(n,u);Je(o,m)||(c.uniform1iv(this.addr,m),$e(o,m));for(let y=0;y!==u;++y)n.setTexture3D(t[y]||Qc,m[y])}function zp(c,t,n){let o=this.cache,u=t.length,m=Io(n,u);Je(o,m)||(c.uniform1iv(this.addr,m),$e(o,m));let y;this.type===c.SAMPLER_CUBE_SHADOW?y=Fo(Yc):y=Jc;for(let b=0;b!==u;++b)n.setTextureCube(t[b]||y,m[b])}function Hp(c,t,n){let o=this.cache,u=t.length,m=Io(n,u);Je(o,m)||(c.uniform1iv(this.addr,m),$e(o,m));for(let y=0;y!==u;++y)n.setTexture2DArray(t[y]||Zc,m[y])}function Vp(c){switch(c){case 5126:return bp;case 35664:return Ap;case 35665:return Ep;case 35666:return Tp;case 35674:return wp;case 35675:return Rp;case 35676:return Cp;case 5124:case 35670:return Pp;case 35667:case 35671:return Ip;case 35668:case 35672:return Fp;case 35669:case 35673:return kp;case 5125:return Lp;case 36294:return Np;case 36295:return Dp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Hp}}var G0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.setValue=Sp(n.type)}},q0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Vp(n.type)}},W0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,o){let u=this.seq;for(let m=0,y=u.length;m!==y;++m){let b=u[m];b.setValue(t,n[b.id],o)}}},H0=/(\w+)(\])?(\[|\.)?/g;function Cc(c,t){c.seq.push(t),c.map[t.id]=t}function Gp(c,t,n){let o=c.name,u=o.length;for(H0.lastIndex=0;;){let m=H0.exec(o),y=H0.lastIndex,b=m[1],T=m[2]==="]",E=m[3];if(T&&(b=b|0),E===void 0||E==="["&&y+2===u){Cc(n,E===void 0?new G0(b,c,t):new q0(b,c,t));break}else{let D=n.map[b];D===void 0&&(D=new W0(b),Cc(n,D)),n=D}}}var Cs=class{constructor(t,n){this.seq=[],this.map={};let o=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let y=0;y<o;++y){let b=t.getActiveUniform(n,y),T=t.getUniformLocation(n,b.name);Gp(b,T,this)}let u=[],m=[];for(let y of this.seq)y.type===t.SAMPLER_2D_SHADOW||y.type===t.SAMPLER_CUBE_SHADOW||y.type===t.SAMPLER_2D_ARRAY_SHADOW?u.push(y):m.push(y);u.length>0&&(this.seq=u.concat(m))}setValue(t,n,o,u){let m=this.map[n];m!==void 0&&m.setValue(t,o,u)}setOptional(t,n,o){let u=n[o];u!==void 0&&this.setValue(t,o,u)}static upload(t,n,o,u){for(let m=0,y=n.length;m!==y;++m){let b=n[m],T=o[b.id];T.needsUpdate!==!1&&b.setValue(t,T.value,u)}}static seqWithValue(t,n){let o=[];for(let u=0,m=t.length;u!==m;++u){let y=t[u];y.id in n&&o.push(y)}return o}};function Pc(c,t,n){let o=c.createShader(t);return c.shaderSource(o,n),c.compileShader(o),o}var qp=37297,Wp=0;function Xp(c,t){let n=c.split(`
`),o=[],u=Math.max(t-6,0),m=Math.min(t+6,n.length);for(let y=u;y<m;y++){let b=y+1;o.push(`${b===t?">":" "} ${b}: ${n[y]}`)}return o.join(`
`)}var Ic=new ae;function Yp(c){fe._getMatrix(Ic,fe.workingColorSpace,c);let t=`mat3( ${Ic.elements.map(n=>n.toFixed(4))} )`;switch(fe.getTransfer(c)){case Qs:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function Fc(c,t,n){let o=c.getShaderParameter(t,c.COMPILE_STATUS),m=(c.getShaderInfoLog(t)||"").trim();if(o&&m==="")return"";let y=/ERROR: 0:(\d+)/.exec(m);if(y){let b=parseInt(y[1]);return n.toUpperCase()+`

`+m+`

`+Xp(c.getShaderSource(t),b)}else return m}function Zp(c,t){let n=Yp(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qp={[dr]:"Linear",[pr]:"Reinhard",[mr]:"Cineon",[zi]:"ACESFilmic",[Mr]:"AgX",[_r]:"Neutral",[gr]:"Custom"};function Jp(c,t){let n=Qp[t];return n===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+c+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+c+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Co=new lt;function $p(){fe.getLuminanceCoefficients(Co);let c=Co.x.toFixed(4),t=Co.y.toFixed(4),n=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kp(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function jp(c){let t=[];for(let n in c){let o=c[n];o!==!1&&t.push("#define "+n+" "+o)}return t.join(`
`)}function t1(c,t){let n={},o=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let u=0;u<o;u++){let m=c.getActiveAttrib(t,u),y=m.name,b=1;m.type===c.FLOAT_MAT2&&(b=2),m.type===c.FLOAT_MAT3&&(b=3),m.type===c.FLOAT_MAT4&&(b=4),n[y]={type:m.type,location:c.getAttribLocation(t,y),locationSize:b}}return n}function wr(c){return c!==""}function kc(c,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lc(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function X0(c){return c.replace(e1,n1)}function n1(c,t){let n=he[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return X0(n)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(c){return c.replace(i1,s1)}function s1(c,t,n,o){let u="";for(let m=parseInt(t);m<parseInt(n);m++)u+=o.replace(/\[\s*i\s*\]/g,"[ "+m+" ]").replace(/UNROLLED_LOOP_INDEX/g,m);return u}function Dc(c){let t=`precision ${c.precision} float;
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
#define LOW_PRECISION`),t}var r1={[fr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function a1(c){return r1[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Ts]:"ENVMAP_MODE_REFRACTION"};function l1(c){return c.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[c.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[y0]:"ENVMAP_BLENDING_MULTIPLY",[jl]:"ENVMAP_BLENDING_MIX",[tc]:"ENVMAP_BLENDING_ADD"};function h1(c){return c.envMap===!1?"ENVMAP_BLENDING_NONE":c1[c.combine]||"ENVMAP_BLENDING_NONE"}function u1(c,t,n,o){let u=c.getContext(),m=n.defines,y=n.vertexShader,b=n.fragmentShader,T=a1(n),E=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",P=l1(n),D=h1(n),I=Kp(n),L=jp(m),G=u.createProgram(),X,U,N=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(X=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L].filter(wr).join(`
`),X.length>0&&(X+=`
`),U=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L].filter(wr).join(`
`),U.length>0&&(U+=`
`)):(X=[Dc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+P:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),U=[Dc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+E:"",n.envMap?"#define "+P:"",n.envMap?"#define "+D:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qn?"#define TONE_MAPPING":"",n.toneMapping!==Qn?he.tonemapping_pars_fragment:"",n.toneMapping!==Qn?Jp("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Zp("linearToOutputTexel",n.outputColorSpace),$p(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wr).join(`
`)),y=X0(y),y=kc(y,n),y=Lc(y,n),b=X0(b),b=kc(b,n),b=Lc(b,n),y=Nc(y),b=Nc(b),n.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,X=[I,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+X,U=["#define varying in",n.glslVersion===I0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===I0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+U);let V=N+X+y,W=N+U+b,Z=Pc(u,u.VERTEX_SHADER,V),nt=Pc(u,u.FRAGMENT_SHADER,W);u.attachShader(G,Z),u.attachShader(G,nt),n.index0AttributeName!==void 0?u.bindAttribLocation(G,0,n.index0AttributeName):n.hasPositionAttribute===!0&&u.bindAttribLocation(G,0,"position"),u.linkProgram(G);function K(rt){if(c.debug.checkShaderErrors){let H=u.getProgramInfoLog(G)||"",J=u.getShaderInfoLog(Z)||"",C=u.getShaderInfoLog(nt)||"",j=H.trim(),mt=J.trim(),dt=C.trim(),et=!0,Ct=!0;if(u.getProgramParameter(G,u.LINK_STATUS)===!1)if(et=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(u,G,Z,nt);else{let gt=Fc(u,Z,"vertex"),St=Fc(u,nt,"fragment");re("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(G,u.VALIDATE_STATUS)+`

Material Name: `+rt.name+`
Material Type: `+rt.type+`

Program Info Log: `+j+`
`+gt+`
`+St)}else j!==""?jt("WebGLProgram: Program Info Log:",j):(mt===""||dt==="")&&(Ct=!1);Ct&&(rt.diagnostics={runnable:et,programLog:j,vertexShader:{log:mt,prefix:X},fragmentShader:{log:dt,prefix:U}})}u.deleteShader(Z),u.deleteShader(nt),O=new Cs(u,G),Y=t1(u,G)}let O;this.getUniforms=function(){return O===void 0&&K(this),O};let Y;this.getAttributes=function(){return Y===void 0&&K(this),Y};let ht=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ht===!1&&(ht=u.getProgramParameter(G,qp)),ht},this.destroy=function(){o.releaseStatesOfProgram(this),u.deleteProgram(G),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Wp++,this.cacheKey=t,this.usedTimes=1,this.program=G,this.vertexShader=Z,this.fragmentShader=nt,this}var f1=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,o){let u=this._getShaderCacheForMaterial(t);return u.has(n)===!1&&(u.add(n),n.usedTimes++),u.has(o)===!1&&(u.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let o of n)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,o=n.get(t);return o===void 0&&(o=new Set,n.set(t,o)),o}_getShaderStage(t){let n=this.shaderCache,o=n.get(t);return o===void 0&&(o=new Z0(t),n.set(t,o)),o}},Z0=class{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}};function d1(c){return c===Ri||c===Ar||c===Er}function p1(c,t,n,o,u,m){let y=new $s,b=new Y0,T=new Set,E=[],P=new Map,D=o.logarithmicDepthBuffer,I={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(O){return T.add(O),O===0?"uv":`uv${O}`}function G(O,Y,ht,rt,H,J){let C=rt.fog,j=H.geometry,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?rt.environment:null,dt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,et=t.get(O.envMap||mt,dt),Ct=I[O.type],gt=o.precision;O.precision!==null&&(gt=o.getMaxPrecision(O.precision),gt!==O.precision&&jt("WebGLProgram.getParameters:",O.precision,"not supported, using",gt,"instead."));let St=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,At=St!==void 0?St.length:0,Zt=0;j.morphAttributes.position!==void 0&&(Zt=1),j.morphAttributes.normal!==void 0&&(Zt=2),j.morphAttributes.color!==void 0&&(Zt=3);let ee,yt,Dt,R;if(Ct){let kt=$n[Ct];ee=kt.vertexShader,yt=kt.fragmentShader}else{ee=O.vertexShader,yt=O.fragmentShader;let kt=b.getVertexShaderStage(O),ve=b.getFragmentShaderStage(O);b.update(O,kt,ve),Dt=kt.id,R=ve.id}let Pt=c.getRenderTarget(),zt=c.state.buffers.depth.getReversed(),ct=H.isInstancedMesh===!0,Vt=H.isBatchedMesh===!0,Xt=!!O.map,Me=!!O.matcap,ye=!!et,oe=ye&&et.isPMREMTexture===!0,Ze=!!O.aoMap,ze=!!O.lightMap,nn=!!O.bumpMap&&O.wireframe===!1,Te=!!O.normalMap,Tn=!!O.displacementMap,He=!!O.emissiveMap,Mn=!!O.metalnessMap,sn=!!O.roughnessMap,fn=O.anisotropy>0,ot=O.clearcoat>0,an=O.diffuseRoughness>0,Ee=O.dispersion>0,_e=O.retroreflectivity>0,Ut=O.iridescence>0,Ve=O.sheen>0,Kt=O.transmission>0,ne=fn&&!!O.anisotropyMap,Q=ot&&!!O.clearcoatMap,z=ot&&!!O.clearcoatNormalMap,ut=ot&&!!O.clearcoatRoughnessMap,Et=an&&!!O.diffuseRoughnessMap,vt=Ut&&!!O.iridescenceMap,Tt=Ut&&!!O.iridescenceThicknessMap,Nt=Ve&&!!O.sheenColorMap,Mt=Ve&&!!O.sheenRoughnessMap,xt=!!O.specularMap,wt=!!O.specularColorMap,st=!!O.specularIntensityMap,_t=Kt&&!!O.transmissionMap,pt=Kt&&!!O.thicknessMap,Ft=!!O.gradientMap,Rt=!!O.alphaMap,Lt=O.alphaTest>0,Qt=!!O.alphaHash,ce=!!O.extensions,It=Qn;O.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(It=c.toneMapping);let Jt=oe?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,le={shaderID:Ct,shaderType:O.type,shaderName:O.name,vertexShader:ee,fragmentShader:yt,defines:O.defines,customVertexShaderID:Dt,customFragmentShaderID:R,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:gt,batching:Vt,batchingColor:Vt&&H._colorsTexture!==null,instancing:ct,instancingColor:ct&&H.instanceColor!==null,instancingMorph:ct&&H.morphTexture!==null,outputColorSpace:Pt===null?c.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:Xt,matcap:Me,envMap:ye,envMapMode:ye&&et.mapping,envMapPMREM:oe,envMapMaxLod:oe?Jt.length-1:null,envMapSize:oe?Jt[0].width:null,aoMap:Ze,lightMap:ze,bumpMap:nn,normalMap:Te,displacementMap:Tn,emissiveMap:He,normalMapObjectSpace:Te&&O.normalMapType===ic,normalMapTangentSpace:Te&&O.normalMapType===wo,packedNormalMap:Te&&O.normalMapType===wo&&d1(O.normalMap.format),metalnessMap:Mn,roughnessMap:sn,anisotropy:fn,anisotropyMap:ne,clearcoat:ot,clearcoatMap:Q,clearcoatNormalMap:z,clearcoatRoughnessMap:ut,diffuseRoughness:an,diffuseRoughnessMap:Et,dispersion:Ee,retroreflection:_e,iridescence:Ut,iridescenceMap:vt,iridescenceThicknessMap:Tt,sheen:Ve,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:xt,specularColorMap:wt,specularIntensityMap:st,transmission:Kt,transmissionMap:_t,thicknessMap:pt,gradientMap:Ft,opaque:O.transparent===!1&&O.blending===Es&&O.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Lt,alphaHash:Qt,combine:O.combine,mapUv:Xt&&L(O.map.channel),aoMapUv:Ze&&L(O.aoMap.channel),lightMapUv:ze&&L(O.lightMap.channel),bumpMapUv:nn&&L(O.bumpMap.channel),normalMapUv:Te&&L(O.normalMap.channel),displacementMapUv:Tn&&L(O.displacementMap.channel),emissiveMapUv:He&&L(O.emissiveMap.channel),metalnessMapUv:Mn&&L(O.metalnessMap.channel),roughnessMapUv:sn&&L(O.roughnessMap.channel),anisotropyMapUv:ne&&L(O.anisotropyMap.channel),clearcoatMapUv:Q&&L(O.clearcoatMap.channel),clearcoatNormalMapUv:z&&L(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&L(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&L(O.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&L(O.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&L(O.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&L(O.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&L(O.sheenRoughnessMap.channel),specularMapUv:xt&&L(O.specularMap.channel),specularColorMapUv:wt&&L(O.specularColorMap.channel),specularIntensityMapUv:st&&L(O.specularIntensityMap.channel),transmissionMapUv:_t&&L(O.transmissionMap.channel),thicknessMapUv:pt&&L(O.thicknessMap.channel),alphaMapUv:Rt&&L(O.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Te||fn),vertexNormals:!!j.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(Xt||Rt),fog:!!C,useFog:O.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||j.attributes.normal===void 0&&Te===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:D,reversedDepthBuffer:zt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Zt,numSunLights:Y.sun.length,numDirLights:Y.directional.length,numPointLights:Y.point.length,numSpotLights:Y.spot.length,numSpotLightMaps:Y.spotLightMap.length,numRectAreaLights:Y.rectArea.length,numHemiLights:Y.hemi.length,numSunLightShadows:Y.sunShadowMap.length,numDirLightShadows:Y.directionalShadowMap.length,numPointLightShadows:Y.pointShadowMap.length,numSpotLightShadows:Y.spotShadowMap.length,numSpotLightShadowsWithMaps:Y.numSpotLightShadowsWithMaps,numLightProbes:Y.numLightProbes,numLightProbeGrids:J.filter(kt=>kt.texture!==null).length,numClippingPlanes:m.numPlanes,numClipIntersection:m.numIntersection,dithering:O.dithering,shadowMapEnabled:c.shadowMap.enabled&&ht.length>0,shadowMapType:c.shadowMap.type,toneMapping:It,decodeVideoTexture:Xt&&O.map.isVideoTexture===!0&&fe.getTransfer(O.map.colorSpace)===xe,decodeVideoTextureEmissive:He&&O.emissiveMap.isVideoTexture===!0&&fe.getTransfer(O.emissiveMap.colorSpace)===xe,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===xn,flipSided:O.side===mn,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:ce&&O.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&O.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return le.vertexUv1s=T.has(1),le.vertexUv2s=T.has(2),le.vertexUv3s=T.has(3),T.clear(),le}function X(O){let Y=[];if(O.shaderID?Y.push(O.shaderID):(Y.push(O.customVertexShaderID),Y.push(O.customFragmentShaderID)),O.defines!==void 0)for(let ht in O.defines)Y.push(ht),Y.push(O.defines[ht]);return O.isRawShaderMaterial===!1&&(U(Y,O),N(Y,O),Y.push(c.outputColorSpace)),Y.push(O.customProgramCacheKey),Y.join()}function U(O,Y){O.push(Y.precision),O.push(Y.outputColorSpace),O.push(Y.envMapMode),O.push(Y.envMapPMREM),O.push(Y.envMapMaxLod),O.push(Y.envMapSize),O.push(Y.mapUv),O.push(Y.alphaMapUv),O.push(Y.lightMapUv),O.push(Y.aoMapUv),O.push(Y.bumpMapUv),O.push(Y.normalMapUv),O.push(Y.displacementMapUv),O.push(Y.emissiveMapUv),O.push(Y.metalnessMapUv),O.push(Y.roughnessMapUv),O.push(Y.anisotropyMapUv),O.push(Y.clearcoatMapUv),O.push(Y.clearcoatNormalMapUv),O.push(Y.clearcoatRoughnessMapUv),O.push(Y.diffuseRoughnessMapUv),O.push(Y.iridescenceMapUv),O.push(Y.iridescenceThicknessMapUv),O.push(Y.sheenColorMapUv),O.push(Y.sheenRoughnessMapUv),O.push(Y.specularMapUv),O.push(Y.specularColorMapUv),O.push(Y.specularIntensityMapUv),O.push(Y.transmissionMapUv),O.push(Y.thicknessMapUv),O.push(Y.combine),O.push(Y.fogExp2),O.push(Y.sizeAttenuation),O.push(Y.morphTargetsCount),O.push(Y.numSunLights),O.push(Y.numDirLights),O.push(Y.numPointLights),O.push(Y.numSpotLights),O.push(Y.numSpotLightMaps),O.push(Y.numHemiLights),O.push(Y.numRectAreaLights),O.push(Y.numSunLightShadows),O.push(Y.numDirLightShadows),O.push(Y.numPointLightShadows),O.push(Y.numSpotLightShadows),O.push(Y.numSpotLightShadowsWithMaps),O.push(Y.numLightProbes),O.push(Y.numLightProbeGrids),O.push(Y.shadowMapType),O.push(Y.toneMapping),O.push(Y.numClippingPlanes),O.push(Y.numClipIntersection),O.push(Y.depthPacking)}function N(O,Y){y.disableAll(),Y.instancing&&y.enable(0),Y.instancingColor&&y.enable(1),Y.instancingMorph&&y.enable(2),Y.matcap&&y.enable(3),Y.envMap&&y.enable(4),Y.normalMapObjectSpace&&y.enable(5),Y.normalMapTangentSpace&&y.enable(6),Y.clearcoat&&y.enable(7),Y.iridescence&&y.enable(8),Y.alphaTest&&y.enable(9),Y.vertexColors&&y.enable(10),Y.vertexAlphas&&y.enable(11),Y.vertexUv1s&&y.enable(12),Y.vertexUv2s&&y.enable(13),Y.vertexUv3s&&y.enable(14),Y.vertexTangents&&y.enable(15),Y.anisotropy&&y.enable(16),Y.alphaHash&&y.enable(17),Y.batching&&y.enable(18),Y.dispersion&&y.enable(19),Y.retroreflection&&y.enable(24),Y.diffuseRoughness&&y.enable(25),Y.batchingColor&&y.enable(20),Y.gradientMap&&y.enable(21),Y.packedNormalMap&&y.enable(22),Y.vertexNormals&&y.enable(23),O.push(y.mask),y.disableAll(),Y.fog&&y.enable(0),Y.useFog&&y.enable(1),Y.flatShading&&y.enable(2),Y.logarithmicDepthBuffer&&y.enable(3),Y.reversedDepthBuffer&&y.enable(4),Y.skinning&&y.enable(5),Y.morphTargets&&y.enable(6),Y.morphNormals&&y.enable(7),Y.morphColors&&y.enable(8),Y.premultipliedAlpha&&y.enable(9),Y.shadowMapEnabled&&y.enable(10),Y.doubleSided&&y.enable(11),Y.flipSided&&y.enable(12),Y.useDepthPacking&&y.enable(13),Y.dithering&&y.enable(14),Y.transmission&&y.enable(15),Y.sheen&&y.enable(16),Y.opaque&&y.enable(17),Y.pointsUvs&&y.enable(18),Y.decodeVideoTexture&&y.enable(19),Y.decodeVideoTextureEmissive&&y.enable(20),Y.alphaToCoverage&&y.enable(21),Y.numLightProbeGrids>0&&y.enable(22),Y.hasPositionAttribute&&y.enable(23),O.push(y.mask)}function V(O){let Y=I[O.type],ht;if(Y){let rt=$n[Y];ht=pi.clone(rt.uniforms)}else ht=O.uniforms;return ht}function W(O,Y){let ht=P.get(Y);return ht!==void 0?++ht.usedTimes:(ht=new u1(c,Y,O,u),E.push(ht),P.set(Y,ht)),ht}function Z(O){if(--O.usedTimes===0){let Y=E.indexOf(O);E[Y]=E[E.length-1],E.pop(),P.delete(O.cacheKey),O.destroy()}}function nt(O){b.remove(O)}function K(){b.dispose()}return{getParameters:G,getProgramCacheKey:X,getUniforms:V,acquireProgram:W,releaseProgram:Z,releaseShaderCache:nt,programs:E,dispose:K}}function m1(){let c=new WeakMap;function t(y){return c.has(y)}function n(y){let b=c.get(y);return b===void 0&&(b={},c.set(y,b)),b}function o(y){c.delete(y)}function u(y,b,T){c.get(y)[b]=T}function m(){c=new WeakMap}return{has:t,get:n,remove:o,update:u,dispose:m}}function g1(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.materialVariant!==t.materialVariant?c.materialVariant-t.materialVariant:c.z!==t.z?c.z-t.z:c.id-t.id}function Uc(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function Oc(){let c=[],t=0,n=[],o=[],u=[];function m(){t=0,n.length=0,o.length=0,u.length=0}function y(I){let L=0;return I.isInstancedMesh&&(L+=2),I.isSkinnedMesh&&(L+=1),L}function b(I,L,G,X,U,N){let V=c[t];return V===void 0?(V={id:I.id,object:I,geometry:L,material:G,materialVariant:y(I),groupOrder:X,renderOrder:I.renderOrder,z:U,group:N},c[t]=V):(V.id=I.id,V.object=I,V.geometry=L,V.material=G,V.materialVariant=y(I),V.groupOrder=X,V.renderOrder=I.renderOrder,V.z=U,V.group=N),t++,V}function T(I,L,G,X,U,N,V){V.reversedDepth===!0&&(U=-U);let W=b(I,L,G,X,U,N);G.transmission>0?o.push(W):G.transparent===!0?u.push(W):n.push(W)}function E(I,L,G,X,U,N){let V=b(I,L,G,X,U,N);G.transmission>0?o.unshift(V):G.transparent===!0?u.unshift(V):n.unshift(V)}function P(I,L){n.length>1&&n.sort(I||g1),o.length>1&&o.sort(L||Uc),u.length>1&&u.sort(L||Uc)}function D(){for(let I=t,L=c.length;I<L;I++){let G=c[I];if(G.id===null)break;G.id=null,G.object=null,G.geometry=null,G.material=null,G.group=null}}return{opaque:n,transmissive:o,transparent:u,init:m,push:T,unshift:E,finish:D,sort:P}}function M1(){let c=new WeakMap;function t(o,u){let m=c.get(o),y;return m===void 0?(y=new Oc,c.set(o,[y])):u>=m.length?(y=new Oc,m.push(y)):y=m[u],y}function n(){c=new WeakMap}return{get:t,dispose:n}}function _1(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new lt,color:new qt};break;case"SpotLight":n={position:new lt,direction:new lt,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new lt,color:new qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new lt,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":n={color:new qt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return c[t.id]=n,n}}}function x1(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=n,n}}}var y1=0;function v1(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function S1(c){let t=new _1,n=x1(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)o.probe.push(new lt);let u=new lt,m=new Se,y=new Se;function b(E){let P=0,D=0,I=0;for(let J=0;J<9;J++)o.probe[J].set(0,0,0);let L=0,G=0,X=0,U=0,N=0,V=0,W=0,Z=0,nt=0,K=0,O=0,Y=0,ht=0,rt=0;E.sort(v1);for(let J=0,C=E.length;J<C;J++){let j=E[J],mt=j.color,dt=j.intensity,et=j.distance,Ct=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===Ri?Ct=j.shadow.map.texture:Ct=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)P+=mt.r*dt,D+=mt.g*dt,I+=mt.b*dt;else if(j.isLightProbe){for(let gt=0;gt<9;gt++)o.probe[gt].addScaledVector(j.sh.coefficients[gt],dt);rt++}else if(j.isSunLight){let gt=t.get(j);if(gt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let St=j.shadow,At=n.get(j);At.shadowIntensity=St.intensity,At.shadowBias=St.bias,At.shadowNormalBias=St.normalBias,At.shadowRadius=St.radius,At.shadowMapSize.copy(St.mapSize).multiply(St.getFrameExtents()),o.sunShadow[G]=At,o.sunShadowMap[G]=Ct;let Zt=St.getViewportCount();for(let ee=0;ee<Zt;ee++)o.sunShadowMatrix[X+ee]=St.getMatrix(ee),o.sunShadowCascade[X+ee]=St._cascadeData[ee];X+=Zt,G++}o.sun[L]=gt,L++}else if(j.isDirectionalLight){let gt=t.get(j);if(gt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let St=j.shadow,At=n.get(j);At.shadowIntensity=St.intensity,At.shadowBias=St.bias,At.shadowNormalBias=St.normalBias,At.shadowRadius=St.radius,At.shadowMapSize=St.mapSize,o.directionalShadow[U]=At,o.directionalShadowMap[U]=Ct,o.directionalShadowMatrix[U]=j.shadow.matrix,nt++}o.directional[U]=gt,U++}else if(j.isSpotLight){let gt=t.get(j);gt.position.setFromMatrixPosition(j.matrixWorld),gt.color.copy(mt).multiplyScalar(dt),gt.distance=et,gt.coneCos=Math.cos(j.angle),gt.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),gt.decay=j.decay,o.spot[V]=gt;let St=j.shadow;if(j.map&&(o.spotLightMap[Y]=j.map,Y++,St.updateMatrices(j),j.castShadow&&ht++),o.spotLightMatrix[V]=St.matrix,j.castShadow){let At=n.get(j);At.shadowIntensity=St.intensity,At.shadowBias=St.bias,At.shadowNormalBias=St.normalBias,At.shadowRadius=St.radius,At.shadowMapSize=St.mapSize,o.spotShadow[V]=At,o.spotShadowMap[V]=Ct,O++}V++}else if(j.isRectAreaLight){let gt=t.get(j);gt.color.copy(mt).multiplyScalar(dt),gt.halfWidth.set(j.width*.5,0,0),gt.halfHeight.set(0,j.height*.5,0),o.rectArea[W]=gt,W++}else if(j.isPointLight){let gt=t.get(j);if(gt.color.copy(j.color).multiplyScalar(j.intensity),gt.distance=j.distance,gt.decay=j.decay,j.castShadow){let St=j.shadow,At=n.get(j);At.shadowIntensity=St.intensity,At.shadowBias=St.bias,At.shadowNormalBias=St.normalBias,At.shadowRadius=St.radius,At.shadowMapSize=St.mapSize,At.shadowCameraNear=St.camera.near,At.shadowCameraFar=St.camera.far,o.pointShadow[N]=At,o.pointShadowMap[N]=Ct,o.pointShadowMatrix[N]=j.shadow.matrix,K++}o.point[N]=gt,N++}else if(j.isHemisphereLight){let gt=t.get(j);gt.skyColor.copy(j.color).multiplyScalar(dt),gt.groundColor.copy(j.groundColor).multiplyScalar(dt),o.hemi[Z]=gt,Z++}}W>0&&(c.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ht.LTC_FLOAT_1,o.rectAreaLTC2=Ht.LTC_FLOAT_2):(o.rectAreaLTC1=Ht.LTC_HALF_1,o.rectAreaLTC2=Ht.LTC_HALF_2)),o.ambient[0]=P,o.ambient[1]=D,o.ambient[2]=I;let H=o.hash;(H.sunLength!==L||H.directionalLength!==U||H.pointLength!==N||H.spotLength!==V||H.rectAreaLength!==W||H.hemiLength!==Z||H.numSunShadows!==G||H.numDirectionalShadows!==nt||H.numPointShadows!==K||H.numSpotShadows!==O||H.numSpotMaps!==Y||H.numLightProbes!==rt)&&(o.sun.length=L,o.directional.length=U,o.spot.length=V,o.rectArea.length=W,o.point.length=N,o.hemi.length=Z,o.sunShadow.length=G,o.sunShadowMap.length=G,o.sunShadowMatrix.length=X,o.sunShadowCascade.length=X,o.directionalShadow.length=nt,o.directionalShadowMap.length=nt,o.directionalShadowMatrix.length=nt,o.pointShadow.length=K,o.pointShadowMap.length=K,o.pointShadowMatrix.length=K,o.spotShadow.length=O,o.spotShadowMap.length=O,o.spotLightMatrix.length=O+Y-ht,o.spotLightMap.length=Y,o.numSpotLightShadowsWithMaps=ht,o.numLightProbes=rt,H.sunLength=L,H.directionalLength=U,H.pointLength=N,H.spotLength=V,H.rectAreaLength=W,H.hemiLength=Z,H.numSunShadows=G,H.numDirectionalShadows=nt,H.numPointShadows=K,H.numSpotShadows=O,H.numSpotMaps=Y,H.numLightProbes=rt,o.version=y1++)}function T(E,P){let D=0,I=0,L=0,G=0,X=0,U=0,N=P.matrixWorldInverse;for(let V=0,W=E.length;V<W;V++){let Z=E[V];if(Z.isSunLight){let nt=o.sun[D];nt.direction.setFromMatrixPosition(Z.matrixWorld),nt.direction.transformDirection(N),D++}else if(Z.isDirectionalLight){let nt=o.directional[I];nt.direction.setFromMatrixPosition(Z.matrixWorld),u.setFromMatrixPosition(Z.target.matrixWorld),nt.direction.sub(u),nt.direction.transformDirection(N),I++}else if(Z.isSpotLight){let nt=o.spot[G];nt.position.setFromMatrixPosition(Z.matrixWorld),nt.position.applyMatrix4(N),nt.direction.setFromMatrixPosition(Z.matrixWorld),u.setFromMatrixPosition(Z.target.matrixWorld),nt.direction.sub(u),nt.direction.transformDirection(N),G++}else if(Z.isRectAreaLight){let nt=o.rectArea[X];nt.position.setFromMatrixPosition(Z.matrixWorld),nt.position.applyMatrix4(N),y.identity(),m.copy(Z.matrixWorld),m.premultiply(N),y.extractRotation(m),nt.halfWidth.set(Z.width*.5,0,0),nt.halfHeight.set(0,Z.height*.5,0),nt.halfWidth.applyMatrix4(y),nt.halfHeight.applyMatrix4(y),X++}else if(Z.isPointLight){let nt=o.point[L];nt.position.setFromMatrixPosition(Z.matrixWorld),nt.position.applyMatrix4(N),L++}else if(Z.isHemisphereLight){let nt=o.hemi[U];nt.direction.setFromMatrixPosition(Z.matrixWorld),nt.direction.transformDirection(N),U++}}}return{setup:b,setupView:T,state:o}}function Bc(c){let t=new S1(c),n=[],o=[],u=[];function m(D){P.camera=D,n.length=0,o.length=0,u.length=0}function y(D){D.isLightProbeGrid?u.push(D):n.push(D)}function b(D){o.push(D)}function T(){t.setup(n),u.sort((D,I)=>D.priority-I.priority||D.id-I.id)}function E(D){t.setupView(n,D)}let P={lightsArray:n,shadowsArray:o,lightProbeGridArray:u,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:m,state:P,setupLights:T,setupLightsView:E,pushLight:y,pushShadow:b}}function b1(c){let t=new WeakMap;function n(u,m=0){let y=t.get(u),b;return y===void 0?(b=new Bc(c),t.set(u,[b])):m>=y.length?(b=new Bc(c),y.push(b)):b=y[m],b}function o(){t=new WeakMap}return{get:n,dispose:o}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,T1=[new lt(1,0,0),new lt(-1,0,0),new lt(0,1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1)],w1=[new lt(0,-1,0),new lt(0,-1,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,-1,0),new lt(0,-1,0)],zc=new Se,Tr=new lt,V0=new lt;function R1(c,t,n){let o=new bi,u=new $t,m=new $t,y=new Pe,b=new Ea,T=new Ta,E={},P=n.maxTextureSize,D={[wi]:mn,[mn]:wi,[xn]:xn},I=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:A1,fragmentShader:E1}),L=I.clone();L.defines.HORIZONTAL_PASS=1;let G=new _n;G.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let X=new Oe(G,I),U=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let N=this.type;this.render=function(K,O,Y){if(U.enabled===!1||U.autoUpdate===!1&&U.needsUpdate===!1||K.length===0)return;this.type===Ll&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let ht=c.getRenderTarget(),rt=c.getActiveCubeFace(),H=c.getActiveMipmapLevel(),J=c.state;J.setBlending(hi),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let C=N!==this.type;C&&O.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(mt=>mt.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,mt=K.length;j<mt;j++){let dt=K[j],et=dt.shadow;if(et===void 0){jt("WebGLShadowMap:",dt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;u.copy(et.mapSize);let Ct=et.getFrameExtents();u.multiply(Ct),m.copy(et.mapSize),(u.x>P||u.y>P)&&(u.x>P&&(m.x=Math.floor(P/Ct.x),u.x=m.x*Ct.x,et.mapSize.x=m.x),u.y>P&&(m.y=Math.floor(P/Ct.y),u.y=m.y*Ct.y,et.mapSize.y=m.y));let gt=c.state.buffers.depth.getReversed();if(et.camera._reversedDepth=gt,et.map===null||C===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===As){if(dt.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new Ue(u.x,u.y,{format:Ri,type:Qe,minFilter:pn,magFilter:pn,generateMipmaps:!1}),et.map.texture.name=dt.name+".shadowMap",et.map.depthTexture=new ci(u.x,u.y,Pn),et.map.depthTexture.name=dt.name+".shadowMapDepth",et.map.depthTexture.format=ai,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=en,et.map.depthTexture.magFilter=en}else dt.isPointLight?(et.map=new Rr(u.x),et.map.depthTexture=new rr(u.x,Bn)):(et.map=new Ue(u.x,u.y),et.map.depthTexture=new ci(u.x,u.y,Bn)),et.map.depthTexture.name=dt.name+".shadowMap",et.map.depthTexture.format=ai,this.type===fr?(et.map.depthTexture.compareFunction=gt?C0:R0,et.map.depthTexture.minFilter=pn,et.map.depthTexture.magFilter=pn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=en,et.map.depthTexture.magFilter=en);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==u.x||et.map.height!==u.y)&&et.map.setSize(u.x,u.y);let St=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();dt.isPointLight!==!0&&et.updateMatrices(dt,Y);let At=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:Y.layers;for(let Zt=0;Zt<St;Zt++){let ee=et.getCamera(Zt);if(dt.isPointLight){let yt=et.camera,Dt=et.matrix,R=dt.distance||yt.far;R!==yt.far&&(yt.far=R,yt.updateProjectionMatrix()),Tr.setFromMatrixPosition(dt.matrixWorld),yt.position.copy(Tr),V0.copy(yt.position),V0.add(T1[Zt]),yt.up.copy(w1[Zt]),yt.lookAt(V0),yt.updateMatrixWorld(),Dt.makeTranslation(-Tr.x,-Tr.y,-Tr.z),zc.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(zc,yt.coordinateSystem,yt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)c.setRenderTarget(et.map,Zt),c.clear();else{Zt===0&&(c.setRenderTarget(et.map),c.clear());let yt=et.getViewport(Zt);y.set(m.x*yt.x,m.y*yt.y,m.x*yt.z,m.y*yt.w),J.viewport(y)}o=et.getFrustum(Zt),Z(O,Y,ee,dt,At,this.type)}et.isPointLightShadow!==!0&&this.type===As&&V(et,Y),et.needsUpdate=!1}N=this.type,U.needsUpdate=!1,c.setRenderTarget(ht,rt,H)};function V(K,O){let Y=t.update(X);I.defines.VSM_SAMPLES!==K.blurSamples&&(I.defines.VSM_SAMPLES=K.blurSamples,L.defines.VSM_SAMPLES=K.blurSamples,I.needsUpdate=!0,L.needsUpdate=!0),K.mapPass===null?K.mapPass=new Ue(u.x,u.y,{format:Ri,type:Qe}):(K.mapPass.width!==K.map.width||K.mapPass.height!==K.map.height)&&K.mapPass.setSize(K.map.width,K.map.height),I.uniforms.shadow_pass.value=K.map.depthTexture,I.uniforms.resolution.value.set(K.map.width,K.map.height),I.uniforms.radius.value=K.radius,c.setRenderTarget(K.mapPass),c.clear(),c.renderBufferDirect(O,null,Y,I,X,null),L.uniforms.shadow_pass.value=K.mapPass.texture,L.uniforms.resolution.value.set(K.map.width,K.map.height),L.uniforms.radius.value=K.radius,c.setRenderTarget(K.map),c.clear(),c.renderBufferDirect(O,null,Y,L,X,null)}function W(K,O,Y,ht){let rt=null,H=Y.isPointLight===!0?K.customDistanceMaterial:K.customDepthMaterial;if(H!==void 0)rt=H;else if(rt=Y.isPointLight===!0?T:b,c.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let J=rt.uuid,C=O.uuid,j=E[J];j===void 0&&(j={},E[J]=j);let mt=j[C];mt===void 0&&(mt=rt.clone(),j[C]=mt,O.addEventListener("dispose",nt)),rt=mt}if(rt.visible=O.visible,rt.wireframe=O.wireframe,ht===As?rt.side=O.shadowSide!==null?O.shadowSide:O.side:rt.side=O.shadowSide!==null?O.shadowSide:D[O.side],rt.alphaMap=O.alphaMap,rt.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,rt.map=O.map,rt.clipShadows=O.clipShadows,rt.clippingPlanes=O.clippingPlanes,rt.clipIntersection=O.clipIntersection,rt.displacementMap=O.displacementMap,rt.displacementScale=O.displacementScale,rt.displacementBias=O.displacementBias,rt.wireframeLinewidth=O.wireframeLinewidth,rt.linewidth=O.linewidth,Y.isPointLight===!0&&rt.isMeshDistanceMaterial===!0){let J=c.properties.get(rt);J.light=Y}return rt}function Z(K,O,Y,ht,rt,H){if(K.visible===!1)return;if(K.layers.test(rt)&&(K.isMesh||K.isLine||K.isPoints)&&(K.castShadow||K.receiveShadow&&H===As)&&(!K.frustumCulled||K.intersectsFrustum(o))){K.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,K.matrixWorld);let j=t.update(K),mt=K.material;if(Array.isArray(mt)){let dt=j.groups;for(let et=0,Ct=dt.length;et<Ct;et++){let gt=dt[et],St=mt[gt.materialIndex];if(St&&St.visible){let At=W(K,St,ht,H);K.onBeforeShadow(c,K,O,Y,j,At,gt),c.renderBufferDirect(Y,null,j,At,K,gt),K.onAfterShadow(c,K,O,Y,j,At,gt)}}}else if(mt.visible){let dt=W(K,mt,ht,H);K.onBeforeShadow(c,K,O,Y,j,dt,null),c.renderBufferDirect(Y,null,j,dt,K,null),K.onAfterShadow(c,K,O,Y,j,dt,null)}}let C=K.children;for(let j=0,mt=C.length;j<mt;j++)Z(C[j],O,Y,ht,rt,H)}function nt(K){K.target.removeEventListener("dispose",nt);for(let Y in E){let ht=E[Y],rt=K.target.uuid;rt in ht&&(ht[rt].dispose(),delete ht[rt])}}}function C1(c,t){function n(){let st=!1,_t=new Pe,pt=null,Ft=new Pe(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!st&&(c.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){st=Rt},setClear:function(Rt,Lt,Qt,ce,It){It===!0&&(Rt*=ce,Lt*=ce,Qt*=ce),_t.set(Rt,Lt,Qt,ce),Ft.equals(_t)===!1&&(c.clearColor(Rt,Lt,Qt,ce),Ft.copy(_t))},reset:function(){st=!1,pt=null,Ft.set(-1,0,0,0)}}}function o(){let st=!1,_t=!1,pt=null,Ft=null,Rt=null;return{setReversed:function(Lt){if(_t!==Lt){let Qt=t.get("EXT_clip_control");Lt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),_t=Lt;let ce=Rt;Rt=null,this.setClear(ce)}},getReversed:function(){return _t},setTest:function(Lt){Lt?zt(c.DEPTH_TEST):ct(c.DEPTH_TEST)},setMask:function(Lt){pt!==Lt&&!st&&(c.depthMask(Lt),pt=Lt)},setFunc:function(Lt){if(_t&&(Lt=pc[Lt]),Ft!==Lt){switch(Lt){case ha:c.depthFunc(c.NEVER);break;case ua:c.depthFunc(c.ALWAYS);break;case fa:c.depthFunc(c.LESS);break;case hs:c.depthFunc(c.LEQUAL);break;case da:c.depthFunc(c.EQUAL);break;case pa:c.depthFunc(c.GEQUAL);break;case ma:c.depthFunc(c.GREATER);break;case ga:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}Ft=Lt}},setLocked:function(Lt){st=Lt},setClear:function(Lt){Rt!==Lt&&(Rt=Lt,_t&&(Lt=1-Lt),c.clearDepth(Lt))},reset:function(){st=!1,pt=null,Ft=null,Rt=null,_t=!1}}}function u(){let st=!1,_t=null,pt=null,Ft=null,Rt=null,Lt=null,Qt=null,ce=null,It=null;return{setTest:function(Jt){st||(Jt?zt(c.STENCIL_TEST):ct(c.STENCIL_TEST))},setMask:function(Jt){_t!==Jt&&!st&&(c.stencilMask(Jt),_t=Jt)},setFunc:function(Jt,le,kt){(pt!==Jt||Ft!==le||Rt!==kt)&&(c.stencilFunc(Jt,le,kt),pt=Jt,Ft=le,Rt=kt)},setOp:function(Jt,le,kt){(Lt!==Jt||Qt!==le||ce!==kt)&&(c.stencilOp(Jt,le,kt),Lt=Jt,Qt=le,ce=kt)},setLocked:function(Jt){st=Jt},setClear:function(Jt){It!==Jt&&(c.clearStencil(Jt),It=Jt)},reset:function(){st=!1,_t=null,pt=null,Ft=null,Rt=null,Lt=null,Qt=null,ce=null,It=null}}}let m=new n,y=new o,b=new u,T={},E=new WeakMap,P={},D={},I={},L=new WeakMap,G=[],X=null,U=!1,N=null,V=null,W=null,Z=null,nt=null,K=null,O=null,Y=new qt(0,0,0),ht=0,rt=!1,H=null,J=null,C=null,j=null,mt=null,dt=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,Ct=0,gt=c.getParameter(c.VERSION);gt.indexOf("WebGL")!==-1?(Ct=parseFloat(/^WebGL (\d)/.exec(gt)[1]),et=Ct>=1):gt.indexOf("OpenGL ES")!==-1&&(Ct=parseFloat(/^OpenGL ES (\d)/.exec(gt)[1]),et=Ct>=2);let St=null,At={},Zt=c.getParameter(c.SCISSOR_BOX),ee=c.getParameter(c.VIEWPORT),yt=new Pe().fromArray(Zt),Dt=new Pe().fromArray(ee);function R(st,_t,pt,Ft){let Rt=new Uint8Array(4),Lt=c.createTexture();c.bindTexture(st,Lt),c.texParameteri(st,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(st,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let Qt=0;Qt<pt;Qt++)st===c.TEXTURE_3D||st===c.TEXTURE_2D_ARRAY?c.texImage3D(_t,0,c.RGBA,1,1,Ft,0,c.RGBA,c.UNSIGNED_BYTE,Rt):c.texImage2D(_t+Qt,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,Rt);return Lt}let Pt={};Pt[c.TEXTURE_2D]=R(c.TEXTURE_2D,c.TEXTURE_2D,1),Pt[c.TEXTURE_CUBE_MAP]=R(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[c.TEXTURE_2D_ARRAY]=R(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),Pt[c.TEXTURE_3D]=R(c.TEXTURE_3D,c.TEXTURE_3D,1,1),m.setClear(0,0,0,1),y.setClear(1),b.setClear(0),zt(c.DEPTH_TEST),y.setFunc(hs),nn(!1),Te(m0),zt(c.CULL_FACE),Ze(hi);function zt(st){P[st]!==!0&&(c.enable(st),P[st]=!0)}function ct(st){P[st]!==!1&&(c.disable(st),P[st]=!1)}function Vt(st,_t){return I[st]!==_t?(c.bindFramebuffer(st,_t),I[st]=_t,st===c.DRAW_FRAMEBUFFER&&(I[c.FRAMEBUFFER]=_t),st===c.FRAMEBUFFER&&(I[c.DRAW_FRAMEBUFFER]=_t),!0):!1}function Xt(st,_t){let pt=G,Ft=!1;if(st){pt=L.get(_t),pt===void 0&&(pt=[],L.set(_t,pt));let Rt=st.textures;if(pt.length!==Rt.length||pt[0]!==c.COLOR_ATTACHMENT0){for(let Lt=0,Qt=Rt.length;Lt<Qt;Lt++)pt[Lt]=c.COLOR_ATTACHMENT0+Lt;pt.length=Rt.length,Ft=!0}}else pt[0]!==c.BACK&&(pt[0]=c.BACK,Ft=!0);Ft&&c.drawBuffers(pt)}function Me(st){return X!==st?(c.useProgram(st),X=st,!0):!1}let ye={[Bi]:c.FUNC_ADD,[Dl]:c.FUNC_SUBTRACT,[Ul]:c.FUNC_REVERSE_SUBTRACT};ye[Ol]=c.MIN,ye[Bl]=c.MAX;let oe={[zl]:c.ZERO,[Hl]:c.ONE,[Vl]:c.SRC_COLOR,[_0]:c.SRC_ALPHA,[Zl]:c.SRC_ALPHA_SATURATE,[Xl]:c.DST_COLOR,[ql]:c.DST_ALPHA,[Gl]:c.ONE_MINUS_SRC_COLOR,[x0]:c.ONE_MINUS_SRC_ALPHA,[Yl]:c.ONE_MINUS_DST_COLOR,[Wl]:c.ONE_MINUS_DST_ALPHA,[Ql]:c.CONSTANT_COLOR,[Jl]:c.ONE_MINUS_CONSTANT_COLOR,[$l]:c.CONSTANT_ALPHA,[Kl]:c.ONE_MINUS_CONSTANT_ALPHA};function Ze(st,_t,pt,Ft,Rt,Lt,Qt,ce,It,Jt){if(st===hi){U===!0&&(ct(c.BLEND),U=!1);return}if(U===!1&&(zt(c.BLEND),U=!0),st!==Nl){if(st!==N||Jt!==rt){if((V!==Bi||nt!==Bi)&&(c.blendEquation(c.FUNC_ADD),V=Bi,nt=Bi),Jt)switch(st){case Es:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Oi:c.blendFunc(c.ONE,c.ONE);break;case g0:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case M0:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:re("WebGLState: Invalid blending: ",st);break}else switch(st){case Es:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Oi:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case g0:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case M0:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",st);break}W=null,Z=null,K=null,O=null,Y.set(0,0,0),ht=0,N=st,rt=Jt}return}Rt=Rt||_t,Lt=Lt||pt,Qt=Qt||Ft,(_t!==V||Rt!==nt)&&(c.blendEquationSeparate(ye[_t],ye[Rt]),V=_t,nt=Rt),(pt!==W||Ft!==Z||Lt!==K||Qt!==O)&&(c.blendFuncSeparate(oe[pt],oe[Ft],oe[Lt],oe[Qt]),W=pt,Z=Ft,K=Lt,O=Qt),(ce.equals(Y)===!1||It!==ht)&&(c.blendColor(ce.r,ce.g,ce.b,It),Y.copy(ce),ht=It),N=st,rt=!1}function ze(st,_t){st.side===xn?ct(c.CULL_FACE):zt(c.CULL_FACE);let pt=st.side===mn;_t&&(pt=!pt),nn(pt),st.blending===Es&&st.transparent===!1?Ze(hi):Ze(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),y.setFunc(st.depthFunc),y.setTest(st.depthTest),y.setMask(st.depthWrite),m.setMask(st.colorWrite);let Ft=st.stencilWrite;b.setTest(Ft),Ft&&(b.setMask(st.stencilWriteMask),b.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),b.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),He(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?zt(c.SAMPLE_ALPHA_TO_COVERAGE):ct(c.SAMPLE_ALPHA_TO_COVERAGE)}function nn(st){H!==st&&(st?c.frontFace(c.CW):c.frontFace(c.CCW),H=st)}function Te(st){st!==Fl?(zt(c.CULL_FACE),st!==J&&(st===m0?c.cullFace(c.BACK):st===kl?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):ct(c.CULL_FACE),J=st}function Tn(st){st!==C&&(et&&c.lineWidth(st),C=st)}function He(st,_t,pt){st?(zt(c.POLYGON_OFFSET_FILL),(j!==_t||mt!==pt)&&(j=_t,mt=pt,y.getReversed()&&(_t=-_t,pt=-pt),c.polygonOffset(_t,pt))):ct(c.POLYGON_OFFSET_FILL)}function Mn(st){st?zt(c.SCISSOR_TEST):ct(c.SCISSOR_TEST)}function sn(st){st===void 0&&(st=c.TEXTURE0+dt-1),St!==st&&(c.activeTexture(st),St=st)}function fn(st,_t,pt){pt===void 0&&(St===null?pt=c.TEXTURE0+dt-1:pt=St);let Ft=At[pt];Ft===void 0&&(Ft={type:void 0,texture:void 0},At[pt]=Ft),(Ft.type!==st||Ft.texture!==_t)&&(St!==pt&&(c.activeTexture(pt),St=pt),c.bindTexture(st,_t||Pt[st]),Ft.type=st,Ft.texture=_t)}function ot(){let st=At[St];st!==void 0&&st.type!==void 0&&(c.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function an(){try{c.compressedTexImage2D(...arguments)}catch(st){re("WebGLState:",st)}}function Ee(){try{c.compressedTexImage3D(...arguments)}catch(st){re("WebGLState:",st)}}function _e(){try{c.texSubImage2D(...arguments)}catch(st){re("WebGLState:",st)}}function Ut(){try{c.texSubImage3D(...arguments)}catch(st){re("WebGLState:",st)}}function Ve(){try{c.compressedTexSubImage2D(...arguments)}catch(st){re("WebGLState:",st)}}function Kt(){try{c.compressedTexSubImage3D(...arguments)}catch(st){re("WebGLState:",st)}}function ne(){try{c.texStorage2D(...arguments)}catch(st){re("WebGLState:",st)}}function Q(){try{c.texStorage3D(...arguments)}catch(st){re("WebGLState:",st)}}function z(){try{c.texImage2D(...arguments)}catch(st){re("WebGLState:",st)}}function ut(){try{c.texImage3D(...arguments)}catch(st){re("WebGLState:",st)}}function Et(st){return D[st]!==void 0?D[st]:c.getParameter(st)}function vt(st,_t){D[st]!==_t&&(c.pixelStorei(st,_t),D[st]=_t)}function Tt(st){yt.equals(st)===!1&&(c.scissor(st.x,st.y,st.z,st.w),yt.copy(st))}function Nt(st){Dt.equals(st)===!1&&(c.viewport(st.x,st.y,st.z,st.w),Dt.copy(st))}function Mt(st,_t){let pt=E.get(_t);pt===void 0&&(pt=new WeakMap,E.set(_t,pt));let Ft=pt.get(st);Ft===void 0&&(Ft=c.getUniformBlockIndex(_t,st.name),c.uniformBlockBinding(_t,Ft,Ft),pt.set(st,Ft))}function xt(st,_t,pt){let Rt=E.get(_t).get(st);T[Rt]!==pt&&(c.bindBufferBase(c.UNIFORM_BUFFER,Rt,pt),T[Rt]=pt)}function wt(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),y.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),c.pixelStorei(c.PACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,c.BROWSER_DEFAULT_WEBGL),c.pixelStorei(c.PACK_ROW_LENGTH,0),c.pixelStorei(c.PACK_SKIP_PIXELS,0),c.pixelStorei(c.PACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_ROW_LENGTH,0),c.pixelStorei(c.UNPACK_IMAGE_HEIGHT,0),c.pixelStorei(c.UNPACK_SKIP_PIXELS,0),c.pixelStorei(c.UNPACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_SKIP_IMAGES,0),P={},D={},St=null,At={},I={},T={},L=new WeakMap,G=[],X=null,U=!1,N=null,V=null,W=null,Z=null,nt=null,K=null,O=null,Y=new qt(0,0,0),ht=0,rt=!1,H=null,J=null,C=null,j=null,mt=null,yt.set(0,0,c.canvas.width,c.canvas.height),Dt.set(0,0,c.canvas.width,c.canvas.height),m.reset(),y.reset(),b.reset()}return{buffers:{color:m,depth:y,stencil:b},enable:zt,disable:ct,bindFramebuffer:Vt,drawBuffers:Xt,useProgram:Me,setBlending:Ze,setMaterial:ze,setFlipSided:nn,setCullFace:Te,setLineWidth:Tn,setPolygonOffset:He,setScissorTest:Mn,activeTexture:sn,bindTexture:fn,unbindTexture:ot,compressedTexImage2D:an,compressedTexImage3D:Ee,texImage2D:z,texImage3D:ut,pixelStorei:vt,getParameter:Et,updateUBOMapping:Mt,uniformBlockBinding:xt,texStorage2D:ne,texStorage3D:Q,texSubImage2D:_e,texSubImage3D:Ut,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Kt,scissor:Tt,viewport:Nt,reset:wt}}function P1(c,t,n,o,u,m,y){let b=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,T=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new $t,P=new WeakMap,D=new Set,I,L=new WeakMap,G=new Set,X=new FinalizationRegistry(Q=>G.delete(Q)),U=!1;try{U=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(Q,z){return U?new OffscreenCanvas(Q,z):fs("canvas")}function V(Q,z,ut){let Et=1,vt=ne(Q);if((vt.width>ut||vt.height>ut)&&(Et=ut/Math.max(vt.width,vt.height)),Et<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let Tt=Math.floor(Et*vt.width),Nt=Math.floor(Et*vt.height);I===void 0&&(I=N(Tt,Nt));let Mt=z?N(Tt,Nt):I;return Mt.width=Tt,Mt.height=Nt,Mt.getContext("2d").drawImage(Q,0,0,Tt,Nt),jt("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Tt+"x"+Nt+")."),Mt}else return"data"in Q&&jt("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),Q;return Q}function W(Q){return Q.generateMipmaps}function Z(Q){c.generateMipmap(Q)}function nt(Q){return Q.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?c.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function K(Q,z,ut,Et,vt,Tt=!1){if(Q!==null){if(c[Q]!==void 0)return c[Q];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let Nt;Et&&(Nt=t.get("EXT_texture_norm16"),Nt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=z;if(z===c.RED&&(ut===c.FLOAT&&(Mt=c.R32F),ut===c.HALF_FLOAT&&(Mt=c.R16F),ut===c.UNSIGNED_BYTE&&(Mt=c.R8),ut===c.UNSIGNED_SHORT&&Nt&&(Mt=Nt.R16_EXT),ut===c.SHORT&&Nt&&(Mt=Nt.R16_SNORM_EXT)),z===c.RED_INTEGER&&(ut===c.UNSIGNED_BYTE&&(Mt=c.R8UI),ut===c.UNSIGNED_SHORT&&(Mt=c.R16UI),ut===c.UNSIGNED_INT&&(Mt=c.R32UI),ut===c.BYTE&&(Mt=c.R8I),ut===c.SHORT&&(Mt=c.R16I),ut===c.INT&&(Mt=c.R32I)),z===c.RG&&(ut===c.FLOAT&&(Mt=c.RG32F),ut===c.HALF_FLOAT&&(Mt=c.RG16F),ut===c.UNSIGNED_BYTE&&(Mt=c.RG8),ut===c.UNSIGNED_SHORT&&Nt&&(Mt=Nt.RG16_EXT),ut===c.SHORT&&Nt&&(Mt=Nt.RG16_SNORM_EXT)),z===c.RG_INTEGER&&(ut===c.UNSIGNED_BYTE&&(Mt=c.RG8UI),ut===c.UNSIGNED_SHORT&&(Mt=c.RG16UI),ut===c.UNSIGNED_INT&&(Mt=c.RG32UI),ut===c.BYTE&&(Mt=c.RG8I),ut===c.SHORT&&(Mt=c.RG16I),ut===c.INT&&(Mt=c.RG32I)),z===c.RGB_INTEGER&&(ut===c.UNSIGNED_BYTE&&(Mt=c.RGB8UI),ut===c.UNSIGNED_SHORT&&(Mt=c.RGB16UI),ut===c.UNSIGNED_INT&&(Mt=c.RGB32UI),ut===c.BYTE&&(Mt=c.RGB8I),ut===c.SHORT&&(Mt=c.RGB16I),ut===c.INT&&(Mt=c.RGB32I)),z===c.RGBA_INTEGER&&(ut===c.UNSIGNED_BYTE&&(Mt=c.RGBA8UI),ut===c.UNSIGNED_SHORT&&(Mt=c.RGBA16UI),ut===c.UNSIGNED_INT&&(Mt=c.RGBA32UI),ut===c.BYTE&&(Mt=c.RGBA8I),ut===c.SHORT&&(Mt=c.RGBA16I),ut===c.INT&&(Mt=c.RGBA32I)),z===c.RGB&&(ut===c.UNSIGNED_SHORT&&Nt&&(Mt=Nt.RGB16_EXT),ut===c.SHORT&&Nt&&(Mt=Nt.RGB16_SNORM_EXT),ut===c.UNSIGNED_INT_5_9_9_9_REV&&(Mt=c.RGB9_E5),ut===c.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=c.R11F_G11F_B10F)),z===c.RGBA){let xt=Tt?Qs:fe.getTransfer(vt);ut===c.FLOAT&&(Mt=c.RGBA32F),ut===c.HALF_FLOAT&&(Mt=c.RGBA16F),ut===c.UNSIGNED_BYTE&&(Mt=xt===xe?c.SRGB8_ALPHA8:c.RGBA8),ut===c.UNSIGNED_SHORT&&Nt&&(Mt=Nt.RGBA16_EXT),ut===c.SHORT&&Nt&&(Mt=Nt.RGBA16_SNORM_EXT),ut===c.UNSIGNED_SHORT_4_4_4_4&&(Mt=c.RGBA4),ut===c.UNSIGNED_SHORT_5_5_5_1&&(Mt=c.RGB5_A1)}return(Mt===c.R16F||Mt===c.R32F||Mt===c.RG16F||Mt===c.RG32F||Mt===c.RGBA16F||Mt===c.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function O(Q,z){let ut;return Q?z===null||z===Bn||z===Vi?ut=c.DEPTH24_STENCIL8:z===Pn?ut=c.DEPTH32F_STENCIL8:z===ws&&(ut=c.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Bn||z===Vi?ut=c.DEPTH_COMPONENT24:z===Pn?ut=c.DEPTH_COMPONENT32F:z===ws&&(ut=c.DEPTH_COMPONENT16),ut}function Y(Q,z){return W(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==en&&Q.minFilter!==pn?Math.log2(Math.max(z.width,z.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?z.mipmaps.length:1}function ht(Q){let z=new WeakRef(Q);o.get(Q).__ref=z,G.add(z),X.register(Q,z,z)}function rt(Q){let z=o.get(Q).__ref;z!==void 0&&(G.delete(z),X.unregister(z))}function H(Q){C(Q.target)}function J(Q){j(Q.target)}function C(Q){Q.removeEventListener("dispose",H),rt(Q),dt(Q),Q.isVideoTexture&&P.delete(Q),Q.isHTMLTexture&&D.delete(Q)}function j(Q){Q.removeEventListener("dispose",J),rt(Q),Ct(Q)}function mt(){for(let Q of G){let z=Q.deref();z!==void 0&&(z.isRenderTarget===!0?j(z):C(z))}G.clear(),D.clear()}function dt(Q){let z=o.get(Q);if(z.__webglInit===void 0)return;let ut=Q.source,Et=L.get(ut);if(Et){let vt=Et[z.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&et(Q),Object.keys(Et).length===0&&L.delete(ut)}o.remove(Q)}function et(Q){let z=o.get(Q);c.deleteTexture(z.__webglTexture);let ut=Q.source,Et=L.get(ut);delete Et[z.__cacheKey],y.memory.textures--}function Ct(Q){let z=o.get(Q);z.__depthDisposeCallback&&z.__depthDisposeCallback();let ut=Q.depthTexture;if(ut&&ut.renderTarget===Q&&C(ut),Q.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(z.__webglFramebuffer[vt]))for(let Tt=0;Tt<z.__webglFramebuffer[vt].length;Tt++)c.deleteFramebuffer(z.__webglFramebuffer[vt][Tt]);else c.deleteFramebuffer(z.__webglFramebuffer[vt]);z.__webglDepthbuffer&&c.deleteRenderbuffer(z.__webglDepthbuffer[vt])}else{if(Array.isArray(z.__webglFramebuffer))for(let vt=0;vt<z.__webglFramebuffer.length;vt++)c.deleteFramebuffer(z.__webglFramebuffer[vt]);else c.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&c.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&c.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let vt=0;vt<z.__webglColorRenderbuffer.length;vt++)z.__webglColorRenderbuffer[vt]&&c.deleteRenderbuffer(z.__webglColorRenderbuffer[vt]);z.__webglDepthRenderbuffer&&c.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let Et=Q.textures;for(let vt=0,Tt=Et.length;vt<Tt;vt++){let Nt=o.get(Et[vt]);Nt.__webglTexture&&(c.deleteTexture(Nt.__webglTexture),y.memory.textures--),o.remove(Et[vt])}o.remove(Q)}let gt=0;function St(){gt=0}function At(){return gt}function Zt(Q){gt=Q}function ee(){let Q=gt;return Q>=u.maxTextures&&jt("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+u.maxTextures),gt+=1,Q}function yt(Q){let z=[];return z.push(Q.wrapS),z.push(Q.wrapT),z.push(Q.wrapR||0),z.push(Q.magFilter),z.push(Q.minFilter),z.push(Q.anisotropy),z.push(Q.internalFormat),z.push(Q.format),z.push(Q.type),z.push(Q.generateMipmaps),z.push(Q.mipmapsAutoUpdate),z.push(Q.premultiplyAlpha),z.push(Q.flipY),z.push(Q.unpackAlignment),z.push(Q.colorSpace),z.join()}function Dt(Q,z){let ut=o.get(Q);if(Q.isVideoTexture&&Ve(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&ut.__version!==Q.version){let Et=Q.image;if(Et===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(ut,Q,z);return}}else Q.isExternalTexture&&(ut.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);n.bindTexture(c.TEXTURE_2D,ut.__webglTexture,c.TEXTURE0+z)}function R(Q,z){let ut=o.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ut.__version!==Q.version){ze(ut,Q,z);return}else Q.isExternalTexture&&(ut.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);n.bindTexture(c.TEXTURE_2D_ARRAY,ut.__webglTexture,c.TEXTURE0+z)}function Pt(Q,z){let ut=o.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ut.__version!==Q.version){ze(ut,Q,z);return}n.bindTexture(c.TEXTURE_3D,ut.__webglTexture,c.TEXTURE0+z)}function zt(Q,z){let ut=o.get(Q);if(Q.version>0&&ut.__version!==Q.version){nn(ut,Q,z);return}n.bindTexture(c.TEXTURE_CUBE_MAP,ut.__webglTexture,c.TEXTURE0+z)}let ct={[Ma]:c.REPEAT,[Wn]:c.CLAMP_TO_EDGE,[_a]:c.MIRRORED_REPEAT},Vt={[en]:c.NEAREST,[ec]:c.NEAREST_MIPMAP_NEAREST,[xr]:c.NEAREST_MIPMAP_LINEAR,[pn]:c.LINEAR,[Va]:c.LINEAR_MIPMAP_NEAREST,[ui]:c.LINEAR_MIPMAP_LINEAR},Xt={[rc]:c.NEVER,[P0]:c.ALWAYS,[ac]:c.LESS,[R0]:c.LEQUAL,[oc]:c.EQUAL,[C0]:c.GEQUAL,[lc]:c.GREATER,[cc]:c.NOTEQUAL};function Me(Q,z){if(z.type===Pn&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===pn||z.magFilter===Va||z.magFilter===xr||z.magFilter===ui||z.minFilter===pn||z.minFilter===Va||z.minFilter===xr||z.minFilter===ui)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),c.texParameteri(Q,c.TEXTURE_WRAP_S,ct[z.wrapS]),c.texParameteri(Q,c.TEXTURE_WRAP_T,ct[z.wrapT]),(Q===c.TEXTURE_3D||Q===c.TEXTURE_2D_ARRAY)&&c.texParameteri(Q,c.TEXTURE_WRAP_R,ct[z.wrapR]),c.texParameteri(Q,c.TEXTURE_MAG_FILTER,Vt[z.magFilter]),c.texParameteri(Q,c.TEXTURE_MIN_FILTER,Vt[z.minFilter]),z.compareFunction&&(c.texParameteri(Q,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(Q,c.TEXTURE_COMPARE_FUNC,Xt[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===en||z.minFilter!==xr&&z.minFilter!==ui||z.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||o.get(z).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");c.texParameterf(Q,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,u.getMaxAnisotropy())),o.get(z).__currentAnisotropy=z.anisotropy}}}function ye(Q,z){let ut=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,z.addEventListener("dispose",H),ht(z));let Et=z.source,vt=L.get(Et);vt===void 0&&(vt={},L.set(Et,vt));let Tt=yt(z);if(Tt!==Q.__cacheKey){vt[Tt]===void 0&&(vt[Tt]={texture:c.createTexture(),usedTimes:0},y.memory.textures++,ut=!0),vt[Tt].usedTimes++;let Nt=vt[Q.__cacheKey];Nt!==void 0&&(vt[Q.__cacheKey].usedTimes--,Nt.usedTimes===0&&et(z)),Q.__cacheKey=Tt,Q.__webglTexture=vt[Tt].texture}return ut}function oe(Q,z,ut){return Math.floor(Math.floor(Q/ut)/z)}function Ze(Q,z,ut,Et){let Tt=Q.updateRanges;if(Tt.length===0)n.texSubImage2D(c.TEXTURE_2D,0,0,0,z.width,z.height,ut,Et,z.data);else{Tt.sort((st,_t)=>st.start-_t.start);let Nt=0;for(let st=1;st<Tt.length;st++){let _t=Tt[Nt],pt=Tt[st],Ft=_t.start+_t.count,Rt=oe(pt.start,z.width,4),Lt=oe(_t.start,z.width,4);pt.start<=Ft+1&&Rt===Lt&&oe(pt.start+pt.count-1,z.width,4)===Rt?_t.count=Math.max(_t.count,pt.start+pt.count-_t.start):(++Nt,Tt[Nt]=pt)}Tt.length=Nt+1;let Mt=n.getParameter(c.UNPACK_ROW_LENGTH),xt=n.getParameter(c.UNPACK_SKIP_PIXELS),wt=n.getParameter(c.UNPACK_SKIP_ROWS);n.pixelStorei(c.UNPACK_ROW_LENGTH,z.width);for(let st=0,_t=Tt.length;st<_t;st++){let pt=Tt[st],Ft=Math.floor(pt.start/4),Rt=Math.ceil(pt.count/4),Lt=Ft%z.width,Qt=Math.floor(Ft/z.width),ce=Rt,It=1;n.pixelStorei(c.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(c.UNPACK_SKIP_ROWS,Qt),n.texSubImage2D(c.TEXTURE_2D,0,Lt,Qt,ce,It,ut,Et,z.data)}Q.clearUpdateRanges(),n.pixelStorei(c.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(c.UNPACK_SKIP_PIXELS,xt),n.pixelStorei(c.UNPACK_SKIP_ROWS,wt)}}function ze(Q,z,ut){let Et=c.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(Et=c.TEXTURE_2D_ARRAY),z.isData3DTexture&&(Et=c.TEXTURE_3D);let vt=ye(Q,z),Tt=z.source;n.bindTexture(Et,Q.__webglTexture,c.TEXTURE0+ut);let Nt=o.get(Tt);if(Tt.version!==Nt.__version||vt===!0){if(n.activeTexture(c.TEXTURE0+ut),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let It=fe.getPrimaries(fe.workingColorSpace),Jt=z.colorSpace===di?null:fe.getPrimaries(z.colorSpace),le=z.colorSpace===di||It===Jt?c.NONE:c.BROWSER_DEFAULT_WEBGL;n.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}n.pixelStorei(c.UNPACK_ALIGNMENT,z.unpackAlignment);let xt=V(z.image,!1,u.maxTextureSize);xt=Kt(z,xt);let wt=m.convert(z.format,z.colorSpace),st=m.convert(z.type),_t=K(z.internalFormat,wt,st,z.normalized,z.colorSpace,z.isVideoTexture);Me(Et,z);let pt,Ft=z.mipmaps,Rt=z.isVideoTexture!==!0,Lt=Nt.__version===void 0||vt===!0,Qt=Tt.dataReady,ce=Y(z,xt);if(z.isDepthTexture)_t=O(z.format===fi,z.type),Lt&&(Rt?n.texStorage2D(c.TEXTURE_2D,1,_t,xt.width,xt.height):n.texImage2D(c.TEXTURE_2D,0,_t,xt.width,xt.height,0,wt,st,null));else if(z.isDataTexture)if(Ft.length>0){Rt&&Lt&&n.texStorage2D(c.TEXTURE_2D,ce,_t,Ft[0].width,Ft[0].height);for(let It=0,Jt=Ft.length;It<Jt;It++)pt=Ft[It],Rt?Qt&&n.texSubImage2D(c.TEXTURE_2D,It,0,0,pt.width,pt.height,wt,st,pt.data):n.texImage2D(c.TEXTURE_2D,It,_t,pt.width,pt.height,0,wt,st,pt.data);z.generateMipmaps=!1}else Rt?(Lt&&n.texStorage2D(c.TEXTURE_2D,ce,_t,xt.width,xt.height),Qt&&Ze(z,xt,wt,st)):n.texImage2D(c.TEXTURE_2D,0,_t,xt.width,xt.height,0,wt,st,xt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Rt&&Lt&&n.texStorage3D(c.TEXTURE_2D_ARRAY,ce,_t,Ft[0].width,Ft[0].height,xt.depth);for(let It=0,Jt=Ft.length;It<Jt;It++)if(pt=Ft[It],z.format!==zn)if(wt!==null)if(Rt){if(Qt)if(z.layerUpdates.size>0){let le=z0(pt.width,pt.height,z.format,z.type);for(let kt of z.layerUpdates){let ve=pt.data.subarray(kt*le/pt.data.BYTES_PER_ELEMENT,(kt+1)*le/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,It,0,0,kt,pt.width,pt.height,1,wt,ve)}}else n.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,It,0,0,0,pt.width,pt.height,xt.depth,wt,pt.data)}else n.compressedTexImage3D(c.TEXTURE_2D_ARRAY,It,_t,pt.width,pt.height,xt.depth,0,pt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Qt&&n.texSubImage3D(c.TEXTURE_2D_ARRAY,It,0,0,0,pt.width,pt.height,xt.depth,wt,st,pt.data):n.texImage3D(c.TEXTURE_2D_ARRAY,It,_t,pt.width,pt.height,xt.depth,0,wt,st,pt.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{Rt&&Lt&&n.texStorage2D(c.TEXTURE_2D,ce,_t,Ft[0].width,Ft[0].height);for(let It=0,Jt=Ft.length;It<Jt;It++)pt=Ft[It],z.format!==zn?wt!==null?Rt?Qt&&n.compressedTexSubImage2D(c.TEXTURE_2D,It,0,0,pt.width,pt.height,wt,pt.data):n.compressedTexImage2D(c.TEXTURE_2D,It,_t,pt.width,pt.height,0,pt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Qt&&n.texSubImage2D(c.TEXTURE_2D,It,0,0,pt.width,pt.height,wt,st,pt.data):n.texImage2D(c.TEXTURE_2D,It,_t,pt.width,pt.height,0,wt,st,pt.data)}else if(z.isDataArrayTexture)if(Rt){if(Lt&&n.texStorage3D(c.TEXTURE_2D_ARRAY,ce,_t,xt.width,xt.height,xt.depth),Qt)if(z.layerUpdates.size>0){let It=z0(xt.width,xt.height,z.format,z.type);for(let Jt of z.layerUpdates){let le=xt.data.subarray(Jt*It/xt.data.BYTES_PER_ELEMENT,(Jt+1)*It/xt.data.BYTES_PER_ELEMENT);n.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,Jt,xt.width,xt.height,1,wt,st,le)}z.clearLayerUpdates()}else n.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,wt,st,xt.data)}else n.texImage3D(c.TEXTURE_2D_ARRAY,0,_t,xt.width,xt.height,xt.depth,0,wt,st,xt.data);else if(z.isData3DTexture)Rt?(Lt&&n.texStorage3D(c.TEXTURE_3D,ce,_t,xt.width,xt.height,xt.depth),Qt&&n.texSubImage3D(c.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,wt,st,xt.data)):n.texImage3D(c.TEXTURE_3D,0,_t,xt.width,xt.height,xt.depth,0,wt,st,xt.data);else if(z.isFramebufferTexture){if(Lt)if(Rt)n.texStorage2D(c.TEXTURE_2D,ce,_t,xt.width,xt.height);else{let It=xt.width,Jt=xt.height;for(let le=0;le<ce;le++)n.texImage2D(c.TEXTURE_2D,le,_t,It,Jt,0,wt,st,null),It>>=1,Jt>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in c){let It=c.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),xt.parentNode!==It){It.appendChild(xt),D.add(z),It.onpaint=Jt=>{let le=Jt.changedElements;for(let kt of D)le.includes(kt.image)&&(kt.needsUpdate=!0)},It.requestPaint();return}if(c.texElementImage2D.length===3)c.texElementImage2D(c.TEXTURE_2D,c.RGBA8,xt);else{let le=c.RGBA,kt=c.RGBA,ve=c.UNSIGNED_BYTE;c.texElementImage2D(c.TEXTURE_2D,0,le,kt,ve,xt)}c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Rt&&Lt){let It=ne(Ft[0]);n.texStorage2D(c.TEXTURE_2D,ce,_t,It.width,It.height)}for(let It=0,Jt=Ft.length;It<Jt;It++)pt=Ft[It],Rt?Qt&&n.texSubImage2D(c.TEXTURE_2D,It,0,0,wt,st,pt):n.texImage2D(c.TEXTURE_2D,It,_t,wt,st,pt);z.generateMipmaps=!1}else if(Rt){if(Lt){let It=ne(xt);n.texStorage2D(c.TEXTURE_2D,ce,_t,It.width,It.height)}Qt&&n.texSubImage2D(c.TEXTURE_2D,0,0,0,wt,st,xt)}else n.texImage2D(c.TEXTURE_2D,0,_t,wt,st,xt);W(z)&&z.mipmapsAutoUpdate===!0&&Z(Et),Nt.__version=Tt.version,z.onUpdate&&z.onUpdate(z)}Q.__version=z.version}function nn(Q,z,ut){if(z.image.length!==6)return;let Et=ye(Q,z),vt=z.source;n.bindTexture(c.TEXTURE_CUBE_MAP,Q.__webglTexture,c.TEXTURE0+ut);let Tt=o.get(vt);if(vt.version!==Tt.__version||Et===!0){n.activeTexture(c.TEXTURE0+ut);let Nt=fe.getPrimaries(fe.workingColorSpace),Mt=z.colorSpace===di?null:fe.getPrimaries(z.colorSpace),xt=z.colorSpace===di||Nt===Mt?c.NONE:c.BROWSER_DEFAULT_WEBGL;n.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(c.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let wt=z.isCompressedTexture||z.image[0].isCompressedTexture,st=z.image[0]&&z.image[0].isDataTexture,_t=[];for(let kt=0;kt<6;kt++)!wt&&!st?_t[kt]=V(z.image[kt],!0,u.maxCubemapSize):_t[kt]=st?z.image[kt].image:z.image[kt],_t[kt]=Kt(z,_t[kt]);let pt=_t[0],Ft=m.convert(z.format,z.colorSpace),Rt=m.convert(z.type),Lt=K(z.internalFormat,Ft,Rt,z.normalized,z.colorSpace),Qt=z.isVideoTexture!==!0,ce=Tt.__version===void 0||Et===!0,It=vt.dataReady,Jt=Y(z,pt);Me(c.TEXTURE_CUBE_MAP,z);let le;if(z.isDepthTexture){if(Lt=O(z.format===fi,z.type),ce)if(Qt)n.texStorage2D(c.TEXTURE_CUBE_MAP,1,Lt,pt.width,pt.height);else for(let kt=0;kt<6;kt++)n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,pt.width,pt.height,0,Ft,Rt,null)}else if(wt){Qt&&ce&&n.texStorage2D(c.TEXTURE_CUBE_MAP,Jt,Lt,pt.width,pt.height);for(let kt=0;kt<6;kt++){le=_t[kt].mipmaps;for(let ve=0;ve<le.length;ve++){let Ie=le[ve];z.format!==zn?Ft!==null?Qt?It&&n.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,0,0,Ie.width,Ie.height,Ft,Ie.data):n.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,Lt,Ie.width,Ie.height,0,Ie.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?It&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,0,0,Ie.width,Ie.height,Ft,Rt,Ie.data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,Lt,Ie.width,Ie.height,0,Ft,Rt,Ie.data)}}}else{if(le=z.mipmaps,Qt&&ce){le.length>0&&Jt++;let kt=ne(_t[0]);n.texStorage2D(c.TEXTURE_CUBE_MAP,Jt,Lt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(st){Qt?It&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,_t[kt].width,_t[kt].height,Ft,Rt,_t[kt].data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,_t[kt].width,_t[kt].height,0,Ft,Rt,_t[kt].data);for(let ve=0;ve<le.length;ve++){let Fe=le[ve].image[kt].image;Qt?It&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,0,0,Fe.width,Fe.height,Ft,Rt,Fe.data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,Lt,Fe.width,Fe.height,0,Ft,Rt,Fe.data)}}else{Qt?It&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Ft,Rt,_t[kt]):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,Ft,Rt,_t[kt]);for(let ve=0;ve<le.length;ve++){let Ie=le[ve];Qt?It&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,0,0,Ft,Rt,Ie.image[kt]):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,Lt,Ft,Rt,Ie.image[kt])}}}W(z)&&z.mipmapsAutoUpdate===!0&&Z(c.TEXTURE_CUBE_MAP),Tt.__version=vt.version,z.onUpdate&&z.onUpdate(z)}Q.__version=z.version}function Te(Q,z,ut,Et,vt,Tt){let Nt=m.convert(ut.format,ut.colorSpace),Mt=m.convert(ut.type),xt=K(ut.internalFormat,Nt,Mt,ut.normalized,ut.colorSpace),wt=o.get(z),st=o.get(ut);if(st.__renderTarget=z,!wt.__hasExternalTextures){let _t=Math.max(1,z.width>>Tt),pt=Math.max(1,z.height>>Tt);vt===c.TEXTURE_3D||vt===c.TEXTURE_2D_ARRAY?n.texImage3D(vt,Tt,xt,_t,pt,z.depth,0,Nt,Mt,null):n.texImage2D(vt,Tt,xt,_t,pt,0,Nt,Mt,null)}n.bindFramebuffer(c.FRAMEBUFFER,Q),Ut(z)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Et,vt,st.__webglTexture,0,_e(z)):(vt===c.TEXTURE_2D||vt>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,Et,vt,st.__webglTexture,Tt),n.bindFramebuffer(c.FRAMEBUFFER,null)}function Tn(Q,z,ut){if(c.bindRenderbuffer(c.RENDERBUFFER,Q),z.depthBuffer){let Et=z.depthTexture,vt=Et&&Et.isDepthTexture?Et.type:null,Tt=O(z.stencilBuffer,vt),Nt=z.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;Ut(z)?b.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,_e(z),Tt,z.width,z.height):ut?c.renderbufferStorageMultisample(c.RENDERBUFFER,_e(z),Tt,z.width,z.height):c.renderbufferStorage(c.RENDERBUFFER,Tt,z.width,z.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,Nt,c.RENDERBUFFER,Q)}else{let Et=z.textures;for(let vt=0;vt<Et.length;vt++){let Tt=Et[vt],Nt=m.convert(Tt.format,Tt.colorSpace),Mt=m.convert(Tt.type),xt=K(Tt.internalFormat,Nt,Mt,Tt.normalized,Tt.colorSpace);Ut(z)?b.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,_e(z),xt,z.width,z.height):ut?c.renderbufferStorageMultisample(c.RENDERBUFFER,_e(z),xt,z.width,z.height):c.renderbufferStorage(c.RENDERBUFFER,xt,z.width,z.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function He(Q,z,ut){let Et=z.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(c.FRAMEBUFFER,Q),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=o.get(z.depthTexture);vt.__renderTarget=z;let Tt=Et?z.depthTexture.image[0]:z.depthTexture.image;(!vt.__webglTexture||Tt.width!==z.width||Tt.height!==z.height)&&(Tt.width=z.width,Tt.height=z.height,z.depthTexture.needsUpdate=!0),Et?zt(z.depthTexture,0):Dt(z.depthTexture,0);let Nt=vt.__webglTexture,Mt=_e(z),xt=Et?c.TEXTURE_CUBE_MAP_POSITIVE_X+ut:c.TEXTURE_2D,wt=z.depthTexture.format===fi?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;if(z.depthTexture.format===ai)Ut(z)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,wt,xt,Nt,0,Mt):c.framebufferTexture2D(c.FRAMEBUFFER,wt,xt,Nt,0);else if(z.depthTexture.format===fi)Ut(z)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,wt,xt,Nt,0,Mt):c.framebufferTexture2D(c.FRAMEBUFFER,wt,xt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(Q){let z=o.get(Q),ut=Q.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==Q.depthTexture){let Et=Q.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),Et){let vt=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,Et.removeEventListener("dispose",vt)};Et.addEventListener("dispose",vt),z.__depthDisposeCallback=vt}z.__boundDepthTexture=Et}if(Q.depthTexture&&!z.__autoAllocateDepthBuffer)if(ut)for(let Et=0;Et<6;Et++)He(z.__webglFramebuffer[Et],Q,Et);else Q.texture.mipmaps.length>0?He(z.__webglFramebuffer[0],Q,0):He(z.__webglFramebuffer,Q,0);else if(ut){z.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(n.bindFramebuffer(c.FRAMEBUFFER,z.__webglFramebuffer[Et]),z.__webglDepthbuffer[Et]===void 0)z.__webglDepthbuffer[Et]=c.createRenderbuffer(),Tn(z.__webglDepthbuffer[Et],Q,!1);else{let vt=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Tt=z.__webglDepthbuffer[Et];c.bindRenderbuffer(c.RENDERBUFFER,Tt),c.framebufferRenderbuffer(c.FRAMEBUFFER,vt,c.RENDERBUFFER,Tt)}}else if(Q.texture.mipmaps.length>0?n.bindFramebuffer(c.FRAMEBUFFER,z.__webglFramebuffer[0]):n.bindFramebuffer(c.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=c.createRenderbuffer(),Tn(z.__webglDepthbuffer,Q,!1);else{let vt=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Tt=z.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,Tt),c.framebufferRenderbuffer(c.FRAMEBUFFER,vt,c.RENDERBUFFER,Tt)}n.bindFramebuffer(c.FRAMEBUFFER,null)}function sn(Q,z,ut){let Et=o.get(Q);z!==void 0&&Te(Et.__webglFramebuffer,Q,Q.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),ut!==void 0&&Mn(Q)}function fn(Q){let z=Q.texture,ut=o.get(Q),Et=o.get(z);Q.addEventListener("dispose",J),ht(Q);let vt=Q.textures,Tt=Q.isWebGLCubeRenderTarget===!0,Nt=vt.length>1;if(Nt||(Et.__webglTexture===void 0&&(Et.__webglTexture=c.createTexture()),Et.__version=z.version,y.memory.textures++),Tt){ut.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(z.mipmaps.length>0){ut.__webglFramebuffer[Mt]=[];for(let xt=0;xt<z.mipmaps.length;xt++)ut.__webglFramebuffer[Mt][xt]=c.createFramebuffer()}else ut.__webglFramebuffer[Mt]=c.createFramebuffer()}else{if(z.mipmaps.length>0){ut.__webglFramebuffer=[];for(let Mt=0;Mt<z.mipmaps.length;Mt++)ut.__webglFramebuffer[Mt]=c.createFramebuffer()}else ut.__webglFramebuffer=c.createFramebuffer();if(Nt)for(let Mt=0,xt=vt.length;Mt<xt;Mt++){let wt=o.get(vt[Mt]);wt.__webglTexture===void 0&&(wt.__webglTexture=c.createTexture(),y.memory.textures++)}if(Q.samples>0&&Ut(Q)===!1){ut.__webglMultisampledFramebuffer=c.createFramebuffer(),ut.__webglColorRenderbuffer=[],n.bindFramebuffer(c.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let Mt=0;Mt<vt.length;Mt++){let xt=vt[Mt];ut.__webglColorRenderbuffer[Mt]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,ut.__webglColorRenderbuffer[Mt]);let wt=m.convert(xt.format,xt.colorSpace),st=m.convert(xt.type),_t=K(xt.internalFormat,wt,st,xt.normalized,xt.colorSpace,Q.isXRRenderTarget===!0),pt=_e(Q);c.renderbufferStorageMultisample(c.RENDERBUFFER,pt,_t,Q.width,Q.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Mt,c.RENDERBUFFER,ut.__webglColorRenderbuffer[Mt])}c.bindRenderbuffer(c.RENDERBUFFER,null),Q.depthBuffer&&(ut.__webglDepthRenderbuffer=c.createRenderbuffer(),Tn(ut.__webglDepthRenderbuffer,Q,!0)),n.bindFramebuffer(c.FRAMEBUFFER,null)}}if(Tt){n.bindTexture(c.TEXTURE_CUBE_MAP,Et.__webglTexture),Me(c.TEXTURE_CUBE_MAP,z);for(let Mt=0;Mt<6;Mt++)if(z.mipmaps.length>0)for(let xt=0;xt<z.mipmaps.length;xt++)Te(ut.__webglFramebuffer[Mt][xt],Q,z,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,xt);else Te(ut.__webglFramebuffer[Mt],Q,z,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);W(z)?Z(c.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&c.texParameteri(c.TEXTURE_CUBE_MAP,c.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),n.unbindTexture()}else if(Nt){for(let Mt=0,xt=vt.length;Mt<xt;Mt++){let wt=vt[Mt],st=o.get(wt),_t=c.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(_t=Q.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),n.bindTexture(_t,st.__webglTexture),Me(_t,wt),Te(ut.__webglFramebuffer,Q,wt,c.COLOR_ATTACHMENT0+Mt,_t,0),W(wt)&&Z(_t)}n.unbindTexture()}else{let Mt=c.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(Mt=Q.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),n.bindTexture(Mt,Et.__webglTexture),Me(Mt,z),z.mipmaps.length>0)for(let xt=0;xt<z.mipmaps.length;xt++)Te(ut.__webglFramebuffer[xt],Q,z,c.COLOR_ATTACHMENT0,Mt,xt);else Te(ut.__webglFramebuffer,Q,z,c.COLOR_ATTACHMENT0,Mt,0);W(z)?Z(Mt):z.mipmaps.length>0&&c.texParameteri(Mt,c.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),n.unbindTexture()}Q.depthBuffer&&Mn(Q)}function ot(Q){let z=Q.textures;for(let ut=0,Et=z.length;ut<Et;ut++){let vt=z[ut];if(W(vt)&&vt.mipmapsAutoUpdate===!0){let Tt=nt(Q),Nt=o.get(vt).__webglTexture;n.bindTexture(Tt,Nt),Z(Tt),n.unbindTexture()}}}let an=[];function Ee(Q){if(Q.samples>0){if(Ut(Q)===!1){let z=Q.textures,ut=Q.width,Et=Q.height,vt=c.COLOR_BUFFER_BIT,Tt=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Nt=o.get(Q),Mt=z.length>1;if(Mt)for(let wt=0;wt<z.length;wt++)n.bindFramebuffer(c.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+wt,c.RENDERBUFFER,null),n.bindFramebuffer(c.FRAMEBUFFER,Nt.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+wt,c.TEXTURE_2D,null,0);n.bindFramebuffer(c.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?n.bindFramebuffer(c.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):n.bindFramebuffer(c.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let wt=0;wt<z.length;wt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(vt|=c.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(vt|=c.STENCIL_BUFFER_BIT)),Mt){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let st=o.get(z[wt]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,st,0)}c.blitFramebuffer(0,0,ut,Et,0,0,ut,Et,vt,c.NEAREST),T===!0&&(an.length=0,an.push(c.COLOR_ATTACHMENT0+wt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&an.push(Tt),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,an))}if(n.bindFramebuffer(c.READ_FRAMEBUFFER,null),n.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),Mt)for(let wt=0;wt<z.length;wt++){n.bindFramebuffer(c.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+wt,c.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let st=o.get(z[wt]).__webglTexture;n.bindFramebuffer(c.FRAMEBUFFER,Nt.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+wt,c.TEXTURE_2D,st,0)}n.bindFramebuffer(c.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&T){let z=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[z])}}}function _e(Q){return Math.min(u.maxSamples,Q.samples)}function Ut(Q){let z=o.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Ve(Q){let z=y.render.frame;P.get(Q)!==z&&(P.set(Q,z),Q.update())}function Kt(Q,z){let ut=Q.colorSpace,Et=Q.format,vt=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||ut!==Zs&&ut!==di&&(fe.getTransfer(ut)===xe?(Et!==zn||vt!==yn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",ut)),z}function ne(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(E.width=Q.naturalWidth||Q.width,E.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(E.width=Q.displayWidth,E.height=Q.displayHeight):(E.width=Q.width,E.height=Q.height),E}this.allocateTextureUnit=ee,this.resetTextureUnits=St,this.getTextureUnits=At,this.setTextureUnits=Zt,this.setTexture2D=Dt,this.setTexture2DArray=R,this.setTexture3D=Pt,this.setTextureCube=zt,this.rebindTextures=sn,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ut,this.dispose=mt}function I1(c,t){function n(o,u=di){let m,y=fe.getTransfer(u);if(o===yn)return c.UNSIGNED_BYTE;if(o===qa)return c.UNSIGNED_SHORT_4_4_4_4;if(o===Wa)return c.UNSIGNED_SHORT_5_5_5_1;if(o===A0)return c.UNSIGNED_INT_5_9_9_9_REV;if(o===E0)return c.UNSIGNED_INT_10F_11F_11F_REV;if(o===S0)return c.BYTE;if(o===b0)return c.SHORT;if(o===ws)return c.UNSIGNED_SHORT;if(o===Ga)return c.INT;if(o===Bn)return c.UNSIGNED_INT;if(o===Pn)return c.FLOAT;if(o===Qe)return c.HALF_FLOAT;if(o===T0)return c.ALPHA;if(o===w0)return c.RGB;if(o===zn)return c.RGBA;if(o===ai)return c.DEPTH_COMPONENT;if(o===fi)return c.DEPTH_STENCIL;if(o===Xa)return c.RED;if(o===Ya)return c.RED_INTEGER;if(o===Ri)return c.RG;if(o===Za)return c.RG_INTEGER;if(o===Qa)return c.RGBA_INTEGER;if(o===yr||o===vr||o===Sr||o===br)if(y===xe)if(m=t.get("WEBGL_compressed_texture_s3tc_srgb"),m!==null){if(o===yr)return m.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===vr)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Sr)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===br)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(m=t.get("WEBGL_compressed_texture_s3tc"),m!==null){if(o===yr)return m.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===vr)return m.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Sr)return m.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===br)return m.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Ja||o===$a||o===Ka||o===ja)if(m=t.get("WEBGL_compressed_texture_pvrtc"),m!==null){if(o===Ja)return m.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===$a)return m.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Ka)return m.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===ja)return m.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===to||o===eo||o===no||o===io||o===so||o===Ar||o===ro)if(m=t.get("WEBGL_compressed_texture_etc"),m!==null){if(o===to||o===eo)return y===xe?m.COMPRESSED_SRGB8_ETC2:m.COMPRESSED_RGB8_ETC2;if(o===no)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:m.COMPRESSED_RGBA8_ETC2_EAC;if(o===io)return m.COMPRESSED_R11_EAC;if(o===so)return m.COMPRESSED_SIGNED_R11_EAC;if(o===Ar)return m.COMPRESSED_RG11_EAC;if(o===ro)return m.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===ao||o===oo||o===lo||o===co||o===ho||o===uo||o===fo||o===po||o===mo||o===go||o===Mo||o===_o||o===xo||o===yo)if(m=t.get("WEBGL_compressed_texture_astc"),m!==null){if(o===ao)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:m.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===oo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:m.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===lo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:m.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===co)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:m.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===ho)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:m.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===uo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:m.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===fo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:m.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===po)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:m.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===mo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:m.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===go)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:m.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===Mo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:m.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===_o)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:m.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===xo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:m.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===yo)return y===xe?m.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:m.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===vo||o===So||o===bo)if(m=t.get("EXT_texture_compression_bptc"),m!==null){if(o===vo)return y===xe?m.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:m.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===So)return m.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===bo)return m.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Ao||o===Eo||o===Er||o===To)if(m=t.get("EXT_texture_compression_rgtc"),m!==null){if(o===Ao)return m.COMPRESSED_RED_RGTC1_EXT;if(o===Eo)return m.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Er)return m.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===To)return m.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Vi?c.UNSIGNED_INT_24_8:c[o]!==void 0?c[o]:null}return{convert:n}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,Q0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let o=new ar(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,o=new Be({vertexShader:F1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Oe(new Cn(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},J0=class extends Xn{constructor(t,n){super();let o=this,u=null,m=1,y=null,b="local-floor",T=1,E=null,P=null,D=null,I=null,L=null,G=null,X=typeof XRWebGLBinding<"u",U=new Q0,N={},V=n.getContextAttributes(),W=null,Z=null,nt=[],K=[],O=new $t,Y=null,ht=null,rt=new dn;rt.viewport=new Pe;let H=new dn;H.viewport=new Pe;let J=[rt,H],C=new Ba,j=null,mt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Dt=nt[yt];return Dt===void 0&&(Dt=new gs,nt[yt]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Dt=nt[yt];return Dt===void 0&&(Dt=new gs,nt[yt]=Dt),Dt.getGripSpace()},this.getHand=function(yt){let Dt=nt[yt];return Dt===void 0&&(Dt=new gs,nt[yt]=Dt),Dt.getHandSpace()};function dt(yt){let Dt=K.indexOf(yt.inputSource);if(Dt===-1)return;let R=nt[Dt];R!==void 0&&(R.update(yt.inputSource,yt.frame,E||y),R.dispatchEvent({type:yt.type,data:yt.inputSource}))}function et(){u.removeEventListener("select",dt),u.removeEventListener("selectstart",dt),u.removeEventListener("selectend",dt),u.removeEventListener("squeeze",dt),u.removeEventListener("squeezestart",dt),u.removeEventListener("squeezeend",dt),u.removeEventListener("end",et),u.removeEventListener("inputsourceschange",Ct);for(let yt=0;yt<nt.length;yt++){let Dt=K[yt];Dt!==null&&(K[yt]=null,nt[yt].disconnect(Dt))}j=null,mt=null,U.reset();for(let yt in N)delete N[yt];if(t.setRenderTarget(W),L=null,I=null,D=null,u=null,Z=null,ee.stop(),o.isPresenting=!1,t.setPixelRatio(Y),t.setSize(O.width,O.height,!1),ht!==null){let yt=ht.camera;yt.fov=ht.fov,yt.zoom=ht.zoom,yt.updateProjectionMatrix(),ht=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){m=yt,o.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){b=yt,o.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||y},this.setReferenceSpace=function(yt){E=yt},this.getBaseLayer=function(){return I!==null?I:L},this.getBinding=function(){return D===null&&X&&(D=new XRWebGLBinding(u,n)),D},this.getFrame=function(){return G},this.getSession=function(){return u},this.setSession=async function(yt){if(u=yt,u!==null){if(W=t.getRenderTarget(),u.addEventListener("select",dt),u.addEventListener("selectstart",dt),u.addEventListener("selectend",dt),u.addEventListener("squeeze",dt),u.addEventListener("squeezestart",dt),u.addEventListener("squeezeend",dt),u.addEventListener("end",et),u.addEventListener("inputsourceschange",Ct),V.xrCompatible!==!0&&await n.makeXRCompatible(),Y=t.getPixelRatio(),t.getSize(O),X&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,Pt=null,zt=null;V.depth&&(zt=V.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,R=V.stencil?fi:ai,Pt=V.stencil?Vi:Bn);let ct={colorFormat:n.RGBA8,depthFormat:zt,scaleFactor:m};D=this.getBinding(),I=D.createProjectionLayer(ct),u.updateRenderState({layers:[I]}),t.setPixelRatio(1),t.setSize(I.textureWidth,I.textureHeight,!1),Z=new Ue(I.textureWidth,I.textureHeight,{format:zn,type:yn,depthTexture:new ci(I.textureWidth,I.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:V.stencil,colorSpace:t.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:I.ignoreDepthValues===!1,resolveStencilBuffer:I.ignoreDepthValues===!1,storeMultisampledDepthBuffer:I.ignoreDepthValues===!1,storeMultisampledStencilBuffer:I.ignoreDepthValues===!1})}else{let R={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:m};L=new XRWebGLLayer(u,n,R),u.updateRenderState({baseLayer:L}),t.setPixelRatio(1),t.setSize(L.framebufferWidth,L.framebufferHeight,!1),Z=new Ue(L.framebufferWidth,L.framebufferHeight,{format:zn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:V.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1,storeMultisampledDepthBuffer:L.ignoreDepthValues===!1,storeMultisampledStencilBuffer:L.ignoreDepthValues===!1})}Z.isXRRenderTarget=!0,this.setFoveation(T),E=null,y=await u.requestReferenceSpace(b),ee.setContext(u),ee.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return U.getDepthTexture()};function Ct(yt){for(let Dt=0;Dt<yt.removed.length;Dt++){let R=yt.removed[Dt],Pt=K.indexOf(R);Pt>=0&&(K[Pt]=null,nt[Pt].disconnect(R))}for(let Dt=0;Dt<yt.added.length;Dt++){let R=yt.added[Dt],Pt=K.indexOf(R);if(Pt===-1){for(let ct=0;ct<nt.length;ct++)if(ct>=K.length){K.push(R),Pt=ct;break}else if(K[ct]===null){K[ct]=R,Pt=ct;break}if(Pt===-1)break}let zt=nt[Pt];zt&&zt.connect(R)}}function gt(yt,Dt){Dt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Dt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(u===null)return;let Dt=yt.near,R=yt.far;U.texture!==null&&(U.depthNear>0&&(Dt=U.depthNear),U.depthFar>0&&(R=U.depthFar)),C.near=H.near=rt.near=Dt,C.far=H.far=rt.far=R,(j!==C.near||mt!==C.far)&&(u.updateRenderState({depthNear:C.near,depthFar:C.far}),j=C.near,mt=C.far),C.layers.mask=yt.layers.mask|6,rt.layers.mask=C.layers.mask&-5,H.layers.mask=C.layers.mask&-3;let Pt=yt.parent,zt=C.cameras;gt(C,Pt);for(let ct=0;ct<zt.length;ct++)gt(zt[ct],Pt);C.projectionMatrix.copy(rt.projectionMatrix),C.projectionMatrixInverse.copy(rt.projectionMatrixInverse),ht===null&&yt.isPerspectiveCamera&&(ht={camera:yt,fov:yt.fov,zoom:yt.zoom}),St(yt,C,Pt)};function St(yt,Dt,R){R===null?yt.matrix.copy(Dt.matrixWorld):(yt.matrix.copy(R.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Dt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Dt.projectionMatrix),yt.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=ps*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(I===null&&L===null))return T},this.setFoveation=function(yt){T=yt,I!==null&&(I.fixedFoveation=yt),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=yt)},this.hasDepthSensing=function(){return U.texture!==null},this.getDepthSensingMesh=function(){return U.getMesh(C)},this.getCameraTexture=function(yt){return N[yt]};let At=null;function Zt(yt,Dt){if(P=Dt.getViewerPose(E||y),G=Dt,P!==null){let R=P.views;L!==null&&(t.setRenderTargetFramebuffer(Z,L.framebuffer),t.setRenderTarget(Z));let Pt=!1;R.length!==C.cameras.length&&(C.cameras.length=0,Pt=!0);for(let Xt=0;Xt<R.length;Xt++){let Me=R[Xt],ye=null;if(L!==null)ye=L.getViewport(Me);else{let Ze=D.getViewSubImage(I,Me);ye=Ze.viewport,Xt===0&&(t.setRenderTargetTextures(Z,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(Z))}let oe=J[Xt];oe===void 0&&(oe=new dn,oe.layers.enable(Xt),oe.viewport=new Pe,J[Xt]=oe),oe.matrix.fromArray(Me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ye.x,ye.y,ye.width,ye.height),Xt===0&&(C.matrix.copy(oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pt===!0&&C.cameras.push(oe)}let zt=u.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&X){D=o.getBinding();let Xt=D.getDepthInformation(R[0]);Xt&&Xt.isValid&&Xt.texture&&U.init(Xt,u.renderState)}if(zt&&zt.includes("camera-access")&&X){t.state.unbindTexture(),D=o.getBinding();for(let Xt=0;Xt<R.length;Xt++){let Me=R[Xt].camera;if(Me){let ye=N[Me];ye||(ye=new ar,N[Me]=ye);let oe=D.getCameraImage(Me);ye.sourceTexture=oe}}}}for(let R=0;R<nt.length;R++){let Pt=K[R],zt=nt[R];Pt!==null&&zt!==void 0&&zt.update(Pt,Dt,E||y)}At&&At(yt,Dt),Dt.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:Dt}),G=null}let ee=new Hc;ee.setAnimationLoop(Zt),this.setAnimationLoop=function(yt){At=yt},this.dispose=function(){}}},L1=new Se,$c=new ae;$c.set(-1,0,0,0,1,0,0,0,1);function N1(c,t){function n(U,N){U.matrixAutoUpdate===!0&&U.updateMatrix(),N.value.copy(U.matrix)}function o(U,N){N.color.getRGB(U.fogColor.value,U0(c)),N.isFog?(U.fogNear.value=N.near,U.fogFar.value=N.far):N.isFogExp2&&(U.fogDensity.value=N.density)}function u(U,N,V,W,Z){N.isNodeMaterial?N.uniformsNeedUpdate=!1:N.isMeshBasicMaterial?m(U,N):N.isMeshLambertMaterial?(m(U,N),N.envMap&&(U.envMapIntensity.value=N.envMapIntensity)):N.isMeshToonMaterial?(m(U,N),D(U,N)):N.isMeshPhongMaterial?(m(U,N),P(U,N),N.envMap&&(U.envMapIntensity.value=N.envMapIntensity)):N.isMeshStandardMaterial?(m(U,N),I(U,N),N.isMeshPhysicalMaterial&&L(U,N,Z)):N.isMeshMatcapMaterial?(m(U,N),G(U,N)):N.isMeshDepthMaterial?m(U,N):N.isMeshDistanceMaterial?(m(U,N),X(U,N)):N.isMeshNormalMaterial?m(U,N):N.isLineBasicMaterial?(y(U,N),N.isLineDashedMaterial&&b(U,N)):N.isPointsMaterial?T(U,N,V,W):N.isSpriteMaterial?E(U,N):N.isShadowMaterial?(U.color.value.copy(N.color),U.opacity.value=N.opacity):N.isShaderMaterial&&(N.uniformsNeedUpdate=!1)}function m(U,N){U.opacity.value=N.opacity,N.color&&U.diffuse.value.copy(N.color),N.emissive&&U.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity),N.map&&(U.map.value=N.map,n(N.map,U.mapTransform)),N.alphaMap&&(U.alphaMap.value=N.alphaMap,n(N.alphaMap,U.alphaMapTransform)),N.bumpMap&&(U.bumpMap.value=N.bumpMap,n(N.bumpMap,U.bumpMapTransform),U.bumpScale.value=N.bumpScale,N.side===mn&&(U.bumpScale.value*=-1)),N.normalMap&&(U.normalMap.value=N.normalMap,n(N.normalMap,U.normalMapTransform),U.normalScale.value.copy(N.normalScale),N.side===mn&&U.normalScale.value.negate()),N.displacementMap&&(U.displacementMap.value=N.displacementMap,n(N.displacementMap,U.displacementMapTransform),U.displacementScale.value=N.displacementScale,U.displacementBias.value=N.displacementBias),N.emissiveMap&&(U.emissiveMap.value=N.emissiveMap,n(N.emissiveMap,U.emissiveMapTransform)),N.specularMap&&(U.specularMap.value=N.specularMap,n(N.specularMap,U.specularMapTransform)),N.alphaTest>0&&(U.alphaTest.value=N.alphaTest);let V=t.get(N),W=V.envMap,Z=V.envMapRotation;W&&(U.envMap.value=W,U.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Z)).transpose(),W.isCubeTexture&&W.isRenderTargetTexture===!1&&U.envMapRotation.value.premultiply($c),U.reflectivity.value=N.reflectivity,U.ior.value=N.ior,U.refractionRatio.value=N.refractionRatio),N.lightMap&&(U.lightMap.value=N.lightMap,U.lightMapIntensity.value=N.lightMapIntensity,n(N.lightMap,U.lightMapTransform)),N.aoMap&&(U.aoMap.value=N.aoMap,U.aoMapIntensity.value=N.aoMapIntensity,n(N.aoMap,U.aoMapTransform))}function y(U,N){U.diffuse.value.copy(N.color),U.opacity.value=N.opacity,N.map&&(U.map.value=N.map,n(N.map,U.mapTransform))}function b(U,N){U.dashSize.value=N.dashSize,U.totalSize.value=N.dashSize+N.gapSize,U.scale.value=N.scale}function T(U,N,V,W){U.diffuse.value.copy(N.color),U.opacity.value=N.opacity,U.size.value=N.size*V,U.scale.value=W*.5,N.map&&(U.map.value=N.map,n(N.map,U.uvTransform)),N.alphaMap&&(U.alphaMap.value=N.alphaMap,n(N.alphaMap,U.alphaMapTransform)),N.alphaTest>0&&(U.alphaTest.value=N.alphaTest)}function E(U,N){U.diffuse.value.copy(N.color),U.opacity.value=N.opacity,U.rotation.value=N.rotation,N.map&&(U.map.value=N.map,n(N.map,U.mapTransform)),N.alphaMap&&(U.alphaMap.value=N.alphaMap,n(N.alphaMap,U.alphaMapTransform)),N.alphaTest>0&&(U.alphaTest.value=N.alphaTest)}function P(U,N){U.specular.value.copy(N.specular),U.shininess.value=Math.max(N.shininess,1e-4)}function D(U,N){N.gradientMap&&(U.gradientMap.value=N.gradientMap)}function I(U,N){U.metalness.value=N.metalness,N.metalnessMap&&(U.metalnessMap.value=N.metalnessMap,n(N.metalnessMap,U.metalnessMapTransform)),U.roughness.value=N.roughness,N.roughnessMap&&(U.roughnessMap.value=N.roughnessMap,n(N.roughnessMap,U.roughnessMapTransform)),N.envMap&&(U.envMapIntensity.value=N.envMapIntensity)}function L(U,N,V){U.ior.value=N.ior,N.diffuseRoughness>0&&(U.diffuseRoughness.value=N.diffuseRoughness,N.diffuseRoughnessMap&&(U.diffuseRoughnessMap.value=N.diffuseRoughnessMap,n(N.diffuseRoughnessMap,U.diffuseRoughnessMapTransform))),N.sheen>0&&(U.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),U.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap&&(U.sheenColorMap.value=N.sheenColorMap,n(N.sheenColorMap,U.sheenColorMapTransform)),N.sheenRoughnessMap&&(U.sheenRoughnessMap.value=N.sheenRoughnessMap,n(N.sheenRoughnessMap,U.sheenRoughnessMapTransform))),N.clearcoat>0&&(U.clearcoat.value=N.clearcoat,U.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap&&(U.clearcoatMap.value=N.clearcoatMap,n(N.clearcoatMap,U.clearcoatMapTransform)),N.clearcoatRoughnessMap&&(U.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,n(N.clearcoatRoughnessMap,U.clearcoatRoughnessMapTransform)),N.clearcoatNormalMap&&(U.clearcoatNormalMap.value=N.clearcoatNormalMap,n(N.clearcoatNormalMap,U.clearcoatNormalMapTransform),U.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===mn&&U.clearcoatNormalScale.value.negate())),N.dispersion>0&&(U.dispersion.value=N.dispersion),N.retroreflectivity>0&&(U.retroreflectivity.value=N.retroreflectivity),N.iridescence>0&&(U.iridescence.value=N.iridescence,U.iridescenceIOR.value=N.iridescenceIOR,U.iridescenceThicknessMinimum.value=N.iridescenceThicknessMinimum,U.iridescenceThicknessMaximum.value=N.iridescenceThicknessMaximum,N.iridescenceMap&&(U.iridescenceMap.value=N.iridescenceMap,n(N.iridescenceMap,U.iridescenceMapTransform)),N.iridescenceThicknessMap&&(U.iridescenceThicknessMap.value=N.iridescenceThicknessMap,n(N.iridescenceThicknessMap,U.iridescenceThicknessMapTransform))),N.transmission>0&&(U.transmission.value=N.transmission,U.transmissionSamplerMap.value=V.texture,U.transmissionSamplerSize.value.set(V.width,V.height),N.transmissionMap&&(U.transmissionMap.value=N.transmissionMap,n(N.transmissionMap,U.transmissionMapTransform)),U.thickness.value=N.thickness,N.thicknessMap&&(U.thicknessMap.value=N.thicknessMap,n(N.thicknessMap,U.thicknessMapTransform)),U.attenuationDistance.value=N.attenuationDistance,U.attenuationColor.value.copy(N.attenuationColor)),N.anisotropy>0&&(U.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap&&(U.anisotropyMap.value=N.anisotropyMap,n(N.anisotropyMap,U.anisotropyMapTransform))),U.specularIntensity.value=N.specularIntensity,U.specularColor.value.copy(N.specularColor),N.specularColorMap&&(U.specularColorMap.value=N.specularColorMap,n(N.specularColorMap,U.specularColorMapTransform)),N.specularIntensityMap&&(U.specularIntensityMap.value=N.specularIntensityMap,n(N.specularIntensityMap,U.specularIntensityMapTransform))}function G(U,N){N.matcap&&(U.matcap.value=N.matcap)}function X(U,N){let V=t.get(N).light;U.referencePosition.value.setFromMatrixPosition(V.matrixWorld),U.nearDistance.value=V.shadow.camera.near,U.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:u}}function D1(c,t,n,o){let u={},m={};function y(V,W){let Z=W.program;o.uniformBlockBinding(V,Z,u[V.id])}function b(V,W){let Z=u[V.id];Z===void 0&&(G(V),Z=T(V),u[V.id]=Z,V.addEventListener("dispose",U));let nt=W.program;o.updateUBOMapping(V,nt);let K=t.render.frame;m[V.id]!==K&&(E(V),m[V.id]=K)}function T(V){let W=c.createBuffer(),Z=V.__size,nt=V.usage;return c.bindBuffer(c.UNIFORM_BUFFER,W),c.bufferData(c.UNIFORM_BUFFER,Z,nt),c.bindBuffer(c.UNIFORM_BUFFER,null),W}function E(V){let W=u[V.id],Z=V.uniforms,nt=V.__cache;c.bindBuffer(c.UNIFORM_BUFFER,W);for(let K=0,O=Z.length;K<O;K++){let Y=Z[K];if(Array.isArray(Y))for(let ht=0,rt=Y.length;ht<rt;ht++)P(Y[ht],K,ht,nt);else P(Y,K,0,nt)}c.bindBuffer(c.UNIFORM_BUFFER,null)}function P(V,W,Z,nt){if(I(V,W,Z,nt)===!0){let K=V.__offset,O=V.value;if(Array.isArray(O)){let Y=0;for(let ht=0;ht<O.length;ht++){let rt=O[ht],H=X(rt,!0);D(rt,V.__data,Y),Y+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else D(O,V.__data,0);c.bufferSubData(c.UNIFORM_BUFFER,K,V.__data)}}function D(V,W,Z){typeof V=="number"||typeof V=="boolean"?W[Z]=V:V.isMatrix3?(W[Z]=V.elements[0],W[Z+1]=V.elements[1],W[Z+2]=V.elements[2],W[Z+3]=0,W[Z+4]=V.elements[3],W[Z+5]=V.elements[4],W[Z+6]=V.elements[5],W[Z+7]=0,W[Z+8]=V.elements[6],W[Z+9]=V.elements[7],W[Z+10]=V.elements[8],W[Z+11]=0):ArrayBuffer.isView(V)?W.set(V.subarray(0,W.length-Z),Z):V.toArray(W,Z)}function I(V,W,Z,nt){let K=V.value,O=W+"_"+Z;if(Array.isArray(K)){nt[O]===void 0&&(nt[O]=[]);let Y=nt[O],ht=!1;for(let rt=0;rt<K.length;rt++)L(K[rt],Y,rt)===!0&&(ht=!0);return ht}return L(K,nt,O)}function L(V,W,Z){if(W[Z]===void 0)return typeof V=="number"||typeof V=="boolean"?W[Z]=V:ArrayBuffer.isView(V)?W[Z]=V.slice():W[Z]=V.clone(),!0;{let nt=W[Z];if(typeof V=="number"||typeof V=="boolean"){if(nt!==V)return W[Z]=V,!0}else{if(ArrayBuffer.isView(V))return!0;if(nt.equals(V)===!1)return nt.copy(V),!0}}return!1}function G(V){let W=V.uniforms,Z=0,nt=16;for(let O=0,Y=W.length;O<Y;O++){let ht=Array.isArray(W[O])?W[O]:[W[O]];for(let rt=0,H=ht.length;rt<H;rt++){let J=ht[rt],C=Array.isArray(J.value)?J.value:[J.value],j=Array.isArray(W[O])||Array.isArray(J.value),mt=Z;for(let et=0,Ct=C.length;et<Ct;et++){let gt=C[et],St=X(gt,j),At=Z%nt,Zt=At%St.boundary,ee=At+Zt;Z+=Zt,ee!==0&&nt-ee<St.storage&&(Z+=nt-ee),et===0&&(mt=Z),Z+=St.storage}let dt=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new dt((Z-mt)/Float32Array.BYTES_PER_ELEMENT),J.__offset=mt}}let K=Z%nt;return K>0&&(Z+=nt-K),V.__size=Z,V.__cache={},this}function X(V,W){let Z={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(Z.boundary=4,Z.storage=4):V.isVector2?(Z.boundary=8,Z.storage=8):V.isVector3||V.isColor?(Z.boundary=16,Z.storage=12):V.isVector4?(Z.boundary=16,Z.storage=16):V.isMatrix3?(Z.boundary=16,Z.storage=48):V.isMatrix4?(Z.boundary=16,Z.storage=64):V.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(V)?(Z.boundary=16,Z.storage=V.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",V),W===!0&&(Z.boundary=16,Z.storage=Math.ceil(Z.storage/16)*16),Z}function U(V){let W=V.target;W.removeEventListener("dispose",U),c.deleteBuffer(u[W.id]),delete u[W.id],delete m[W.id]}function N(){for(let V in u)c.deleteBuffer(u[V]);u={},m={}}return{bind:y,update:b,dispose:N}}var U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function O1(){return Jn===null&&(Jn=new Si(U1,16,16,Ri,Qe),Jn.name="DFG_LUT",Jn.minFilter=pn,Jn.magFilter=pn,Jn.wrapS=Wn,Jn.wrapT=Wn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Po=class{constructor(t={}){let{canvas:n=uc(),context:o=null,depth:u=!0,stencil:m=!1,alpha:y=!1,antialias:b=!1,premultipliedAlpha:T=!0,preserveDrawingBuffer:E=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:D=!1,reversedDepthBuffer:I=!1,outputBufferType:L=yn}=t;this.isWebGLRenderer=!0;let G;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");G=o.getContextAttributes().alpha}else G=y;let X=L,U=new Set([Qa,Za,Ya]),N=new Set([yn,Bn,ws,Vi,qa,Wa]),V=new Uint32Array(4),W=new Int32Array(4),Z={textures:[],min:[],max:[],resolution:[]},nt=null,K=null,O=[],Y=[],ht=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let rt=this,H=!1,J=null,C=null,j=null,mt=null;this._outputColorSpace=rn;let dt=0,et=0,Ct=null,gt=-1,St=null,At=new Pe,Zt=new Pe,ee=null,yt=new qt(0),Dt=0,R=n.width,Pt=n.height,zt=1,ct=null,Vt=null,Xt=new Pe(0,0,R,Pt),Me=new Pe(0,0,R,Pt),ye=!1,oe=new bi,Ze=new ba,ze=!1,nn=!1,Te=new Se,Tn=new lt,He=new Pe,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function fn(){return Ct===null?zt:1}let ot=o;function an(M,A){return n.getContext(M,A)}let Ee,_e,Ut,Ve,Kt,ne,Q,z,ut,Et,vt,Tt,Nt,Mt,xt,wt,st,_t,pt,Ft,Rt,Lt,Qt;try{let M={alpha:!0,depth:u,stencil:m,antialias:b,premultipliedAlpha:T,preserveDrawingBuffer:E,powerPreference:P,failIfMajorPerformanceCaveat:D};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Jt,!1),n.addEventListener("webglcontextrestored",le,!1),n.addEventListener("webglcontextcreationerror",kt,!1),ot===null){let A="webgl2";if(ot=an(A,M),ot===null)throw an(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(M){throw n.removeEventListener("webglcontextlost",Jt,!1),n.removeEventListener("webglcontextrestored",le,!1),n.removeEventListener("webglcontextcreationerror",kt,!1),re("WebGLRenderer: "+M.message),M}function ce(){Ee=new Qd(ot),Ee.init(),Rt=new I1(ot,Ee),_e=new Od(ot,Ee,t,Rt),Ut=new C1(ot,Ee),_e.reversedDepthBuffer&&I&&Ut.buffers.depth.setReversed(!0),C=ot.createFramebuffer(),j=ot.createFramebuffer(),mt=ot.createFramebuffer(),Ve=new Kd(ot),Kt=new m1,ne=new P1(ot,Ee,Ut,Kt,_e,Rt,Ve),Q=new Zd(rt),z=new jh(ot),Lt=new Dd(ot,z),ut=new Jd(ot,z,Ve,Lt),Et=new tp(ot,ut,z,Lt,Ve),_t=new jd(ot,_e,ne),xt=new Bd(Kt),vt=new p1(rt,Q,Ee,_e,Lt,xt),Tt=new N1(rt,Kt),Nt=new M1,Mt=new b1(Ee),st=new Nd(rt,Q,Ut,Et,G,T),wt=new R1(rt,Et,_e),Qt=new D1(ot,Ve,_e,Ut),pt=new Ud(ot,Ee,Ve),Ft=new $d(ot,Ee,Ve),Ve.programs=vt.programs,rt.capabilities=_e,rt.extensions=Ee,rt.properties=Kt,rt.renderLists=Nt,rt.shadowMap=wt,rt.state=Ut,rt.info=Ve}X!==yn&&(ht=new np(X,n.width,n.height,b,u,m));let It=new J0(rt,ot);this.xr=It,this.getContext=function(){return ot},this.getContextAttributes=function(){return ot.getContextAttributes()},this.forceContextLoss=function(){let M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return zt},this.setPixelRatio=function(M){M!==void 0&&(zt=M,this.setSize(R,Pt,!1))},this.getSize=function(M){return M.set(R,Pt)},this.setSize=function(M,A,w=!0){if(It.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}R=M,Pt=A,n.width=Math.floor(M*zt),n.height=Math.floor(A*zt),w===!0&&(n.style.width=M+"px",n.style.height=A+"px"),ht!==null&&ht.setSize(n.width,n.height),this.setViewport(0,0,M,A)},this.getDrawingBufferSize=function(M){return M.set(R*zt,Pt*zt).floor()},this.setDrawingBufferSize=function(M,A,w){R=M,Pt=A,zt=w,n.width=Math.floor(M*w),n.height=Math.floor(A*w),this.setViewport(0,0,M,A)},this.setEffects=function(M){if(X===yn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let A=0;A<M.length;A++)if(M[A].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ht.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(At)},this.getViewport=function(M){return M.copy(Xt)},this.setViewport=function(M,A,w,k){M.isVector4?Xt.set(M.x,M.y,M.z,M.w):Xt.set(M,A,w,k),Ut.viewport(At.copy(Xt).multiplyScalar(fn()).round())},this.getScissor=function(M){return M.copy(Me)},this.setScissor=function(M,A,w,k){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,A,w,k),Ut.scissor(Zt.copy(Me).multiplyScalar(fn()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(M){Ut.setScissorTest(ye=M)},this.setOpaqueSort=function(M){ct=M},this.setTransparentSort=function(M){Vt=M},this.getClearColor=function(M){return M.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(M=!0,A=!0,w=!0){let k=0;if(M){let B=!1;if(Ct!==null){let $=Ct.texture.format;B=U.has($)}if(B){let $=Ct.texture.type,it=N.has($),tt=st.getClearColor(),at=st.getClearAlpha(),ft=tt.r,bt=tt.g,Bt=tt.b;it?(V[0]=ft,V[1]=bt,V[2]=Bt,V[3]=at,ot.clearBufferuiv(ot.COLOR,0,V)):(W[0]=ft,W[1]=bt,W[2]=Bt,W[3]=at,ot.clearBufferiv(ot.COLOR,0,W))}else k|=ot.COLOR_BUFFER_BIT}A&&(k|=ot.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),w&&(k|=ot.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&ot.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),J=M},this.dispose=function(){n.removeEventListener("webglcontextlost",Jt,!1),n.removeEventListener("webglcontextrestored",le,!1),n.removeEventListener("webglcontextcreationerror",kt,!1),st.dispose(),Nt.dispose(),Mt.dispose(),ne.dispose(),Kt.dispose(),Q.dispose(),Et.dispose(),ut.dispose(),Lt.dispose(),Qt.dispose(),vt.dispose(),It.dispose(),It.removeEventListener("sessionstart",Lr),It.removeEventListener("sessionend",Ns),_.stop()};function Jt(M){M.preventDefault(),F0("WebGLRenderer: Context Lost."),H=!0}function le(){F0("WebGLRenderer: Context Restored."),H=!1;let M=Ve.autoReset,A=wt.enabled,w=wt.autoUpdate,k=wt.needsUpdate,B=wt.type;ce(),Ve.autoReset=M,wt.enabled=A,wt.autoUpdate=w,wt.needsUpdate=k,wt.type=B}function kt(M){re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ve(M){let A=M.target;A.removeEventListener("dispose",ve),Ie(A)}function Ie(M){Fe(M),Kt.remove(M)}function Fe(M){let A=Kt.get(M).programs;A!==void 0&&(A.forEach(function(w){vt.releaseProgram(w)}),M.isShaderMaterial&&vt.releaseShaderCache(M))}this.renderBufferDirect=function(M,A,w,k,B,$){A===null&&(A=Mn);let it=B.isMesh&&B.matrixWorld.determinantAffine()<0,tt=f(M,A,w,k,B);Ut.setMaterial(k,it);let at=w.index,ft=1;if(k.wireframe===!0){if(at=ut.getWireframeAttribute(w),at===void 0)return;ft=2}let bt=w.drawRange,Bt=w.attributes.position,Ot=bt.start*ft,ie=(bt.start+bt.count)*ft;$!==null&&(Ot=Math.max(Ot,$.start*ft),ie=Math.min(ie,($.start+$.count)*ft)),at!==null?(Ot=Math.max(Ot,0),ie=Math.min(ie,at.count)):Bt!=null&&(Ot=Math.max(Ot,0),ie=Math.min(ie,Bt.count));let be=ie-Ot;if(be<0||be===1/0)return;Lt.setup(B,k,tt,w,at);let me,se=pt;if(at!==null&&(me=z.get(at),se=Ft,se.setIndex(me)),B.isMesh)k.wireframe===!0?(Ut.setLineWidth(k.wireframeLinewidth*fn()),se.setMode(ot.LINES)):se.setMode(ot.TRIANGLES);else if(B.isLine){let Ne=k.linewidth;Ne===void 0&&(Ne=1),Ut.setLineWidth(Ne*fn()),B.isLineSegments?se.setMode(ot.LINES):B.isLineLoop?se.setMode(ot.LINE_LOOP):se.setMode(ot.LINE_STRIP)}else B.isPoints?se.setMode(ot.POINTS):B.isSprite&&se.setMode(ot.TRIANGLES);if(B.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ne=B._multiDrawStarts,Gt=B._multiDrawCounts,we=B._multiDrawCount,ge=at?z.get(at).bytesPerElement:1,Hn=Kt.get(k).currentProgram.getUniforms();for(let We=0;We<we;We++)Hn.setValue(ot,"_gl_DrawID",We),se.render(Ne[We]/ge,Gt[We])}else if(B.isInstancedMesh)se.renderInstances(Ot,be,B.count);else if(w.isInstancedBufferGeometry){let Ne=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,Gt=Math.min(w.instanceCount,Ne);se.renderInstances(Ot,be,Gt)}else se.render(Ot,be)};function qi(M,A,w,k){J!==null&&M.isNodeMaterial&&J.setObject(k,M),ze===!0&&xt.setState(M,w,!1),M.transparent===!0&&M.side===xn&&M.forceSinglePass===!1?(M.side=mn,M.needsUpdate=!0,e(M,A,k),M.side=wi,M.needsUpdate=!0,e(M,A,k),M.side=xn):e(M,A,k)}this.compile=function(M,A,w=null){w===null&&(w=M),J!==null&&J.renderStart(M,A,w),K=Mt.get(w),K.init(A),Y.push(K),w.traverseVisible(function(B){B.isLight&&B.layers.test(A.layers)&&(K.pushLight(B),B.castShadow&&K.pushShadow(B))}),M!==w&&M.traverseVisible(function(B){B.isLight&&B.layers.test(A.layers)&&(K.pushLight(B),B.castShadow&&K.pushShadow(B))}),K.setupLights(),J!==null&&J.updateLights(K.state.lightsArray),nn=this.localClippingEnabled,ze=xt.init(this.clippingPlanes,nn),ze===!0&&xt.setGlobalState(this.clippingPlanes,A),J!==null&&wt.render(K.state.shadowsArray,w,A);let k=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let $=B.material;if($)if(Array.isArray($))for(let it=0;it<$.length;it++){let tt=$[it];qi(tt,w,A,B),k.add(tt)}else qi($,w,A,B),k.add($)}),K=Y.pop(),J!==null&&J.renderEnd(),k},this.compileAsync=function(M,A,w=null){let k=this.compile(M,A,w);return new Promise(B=>{function $(){if(k.forEach(function(it){let at=Kt.get(it).currentProgram;(at===void 0||at.isReady())&&k.delete(it)}),k.size===0){B(M);return}setTimeout($,10)}Ee.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Fn=null;function Wi(M){Fn&&Fn(M)}function Lr(){_.stop()}function Ns(){_.start()}let _=new Hc;_.setAnimationLoop(Wi),typeof self<"u"&&_.setContext(self),this.setAnimationLoop=function(M){Fn=M,It.setAnimationLoop(M),M===null?_.stop():_.start()},It.addEventListener("sessionstart",Lr),It.addEventListener("sessionend",Ns),this.render=function(M,A){if(A!==void 0&&A.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;J!==null&&J.renderStart(M,A);let w=It.enabled===!0&&It.isPresenting===!0,k=ht!==null&&(Ct===null||w)&&ht.begin(rt,Ct);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(ht===null||ht.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(A),A=It.getCamera()),M.isScene===!0&&M.onBeforeRender(rt,M,A,Ct),K=Mt.get(M,Y.length),K.init(A),K.state.textureUnits=ne.getTextureUnits(),Y.push(K),Te.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Ze.setFromArrayCamera(A):oe.setFromProjectionMatrix(Te,Rn,A.reversedDepth),nn=this.localClippingEnabled,ze=xt.init(this.clippingPlanes,nn),nt=Nt.get(M,O.length),nt.init(),O.push(nt),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let it=rt.xr.getDepthSensingMesh();it!==null&&v(it,A,-1/0,rt.sortObjects)}v(M,A,0,rt.sortObjects),nt.finish(),J!==null&&J.updateLights(K.state.lightsArray),rt.sortObjects===!0&&nt.sort(ct,Vt),sn=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,sn&&st.addToRenderList(nt,M),this.info.autoReset===!0&&this.info.reset(),ze===!0&&xt.beginShadows();let B=K.state.shadowsArray;if(wt.render(B,M,A),ze===!0&&xt.endShadows(),(k&&ht.hasRenderPass())===!1){let it=nt.opaque,tt=nt.transmissive;if(K.setupLights(),A.isArrayCamera){let at=A.cameras;if(tt.length>0)for(let ft=0,bt=at.length;ft<bt;ft++){let Bt=at[ft];x(it,tt,M,Bt)}sn&&st.render(M);for(let ft=0,bt=at.length;ft<bt;ft++){let Bt=at[ft];r(nt,M,Bt,Bt.viewport)}}else tt.length>0&&x(it,tt,M,A),sn&&st.render(M),r(nt,M,A)}Ct!==null&&et===0&&(ne.updateMultisampleRenderTarget(Ct),ne.updateRenderTargetMipmap(Ct)),k&&ht.end(rt),M.isScene===!0&&M.onAfterRender(rt,M,A),Lt.resetDefaultState(),gt=-1,St=null,Y.pop(),Y.length>0?(K=Y[Y.length-1],ne.setTextureUnits(K.state.textureUnits),ze===!0&&xt.setGlobalState(rt.clippingPlanes,K.state.camera)):K=null,O.pop(),O.length>0?nt=O[O.length-1]:nt=null,J!==null&&J.renderEnd()};function v(M,A,w,k){if(M.visible===!1)return;if(M.layers.test(A.layers)){if(M.isGroup)w=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(A);else if(M.isLight)K.pushLight(M),M.castShadow&&K.pushShadow(M);else if(M.isSprite){let it=A.isArrayCamera?Ze:oe;if(!M.frustumCulled||M.intersectsFrustum(it)){k&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Te);let tt=Et.update(M),at=M.material;at.visible&&nt.push(M,tt,at,w,He.z,null,A)}}else if(M.isMesh||M.isLine||M.isPoints){let it=A.isArrayCamera?Ze:oe;if(!M.frustumCulled||M.intersectsFrustum(it)){let tt=Et.update(M),at=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),He.copy(tt.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(Te)),Array.isArray(at)){let ft=tt.groups;for(let bt=0,Bt=ft.length;bt<Bt;bt++){let Ot=ft[bt],ie=at[Ot.materialIndex];ie&&ie.visible&&nt.push(M,tt,ie,w,He.z,Ot,A)}}else at.visible&&nt.push(M,tt,at,w,He.z,null,A)}}}let $=M.children;for(let it=0,tt=$.length;it<tt;it++)v($[it],A,w,k)}function r(M,A,w,k){let{opaque:B,transmissive:$,transparent:it}=M;K.setupLightsView(w),ze===!0&&xt.setGlobalState(rt.clippingPlanes,w),k&&Ut.viewport(At.copy(k)),B.length>0&&g(B,A,w),$.length>0&&g($,A,w),it.length>0&&g(it,A,w),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function x(M,A,w,k){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;if(K.state.transmissionRenderTarget[k.id]===void 0){let Ot=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");K.state.transmissionRenderTarget[k.id]=new Ue(1,1,{generateMipmaps:!0,type:Ot?Qe:yn,minFilter:ui,samples:Math.max(4,_e.samples),stencilBuffer:m,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let $=K.state.transmissionRenderTarget[k.id],it=k.viewport||At;$.setSize(it.z*rt.transmissionResolutionScale,it.w*rt.transmissionResolutionScale);let tt=rt.getRenderTarget(),at=rt.getActiveCubeFace(),ft=rt.getActiveMipmapLevel();rt.setRenderTarget($),rt.getClearColor(yt),Dt=rt.getClearAlpha(),Dt<1&&rt.setClearColor(16777215,.5),rt.clear(),sn&&st.render(w);let bt=rt.toneMapping;rt.toneMapping=Qn;let Bt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),K.setupLightsView(k),ze===!0&&xt.setGlobalState(rt.clippingPlanes,k),g(M,w,k),ne.updateMultisampleRenderTarget($),ne.updateRenderTargetMipmap($),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ie=0,be=A.length;ie<be;ie++){let me=A[ie],{object:se,geometry:Ne,material:Gt,group:we}=me;if(Gt.side===xn&&se.layers.test(k.layers)){let ge=Gt.side;Gt.side=mn,Gt.needsUpdate=!0,i(se,w,k,Ne,Gt,we),Gt.side=ge,Gt.needsUpdate=!0,Ot=!0}}Ot===!0&&(ne.updateMultisampleRenderTarget($),ne.updateRenderTargetMipmap($))}rt.setRenderTarget(tt,at,ft),rt.setClearColor(yt,Dt),Bt!==void 0&&(k.viewport=Bt),rt.toneMapping=bt}function g(M,A,w){let k=A.isScene===!0?A.overrideMaterial:null;for(let B=0,$=M.length;B<$;B++){let it=M[B],{object:tt,geometry:at,group:ft}=it,bt=it.material;bt.allowOverride===!0&&k!==null&&(bt=k),tt.layers.test(w.layers)&&i(tt,A,w,at,bt,ft)}}function i(M,A,w,k,B,$){J!==null&&B.isNodeMaterial&&J.setObject(M,B),M.onBeforeRender(rt,A,w,k,B,$),M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(rt,A,w,k,M,$),B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=mn,B.needsUpdate=!0,rt.renderBufferDirect(w,A,k,B,M,$),B.side=wi,B.needsUpdate=!0,rt.renderBufferDirect(w,A,k,B,M,$),B.side=xn):rt.renderBufferDirect(w,A,k,B,M,$),M.onAfterRender(rt,A,w,k,B,$)}function s(M){let A=0;for(let w of M)w.texture!==null&&A++;return A}function e(M,A,w){A.isScene!==!0&&(A=Mn);let k=Kt.get(M),B=K.state.lights,$=K.state.shadowsArray,it=B.state.version,tt=vt.getParameters(M,B.state,$,A,w,K.state.lightProbeGridArray),at=vt.getProgramCacheKey(tt),ft=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,k.fog=A.fog;let bt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=Q.get(M.envMap||k.environment,bt),k.envMapRotation=k.environment!==null&&M.envMap===null?A.environmentRotation:M.envMapRotation,ft===void 0&&(M.addEventListener("dispose",ve),ft=new Map,k.programs=ft,k.programVariants=new Map);let Bt=ft.get(at);if(Bt!==void 0){if(k.currentProgram===Bt&&k.lightsStateVersion===it)return l(M,tt),Bt}else tt.uniforms=vt.getUniforms(M),J!==null&&M.isNodeMaterial&&J.build(M,w,tt),M.onBeforeCompile(tt,rt),Bt=vt.acquireProgram(tt,at),ft.set(at,Bt),k.uniforms=tt.uniforms;let Ot=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ot.clippingPlanes=xt.uniform),l(M,tt),k.needsLights=p(M),k.lightsStateVersion=it,k.needsLights&&(Ot.ambientLightColor.value=B.state.ambient,Ot.lightProbe.value=B.state.probe,Ot.sunLights.value=B.state.sun,Ot.sunLightShadows.value=B.state.sunShadow,Ot.directionalLights.value=B.state.directional,Ot.directionalLightShadows.value=B.state.directionalShadow,Ot.spotLights.value=B.state.spot,Ot.spotLightShadows.value=B.state.spotShadow,Ot.rectAreaLights.value=B.state.rectArea,Ot.ltc_1.value=B.state.rectAreaLTC1,Ot.ltc_2.value=B.state.rectAreaLTC2,Ot.pointLights.value=B.state.point,Ot.pointLightShadows.value=B.state.pointShadow,Ot.hemisphereLights.value=B.state.hemi,Ot.sunShadowMatrix.value=B.state.sunShadowMatrix,Ot.sunShadowCascade.value=B.state.sunShadowCascade,Ot.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ot.spotLightMatrix.value=B.state.spotLightMatrix,Ot.spotLightMap.value=B.state.spotLightMap,Ot.pointShadowMatrix.value=B.state.pointShadowMatrix),k.numLightProbeGrids=s(K.state.lightProbeGridArray),k.currentProgram=Bt,k.uniformsList=null,Bt}function a(M,A,w,k,B){let $=Kt.get(M),it=$.currentProgram.id+","+k+","+B,tt=$.programVariants.get(it);return tt===void 0?(tt=e(M,A,w),$.programVariants.set(it,tt)):($.currentProgram=tt,$.uniformsList=null,$.outputColorSpace=k,$.toneMapping=B),tt}function h(M){if(M.uniformsList===null){let A=M.currentProgram.getUniforms();M.uniformsList=Cs.seqWithValue(A.seq,M.uniforms)}return M.uniformsList}function l(M,A){let w=Kt.get(M);w.outputColorSpace=A.outputColorSpace,w.batching=A.batching,w.batchingColor=A.batchingColor,w.instancing=A.instancing,w.instancingColor=A.instancingColor,w.instancingMorph=A.instancingMorph,w.skinning=A.skinning,w.morphTargets=A.morphTargets,w.morphNormals=A.morphNormals,w.morphColors=A.morphColors,w.morphTargetsCount=A.morphTargetsCount,w.numClippingPlanes=A.numClippingPlanes,w.numIntersection=A.numClipIntersection,w.vertexAlphas=A.vertexAlphas,w.vertexTangents=A.vertexTangents,w.toneMapping=A.toneMapping}function f(M,A,w,k,B){A.isScene!==!0&&(A=Mn),ne.resetTextureUnits();let $=A.fog,it=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?A.environment:null,tt=Ct===null?rt.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:fe.workingColorSpace,at=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ft=Q.get(k.envMap||it,at),bt=k.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,Bt=!!w.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ot=!!w.morphAttributes.position,ie=!!w.morphAttributes.normal,be=!!w.morphAttributes.color,me=Qn;k.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(me=rt.toneMapping);let se=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Ne=se!==void 0?se.length:0,Gt=Kt.get(k),we=K.state.lights;if(ze===!0&&(nn===!0||M!==St)){let Re=M===St&&k.id===gt;xt.setState(k,M,Re)}let ge=!1,Hn=!1;k.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==we.state.version||B.isBatchedMesh&&Gt.batching===!1||!B.isBatchedMesh&&Gt.batching===!0||B.isBatchedMesh&&Gt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Gt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Gt.instancing===!1||!B.isInstancedMesh&&Gt.instancing===!0||B.isSkinnedMesh&&Gt.skinning===!1||!B.isSkinnedMesh&&Gt.skinning===!0||B.isInstancedMesh&&Gt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Gt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Gt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Gt.instancingMorph===!1&&B.morphTexture!==null||Gt.envMap!==ft||k.fog===!0&&Gt.fog!==$||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==xt.numPlanes||Gt.numIntersection!==xt.numIntersection)||Gt.vertexAlphas!==bt||Gt.vertexTangents!==Bt||Gt.morphTargets!==Ot||Gt.morphNormals!==ie||Gt.morphColors!==be||Gt.morphTargetsCount!==Ne||Gt.numLightProbeGrids!==s(K.state.lightProbeGridArray)?ge=!0:(Gt.outputColorSpace!==tt||Gt.toneMapping!==me)&&(Hn=!0):(ge=!0,Gt.__version=k.version);let We=Gt.currentProgram;(ge===!0||Hn===!0)&&(We=Hn===!0?a(k,A,B,tt,me):e(k,A,B),J&&k.isNodeMaterial&&J.onUpdateProgram(k,We,Gt));let Xi=!1,Vn=!1,Gn=!1,ue=We.getUniforms(),Ge=Gt.uniforms;if(Ut.useProgram(We.program)&&(Xi=!0,Vn=!0,Gn=!0),k.id!==gt&&(gt=k.id,Vn=!0),Xi||St!==M){Ut.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ue.setValue(ot,"projectionMatrix",M.projectionMatrix),ue.setValue(ot,"viewMatrix",M.matrixWorldInverse);let De=ue.map.cameraPosition;De!==void 0&&De.setValue(ot,Tn.setFromMatrixPosition(M.matrixWorld)),_e.logarithmicDepthBuffer&&ue.setValue(ot,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ue.setValue(ot,"isOrthographic",M.isOrthographicCamera===!0),St!==M&&(St=M,Vn=!0,Gn=!0)}if(Gt.needsLights&&(we.state.sunShadowMap.length>0&&ue.setValue(ot,"sunShadowMap",we.state.sunShadowMap,ne),we.state.directionalShadowMap.length>0&&ue.setValue(ot,"directionalShadowMap",we.state.directionalShadowMap,ne),we.state.spotShadowMap.length>0&&ue.setValue(ot,"spotShadowMap",we.state.spotShadowMap,ne),we.state.pointShadowMap.length>0&&ue.setValue(ot,"pointShadowMap",we.state.pointShadowMap,ne)),B.isSkinnedMesh){ue.setOptional(ot,B,"bindMatrix"),ue.setOptional(ot,B,"bindMatrixInverse");let Re=B.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(ot,"boneTexture",Re.boneTexture,ne))}B.isBatchedMesh&&(ue.setOptional(ot,B,"batchingTexture"),ue.setValue(ot,"batchingTexture",B._matricesTexture,ne),ue.setOptional(ot,B,"batchingIdTexture"),ue.setValue(ot,"batchingIdTexture",B._indirectTexture,ne),ue.setOptional(ot,B,"batchingColorTexture"),B._colorsTexture!==null&&ue.setValue(ot,"batchingColorTexture",B._colorsTexture,ne));let vn=w.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&_t.update(B,w,We),(Vn||Gt.receiveShadow!==B.receiveShadow)&&(Gt.receiveShadow=B.receiveShadow,ue.setValue(ot,"receiveShadow",B.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&A.environment!==null&&(Ge.envMapIntensity.value=A.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=O1()),Vn){if(ue.setValue(ot,"toneMappingExposure",rt.toneMappingExposure),Gt.needsLights&&d(Ge,Gn),$&&k.fog===!0&&Tt.refreshFogUniforms(Ge,$),Tt.refreshMaterialUniforms(Ge,k,zt,Pt,K.state.transmissionRenderTarget[M.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Re=Z,De=0;for(let Wt of K.state.lightProbeGridArray)Wt.texture!==null&&(Re.textures[De]=Wt.texture,Re.min[De]=Wt.boundingBox.min,Re.max[De]=Wt.boundingBox.max,Re.resolution[De]=Wt.resolution,De++);for(let Wt in Re)Re[Wt].length=De;Ge.probesSH.value=Re.textures,Ge.probesMin.value=Re.min,Ge.probesMax.value=Re.max,Ge.probesResolution.value=Re.resolution}Cs.upload(ot,h(Gt),Ge,ne)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Cs.upload(ot,h(Gt),Ge,ne),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ue.setValue(ot,"center",B.center),ue.setValue(ot,"modelViewMatrix",B.modelViewMatrix),ue.setValue(ot,"normalMatrix",B.normalMatrix),ue.setValue(ot,"modelMatrix",B.matrixWorld),k.uniformsGroups!==void 0){let Re=k.uniformsGroups;for(let De=0,Wt=Re.length;De<Wt;De++){let Yt=Re[De];Qt.update(Yt,We),Qt.bind(Yt,We)}}return We}function d(M,A){M.ambientLightColor.needsUpdate=A,M.lightProbe.needsUpdate=A,M.sunLights.needsUpdate=A,M.sunLightShadows.needsUpdate=A,M.directionalLights.needsUpdate=A,M.directionalLightShadows.needsUpdate=A,M.pointLights.needsUpdate=A,M.pointLightShadows.needsUpdate=A,M.spotLights.needsUpdate=A,M.spotLightShadows.needsUpdate=A,M.rectAreaLights.needsUpdate=A,M.hemisphereLights.needsUpdate=A}function p(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return Ct},this.setRenderTargetTextures=function(M,A,w){let k=Kt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Kt.get(M.texture).__webglTexture=A,Kt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:w,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,A){let w=Kt.get(M);w.__webglFramebuffer=A,w.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(M,A=0,w=0){Ct=M,dt=A,et=w;let k=null,B=!1,$=!1;if(M){let tt=Kt.get(M);if(tt.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(ot.FRAMEBUFFER,tt.__webglFramebuffer),At.copy(M.viewport),Zt.copy(M.scissor),ee=M.scissorTest,Ut.viewport(At),Ut.scissor(Zt),Ut.setScissorTest(ee),gt=-1;return}else if(tt.__webglFramebuffer===void 0)ne.setupRenderTarget(M);else if(tt.__hasExternalTextures)ne.rebindTextures(M,Kt.get(M.texture).__webglTexture,Kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let bt=M.depthTexture;if(tt.__boundDepthTexture!==bt){if(bt!==null&&Kt.has(bt)&&(M.width!==bt.image.width||M.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(M)}}let at=M.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&($=!0);let ft=Kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ft[A])?k=ft[A][w]:k=ft[A],B=!0):M.samples>0&&ne.useMultisampledRTT(M)===!1?k=Kt.get(M).__webglMultisampledFramebuffer:Array.isArray(ft)?k=ft[w]:k=ft,At.copy(M.viewport),Zt.copy(M.scissor),ee=M.scissorTest}else At.copy(Xt).multiplyScalar(zt).floor(),Zt.copy(Me).multiplyScalar(zt).floor(),ee=ye;if(w!==0&&(k=C),Ut.bindFramebuffer(ot.FRAMEBUFFER,k)&&Ut.drawBuffers(M,k),Ut.viewport(At),Ut.scissor(Zt),Ut.setScissorTest(ee),B){let tt=Kt.get(M.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_CUBE_MAP_POSITIVE_X+A,tt.__webglTexture,w)}else if($){let tt=A;for(let at=0;at<M.textures.length;at++){let ft=Kt.get(M.textures[at]);ot.framebufferTextureLayer(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0+at,ft.__webglTexture,w,tt)}}else if(M!==null&&w!==0){let tt=Kt.get(M.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,tt.__webglTexture,w)}gt=-1};function S(M){let A=Kt.get(M);return(A.__readFormat!==M.format||A.__readType!==M.type)&&(A.__readFormat=M.format,A.__readType=M.type,A.__formatReadable=_e.textureFormatReadable(M.format),A.__typeReadable=_e.textureTypeReadable(M.type)),A}this.readRenderTargetPixels=function(M,A,w,k,B,$,it,tt=0){if(!(M&&M.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it],Array.isArray(at)&&(at=at[0])),at){Ut.bindFramebuffer(ot.FRAMEBUFFER,at);try{let ft=M.textures[tt],bt=ft.format,Bt=ft.type;M.textures.length>1&&ot.readBuffer(ot.COLOR_ATTACHMENT0+tt);let Ot=S(ft);if(Ot.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=M.width-k&&w>=0&&w<=M.height-B&&ot.readPixels(A,w,k,B,Rt.convert(bt),Rt.convert(Bt),$)}finally{let ft=Ct!==null?Kt.get(Ct).__webglFramebuffer:null;Ut.bindFramebuffer(ot.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(M,A,w,k,B,$,it,tt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it],Array.isArray(at)&&(at=at[0])),at)if(A>=0&&A<=M.width-k&&w>=0&&w<=M.height-B){Ut.bindFramebuffer(ot.FRAMEBUFFER,at);let ft=M.textures[tt],bt=ft.format,Bt=ft.type;M.textures.length>1&&ot.readBuffer(ot.COLOR_ATTACHMENT0+tt);let Ot=S(ft);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=ot.createBuffer();ot.bindBuffer(ot.PIXEL_PACK_BUFFER,ie),ot.bufferData(ot.PIXEL_PACK_BUFFER,$.byteLength,ot.STREAM_READ),ot.readPixels(A,w,k,B,Rt.convert(bt),Rt.convert(Bt),0),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,null);let be=Ct!==null?Kt.get(Ct).__webglFramebuffer:null;Ut.bindFramebuffer(ot.FRAMEBUFFER,be);let me=ot.fenceSync(ot.SYNC_GPU_COMMANDS_COMPLETE,0);return ot.flush(),await dc(ot,me,4),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,ie),ot.getBufferSubData(ot.PIXEL_PACK_BUFFER,0,$),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,null),ot.deleteBuffer(ie),ot.deleteSync(me),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,A=null,w=0){let k=Math.pow(2,-w),B=Math.floor(M.image.width*k),$=Math.floor(M.image.height*k),it=A!==null?A.x:0,tt=A!==null?A.y:0;ne.setTexture2D(M,0),ot.copyTexSubImage2D(ot.TEXTURE_2D,w,0,0,it,tt,B,$),Ut.unbindTexture()},this.copyTextureToTexture=function(M,A,w=null,k=null,B=0,$=0){let it,tt,at,ft,bt,Bt,Ot,ie,be,me=M.isCompressedTexture?M.mipmaps[$]:M.image;if(w!==null)it=w.max.x-w.min.x,tt=w.max.y-w.min.y,at=w.isBox3?w.max.z-w.min.z:1,ft=w.min.x,bt=w.min.y,Bt=w.isBox3?w.min.z:0;else{let ue=Math.pow(2,-B);it=Math.floor(me.width*ue),tt=Math.floor(me.height*ue),M.isDataArrayTexture?at=me.depth:M.isData3DTexture?at=Math.floor(me.depth*ue):at=1,ft=0,bt=0,Bt=0}k!==null?(Ot=k.x,ie=k.y,be=k.z):(Ot=0,ie=0,be=0);let se=Rt.convert(A.format),Ne=Rt.convert(A.type),Gt;A.isData3DTexture?(ne.setTexture3D(A,0),Gt=ot.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(ne.setTexture2DArray(A,0),Gt=ot.TEXTURE_2D_ARRAY):(ne.setTexture2D(A,0),Gt=ot.TEXTURE_2D),Ut.activeTexture(ot.TEXTURE0),Ut.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,A.flipY),Ut.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Ut.pixelStorei(ot.UNPACK_ALIGNMENT,A.unpackAlignment);let we=Ut.getParameter(ot.UNPACK_ROW_LENGTH),ge=Ut.getParameter(ot.UNPACK_IMAGE_HEIGHT),Hn=Ut.getParameter(ot.UNPACK_SKIP_PIXELS),We=Ut.getParameter(ot.UNPACK_SKIP_ROWS),Xi=Ut.getParameter(ot.UNPACK_SKIP_IMAGES);Ut.pixelStorei(ot.UNPACK_ROW_LENGTH,me.width),Ut.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,me.height),Ut.pixelStorei(ot.UNPACK_SKIP_PIXELS,ft),Ut.pixelStorei(ot.UNPACK_SKIP_ROWS,bt),Ut.pixelStorei(ot.UNPACK_SKIP_IMAGES,Bt);let Vn=M.isDataArrayTexture||M.isData3DTexture,Gn=A.isDataArrayTexture||A.isData3DTexture;if(M.isDepthTexture){let ue=Kt.get(M),Ge=Kt.get(A),vn=Kt.get(ue.__renderTarget),Re=Kt.get(Ge.__renderTarget);Ut.bindFramebuffer(ot.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ut.bindFramebuffer(ot.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let De=0;De<at;De++)Vn&&(ot.framebufferTextureLayer(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,Kt.get(M).__webglTexture,B,Bt+De),ot.framebufferTextureLayer(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,$,be+De)),ot.blitFramebuffer(ft,bt,ft+it,bt+tt,Ot,ie,Ot+it,ie+tt,ot.DEPTH_BUFFER_BIT,ot.NEAREST);Ut.bindFramebuffer(ot.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(ot.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||Kt.has(M)){let ue=Kt.get(M),Ge=Kt.get(A);Ut.bindFramebuffer(ot.READ_FRAMEBUFFER,j),Ut.bindFramebuffer(ot.DRAW_FRAMEBUFFER,mt);for(let vn=0;vn<at;vn++)Vn?ot.framebufferTextureLayer(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ue.__webglTexture,B,Bt+vn):ot.framebufferTexture2D(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,ue.__webglTexture,B),Gn?ot.framebufferTextureLayer(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,Ge.__webglTexture,$,be+vn):ot.framebufferTexture2D(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,Ge.__webglTexture,$),B!==0?ot.blitFramebuffer(ft,bt,ft+it,bt+tt,Ot,ie,Ot+it,ie+tt,ot.COLOR_BUFFER_BIT,ot.NEAREST):Gn?ot.copyTexSubImage3D(Gt,$,Ot,ie,be+vn,ft,bt,it,tt):ot.copyTexSubImage2D(Gt,$,Ot,ie,ft,bt,it,tt);Ut.bindFramebuffer(ot.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(ot.DRAW_FRAMEBUFFER,null)}else Gn?M.isDataTexture||M.isData3DTexture?ot.texSubImage3D(Gt,$,Ot,ie,be,it,tt,at,se,Ne,me.data):A.isCompressedArrayTexture?ot.compressedTexSubImage3D(Gt,$,Ot,ie,be,it,tt,at,se,me.data):ot.texSubImage3D(Gt,$,Ot,ie,be,it,tt,at,se,Ne,me):M.isDataTexture?ot.texSubImage2D(ot.TEXTURE_2D,$,Ot,ie,it,tt,se,Ne,me.data):M.isCompressedTexture?ot.compressedTexSubImage2D(ot.TEXTURE_2D,$,Ot,ie,me.width,me.height,se,me.data):ot.texSubImage2D(ot.TEXTURE_2D,$,Ot,ie,it,tt,se,Ne,me);Ut.pixelStorei(ot.UNPACK_ROW_LENGTH,we),Ut.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,ge),Ut.pixelStorei(ot.UNPACK_SKIP_PIXELS,Hn),Ut.pixelStorei(ot.UNPACK_SKIP_ROWS,We),Ut.pixelStorei(ot.UNPACK_SKIP_IMAGES,Xi),$===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&ot.generateMipmap(Gt),Ut.unbindTexture()},this.initRenderTarget=function(M){Kt.get(M).__webglFramebuffer===void 0&&ne.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ne.setTextureCube(M,0):M.isData3DTexture?ne.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ne.setTexture2DArray(M,0):ne.setTexture2D(M,0),Ut.unbindTexture()},this.resetState=function(){dt=0,et=0,Ct=null,Ut.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var Fs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},z1=new Ui(-1,1,1,-1,0,1),$0=class extends _n{constructor(){super(),this.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tn([0,2,0,0,2,0],2))}},H1=new $0,Kn=class{constructor(t){this._mesh=new Oe(H1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ko=class extends gn{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pi.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Kn(this.material)}render(t,n,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pr=class extends gn{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,o){let u=t.getContext(),m=t.state;m.buffers.color.setMask(!1),m.buffers.depth.setMask(!1),m.buffers.color.setLocked(!0),m.buffers.depth.setLocked(!0);let y,b;this.inverse?(y=0,b=1):(y=1,b=0),m.buffers.stencil.setTest(!0),m.buffers.stencil.setOp(u.REPLACE,u.REPLACE,u.REPLACE),m.buffers.stencil.setFunc(u.ALWAYS,y,4294967295),m.buffers.stencil.setClear(b),m.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),m.buffers.color.setLocked(!1),m.buffers.depth.setLocked(!1),m.buffers.color.setMask(!0),m.buffers.depth.setMask(!0),m.buffers.stencil.setLocked(!1),m.buffers.stencil.setFunc(u.EQUAL,1,4294967295),m.buffers.stencil.setOp(u.KEEP,u.KEEP,u.KEEP),m.buffers.stencil.setLocked(!0)}},Lo=class extends gn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var No=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let o=t.getSize(new $t);this._width=o.width,this._height=o.height,n=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ko(Fs),this.copyPass.material.blending=hi,this.timer=new ur}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let n=this.renderer.getRenderTarget(),o=!1;for(let u=0,m=this.passes.length;u<m;u++){let y=this.passes[u];if(y.enabled!==!1){if(y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(u),y.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),y.needsSwap){if(o){let b=this.renderer.getContext(),T=this.renderer.state.buffers.stencil;T.setFunc(b.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),T.setFunc(b.EQUAL,1,4294967295)}this.swapBuffers()}Pr!==void 0&&(y instanceof Pr?o=!0:y instanceof Lo&&(o=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new $t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let o=this._width*this._pixelRatio,u=this._height*this._pixelRatio;this.renderTarget1.setSize(o,u),this.renderTarget2.setSize(o,u);for(let m=0;m<this.passes.length;m++)this.passes[m].setSize(o,u)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Do=class extends gn{constructor(t,n,o=null,u=null,m=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=o,this.clearColor=u,this.clearAlpha=m,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qt}render(t,n,o){let u=t.autoClear;t.autoClear=!1;let m,y;this.overrideMaterial!==null&&(y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(m=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(m),this.overrideMaterial!==null&&(this.scene.overrideMaterial=y),t.autoClear=u}};var Kc={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ks=class c extends gn{constructor(t,n=1,o,u){super(),this.strength=n,this.radius=o,this.threshold=u,this.resolution=t!==void 0?new $t(t.x,t.y):new $t(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let m=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(m,y,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let P=0;P<this.nMips;P++){let D=new Ue(m,y,{type:Qe,depthBuffer:!1});D.texture.name="UnrealBloomPass.h"+P,D.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(D);let I=new Ue(m,y,{type:Qe,depthBuffer:!1});I.texture.name="UnrealBloomPass.v"+P,I.texture.generateMipmaps=!1,this.renderTargetsVertical.push(I),m=Math.round(m/2),y=Math.round(y/2)}let b=Kc;this.highPassUniforms=pi.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=u,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];let T=[6,10,14,18,22];m=Math.round(this.resolution.x/2),y=Math.round(this.resolution.y/2);for(let P=0;P<this.nMips;P++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(T[P])),this.separableBlurMaterials[P].uniforms.invSize.value=new $t(1/m,1/y),m=Math.round(m/2),y=Math.round(y/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let E=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=E,this.bloomTintColors=[new lt(1,1,1),new lt(1,1,1),new lt(1,1,1),new lt(1,1,1),new lt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pi.clone(Fs.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:Fs.vertexShader,fragmentShader:Fs.fragmentShader,premultipliedAlpha:!0,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new On,this._fsQuad=new Kn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let o=Math.round(t/2),u=Math.round(n/2);this.renderTargetBright.setSize(o,u);for(let m=0;m<this.nMips;m++)this.renderTargetsHorizontal[m].setSize(o,u),this.renderTargetsVertical[m].setSize(o,u),this.separableBlurMaterials[m].uniforms.invSize.value=new $t(1/o,1/u),o=Math.round(o/2),u=Math.round(u/2)}render(t,n,o,u,m){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let y=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),m&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let b=this.renderTargetBright;for(let T=0;T<this.nMips;T++)this._fsQuad.material=this.separableBlurMaterials[T],this.separableBlurMaterials[T].uniforms.colorTexture.value=b.texture,this.separableBlurMaterials[T].uniforms.direction.value=c.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[T]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[T].uniforms.colorTexture.value=this.renderTargetsHorizontal[T].texture,this.separableBlurMaterials[T].uniforms.direction.value=c.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[T]),t.clear(),this._fsQuad.render(t),b=this.renderTargetsVertical[T];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,m&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=y}_getSeparableBlurMaterial(t){let n=[],o=t/3;for(let y=0;y<t;y++)n.push(.39894*Math.exp(-.5*y*y/(o*o))/o);let u=[],m=[];for(let y=1;y<t;y+=2){let b=n[y],T=y+1<t?n[y+1]:0,E=b+T;u.push((y*b+(y+1)*T)/E),m.push(E)}return new Be({defines:{KERNEL_PAIRS:u.length},uniforms:{colorTexture:{value:null},invSize:{value:new $t(.5,.5)},direction:{value:new $t(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:u},gaussianWeights:{value:m}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ks.BlurDirectionX=new $t(1,0);ks.BlurDirectionY=new $t(0,1);var Ir=new lt;function In(c,t,n,o,u,m){let y=2*Math.PI*u/4,b=Math.max(m-2*u,0),T=Math.PI/4;Ir.copy(t),Ir[o]=0,Ir.normalize();let E=.5*y/(y+b),P=1-Ir.angleTo(c)/T;return Math.sign(Ir[n])===1?P*E:b/(y+b)+E+E*(1-P)}var Uo=class c extends Zn{constructor(t=1,n=1,o=1,u=2,m=.1){let y=u*2+1;if(m=Math.min(t/2,n/2,o/2,m),super(1,1,1,y,y,y),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:o,segments:u,radius:m},y===1)return;let b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;let T=new lt,E=new lt,P=new lt(t,n,o).divideScalar(2).subScalar(m),D=this.attributes.position.array,I=this.attributes.normal.array,L=this.attributes.uv.array,G=D.length/6,X=new lt,U=.5/y;for(let N=0,V=0;N<D.length;N+=3,V+=2)switch(T.fromArray(D,N),E.copy(T),E.x-=Math.sign(E.x)*U,E.y-=Math.sign(E.y)*U,E.z-=Math.sign(E.z)*U,E.normalize(),D[N+0]=P.x*Math.sign(T.x)+E.x*m,D[N+1]=P.y*Math.sign(T.y)+E.y*m,D[N+2]=P.z*Math.sign(T.z)+E.z*m,I[N+0]=E.x,I[N+1]=E.y,I[N+2]=E.z,Math.floor(N/G)){case 0:X.set(1,0,0),L[V+0]=In(X,E,"z","y",m,o),L[V+1]=1-In(X,E,"y","z",m,n);break;case 1:X.set(-1,0,0),L[V+0]=1-In(X,E,"z","y",m,o),L[V+1]=1-In(X,E,"y","z",m,n);break;case 2:X.set(0,1,0),L[V+0]=1-In(X,E,"x","z",m,t),L[V+1]=In(X,E,"z","x",m,o);break;case 3:X.set(0,-1,0),L[V+0]=1-In(X,E,"x","z",m,t),L[V+1]=1-In(X,E,"z","x",m,o);break;case 4:X.set(0,0,1),L[V+0]=1-In(X,E,"x","y",m,t),L[V+1]=1-In(X,E,"y","x",m,n);break;case 5:X.set(0,0,-1),L[V+0]=In(X,E,"x","y",m,t),L[V+1]=1-In(X,E,"y","x",m,n);break}}static fromJSON(t){return new c(t.width,t.height,t.depth,t.segments,t.radius)}};var Fr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Oo=class extends gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=pi.clone(Fr.uniforms),this.material=new ys({name:Fr.name,uniforms:this.uniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader}),this._fsQuad=new Kn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bo=[[34.95,29.35],[34.65,28.1],[35.2,28.05],[35.69,27.35],[36.45,26.23],[37.27,25.02],[38.06,24.09],[38.5,23.6],[39.03,22.8],[39.15,21.5],[39.5,20.6],[40.27,20.15],[41.08,19.13],[41.5,18.3],[42.3,17.4],[42.55,16.89],[42.78,16.4],[43.2,16.7],[43.15,17.3],[43.4,17.55],[44.2,17.4],[45.2,17.43],[46.3,17.25],[47,16.95],[47.45,17.1],[48.2,18.15],[49.1,18.6],[52,19],[52.8,17.35],[53.1,16.65],[54.1,17],[54.7,17],[55.3,17.4],[56.3,17.95],[56.7,18.6],[57.8,19],[57.7,19.65],[57.8,20.2],[58.2,20.6],[58.6,20.5],[59.3,21.4],[59.8,22.5],[59.5,22.6],[58.9,23.25],[58.55,23.62],[57.9,23.75],[56.75,24.35],[56.36,25.1],[56.27,25.6],[56.4,26.35],[56.05,26.05],[55.95,25.8],[55.25,25.25],[54.35,24.45],[52.7,24.15],[51.6,24.2],[51.4,24.6],[51.65,25.2],[51.6,25.8],[51.25,26.15],[50.85,25.6],[50.72,25],[50.65,24.8],[50.35,25.4],[50.15,25.7],[50.2,26.3],[50.1,26.6],[49.65,27.05],[49.2,27.5],[48.8,27.8],[48.5,28.4],[48.2,29],[48.05,29.35],[47.8,29.4],[48.1,29.6],[47.95,30],[47.1,30.05],[46.55,29.1],[44.7,29.2],[42,31.1],[40.4,31.95],[39.2,32.15],[37,31.5],[38,30.5],[37.5,30],[36.07,29.2]],j0=.3,V1=j0*Math.cos(24.6*Math.PI/180),jc=(c,t)=>[(c-51)*V1,(t-24.6)*j0],Ci=[["Manama",50.56,26.15],["Riyadh",46.7,24.7],["Kuwait City",47.95,29.3],["Doha",51.5,25.3],["Dubai",55.3,25.15],["Muscat",58.4,23.5]].map(([c,t,n])=>{let[o,u]=jc(t,n);return{name:c,x:o,y:u}}),G1=[[46.7,24.7,1],[39.3,21.5,.9],[39.8,21.4,.8],[39.6,24.5,.6],[49.9,26.4,.9],[49.6,25.3,.6],[47.9,29.3,.9],[51.5,25.3,.9],[54.5,24.4,.8],[55.3,25.1,1],[58.3,23.5,.8],[56.7,24.3,.4],[54.1,17.1,.5],[42.6,18.2,.5],[44,26.3,.5],[41.7,27.5,.4],[36.6,28.4,.4],[42.6,17,.4]],q1=(c,t)=>{let n=!1;for(let o=0,u=Bo.length-1;o<Bo.length;u=o++){let[m,y]=Bo[o],[b,T]=Bo[u];y>t!=T>t&&c<(b-m)*(t-y)/(T-y)+m&&(n=!n)}return n},kr=[],K0=.36;for(let c=0,t=16.4;t<32.3;t+=K0,c++)for(let n=34.4+c%2*.2;n<60;n+=K0*1.1){if(!q1(n,t))continue;let[o,u]=jc(n,t),m=Math.abs(Math.sin(n*91.7+t*47.3)*43758.5453)%1,y=Math.max(...G1.map(([b,T,E])=>E*Math.exp(-((b-n)**2+(T-t)**2)/.55)));kr.push({x:o,y:u,luck:m,far:Math.hypot(o-Ci[0].x,u-Ci[0].y),light:y>.12+m*.5?Math.min(1,y+.35):m>.985?.5:0})}var tl=K0*j0;var Ls=matchMedia("(prefers-reduced-motion: reduce)").matches,el=document.getElementById("stage"),F=(c,t=0,n=1)=>Math.min(n,Math.max(t,c)),q=c=>c*c*(3-2*c),Le=D0.lerp;function W1(){let c=new Po({canvas:el,antialias:!1,powerPreference:"high-performance"});c.toneMapping=zi,c.toneMappingExposure=1.15;let t=new Ms,n=new qt("#06122b");t.background=n,t.fog=new Ks(n,11,30);let o=new dn(32,1,.1,80),u=new Ms;u.background=new qt("#081228");let m=(_,v,r,x,g,i,s)=>{let e=new On({color:new qt(_).multiplyScalar(v),side:xn}),a=new Oe(new Cn(r,x),e);a.position.set(g,i,s),a.lookAt(0,0,0),u.add(a)};m("#ffffff",9,10,2.2,0,8,3);let y=document.createElement("canvas");y.width=y.height=512;let b=y.getContext("2d"),T=b.createLinearGradient(0,0,512,420);for(let[_,v]of[[0,"#1a1a1e"],[.2,"#4a4238"],[.32,"#fff6e6"],[.4,"#8d8172"],[.52,"#2a2a30"],[.62,"#c9bda8"],[.7,"#fffaf0"],[.8,"#55504a"],[1,"#16181f"]])T.addColorStop(_,v);b.fillStyle=T,b.fillRect(0,0,512,512);let E=new xs(y);E.colorSpace=rn;let P=new Oe(new Cn(13,13),new On({map:E,color:new qt(2.3,2.3,2.3),side:xn}));P.position.set(-6.5,.5,6),P.lookAt(0,0,0),u.add(P);let D=document.createElement("canvas");D.width=D.height=256;let I=D.getContext("2d"),L=I.createLinearGradient(0,0,256,256);for(let[_,v]of[[0,"#0d1526"],[.3,"#33415e"],[.46,"#dfe7f8"],[.56,"#73829f"],[.75,"#1b2740"],[1,"#4a5b7d"]])L.addColorStop(_,v);I.fillStyle=L,I.fillRect(0,0,256,256);let G=new xs(D);G.colorSpace=rn;let X=new Oe(new Cn(18,12),new On({map:G,color:new qt(1.5,1.5,1.5),side:xn}));X.position.set(3,2,11),X.lookAt(0,0,0),u.add(X),m("#b4c4e8",.4,16,3,0,-8,6),m("#b4c4e8",.8,9,4,2,9,-6),m("#ffffff",5,.8,9,-9,1,1),m("#ffe2ad",6,2.4,7,8,2,2),m("#5f93ff",5,7,5,3,-3,-9),m("#2c62d8",3,12,2,0,-7,3),m("#ffffff",5,5,.6,2,2,9),t.environment=new Ps(c).fromScene(u,.008,.1,100,{size:512}).texture;let U=new Ss("#fff1d6",1.5);U.position.set(4,6,6);let N=new Ss("#4d86ff",1.6);N.position.set(-6,2,-6),t.add(U,N);let V=240,W=Math.PI*2,Z=new Uo(1,.3,.16,3,.035),nt=new Di({color:"#ffffff",metalness:1,roughness:.17}),K=new Ni(Z,nt,V);K.frustumCulled=!1;let O=new si;O.add(K);let Y=new Oe(new or(.85,4),new Di({color:"#d29a3c",metalness:1,roughness:.2,emissive:"#ffb545",emissiveIntensity:.9}));O.add(Y),t.add(O),O.position.y=-.14;let ht=new qt("#d69d3d"),rt=new qt("#2557a8"),H=new lt,J=new lt,C=new lt,j=new lt,mt=new Se,dt=(_,v,r,x)=>_.setFromRotationMatrix(mt.makeBasis(v,r,x)),et=Array.from({length:V},(_,v)=>Math.abs(Math.sin(v*127.1)*43758.5453)%1),Ct=[6,9,9,6,9,21,21,9,9,21,21,9,6,9,9,6],gt=[2,3,3,2,3,7,7,3,3,7,7,3,2,3,3,2],St=[[0,7,0,8],[7,12,0,4],[7,12,4,8],[0,4,8,20],[4,12,8,14],[4,12,14,20]],At=[];[[0,0,26],[1,0,19],[0,1,17],[-1,0,22],[0,-1,20],[1,1,12],[-1,1,14],[-1,-1,15],[1,-1,16],[2,0,9],[-2,0,11],[0,2,8],[0,-2,10],[2,1,6],[-2,-1,7],[-2,1,5],[2,-1,7],[1,2,5],[-1,2,5],[1,-2,3],[-1,-2,3]].forEach(([_,v,r])=>{for(let x=0;x<r;x++)At.push([_,v,x,r])});let Zt=[(()=>{let v=[];for(let i=0;i<7;i++){let s=1-(i+.5)/7,e=Math.sqrt(1-s*s),a=i*2.39996;v.push([Math.cos(a)*e,s,Math.sin(a)*e])}let r=new lt,x=new lt,g=new lt;return(i,s,e)=>{let a=s/11%1;if(i<30){let w=1-(i+.5)/30*2,k=Math.sqrt(1-w*w),B=i*2.39996;C.set(Math.cos(B)*k,w,Math.sin(B)*k),e.p.copy(C).multiplyScalar(.52+Math.sin(s*1.6)*.02),H.set(-C.z,0,C.x),H.lengthSq()<1e-6&&H.set(1,0,0),H.normalize(),J.crossVectors(C,H),dt(e.q,H,J,C),e.k=.36,e.h=1.2,e.d=1.2,e.g=.75+.25*Math.sin(s*1.6);return}let h=i-30,l=h%7,f=Math.floor(h/7);r.set(...v[l]),x.set(0,1,0).cross(r),x.lengthSq()<1e-4&&x.set(1,0,0),x.normalize(),g.crossVectors(r,x);let d=1.35+l*.17,p=f/30*W+s*(.12+l*.025)*(l%2?-1:1);e.p.copy(x).multiplyScalar(Math.cos(p)*d).addScaledVector(g,Math.sin(p)*d),H.copy(x).multiplyScalar(-Math.sin(p)).addScaledVector(g,Math.cos(p)),dt(e.q,H,r,C.crossVectors(H,r)),e.k=W*d/30*.82,e.h=.07/.3/e.k,e.d=.14/.16/e.k;let S=q(F((a-.04-l*.075)/.06)),M=q(F((a-.86)/.1)),A=a>.6&&a<.86?.15*Math.sin((a-.6)/.26*Math.PI):0;e.g=Math.min(1,S*(1-M)*.85+A)}})(),(_,v,r,x)=>{let[g,i,s,e]=At[_],a=F(x*2.1+.45-s/26*.95-et[_]*.1);r.p.set(g*.74,-2.45+s*.19+(1-q(F(a*4)))*(2.4+et[_]*2),i*.74),r.q.identity(),r.k=.62,r.d=6,r.g=s===e-1||g===0&&i===0?1:0},(_,v,r,x)=>{let g=Math.floor(_/20),i=_%20,s=i%2,e=Math.floor(i/2),a=.35+.65*q(F(x*1.8+.1)),h=(g/11-.5)*2.75*a+Math.sin(v*.5+g*.4)*.025;H.set(Math.sin(h),0,Math.cos(h)),r.p.copy(H).multiplyScalar(.62+s*1.06).setY((e-4.5)*.335),r.p.z-=1,J.set(0,1,0),C.crossVectors(H,J),dt(r.q,H,J,C),r.k=1.04,r.d=.3,r.g=g===0||g===11||g%3===1&&e===8?1:0},(_,v,r,x)=>{let g=q(F(x*2));if(_<120){let i=_%60/60*W+v*.05;H.set(Math.cos(i),Math.sin(i),0),r.p.copy(H).multiplyScalar(1.72).setZ(_<60?.13:-.13),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=.46,r.h=1.2,r.d=2.6}else if(_<160){let i=_-120,s=Math.floor(i/4),e=i%4*(Math.PI/2);H.set(Math.SQRT1_2,-Math.SQRT1_2,0),J.set(Math.SQRT1_2,Math.SQRT1_2,0),r.p.copy(H).multiplyScalar(2.2+s*.2).addScaledVector(J,Math.cos(e)*.15).setZ(Math.sin(e)*.15),dt(r.q,J,H.negate(),C.set(0,0,1)),r.k=.36,r.h=1.6,r.d=3,r.g=s<2?1:0}else{let i=_-160,s=Math.sqrt((i+.5)/80),e=i*2.39996,a=q(F(g*1.6-s*1.5));r.p.set(Math.cos(e)*s*1.3,Math.sin(e)*s*1.3,a*.45+Math.sin(v*1.2-s*5)*.06),r.q.identity(),r.k=.21+a*.03,r.h=2.4,r.g=a}},(()=>{let _=[[-2.75,1.95,.6],[2.7,.5,.6],[-2.6,-1.75,.6]];return(v,r,x)=>{if(v<180){let d=Math.floor(v/20),p=v%20/20*W+(d%2?.16:0)+r*.06*(d%3===1?-1:1),S=d%3===1?1.5:1.72;H.set(Math.cos(p),0,Math.sin(p)),x.p.copy(H).multiplyScalar(S).setY((d-4)*.42),C.set(-H.z,0,H.x),dt(x.q,H,J.set(0,1,0),C.negate()),x.k=.9,x.h=1.15,x.g=d%3===1?.85+.15*Math.sin(r*1.4+d):0;return}let g=v-180,i=Math.floor(g/20),s=g%20,[e,a,h]=_[i],l=(d,p,S)=>{x.k=d,x.h=p/.3/d,x.d=S/.16/d};if(x.q.identity(),x.g=0,s<14){let d=(r*.32+s/14+i*.21)%1;H.set(e,a,h),J.set(e,a,h).setLength(1.75).setZ(.35).setY(a*.55),x.p.copy(H).lerp(J,d),l(.11,.11,.11),x.g=.9,x.k*=Math.sin(d*Math.PI)*.9+.1;return}let f=s-14;if(x.p.set(e,a,h),i===0)f===0?l(1,.68,.06):f===1?(l(1,.11,.08),x.p.y+=.29,x.p.z+=.04,x.g=.9):f===2?(l(.42,.34,.06),x.p.x-=.22,x.p.y-=.04,x.p.z+=.05,x.g=.3):f===3?(l(.36,.06,.06),x.p.x+=.24,x.p.y+=.04,x.p.z+=.05,x.g=.15):f===4?(l(.3,.06,.06),x.p.x+=.21,x.p.y-=.1,x.p.z+=.05,x.g=.15):x.k=.001;else if(i===1)if(f===0)l(.9,.58,.06);else if(f===1||f===2){let d=f===1?-1:1;x.q.setFromAxisAngle(C.set(0,0,1),d*.56),l(.53,.07,.06),x.p.x+=d*.22,x.p.y+=.12,x.p.z+=.05,x.g=.9}else x.k=.001;else f===0?l(.58,.95,.06):f<4?(l(.4,.18,.06),x.p.y+=.28-(f-1)*.27,x.p.z+=.05,x.g=f===1?.85:.2):x.k=.001;x.p.y+=Math.sin(r*.8+i*2)*.05}})(),(_,v,r,x)=>{let g=1-(_+.5)/V*2,i=_*2.39996,s=Math.sqrt(1-g*g);C.set(Math.cos(i)*s,g,Math.sin(i)*s);let e=1-q(F(x*1.5-et[_]*.35));r.p.copy(C).multiplyScalar(2.02+e*(.35+et[_]*1.1)),H.set(-C.z,0,C.x).normalize(),J.crossVectors(C,H),dt(r.q,H,J,C),r.q.multiply(R.setFromAxisAngle(H.set(1,0,0),e*1.1)),r.k=.66,r.h=2.1,r.g=_%8===0?1:0},(_,v,r)=>{let x=_%4,g=Math.floor(_/4)/60*W+v*.16,i=(e,a)=>{let h=Math.sin(e),l=Math.cos(e),f=1+h*h*.55;return a.set(l*2.75/f,h*l*3.1/f,h*.85)};i(g,r.p),i(g+.02,H).sub(r.p).normalize(),C.set(0,0,1),J.crossVectors(C,H).normalize(),C.crossVectors(H,J);let s=g*1.5+x*Math.PI/2;r.p.addScaledVector(J,Math.cos(s)*.34).addScaledVector(C,Math.sin(s)*.34),dt(r.q,H,J,C),r.q.multiply(R.setFromAxisAngle(H.set(1,0,0),s)),r.k=.52,r.g=x===0?1:0},(_,v,r,x)=>{let g=Math.floor(_/8),i=_%8,s=g/30*W*1.15+.4,e=.75+i*.235;H.set(Math.cos(s),0,Math.sin(s)),r.p.copy(H).multiplyScalar(e).setY(-2.35+g*.163),C.set(-H.z,0,H.x),dt(r.q,C.clone(),J.set(0,1,0),H.clone().negate()),r.k=.36+i*.085,r.d=1.5,r.g=q(F(x*16-g))*(g<13?1:0)},(_,v,r,x)=>{let g=Math.floor(_/80),i=_%80/80*W+v*.1*(g===1?-1:1),s=Math.cos(i),e=Math.sin(i);g===1?(H.set(0,e,s),J.set(1,0,0)):(H.set(s,e,0),J.set(0,0,1)),C.crossVectors(H,J),r.p.copy(H).multiplyScalar(1.2),r.p.y+=(1-g)*1.62,dt(r.q,H,J,C),r.k=.5,r.h=1.5,r.g=q(F(x*6-g*1.9+.4))},(_,v,r)=>{let x=_%24,g=Math.floor(_/24),i=(x-11.5)*.86,s=3.2-g*1.05,e=Math.sin(i*.55+v*.5)*.28+Math.sin(s*.8-v*.4+i*.2)*.24;r.p.set(i+g%2*.43,-2.75+e,s),r.q.setFromEuler(ct.set(-.5+Math.cos(s*.8-v*.4)*.2,0,Math.cos(i*.55+v*.5)*.18)),r.k=.8,r.g=(x+g*5)%9===0?1:0},(()=>{let x=new ke,g=new lt;return(i,s,e)=>{R.setFromEuler(ct.set(.1,.35+Math.sin(s*.25)*.15,0)),e.q.copy(R),e.g=0;let a=Math.floor(s/3.2),h=s/3.2%1,l=a%12,f=h>=.4+.02;if(i<66){let d=i%6,p=Math.floor(i/6),S=(d-2.5)*.18,M=(5-p)*.18,A=p>=1&&p<=4&&d>=1&&d<=4,w=p===6&&d<=4||p===7&&d<=2,k=p===9,B=(h-.4)*3.2,$=Math.hypot(S-.1,M+.35),it=B>0&&B<1.3?Math.exp(-(($-B*1.5)**2)/.015)*(1-B/1.3):0;e.k=.165,e.h=.165/.3/.165,e.d=.04/.16/.165,e.p.set(-.2+S,M,.04+(A?.03:0)+it*.12),e.g=Math.min(1,(k?.75:A?.22:w?.08:0)+it)}else if(i===66)e.k=1.24,e.h=2.24/.3/1.24,e.d=.08/.16/1.24,e.p.set(-.2,-.09,-.03);else if(i<74){let d=q(F((h-.2)/.2))-q(F((h-.48)/.27));x.setFromEuler(ct.set(0,-.65+d*.55,.28-d*.22)),g.set(1.3+(-.2+.15-1.3)*d,.35-.7*d,.85-.6*d);let p=i-67;p===0?(e.k=1.6,e.h=1/.3/1.6,e.d=.05/.16/1.6,e.p.set(0,0,0),e.g=.18):p===1?(e.k=.26,e.h=.2/.3/.26,e.d=.03/.16/.26,e.p.set(-.5,.12,.035),e.g=1):p<6?(e.k=.27,e.h=.06/.3/.27,e.d=.03/.16/.27,e.p.set(-.54+(p-2)*.36,-.22,.035),e.g=.55):(e.k=.6,e.h=.05/.3/.6,e.d=.03/.16/.6,e.p.set(-.42,-.38,.035),e.g=.3),e.p.applyQuaternion(x).add(g),e.q.copy(R).multiply(x)}else if(i<90){let d=i-74,p=3+l,S=d<p||d===p&&f,M=l===0&&d>=3&&h<.25;if(!S&&!M){e.k=.001;return}let A=M?1-q(h/.25):1,w=d===p?(1-q(F((h-.4)/.18)))*.7:0;e.k=.62*A+.001,e.h=.1/.3/.62,e.d=.32/.16/.62,e.p.set(-1.45,-1.05+d*.13+w,0),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R)}})(),(()=>{let s={A:[[0,0,0,1],[0,1,1,1],[1,1,1,0],[0,.5,1,.5]],B:[[0,0,0,1],[0,1,.7,1],[.7,1,.7,.52],[0,.52,1,.52],[1,.52,1,0],[0,0,1,0]],C:[[0,0,0,1],[0,1,1,1],[0,0,1,0]],E:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[0,.5,.75,.5]],G:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[1,0,1,.45],[.5,.45,1,.45]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],I:[[.5,0,.5,1],[.15,1,.85,1],[.15,0,.85,0]],L:[[0,0,0,1],[0,0,1,0]],M:[[0,0,0,1],[1,0,1,1],[0,1,.5,.45],[.5,.45,1,1]],N:[[0,0,0,1],[1,0,1,1],[0,1,1,0]],O:[[0,0,0,1],[1,0,1,1],[0,1,1,1],[0,0,1,0]],P:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5]],R:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.4,.5,1,0]],S:[[0,1,1,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]],T:[[0,1,1,1],[.5,0,.5,1]],Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},e=["CONTRACTING COMPANY IN BAHRAIN","BEST CLINIC NEAR ME","CAR RENTAL MANAMA"].map(l=>{let f=[];return[...l].forEach((d,p)=>(s[d]||[]).forEach(([S,M,A,w])=>{let k=-2+p*.135;f.push([p,k+S*.088,-.2/2+M*.2,k+A*.088,-.2/2+w*.2])})),{len:l.length,strokes:f}}),a=(l,f,d,p)=>{l.k=f,l.h=d/.3/f,l.d=p/.16/f},h=(l,f,d,p,S,M,A)=>{let w=p-f,k=S-d;l.p.set((f+p)/2,(d+S)/2,A),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(k,w)),a(l,Math.hypot(w,k)+M,M,M)};return(l,f,d,p)=>{let S=Math.floor(f/9.5),M=f/9.5%1,A=e[S%3],w=Math.max(0,Math.min(A.len,Math.floor((M-.04)/(.34/A.len))+1)),k=M>.42&&M<.47?Math.sin((M-.42)/.05*Math.PI):0,B=M>=.55&&M<.97;if(R.setFromEuler(ct.set(.12,Math.sin(f*.2)*.12,0)),d.q.identity(),d.g=0,l<5){if(l===0)d.p.set(0,0,0),a(d,4.9,.62,.08);else{let $=l<3?-1:1,it=(l-1)%2;d.p.set($*(2.5+it*.08),0,0),a(d,.1,it?.32:.5,.08)}d.g=.05+k*.5}else if(l<14){let $=l-5;if($<8){let it=$/8*W,tt=($+1)/8*W,at=.085;h(d,-2.27+Math.cos(it)*at,.03+Math.sin(it)*at,-2.27+Math.cos(tt)*at,.03+Math.sin(tt)*at,.026,.06)}else h(d,-2.21,-.03,-2.14,-.11,.03,.06);d.g=.6}else if(l<19){let $=l-14,it=2.27;$===0?(d.p.set(it,.05,.06),a(d,.07,.15,.05)):$===1?h(d,it-.07,.04,it-.07,-.04,.02,.06):$===2?h(d,it+.07,.04,it+.07,-.04,.02,.06):$===3?h(d,it-.07,-.05,it+.07,-.05,.02,.06):h(d,it,-.05,it,-.12,.02,.06),d.g=.6}else if(l===19){if(M>=.45||Math.sin(f*9)<0){d.k=.001;return}d.p.set(-2+w*.135-.03,0,.07),a(d,.018,.25,.03),d.g=1}else if(l<28){let $=l-20,it=$>>1,tt=$&1;if(M<.46+it*.025||M>=.97){d.k=.001;return}let at=tt?2.4-it*.2:1.6-it%2*.3;d.p.set(-2+at/2,-.62-it*.38-tt*.13,.02+(it===0&&B?.08:0)),a(d,at,tt?.05:.09,.04),d.g=it===0&&B?1:tt?.06:.16}else if(l<100){let $=l-28,it=$%12,tt=Math.floor($/12);if(tt>=4&&it%4===3){d.k=.001;return}let at=M<.6?0:M<.93?q(F((M-.6)/.16-et[l]*.25)):1-q((M-.93)/.04);if(at<.01){d.k=.001;return}let ft=1+q(F(p*1.6))*.08,bt=.15+(it-5.5)*.3*ft,Bt=-1.2+(2.5-tt)*.3*ft,Ot=tt>=1&&tt<=3&&it<=6,ie=tt>=1&&tt<=3&&it>=8&&tt%2===1;d.p.set(-1.2+(bt+1.2)*at,-.62+(Bt+.62)*at,.08+(.45+(Ot?.05:0))*at),a(d,.27*ft*at+.001,.27*ft*at+.001,.05),d.g=tt===0?it===0?1:.05:Ot?.3+.25*Math.sin(it*.6+tt*.5-f*1.2):ie?.2:tt>=4?.12:0}else{let $=A.strokes[l-100];if(!$||$[0]>=w||M>=.97){d.k=.001;return}h(d,$[1],$[2],$[3],$[4],.03,.06),d.g=.9}d.p.y+=.55,d.p.applyQuaternion(R),d.q.premultiply(R)}})(),(()=>{let v=[-1.2,.5],r=2.7,x=1.7,g=[1.6,.05],i=.86,s=1.72,e=(f,d,p,S)=>{f.k=d,f.h=p/.3/d,f.d=S/.16/d},a=(f,d,p,S,M,A,w)=>{f.p.set((d+S)/2,(p+M)/2,w),f.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(M-p,S-d)),e(f,Math.hypot(S-d,M-p)+A,A,A)},h=[[[0,0,1,.1],[0,0,1,.07],.05],[[.03,.025,.08,.05],[.05,.017,.14,.036],1],[[.6,.04,.08,.025],[.8,.014,.13,.009],.3],[[.72,.04,.08,.025],[.8,.031,.13,.009],.3],[[.84,.04,.08,.025],[.8,.048,.13,.009],.3],[[.05,.15,.55,.4],[.05,.1,.9,.24],.35],[[.65,.2,.3,.05],[.05,.37,.8,.03],.2],[[.65,.28,.24,.05],[.05,.42,.6,.03],.2],[[.65,.38,.16,.07],[.05,.48,.5,.05],1],[[.05,.62,.28,.3],[.05,.57,.9,.12],.12],[[.36,.62,.28,.3],[.05,.71,.9,.12],.12],[[.67,.62,.28,.3],[.05,.85,.9,.12],.12]],l=(f,d,p,S,M)=>M.set(d[0]-p/2+(f[0]+f[2]/2)*p,d[1]+S/2-(f[1]+f[3]/2)*S,.06);return(f,d,p)=>{let S=d/10%1;if(R.setFromEuler(ct.set(.08,Math.sin(d*.2)*.1,0)),p.q.identity(),p.g=0,f<h.length){let[M,A,w]=h[f],k=q(F((S-.12-f*.012)/.2))*(1-q(F((S-.9)/.08))),B=S>.53&&S<.6?0:S>=.6&&S<.7?q(F((S-.6-f*.004)/.04)):1;l(M,v,r,x,H),l(A,g,i,s,J),p.p.copy(H).lerp(J,k),p.p.z+=Math.sin(k*Math.PI)*.6;let $=M[2]*r*(1-k)+A[2]*i*k,it=M[3]*x*(1-k)+A[3]*s*k,tt=k>.99?B:1;e(p,$*tt+.001,it*tt+.001,.04),p.g=w}else if(f===12)p.p.set(v[0],v[1],-.02),e(p,r+.14,x+.14,.06);else if(f===13)p.p.set(v[0],v[1]-x/2-.16,.35),p.q.setFromAxisAngle(H.set(1,0,0),-1.25),e(p,r+.45,.9,.06);else if(f===14)p.p.set(g[0],g[1]-.02,-.02),e(p,i+.12,s+.3,.07);else if(f<19){let M=f-15,A=.035+M*.022,w=S>.45&&S<.9&&M>0;p.p.set(g[0]+.22+M*.05,g[1]+s/2+.07+A/2-.035,.05),e(p,.03,A,.03),p.g=w?0:.9}else if(f===19){let M=F((S-.53)/.07);if(S<.53||S>.66){p.k=.001;return}p.p.set(g[0]-i/2+i*M/2,g[1]+s/2-.01,.08),e(p,i*M+.001,.02,.02),p.g=1}else{p.k=.001;return}p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(_,v,r,x)=>{let g;if(_<96){let i=_%48/48*W;H.set(Math.cos(i),Math.sin(i),0),r.p.copy(H).multiplyScalar(.98).setZ(_<48?.12:-.12),g=r.p.x+1,r.p.x-=1.75,dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=.42,r.h=1.05,r.d=2.8}else if(_<192){let i=_-96,s=Math.floor(i/4),e=i%4;r.p.set(-.62+s*.135,(e<2?1:-1)*.105,(e%2?1:-1)*.105),g=r.p.x+2.75,r.q.identity(),r.k=.13,r.h=5.1,r.d=9.5}else{let i=_-192,s=Math.floor(i/16),e=i%16,a=Math.floor(e/4);r.p.set([1.35,1.95,2.42][s]+(e%2?.1:-.1),-.3-a*.17*[1,.72,1.12][s],(e%4<2?1:-1)*.1),g=r.p.x+2.75,r.q.identity(),r.k=.19,r.h=3.1,r.d=6.2}r.g=q(F(x*8-g*.9))},(_,v,r,x)=>{let g=_%80,i=Math.floor(g/2)/39,s=g%2?.62:-.62,e=(i-.5)*6;r.g=0;let a=h=>1.95*Math.sqrt(Math.max(0,1-(h/3.02)**2))-.75;if(r.q.identity(),_<80)r.p.set(e,-.8+Math.cos(e*.5)*.16,s*.52),r.k=.145,r.h=3.4,r.d=27;else if(_<160){let h=Math.PI*(1-i);r.p.set(Math.cos(h)*3.02,Math.sin(h)*1.95-.75,s),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(1.95*Math.cos(h),-3.02*Math.sin(h))+Math.PI),r.k=.3,r.h=1.9,r.d=4,r.g=q(F(x*9-i*5.5))}else{let h=(Math.floor(g/4)/19-.5)*5.5,l=Math.floor(g/2)%2,f=a(h),d=-.7+Math.cos(h*.5)*.16,p=Math.max(.05,f-d);r.p.set(h,d+p*(l?.75:.25),s),r.k=.06,r.h=p*.5/(.3*.06),r.d=5}},(_,v,r)=>{if(r.q.identity(),r.k=.235,r.h=3.5,r.d=2.4,_<220){let x=_%20,g=Math.floor(_/20),i=(x-9.5)*.25,s=(5-g)*.262+.25,e=Math.max(0,Math.abs(x-9.5)-7.5)+Math.max(0,Math.abs(g-5)-3),a=0;for(let h=0;h<3;h++)Math.hypot(i-(h-1)*1.25,s-.25)<.42&&(a=.55+.45*Math.sin(v*2.2-h*.9));r.p.set(i,s,a*.28),e>3&&(r.k=.001),r.g=a?1:0}else{let x=_-220,g=x<8?0:x<14?1:x<18?2:3,i=x-[0,8,14,18][g];r.p.set(-1.65+i*.25,-1.32-g*.262,0)}},(_,v,r)=>{let x=_%16,g=Math.floor(_/16),i=et[_],s=et[(_*7+3)%V],e=et[(_*13+5)%V],a=F((x-6+i*3)/10)**1.5*(1+Math.sin(v*.5+s*W)*.12);r.p.set((x-7.5)*.29+a*s*.7,(7-g)*.225+a*(i-.5)*2.1,a*(e-.35)*2.4),r.q.setFromEuler(ct.set(a*(i-.5)*3,a*(s-.5)*3,a*(e-.5)*2)),r.k=.272,r.h=2.5,r.d=1.5,r.g=g===0||x===0||e>.93?1:0},(_,v,r,x)=>{let g=_<108?0:_<184?1:2,i=_-[0,108,184][g],s=.35+x*.9,e=i/100;r.p.set([-.1,1.45,-1.5][g]+Math.sin(e*3+g*2)*.3*s*e*2+(et[_]-.5)*.12,-2.05+i*.0385,[-.35,.35,.5][g]+(et[_*5%V]-.5)*.12),r.q.setFromEuler(ct.set(0,(et[_*3%V]-.5)*.5*s+g*.2,0)),r.k=1.12,r.h=.085,r.d=8,r.g=(i+g*5)%17<2?1:0},(_,v,r,x)=>{let g=_%6,i=Math.floor(_/6)%8,s=Math.floor(_/48),a=1.03+(1-q(F(x*1.7)))*(.42+et[_]*.25);r.p.set((g-2.5)*.52*a,(i-3.5)*.39*a,(s-2)*.52*a),r.q.identity(),r.k=.5,r.h=2.5,r.d=6.2,r.g=(g+i+s)%5===0?1:0},(_,v,r,x)=>{let g=(s,e)=>e.set((s-.5)*5.4,Math.sin(s*Math.PI*2.5)*1.15,Math.cos(s*Math.PI*2.5)*.5),i;if(_<120){let s=Math.floor(_/24),e=_%24,a=e%12/12*W+v*.35*(s%2?-1:1);i=s/4,g(i,r.p),H.set(Math.cos(a),Math.sin(a),0),r.p.addScaledVector(H,.36).z+=e<12?.1:-.1,dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=.36,r.h=1.35,r.d=3.2}else{let s=_-120;i=(Math.floor(s/2)+.5)/60,g(i,r.p),g(i+.01,H).sub(r.p).normalize(),C.set(0,0,1),J.crossVectors(C,H).normalize(),C.crossVectors(H,J),r.p.addScaledVector(C,s%2?.07:-.07),dt(r.q,H,J,C),r.k=.12,r.h=2.6,r.d=6}r.g=q(F(x*9-i*6))},(_,v,r,x)=>{let g=q(F(x*2.4));if(r.q.identity(),_<144){let i=_%8,s=Math.floor(_/8)%9,e=_>=72;r.p.set((i-3.5)*.37,(4-s)*.265-.85,e?-.24:.24),r.k=(i===0||i===7)&&(s===0||s===8)?.3:.355,r.h=2.4,r.d=8,r.g=0}else if(_<216){let i=_-144,s=(Math.floor(i/2)+.5)/36,e=s*4.9,a=.95,h=Math.PI*.95;if(e<a)r.p.set(-.95,e,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2);else if(e<a+h){let l=Math.PI-(e-a)/.95;r.p.set(Math.cos(l)*.95,a+Math.sin(l)*.95,0),r.q.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)}else r.p.set(.95,a-(e-a-h),0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2);r.p.y+=.2+(1-g)*.75,r.p.z=i%2?.1:-.1,r.k=.16,r.h=5.4,r.d=7.6,r.g=1}else{let i=_-216,s=i/12*W;i<12?(r.p.set(Math.cos(s)*.15,-.68+Math.sin(s)*.15,.5),r.q.setFromAxisAngle(C.set(0,0,1),s),r.k=.24,r.h=1.3):(r.p.set(0,-.86-(i-12)*.045,.5),r.k=.17,r.h=1.1),r.d=2.4,r.g=g}},(_,v,r,x)=>{let g=Ci[0];if(_<180){let i=_%5,s=(Math.floor(_/5)+.5)/36,e=Ci[i+1],a=e.x-g.x,h=e.y-g.y,l=Math.hypot(a,h),f=q(F(x*5-i*.22)),d=(.16+l*.3)*f;r.p.set(g.x+a*s,g.y+h*s,.07+Math.sin(s*Math.PI)*d),H.set(a,h,Math.cos(s*Math.PI)*Math.PI*d).normalize(),J.set(-h,a,0).normalize(),C.crossVectors(H,J),dt(r.q,H,J,C);let p=Math.abs(s-(v*.22+i*.31)%1.25),S=.022+f*.04*F(1-p*9);r.k=l/36*(1+d*.5),r.h=S/.3/r.k,r.d=S/.16/r.k,r.g=F(f*2.2-s*1.2)}else{let i=_-180,s=i<20?0:1+(i-20)%5,e=i<20?i:Math.floor((i-20)/5),a=Ci[s];r.p.set(a.x,a.y,.06+e*(s?.034:.038)),r.q.setFromAxisAngle(C.set(0,0,1),v*(s?.1:.2)+e*.1),r.k=(s?.11:.2)*(1-e*(s?.05:.03)),r.h=1/.3,r.d=.026/.16/r.k,r.g=s?q(F(x*5-(s-1)*.22-.4)):1}},(_,v,r)=>{let x=Math.floor(_/10),g=_%10,i=x%4,s=Math.floor(x/4),e=x===5,a=(i-1.5)*.74,h=(2.5-s)*.74,l=Math.sin(v*.8-i*.6-s*.45)*.14;if(r.q.identity(),g===0)r.p.set(a,h,l),r.k=.56,r.h=.56/.3,r.d=.09/.16/.56,r.g=e?1:0;else if(e&&g===9){let f=1+Math.sin(v*2.4)*.12;r.p.set(a+.27,h+.27,l+.1),r.k=.17*f,r.h=1/.3,r.d=.07/.16/r.k,r.g=1}else{let f=g-1,d=f%3,p=Math.floor(f/3),S=e?p<3&&d!==1:et[(x*9+f)%V]>.4||f===4;r.p.set(a+(d-1)*.15,h+(1-p)*.15,l+.07),r.k=S?.12:.001,r.h=1/.3,r.d=.05/.16/.12,r.g=e?0:et[x*3+1]>.55?1:0}},(_,v,r,x)=>{let g=.24*(1-q(F(x*1.6)))+Math.sin(v*.7)*.025,i=Math.cos(g),s=Math.sin(g),e=(h,l)=>l.set(h*2*i,1.05+h*2*s,0),a=(h,l)=>{r.k=h,r.h=l/.3/h,r.d=l/.16/h};if(r.g=0,r.q.identity(),_<20){let h=_/20*W;H.set(Math.cos(h),0,Math.sin(h)),r.p.copy(H).multiplyScalar(.38).setY(-2.1),dt(r.q,H,J.set(0,1,0),C.set(-H.z,0,H.x).negate()),a(.72,.09)}else if(_<50){let h=_-20;r.p.set(h%2?.05:-.05,-2.02+Math.floor(h/2)*.205,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2),a(.21,.1)}else if(_<90){let h=_-50,l=(Math.floor(h/2)+.5)/20*2-1;e(l,r.p).z=h%2?.06:-.06,r.q.setFromAxisAngle(C.set(0,0,1),g),a(.21,.09),r.g=1}else{let h=_<165?-1:1,l=_-(h<0?90:165);e(h,j);let f=j.y-1.55;if(l<20){let d=l%4,p=Math.floor(l/4),S=d/4*W+.4,M=(p+.5)/5;H.set(Math.cos(S)*.7,f+.08,Math.sin(S)*.7).sub(j),r.p.copy(j).addScaledVector(H,M),H.normalize(),dt(r.q,H,J.set(0,0,1).cross(H).normalize(),C.copy(H).cross(J)),a(.33,.025)}else{let d=l-20,p=d<35,S=(p?d:d-35)/(p?35:20)*W,M=p?.72:.42;H.set(Math.cos(S),0,Math.sin(S)),r.p.copy(H).multiplyScalar(M).add(j).setY(f+(p?.06:-.12)),dt(r.q,C.set(-H.z,0,H.x),J.set(0,1,0),H.clone().negate()),r.q.multiply(R.setFromAxisAngle(H.set(1,0,0),p?.5:.2)),a(p?.14:.15,.1),r.g=p?1:0}}},(_,v,r)=>{if(r.q.identity(),_<216){let x=Math.floor(_/36),g=_%36/36*W+x*.3,i=(v*.22+x/6)%1,s=.55+i*2.7;H.set(Math.cos(g),0,Math.sin(g)),r.p.copy(H).multiplyScalar(s).setY(-.62+Math.sin(i*Math.PI)*.06),dt(r.q,C.set(-H.z,0,H.x),J.set(0,1,0),H.clone().negate()),r.k=s*W/36*.62*Math.sin(i*Math.PI)**.6+.001,r.h=.06/.3/r.k,r.d=.14/.16/r.k,r.g=F(1.25-i*1.5)}else{let x=_-216,g=x%4,i=Math.floor(x/4),s=g===0||g===3||i===0||i===5;r.p.set((g-1.5)*.19,-.05+(5-i)*.19,0),r.k=.17,r.h=1/.3,r.d=.08/.16/.17,r.g=s?0:.6+Math.sin(v*2.4)*.4}},(_,v,r,x)=>{if(r.g=0,_<75){let g=Math.floor(_/15),i=_%15,s=i%3,e=Math.floor(i/3),a=g/5*W;C.set(Math.cos(a),0,Math.sin(a)),H.set(-C.z,0,C.x),r.p.copy(C).multiplyScalar(2.3).addScaledVector(H,(s-1)*.23).setY(-.45+(4-e)*.23+Math.sin(v*.9+g)*.06),dt(r.q,H,J.set(0,1,0),C),r.k=.21,r.h=1/.3,r.d=.05/.16/.21,r.g=s===1&&e>0&&e<4?q(F(x*5-g*.6)):0}else if(_<120){let g=_-75,i=Math.floor(g/15),s=g%15/15*W+v*.1*(i===1?-1:1);H.set(Math.cos(s),0,Math.sin(s)),r.p.copy(H).multiplyScalar(.52).setY((i-1)*.3),dt(r.q,C.set(-H.z,0,H.x),J.set(0,1,0),H.clone().negate()),r.k=.2,r.h=.24/.3/.2,r.d=.1/.16/.2,r.g=i===1?1:0}else{let g=_-120,i=Math.floor(g/24),s=g%24,e=(Math.floor(s/2)+.5)/12,a=i/5*W;H.set(Math.cos(a),0,Math.sin(a)),r.p.copy(H).multiplyScalar(.62+e*1.5).setY(s%2?.04:-.04),dt(r.q,H,J.set(0,1,0),C.set(-H.z,0,H.x).negate()),r.k=.12,r.h=.035/.3/.12,r.d=.035/.16/.12;let h=Math.abs(e-(v*.45+i*.37)%1.4);r.g=F(1-h*7)*q(F(x*5-i*.6))}},(_,v,r,x)=>{let g,i;if(_<96)g=_/96*W+v*.04,i=1.95+_%2*.12,H.set(Math.cos(g),Math.sin(g),0),r.p.copy(H).multiplyScalar(i),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=_%2?.5:.34,r.h=.3,r.d=1.4,r.g=q(F(x*3.2-(g-v*.04)/W%1*2.2));else if(_<168){let s=_-96;g=s%36/36*W-v*.03,H.set(Math.cos(g),Math.sin(g),0),r.p.copy(H).multiplyScalar(1.5).setZ(s<36?.08:-.08),dt(r.q,J.set(-H.y,H.x,0),H.clone().negate(),C.set(0,0,1)),r.k=.27,r.h=.55,r.d=1.6,r.g=0}else{let s=_-168,e=Math.floor(s/24);g=s%24/24*W+e*.13,i=.38+e*.33,H.set(Math.cos(g),Math.sin(g),0),r.p.copy(H).multiplyScalar(i).setZ(.1-e*.04+Math.sin(v*1.1-e)*.03),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=.3,r.h=.45+e*.12,r.d=1.2,r.g=q(F(x*3-.3-e*.35))}},(_,v,r,x)=>{r.q.identity();let g=_>=60,i=g?_-60:_,s=0,e=0,a=0,h=g?Ct:gt;for(let p=0;p<16;p++){if(i<h[p]){s=p%4,e=Math.floor(p/4),a=i;break}i-=h[p]}let l=g?.55+q(F(x*1.7))*.45:1,f=g?.5*l:.19,d=g?.165*l:.175;r.p.set((s-1.5)*f+(g?-.55:1.75),-1.9+(a+.5)*d,(e-1.5)*f+(g?-1.1:1.3)),r.k=f*.88,r.h=d*.84/.3/r.k,r.d=1/.16,r.g=g?a===h[e*4+s]-1?1:0:1},(_,v,r,x)=>{let g=Math.floor(_/10),i=_%10,s=.35+q(F(x*1.8+.15))*1.5,e=Math.PI/2+(g/23-.5)*s+Math.sin(v*.4)*.02,a=.55+i*.3;H.set(Math.cos(e),Math.sin(e),0),r.p.copy(H).multiplyScalar(a).setY(Math.sin(e)*a-2).setZ(g*.035-.4),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=.29,r.h=(.36+i*.012)/.3/.29,r.d=.03/.16/.29,r.g=i>6?g/23:0},(()=>{let v=[{c:[-1.6,.05],w:1.1,h:1.5,m:[-.32,.5,.22],b:[[-.05,.15,.75,.06],[-.12,-.1,.6,.06],[-.1,-.32,.7,.06]],d:[-.25,.4,.22],tone:.12,ms:1.5,mo:[.18,-.12],bs:.15},{c:[0,-.25],w:1.3,h:.78,m:[-.4,.12,.26],b:[[.2,.12,.55,.06],[.12,-.12,.7,.06]],d:[.15,-.4,-.3],tone:.5,ms:.6,mo:[.5,.05],bs:-.14},{c:[1.65,.3],w:1.5,h:.62,m:[-.5,0,.3],b:[[.2,.08,.8,.1],[.1,-.13,.6,.06]],d:[.3,.35,.16],tone:.85,ms:1,mo:[.32,-.06],bs:.2}],r=(x,g,i,s)=>{x.k=g,x.h=i/.3/g,x.d=s/.16/g};return(x,g,i)=>{let s=g/9%1,e=1-q(F((s-.92)/.06)),a=q(F((s-.15)/.35)),h=1-a,l=q(F((s-.52)/.08))*e;if(R.setFromEuler(ct.set(.12,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,x>=15||e<=.02){i.k=.001;return}let f=v[Math.floor(x/5)],d=x%5;if(d>1+f.b.length){i.k=.001;return}let p=f.d[2]*h,S=Math.cos(p),M=Math.sin(p),A=f.c[0]+f.d[0]*h,w=f.c[1]+f.d[1]*h,k=(B,$,it)=>i.p.set(A+(B*S-$*M)*e,w+(B*M+$*S)*e,it);if(d===0)k(0,0,0),i.q.setFromAxisAngle(C.set(0,0,1),p),r(i,f.w*e,f.h*e,.06),i.g=.04+.08*l;else if(d===1){let B=f.m[2]*(1+(f.ms-1)*h)*e;k(f.m[0]+f.mo[0]*h,f.m[1]+f.mo[1]*h,.08),i.q.setFromAxisAngle(C.set(0,0,1),p+Math.PI/4),r(i,B,B,.08),i.g=f.tone*h+a}else{let B=f.b[d-2];k(B[0]+f.bs*h*(d%2?1:-1),B[1],.05),i.q.setFromAxisAngle(C.set(0,0,1),p),r(i,B[2]*e,B[3]*e,.04),i.g=.18}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(_,v,r,x)=>{if(r.q.identity(),_>=216){let l=_-216;r.p.set(0,1.6-l*.135,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2),r.k=.11,r.h=.05/.3/.11,r.d=.05/.16/.11,r.g=1;return}let g=_>=108,i=_%108,s=Math.floor(i/12),e=i%12,a=s===0?7:6+Math.floor(et[s*3+(g?40:0)]*6.99),h=e<a*q(F(x*2.4+.2-s*.12));r.p.set(g?2.45-e*.19:-2.45+e*.19,1.5-s*.34-(s?.14:0),Math.sin(v*.6+s*.5+(g?1:0))*.04),r.k=h?.195:.001,r.h=(s?.15:.22)/.3/.195,r.d=.1/.16/.195,r.g=s===0?1:0},(_,v,r)=>{if(r.q.identity(),_<200){let a=_>=100,h=_%100;r.p.set(a?.9:-.9,-.6+h*.007,0),r.k=1.7,r.h=.0062/.3/1.7,r.d=2.3/.16/1.7,r.g=h%11===5?1:h===99?.22:0;return}let x=_-200,g=(x+.5)/40*1.7,i=v*.16%1,s=q(F(i*1.35))*Math.PI,e=s-Math.sin(s)*.55*(g/1.7);r.p.set(Math.cos(e)*g,.1+Math.sin(e)*g,0),r.q.setFromAxisAngle(C.set(0,0,1),e),r.k=.048,r.h=.008/.3/.048,r.d=2.3/.16/.048,r.g=1},(_,v,r,x)=>{let g=q(F(x*1.4))*.82+.04,i=s=>Math.PI/2-s*W;if(r.g=0,_<60){let s=i(_/60),e=_%5===0;H.set(Math.cos(s),Math.sin(s),0),r.p.copy(H).multiplyScalar(1.88-(e?.07:0)),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=e?.32:.17,r.h=(e?.07:.045)/.3/r.k,r.d=.08/.16/r.k,r.g=e?1:0}else if(_<132){let s=_-60,e=s%36/36*W;H.set(Math.cos(e),Math.sin(e),0),r.p.copy(H).multiplyScalar(2.18).setZ(s<36?.08:-.08),dt(r.q,J.set(-H.y,H.x,0),H.clone().negate(),C.set(0,0,1)),r.k=.39,r.h=.55,r.d=1.2}else if(_<204){let s=(_-132)/72,e=i(s),a=s<g;H.set(Math.cos(e),Math.sin(e),0),r.p.copy(H).multiplyScalar(1.02).setZ(-.05),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=a?1.35:.001,r.h=.06/.3/1.35,r.d=.03/.16/1.35,r.g=1}else if(_<224){let s=_-204,e=i(g),a=Math.floor(s/2)/10;H.set(Math.cos(e),Math.sin(e),0),r.p.copy(H).multiplyScalar(-.25+a*1.85).setZ(.12+s%2*.04),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=.2,r.h=.07/.3/.2,r.d=.05/.16/.2,r.g=1}else{let s=_-224;if(r.q.identity(),r.p.set(s<8?0:(s<12?-1:1)*0,2.3+s%8*.07,0),s>=8){let e=i(s<12?-.08:.08);r.p.set(Math.cos(e)*(2.32+s%4*.07),Math.sin(e)*(2.32+s%4*.07),0),r.q.setFromAxisAngle(C.set(0,0,1),e)}r.k=s<8?.4-(s===7?0:.12):.07,r.h=s<8?.065/.3/r.k:.22/.3/.07,r.d=.2/.16/r.k,r.g=s===7?1:0}},(_,v,r,x)=>{let g=Math.floor(_/24),i=_%24,e=Math.round(7+g*1.45+Math.sin(g*1.7)*1.6)*q(F(x*1.8+.2-g*.06));r.q.identity(),r.p.set((g-4.5)*.5,-2.05+i*.165,0),r.k=i<e?.4:.001,r.h=.14/.3/.4,r.d=.4/.16/.4,r.g=g===9||i===Math.ceil(e)-1?1:0},(_,v,r,x)=>{let g=_%12,i=Math.floor(_/12),s=x*24-2,e=Math.abs(i-s)<.8;if(r.q.identity(),r.p.set((g-5.5)*.36+(g===11?.12:0),(9.5-i)*.205,e?.16:0),g===11){r.k=i&&i<s?.13:.001,r.h=1/.3,r.d=.06/.16/.13,r.g=1;return}let a=i&&g>1&&et[_]>.84;r.k=a?.001:g===0?.33:.3,r.h=(i?.1:.13)/.3/r.k,r.d=.05/.16/r.k,r.g=i===0?1:e?.4:0},(_,v,r,x)=>{let g=_>=120,i=_%120,s=Math.floor(i/12),e=i%12,a=s===0||s===5,h=a?5:7+Math.floor(et[s*5+(g?61:0)]*4.99),l=.55-q(F(x*1.6))*.3,f=2.55-e*.2,d=g?1:-1;r.p.set(d*f*Math.cos(l),1.3-s*.29-(s>4?.12:0),-f*Math.sin(l)),r.q.setFromAxisAngle(J.set(0,1,0),d*l),r.k=e<h?.18:.001,r.h=(a?.17:.11)/.3/.18,r.d=.06/.16/.18,r.g=a?1:0},(()=>{let r=[[[0,.98,1.2,.18,1],[0,.68,1.5,.06,.3],[0,.52,1.1,.06,.3]],[[-.6,.45,.24,.3,.3],[-.2,.55,.24,.5,.3],[.2,.65,.24,.7,.3],[.6,.77,.24,.95,1],[0,.29,1.6,.03,.3]],[[-.4,.78,.9,.42,.25],[.5,.62,.6,.3,.25],[.15,1,.2,.2,1,Math.PI/4]]],x=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/10%1,a=1-q(F((e-.93)/.05)),h=q(F((e-.1)/.35)),l=q(F((e-.5)/.12))*a;if(R.setFromEuler(ct.set(.42,-.42+Math.sin(i*.2)*.12,0)),s.q.identity(),s.g=0,g===0)s.p.set(0,-.4,0),x(s,4.2,.1,1.5),s.g=.06;else if(g<5){let f=g-1;s.p.set(f%2?1.8:-1.8,-.4-.55,f<3?.55:-.55),x(s,.1,1,.1),s.g=.04}else if(g<17){let f=g-5,d=f>>1,p=f%2,S=[-1.2,0,1.2][d%3],M=d<3?1:-1;p?(s.p.set(S,-.4-.05,M*1.32),x(s,.55,.7,.08)):(s.p.set(S,-.4-.32,M*1.05),x(s,.55,.08,.5)),s.g=.08}else if(g===17)s.p.set(2.6,-.4-.32,0),x(s,.5,.08,.55),s.g=.1+.4*l;else if(g===18)s.p.set(2.88,-.4-.05,0),x(s,.08,.7,.55),s.g=.1+.4*l;else if(g===19)s.p.set(0,.75,-1.95),x(s,2.75,1.6,.05),s.g=0;else if(g===20)s.p.set(0,.75,-1.9),x(s,2.55,1.42,.04),s.g=.1;else if(g<26){let f=Math.max(0,i/10*3),d=Math.floor(f)%3,p=r[d][g-21];if(!p){s.k=.001;return}let S=q(F(f%1/.12));s.p.set(p[0],p[1],-1.85),s.q.setFromAxisAngle(C.set(0,0,1),p[5]||0),x(s,p[2]*S+.001,p[3]*S,.03),s.g=p[4]}else if(g<28){if(a<=.02){s.k=.001;return}let f=-1.7+3.6*h,d=-.4+.09;if(g===26)s.p.set(f,d,0),x(s,.6,.07,.8),s.g=.3;else{let p=l*Math.PI*.96,S=f-.3;s.p.set(S+Math.cos(p)*.3,d+.045+Math.sin(p)*.3,0),s.q.setFromAxisAngle(C.set(0,0,1),p),x(s,.6,.025,.82),s.g=1}}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(_,v,r,x)=>{let g=_%12,i=Math.floor(_/12),s=St.findIndex(([M,A,w,k])=>g>=M&&g<A&&i>=w&&i<k),[e,a,h,l]=St[s],f=1-q(F(x*1.7)),d=((e+a)/2-6)*.25,p=(10-(h+l)/2)*.17;r.q.setFromEuler(ct.set(0,(s-2.5)*.12*f,0)),r.p.set((g-5.5)*.25+d*(f*.8+.07),(9.5-i)*.17+p*(f*.8+.1),(s%3-1)*f*.7+(s===1?.12:0));let S=g===e||g===a-1||i===h||i===l-1;r.k=.235,r.h=.16/.3/.235,r.d=(S?.07:.04)/.16/.235,r.g=s===1||s===4&&i===h?1:s===0&&i>h+1&&i<l-1&&g>e&&g<a-1?.18:0},(()=>{let v=[[-.2,.18,.5,.07],[0,.05,.82,.05],[0,-.07,.82,.05],[-.05,-.19,.72,.05]],r=(x,g,i,s)=>{x.k=g,x.h=i/.3/g,x.d=s/.16/g};return(x,g,i)=>{let s=g/10%1,e=1-q(F((s-.92)/.06));if(R.setFromEuler(ct.set(.14,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(x<40){let a=Math.floor(x/5),h=x%5,l=a>>2,f=a%4,d=-1.65+f*1.1,p=l?-.05:.72;if(l===0){let S=.12+f*.08,M=q(F((s-S)/.14));if(h===0)i.p.set(d,p,0),r(i,1,.62,.04),i.g=.06+.06*M;else if(h===1){let A=v[0],w=A[0]*(1-M),k=A[1]*(1-M)+.02*M;i.p.set(d+w,p+k,.04),r(i,A[2]+(.5-A[2])*M,A[3]+(.26-A[3])*M,.05),i.g=.35+.65*M}else{let A=v[h-1],w=-1.2+(f*3+h-2)*.2,k=-1,B=d+A[0]+(w-d-A[0])*M,$=p+A[1]+(k-p-A[1])*M+Math.sin(M*Math.PI)*.35;i.p.set(B,$,.04+.2*Math.sin(M*Math.PI)),r(i,A[2]*(1-.75*M),A[3],.04),i.g=.3}}else{let S=.5+f*.06,M=q(F((s-S)/.14)),A=1-.6*M,w=d+(-1.05+f*.7-d)*M,k=p+(-1-p)*M,B=h?v[h-1]:[0,0,1,.62];i.p.set(w+B[0]*A,k+B[1]*A,(h?.04:0)+.15*Math.sin(M*Math.PI)),r(i,B[2]*A,B[3]*A,.04),i.g=h?.3:.05}}else if(x<43){let a=[[0,-1.12,3.4,.06,.9],[-1.68,-.98,.06,.32,.9],[1.68,-.98,.06,.32,.9]][x-40];i.p.set(a[0],a[1],0),r(i,a[2],a[3],a[4]),i.g=.2}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(_,v,r,x)=>{if(r.q.identity(),_<160){let A=_%10,w=Math.floor(_/10),k=w%4===0?5:7+Math.floor(et[w*7]*3.99);r.p.set((A-4.5)*.26,(7.5-w)*.2,-.1),r.k=A<k?.23:.001,r.h=(w%4===0?.1:.07)/.3/.23,r.d=.04/.16/.23,r.g=0;return}let g=-.95,i=.05,s=-.3,e=-.75,a=1.3,h=1.25,l=Math.hypot(s-g,e-i),f=Math.hypot(a-s,h-e),d=(_-160+.5)/80*(l+f),p=q(F(x*2.2+.05))*(l+f),S=d<l,M=S?d/l:(d-l)/f;r.p.set(S?g+(s-g)*M:s+(a-s)*M,S?i+(e-i)*M:e+(h-e)*M,.35),r.q.setFromAxisAngle(C.set(0,0,1),S?Math.atan2(e-i,s-g):Math.atan2(h-e,a-s)),r.k=d<p?.075:.001,r.h=.24/.3/.075,r.d=.14/.16/.075,r.g=1},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=[-2.4,-.8,.8,2.4],i=(a,h,l,f,d,p,S)=>{r.p.set(a+(d%l-(l-1)/2)*p,h+(Math.floor(d/l)-(f-1)/2)*p,0),r.k=S?p*.9:.001,r.h=1/.3,r.d=.06/.16/r.k},s=(a,h,l,f,d,p)=>{let S=l-a,M=f-h,A=Math.hypot(S,M);r.p.set(a+S*d,h+M*d,-.03),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(M,S)),r.k=p?A/6.5:.001,r.h=.025/.3/r.k,r.d=.025/.16/r.k},e=x*2.4+.25;if(_<20)i(0,1.8,5,4,_,.16,!0),r.g=1;else if(_<84){let a=_-20,h=Math.floor(a/16);i(g[h],.45,4,4,a%16,.14,e>.3),r.g=h===1?1:0}else if(_<192){let a=_-84,h=Math.floor(a/9),l=Math.floor(h/3);i(g[l]+(h%3-1)*.52,-.95,3,3,a%9,.12,e>1+h*.06),r.g=l===1&&h%3===0?1:0}else if(_<216){let a=_-192,h=Math.floor(a/6);s(0,1.5,g[h],.75,(a%6+.5)/6,e>.3),r.g=h===1?.6:0}else{let a=_-216,h=Math.floor(a/2),l=Math.floor(h/3);s(g[l],.17,g[l]+(h%3-1)*.52,-.77,(a%2+.5)/2,e>1+h*.06),r.g=l===1&&h%3===0?.6:0}},(_,v,r,x)=>{r.q.identity();let g=e=>-1.15+(e+2.4)/4.8*2.3+Math.sin(e*2.2)*.18+Math.sin(e*5.1)*.06;if(_<50){let e=_>=30,a=e?_-30:_;r.p.set(e?-2.55:-2.4+a*.165,e?-1.5+a*.15:-1.55,-.05),r.k=e?.03:.15,r.h=(e?.14:.03)/.3/r.k,r.d=.04/.16/r.k,r.g=0;return}let i=-2.4+q(F(x*1.8+.1))*4.8;if(_<230){let e=(_-50+.5)/180,a=-2.4+e*4.8,h=g(a),l=(g(a+.01)-h)/.01;r.p.set(a,h,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan(l)),r.k=a<i?.032*Math.hypot(1,l):.001,r.h=.06/.3/Math.max(r.k,.001),r.d=.06/.16/Math.max(r.k,.001),r.g=.15;return}let s=-2.4+(_-230+.5)/10*4.8;r.p.set(s,g(s),.03),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),r.k=s<i?.15:.001,r.h=1/.3,r.d=.1/.16/.15,r.g=1},(_,v,r,x)=>{let g=1-(_+.5)/V*2,i=_*2.39996+v*.08,s=Math.sqrt(1-g*g),e=q(F(x*1.6-et[_]*.3));C.set(Math.cos(i)*s,g,Math.sin(i)*s),j.set((et[_]-.5)*7,(et[(_*7+1)%V]-.5)*4.6,(et[(_*13+2)%V]-.5)*4),r.p.copy(j).lerp(C.clone().multiplyScalar(1.85),e),H.set(-C.z,0,C.x).normalize(),J.crossVectors(C,H),dt(r.q,H,J,C),r.q.slerp(R.setFromEuler(ct.set(et[_]*6,et[_*3%V]*6,0)),1-e),r.k=.28,r.h=1.15,r.d=.9,r.g=_%7===0?1:0},(()=>{let v=[[-2.3,.85],[2.3,.85],[-2.3,-.85],[2.3,-.85]],r=[.42,.14,-.14,-.42],x=[[[0,0,.95,.68,0,.08],[0,.27,.95,.1,0,.6]],[[0,.12,.34,.34,Math.PI/4,1],[0,-.2,.06,.34,0,.6]],[[0,0,.9,.7,0,.08],[0,.17,.66,.06,0,.35],[0,-.03,.66,.06,0,.35]],[[0,0,.8,.8,0,.08],[0,.14,.24,.24,0,.5],[0,-.17,.5,.06,0,.35]]],g=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.92)/.06)),l=q(F((a-.62)/.08));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)e.p.set(0,0,0),g(e,1.6,1.6,.06),e.g=.07+.08*l;else if(i===1)e.p.set(0,.68,.04),g(e,1.6,.14,.07),e.g=.9;else if(i<6)e.p.set(0,r[i-2],.02),g(e,1.3,.16,.04),e.g=.04;else if(i<16){let f=i-6,d=f<2?0:f<4?1:f<7?2:3,p=x[d][f-[0,2,4,7][d]];e.p.set(v[d][0]+p[0],v[d][1]+p[1],0),e.q.setFromAxisAngle(C.set(0,0,1),p[4]),g(e,p[2],p[3],.06),e.g=p[5]}else if(i<20){let f=i-16,d=q(F((a-.12-f*.1)/.13));if(d<=.01){e.k=.001;return}let p=v[f][0]*(1-d),S=v[f][1]+(r[f]-v[f][1])*d;e.p.set(p,S,.08+.4*Math.sin(d*Math.PI)),g(e,.55+.6*d,.13,.05),e.g=f===2?d<1?.15:.15+.85*l:.75}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(_,v,r,x)=>{let g=v*.9;if(r.g=0,_<120){let i=Math.floor(_/40),s=_%40/40*W,e=.8+i*.7;H.set(Math.cos(s),Math.sin(s),0),r.p.copy(H).multiplyScalar(e),dt(r.q,J.set(-H.y,H.x,0),H.clone().negate(),C.set(0,0,1)),r.k=e*W/40*.8,r.h=.035/.3/r.k,r.d=.05/.16/r.k}else if(_<180){let i=_-120,s=i<24?0:(i-23)*.06,e=g-s,a=i<24?.092:2.2;H.set(Math.cos(e),Math.sin(e),0),r.p.copy(H).multiplyScalar(i<24?.1+i*.092:1.15).setZ(.02),dt(r.q,H,J.set(-H.y,H.x,0),C.set(0,0,1)),r.k=a,r.h=(i<24?.06:.025)/.3/a,r.d=.03/.16/a,r.g=i<24?1:F(.6-s*.9)}else{let i=_-180,s=et[i*3%V]*W,e=.35+et[(i*5+1)%V]*1.8,a=((g-s)%W+W)%W;r.p.set(Math.cos(s)*e,Math.sin(s)*e,.05+F(1-a/2)*.15),r.q.identity(),r.k=i<18+x*42?.13:.001,r.h=1/.3,r.d=.1/.16/.13,r.g=F(1-a/2.2)}},(_,v,r,x)=>{if(_<96){let l=_%12,f=Math.floor(_/12);r.q.identity(),r.p.set((l-5.5)*.38,-2,(f-3.5)*.38),r.k=.34,r.h=.06/.3/.34,r.d=.34/.16/.34,r.g=(l+f)%7===3?.7:0;return}let g=_-96,i=Math.floor(g/3),s=g%3,e=i*.3+v*.4,a=i<x*64+10,h=-1.8+i*.082;if(r.q.setFromAxisAngle(J.set(0,1,0),-e),s<2){let l=s?-1:1;r.p.set(Math.cos(e)*.62*l,h,Math.sin(e)*.62*l),r.k=a?.22:.001,r.h=.08/.3/.22,r.d=.14/.16/.22,r.g=s?0:1}else r.p.set(0,h,0),r.k=a?1.15:.001,r.h=.025/.3/1.15,r.d=.025/.16/1.15,r.g=.2},(_,v,r)=>{r.q.identity(),r.g=0;let x=(l,f,d,p,S,M)=>{r.p.set(l,f,d),r.k=p,r.h=S/.3/p,r.d=M/.16/p},g=_<120?-.8:.8,i=_%120;if(i<4){i<2?x(g+(i?.72:-.72),0,0,.07,3.75,.62):x(g,i===2?1.85:-1.85,0,1.51,.07,.62);return}let s=i-4,e=Math.floor(s/11),a=s%11,h=1.53-e*.34;if(e>9){r.k=.001;return}if(a===0)x(g,h,0,1.34,.29,.5);else if(a<7)x(g-.58+(a-1)*.09,h,.26,.06,.16,.03);else{let l=et[(_*7+a)%V],f=Math.sin(v*(1.5+l*3)+l*20)>.2-l*.6;x(g+.2+(a-7)*.13,h,.27,.07,.07,.04),r.g=f?1:.08}},(_,v,r,x)=>{let g=Math.floor(_/20),i=_%20,s=(g*7+3)%20,e=v*.7%12,a=g===Math.floor(e)&&i===s;r.q.identity(),r.p.set(-2.25+g%4*1.5+(i%5-2)*.25,1.3-Math.floor(g/4)*1.3-(Math.floor(i/5)-1.5)*.25,i===s?.08+(a?.25:0):0),r.k=.21,r.h=.21/.3/.21,r.d=(i===s?.14:.07)/.16/.21,r.g=i===s?g<e?.55:1:g<e?.12:0},(_,v,r)=>{let x=v*.15,g=[.45,.87+x],i=(p,S,M)=>j.set(Math.cos(p)*Math.cos(S)*M,Math.sin(p)*M,Math.cos(p)*Math.sin(S)*M);if(_<200){let p=1-(_+.5)/200*2,S=Math.asin(p),M=_*2.39996+x;i(S,M,1.8),r.p.copy(j),C.copy(j).normalize(),H.set(-C.z,0,C.x).normalize(),J.crossVectors(C,H),dt(r.q,H,J,C);let A=i(g[0],g[1],1).clone(),w=C.dot(A);r.k=.26,r.h=1/.3,r.d=.05/.16/.26,r.g=w>.96?1:w>.9?.35:0;return}let s=_-200,e=Math.floor(s/10),a=(s%10+.5)/10,h=[[.9,-.5],[-.3,1.9],[.15,-1.2],[-.6,.4]][e],l=(v*.35+e*.27)%1.4/1,f=i(g[0],g[1],1).clone(),d=i(g[0]+h[0],g[1]+h[1],1).clone();r.p.copy(f.lerp(d,a).normalize().multiplyScalar(1.85+Math.sin(a*Math.PI)*.55)),r.q.identity(),r.k=a<l?.1:.001,r.h=1/.3,r.d=.1/.16/.1,r.g=1},(_,v,r,x)=>{r.g=0;let g=(M,A,w,k,B,$)=>{r.p.set(M,A,w),r.k=k,r.h=B/.3/k,r.d=$/.16/k};if(r.q.identity(),_<25){g((_%5-2)*.4,-1.6,(Math.floor(_/5)-2)*.4,.38,.05,.38);return}if(_<85){let M=_-25,A=Math.floor(M/15),w=M%15%5,k=Math.floor(M%15/5),B=(w-2)*.4,$=-1.4+k*.4;A<2?g(B,$,A?-1:1,.38,.38,.05):(r.q.setFromAxisAngle(J.set(0,1,0),Math.PI/2),g(A===2?-1:1,$,B,.38,.38,.05)),r.g=k===2&&A===0?.25:0;return}let i=q(F(x*1.6))*1.95;if(_<110){let M=_-85,A=(M%5-2)*.4,w=(Math.floor(M/5)+.5)*.4;r.q.setFromAxisAngle(H.set(1,0,0),-i),g(A,-.4+w*Math.sin(i),-1+w*Math.cos(i),.38,.05,.38);return}let s=q(F(x*1.6-.35)),e=_-110,a=[[-.55,0,.42,.42,.42,1],[.05,.25,.62,.82,.05,0],[.32,.12,.62,.82,.05,0],[.6,-.1,.3,.3,.3,1],[-.05,-.3,.9,.12,.12,1]];if(e>=a.length){r.k=.001;return}let[h,l,f,d,p,S]=a[e];r.q.setFromAxisAngle(J.set(0,1,0),Math.sin(v*.6+e)*.25),g(h,-1.2+s*(1.9+e*.12)+Math.sin(v*1.1+e*1.7)*.05*s,l,f,d,p),r.g=S},(_,v,r,x)=>{let g=Math.floor(_/24),i=_%24,s=(g+v*(.7+x*1.2))%10,e=i/24*W+g*.13,a=-8+s*.95,h=F(s*.8)*F((10-s)*1.5);r.p.set(Math.cos(e)*1.6,Math.sin(e)*1.6,a),dt(r.q,H.set(0,0,1),J.set(-Math.sin(e),Math.cos(e),0),C.set(-Math.cos(e),-Math.sin(e),0)),r.k=.7*h+5e-4,r.h=.3/.3/.7,r.d=.05/.16/.7,r.g=i%6===g%6?h:0},(_,v,r)=>{r.q.identity(),r.g=0;let x=(a,h,l,f,d,p)=>{r.p.set(a,h,l),r.k=f,r.h=d/.3/f,r.d=p/.16/f},g=(v*.16+.62)%1,i=q(F((g-.35)/.2))*(1-q(F((g-.9)/.1)));if(_<84){x((_%12-5.5)*.3,(Math.floor(_/12)-3)*.3,0,.28,.28,.06);return}if(_<120){let a=_-84,h=0;for(;a>=11-h*2;)a-=11-h*2,h++;let l=(a-(10-h*2)/2)*.3,f=(h+.5)*.3,d=Math.PI*.78*(1-i);r.q.setFromAxisAngle(H.set(1,0,0),d),x(l,1.05-f*Math.cos(d),.12-f*Math.sin(d),.28,.28,.05),r.g=h===5?.4:0;return}let s=q(F(g/.32)),e=2.4-s*2.4;if(_===120){x(0,e,-.12,3.1,1.85,.03),r.g=.1;return}if(_<133){let a=_-121;x(-.2+a%2*1.35-(a%2?.35:0),e+.6-Math.floor(a/2)*.22,-.09,a%2?.7:1.9,.07,.02);return}if(_===133){let a=q(F((g-.55)/.08))*(1-q(F((g-.88)/.04)));r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),x(0,-.72,.22,.42*a+5e-4,.42*a+5e-4,.12*a+5e-4),r.g=1;return}r.k=.001},(_,v,r,x)=>{if(r.g=0,_<40){let d=_/40*7.2,p=1.6,S=2,M,A;d<p?(M=1,A=-.8+d):d<p+S?(A=.8,M=1-(d-p)):d<2*p+S?(M=-1,A=.8-(d-p-S)):(A=-.8,M=-1+(d-2*p-S)),r.p.set(0,M,A),r.q.identity(),r.k=.08,r.h=.17/.3/.08,r.d=.17/.16/.08,r.g=.7;return}let g=_-40,i=(et[g]+v*.1)%1,s=-2.9+i*5.8,e=g%4===0,a=(et[(g*7+3)%V]-.5)*1.5,h=(et[(g*13+5)%V]-.5)*1.2,l=!e&&s>0?s*s*.9:0,f=F(i*12)*F((1-i)*12)*(l?F(1-l/2.5):1);r.p.set(s,a*(e&&s>0?1-F(s/2.4)*.6:1)-l,h*(e&&s>0?1-F(s/2.4)*.6:1)),r.q.setFromAxisAngle(C.set(0,0,1),l?-l*.6:0),r.k=.3*f+5e-4,r.h=.2/.3/.3,r.d=.03/.16/.3,r.g=e?1:0},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,h,l)=>{r.p.set(i,s,e),r.k=a,r.h=h/.3/a,r.d=l/.16/a};if(_<120){let i=Math.floor(_/5),s=_%5,e=(i%6-2.5)*.66,a=(1.5-Math.floor(i/6))*.66;s===0?g(e,a,-.25,.62,.62,.03):s<3?g(e,a+(s===1?.31:-.31),0,.64,.03,.5):g(e+(s===3?-.31:.31),a,0,.03,.64,.5),r.g=(i===0||i===9||i===17)&&s===1?.8:0;return}if(_<144){let i=_-120,s=(i%6-2.5)*.66,e=(1.5-Math.floor(i/6))*.66,a=i*7%24,h=q(F(x*1.7*24/20-a/20));r.q.setFromAxisAngle(H.set(1,0,0),-.25*h),g(s,e-.12,1.1-h*1.05,h>.02?.46:.001,.3,.03),r.g=i===0||i===9||i===17?1:.2;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=F(x*1.25)*64,i=(l,f,d)=>{r.p.set(l+(f%4-1.5)*.4,(Math.floor(f/16)-1.5)*.4,(Math.floor(f/4)%4-1.5)*.4),r.k=d?.34:.001,r.h=1/.3,r.d=.34/.16/.34};if(_<64){i(-1.9,63-_,63-_>=g),r.g=0;return}if(_<128){i(1.9,_-64,_-64<g),r.g=(_-64)%9===0?.8:0;return}let s=_-128,e=(s/112+v*.25)%1,a=-1.9+e*3.8,h=g>.5&&g<63.5;r.p.set(a,.9+Math.sin(e*Math.PI)*1.1,Math.sin(e*W*2+s)*.08),r.k=h?.11*Math.sin(e*Math.PI)+5e-4:.001,r.h=1/.3,r.d=.11/.16/.11,r.g=1},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,h,l)=>{r.p.set(i,s,e),r.k=a,r.h=h/.3/a,r.d=l/.16/a};if(_<15){let i=Math.floor(_/5),s=_%5,e=(i-1)*1.1;s<2?g(e,s?-1.12:1.12,0,1.04,.04,1):s<4?g(e+(s===2?-.51:.51),0,0,.04,2.28,1):g(e,0,-.5,1,2.24,.04);return}if(_<75){let i=_-15,s=Math.floor(i/5),e=i%5,a=s%3,h=Math.floor(s/3),l=(a-1)*1.1,f=.825-h*.55,d=s===4,p=d?q(F(x*1.6))*.95:0;e===0?g(l,f,.5+p,.96,.5,.05):e===1?(g(l,f+.08,.56+p,.3,.05,.06),r.g=d?1:.45):e===2?g(l,f-.22,p,d?.9:.001,.03,.95):g(l+(e===3?-.45:.45),f-.1,p,d?.03:.001,.25,.95);return}if(_<83){let i=_-75,s=q(F(x*1.6))*.95;g(0,.275-.05+(i===3?.06:0),s-.38+i*.1,.8,.34,.02),r.g=i===3?1:.15;return}r.k=.001},(_,v,r)=>{if(_<220){let i=_%5,s=Math.floor(_/5),e=[[-1.35,-.05,0,.85],[-.45,.35,.1,1.1],[.6,.28,-.05,1],[1.45,-.1,0,.72],[.1,-.3,.25,.9]][i],a=1-(s+.5)/44*2,h=s*2.39996,l=Math.sqrt(1-a*a),f=e[3]*(.82+et[_]*.22)*(1+Math.sin(v*.7+i)*.03);r.p.set(e[0]+Math.cos(h)*l*f,Math.max(e[1]+a*f*.8,-.65)+Math.sin(v*.6+i)*.05,e[2]+Math.sin(h)*l*f),r.q.setFromEuler(ct.set(et[_]*6+v*.1,et[_*3%V]*6,0)),r.k=.22*(.8+et[_*5%V]*.45),r.h=1/.3,r.d=1/.16,r.g=_%9===0?1:0;return}let x=_-220,g=(v*.45+et[x+30])%1;r.q.identity(),r.p.set(-1.6+x*.17,-.75-g*1.5,(et[x+60]-.5)*.6),r.k=.03,r.h=.22*F((1-g)*4)/.3/.03+.01,r.d=.03/.16/.03,r.g=1},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(i,s,e,a)=>{r.p.set(i,s,e),r.k=a,r.h=1/.3,r.d=1/.16};if(_<160){g(-1.5+(_%8-3.5)*.22,(Math.floor(_/8)%5-2)*.22,(Math.floor(_/40)-1.5)*.22,.18);return}if(_<224){let i=_-160,s=q(F(x*1.6)),e=i%4-1.5,a=Math.floor(i/16)-1.5,h=Math.floor(i/4)%4-1.5;j.set(-.6+e*.22,a*.22,h*.22),J.set(1.35+e*.36,a*.36+Math.sin(v*.8)*.05*s,h*.36),r.p.copy(j).lerp(J,s),r.p.y+=Math.sin(s*Math.PI)*.6,r.k=.18+s*.14,r.h=1/.3,r.d=1/.16,r.g=s*(i%5===0?1:.15);return}r.k=.001},(_,v,r)=>{if(r.g=0,_<27){r.q.setFromAxisAngle(J.set(0,1,0),v*.2),r.p.set((_%3-1)*.36,(Math.floor(_/9)-1)*.36,(Math.floor(_/3)%3-1)*.36).applyQuaternion(r.q),r.k=.32,r.h=1/.3,r.d=1/.16,r.g=_===13?1:.1;return}let x=_-27,g=Math.floor(x/48),i=x%48,s=1.45+g*.22;if(g>3){r.k=.001;return}let e=[[1.2,.3],[.4,1.1],[-.9,.6],[.2,-.4]][g];if(R.setFromEuler(ct.set(e[0],e[1]+v*.05,0)),i<40){let l=i/40*W;r.p.set(Math.cos(l)*s,Math.sin(l)*s,0).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)),r.k=.18,r.h=.06/.3/.18,r.d=.06/.16/.18,r.g=.3;return}let a=i-40,h=v*(.35+g*.12)+g*1.6;r.p.set(Math.cos(h)*s+(a%2-.5)*.17,Math.sin(h)*s+(Math.floor(a/2)%2-.5)*.17,(Math.floor(a/4)-.5)*.17).applyQuaternion(R),r.q.copy(R),r.k=.15,r.h=1/.3,r.d=1/.16,r.g=1},(_,v,r,x)=>{let g=Math.floor(_/6),i=_%6;if(r.q.identity(),g>35){r.k=.001;return}let s=1.2+et[g]*1.6+q(F(x*1.5))*(1.4+et[g+40]*1.8)+Math.sin(v*.8+g)*.12,e=F(s-i);r.p.set((g%6-2.5)*.44,-1.3+i*.44,(Math.floor(g/6)-2.5)*.44),r.k=.38*e+5e-4,r.h=1/.3,r.d=1/.16,r.g=s-i>0&&s-i<=1?1:0},(_,v,r,x)=>{if(r.g=0,_<156){let g=_<72?0:_<120?1:2,i=_-[0,72,120][g],s=[6,4,3][g],e=Math.floor(i/s),a=(i%s+.5)/s*2-1,h=[1.6,1.1,.68][g]*(1+(1-q(F(x*1.5)))*.35),l=Math.floor(e/4),f=e&1?1:-1,d=e&2?1:-1,p=[0,0,0],S=[0,1,2].filter(A=>A!==l);p[l]=a*h,p[S[0]]=f*h,p[S[1]]=d*h;let M=g===1?-1:1;R.setFromEuler(ct.set(.5+v*.12*M,v*.17*M+g,0)),r.p.set(p[0],p[1],p[2]).applyQuaternion(R),l===0?Pt.identity():l===1?Pt.setFromAxisAngle(C.set(0,0,1),Math.PI/2):Pt.setFromAxisAngle(J.set(0,1,0),-Math.PI/2),r.q.copy(R).multiply(Pt),r.k=2*h/s*.78,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=g===2?.35:0;return}if(_<183){let g=_-156;r.q.setFromAxisAngle(J.set(0,1,0),-v*.3),r.p.set((g%3-1)*.23,(Math.floor(g/9)-1)*.23,(Math.floor(g/3)%3-1)*.23).applyQuaternion(r.q),r.k=.21,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(_,v,r)=>{r.q.identity(),r.g=0;let x=-2.7+v*.45%1.25/1*5.4;if(_<192){let i=(_%16-7.5)*.3,s=(Math.floor(_/16)-5.5)*.3,e=et[_*17%V]<.075&&i<x,a=F(1-Math.abs(i-x)/.35);r.p.set(i,s,e?.16:a*.08),r.k=.27,r.h=1/.3,r.d=(e?.12:.06)/.16/.27,r.g=e?1:a*.25;return}let g=_-192;if(g>=26){r.k=.001;return}r.p.set(x,-1.85+g*.148,.2),r.k=.05,r.h=.13/.3/.05,r.d=.05/.16/.05,r.g=1},(_,v,r)=>{r.q.identity(),r.g=0;let x=[16,29,51,66,80,94],g=p=>[(p%12-5.5)*.34,(Math.floor(p/12)-4)*.34];if(_<108){let[p,S]=g(_);r.p.set(p,S,0),r.k=x.includes(_)?.001:.32,r.h=1/.3,r.d=.14/.16/.32;return}let i=_-108,s=(et[i]+v*.22)%1,e=i%5===0,a,h;e?[a,h]=g(x[Math.floor(i/5)%6]):(a=(et[(i*7+1)%V]-.5)*3.8,h=(et[(i*11+2)%V]-.5)*2.8);let l=2.8-s*5,f=e?l:Math.max(l,.16),d=F(s*10)*F(e?(1-s)*10:1-(.16-l)*2.5);r.p.set(a,h,f),r.k=(e?.13:.09)*d+5e-4,r.h=1/.3,r.d=(e?.35:.09)/.16/(e?.13:.09),r.g=e?1:0},(_,v,r,x)=>{r.q.setFromAxisAngle(J.set(0,1,0),v*.08),r.g=0;let g=.32+q(F(x*1.5))*.5;if(_<144){let i=Math.floor(_/36),s=_%36,e=s===(i*13+7)%36;r.p.set((s%6-2.5)*.4,(i-1.5)*g+(e?.08:0),(Math.floor(s/6)-2.5)*.4).applyQuaternion(r.q),r.k=.36,r.h=(e?.1:.05)/.3/.36,r.d=.36/.16/.36,r.g=e?1:i===3?.08:0;return}if(_<148){let i=_-144;r.p.set((i%2?1:-1)*1.22,0,(i>1?1:-1)*1.22).applyQuaternion(r.q),r.k=.04,r.h=(g*3+.3)/.3/.04,r.d=.04/.16/.04,r.g=.5;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(S,M,A,w,k,B)=>{r.p.set(S,M,A),r.k=w,r.h=k/.3/w,r.d=B/.16/w};if(_===0){r.k=.001;return}let i=_-1,s=Math.floor(i/16),e=i%16;if(s>7){r.k=.001;return}let a=[5,2,7,0,4,1,6,3][s],h=q(F(x*1.6-s*.04)),f=1.45-(a+(s-a)*h)*.41,d=Math.sin(h*Math.PI)*.25*Math.sign(s-a);if(e===0){g(-1.8,f,d+.04,.32,.32,.14),r.g=s<2?1:s<4?.45:.05;return}let p=14-s*1.3;g(-1.48+e*.22,f,d,e<=p?.2:.001,.2,.08),r.g=s<2&&e<3?.5:0},(_,v,r,x)=>{let g=v*.06,i=q(F(x*1.6+.2));if(r.g=0,r.q.setFromAxisAngle(J.set(0,1,0),g),_<140){let l=(_%14-6.5)*.38,f=(Math.floor(_/14)-4.5)*.38,d=Math.hypot(l,f)<1.5;r.p.set(l,-.8+(d?.06:0),f).applyQuaternion(r.q),r.k=d?.34:.2,r.h=(d?.06:.03)/.3/r.k,r.d=1/.16,r.g=d&&et[_*3%V]<.18?1:d?.12:0;return}let s=_-140,e=s<40,a=((e?s:s-40)+(e?0:.5))/40*W,h=1.65;if(s>=80){r.k=.001;return}j.set(Math.cos(a)*h,0,Math.sin(a)*h),e?(r.p.set(j.x,-.75+.42*i,j.z).applyQuaternion(r.q),r.k=.06,r.h=(.84*i+.001)/.3/.06,r.d=.06/.16/.06,r.g=.35):(r.p.set(j.x,-.75+.8*i,j.z).applyQuaternion(r.q),r.q.multiply(Pt.setFromAxisAngle(J.set(0,1,0),-a+Math.PI/2)),r.k=W*h/40,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=1)},(_,v,r)=>{r.g=0;let x=(i,s,e,a,h,l)=>{r.p.set(Math.cos(i)*s,Math.sin(i)*s,h),r.q.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2),r.k=W*s/l*.86,r.h=e/.3/r.k,r.d=a/.16/r.k};if(_<96){let i=[[.55,10],[1,20],[1.45,30],[1.85,36]],s=_,e=0;for(;s>=i[e][1];)s-=i[e][1],e++;let[a,h]=i[e],l=(e%2?-1:1)*v*.05;x(s/h*W+l,a,.38,.14,.12-e*.03,h),r.g=e===2&&s%5===0?.45:0;return}if(_<136){x((_-96)/40*W,2.2,.3,.4,-.05,40),r.g=.1;return}let g=F(Math.sin(v*.7)*2+.5);if(_<144){let i=(_-136)/8*W+Math.PI/8,s=1.9+g*.28;r.p.set(Math.cos(i)*s,Math.sin(i)*s,.02),r.q.setFromAxisAngle(C.set(0,0,1),i),r.k=.5,r.h=.16/.3/.5,r.d=.16/.16/.5,r.g=1;return}if(_<147){let i=(_-144)/3*W+g*1.2;r.p.set(Math.cos(i)*.32,Math.sin(i)*.32,.3),r.q.setFromAxisAngle(C.set(0,0,1),i),r.k=.64,r.h=.09/.3/.64,r.d=.09/.16/.64,r.g=.8;return}if(_===147){r.q.identity(),r.p.set(0,0,.32),r.k=.26,r.h=1/.3,r.d=.2/.16/.26,r.g=1;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(h,l,f,d,p,S)=>{r.p.set(h,l,f),r.k=d,r.h=p/.3/d,r.d=S/.16/d},i=_>=35&&_<70||_>=75&&_<80||_===81,s=i?q(F(x*1.5)):0,e=h=>{r.p.x+=(et[h%V]-.5)*1.3*s,r.p.y-=s*s*(.6+et[h*7%V]*1.4),r.p.z+=et[h*3%V]*s*.8,r.q.setFromEuler(ct.set(et[h*5%V]*3*s,et[h*11%V]*3*s,et[h*13%V]*2*s))},a=Math.sin(v*.7)*.04;if(_<70){let h=_%35;g((i?.9:-.9)+(h%5-2)*.27,.8-Math.floor(h/5)*.27+a,0,.25,.25,.04),i&&e(_);return}if(_<80){let h=_%5;g((i?.9:-.9)-.12+(h===0?-.1:0),.62-h*.32+a,.05,h===0?.6:.95-h%2*.3,.07,.03),r.g=h===0?.3:0,i&&e(_);return}if(_<82){g((i?.9:-.9)+.36,-.75+a,.08,.3,.3,.1),r.g=i?1-s:1,i?e(_):r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+v*.3);return}r.k=.001},(_,v,r)=>{r.q.identity(),r.g=0;let x=(i,s,e,a,h,l)=>{r.p.set(i,s,e),r.k=a,r.h=h/.3/a,r.d=l/.16/a},g=v*.85%10;if(_===0){x(0,0,0,2.5,3.8,.14);return}if(_===1){x(0,1.7,.09,.5,.06,.03),r.g=.2;return}if(_<10){x(-.84+(_-2)*.24,1.1,.1,.16,.16,.08),r.g=.25;return}if(_<100){let i=_-10,s=Math.floor(i/15),e=i%3,a=Math.floor(i%15/3),l=[[5,5,7,1,1],[7,5,7,5,7],[7,1,7,4,7],[7,5,7,1,7],[2,6,2,2,7],[7,4,7,5,7]][s][a]>>2-e&1,f=g>s*.45+.4;x(-.95+s*.36+(s>2?.1:0)+(e-1)*.105,.45-a*.105,.11,l&&f?.1:.001,.1,.08),r.g=1;return}if(_<102){let i=g>3.4?q(F((g-3.4)*3)):0,s=_===101;r.q.setFromAxisAngle(C.set(0,0,1),s?Math.PI/4:-Math.PI/4),x(s?.16:-.28,s?-.75:-.9,.12,(s?.9:.45)*i+5e-4,.14,.1),r.g=1;return}r.k=.001},(_,v,r,x)=>{r.g=0;let g=q(F(x*1.5)),i=s=>{let e=s<8?0:s<22?1:2,a=s-[0,8,22][e],h=[8,14,20][e],l=a/h*W+v*.08*(e%2?-1:1),f=.85+e*.6,d=(et[s*7%V]-.5)*4.6,p=(et[(s*13+1)%V]-.5)*3.4;return[d+(Math.cos(l)*f-d)*g,p+(Math.sin(l)*f-p)*g,l,f,h,e,a]};if(_<84){let s=Math.floor(_/2),e=_%2,[a,h,l]=i(s);r.q.setFromAxisAngle(J.set(0,1,0),-l),r.p.set(a,e?-.2:-.62,h),r.k=e?.2:.3,r.h=(e?.2:.46)/.3/r.k,r.d=(e?.2:.18)/.16/r.k,r.g=e&&s<8?1:0;return}if(_<126){let s=_-84,[e,a,h,l,f,d,p]=i(s),S=[0,8,22][d]+(p+1)%f,[M,A]=i(S),w=Math.hypot(M-e,A-a),k=F((g-.75)*4);r.p.set((e+M)/2,-.5,(a+A)/2),r.q.setFromAxisAngle(J.set(0,1,0),-Math.atan2(A-a,M-e)),r.k=w*.7*k+5e-4,r.h=.04/.3/Math.max(r.k,.01),r.d=.04/.16/Math.max(r.k,.01),r.g=1;return}if(_<153){let s=_-126;r.q.setFromAxisAngle(J.set(0,1,0),v*.3),r.p.set((s%3-1)*.2,-.45+(Math.floor(s/9)-1)*.2,(Math.floor(s/3)%3-1)*.2).applyQuaternion(r.q),r.k=.18,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(M,A,w,k,B,$)=>{r.p.set(M,A,w),r.k=k,r.h=B/.3/k,r.d=$/.16/k},i=q(F(x*1.6)),s=.9*(1-i);if(_<3){_<2?g(_?1:-1,0,0,.14,2.14,.4):g(0,1.02,0,2.14,.14,.4),r.g=.6;return}if(_<39){let M=_-3,A=M<18?-1:1,w=M%18,k=w%3,B=Math.floor(w/3),$=k===2;g(A*(.15+(2-k)*.3+s),-.75+B*.3,.02,.28,.28,.08),r.g=$?.8:0;return}if(_<81){let M=_-39,A=M<21?-1:1,w=M%21;g(A*(1.4+w%3*.32),-.9+Math.floor(w/3)*.32,-.05,.3,.3,.2);return}let e=_-81,a=(et[e]+v*.2)%1,h=(et[(e*7+1)%V]-.5)*1.6,l=(et[(e*11+3)%V]-.5)*1.6,f=-3+a*5.2,d=Math.abs(h)>s-.05,p=d&&f>-.15?-.15-(f+.15)*.7:f,S=F(a*10)*F((1-a)*10)*(d&&f>-.15?F(1-(f+.15)*.8):1);g(h,l,p,.1*S+5e-4,.1*S+5e-4,.1*S+5e-4)},(_,v,r)=>{let x=_%6,g=Math.floor(_/36),i=Math.floor(_/6)%6,s=x>=3&&g>=3&&i>=3,e=v*.22%1,a=s?q(F((e-.08)/.12))*(1-q(F((e-.5)/.3))):0;R.setFromEuler(ct.set(.35,v*.15,0)),j.set((x-2.5)*.42,(g-2.5)*.42,(i-2.5)*.42),a&&j.add(J.copy(j).normalize().multiplyScalar(a*(1.3+et[_]*1.2)).add(H.set(et[_*7%V]-.5,et[_*3%V]-.5,et[_*5%V]-.5).multiplyScalar(a*1.2))),r.p.copy(j).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromEuler(ct.set(et[_]*5*a,et[_*9%V]*5*a,0))),r.k=.38,r.h=1/.3,r.d=1/.16,r.g=s?1-a*.6:0},(_,v,r)=>{if(r.q.identity(),r.g=0,_<55){let h=0,l=_;for(;l>h;)l-=h+1,h++;let f=(l-h/2)*.3,d=l===0||l===h||h===9,p=Math.abs(f)<.16&&h>=3&&h<=6||Math.abs(f)<.16&&h===8;r.p.set(f,1.35-h*.3,p?.14:d?.06:0),r.k=.28,r.h=1/.3,r.d=(p?.2:.08)/.16/.28,r.g=p?0:d?1:.75;return}let x=_-55,g=Math.floor(x/40);if(g>2){r.k=.001;return}let i=(v*.35+g/3)%1,s=x%40/40*W,e=1.5+i*1.8,a=F((1-i)*2)*F(i*8);r.p.set(Math.cos(s)*e,.05+Math.sin(s)*e,-.25),r.q.setFromAxisAngle(C.set(0,0,1),s+Math.PI/2),r.k=W*e/40*.6*a+5e-4,r.h=.06/.3/Math.max(r.k,.01),r.d=.04/.16/Math.max(r.k,.01),r.g=.8*a},(_,v,r)=>{r.g=0;let x=-.9,g=1.9,i=s=>{let e=.15+et[s+100]*.8,a=s*2.39996+.7,h=Math.sqrt(1-e*e),l=(v*.4+et[s+140])%1;return[Math.cos(a)*h,e,Math.sin(a)*h,l]};if(_<180){let s=(_+.5)/180,e=_*2.39996,a=Math.sqrt(1-s*s);C.set(Math.cos(e)*a,s,Math.sin(e)*a),r.p.copy(C).multiplyScalar(g).setY(x+s*g),H.set(-C.z,0,C.x).normalize(),J.crossVectors(C,H),dt(r.q,H,J,C);let h=0;for(let l=0;l<30;l++){let[f,d,p,S]=i(l);S>.82&&(h=Math.max(h,F(1-(1-(f*C.x+d*C.y+p*C.z))/.03)*(1-(S-.82)/.18)))}r.k=.3,r.h=1/.3,r.d=.04/.16/.3,r.g=.04+h;return}if(_<207){let s=_-180;r.q.identity(),r.p.set((s%3-1)*.3,x+.15+Math.floor(s/9)*.3,(Math.floor(s/3)%3-1)*.3),r.k=.26,r.h=1/.3,r.d=1/.16,r.g=Math.floor(s/9)===2?1:.1;return}if(_<237){let[s,e,a,h]=i(_-207),l=3.6-h*1.65;r.q.identity(),r.p.set(s*l,x+e*l,a*l),r.k=.12*F(h*8)+5e-4,r.h=1/.3,r.d=1/.16;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=-2.8+F(x*1.05)*5.6,i=s=>[(s%14-6.5)*.36,(Math.floor(s/14)-4.5)*.36];if(_<140){let[s,e]=i(_);r.p.set(s,e,0),r.k=.34,r.h=1/.3,r.d=.1/.16/.34,r.g=s<g?.06:0;return}if(_<158){let s=_-140,e=Math.floor(et[(s*31+7)%V]*140),[a,h]=i(e),l=F((g-a)*1.6);r.p.set(a+l*.4,h-l*l*1.8,.2+l*.8),r.q.setFromEuler(ct.set(.4+l*3,.5+et[s]*.6,.3+l*2)),r.k=.3*(1-l)+5e-4,r.h=1/.3,r.d=.3/.16/.3,r.g=1;return}if(_<182){let s=_-158;r.p.set(g,-1.85+s*.16,.25),r.k=.06,r.h=.14/.3/.06,r.d=.06/.16/.06,r.g=1;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(s,e,a,h,l,f)=>{r.p.set(s,e,a),r.k=h,r.h=l/.3/h,r.d=f/.16/h},i=q(F(x*1.6));if(_<40){let s=_%20;g(-2.66+s*.28,-.82,_<20?.15:.55,s<20?.27:.001,.03,.38),r.g=s%4===0?.15:.03;return}if(_===40){g(.25,-.5,-.45,.14,.62,.14),r.g=.3;return}if(_===41){g(.25,-.62,1.25,.08,.38,.08);return}if(_<52){let s=_-42,e=i*1.35,a=.1+s*.17;r.q.setFromAxisAngle(H.set(1,0,0),-e),g(.25,-.22+Math.sin(e)*a,-.45+Math.cos(e)*a,.08,.08,.16),r.g=s%2?1:0;return}if(_<68){let s=_-52,e=Math.floor(s/2),a=s%2,h=-.75-e*.88,l=(v*.7+e*.75)%6-3,f=h+(l-h)*i,d=F((f+2.8)*3)*F((2.8-f)*3);a?g(f-.05,-.38,.35,.38*d+5e-4,.18,.34):g(f,-.6,.35,.72*d+5e-4,.22,.4),r.g=a?.2:e%3===0?.7:.08;return}r.k=.001},(_,v,r)=>{r.g=0;let x=(g,i,s,e,a,h)=>{r.p.set(Math.cos(g)*i,Math.sin(g)*i,h),r.q.setFromAxisAngle(C.set(0,0,1),g),r.k=s,r.h=e/.3/s,r.d=a/.16/s};if(_<48){let g=_/48*W;x(g+Math.PI/2,0,0,0,0,0),r.p.set(Math.cos(g)*1.95,Math.sin(g)*1.95,0),r.k=W*1.95/48*.86,r.h=.2/.3/r.k,r.d=.18/.16/r.k,r.g=.1;return}if(_<64){let g=_-48,i=g%4===0;x(g/16*W,i?1.6:1.68,i?.3:.14,.05,.06,.04),r.g=i?.7:0;return}if(_<96){let g=_-64,i=Math.floor(g/8),s=g%8;x(i/4*W+Math.PI/2,.22+s*.16,.15,.4*(1-s/8)+.04,.07,-.02),r.g=i===0?.25:0;return}if(_<110){let g=v*.35%5,i=.9+Math.sin(v*2.4)*Math.exp(-g*1.1)*1.4,s=_-96,e=-1.3+s*.2;x(i,e,.19,.2*(1-Math.abs(e)/1.45)+.04,.06,.16),r.g=e>0?1:.05;return}if(_===110){r.q.identity(),r.p.set(0,0,.22),r.k=.22,r.h=1/.3,r.d=.14/.16/.22,r.g=1;return}r.k=.001},(_,v,r,x)=>{let g=Math.floor(_/24),i=_%24,s=q(F(x*1.5)),e=f=>{let d=Math.sin(f*Math.PI),p=(g-3.5)*.36,S=p+(Math.sin(f*7+g*1.3+v*.4)*.9+Math.sin(f*13+g*2.1)*.4)*d,M=Math.cos(f*9+g+v*.3)*.8*d;return j.set(-2.4+f*4.8,S+(p-S)*s,M*(1-s)).clone()},a=e(i/24),h=e((i+1)/24);H.copy(h).sub(a);let l=H.length();H.normalize(),J.set(0,1,0).addScaledVector(H,-H.y).normalize(),C.crossVectors(H,J),dt(r.q,H,J,C),r.p.copy(a).add(h).multiplyScalar(.5),r.k=l*1.04,r.h=.07/.3/r.k,r.d=.07/.16/r.k,r.g=g===3?1:0},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=q(F(x*1.5)),i=[[-2.4,0],[-1.35,.7],[-1.35,-.7],[-.25,0],[.85,0],[1.9,.7],[1.9,-.7]],s=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[4,6]];if(_<63){let e=Math.floor(_/9),a=_%9,h=e===3,l=h?1+Math.sin(v*3)*.08*(1-g):1;r.p.set(i[e][0]+(a%3-1)*.2*l,i[e][1]+(Math.floor(a/3)-1)*.2*l,0),r.k=.18*l,r.h=1/.3,r.d=.14/.16/r.k,r.g=h?1-g*.5:.08;return}if(_<105){let e=_-63,[a,h]=s[Math.floor(e/6)],l=.22+(e%6+.5)/6*.56,f=i[h][0]-i[a][0],d=i[h][1]-i[a][1];r.p.set(i[a][0]+f*l,i[a][1]+d*l,-.02),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d,f)),r.k=.07,r.h=.03/.3/.07,r.d=.03/.16/.07,r.g=.2;return}if(_<145){let e=_-105,a=(et[e]+v*.07)%1,h=.85*(1-g),l=F(a+h*Math.sin(W*(a+.05))/W),f=e%2?1:2,d=e%2?5:6,p=[[0,f],[f,3],[3,4],[4,d]],S=Math.min(3,Math.floor(l*4)),M=l*4-S,[A,w]=p[S];r.p.set(i[A][0]+(i[w][0]-i[A][0])*M,i[A][1]+(i[w][1]-i[A][1])*M,.12),r.k=.11*F(a*20)*F((1-a)*20)+5e-4,r.h=1/.3,r.d=1/.16,r.g=.4;return}r.k=.001},(_,v,r,x)=>{r.q.setFromAxisAngle(J.set(0,1,0),.3);let g=Math.floor(_/18),i=_%18;if(g>5){r.k=.001;return}let s=3+g*3,e=F(x*1.6*6.5-g),a=i<s*e;r.p.set((g-2.5)*.72+(et[_]-.5)*.03,-1.25+i*.11,(et[_*3%V]-.5)*.03),r.k=a?.52:.001,r.h=.09/.3/.52,r.d=.52/.16/.52,r.g=i%2?1:.65},(_,v,r,x)=>{r.g=0;let g=[2.75,.15,.95],i=(s,e,a,h,l,f,d,p)=>{r.q.setFromAxisAngle(J.set(0,1,0),s),p&&r.q.multiply(Pt.setFromAxisAngle(C.set(0,0,1),p)),r.p.set(e*Math.cos(s),h+a,-e*Math.sin(s)),r.k=l,r.h=f/.3/l,r.d=d/.16/l};if(_===0){r.q.identity(),r.p.set(0,-.2,0),r.k=.12,r.h=3/.3/.12,r.d=.12/.16/.12,r.g=.2;return}if(_<43){let s=_-1,e=Math.floor(s/14),a=s%14,h=1-e*.5;a<12?i(g[e],.22+a%6*.22,(Math.floor(a/6)-.5)*.2,h,.21,.19,.06,0):i(g[e],1.5,a===12?.07:-.07,h,.2,.06,.06,a===12?-.7:.7),r.g=e===1?1:0;return}if(_<85){let s=_-43,e=Math.floor(s/14),a=s%14,h=.3+a*.16,l=g[e];r.q.setFromAxisAngle(J.set(0,1,0),l),r.p.set(Math.cos(l)*h,-1.7,-Math.sin(l)*h),r.k=.2,r.h=.03/.3/.2,r.d=.3/.16/.2,r.g=e===1&&a<x*1.7*14?1:.04;return}r.k=.001},(_,v,r)=>{r.q.identity(),r.g=0;let x=v*.14%1,g=q(F(x/.3))*(1-q(F((x-.86)/.14)));if(_<36){r.p.set((_%6-2.5)*.42,-.75,(Math.floor(_/6)-2.5)*.42),r.k=.38,r.h=.06/.3/.38,r.d=.38/.16/.38,r.g=_%6===0||_%6===5||_<6||_>=30?.25+g*.75:.03;return}let i=[36,53,67,79,95],s=i.findIndex((B,$)=>_>=B&&_<i[$+1]);if(s<0){r.k=.001;return}let e=_-i[s],a=0,h=0,l=.16,f=.12,d=0,p=0;if(s===0)e<15?(a=(e%5-2)*.18,h=Math.floor(e/5)*.14+.28,p=Math.floor(e/5)===2?.6:0):(h=e===15?.15:.06,l=e===15?.05:.3,f=e===15?.14:.04);else if(s===1)e<12?(a=(e%4-1.5)*.18,h=Math.floor(e/4)*.14+.12):(a=e===12?-.15:.15,h=.36,l=.36,f=.05,d=e===12?-.5:.5,p=1);else if(s===2)if(e<9){let B=e/8*W;a=e<8?Math.cos(B)*.15:0,h=.45+(e<8?Math.sin(B)*.15:0),l=f=e<8?.1:.12,p=1}else h=.26-(e-9)*.08,l=f=.1-(e-9)*.025,p=1;else{if(e<12){let B=e/12*W;a=Math.cos(B)*.24,h=.32+Math.sin(B)*.24,l=.12,f=.05,d=B+Math.PI/2}else a=e<14?(e-12.5)*.16:0,h=.32+(e<14?0:(e-14.5)*.16),l=e<14?.45:.04,f=e<14?.04:.45;p=e>=12?.4:0}let S=s*(Math.PI/2)+v*.4,M=2.1-g*.45,A=Math.cos(S)*2.2*(1-g)+(s%2?.62:-.62)*g,w=.1*(1-g)-.72*g,k=Math.sin(S)*1.4*(1-g)+(s<2?.5:-.5)*g;r.p.set(A+a*M,w+h*M,k),r.q.setFromAxisAngle(C.set(0,0,1),d),r.k=l*M,r.h=f/.3/l,r.d=.06/.16/l,r.g=p},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=q(F(x*1.5)),i=[[-2,1.25],[2,1.25],[-2,-1.25],[2,-1.25]],s=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],e=(a,h,l,f,d,p,S)=>{let M=l-a,A=f-h,w=Math.hypot(M,A);r.p.set(a+M*d,h+A*d,-.03),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A,M)),r.k=w/10*.62*p+5e-4,r.h=S/.3/Math.max(r.k,.01),r.d=S/.16/Math.max(r.k,.01)};if(_<36){let a=Math.floor(_/9),h=_%9;r.p.set(i[a][0]+(h%3-1)*.22,i[a][1]+(Math.floor(h/3)-1)*.22,0),r.k=.2,r.h=1/.3,r.d=1/.16,r.g=.08;return}if(_<52){let a=_-36,h=g;r.p.set((a%4-1.5)*.24*h,(Math.floor(a/4)-1.5)*.24*h,.05),r.k=.22*h+5e-4,r.h=1/.3,r.d=1/.16,r.g=1;return}if(_<112){let a=_-52,[h,l]=s[Math.floor(a/10)],f=Math.sin(v*1.3+a)*.12*(1-g);e(i[h][0],i[h][1]+f,i[l][0],i[l][1]-f,(a%10+.5)/10,1-g,.04),r.g=.15;return}if(_<152){let a=_-112,h=Math.floor(a/10);e(i[h][0],i[h][1],0,0,(a%10+.5)/10,g,.06),r.g=.7;return}if(_<192){let a=_-152,h=(et[a]+v*.3)%1,l=a%2===0?g:1-g,f,d,p,S;if(a%2===0){let M=i[a%4];f=M[0],d=M[1],p=0,S=0}else{let[M,A]=s[a%6];f=i[M][0],d=i[M][1],p=i[A][0],S=i[A][1]}r.p.set(f+(p-f)*h,d+(S-d)*h,.06),r.k=.1*l*F(h*10)*F((1-h)*10)+5e-4,r.h=1/.3,r.d=1/.16,r.g=a%2===0?1:.2;return}r.k=.001},(_,v,r,x)=>{let g=q(F(x*1.5)),i=Math.floor(_/20),s=_%20;if(i>3){r.k=.001;return}let e=i%2?1:-1,a=i<2?1:-1,h=(1-g)*.35*e*a,l=e*(.78+(1-g)*.7),f=a*(.78+(1-g)*.45),d=(1-g)*(et[i+9]-.5)*1.2,p,S,M=0,A=.36,w=0;s<16?(p=(s%4-1.5)*.39,S=(Math.floor(s/4)-1.5)*.39):(p=(s%2-.5)*.2,S=(Math.floor((s-16)/2)-.5)*.2,M=.12,A=.18,w=1);let k=Math.cos(h),B=Math.sin(h);r.p.set(l+p*k-S*B,f+p*B+S*k,d+M),r.q.setFromAxisAngle(C.set(0,0,1),h),r.k=A,r.h=1/.3,r.d=(w?.14:.08)/.16/A,r.g=w?1:.04},(()=>{let _=[];for(let v=-4;v<=4;v++)for(let r=-4;r<=4;r++)for(let x=-4;x<=4;x++){let g=Math.hypot(v,r*1.15,x)+Math.abs(Math.sin(v*12.9+r*78.2+x*37.7))*.9;_.push([v,r,x,g])}return _.sort((v,r)=>v[3]-r[3]),(v,r,x,g)=>{let[i,s,e]=_[v],a=20+q(F(g*1.5))*220,h=a-v;R.setFromEuler(ct.set(.3,r*.12,0)),x.p.set(i*.36,s*.36,e*.36).applyQuaternion(R),x.q.copy(R),x.k=.32*F(h)+5e-4,x.h=1/.3,x.d=1/.16,x.g=h>0&&h<18?1-h/18:v<8?.6:0}})(),(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,h,l)=>{r.p.set(i,s,e),r.k=a,r.h=h/.3/a,r.d=l/.16/a};if(_<63){g((_%7-3)*.37,(Math.floor(_/7)-4)*.37,-.06,.35,.35,.03),r.g=.02;return}if(_===63){g(-.3,1.32,.02,1.4,.13,.04),r.g=.3;return}if(_===64){g(.9,1.32,.02,.24,.24,.05),r.g=1;return}if(_<89){let i=_-65,s=Math.floor(i/4),e=i%4,a=.82-s*.42,h=F(x*1.7*6-s);if(e===0)g(-.92,a,.03,.24,.24,.05),r.g=.25;else if(e===1)g(.25-s%3*.12,a,.02,1.5-s%3*.25,.09,.03),r.g=h>.9?.15:0;else{let l=e===3,f=q(h);r.q.setFromAxisAngle(C.set(0,0,1),l?.9:-.75),g(l?-.86:-1,l?a+.03:a-.04,.12,(l?.32:.16)*f+5e-4,.06,.05),r.g=1}return}r.k=.001},(_,v,r)=>{r.q.identity(),r.g=0;let x=(f,d,p,S,M,A)=>{r.p.set(f,d,p),r.k=S,r.h=M/.3/S,r.d=A/.16/S};if(_<4){_<2?x(_?1.42:-1.42,0,0,.08,4.4,.16):x(0,_===2?2.2:-2.2,0,2.92,.08,.16),r.g=.3;return}let g=_-4,i=Math.floor(g/15),s=g%15;if(i>7){r.k=.001;return}let e=i%2===1,a=3+i*5%4,h=-2.1+(v*.45+i*.52)%4.16,l=F((h+2)*4)*F((1.85-h)*4);if(s<14){let f=Math.floor(s/7),d=s%7;x(e?1.1-d*.22:-1.1+d*.22,h+(.5-f)*.2,.05,d<a?.2*l+5e-4:.001,.18,.06)}else r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),x(e?1.2:-1.2,h-.24,.05,.12*l+5e-4,.12,.06);r.g=e?1:.04},(_,v,r,x)=>{if(r.g=0,_<9){r.q.identity(),r.p.set((_%3-1)*.26,(Math.floor(_/3)-1)*.26,0),r.k=.24*(1+Math.sin(v*3)*.04),r.h=1/.3,r.d=1/.16,r.g=1;return}let g=_-9,i=et[g]*W,s=(et[(g*7+3)%V]-.5)*3.2,e=(et[(g*13+5)%V]+v*.2)%1,a=et[(g*17+9)%V]<.15+x*1,h=e>.5;j.set(Math.cos(i)*2.7,s,Math.sin(i)*1.5);let l=h?q((e-.5)*2):1-q(e*2);r.p.copy(j).multiplyScalar(.12+l*.88),r.q.setFromAxisAngle(C.set(0,0,1),(et[g]-.5)*.4);let f=h?a?F(l*6):0:F(l*6);r.k=.22*f+5e-4,r.h=.15/.3/.22,r.d=.06/.16/.22,r.g=h?1:0},(_,v,r)=>{r.q.identity(),r.g=0;let x=[-.55,0],g=[[2,1.15],[2,0],[2,-1.15]],i=(s,e,a,h,l,f)=>{let d=a-s,p=h-e,S=Math.hypot(d,p);r.p.set(s+d*l,e+p*l,-.02),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p,d)),r.k=S/f*.6,r.h=.05/.3/r.k,r.d=.05/.16/r.k};if(_<27){let s=Math.floor(_/9),e=_%9,a=F(1-(v*.35+s/3)%1*5);r.p.set(g[s][0]+(e%3-1)*.24,g[s][1]+(Math.floor(e/3)-1)*.24,0),r.k=.22,r.h=1/.3,r.d=.16/.16/.22,r.g=.08+a*.8;return}if(_<31){r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+v*.4);let s=_-27;r.p.set(x[0]+(s%2-.5)*.24,x[1]+(Math.floor(s/2)-.5)*.24,.02).sub(J.set(x[0],x[1],.02)).applyQuaternion(r.q).add(J),r.k=.22,r.h=1/.3,r.d=.2/.16/.22,r.g=1;return}if(_<41){i(-2.6,0,x[0]-.25,0,(_-31+.5)/10,10),r.g=.2;return}if(_<71){let s=_-41,e=Math.floor(s/10);i(x[0]+.25,0,g[e][0]-.38,g[e][1],(s%10+.5)/10,10),r.g=.2;return}if(_<101){let s=_-71,e=(v*.35+s/30)%1,a=s%3,h,l;if(e<.45){let f=e/.45;h=-2.6+(x[0]+2.6)*f,l=0}else{let f=(e-.45)/.55;h=x[0]+(g[a][0]-.38-x[0])*f,l=g[a][1]*f}r.p.set(h,l,.08),r.k=.12*F(e*15)*F((1-e)*15)+5e-4,r.h=.09/.3/.12,r.d=.05/.16/.12,r.g=.6;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=1+Math.floor(F(x*1.6)*5.99),i=v*.1,s=e=>{let a=e/6*W+i;return[Math.cos(a)*1.9,Math.sin(a)*1.9]};if(_===0){r.p.set(0,-.2,0),r.k=.8,r.h=.14/.3/.8,r.d=1.4/.16/.8,r.g=.1;return}if(_<7){r.p.set((_-1)%2?.12:-.12,-.11,.42-Math.floor((_-1)/2)*.32),r.k=.3,r.h=.04/.3/.3,r.d=.16/.16/.3,r.g=1;return}if(_<19){let e=Math.floor((_-7)/2),a=(_-7)%2,[h,l]=s(e),f=e<g;r.p.set(h,a?.32:-.08,l),r.k=f?a?.22:.32:.001,r.h=(a?.22:.5)/.3/Math.max(r.k,.01),r.d=(a?.22:.2)/.16/Math.max(r.k,.01),r.g=a?.5:0;return}if(_<67){let e=_-19,a=Math.floor(e/8),h=.22+(e%8+.5)/8*.62,[l,f]=s(a);r.p.set(l*h,-.12,f*h),r.q.setFromAxisAngle(J.set(0,1,0),-Math.atan2(f,l)),r.k=a<g?.12:.001,r.h=.035/.3/Math.max(r.k,.01),r.d=.035/.16/Math.max(r.k,.01),r.g=.5;return}if(_<79){let e=_-67,a=e%6,h=(v*.5+e/12)%1,[l,f]=s(a),p=.22+(e<6?h:1-h)*.62;r.p.set(l*p,-.06,f*p),r.k=a<g?.1:.001,r.h=1/.3,r.d=1/.16,r.g=1;return}r.k=.001},(_,v,r,x)=>{let g=Math.sin(v*.5)*.25;if(R.setFromEuler(ct.set(0,g,0)),r.g=0,_<24){let i=_/24*W;r.p.set(Math.cos(i)*1.62,Math.sin(i)*1.62,0).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/4)),r.k=.36,r.h=1/.3,r.d=.12/.16/.36,r.g=.9;return}if(_<144){let i=_-24,s=Math.sqrt((i+.5)/120)*1.42,e=i*2.39996;r.p.set(Math.cos(e)*s,Math.sin(e)*s,.02).applyQuaternion(R),r.q.copy(R),r.k=.21,r.h=1/.3,r.d=.1/.16/.21,r.g=i%3?.85:1;return}if(_<160){let i=_-144,s=i<6?[-.62,.02,-.15,-.46,i/5]:[-.15,-.46,.78,.56,(i-6)/9],e=s[0]+(s[2]-s[0])*s[4],a=s[1]+(s[3]-s[1])*s[4],h=i<x*1.8*16;r.p.set(e,a,.2).applyQuaternion(R),r.q.copy(R),r.k=h?.2:.001,r.h=1/.3,r.d=.2/.16/.2,r.g=0;return}if(_<208){let i=(_-160)/48*W;r.p.set(Math.cos(i)*1.92,Math.sin(i)*1.92,-.05).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2)),r.k=W*1.92/48*.7,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=.2;return}r.k=.001},(_,v,r)=>{r.q.identity(),r.g=0;let x=v*.12%1,g=q(F(x/.25)),i=1-q(F((x-.9)/.1));if(_<48){let s=_%12,e=Math.floor(_/12),a=s>=7,h=(s-5.5)*.32,l=-.55+(e-1.5)*.32,f=F(g*13-s)*(a?1:i+(1-i)),d=h,p=l,S=0;if(a){let M=q(F((x-.42)/.38)),A=-1.12+(s-7-2)*.32,w=1+(e-1.5)*.32;d=h+(A-h)*M,p=l+(w-l)*M+Math.sin(M*Math.PI)*1,S=Math.sin(M*Math.PI)*.6,r.g=F((x-.3)/.1)*i,r.q.setFromAxisAngle(C.set(0,0,1),Math.sin(M*Math.PI)*.6)}else r.g=.03;r.p.set(d,p,S),r.k=.3*(a?f*i+5e-4:f+5e-4),r.h=1/.3,r.d=.3/.16/.3;return}if(_<72){let s=_-48,e=s/24*W+v*.3;r.p.set(Math.cos(e)*2.6,-.55+Math.sin(e)*.35,Math.sin(e)*1.2-.4),r.k=.07,r.h=1/.3,r.d=1/.16,r.g=.3;return}r.k=.001},(()=>{let _=[];for(let x=-1.45;x<=-.19;x+=.15)for(let g=-.9;g<=.91;g+=.15)for(let i=-.9;i<=.91;i+=.15)Math.hypot(g,i)<=.08+.85*(-.2-x)/1.25&&_.push([g,x,i]);let v=_.slice().sort((x,g)=>x[1]+.55*Math.hypot(x[0],x[2])-(g[1]+.55*Math.hypot(g[0],g[2]))).slice(0,70),r=_.slice().sort((x,g)=>g[1]-x[1]).slice(0,70).map(([x,g,i])=>[x,-g,i]);return(x,g,i)=>{let s=g*.07%1;R.setFromEuler(ct.set(0,g*.15,0)),i.q.copy(R),i.g=0;let e=(h,l,f)=>i.p.set(h,l,f).applyQuaternion(R),a=(h,l,f,d,p,S,M,A)=>{J.set(d-h,p-l,S-f);let w=J.length();e(h+(d-h)*M,l+(p-l)*M,f+(S-f)*M),i.q.setFromUnitVectors(j.set(1,0,0),J.normalize()).premultiply(R),i.k=w*.22,i.h=A/.3/i.k,i.d=A/.16/i.k};if(x<70){let[h,l,f]=r[x];e(h,l,f),i.k=x<(1-s)*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(x<140){let[h,l,f]=v[x-70];e(h,l,f),i.k=x-70<s*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=.85;return}if(x<150){let h=x-140,l=(h/10+g*1.2)%1;e(0,.15-l*1.4,0),i.k=s<.97?.07:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(x<174){let h=x-150,l=h%12/12*W,f=h<12?1.58:-1.58,d=Math.cos(l)*1.05,p=Math.sin(l)*1.05,S=l+W/12;a(d,f,p,Math.cos(S)*1.05,f,Math.sin(S)*1.05,.5,.12),i.k=i.k/.22*.9,i.h=.12/.3/i.k,i.d=.12/.16/i.k,i.g=.35;return}if(x<222){let h=x-174,l=h<24?1:-1,f=h%24,d=Math.floor(f/4)/6*W+W/12;a(0,l*.12,0,Math.cos(d)*1,l*1.55,Math.sin(d)*1,(f%4+.5)/4,.035),i.g=.12;return}i.k=.001}})(),(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(i,s,e,a,h,l)=>{r.p.set(i,s,e),r.k=a,r.h=h/.3/a,r.d=l/.16/a};if(_<24){g((_%6-2.5)*.36,-.82+Math.floor(_/6)*.36,-.5,.34,.34,.04),r.g=.04;return}if(_<42){let i=_-24;r.q.setFromAxisAngle(j.set(1,0,0),Math.PI/2),g((i%6-2.5)*.36,-1.02,-.36+Math.floor(i/6)*.36,.34,.34,.04),r.g=.02;return}if(_<54){let i=_-42;r.q.setFromAxisAngle(j.set(1,0,0),-.18),g((i%6-2.5)*.36,-.82+Math.floor(i/6)*.36,.48,.34,.34,.04),r.g=.06;return}if(_<56){g(-.72+(_-54)*.36,.62,-.5,.34,.2,.05),r.g=1;return}if(_<80){let i=_-56,s=Math.floor(i/3),e=i%3,a=q(F(1.5+x*1.7*7-s)),h=0,l=-.45+s%2*.06,f=-.36+s*.1,d=(et[s+40]-.5)*4,p=2.6+et[s+50],S=1.2,M=d+(h-d)*a,A=p+(l-p)*a,w=S+(f-S)*a;r.q.setFromAxisAngle(C.set(0,0,1),(1-a)*(et[s+60]-.5)*2.4);let k=F(a*6);e===0?(g(M,A,w,1.7*k+5e-4,1.1,.02),r.g=.18):(j.set(-.2+(e===2?-.15:0),.3-(e-1)*.18,.02).applyQuaternion(r.q),g(M+j.x,A+j.y,w+j.z,(e===1?1:.7)*k+5e-4,.06,.02),r.g=s===Math.floor(1.5+x*1.7*7)-1?1:.5);return}r.k=.001},(_,v,r)=>{r.q.identity(),r.g=0;let x=v*.09%1,g=[-1.9,-.95],i=[1.4,-.55],s=(f,d,p)=>{r.p.set(f,d,p),r.k=.46,r.h=.09/.3/.46,r.d=.46/.16/.46},e=Math.floor(F(x/.4)*6),a=Math.floor(F((x-.65)/.3)*4.999),h=F((x-.96)/.04);if(_<10){s(g[0],g[1]+_*.11,0),_>=10-e&&h<.5&&(r.k=.001),r.g=.15;return}if(_<15){let f=_-10;s(g[0],g[1]+(10-e+f)*.11,0),r.k=f<a&&h<.5?.46:.001,r.g=1;return}if(_<42){let f=_-15,d=F(x/.4)*27;r.p.set(i[0]+(f%3-1)*.3,i[1]-.3+Math.floor(f/9)*.3,(Math.floor(f/3)%3-1)*.3),r.k=f<d&&h<.5?.28:.001,r.h=1/.3,r.d=1/.16,r.g=.12;return}if(_<62){let f=_-42,d=f/20*W,p=f<F((x-.4)/.25)*20&&h<.5;r.p.set(i[0]+Math.cos(d)*.95,i[1]+Math.sin(d)*.95,-.3),r.q.setFromAxisAngle(C.set(0,0,1),d+Math.PI/2),r.k=.22,r.h=.07/.3/.22,r.d=.07/.16/.22,r.g=p?1:.05;return}let l=(f,d)=>[g[0]+(i[0]-g[0])*f,g[1]+.6+(i[1]+.2-(g[1]+.6))*f+Math.sin(f*Math.PI)*(d?1.5:-.7),d?0:.5];if(_<70){let f=_-62,d=x/.4*1.4-f*.06,p=F(d),[S,M,A]=l(p,!0);s(S,M,A),r.q.setFromAxisAngle(j.set(1,0,0),1.2),r.k=d>0&&d<1&&x<.4?.36:.001,r.h=.08/.3/.36,r.d=.36/.16/.36,r.g=.1;return}if(_<75){let f=_-70,d=F((x-.65)/.3*4.999-f),[p,S,M]=l(1-d,!1);s(p,S,M),r.q.setFromAxisAngle(j.set(1,0,0),1.2),r.k=d>0&&d<1?.36:.001,r.h=.08/.3/.36,r.d=.36/.16/.36,r.g=1;return}if(_<99){let f=_-75,d=f<12,p=(f%12+.5)/12,[S,M,A]=l(p,d);r.p.set(S,M,A-.1),r.k=.09,r.h=1/.3,r.d=1/.16,r.g=d?.15:.45;return}r.k=.001},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=q(F(x*1.6)),i=(1-g)*.32*Math.cos(v*.9)+(1-g)*.08,s=[0,1.15],e=h=>[s[0]+h*1.55*Math.cos(i),s[1]+h*1.55*Math.sin(i)],a=(h,l,f,d,p,S)=>{r.p.set(h,l,f),r.k=d,r.h=p/.3/d,r.d=S/.16/d};if(_<6){a((_%3-1)*.34,-1.55+Math.floor(_/3)*.12,0,.32,.1,.6),r.g=.1;return}if(_<14){a(0,-1.32+(_-6)*.31,0,.12,.3,.12),r.g=.05;return}if(_<26){let h=_-14,l=(h-5.5)/6*1.55;r.q.setFromAxisAngle(C.set(0,0,1),i),a(s[0]+l*Math.cos(i),s[1]+l*Math.sin(i),0,.25,.08,.1),r.g=.15;return}if(_<28){a(0,s[1]+.1+(_-26)*.14,.02,.16,.16,.16),r.g=1;return}if(_<36){let h=_-28,l=h<4?-1:1,[f,d]=e(l);a(f,d-.14-h%4*.24,0,.03,.2,.03),r.g=.4;return}if(_<60){let h=_-36,l=h<12?-1:1,f=h%12/12*W,[d,p]=e(l);r.q.setFromAxisAngle(j.set(0,1,0),-f),a(d+Math.cos(f)*.5,p-1.08,Math.sin(f)*.5,.27,.06,.08),r.g=.3;return}if(_<72){let h=_-60,l=h<6?-1:1,f=h%6,[d,p]=e(l);a(d+(f%3-1)*.2,p-.98+Math.floor(f/3)*.2,0,.18,.18,.18),r.g=l>0?1:.05;return}r.k=.001},(_,v,r)=>{let x=Math.floor(_/20),g=_%20;if(x>6){r.k=.001;return}let i=(x-3)*.3+Math.sin(v*.2)*.08,s=Math.sin(i)*2.9,e=2.2-Math.cos(i)*2.9,a=Math.floor(v*.3)%7,h=v*.3%1,l=x===a?F(Math.sin(h*Math.PI)*2.5):0;R.setFromAxisAngle(j.set(0,1,0),-i);let f,d,p,S,M;if(g<12)f=(g%4-1.5)*.25,d=(Math.floor(g/4)-1)*.25,p=S=.23,M=.05;else{let A=g-12,w=Math.floor(A/2),k=A%2?1:-1;w<2?(f=k*.28,d=w?.43:-.43,p=.56,S=.05):(f=w===2?-.59:.59,d=k*.22,p=.05,S=.44),M=.09}r.p.set(f,d+.05*Math.sin(v*.6+x),0).applyQuaternion(R).add(J.set(s,-.1,e)),r.q.copy(R),r.k=p,r.h=S/.3/p,r.d=M/.16/p,r.g=g<12?.04+l*.96:.25+l*.5},(_,v,r,x)=>{r.q.identity(),r.g=0;let g=(l,f,d,p,S,M)=>{r.p.set(l,f,d),r.k=p,r.h=S/.3/p,r.d=M/.16/p},i=q(F(x*3.2))*(1-q(F((x-.42)*4))),s=F((x-.3)*10),e=.5,a=-.75,h=.12+(1-i)*1.9;if(_<35){g((_%5-2)*.37,(Math.floor(_/5)-3)*.37,-.05,.35,.35,.03),r.g=.1;return}if(_<41){let l=_-35;g(-.15-l%2*.12,1-l*.24,0,1.2-l%3*.2,.07,.03),r.g=.15;return}if(_<55){let l=_-41,f=l/14*W;r.q.setFromAxisAngle(C.set(0,0,1),f+Math.PI/2),g(e+Math.cos(f)*.4,a+Math.sin(f)*.4,.02,.18*s+5e-4,.07,.04),r.g=1;return}if(_<60){let l=_-55;g(e+(l===4?0:(l%2-.5)*.2),a+(l===4?0:(Math.floor(l/2)-.5)*.2),.03,(l===4?.16:.13)*s+5e-4,l===4?.16:.13,.04),r.g=1;return}if(_<72){let l=_-60,f=l/12*W;r.q.setFromAxisAngle(C.set(0,0,1),f+Math.PI/2),g(e+Math.cos(f)*.4,a+Math.sin(f)*.4,h+.06,.22,.12,.12),r.g=.2;return}if(_<76){g(e,a,h+.22+(_-72)*.2,.2,.2,.2),r.g=.06;return}if(_<80){let l=_-76;g(e+(l%2-.5)*.2,a+(Math.floor(l/2)-.5)*.2,h+1.08,.2,.2,.2),r.g=.5;return}r.k=.001},(_,v,r)=>{if(r.q.identity(),r.g=0,_<8){r.p.set((_%2-.5)*.24,(Math.floor(_/2)%2-.5)*.24,(Math.floor(_/4)-.5)*.24),r.k=.22*(1+Math.sin(v*2.4)*.06),r.h=1/.3,r.d=1/.16,r.g=1;return}if(_<104){let x=_-8,g=Math.floor(x/24),i=x%24/24*W,s=(v*.28+g/4)%1,e=.45+s*2.5;r.p.set(Math.cos(i)*e,Math.sin(i)*e*.55,Math.sin(i)*e*.35),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(Math.sin(i)*.55,Math.cos(i))+Math.PI/2);let a=Math.sin(s*Math.PI);r.k=(.22+s*.25)*a+5e-4,r.h=.06/.3/.3,r.d=.06/.16/.3,r.g=.15+(1-s)*.75;return}if(_<128){let x=_-104,g=x/24*W+v*.15,i=2+et[x]*.9;r.p.set(Math.cos(g)*i,(et[x+30]-.5)*1.6,Math.sin(g)*i*.5),r.k=.08,r.h=1/.3,r.d=1/.16,r.g=x%4===0?.8:.1;return}r.k=.001},(()=>{let _=[];for(let r=0;r<5;r++)for(let x=0;x<5-r;x++)_.push([-.6+r*.3,(x+.5)*.17]);let v=(r,x)=>x.set(2.1*Math.sin(r),.45*Math.sin(2*r),.9*Math.sin(2*r)*.8);return(r,x,g)=>{let i=x*.45;if(v(i,j),v(i+.01,J),J.sub(j).normalize(),R.setFromUnitVectors(C.set(1,0,0),J),r<35){let s,e,a,h=.16,l=0;if(r<30){let[f,d]=_[r%15],p=r<15?1:-1;s=f,a=d*p,e=d*.3}else s=-.5+(r-30)*.28,e=-.07,a=0,l=1;g.p.set(s,e,a).multiplyScalar(1.3).applyQuaternion(R).add(j),g.q.copy(R),g.k=h*1.3,g.h=.03/.3/g.k,g.d=.16*1.3/.16/g.k,g.g=l?1:.12;return}if(r<95){let s=r-35,e=i-.1-s*.05;v(e,g.p),g.q.identity();let a=1-s/60;g.k=.09*a+5e-4,g.h=1/.3,g.d=1/.16,g.g=a;return}g.k=.001}})(),(_,v,r,x)=>{r.q.identity(),r.g=0;let g=q(F(x*2.4)),i=Math.abs(Math.sin(F(x*2.4-1)*Math.PI*2))*.3*(1-F(x*2.4-1)),s=(1-g)*3.2+(g>=1?i:0),e=-1,a=x*2.4>=1;if(_<81){let h=(_%9-4)*.38,l=(Math.floor(_/9)-4)*.38,f=Math.hypot(h,l),d=v*.5%1;r.p.set(h,e+Math.sin(f*2-v)*.03,l),r.k=.35,r.h=.06/.3/.35,r.d=.35/.16/.35,r.g=a?Math.max(.03,.8*F(1-Math.abs(f-d*1.8)*3)*(1-d)):.03;return}if(R.setFromAxisAngle(j.set(0,1,0),Math.sin(v*.5)*.6),_<93){let h=_-81,l=h/10*W;h<10?(r.p.set(Math.cos(l)*.36,Math.sin(l)*.36,0),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)),r.k=.24,r.h=.14/.3/.24,r.d=.14/.16/.24):(r.p.set(0,0,(h-10.5)*.1),r.q.copy(R),r.k=.2,r.h=1/.3,r.d=.1/.16/.2),r.p.applyQuaternion(R).add(J.set(0,e+1.05+s,0)),r.g=1;return}if(_<97){let h=_-93,l=.2-h*.045;r.p.set(0,e+.62-h*.16+s,0),r.q.copy(R),r.k=l,r.h=.16/.3/l,r.d=l*.6/.16/l,r.g=1;return}r.k=.001},(_,v,r)=>{if(R.setFromEuler(ct.set(0,.5+Math.sin(v*.25)*.35,0)),r.g=0,_<120){let x=_%5,g=Math.floor(_/5)%12,i=Math.floor(_/60),s=1-.015*(.5+.5*Math.sin(v*.7+g*.4))*et[_],e=et[_+7]*W,a=Math.cos(e)*(3+et[_+3]*2),h=(et[_+11]-.5)*5,l=Math.sin(e)*3,f=(x-2)*.29,d=(g-5.5)*.29,p=(i-.5)*.29;r.p.set(a+(f-a)*s,h+(d-h)*s,l+(p-l)*s).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(1,1,0).normalize(),(1-s)*3)),r.k=.27,r.h=1/.3,r.d=1/.16;let S=v*3%18-3;r.g=x===2?.4+.6*F(1-Math.abs(g-S)/2.2):.02;return}if(_<144){let x=_-120,g=x/24*W;r.p.set(Math.cos(g)*1.25,-1.95,Math.sin(g)*1.25).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(0,1,0),-g+Math.PI/2)),r.k=.3,r.h=.05/.3/.3,r.d=.1/.16/.3,r.g=.35;return}r.k=.001},(()=>{let _=[];for(let v=0;v<70;v++){let r=1-(v+.5)/35,x=Math.sqrt(1-r*r),g=v*2.39996;_.push([Math.cos(g)*x,r,Math.sin(g)*x])}return(v,r,x,g)=>{R.setFromEuler(ct.set(0,r*.12,0)),x.g=0;let i=q(F(.15+g*1.6)),s=(e,a,h)=>x.p.set(e,a,h).applyQuaternion(R);if(v<70){let[e,a,h]=_[v];s(e*.95,.95+a*.8,h*.95),x.q.copy(R),x.k=.22,x.h=1/.3,x.d=1/.16,x.g=v%9===0?1:.06;return}if(v<76){s(0,-.2+(v-70)*.2,0),x.q.copy(R),x.k=.2,x.h=1/.3,x.d=1/.16,x.g=.1;return}if(v<100){let e=(v-76)/24*W;s(Math.cos(e)*1.5,-.32,Math.sin(e)*1.5),x.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(0,1,0),-e+Math.PI/2)),x.k=.36,x.h=.04/.3/.36,x.d=.08/.16/.36,x.g=.2;return}if(v<160){let e=v-100,a=Math.floor(e/10),h=e%10,l=a/6*W+.3,f=(h+.5)/10,d=f<i,p=f*1.7,S=Math.cos(l+f*.6)*p,M=Math.sin(l+f*.6)*p,A=-.38-Math.sqrt(f)*1.2;s(S,A,M),x.q.copy(R),x.k=d?.17*(1-f*.5):.001,x.h=1/.3,x.d=1/.16,x.g=d&&Math.abs(f-i)<.15?1:.35;return}x.k=.001}})(),(_,v,r)=>{R.setFromEuler(ct.set(0,v*.08,0)),r.q.copy(R),r.g=0;let x=(s,e,a)=>r.p.set(s,e,a).applyQuaternion(R),g=[.3,1.5,2.6,3.9,5.1].map((s,e)=>[Math.cos(s)*(1.7+e%2*.35),Math.sin(s)*(1.7+e%2*.35)]);if(_<80){let s=_<8?0:_<24?1:_<48?2:3,e=[0,8,24,48][s],a=[8,16,24,32][s],h=(_-e)/a*W+s*.2,l=.55+s*.55;x(Math.cos(h)*l,-.6,Math.sin(h)*l),r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(0,1,0),-h+Math.PI/2)),r.k=.3,r.h=.04/.3/.3,r.d=.24/.16/.3,r.g=.04;return}if(_<84){let s=_-80;x((s%2-.5)*.24,-.45,(Math.floor(s/2)-.5)*.24),r.k=.22,r.h=1/.3,r.d=1/.16,r.g=1;return}let i=(s,e)=>{let[a,h]=g[s];return[a*e,-.45+Math.sin(e*Math.PI)*(1+s%3*.25)+e*-.1,h*e]};if(_<144){let s=_-84,e=Math.floor(s/12),a=(s%12+.5)/12,[h,l,f]=i(e,a);x(h,l,f),r.k=.1,r.h=1/.3,r.d=1/.16,r.g=.55;return}if(_<159){let s=_-144,e=s%5,a=(v*.35+e*.2+Math.floor(s/5)*.06)%1,[h,l,f]=i(e,a);x(h,l,f),r.k=.13*Math.sin(a*Math.PI)+5e-4,r.h=1/.3,r.d=1/.16,r.g=1;return}if(_<169){let s=_-159,e=s%5,[a,h]=g[e];x(a,-.5+Math.floor(s/5)*.2,h),r.k=.18,r.h=1/.3,r.d=1/.16,r.g=.6;return}r.k=.001},(()=>{let _=[];for(let r=0;r<18;r++){let x=r*2.39996,g=.6+1.6*Math.sqrt((r+.5)/18);_.push([Math.cos(x)*g,Math.sin(r*1.7)*.9,Math.sin(x)*g*.6])}let v=[];for(let r=0;r<18;r++){let x=_.map((g,i)=>[i,Math.hypot(g[0]-_[r][0],g[1]-_[r][1],g[2]-_[r][2])]).filter(([g])=>g>r).sort((g,i)=>g[1]-i[1]).slice(0,2);for(let[g]of x)v.push([r,g])}return(r,x,g)=>{R.setFromEuler(ct.set(.15,x*.1,0)),g.q.copy(R),g.g=0;let i=Math.floor(x*.8)%18,s=x*.8%1;if(r<18){g.p.set(..._[r]).applyQuaternion(R);let l=r===i?Math.sin(s*Math.PI):0;g.k=.27+l*.1,g.h=1/.3,g.d=1/.16,g.g=(r%4===0?.7:.12)+l*.6;return}let e=r-18,a=v.length;if(e<a*5){let[l,f]=v[Math.floor(e/5)],d=(e%5+.5)/5,p=_[l],S=_[f];J.set(S[0]-p[0],S[1]-p[1],S[2]-p[2]);let M=J.length();g.p.set(p[0]+J.x*d,p[1]+J.y*d,p[2]+J.z*d).applyQuaternion(R),g.q.setFromUnitVectors(j.set(1,0,0),J.normalize()).premultiply(R),g.k=M/5*.6,g.h=.05/.3/g.k,g.d=.05/.16/g.k,g.g=.45;return}let h=e-a*5;if(h<a){let[l,f]=v[h],d=(x*.4+h*.37)%1,p=_[l],S=_[f];g.p.set(p[0]+(S[0]-p[0])*d,p[1]+(S[1]-p[1])*d,p[2]+(S[2]-p[2])*d).applyQuaternion(R),g.k=.12*Math.sin(d*Math.PI)+5e-4,g.h=1/.3,g.d=1/.16,g.g=1;return}g.k=.001}})(),(_,v,r)=>{R.setFromEuler(ct.set(0,.55+Math.sin(v*.2)*.3,0)),r.q.copy(R),r.g=0;let x=(g,i,s,e,a,h)=>{r.p.set(g,i,s).applyQuaternion(R),r.k=e,r.h=a/.3/e,r.d=h/.16/e};if(_<64){let g=Math.floor(_/16),i=_%16,s=i%4,e=Math.floor(i/4),a=(g-1.5)*.85,h=s/4*W+Math.PI/4,l=(v*1.6-g*1.2)%6;x(a+Math.cos(h)*.09,-.95+e*.48+.22,Math.sin(h)*.09,.16,.46,.16),r.g=.04+.9*F(1-Math.abs(e-l)/1.2);return}if(_<68){x((_-64-1.5)*.85,1.05,0,.36,.12,.36),r.g=1;return}if(_<86){let g=_-68;x((g%6-2.5)*.62,1.22,(Math.floor(g/6)-1)*.36,.6,.12,.34),r.g=.08;return}if(_<92){let g=_-86,i=g%3,s=Math.floor(g/3);x((i-1)*1.05,1.36+s*.1,0,1-s*.3,.09,.9-s*.4),r.g=s?.6:.15;return}if(_<110){let g=_-92,i=Math.floor(g/6),s=g%6;x((s-2.5)*(.62+i*.06),-1.08-i*.12,0,.6+i*.06,.11,.9+i*.25),r.g=.05;return}r.k=.001},(()=>{let _=(r,x)=>Math.hypot(r,x-.55)<.62||x>-1.25&&x<.45&&Math.abs(r)<.2+(.45-x)*.13,v=[];for(let r=0;r<12;r++)for(let x=0;x<9;x++){let g=(x-4)*.34,i=(r-5.5)*.34;_(g,i)||v.push([g,i])}return(r,x,g)=>{R.setFromEuler(ct.set(0,Math.sin(x*.3)*.45,0)),g.q.copy(R),g.g=0;let i=(e,a,h)=>g.p.set(e,a,h).applyQuaternion(R);if(r<v.length){let[e,a]=v[r];i(e,a,0),g.k=.32,g.h=1/.3,g.d=.16/.16/.32,g.g=.03;return}let s=r-v.length;if(s<22){let e=s/22*W;if(Math.sin(e)<-.32&&Math.abs(Math.cos(e))<.4){g.k=.001;return}i(Math.cos(e)*.58,.55+Math.sin(e)*.58,.06),g.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),e+Math.PI/2)),g.k=.18,g.h=.07/.3/.18,g.d=.2/.16/.18,g.g=1;return}if(s<32){let e=s-22,a=e<5?-1:1,h=e%5/4,l=-1.2+h*1.5,f=a*(.22+(.45-l)*.13);i(f,l,.06),g.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),Math.PI/2-a*.13)),g.k=.34,g.h=.07/.3/.34,g.d=.2/.16/.34,g.g=1;return}if(s<47){let e=s-32,a=(e%3-1)*.3,h=.9-Math.floor(e/3)*.45,l=.5+.5*Math.sin(x*1.8-Math.floor(e/3)*.6);i(a,h,-.55),g.k=.26,g.h=1/.3,g.d=.1/.16/.26,g.g=.35+l*.65;return}g.k=.001}})(),(_,v,r)=>{R.setFromEuler(ct.set(0,-.45+Math.sin(v*.2)*.2,0)),r.q.copy(R),r.g=0;let x=(i,s,e)=>r.p.set(i,s,e).applyQuaternion(R),g=(i,s,e)=>{r.k=i,r.h=s/.3/i,r.d=e/.16/i};if(_<14){let i=_<7?-1:1;x(i*.72,-1.05+_%7*.36,0),g(.18,.34,.24),r.g=.2;return}if(_<19){x((_-16)*.36,1.5,0),g(.34,.18,.24),r.g=.2;return}if(_<37){let i=_-19,s=i%3,e=Math.floor(i/3),a=1.15+Math.sin(v*.6)*.12;Pt.setFromAxisAngle(j.set(0,1,0),a),J.set(.21+s*.42,-1+e*.42,0).applyQuaternion(Pt).add(j.set(-.62,0,0)),x(J.x,J.y,J.z),r.q.copy(R).multiply(Pt),g(.4,.4,.06),r.g=s===2&&e===3?1:.05;return}if(_<46){let i=_-37;x((i%3-1)*.42,-.4+Math.floor(i/3)*.6,-.4),g(.4,.56,.05),r.g=.75+.25*Math.sin(v*1.5+i);return}if(_<86){let i=_-46,s=Math.floor(i/8),e=i%8,a=.45+s*.22,h=(e-3.5)/3.5*a,l=.35+s*.42;x(h,-1.3,l),g(.36*(.6+a*.25),.04,.36),r.g=F(1-s/5)*(.6+.4*Math.sin(v*1.2-s))*F(1.3-Math.abs(h)/a);return}r.k=.001},(_,v,r)=>{if(R.setFromEuler(ct.set(.35+Math.sin(v*.3)*.1,Math.sin(v*.25)*.3,v*.15)),r.g=0,_<160){let x=_%32/32*W,g=Math.floor(_/32)/5*W,i=1.25,s=.38;J.set(Math.cos(x),Math.sin(x),0),r.p.copy(J).multiplyScalar(i+Math.cos(g)*s).add(j.set(0,0,Math.sin(g)*s)).applyQuaternion(R),Pt.setFromAxisAngle(C.set(0,0,1),x),r.q.copy(R).multiply(Pt).multiply(zt.setFromAxisAngle(j.set(0,1,0),-g)),r.k=.27,r.h=.26/.3/.27,r.d=.08/.16/.27,r.g=Math.floor(_%32/4)%2===0&&_%32%8<3?1:.06;return}if(_<208){let x=_-160,g=x/48*W,i=1.82+Math.sin(g*4+v)*.04;r.p.set(Math.cos(g)*i,Math.sin(g)*i,Math.sin(g*4)*.08).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),g+Math.PI/2)),r.k=W*1.82/48*.75,r.h=.05/.3/r.k,r.d=.05/.16/r.k,r.g=.35;return}r.k=.001},(_,v,r)=>{let x=Math.sin(v*.7)*.12;R.setFromEuler(ct.set(0,Math.sin(v*.25)*.5,x)),r.g=0;let g=(s,e,a)=>r.p.set(s,e+.2,a).applyQuaternion(R),i=(s,e,a,h,l)=>{g((s+a)/2,(e+h)/2,0),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s))),r.k=Math.hypot(a-s,h-e)*1.08,r.h=l/.3/r.k,r.d=l/.16/r.k};if(_<14){let s=2.2-_*.14;i(0,s,0,s-.12,.03),r.g=.25;return}if(_<16){let s=(_-14)*Math.PI,e=.12;i(Math.cos(s)*e,.32+Math.sin(s)*e,Math.cos(s+Math.PI)*e,.32+Math.sin(s+Math.PI)*e,.09),r.g=.85;return}if(_<26){let s=_-16,e=.2-s*.13;i(0,e,0,e-.13,.15),r.g=.85;return}if(_<44){let s=_-26,e=Math.PI+s/18*Math.PI*1.15,a=Math.PI+(s+1)/18*Math.PI*1.15,h=.62,l=.62,f=-1.1;i(l+Math.cos(e)*h,f+Math.sin(e)*h,l+Math.cos(a)*h,f+Math.sin(a)*h,.15-s*.004),r.g=.85;return}if(_<47){let s=_-44,e=1.24+Math.cos(.15*Math.PI)*0,a=[1.3,-.62];i(a[0]-.05*s,a[1]-.06-s*.06,a[0]-.13-.05*s,a[1]-.2-s*.06,.08),r.g=.85;return}if(_<62){let s=_-47,e=s%5,a=Math.floor(s/5),h=Math.sin(v*.9)*.04;Pt.setFromAxisAngle(C.set(0,0,1),.3),J.set((e-2)*.27,(a-1)*.27+h,0).applyQuaternion(Pt).add(j.set(1.05,-.4,.1)),r.p.copy(J).applyQuaternion(R),r.q.copy(R).multiply(Pt),r.k=.26,r.h=1/.3,r.d=.16/.16/.26,r.g=.03;return}if(_<68){let s=_-62,e=s<3?-1:1,a=(s%3+.5)/3,h=Math.sin(v*.9)*.04;Pt.setFromAxisAngle(C.set(0,0,1),.3),J.set(e*.68*(1-a),.38-a*.42+h,.1).applyQuaternion(Pt).add(j.set(1.05,-.4,.1)),r.p.copy(J).applyQuaternion(R),r.q.copy(R).multiply(Pt).multiply(zt.setFromAxisAngle(C.set(0,0,1),e*.55)),r.k=.27,r.h=.06/.3/.27,r.d=.08/.16/.27,r.g=1;return}r.k=.001},(()=>{let _=[[-.3,1.75],[.12,1.05],[-.22,.4],[.26,-.25],[-.06,-.9],[.3,-1.75]],v=r=>{for(let x=0;x<_.length-1;x++){let[g,i]=_[x],[s,e]=_[x+1];if(r<=i&&r>=e)return g+(s-g)*(i-r)/(i-e)}return r>0?_[0][0]:_[_.length-1][0]};return(r,x,g)=>{R.setFromEuler(ct.set(0,Math.sin(x*.3)*.4,0)),g.q.copy(R),g.g=0;let i=(e,a,h)=>g.p.set(e,a,h).applyQuaternion(R),s=.07+.04*Math.sin(x*.8);if(r<120){let e=r%10,a=Math.floor(r/10),h=(e-4.5)*.3,l=(a-5.5)*.28,f=v(l);if(Math.abs(h-f)<.1){g.k=.001;return}i(h+(h<f?-s:s),l,0),g.k=.28,g.h=.26/.3/.28,g.d=.16/.16/.28,g.g=.03;return}if(r<150){let e=r-120,a=1.6-e/30*3.2,h=a-3.2/30,l=v(a),f=v(h);i((l+f)/2,(a+h)/2,.02),g.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-a,f-l))),g.k=Math.hypot(f-l,h-a)*1.05,g.h=.07/.3/g.k,g.d=.18/.16/g.k,g.g=.6+.4*Math.sin(x*2-e*.3);return}g.k=.001}})(),(_,v,r)=>{R.setFromEuler(ct.set(.05,-.35+Math.sin(v*.25)*.3,0)),r.q.copy(R),r.g=0;let x=(g,i,s)=>r.p.set(g,i,s).applyQuaternion(R);if(_<36){let g=_%6,i=Math.floor(_/6),s=(g-2.5)*.48,e=(i-2.5)*.48;if(Math.hypot(s,e)<.62){r.k=.001;return}x(s,e,0),r.k=.46,r.h=1/.3,r.d=.3/.16/.46,r.g=.03;return}if(_<60){let g=_-36,i=g/24*W+v*.5;x(Math.cos(i)*.5,Math.sin(i)*.5,.12),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2)),r.k=.14,r.h=.1/.3/.14,r.d=.14/.16/.14,r.g=g%6===0?.35:1;return}if(_<64){let g=(_-60)/4*W+v*.5;x(Math.cos(g)*.2,Math.sin(g)*.2,.16),r.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),g)),r.k=.36,r.h=.06/.3/.36,r.d=.08/.16/.36,r.g=1;return}if(_<76){let g=_-64,i=g<6?-1:1,s=.5+.5*Math.sin(v*.8);x(i*(1.45+s*.35),(g%6-2.5)*.4,-.02),r.k=.5,r.h=.12/.3/.5,r.d=.12/.16/.5,r.g=.85;return}if(_<104){let g=_-76,i=Math.floor(g/7),s=g%7/6,e=1.44,a,h,l,f;i<2?(a=(s-.5)*2*e,h=(i?1:-1)*1.56,l=.48,f=.18):(a=(i===2?-1:1)*1.56,h=(s-.5)*2*e,l=.18,f=.48),x(a,h,-.05),r.k=l,r.h=f/.3/l,r.d=.42/.16/l,r.g=.12;return}r.k=.001},(_,v,r)=>{R.setFromEuler(ct.set(.32,v*.2,0)),r.g=0;let x=.95,g=30;if(_<180){let s=_%g,e=Math.floor(_/g),a=s/g*W,h=-1.15+e*.38,l=e===5?x*.82:x;r.p.set(Math.cos(a)*l,h,Math.sin(a)*l).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(0,1,0),-a+Math.PI/2)),r.k=W*l/g*.34,r.h=.37/.3/r.k,r.d=.05/.16/r.k,r.g=e===0||e===5?.3:.06;return}let i=.12+.18*(.5+.5*Math.sin(v*.9));if(_<204){let s=(_-180)/24*W;r.p.set(Math.cos(s)*x*.9,1+i,Math.sin(s)*x*.9).applyQuaternion(R),r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(0,1,0),-s+Math.PI/2)),r.k=W*x*.9/24*1.02,r.h=.16/.3/r.k,r.d=.14/.16/r.k,r.g=1;return}if(_<213){let s=_-204,e=s%3,a=Math.floor(s/3);r.p.set((e-1)*.5,1.1+i,(a-1)*.5).applyQuaternion(R),r.q.copy(R),r.k=.5,r.h=.05/.3/.5,r.d=.5/.16/.5,r.g=.9;return}if(_<217){let s=(_-213)/4*W;r.p.set(Math.cos(s)*.08,1.24+i,Math.sin(s)*.08).applyQuaternion(R),r.q.copy(R),r.k=.16,r.h=.16/.3/.16,r.d=.16/.16/.16,r.g=1;return}r.k=.001},(_,v,r)=>{R.setFromEuler(ct.set(.12,-.3+Math.sin(v*.25)*.3,.04)),r.g=0;let x=1.35*(.78+.22*Math.sin(v*.6)),g=(i,s,e)=>r.p.set(i,s,e).applyQuaternion(R);if(_<64){let i=_<32?1:-1,s=_%32,e=s%4,a=Math.floor(s/4)/8*W+i*v*.6;g((e-1.5)*.56,i*(x+.16)+Math.cos(a)*.18,Math.sin(a)*.18),r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(1,0,0),a)),r.k=.55,r.h=.06/.3/.55,r.d=.16/.16/.55,r.g=.1;return}if(_<68){let i=_-64,s=i<2?1:-1,e=i%2?1:-1;g(e*1.18,s*(x+.16),0),r.q.copy(R),r.k=.1,r.h=.46/.3/.1,r.d=.46/.16/.1,r.g=1;return}if(_<116){let i=_-68,s=i%6,e=Math.floor(i/6),a=2*x/8;g((s-2.5)*.37,(e-3.5)*a,0),r.q.copy(R),r.k=.36,r.h=a*.96/.3/.36,r.d=.03/.16/.36,r.g=.03;return}if(_<123){let i=_-116,s=[1.7,1.5,1.8,1.3,1.6,1.1,.6],e=s[i],a=2*x/8;g(-1+e/2,(3-i)*a,.04),r.q.copy(R),r.k=e,r.h=.05/.3/e,r.d=.03/.16/e,r.g=i===6?1:.75;return}r.k=.001},(()=>{let _=[[0,1.35,0]],v=[];for(let r=0;r<4;r++)_.push([(r-1.5)*1.05,.25,0]),v.push([0,1+r]);for(let r=0;r<4;r++)for(let x=0;x<3;x++)_.push([(r-1.5)*1.05+(x-1)*.34,-.95,(x-1)*.12]),v.push([1+r,5+r*3+x]);return(r,x,g)=>{if(R.setFromEuler(ct.set(.08,Math.sin(x*.25)*.5,0)),g.q.copy(R),g.g=0,r<_.length){let[s,e,a]=_[r],h=r===0?0:r<5?1:2,l=[.42,.3,.2][h];g.p.set(s,e,a).applyQuaternion(R),g.k=l,g.h=1/.3,g.d=1/.16,g.g=h===0?1:h===1?.12:.2+.6*Math.max(0,Math.sin(x*1.4-2.2-r%3*.3));return}let i=r-_.length;if(i<v.length*2){let[s,e]=v[i%v.length],a=_[s],h=_[e],l=h[0]-a[0],f=h[1]-a[1],d=Math.hypot(l,f);if(i<v.length)g.p.set((a[0]+h[0])/2,(a[1]+h[1])/2,(a[2]+h[2])/2).applyQuaternion(R),g.q.copy(R).multiply(Pt.setFromAxisAngle(C.set(0,0,1),Math.atan2(f,l))),g.k=d,g.h=.035/.3/d,g.d=.035/.16/d,g.g=.3;else{let p=(x*.45+(e<5?0:.5))%1;g.p.set(a[0]+l*p,a[1]+f*p,a[2]+(h[2]-a[2])*p).applyQuaternion(R),g.k=.09,g.h=1/.3,g.d=1/.16,g.g=1}return}g.k=.001}})(),(_,v,r,x)=>{let g=Math.floor(_/60),i=_%60,s=i%10,e=Math.floor(i/10),a=.55+.3*q(F(x*1.8+.1));Pt.setFromAxisAngle(J.set(0,1,0),v*.12*(g%2?-1:1)+g*.5),R.setFromAxisAngle(H.set(1,0,0),.5),r.p.set((s-4.5)*.33,0,(e-2.5)*.33).applyQuaternion(Pt),r.p.y+=(1.5-g)*a+Math.sin(v*.8+et[_]*6)*.02,r.p.applyQuaternion(R),r.q.copy(R).multiply(Pt),r.k=.29,r.h=.045/.3/.29,r.d=.29/.16/.29;let h=Math.max(0,Math.sin(v*.9+g*1.3-et[_]*.6));r.g=(s===0||s===9||e===0||e===5?.25:0)+h*h*h*.85},(()=>{let x=(a,h,l,f)=>{a.k=h,a.h=l/.3/h,a.d=f/.16/h},g=(a,h,l,f,d,p,S)=>{a.p.set((h+f)/2,(l+d)/2,S),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-l,f-h)),x(a,Math.hypot(f-h,d-l)+p,p,p)},i=[[[0,1.33,2.4,.24,.05],[-.95,1.33,.32,.1,1]],[[0,.62,2.4,.95,.3],[-.4,.75,1.2,.1,.95]],[[-.1,0,2.2,.06,.12],[-.2,-.12,2,.06,.12],[-.5,-.24,1.4,.06,.12]],[[-.85,-.47,.7,.2,.6]],[[-.82,-.95,.72,.6,.15],[0,-.95,.72,.6,.15],[.82,-.95,.72,.6,.15]],[[0,-1.47,2.4,.16,.05]]],s=[];i.forEach((a,h)=>a.forEach(l=>s.push([h,...l])));let e=i.map(a=>[a.reduce((h,l)=>h+l[0],0)/a.length,a.reduce((h,l)=>h+l[1],0)/a.length]);return(a,h,l)=>{let f=h/10%1;R.setFromEuler(ct.set(.06,-.25+Math.sin(h*.2)*.12,0)),l.q.identity(),l.g=0;let d=s.length;if(a<2*d){let[p,S,M,A,w,k]=s[a%d],[B,$]=e[p],it=a>=d,tt=-1.75+(S-B)*.28,at=1.15-p*.47+(M-$)*.28;if(it)l.p.set(tt,at,.02),x(l,A*.28,w*.28,.03),l.g=.04;else{let ft=q(F((f-.08-p*.1)/.09))*(1-q(F((f-.9)/.07)));if(ft<.005){l.k=.001;return}let bt=.28+.72*ft;l.p.set(tt+(.6+S-tt)*ft,at+(M-at)*ft,.06+Math.sin(ft*Math.PI)*.7),x(l,A*bt,w*bt,.05),l.g=ft<.98?Math.max(k,.6):k}}else if(a===2*d)l.p.set(.6,0,-.03),x(l,2.65,3.3,.06);else if(a===2*d+1)l.p.set(-1.75,-.02,-.03),x(l,.95,3.1,.06);else if(a===2*d+2){let p=f>.7&&f<.9?.5+.5*Math.sin((f-.7)*40):0;l.p.set(.6+.95,1.85,.03),x(l,.6,.2,.06),l.g=.25+p*.75}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let v=[{x:-2.05,y:-1.35,w:1.25,h:.74,mx:-.2,my:0,ms:.3,lines:[[.25,.1,.45],[.25,-.08,.35]]},{x:2.1,y:-.25,w:1.05,h:1.45,mx:0,my:.3,ms:.36,lines:[[0,-.28,.6],[0,-.45,.45]]},{x:-1.85,y:1.45,w:1.55,h:.88,mx:-.24,my:.02,ms:.32,lines:[[.3,.12,.55],[.3,-.06,.45]]}],r=(x,g,i,s,e)=>{if(x<g){let f=x/g*W;return e.set(Math.cos(f)*s,Math.sin(f)*s,0),f+Math.PI/2}let a=x-g,h=a<i?-1:1,l=(a%i+.5)/i;return e.set(h*.42*s*(1-l),s*(-.28+.62*l),0),Math.atan2(.62,-h*.42)};return(x,g,i)=>{let s=g/8.5%1,e=Math.sin(g*.25)*.18;R.setFromEuler(ct.set(.05,e,0));let a=q(F((s-.9)/.08)),h=(f,d,p)=>{i.k=f,i.h=d/.3/f,i.d=p/.16/f};i.g=0;let l=0;if(x<28){l=r(x,20,4,.78,H),H.y+=.1,H.z=.35;let f=q(F(s/.22-et[x]*.35))*(1-a);J.set((et[x]-.5)*7,(et[(x+7)%V]-.5)*5,-2-et[(x+3)%V]*2),i.p.copy(J).lerp(H,f),h(x<20?.27:.25,.13,.1),i.g=1}else if(x<82){let f=x-28,d=v[Math.floor(f/18)],p=f%18,S=q(F((s-.22)/.12))*(1-a);if(S<.01){i.k=.001;return}if(p===0)i.p.set(d.x,d.y,-.25),h(d.w*S,d.h*S,.06);else if(p<3){let[M,A,w]=d.lines[p-1];i.p.set(d.x+M*d.w,d.y+A*d.h-(d.h>1,0),-.19),h(w*d.w*S,.06,.05),i.g=.15}else{let M=p-3;l=r(M,11,2,d.ms,H),H.x+=d.x+d.mx*d.w,H.y+=d.y+d.my*d.h,H.z=-.17;let A=M<11?Math.round(M*20/11):20+(M-11)*2;r(A,20,4,.78,J),J.y+=.1,J.z=.35;let w=q(F((s-.36)/.2-et[x]*.2));if(w<.01){i.k=.001;return}i.p.copy(J).lerp(H,w),i.p.z+=Math.sin(w*Math.PI)*.6;let k=M<11?W*d.ms/11*.9:d.ms*.36;h((M<11?.27:.25)+(k-(M<11?.27:.25))*w,.13-.055*w,.07),i.g=1}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.setFromAxisAngle(C.set(0,0,1),l).premultiply(R)}})(),(()=>{let x=[[.45,0],[1.1,.35],[1.75,0],[1.1,-.4]],g=-.95,i=(e,a,h,l)=>{e.k=a,e.h=h/.3/a,e.d=l/.16/a},s=(e,a,h,l,f,d,p)=>{e.p.set((a+l)/2,(h+f)/2,p),e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(f-h,l-a)),i(e,Math.hypot(l-a,f-h)+d,d,d)};return(e,a,h)=>{let l=a/9.5%1,f=q(F((l-.42)/.06))*(1-q(F((l-.92)/.06)));if(h.q.identity(),h.g=0,e<10)if(e===0)h.p.set(-1.25,.05,0),i(h,1.35,1.8,.06);else if(e===1)h.p.set(-1.25,.05+.72,.04),i(h,1.35,.16,.08),h.g=.85;else if(e<7){let d=[.9,.7,.95,.6,.8][e-2];h.p.set(-1.25-.5+d/2,.05+.42-(e-2)*.17,.04),i(h,d,.05,.05),h.g=.08}else if(e===7)h.p.set(-1.25+.2,.05-.6,.04),i(h,.7,.09,.06),h.g=.15+f*.85;else{let d=q(F((l-.46)/.05))*(1-q(F((l-.92)/.06)));if(d<.01){h.k=.001;return}e===8?s(h,-1.25-.45,.05-.6,-1.25-.33,.05-.72,.05*d,.08):s(h,-1.25-.33,.05-.72,-1.25-.1,.05-.42,.05*d,.08),h.g=1}else if(e<50){let d=e-10,p=Math.floor(d/10),S=d%10,[M,A]=x[p];H.set(M,g+S*.085,A),J.set(-1.25+(et[e]-.5)*.5,.05+(et[(e+5)%V]-.5)*.6,.05);let w=q(F((l-.12-(p*10+9-S)*.006)/.14)),k=p===0?q(F((l-.56-S*.012)/.16)):0,B=q(F((l-.9-et[e]*.04)/.06)),$=w*(1-k),it=$;B>0&&($=(p===0?0:1)*(1-B),it=$),h.p.copy(H).lerp(J,$),h.p.y+=Math.sin($*Math.PI)*.9;let tt=1-q(F((it-.85)/.15))*.999;h.q.setFromAxisAngle(J.set(0,1,0),et[e]*.6),i(h,.46*tt+.001,.07,.46),h.g=1}else{h.k=.001;return}}})(),(()=>{let _=[[-2.3,1.15],[-2.3,0],[-2.3,-1.15]],v=1.6,r=-.15,x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},g=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),x(i,Math.hypot(a-s,h-e)+l,l,l)};return(i,s,e)=>{if(R.setFromEuler(ct.set(.08,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<15){let a=Math.floor(i/5),h=i%5,[l,f]=_[a],d=Math.sin(s*.8+a*2)*.05;e.p.set(l,f+d,0),a<2?h===0?(x(e,1,.63,.04),e.g=a?.3:.08):h===1?(e.p.y+=.18,e.p.z+=.03,x(e,1,.1,.04),e.g=.02):h===2?(e.p.x-=.27,e.p.z+=.03,x(e,.17,.13,.04),e.g=1):h===3?(e.p.y-=.17,e.p.z+=.03,x(e,.6,.05,.03),e.g=.5):a===1?(e.p.x+=.33,e.p.y-=.17,e.p.z+=.03,x(e,.16,.1,.03),e.g=1):e.k=.001:h===0?x(e,.48,.9,.05):h===1?(e.p.z+=.03,x(e,.4,.74,.03),e.g=.25+.15*Math.sin(s*2)):h===2?(e.p.z+=.06,x(e,.2,.2,.03),e.g=1):e.k=.001}else if(i<75){let a=i-15,h=Math.floor(a/20),l=a%20,[f,d]=_[h],p=(s*.3+l/20+h*.17)%1,S=f+.6,M=v-.75;e.p.set(S+(M-S)*p,d+(r-d)*q(p),.05+Math.sin(p*Math.PI)*.3),x(e,.1,.1,.1),e.g=.95,e.k*=.2+.8*Math.sin(p*Math.PI)}else if(i<85){let a=i-75,h=.65+.2*Math.sin(s*1.8);a===0?(e.p.set(v,r-.78,0),x(e,1.75,.1,.5)):a===1?(e.p.set(v,r-.66,0),x(e,1.55,.1,.45)):a<6?(e.p.set(v-.6+(a-2)*.4,r-.1,0),x(e,.15,1,.15),e.g=h):a===6?(e.p.set(v,r+.46,0),x(e,1.7,.12,.45)):a===7?(g(e,v-.85,r+.55,v,r+.95,.09,0),e.g=1):a===8?(g(e,v,r+.95,v+.85,r+.55,.09,0),e.g=1):(e.p.set(v,r+.68,.1),x(e,.18,.12,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=[[-2.35,1.3],[2.35,1.3],[-2.35,-1.3],[2.35,-1.3]],v=(x,g,i,s)=>{x.k=g,x.h=i/.3/g,x.d=s/.16/g},r=(x,g,i,s,e,a,h)=>{x.p.set((g+s)/2,(i+e)/2,h),x.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(e-i,s-g)),v(x,Math.hypot(s-g,e-i)+a,a,a)};return(x,g,i)=>{if(R.setFromEuler(ct.set(.1,Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,x<6)x===0?(i.p.set(0,0,0),v(i,1.7,1.2,.06)):x===1?(i.p.set(0,.48,.04),v(i,1.7,.14,.06),i.g=.9):x===2?(i.p.set(-.38,.02,.05),v(i,.75,.6,.05),i.g=.3):(i.p.set(.42,.18-(x-3)*.17,.05),v(i,.6-(x-3)*.1,.06,.05),i.g=.12);else if(x<26){let s=x-6,e=Math.floor(s/5),a=s%5,[h,l]=_[e],f=Math.sin(g*.8+e*1.7)*.05;i.p.set(h,l+f,0),e===0?a===0?(v(i,.95,.6,.04),i.g=.15):a===1?(i.p.x-=.25,i.p.z+=.03,v(i,.16,.12,.04),i.g=1):a===2?(i.p.y-=.16,i.p.z+=.03,v(i,.6,.05,.03),i.g=.5):i.k=.001:e===1?a===0?(v(i,.9,.6,.05),i.g=.1):a<4?(i.p.x+=(a-2)*.22,i.p.z+=.04,v(i,.1,.1,.05),i.g=a-1===Math.floor(g*2.5)%3?1:.4):r(i,h-.25,l+f-.3,h-.38,l+f-.48,.09,0):e===2?a===0?(v(i,.9,.58,.05),i.g=.1):a<3?(r(i,h+(a===1?-1:1)*.42,l+f+.25,h,l+f-.02,.06,.04),i.g=.9):i.k=.001:a===0?(i.p.x-=.12,v(i,.65,.45,.35),i.g=.12):a===1?(i.p.x+=.37,i.p.y-=.06,v(i,.3,.33,.33),i.g=.5):a<4?(i.p.x+=a===2?-.28:.35,i.p.y-=.28,i.p.z+=.18,v(i,.16,.16,.06),i.g=.9):i.k=.001}else if(x<98){let s=x-26,e=Math.floor(s/18),a=s%18,[h,l]=_[e],f=Math.sign(h)*.85,d=Math.sign(l)*.35,p=h-Math.sign(h)*.55,S=l-Math.sign(l)*.1;if(a<10){let M=(a+.5)/10;i.p.set(f+(p-f)*M,d+(S-d)*M,0),v(i,.07,.03,.03),i.g=.15}else{let M=a<14?1:-1,A=(g*.35+a%4/4+e*.13)%1,w=M>0?A:1-A;i.p.set(f+(p-f)*w,d+(S-d)*w,.04),v(i,.11,.11,.11),i.g=1,i.k*=.3+.7*Math.sin(A*Math.PI)}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let x=[[-.485,.395],[.955,.395],[-.485,-.555],[.955,-.555]],g=1.33,i=.85,s=(a,h,l,f)=>{a.k=h,a.h=l/.3/h,a.d=f/.16/h},e=[.1,.25,.2,.42,.38,.55,.5,.7,.66,.85,.92];return(a,h,l)=>{let f=h/12%1,d=q(F((f-.9)/.07));R.setFromEuler(ct.set(.12,-.25+Math.sin(h*.2)*.12,0)),l.q.identity(),l.g=0;let p=A=>{let w=1-q(F((f-.06-A*.07)/.16));return[x[A][0],x[A][1]+w*.9+d*.3,w*1.6+d*1.2,(1-w*.3)*(1-d)]},S=A=>q(F((f-.32-A*.07)/.2)),M=(A,w,k,B,$,it)=>{let[tt,at,ft,bt]=p(A);l.p.set(tt+w*bt,at+k*bt,.05+it+ft),s(l,B*bt+.001,$*bt+.001,.03)};if(a===0)l.p.set(0,0,-.04),s(l,3.4,2.1,.06);else if(a===1)l.p.set(-3.4/2+.25,0,.01),s(l,.42,2.1-.1,.04),l.g=.05;else if(a<6){let A=a-2;l.p.set(-3.4/2+.25,.45-A*.24,.04),s(l,.26,.07,.03),l.g=A===Math.floor(h*.5)%4?.9:.15}else if(a===6)l.p.set(.25,2.1/2-.09,.01),s(l,3.4-.55,.1,.04),l.g=.05;else if(a===7)l.p.set(-3.4/2+.25,2.1/2-.16,.04),s(l,.16,.16,.04),l.g=1;else if(a<12){let[A,w,k,B]=p(a-8);l.p.set(A,w,.02+k),s(l,g*B+.001,i*B+.001,.04),l.g=.04}else if(a<17){let A=a-12,w=S(0);M(0,-.12-(1-w)*.3,.3-A*.15,(.8-A%2*.2)*w,.05,0),l.g=.15}else if(a<22){let A=a-17,w=S(0);M(0,.5,.3-A*.15,.1*w,.08,0),l.g=A%2?.2:1}else if(a<32){let A=a-22,w=F(S(1)*10-A),[k,B,$,it]=p(1);if(w<=0){l.k=.001;return}let tt=-.55+A*.11,at=-.3+e[A]*.6,ft=tt+.11*w,bt=at+(e[A+1]-e[A])*.6*w;l.p.set(k+(tt+ft)/2*it,B+(at+bt)/2*it,.08+$),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(bt-at,ft-tt)),s(l,(Math.hypot(ft-tt,bt-at)+.04)*it,.045*it,.045),l.g=1}else if(a<36){let A=a-32;M(1,0,-.3+A*.2,1.15,.012,-.01),l.g=.05}else if(a<42){let A=a-36,w=(.2+A*37%5*.11)*S(2);M(2,-.5+A*.2,-.32+w/2,.12,w,0),l.g=A===3?.9:.25}else if(a<46){let A=a-42,w=S(3),k=-.55+A*.2,B=(.35+A%2*.1)*w;M(3,k+B/2,.27-A*.15,B,.08,0),l.g=.3}else if(a<48){let A=a-46,w=q(F((f-.62)/.06)),[k,B,$,it]=p(3);if(w<=0){l.k=.001;return}let tt=A===0?[.34,-.25,.42,-.33]:[.42,-.33,.58,-.12];l.p.set(k+(tt[0]+tt[2])/2*it,B+(tt[1]+tt[3])/2*it,.09+$),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(tt[3]-tt[1],tt[2]-tt[0])),s(l,(Math.hypot(tt[2]-tt[0],tt[3]-tt[1])+.06)*it*w,.06*it,.05),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let v=[-2.1,-.7],r=[2.1,.7],x=44,g=[.17,.33,.5,.67,.83],i=(e,a,h,l)=>{e.k=a,e.h=h/.3/a,e.d=l/.16/a},s=(e,a)=>a.set(v[0]+(r[0]-v[0])*e,v[1]+(r[1]-v[1])*e+.55*Math.sin(e*Math.PI*3),0);return(e,a,h)=>{let l=a/11%1,f=q(F((l-.92)/.06)),d=q(F((l-.45)/.3))*(1-f);if(R.setFromEuler(ct.set(.35,Math.sin(a*.2)*.12,0)),h.q.identity(),h.g=0,e<3){let p=[[0,0,.5,.92,.1,.05],[0,.04,.38,.66,.11,.3],[0,-.38,.12,.05,.11,.9]][e];h.p.set(v[0]-.45+p[0],v[1]+p[1],p[4]-.05),i(h,p[2],p[3],.06),h.g=p[5]}else if(e<6||e>=93&&e<96)h.p.set(r[0]+.45,r[1],0),h.q.setFromAxisAngle(C.set(0,0,1),(e<6?e-3:e-90)*(Math.PI/12)),i(h,.56,.56,.1),h.g=.6+.4*q(F((l-.72)/.06))*(1-f);else if(e<6+x){let p=e-6;s(p/x,H),s((p+1)/x,J),h.p.copy(H).add(J).multiplyScalar(.5),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(J.y-H.y,J.x-H.x)),i(h,H.distanceTo(J)*.62,.085,.085),h.g=.12*(1-d*.5)}else if(e<6+x+10){let p=e-6-x,S=Math.floor(p/2),M=S===2;s(g[S],h.p),h.p.z=.04,h.q.setFromAxisAngle(C.set(0,0,1),p%2*(Math.PI/4));let A=M?F((l-.12)/.05)*(1-F((l-.55)/.08)):0,w=1+A*.5*Math.abs(Math.sin(a*4));i(h,.22*w,.22*w,.1),h.g=M?.2+A*.8:.15}else if(e<6+x+10+30){let p=e-6-x-10,S=p/30,M=(p+1)/30,A=F(d*30-p);if(A<=0){h.k=.001;return}let w=0,k=.95,B=v[0]+(r[0]-v[0])*S,$=v[1]+(r[1]-v[1])*S+k,it=v[0]+(r[0]-v[0])*(S+(M-S)*A),tt=v[1]+(r[1]-v[1])*(S+(M-S)*A)+k,at=Math.sin(S*Math.PI);h.p.set((B+it)/2+w,($+tt)/2-k*(1-at)*0,.3+at*.2),h.p.y-=k*(1-at),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(tt-$,it-B)),i(h,Math.hypot(it-B,tt-$)*.75+.001,.1,.1);let ft=a*.6%1;h.g=.75+.25*(Math.abs(S-ft)<.05?1:0)}else if(e<93){let p=e-90,S=(a*1.5-p*.25)%1;h.p.set(v[0]-.05+p*.12,v[1]+.35+p*.05,0),i(h,.04,.12+p*.08,.04),h.g=S<.5?.9:.2}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let v=[1.6,0,-1.6],r=1.45,x=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/12%1,a=q(F((e-.92)/.06));if(R.setFromEuler(ct.set(.32,-.45+Math.sin(i*.2)*.1,0)),s.q.identity(),s.g=0,g<2)s.p.set(0,-.78,g?.3:-.3),x(s,5.8,.06,.06),s.g=.12;else if(g<16){let h=g-2,l=((h*.41-i*.7)%5.74+5.74)%5.74-2.87;s.p.set(l,-.84,0),x(s,.12,.05,.9),s.g=.03}else if(g<37){let h=g-16,l=Math.floor(h/7),f=h%7,d=q(F(l===0?e/.08:(e-(l===1?.2:.48))/.18));if(d<=0){s.k=.001;return}let p=l===0?1:F((e-(l===1?.38:.66))/.04),S=v[l]-(1-d)*4.6,M=1-a,A=-.25,w=l===0?1:p;if(f===0)s.p.set(S,A,0),x(s,r*M+.001,.72*M,.56),s.g=.06;else if(f===1)s.p.set(S,A+.39*M,0),x(s,(r-.08)*M+.001,.06*M,.5),s.g=.2+w*.6;else if(f===2)s.p.set(S,A+.1*M,.29),x(s,(r-.26)*M+.001,.2*M,.02),s.g=.1+w*.9;else if(f<5)s.p.set(S+(f===3?-.45:.45)*M,-.66,.29),s.q.setFromAxisAngle(C.set(0,0,1),-i*3*(1+(1-d)*3)),x(s,.24*M+.001,.24*M,.06),s.g=.3;else if(f===5){if(l===0){s.k=.001;return}let k=p>0&&p<1?1:F(1-(e-(l===1?.42:.7))/.1);s.p.set(S+r/2+.07,A-.18,0),x(s,.18*M*(.3+p*.7)+.001,.07*M,.07),s.g=.3+k*.7}else s.p.set(S,A-.34*M,0),x(s,(r-.1)*M+.001,.04,.5),s.g=w*.8}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let s=(h,l,f,d)=>{h.k=l,h.h=f/.3/l,h.d=d/.16/l},e=(h,l,f,d,p,S,M)=>{h.p.set((l+d)/2,(f+p)/2,M),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p-f,d-l)),s(h,Math.hypot(d-l,p-f)+S,S,S)},a=(h,l)=>l.set(-.42+h%4*.28,.78-Math.floor(h/4)*.3,.05);return(h,l,f)=>{let d=l/9%1,p=q(F((d-.18)/.08))*(1-q(F((d-.3)/.03))),S=d>.3&&d<.34?.85:1,M=q(F((d-.33)/.1))*(1-q(F((d-.82)/.08)));if(R.setFromEuler(ct.set(.05,-.35+Math.sin(l*.25)*.15,.04)),f.q.identity(),f.g=0,h===0)f.p.set(0,0,-.06),s(f,1.25,2.45,.12),f.g=.05;else if(h===1)f.p.set(0,0,.005),s(f,1.1,2.2,.02),f.g=.03;else if(h===2)f.p.set(0,2.2/2-.07,.03),s(f,.3,.07,.03);else if(h===3)f.p.set(0,-2.2/2+.05,.03),s(f,.34,.025,.02),f.g=.4;else if(h<24){let A=h-4,w=A===9;a(A,f.p);let k=w?(1+p*.2)*S:1;w&&(f.p.z+=p*.18),s(f,.2*k,.2*k,.05),f.g=w?1:.08+A*7%5*.04}else if(h<28)f.p.set(-.42+(h-24)*.28,-.84,.06),s(f,.2,.2,.05),f.g=.12;else if(h===28)f.p.set(0,-.84,.025),s(f,1.1-.1,.3,.02),f.g=.06;else if(h===29){if(M<=0){f.k=.001;return}a(9,H),f.p.set(H.x*(1-M),H.y*(1-M),.12),s(f,.2+(1.1-.2)*M,.2+(2.2-.2)*M,.03),f.g=.08+(1-M)*.9}else if(h<35){let A=h-30,w=M>.98?q(F((d-.45-A*.04)/.08))*(1-q(F((d-.8)/.03))):0;if(w<=0){f.k=.001;return}let k=[[0,.9,1,.22,.85],[0,.45,.9,.45,.2],[0,-.1,.9,.45,.2],[0,-.55,.9,.3,.15],[0,-.88,.7,.16,1]][A];f.p.set(k[0]+(1-w)*.6,k[1],.16),s(f,k[2]*w+.001,k[3],.03),f.g=k[4]}else{f.k=.001;return}f.p.applyQuaternion(R),f.q.premultiply(R)}})(),(()=>{let x=[9,35],g=(s,e,a,h)=>{s.k=e,s.h=a/.3/e,s.d=h/.16/e},i=(s,e,a,h,l,f,d)=>{s.p.set((e+h)/2,(a+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-a,h-e)),g(s,Math.hypot(h-e,l-a)+f,f,f)};return(s,e,a)=>{let h=e/11%1,l=F((h-.05)/.7)*52,f=q(F((h-.92)/.06));if(R.setFromEuler(ct.set(.3,-.3+Math.sin(e*.2)*.12,0)),a.q.identity(),a.g=0,s<104){let d=s>=52,p=s%52,S=p%13,M=Math.floor(p/13),A=d?-.6:.7,w=l>p+.5,k=d||x.includes(p),B=w&&k?q(F(l-p-.5))*(1-f):0;a.p.set(-1+S*.21,A+.315-M*.21,B*.12);let $=Math.abs(l-p-.5)<.5&&h<.76?1:0;g(a,.17,.17,.05+B*.08),a.g=k&&B>0?.3+B*.7:.06+$*.25}else if(s<107){let d=[[0,0,.62,.48,.05],[0,.2,.62,.08,.25],[-.12,-.05,.28,.2,.12]][s-104];a.p.set(-1.75+d[0],.7+d[1],.02*(s-104)),g(a,d[2],d[3],.05),a.g=d[4]}else if(s<110){let d=[[0,0,.36,.66,.05],[0,.02,.28,.52,.2],[0,.12,.1,.1,1]][s-107];a.p.set(-1.75+d[0],-.6+d[1],.02*(s-107)),g(a,d[2],d[3],.06),a.g=d[4]}else{a.k=.001;return}a.p.applyQuaternion(R),a.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},g=[[[-1,1,0,.1],[1,1,0,.1],[0,.1,0,-1]],[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],[[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]],[[-1,-1,-1,1],[-1,1,1,1],[1,1,1,0],[1,0,-1,0],[-.3,0,1,-1]],[[1,1,-1,1],[-1,1,-1,0],[-1,0,1,0],[1,0,1,-1],[1,-1,-1,-1]]].flatMap((i,s)=>i.map(e=>[s,...e]));return(i,s,e)=>{let a=s/10%1,h=q(F((a-.92)/.06)),l=q(F((a-.52)/.1))*(1-h);R.setFromEuler(ct.set(.1,-.3+Math.sin(s*.22)*.12,0)),e.q.identity(),e.g=0;let f=.78,d=1.12+(1-l)*.9,p=.2+(1-l)*1.2;if(i===0)e.p.set(0,0,-.04),v(e,2.2,2.7,.06),e.g=.03;else if(i===1)e.p.set(-.6,.75,.04),v(e,.6,.6,.08),e.g=1;else if(i<4)e.p.set(i===2?.25:.12,i===2?.92:.76,.02),v(e,i===2?.95:.7,.09,.03),e.g=.2;else if(i===4){let S=1+.05*Math.sin(s*3);e.p.set(0,.55,.04),v(e,.5*S,.18*S,.05),e.g=1}else if(i<15){let S=i-5,M=Math.floor(S/2),A=q(F((a-.15-M*.06)/.05))*(1-h);e.p.set(-.8+M*.3,.15,.04+A*.06),e.q.setFromAxisAngle(C.set(0,0,1),S%2*(Math.PI/4));let w=1+A*.25*(1-F((a-.2-M*.06)/.05));v(e,.17*w,.17*w,.05),e.g=.1+A*.9}else if(i<18)e.p.set(-.68+(i-15)*.68,-.5,.02),v(e,.56,.9,.04),e.g=.12+(i===16?.1:0);else if(i<21)e.p.set(-.25+(i===20?-.2:0),-1.08-(i-18)*.1,.02),v(e,1.5-(i-18)*.25,.04,.02),e.g=.1;else if(i===21){if(l<=0){e.k=.001;return}e.p.set(f,d,p),v(e,1,.4,.06),e.g=.9}else if(i<22+g.length){if(l<=0){e.k=.001;return}let[S,M,A,w,k]=g[i-22],B=f-.36+S*.18,$=.05,it=.1;r(e,B+M*$,d+A*it,B+w*$,d+k*it,.03,p+.04),e.g=.04}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let x=(s,e,a,h)=>{s.k=e,s.h=a/.3/e,s.d=h/.16/e},g=(s,e,a,h,l,f,d)=>{s.p.set((e+h)/2,(a+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-a,h-e)),x(s,Math.hypot(h-e,l-a)+f,f,f)},i=[[0,.62,.8,.22],[0,.12,.8,.6],[0,-.48,.8,.4]];return(s,e,a)=>{let h=e/14%1,l=1-q(F((h-.93)/.05)),f=F(h/.2),d=q(F((h-.24)/.1)),p=q(F((h-.36)/.12)),S=q(F((h-.76)/.06));if(R.setFromEuler(ct.set(.08,Math.sin(e*.22)*.18,0)),a.q.identity(),a.g=0,s<20){let M=s<10?-1:1,A=s%10,w=M*.72*p,k=l;if(A<4){let B=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]][A],$=F(f*4-A);if($<=0){a.k=.001;return}let it=w+B[0]*.95/2*k,tt=B[1]*1.9/2*k,at=it+(B[2]-B[0])*.95/2*k*$,ft=tt+(B[3]-B[1])*1.9/2*k*$;g(a,it,tt,at,ft,.05,.07),a.g=.85-d*.5}else if(A===4){if(d<=0){a.k=.001;return}a.p.set(w,0,-.02),x(a,.95*k*d+.001,1.9*k,.1),a.g=.05}else if(A===5){if(d<=0){a.k=.001;return}a.p.set(w,0,.035),x(a,(.95-.1)*k*d+.001,(1.9-.14)*k,.02),a.g=.04+S*.25}else if(A<9){let B=i[A-6],$=F(f*3-(A-6));if($<=0){a.k=.001;return}a.p.set(w+B[0],B[1]*k,.06),x(a,B[2]*k*$+.001,(.025+(B[3]-.025)*d)*k,.03),a.g=A===6?.3+d*.6:.4-d*.25+S*.2}else{if(p<=.5){a.k=.001;return}a.p.set(w,(1.9/2-.12)*k,.07),x(a,M<0?.26:.07,.06,.03)}}else if(s<26){let M=s-20,A=Math.floor(M/2),w=q(F((h-.52-A*.05)/.05))*(1-S);if(w<=0){a.k=.001;return}let k=[-.95,0,.95][A],B=1.25+(A===1?.2:0),$=.22*w;M%2===0?g(a,k-$*.8,B,k-$*.2,B-$*.6,.06,.3):g(a,k-$*.2,B-$*.6,k+$,B+$*.7,.06,.3),a.g=1}else if(s<29){if(S<=0){a.k=.001;return}a.p.set(0,1.25,.3+(1-S)*.8),a.q.setFromAxisAngle(C.set(0,0,1),(s-26)*(Math.PI/6)+e*.4);let M=.5*S*l;x(a,M+.001,M,.08),a.g=1}else{a.k=.001;return}a.p.applyQuaternion(R),a.q.premultiply(R)}})(),(()=>{let v=[[-2.15,.85],[2.15,.85],[-2.15,-.8],[2.15,-.8]],r=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},x=(g,i,s,e,a,h,l)=>{g.p.set((i+e)/2,(s+a)/2,l),g.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(a-s,e-i)),r(g,Math.hypot(e-i,a-s)+h,h,h)};return(g,i,s)=>{let e=i/11%1,a=1-q(F((e-.92)/.06)),h=e>.1?(e<.16?Math.sin(e*300)>0?1:.2:1)*a:0;R.setFromEuler(ct.set(.18,-.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0;let l=f=>q(F((e-.24-f*.1)/.08))*a;if(g<10){let f=[[0,-.86,0,2.2,.06,1.3,.04],[0,-.2,0,1.6,1.25,.8,.05],[0,.47,0,1.78,.1,.95,.1],[0,-.55,.41,.36,.55,.02,.02],[0,.2,.42,.9,.16,.04,.1+h*.9],[-.5,0,.41,.34,.24,.02,0],[.5,0,.41,.34,.24,.02,0],[-.5,-.45,.41,.34,.24,.02,0],[.5,-.45,.41,.34,.24,.02,0],[.12,-.56,.43,.04,.04,.02,.9]][g];s.p.set(f[0],f[1],f[2]),r(s,f[3],f[4],f[5]),s.g=f[6],g>=5&&g<9&&(s.g=.1+.7*q(F((e-.18-(g-5)*.03)/.05))*a)}else if(g<24){let f=g<14?0:g<17?1:g<20?2:3,d=l(f),[p,S]=v[f];if(d<=0){s.k=.001;return}let M=(1-d)*1.2,A=d;if(f===0){let w=[[0,0,.9,.62,.08],[0,.25,.9,.1,.9],[-.1,.02,.6,.06,.25],[-.18,-.14,.44,.06,.25]][g-10];s.p.set(p+w[0]*A,S+w[1]*A,M+(g>10?.04:0)),r(s,w[2]*A+.001,w[3]*A,.05),s.g=w[4]}else if(f===1)g===14?(s.p.set(p,S,M),r(s,.9*A+.001,.58*A,.06),s.g=.1):(x(s,p+(g===15?-1:1)*.42*A,S+.27*A,p,S-.04*A,.06*A+.001,M+.05),s.g=.9);else if(f===2)g===17?(s.p.set(p,S+.12*A,M),s.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),r(s,.42*A+.001,.42*A,.1),s.g=1):g===18?(s.p.set(p,S+.12*A,M+.06),r(s,.14*A+.001,.14*A,.04),s.g=.05):(x(s,p,S-.1*A,p,S-.32*A,.07*A+.001,M),s.g=.9);else{let w=[[0,0,.92,.54,.1],[-.3,.12,.2,.2,1],[.15,.14,.45,.05,.3],[.1,-.1,.6,.05,.2]][g-20];s.p.set(p+w[0]*A,S+w[1]*A,M+(g>20?.04:0)),r(s,w[2]*A+.001,w[3]*A,.04),s.g=w[4]}}else if(g<56){let f=g-24,d=Math.floor(f/8),p=f%8,[S,M]=v[d],A=F((e-.3-d*.1)*14-p*.3)*a;if(A<=0){s.k=.001;return}let w=S-Math.sign(S)*.55,k=M,B=Math.sign(S)*.9,$=M*.35,it=(p+.5)/8;s.p.set(w+(B-w)*it,k+($-k)*it,.1),r(s,.08*A+.001,.05,.05),s.g=.9}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let r=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},x=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),r(i,Math.hypot(a-s,h-e)+l,l,l)},g=(i,s,e,a,h)=>{let l=.9-i*.6;return h.set(-1.95+2.15*s,l*(1-s)+e*Math.sin(s*Math.PI)*.55*Math.sin(s*9+i*1.7+a*.6),e*Math.sin(s*Math.PI)*.45*Math.cos(s*7+i*2.1)),h};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.32)/.2))+q(F((a-.9)/.08)),l=F((a-.55)/.15),f=q(F((a-.7)/.05))*(1-q(F((a-.9)/.05)));if(R.setFromEuler(ct.set(.2,-.25+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<8){let d=i%4,p=i>=4,S=.9-d*.6;e.p.set(-2.3,S+(p?.2:-.05),0),r(e,p?.16:.26,p?.16:.26,p?.16:.2),e.g=p?.5:.15}else if(i<56){let d=i-8,p=Math.floor(d/12),S=d%12;g(p,S/12,h,s,H),g(p,(S+1)/12,h,s,J),e.p.copy(H).add(J).multiplyScalar(.5),j.copy(J).sub(H).normalize(),e.q.setFromUnitVectors(C.set(1,0,0),j),r(e,H.distanceTo(J)+.03,.05,.05),e.g=.12+(1-h)*.6}else if(i<66){let d=i-8-48,p=F(l*10-d);if(p<=0){e.k=.001;return}let S=.2+d*.17;e.p.set(S+.085*p,0,0),r(e,.17*p+.001,.07,.07),e.g=1}else if(i<69){let d=[[0,0,.52,.98,.1,.05],[0,.02,.42,.8,.12,.05+f*.9],[0,.42,.12,.04,.13,.3]][i-8-48-10];e.p.set(2.25+d[0],d[1],.02*(i-8-48-10)),r(e,d[2],d[3],d[4]),e.g=d[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(x,g,i,s)=>{x.k=g,x.h=i/.3/g,x.d=s/.16/g},r=(x,g,i,s,e,a,h)=>{x.p.set((g+s)/2,(i+e)/2,h),x.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(e-i,s-g)),v(x,Math.hypot(s-g,e-i)+a,a,a)};return(x,g,i)=>{let s=g/11%1,e=1-q(F((s-.92)/.06)),a=l=>q(F((s-.1-l*.15)/.04))*e,h=q(F((s-.72)/.06))*e;if(R.setFromEuler(ct.set(.32,Math.sin(g*.2)*.2,0)),i.q.identity(),i.g=0,x===0)i.p.set(0,-.35,-.1),v(i,3.4,1.5,.16),i.g=.04;else if(x<5){let l=x-1;i.p.set(-1.2+l*.8,-.55,.02),v(i,.42,.62,.12),i.g=.08}else if(x<9){let l=x-5,f=-.6+a(l)*1.2;i.p.set(-1.2+l*.8,-.55+Math.sin(f)*.18,.12+Math.cos(f)*.18),i.q.setFromAxisAngle(H.set(1,0,0),f),v(i,.12,.08,.42),i.g=.2+a(l)*.8}else if(x<13){let l=x-9;i.p.set(-1.2+l*.8,0,.02),v(i,.16,.16,.1+a(l)*.08),i.g=.1+a(l)*.9}else if(x<16){i.p.set(0,.95,0),i.q.setFromAxisAngle(C.set(0,0,1),(x-13)*(Math.PI/6));let l=.55*(1+h*.12);v(i,l,l,.12+h*.1),i.g=.15+h*.85}else if(x<28){if(h<=0){i.k=.001;return}let l=x-16,f=l/12*Math.PI*2+g*.3,d=.5+h*.25+.05*Math.sin(g*4+l);r(i,Math.cos(f)*d,.95+Math.sin(f)*d,Math.cos(f)*(d+.18*h),.95+Math.sin(f)*(d+.18*h),.05,.02),i.g=1}else if(x===28)i.p.set(0,.45,-.05),v(i,.08,.5,.08),i.g=.1+h*.5;else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let g=[-2.3,.35],i=(e,a,h,l)=>{e.k=a,e.h=h/.3/a,e.d=l/.16/a},s=(e,a,h,l,f,d,p)=>{e.p.set((a+l)/2,(h+f)/2,p),e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(f-h,l-a)),i(e,Math.hypot(l-a,f-h)+d,d,d)};return(e,a,h)=>{let l=a/10%1,f=1-q(F((l-.92)/.06));if(R.setFromEuler(ct.set(.12,-.3+Math.sin(a*.2)*.12,0)),h.q.identity(),h.g=0,e===0)h.p.set(1.25,0,-.05),i(h,1.9,2.3,.08),h.g=.04;else if(e===1)h.p.set(1.25,2.3/2-.16,.01),i(h,1.9-.12,.16,.04),h.g=.9;else if(e<27){let d=e-2,p=Math.floor(d/5),S=d%5,M=.06+p*.13,A=q(F((l-M)/.1));if(l<M||f<=.02){h.k=.001;return}let w=F((A-.8)/.2),k=2.3/2-.5-p*.38,B=g[0]+(1.25-g[0])*A,$=g[1]+(k-g[1])*A+Math.sin(A*Math.PI)*.5,it=.06+Math.sin(A*Math.PI)*.4,tt=.7+(1.9-.3-.7)*w,at=.45+(.28-.45)*w;if(S===0)h.p.set(B,$,it),i(h,tt*f+.001,at,.04),h.g=.12+(1-w)*.1;else if(S<3){if(w>=1){h.k=.001;return}let ft=S===1?-1:1,bt=1-w;s(h,B+ft*tt/2*.95,$+at/2*.9,B,$-at*.08,.05*bt+.001,it+.03),h.g=.9}else{let ft=F((l-M-.1)/.03)*f;if(ft<=0){h.k=.001;return}let bt=1.25+1.9/2-.32,Bt=.1*ft;S===3?s(h,bt-Bt,$,bt-Bt*.3,$-Bt*.8,.045,it+.04):s(h,bt-Bt*.3,$-Bt*.8,bt+Bt*1.2,$+Bt,.045,it+.04),h.g=1}}else if(e<31){let d=[[0,-.28,.62,.05,.4],[-.3,0,.05,.56,.4],[.3,0,.05,.56,.4],[0,0,.62,.56,.05]][e-27];h.p.set(-.55+d[0],-1+d[1],e===30?-.2:0),i(h,d[2],d[3],d[4]),h.g=.05}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let v=[.25,.55,.85],r=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},x=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),r(i,Math.hypot(a-s,h-e)+l,l,l)},g=(i,s)=>s.set(-2.3+4.1*i,-.65+.55*i+.28*Math.sin(i*Math.PI*2),0);return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.92)/.06)),l=q(F((a-.06)/.72)),f=q(F((a-.78)/.06))*h;if(R.setFromEuler(ct.set(.45,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<30)g(i/30,H),g((i+.6)/30,J),e.p.copy(H).add(J).multiplyScalar(.5),e.p.z=-.1,e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(J.y-H.y,J.x-H.x)),r(e,H.distanceTo(J),.05,.3),e.g=(i+.5)/30<l?.55:.08;else if(i<36){let d=Math.floor((i-30)/2),p=(i-30)%2,S=l>v[d]?h:0;g(v[d],e.p),e.p.y+=.32+(p?.24:0),e.p.z=.2,p?(r(e,.16,.16,.16),e.g=.1+S*.9):(r(e,.05,.5,.05),e.g=.1)}else if(i<39){let d=1-f*.9;g(Math.min(l,.98),e.p),e.p.y+=.22*d,e.p.z=.05,i===36?(r(e,.42*d+.001,.42*d,.42),e.g=.3):i===37?(e.p.z+=.02,r(e,.08*d+.001,.43*d,.44),e.g=1):(e.p.x+=.1*d,e.p.y-=.05*d,e.p.z+=.22,r(e,.14*d+.001,.1*d,.01),e.g=.6)}else if(i<43){let d=[[0,.1,.9,.85,.7,.05],[0,.6,1.05,.12,.8,.2],[0,-.12,.26,.4,.02,.1+f*.9],[0,-.34,.5,.05,.3,.1]][i-39];g(1,H),e.p.set(H.x+.35+d[0],H.y+.1+d[1],i===41?.36:0),r(e,d[2],d[3],d[4]),e.g=d[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},g=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),x(i,Math.hypot(a-s,h-e)+l,l,l)};return(i,s,e)=>{let a=s/8%1,h=Math.floor(s/8*4)%6,l=6-h;if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,i<5){let f=[[0,0,1.4,1.7,.06,.04],[0,.72,1.4,.14,.07,.9],[-.38,.25,.42,.5,.08,.2],[.12,.25,.42,.5,.08,.2],[-.13,-.32,.9,.3,.08,.15]][i];e.p.set(-1.55+f[0],f[1],i?.04:-.03),x(e,f[2],f[3],f[4]),e.g=f[5]}else if(i<11){let f=i-5,d=f===0?[0,0,1.4,1.7,.3,.04]:f===1?[0,.72,1.4,.14,.31,.5]:[-.1,.4-(f-2)*.28,1-f*3%4*.12,.08,.31,.18];e.p.set(1.55+d[0],d[1],f?.12:-.03),x(e,d[2],d[3],d[4]),e.g=d[5]}else if(i<23){let f=i-11,d=f<6?-1:1,p=f%6,S=(d<0?-1.55:1.55)+d*.95;e.p.set(S,-.7+p*.22,.05),x(e,.22,.16,.16),e.g=p<l?.75:.05}else if(i<29){let f=i-23,d=f>=3,p=(s*.25+f%3/3)%1,S=d?1.55-.75-(1.55- -1.55-1.5)*p:-1.55+.75+(1.55- -1.55-1.5)*p,M=d?-.38:.38;e.p.set(S,M+Math.sin(p*Math.PI)*.15,.25),x(e,.34,.22,.03),e.g=d?.35:1,e.k*=.3+.7*Math.sin(p*Math.PI)}else if(i<31)e.p.set(0,i===29?.38:-.38,.1),x(e,1.55- -1.55-1.5,.02,.02),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let x=[Array.from({length:8},(s,e)=>{let a=e/8*Math.PI*2;return[Math.cos(a)*.27,.12+Math.sin(a)*.27,.22,.07,a+Math.PI/2]}),[[0,.12,.4,.4,Math.PI/4],[0,.12,.16,.16,Math.PI/4]],[[-.2,.02,.09,.42,0],[.2,.02,.09,.42,0],[0,.27,.49,.09,0],[0,.36,.25,.09,0]]],g=[[0,0,1.7,1.15,0],[0,-.38,.9,.07,0]],i=(s,e,a,h)=>{s.k=e,s.h=a/.3/e,s.d=h/.16/e};return(s,e,a)=>{let h=e/11%1,l=1-q(F((h-.92)/.06)),f=q(F((h-.03)/.15)),d=q(F((h-.3)/.14)),p=q(F((h-.44)/.12)),S=q(F((h-.6)/.2));if(R.setFromEuler(ct.set(.15,.2+Math.sin(e*.2)*.15,0)),a.q.identity(),a.g=0,s<33){let M=Math.floor(s/11),A=s%11,w=M-1,k=M===1,B=-w*.18*f,$=A<2?g[A]:x[M][A-2];if(!$){a.k=.001;return}let it=w*1.85*f,tt=-Math.abs(w)*.12*f,at=l;if(k?(at*=1+.15*p,it-=.9*S):(tt-=2.4*d,it+=w*.5*d,at*=1-d),at<=.02){a.k=.001;return}let ft=Math.cos(B),bt=Math.sin(B);a.p.set(it+($[0]*ft-$[1]*bt)*at,tt+($[0]*bt+$[1]*ft)*at,(A?.06:0)+(k?.1:0)),a.q.setFromAxisAngle(C.set(0,0,1),B+$[4]),i(a,$[2]*at,$[3]*at,A?.06:.05),a.g=A===0?.05:A===1?.15:k?.6+.4*p:.6}else if(s<39){let M=s-33,A=F(S*1.3-M*.06)*l;if(A<=.02){a.k=.001;return}a.p.set(-.9*S+(.75+M*.3)*A,.15-M*.1*A,-.12-M*.06),a.q.setFromAxisAngle(C.set(0,0,1),-.1*M*A),i(a,1*A,1.35*A,.04),a.g=M%2?.15:.5}else{a.k=.001;return}a.p.applyQuaternion(R),a.q.premultiply(R)}})(),(()=>{let v=[{at:[-1.9,.7,.3],p:[[0,0,.9,.7,0,.08],[0,.02,.75,.5,0,.25],[.22,.12,.12,.12,Math.PI/4,1]]},{at:[1.8,.8,-.25],p:[[0,0,.8,1.05,0,.12],[0,.3,.5,.05,0,.3],[0,.16,.56,.04,0,.3],[.18,-.26,.2,.2,Math.PI/4,1],[.18,-.42,.06,.2,0,.9]]},{at:[-1.6,-.75,-.2],p:[[0,0,1,.75,0,.1],[0,.15,.9,.025,0,.4],[0,-.05,.9,.025,0,.4],[0,-.25,.9,.025,0,.4],[-.18,0,.025,.7,0,.4]]},{at:[1.7,-.65,.28],p:[[0,0,.75,1,0,.2],[0,.3,.5,.1,0,.8],[0,.12,.5,.04,0,.3]]}],r=[[[0,0,1,1.25,0,.15,.22],[-.46,0,.08,1.25,0,1,.24],[.05,.3,.55,.1,0,.8,.24]],[[0,0,1.2,.8,0,.12,.04],[-.3,.2,.72,.05,-.588,1,.06],[.3,.2,.72,.05,.588,1,.06],[0,-.22,.4,.08,0,.6,.06]],[[0,0,.85,1.1,0,.1,.04],[-.05,.3,.5,.05,0,.35,.06],[-.05,.15,.5,.05,0,.35,.06],[.12,-.22,.7,.08,.8,1,.1]]],x=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},g=(i,s,e,a,h,l,f,d)=>{let p=Math.cos(h),S=Math.sin(h);i.p.set(s+(f[0]*p-f[1]*S)*l,e+(f[0]*S+f[1]*p)*l,a+d),i.q.setFromAxisAngle(C.set(0,0,1),h+f[4])};return(i,s,e)=>{let a=s/11%1,h=1-q(F((a-.92)/.06)),l=q(F((a-.04)/.14)),f=q(F((a-.24)/.18)),d=q(F((a-.45)/.1)),p=q(F((a-.6)/.15));if(R.setFromEuler(ct.set(.12,.26+Math.sin(s*.2)*.15,0)),e.q.identity(),e.g=0,i<24){let S=Math.floor(i/6),M=v[S],A=M.p[i%6],w=l*(1-d)*h;if(!A||w<=.02){e.k=.001;return}let k=1-f,B=M.at[0]*k,$=.05+(M.at[1]-.05)*k+.06*S*f,it=M.at[2]*k;g(e,B,$,S*.09*f,it,w,A,i%6?.04:0),x(e,A[2]*w,A[3]*w,.04),e.g=A[5]}else if(i<35){let S=i-24,M=S<3?0:S<7?1:2,A=r[M][M===0?S:M===1?S-3:S-7],w=(M===0?d:p)*h;if(w<=.02){e.k=.001;return}let k=M===0?-1.7*p:M===1?0:1.7*p,B=M===0?.05:-.05+.1*(1-p);g(e,k,B,M?.25*(1-p):0,0,w,A,0),x(e,A[2]*w,A[3]*w,A[6]),e.g=A[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=[1,4],r=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},x=(g,i,s,e,a,h,l)=>{g.p.set((i+e)/2,(s+a)/2,l),g.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(a-s,e-i)),r(g,Math.hypot(e-i,a-s)+h,h,h)};return(g,i,s)=>{let e=i/11%1,a=1-q(F((e-.92)/.06)),h=F((e-.05)/.22),l=q(F((e-.3)/.14)),f=F((e-.7)/.18);if(R.setFromEuler(ct.set(.2,.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,a<=.02){s.k=.001;return}if(g<6){let d=-1.5+g*.6,p=v.includes(g);if(p&&l<=.01){s.k=.001;return}s.p.set(d,-.95+(p?1.2*(1-l):0),p?.6*(1-l):0),r(s,.56,.3,.5),s.g=p?1:.1}else if(g<8){let d=-1.5+v[g-6]*.6,p=F(h*3.6-v[g-6]*.6)*(1-l);if(p<=.02){s.k=.001;return}s.p.set(d,-.95,.27),r(s,.5,.25,.02),s.g=.4+.5*Math.abs(Math.sin(i*4))*p}else if(g===8)s.p.set(0,-.3,0),r(s,3.5,.95,.5),s.g=.07;else if(g===9)s.p.set(0,.1,.27),r(s,3.3,.12,.02),s.g=.6;else if(g===10){if(h<=0||h>=1){s.k=.001;return}s.p.set(-1.95+3.9*h,-.45,.32),r(s,.04,1.5,.04),s.g=1}else if(g<18){let d=g-11,p=d>>1,S=d%2,M=q(F((e-.5-p*.045)/.08));if(M<=.01){s.k=.001;return}let A=-1.2+p*.8;S?(s.p.set(A-.05,.55+.42*M-.12,.2),r(s,.36,.05,.02),s.g=1):(s.p.set(A,.18+.4*M,0),r(s,.62,.8*M,.4),s.g=.18)}else if(g<25){let d=Math.PI*(1-(g-18)/7),p=Math.PI*(1-(g-17)/7);x(s,2.55+Math.cos(d)*.5,0+Math.sin(d)*.5,2.55+Math.cos(p)*.5,Math.sin(p)*.5,.06,0),s.g=.25}else if(g===25){let d=f<=0?-1.3:-1.3+2.2*q(Math.min(1,f*1.4))-.35*Math.sin(Math.min(1,f)*Math.PI)*(f>.7?1:0),p=Math.PI/2-Math.min(1.3,Math.max(-1.3,d));x(s,2.55,0,2.55+Math.cos(p)*.42,Math.sin(p)*.42,.05,.05),s.g=1}else if(g===26)s.p.set(2.55,0,.05),r(s,.12,.12,.12),s.g=.8;else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let x=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/11%1,a=1-q(F((e-.93)/.05)),h=q(F((e-.1)/.1)),l=q(F((e-.3)/.1)),f=q(F((e-.45)/.1)),d=F((e-.58)/.14),p=q(F((e-.74)/.08)),S=e>.72&&e<.8?.5+.5*Math.sin(i*12):0;if(R.setFromEuler(ct.set(.12,.25+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,a<=.02){s.k=.001;return}if(g===0)s.p.set(-1.35,.95,.05),x(s,1.5,.5,.08),s.g=.3+.6*S;else if(g===1)s.p.set(-.9,.66,.05),s.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),x(s,.18,.18,.08),s.g=.3+.6*S;else if(g===2){if(h<=.01){s.k=.001;return}s.p.set(.45,-.25,0),x(s,2.1*h,1.3*h,.06),s.g=.06}else if(g<7){if(h<=.5){s.k=.001;return}let M=-.25+[.32,.02,.02,-.28][g-3];if(g===3)s.p.set(.45-.1,M,.05),x(s,1.5,.12,.04),s.g=.5+.5*p;else if(g===4){if(l>=.99){s.k=.001;return}s.p.set(.45-.1+1.8*l,M,.05+.3*l),x(s,1.5*(1-l)+.001,.12,.04),s.g=.1}else if(g===5){if(l<=.01){s.k=.001;return}s.p.set(.45-.1-1.2*(1-l),M,.05),x(s,1.5*l,.12,.04),s.g=.6+.4*p}else{let A=.2+1.1*f;s.p.set(.45-.85+A/2,M,.05),x(s,A,f>.01?.12:.03,.04),s.g=f>.01?.6+.4*p:.15}}else if(g<19){let M=g-7,A=Math.PI/2-M/12*Math.PI*2,w=Math.PI/2-(M+.8)/12*Math.PI*2,k=.42,B=d*12>M?1:0;s.p.set(2.25+Math.cos((A+w)/2)*k,.95+Math.sin((A+w)/2)*k,0),s.q.setFromAxisAngle(C.set(0,0,1),(A+w)/2+Math.PI/2),x(s,.18,.07,.07),s.g=.15+.85*B}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let g=[[0,.28,1.1,.12],[-.27,0,.5,.32],[.27,0,.5,.32],[0,-.28,1.1,.1]],i=new ke().setFromAxisAngle(new lt(0,0,1),Math.PI/4),s=(a,h,l,f)=>{a.k=h,a.h=l/.3/h,a.d=f/.16/h},e=(a,h,l,f,d,p,S)=>{a.p.set((h+f)/2,(l+d)/2,S),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-l,f-h)),s(a,Math.hypot(f-h,d-l)+p,p,p)};return(a,h,l)=>{let f=h/12%1,d=1-q(F((f-.93)/.05)),p=F((f-.04)/.16),S=q(F((f-.48)/.06)),M=q(F((f-.6)/.1)),A=f>.74?.55+.45*Math.sin(h*2.5):0;if(R.setFromEuler(ct.set(.15,.28+Math.sin(h*.2)*.15,0)),l.q.identity(),l.g=0,d<=.02){l.k=.001;return}if(a<8){let w=a>=4,k=w?1.55:-1.55,B=a%4;B===0?(l.p.set(k,-.4,0),s(l,.9,1.3,.7),l.g=w?.08:.08*(1-.6*M)):B<3?(l.p.set(k,-.4+(B===1?.25:-.05),.36),s(l,.7,.06,.02),l.g=.25):(l.p.set(k+.3,-.85,.36),s(l,.1,.1,.04),l.g=w?f>.6?.4+.6*Math.max(M,A):.15:.8*(1-M)+.1)}else if(a<13){let w=a-8,k=1-.7*M;if(w===0)l.p.set(-1.55,.95,-.03),s(l,1.25,.82,.05),l.g=.05;else{let B=g[w-1],$=p*4>w-1?1:0;l.p.set(-1.55+B[0],.95+B[1],.03),s(l,B[2],B[3],.04),l.g=(.15+.35*$)*k}}else if(a<18){let w=a-13;if(w===0){let k=q(F((f-.2)/.05));if(k<=.01){l.k=.001;return}l.p.set(1.55,.95,-.03),s(l,1.25*k,.82*k,.05),l.g=.05+.1*S}else{let k=g[w-1],B=q(F((f-.22-(w-1)*.055)/.09));if(B<=.01){l.k=.001;return}l.p.set(-1.55+k[0]+(1.55- -1.55)*B,.95+k[1]+Math.sin(B*Math.PI)*.75,.03+Math.sin(B*Math.PI)*.3),s(l,k[2],k[3],.04),l.g=.5+.4*S}}else if(a===18){if(p<=0||p>=1){l.k=.001;return}l.p.set(-1.55,.95+.4-.8*p,.1),s(l,1.3,.03,.03),l.g=1}else if(a<27){let w=a-19;if(!(f>.2&&f<.5?1:0)){l.k=.001;return}let B=(w+.5)/8,$=-1.55+(1.55- -1.55)*(B-.03),it=-1.55+(1.55- -1.55)*(B+.03),tt=at=>.95+.6+Math.sin(at*Math.PI)*.75;e(l,$,tt(B-.03),it,tt(B+.03),.04,0),l.g=.7}else if(a<29){if(S<=.01||f>.6){l.k=.001;return}let w=.18*S,k=1.55+.75,B=.95+.45;a===27?e(l,k-w,B,k-w*.3,B-w*.8,.06,.2):e(l,k-w*.3,B-w*.8,k+w*1.2,B+w,.06,.2),l.g=1}else if(a===29)l.p.set(0,-.5,0),s(l,.07,1.1,.07),l.g=.2;else if(a<32){let w=Math.PI*(1-M),k=a===31,B=k?.86:.42;l.p.set(Math.cos(w)*B,.05,-Math.sin(w)*B),l.q.setFromAxisAngle(J.set(0,1,0),w),k?(l.q.multiply(i),s(l,.2,.2,.06)):s(l,.8,.24,.06),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let v=[.66,.22,-.22,-.66],r=(x,g,i,s)=>{x.k=g,x.h=i/.3/g,x.d=s/.16/g};return(x,g,i)=>{let s=g/13%1,e=1-q(F((s-.93)/.05)),a=s>.86&&s<.93?Math.sin((s-.86)/.07*Math.PI):0;if(R.setFromEuler(ct.set(.12,Math.sin(g*.2)*.16,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(x===0)i.p.set(0,0,-.05),r(i,3.9,2.1,.05),i.g=.05+.25*a;else if(x===1){let h=q(F((s-.1)/.05));if(h<=.01){i.k=.001;return}i.p.set(-1.78,v[1],.03),i.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),r(i,.13*h,.13*h,.05),i.g=.9}else if(x<30){let h=Math.floor((x-2)/7),l=(x-2)%7,f=v[h];if(l===0){let d=q(F((s-.04-h*.04)/.06));if(d<=.01){i.k=.001;return}let p=1.1*d;i.p.set(-1.6+p/2,f,.02),r(i,p,.12,.04),i.g=.3+.3*a}else if(l===1){let d=q(F((s-.24-h*.04)/.06));if(d<=.01){i.k=.001;return}let p=F((s-.42-h*.02)/.18);i.p.set(.05,f,.02),r(i,.46*d,.32*d,.12),i.g=.25+.55*p+.2*a}else if(l===2){let d=.42+h*.02;if(s<d||s>.6){i.k=.001;return}let p=(s-d)/.06%1,S=q(p);i.p.set(-.45+.45*S,f,.1),r(i,.2*(1-.6*S),.13*(1-.6*S),.03),i.g=.8}else{let d=.62+h*.06+(l===3?0:l===6?.03:.015),p=q(F((s-d)/.04));if(p<=.01){i.k=.001;return}l===3?(i.p.set(.75,f,.02),r(i,.16*p,.3*p,.05),i.g=.35+.45*p):l===4?(i.p.set(1.4,f+.04,.02),r(i,.5*p,.28*p,.03),i.g=.35+.45*p):l===5?(i.p.set(1.4,f-.13,.08),r(i,.58*p,.035,.18),i.g=.2):(i.p.set(.75,f-.02,.07),r(i,.08*p,.09*p,.03),i.g=1)}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let e=[[-1.5,.67],[-.5,.67],[.5,-.33000000000000007],[1.45,-.33000000000000007]],a=e.slice(1).map((p,S)=>Math.hypot(p[0]-e[S][0],p[1]-e[S][1])),h=a.reduce((p,S)=>p+S,0),l=p=>{let S=p*h;for(let M=0;M<3;M++){if(S<=a[M]||M===2){let A=Math.min(1,S/a[M]);return[e[M][0]+(e[M+1][0]-e[M][0])*A,e[M][1]+(e[M+1][1]-e[M][1])*A]}S-=a[M]}},f=(p,S,M,A)=>{p.k=S,p.h=M/.3/S,p.d=A/.16/S},d=(p,S,M,A,w,k,B)=>{p.p.set((S+A)/2,(M+w)/2,B),p.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(w-M,A-S)),f(p,Math.hypot(A-S,w-M)+k,k,k)};return(p,S,M)=>{let A=S/12%1,w=1-q(F((A-.93)/.05)),k=F((A-.04)/.16),B=q(F((A-.48)/.04)),$=q(F((A-.52)/.18)),it=F((A-.7)/.03),tt=at=>q(F((A-at)/.05));if(R.setFromEuler(ct.set(.15,Math.sin(S*.2)*.16,0)),M.q.identity(),M.g=0,w<=.02){M.k=.001;return}if(p===0)M.p.set(-1.5,.45,0),f(M,.75,.12,.5),M.g=.12*(1-.5*$);else if(p===1)d(M,-1.5+.35,.45,-.5,.45,.09,0),M.g=.5-.3*$;else if(p===2){let at=l($);M.p.set(at[0],at[1],.05),f(M,.48,.3,.36),M.g=.75+.25*it}else if(p===3){if(k<=0||k>=1){M.k=.001;return}M.p.set(-1.5-.3+.6*k,.45+.2,.25),f(M,.05,.6,.05),M.g=1}else if(p===4)M.p.set(-.5,.45+.06,.28),f(M,.18,.08,.08),M.g=.2;else if(p===5){let at=Math.PI/2+.5-1*B;d(M,-.5,.45+.08,-.5+Math.cos(at)*.3,.45+.08+Math.sin(at)*.3,.045,.28),M.g=.4+.6*B}else if(p===6||p===7){let at=tt(p===6?.22:.28);if(at<=.01){M.k=.001;return}let ft=p===6?-.5:.5,bt=p===6?.45:-.55,Bt=p===6?.5:1.45-.35;d(M,ft,bt,ft+(Bt-ft)*at,bt+(-.55-bt)*at,.09,0),M.g=.3+.5*it}else if(p<14){let at=p-8,ft=tt(.22+at*.022);if(ft<=.01){M.k=.001;return}let bt=at<4?[-.5+(.5- -.5)*(at+.6)/4,.45+(-.55-.45)*(at+.6)/4]:[.5+(1.45-.35-.5)*(at-3.4)/2,-.55],Bt=at<4?Math.atan2(-.55-.45,.5- -.5)+Math.PI/2:Math.PI/2;M.p.set(bt[0],bt[1],0),M.q.setFromAxisAngle(C.set(0,0,1),Bt),f(M,.3*ft,.07,.07),M.g=.25}else if(p<18){let at=tt(p===14?.34:p===17?.42:.38);if(at<=.01){M.k=.001;return}p===14?(M.p.set(1.45,-.55,0),f(M,.75*at,.12,.5)):p<17?(M.p.set(1.45+(p===15?-.3:.3),-.55+.06+.25*at,-.18),f(M,.08,.5*at,.08)):(M.p.set(1.45,-.55+.58,-.05),f(M,.85*at,.07,.45)),M.g=.12+.2*it}else if(p<24){let at=p-18,ft=tt(.72+at*.012);if(ft<=.01){M.k=.001;return}let bt=Math.PI*(.15+.7*at/5),Bt=Math.floor((A-.74)/.025)%6===at&&A>.74;M.p.set(1.45+Math.cos(bt)*.75,-.55+.15+Math.sin(bt)*.75,0),f(M,.12*ft,.12*ft,.12),M.g=Bt?1:.3}else{M.k=.001;return}M.p.applyQuaternion(R),M.q.premultiply(R)}})(),(()=>{let v=[[-1.1,.45],[0,.45],[1.1,.45],[-1.1,-.45],[0,-.45],[1.1,-.45]],r=[0,1,3,4],x={1:[-.55,-1.35],3:[.55,-1.35]},g=[[-1.7,.98,.6,.98],[.6,.98,.6,-.98],[.6,-.98,-1.7,-.98],[-1.7,-.98,-1.7,.98]],i=(a,h,l,f)=>{a.k=h,a.h=l/.3/h,a.d=f/.16/h},s=(a,h,l,f,d,p,S)=>{a.p.set((h+f)/2,(l+d)/2,S),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-l,f-h)),i(a,Math.hypot(f-h,d-l)+p,p,p)},e=(a,h,l)=>q(F((a-h)/(l-h)));return(a,h,l)=>{let f=h/13%1,d=1-q(F((f-.93)/.05)),p=e(f,.46,.55),S=e(f,.62,.71),M=F((f-.7)/.03),A=F((f-.2)/.22),w=F((f-.77)/.1);if(R.setFromEuler(ct.set(.15,Math.sin(h*.2)*.16,0)),l.q.identity(),l.g=0,d<=.02){l.k=.001;return}if(a===0)l.p.set(0,0,-.12),i(l,3.5,2.2,.06),l.g=.05;else if(a<25){let k=Math.floor((a-1)/4),B=(a-1)%4,$=r.includes(k),it=x[k],tt=r.indexOf(k),at=it&&A*4>tt+.5&&f<.7,ft=v[k][0],bt=v[k][1],Bt=1;if(it){let se=p*(1-S);ft+=(it[0]-ft)*se,bt+=(it[1]-bt)*se,Bt=1-.2*se}let Ot=at?.16:0,ie=it?.35*p*(1-S):0,be=$?f>.04?.35:.2:.1,me=it&&M>0?1:0;if(B===0)l.p.set(ft,bt-.1*Bt,ie),i(l,.42*Bt,.34*Bt,.2),l.g=at?.75:me?.95:be;else{let se=ft-.13*Bt,Ne=ft+.13*Bt,Gt=bt+.07*Bt,we=bt+.27*Bt+Ot;if(B===1)s(l,se,Gt+Ot,se,we,.06*Bt,ie);else if(B===2){if(at){l.k=.001;return}s(l,Ne,Gt,Ne,we,.06*Bt,ie)}else s(l,se,we,Ne,we,.06*Bt,ie);l.g=me?1:be+.1}}else if(a<29){let k=g[a-25],B=e(f,.04+(a-25)*.03,.08+(a-25)*.03);if(B<=.01){l.k=.001;return}s(l,k[0],k[1],k[0]+(k[2]-k[0])*B,k[1]+(k[3]-k[1])*B,.04,.05),l.g=.9}else if(a===29){let k=A>0&&A<1?A:w>0&&w<1?w:-1;if(k<0){l.k=.001;return}let B=Math.min(3,Math.floor(k*4)),$=v[r[B]],it=k*4%1;l.p.set($[0]+.32,$[1]+.1+.08*Math.sin(it*Math.PI),.4),i(l,.1,.1,.1),l.g=1}else if(a===30){let k=p*(1-S);if(k<=.01){l.k=.001;return}l.p.set(0,-1.42,.2),i(l,2.3*k,.62,.05),l.g=.12}else if(a<33){let k=e(f,.88,.9);if(k<=.01){l.k=.001;return}let B=.95,$=1.15,it=.16*k;a===31?s(l,B-it,$,B-it*.3,$-it*.8,.07,.2):s(l,B-it*.3,$-it*.8,B+it*1.2,$+it,.07,.2),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let g=[1,4],i=[228,246,264,282,300,318].map(h=>h*Math.PI/180),s=140*Math.PI/180,e=(h,l,f,d)=>{h.k=l,h.h=f/.3/l,h.d=d/.16/l},a=(h,l,f)=>q(F((h-l)/(f-l)));return(h,l,f)=>{let d=l/12%1,p=1-q(F((d-.93)/.05)),S=d>.66&&d<.88?.55*Math.sin((d-.66)/.22*Math.PI):0,M=d>.86&&d<.93?Math.sin((d-.86)/.07*Math.PI):0,A=(w,k,B,$)=>{let it=Math.cos(S),tt=Math.sin(S),at=w-0,ft=k-.5;f.p.set(0+at*it-ft*tt,.5+at*tt+ft*it,$),f.q.setFromAxisAngle(C.set(0,0,1),B+S)};if(R.setFromEuler(ct.set(.15,Math.sin(l*.2)*.18,0)),f.q.identity(),f.g=0,p<=.02){f.k=.001;return}if(h<16){let w=a(d,.02+h*.004,.06+h*.004);if(w<=.01){f.k=.001;return}let k=(h+.5)/16*Math.PI*2;A(0+Math.cos(k)*.5,.5+Math.sin(k)*.5,k+Math.PI/2,0),e(f,.23*w,.06,.06),f.g=.3+.5*M}else if(h<34){let w=Math.floor((h-16)/3),k=(h-16)%3,B=i[w],$=g.includes(w),it=$?1.15:.8,tt=a(d,.1+w*.04,.17+w*.04);if(tt<=.01){f.k=.001;return}let at=Math.cos(B),ft=Math.sin(B),bt=.6*(1-tt),Bt=0+at*(.5+bt),Ot=.5+ft*(.5+bt),ie=$?a(d,.36,.4):a(d,.44+w*.015,.48+w*.015),be=Math.floor((d-.68)/.03),me=d>.68&&d<.86&&be===w;if(k===0){let se=$?.3:.23;A(Bt+at*.17,Ot+ft*.17,B+Math.PI/4,.02),e(f,se,se,.08),f.g=.2+.8*ie+.3*M}else if(k===1){let se=(.27+it)/2;A(Bt+at*se,Ot+ft*se,B,.02),e(f,it-.27,.075,.075),f.g=me?1:.25+.2*M}else{let se=it-.12;A(Bt+at*se-ft*.08,Ot+ft*se+at*.08,B,.02),e(f,.12,.15,.075),f.g=me?1:.25+.2*M}}else if(h<36){let w=a(d,.06,.1),k=a(d,.58,.64);if(w<=.01){f.k=.001;return}let B=Math.cos(s),$=Math.sin(s),it=.5+.12+.12*(1-k);if(h===34)A(0+B*it,.5+$*it,s,.01),e(f,.22,.05,.05),f.g=.2+.7*k;else{let tt=it+.32;A(0+B*tt,.5+$*tt,s,.01),e(f,.46*w,.3*w,.05),f.g=.12+.88*k+.2*M}}else{f.k=.001;return}f.p.applyQuaternion(R),f.q.premultiply(R)}})(),(()=>{let v=[-.62,0,.62],r=[0,1],x=1,g=1.18,i=.62,s=(d,p,S,M)=>{d.k=p,d.h=S/.3/p,d.d=M/.16/p},e=(d,p,S,M,A,w,k)=>{d.p.set((p+M)/2,(S+A)/2,k),d.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A-S,M-p)),s(d,Math.hypot(M-p,A-S)+w,w,w)},a=(d,p,S)=>q(F((d-p)/(S-p))),h=(d,p,S,M,A)=>e(d,p[0],p[1],p[0]+(p[2]-p[0])*S,p[1]+(p[3]-p[1])*S,M,A),l=[[-.97,.97,.35,.97],[.35,.97,.35,.27],[.35,.27,-.97,.27],[-.97,.27,-.97,.97]],f=[[-g,g,g,g],[g,g,g,-g],[g,-g,-g,-g],[-g,-g,-g,g]];return(d,p,S)=>{let M=p/12%1,A=1-q(F((M-.93)/.05)),w=a(M,.5,.6),k=a(M,.2,.3)*(1-a(M,.62,.67)),B=a(M,.66,.7),$=.5+.5*Math.sin(p*17);if(R.setFromEuler(ct.set(.15,Math.sin(p*.2)*.18,0)),S.q.identity(),S.g=0,A<=.02){S.k=.001;return}if(d<9){let it=v[d%3],tt=v[2-Math.floor(d/3)],at=r.includes(d);if(S.p.set(it,tt,0),at){let ft=a(M,.04+d*.05,.08+d*.05)*(1-(w>.5?1:0));S.q.setFromAxisAngle(J.set(0,1,0),Math.PI*w),S.g=ft>.01?.12*$*(M<.3?1:.3):w>.5?.6+.4*(1-a(M,.62,.75)):.6}else d===4?S.g=M>.16&&M<.27?.15+.45*$:.6:S.g=.6;s(S,.5,.5,.14)}else if(d<14){let it=[[-x,x,x,x],[x,x,x,-x],[x,-x,-x,-x],[-x,-x,-x,i-.2],[-x,i+.2,-x,x]][d-9];h(S,it,1,.08,0),S.g=.2+.3*B}else if(d<18){if(k<=.01){S.k=.001;return}h(S,l[d-14],k,.09,.14),S.g=1}else if(d===18){let it=a(M,.34,.46);if(it<=.01||M>.5){S.k=.001;return}S.p.set(-.3+(-x+.3)*it,i,.3),s(S,.15,.15,.15),S.g=1}else if(d===19){let it=a(M,.44,.48);if(it<=.01){S.k=.001;return}let tt=M<.66?.5+.5*Math.sin(p*8):1;S.p.set(-x,i,.02),s(S,.07,.4*Math.max(it,.15),.07+.05*B),S.g=.4+.6*tt,B<.01&&(S.h*=.6)}else if(d<24){let it=a(M,.68+(d-20)*.02,.72+(d-20)*.02);if(it<=.01){S.k=.001;return}h(S,f[d-20],it,.08,-.05),S.g=.9}else if(d===24){if(M<.77){S.k=.001;return}let it=(M-.77)/.15*4%4,tt=Math.floor(it),at=f[tt],ft=it-tt;S.p.set(at[0]+(at[2]-at[0])*ft,at[1]+(at[3]-at[1])*ft,.05),s(S,.17,.17,.17),S.g=1}else{S.k=.001;return}S.p.applyQuaternion(R),S.q.premultiply(R)}})(),(()=>{let v=[2,5],r=[[-1.4,.7,.25],[.2,.95,-.18],[1.3,.55,.12],[-.9,-.55,-.2],[.45,-.25,.3],[1.45,-.7,-.1]],x=[[-.75,.4],[0,.4],[.75,.4],[-.75,-.15],[0,-.15],[.75,-.15]],g={2:[-1.05,.42],5:[-1.05,-.05],0:[0,.42],1:[0,-.05],3:[1.05,.42],4:[1.05,-.05]},i=(e,a,h,l)=>{e.k=a,e.h=h/.3/a,e.d=l/.16/a},s=(e,a,h)=>q(F((e-a)/(h-a)));return(e,a,h)=>{let l=a/12%1,f=1-q(F((l-.93)/.05)),d=s(l,.28,.38),p=s(l,.42,.5),S=s(l,.54,.6);if(R.setFromEuler(ct.set(.12,Math.sin(a*.2)*.18,0)),h.q.identity(),h.g=0,f<=.02){h.k=.001;return}if(e<12){let M=e%6,A=e>=6,w=s(l,.04+M*.03,.08+M*.03);if(w<=.01){h.k=.001;return}let k=v.includes(M),B=s(l,.6+M*.015,.7+M*.015),$=r[M][0]+(x[M][0]-r[M][0])*d,it=r[M][1]+(x[M][1]-r[M][1])*d;$+=(g[M][0]-$)*B,it+=(g[M][1]-it)*B;let tt=k?.25*p*(1-B):0,at=r[M][2]*(1-d);h.q.setFromAxisAngle(C.set(0,0,1),at),A?(h.p.set($-.02,it+.04,tt+.04),i(h,.28*w,.04,.02),h.g=k&&p>.5?.3:.6):(h.p.set($,it,tt),i(h,.46*w,.36*w,.05),h.g=k?.25+.75*p:.25)}else if(e<14){let M=v[e-12],A=s(l,.6+M*.015,.7+M*.015);if(p<=.01){h.k=.001;return}let w=x[M][0]+(g[M][0]-x[M][0])*A,k=x[M][1]+(g[M][1]-x[M][1])*A;h.p.set(w,k+.14,.12+.25*(1-A)),i(h,.09*p,.09*p,.09),h.g=1}else if(e<20){if(S<=.01){h.k=.001;return}let M=(e-14)%3,A=e>=17,w=[-1.05,0,1.05][M];A?(h.p.set(w,.82,-.02),i(h,.6*S,.09,.05),h.g=M===0?.9:.35):(h.p.set(w,.18,-.1),i(h,.78,1.45*S,.03),h.g=.05)}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let v=[.72,.26,-.2,-.66],r=-.95,x=.95,g=(s,e,a,h)=>{s.k=e,s.h=a/.3/e,s.d=h/.16/e},i=(s,e,a)=>q(F((s-e)/(a-e)));return(s,e,a)=>{let h=e/12%1,l=1-q(F((h-.93)/.05)),f=i(h,.22,.28),d=i(h,.66,.84),p=i(h,.7,.75),S=i(h,.76,.82);if(R.setFromEuler(ct.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}if(s<8){let M=s%4,A=s>=4,w=i(h,.04+M*.04,.09+M*.04);if(w<=.01){a.k=.001;return}let k=v[M],B=r-.4*(1-w);A?(a.p.set(B-.43,k-.14,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),g(a,.11,.11,.08)):(a.p.set(B,k,0),g(a,.95,.3,.08)),a.g=.3}else if(s<20){let M=(s-8)%4,A=Math.floor((s-8)/4),w=i(h,.38+M*.06,.44+M*.06);if(w<=.01){a.k=.001;return}let k=v[M],B=x-.6*(1-w),$=.95,it=.4+.6*w;M===2&&($=.95-.45*p+.25*S,it=it*(1-.7*p+.7*S)),A===0?(a.p.set(B+(.95-$)/2,k,0),g(a,$,.3,.08),a.g=it):A===1?(a.p.set(B+.43,k-.14,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),g(a,.11,.11,.08),a.g=it):(a.p.set(0,k,-.02),g(a,.9*w,.04,.04),a.g=.5)}else if(s===20){if(f<=.01){a.k=.001;return}a.p.set(0,1.2,0),g(a,1.1*f,.26,.08),a.g=.12}else if(s<24){let M=s-21,A=i(h,.28+M*.025,.31+M*.025);if(f<=.01){a.k=.001;return}a.p.set(-.3+M*.3,1.2,.06),g(a,.1,.1,.06),a.g=.15+.85*A}else if(s===24){let M=i(h,.62,.66);if(M<=.01){a.k=.001;return}a.p.set(0,-1.15,0),g(a,1.6*M,.05,.05),a.g=.3}else if(s===25){let M=i(h,.64,.67);if(M<=.01){a.k=.001;return}a.p.set(-.75+1.5*d,-1.15,.04),g(a,.16*M,.16*M,.12),a.g=1}else{a.k=.001;return}a.p.applyQuaternion(R),a.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.05,.2)*(1-x(a,.84,.92)),f=x(a,.55,.64),d=x(a,.62,.72);if(i<25){let p=Math.floor(i/5),S=i%5,M=-(p-2)*.3*l,A=0,w=-.9,k=p*.02,B=1;if(p===2&&(w-=1.4*f,B=1-f,k=.1),B<=.02){e.k=.001;return}let $=A+Math.sin(-M)*.95,it=w+Math.cos(M)*.95,tt=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][S];g(e,$,it,M,tt[0],tt[1],k+(S?.05:0)),v(e,tt[2],tt[3],tt[4]);let at=p===2&&a>.22&&a<.56?.5+.5*Math.sin(s*9):0;e.g=S===0?.08:S===4?p===2?.2+.8*at:.3:.45}else if(i<30){if(d<=.01){e.k=.001;return}let p=i-25,S=.05+1.3*(1-d),M=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][p];g(e,0,S,0,M[0],M[1],.12+(p?.05:0)),v(e,M[2],M[3],M[4]),e.g=p===0?.12:p===4?1:.55}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/9%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<7){let l=-1.65+i*.5,f=i<4?1.05*x(a,.2+i*.07,.27+i*.07):0,d=l+.07,p=Math.cos(-f),S=Math.sin(-f),M=-.07,A=.42;e.p.set(d+M*p-A*S,-.5+M*S+A*p,0),e.q.setFromAxisAngle(C.set(0,0,1),-f),v(e,.14,.84,.36),e.g=i<4?.12:.3+.2*x(a,.5,.6),i===3&&(e.k*=1)}else if(i===7){let l=x(a,.24,.34);if(l<=.01){e.k=.001;return}e.p.set(.25,-.5+.28*l,0),v(e,.22,.56*l,.42),e.g=1}else if(i===8)e.p.set(0,-.53,0),v(e,3.7,.04,.5),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.2,-.4,.4,1.2],f=Math.floor(a*4.4)%4;if(i===0)e.p.set(0,.95,0),v(e,3.2,.07,.07),e.g=.3;else if(i<21){let d=(i-1)%4,p=Math.floor((i-1)/4),S=.12*Math.sin(s*1.2+d*1.3),M=l[d],A=.95,w=M+Math.sin(S)*.62,k=A-Math.cos(S)*.62,B=f===d?1:0;if(p===0)r(e,M,A,M+Math.sin(S)*.25,A-Math.cos(S)*.25,.03,0),e.g=.3;else if(p===1)g(e,w,k,S,0,0,0),v(e,.62,.78,.05),e.g=.07;else{let $=[[[0,0,.4,.26],[-.1,0,.1,.12],[.08,.04,.14,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[0,-.04,.2,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[.07,-.12,.1,.1]],[[0,.03,.44,.16],[-.12,-.08,.1,.1],[.12,-.08,.1,.1]]][d][p-2];g(e,w,k,S+(d===2&&p===4?Math.PI/4:0),$[0],$[1],.05),v(e,$[2],$[3],.05),e.g=p===2?.2+.8*B:.4+.6*B}}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=-1.5,f=.2,d=.4,p=-.35,S=1.4,M=.6,A=x(a,.12,.26),w=x(a,.44,.56),k=x(a,.56,.66),B=x(a,.72,.76),$=a>.1&&a<.2||a>.42&&a<.52;if(i===0)e.p.set(l,f+.1,0),v(e,.36,.4,.3),e.g=$?.9:.3;else if(i===1)e.p.set(l,f-.12,0),v(e,.56,.07,.36),e.g=.3;else if(i===2)e.p.set(l+($?.06*Math.sin(s*30):0),f-.2,.05),v(e,.09,.09,.09),e.g=.6;else if(i<7){let it=i>=5,tt=it?S:d,at=it?M:p,ft=i%2===0,bt=it?x(a,.64,.68):a>.26&&a<.4?.15:B;e.p.set(tt,ft?at+.42:at,0),v(e,ft?.24:.36,ft?.24:.56,.24),e.g=.2+.8*bt}else if(i<10){let it=i===7?A:i===8?w:k;if(it<=.01||it>=.99){e.k=.001;return}let tt=i===9?d:l,at=i===9?p+.4:f,ft=i===9?S:d,bt=i===9?M+.2:p+.3;e.p.set(tt+(ft-tt)*it,at+(bt-at)*it+.3*Math.sin(it*Math.PI),.15),v(e,.12,.12,.12),e.g=1}else if(i<18){if(!$){e.k=.001;return}let it=(i-10)/8*Math.PI*2,tt=.45+.35*(s*1.5%1);e.p.set(l+Math.cos(it)*tt,f+Math.sin(it)*tt,0),e.q.setFromAxisAngle(C.set(0,0,1),it+Math.PI/2),v(e,.14,.04,.04),e.g=.7}else if(i<20){if(B<=.01){e.k=.001;return}let it=d+.55,tt=p+.75,at=.15*B;i===18?r(e,it-at,tt,it-at*.3,tt-at*.8,.06,.1):r(e,it-at*.3,tt-at*.8,it+at*1.2,tt+at,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.75,0,-.75],f=[.7,.44,.18,-.08,-.34,-.6],d=[3,0,5,1,4,2];if(i<3)e.p.set(-1.6,l[i],0),v(e,.5,.5,.3),e.g=.15+.3*(a>.1&&a<.45&&Math.floor(a*20)%3===i?1:0);else if(i===3)e.p.set(.6,.05,-.05),v(e,1.75,1.85,.05),e.g=.05;else if(i<10){let p=i-4,S=x(a,.1+p*.05,.18+p*.05),M=x(a,.5,.64);if(S<=.01){e.k=.001;return}let A=d.indexOf(p),w=f[p],k=f[A],B=w+(k-w)*M,$=-1.6,it=l[p%3];e.p.set($+(.6-$)*S,it+(B-it)*S,.04+.2*Math.sin(S*Math.PI)),v(e,1.45*(.4+.6*S),.17,.05),e.g=A===0&&M>.5?1:.3}else if(i<13)e.p.set(-1.6+.12*(i-11),l[i-10]+.1,.17),v(e,.08,.08,.04),e.g=.6;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=new ke,r=(s,e,a,h)=>{s.k=e,s.h=a/.3/e,s.d=h/.16/e},x=(s,e,a,h,l,f,d)=>{s.p.set((e+h)/2,(a+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-a,h-e)),r(s,Math.hypot(h-e,l-a)+f,f,f)},g=(s,e,a)=>q(F((s-e)/(a-e))),i=(s,e,a,h,l,f,d)=>{let p=Math.cos(h),S=Math.sin(h);s.p.set(e+l*p-f*S,a+l*S+f*p,d),s.q.setFromAxisAngle(C.set(0,0,1),h)};return(s,e,a)=>{let h=e/12%1,l=1-q(F((h-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}let f=[.75,.45,.15,-.15,-.45,-.75],d=[[-1.6,1.1],[1.5,1],[-1.4,-1],[1.6,-.9],[-.2,1.3],[.2,-1.3]];if(s<12){let p=s%6,S=s>=6,M=g(h,.04+p*.03,.14+p*.03);if(M<=.01){a.k=.001;return}let A=S?-.95:0,w=d[p][0]+(A-d[p][0])*M,k=d[p][1]+(f[p]-d[p][1])*M;if(a.p.set(w,k,0),a.q.setFromAxisAngle(C.set(0,0,1),(1-M)*(p%2?.6:-.6)),S){let B=p===2?g(h,.72,.8):0;a.q.multiply(v.setFromAxisAngle(H.set(1,0,0),Math.PI*B)),r(a,.42,.22,.06),a.g=B>.5?1:.35}else r(a,1.3,.22,.05),a.g=.12}else if(s<18){let p=s-12,S=g(h,.3+p*.025,.34+p*.025);if(S<=.01){a.k=.001;return}a.p.set(.9,f[p],.05),r(a,.16*S,.16*S,.16),a.g=.5}else if(s<20){let p=g(h,.5,.56),S=h>.56&&h<.68;if(p<=.01){a.k=.001;return}a.p.set(1.55+(S?.04*Math.sin(e*28):0),s===18?.95:.76,0),r(a,s===18?.3*p:.44*p,s===18?.32:.06,.26),a.g=.3+.7*(S||h>.68?1:0)}else{a.k=.001;return}a.p.applyQuaternion(R),a.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=a>.2&&a<.26?1-(a-.2)/.06:0,f=x(a,.24,.3);if(i<6)i===0?(e.p.set(-1.35,0,0),v(e,.95,1.3,.04),e.g=.14):(e.p.set(-1.4+(i===1?0:.06),.42-(i-1)*.2,.03),v(e,i===1?.5:.7,.06,.02),e.g=.5);else if(i===6)e.p.set(.2,0,0),v(e,.82,1.5,.1),e.g=.1;else if(i===7)e.p.set(.2,.02,.06),v(e,.68,1.28,.02),e.g=.05+l;else if(i===8){if(f<=.01){e.k=.001;return}e.p.set(.2,.05,.08),v(e,.42*f,.58*f,.02),e.g=.35}else if(i<12){let d=i-9,p=x(a,.36+d*.08,.44+d*.08);if(p<=.01){e.k=.001;return}e.p.set(.2+(1.4-.2)*p,.05+(.5-d*.48-.05)*p,.1+.3*Math.sin(p*Math.PI)),v(e,.75*p,.26,.06),e.g=.6+.4*p}else if(i<14){let d=x(a,.66,.7);if(d<=.01){e.k=.001;return}let p=1.95,S=.95,M=.15*d;i===12?r(e,p-M,S,p-M*.3,S-M*.8,.06,.1):r(e,p-M*.3,S-M*.8,p+M*1.2,S+M,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/12%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<18){let l=Math.floor(i/6),f=i%6,d=Math.floor(s*7+i*5.3)%9===0;e.p.set(-1.75+f*.32+l*.08,-.45-l*.3,d?-.05:.02),v(e,.26,.24,.12),e.g=d?.55:.12}else if(i===18)e.p.set(-1,-.75,-.08),v(e,2.1,1.05,.06),e.g=.05;else if(i<28){let l=i-19,f=a*3%1;if(l===8){let p=q(F(f/.6));e.p.set(1+.9*p,-.7+8*.09+(-0-8*.09)*p+.4*Math.sin(p*Math.PI),0),v(e,.8,.05,.6),e.g=.3}else e.p.set(1,-.7+l*.09,0),v(e,.8,.05,.6),e.g=.12+.02*l}else if(i<31)e.p.set(1.9,-.7+(i-28)*.09,0),v(e,.8,.05,.6),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.8,.55],[.8,.55],[-.8,-.65],[.8,-.65]],f=Math.floor(a*4.4)%4,d=[[.8,1],[.42,1.15],[.8,1],[.8,1]];if(i<4)e.p.set(l[i][0],l[i][1],0),v(e,d[i][0],d[i][1],.04),e.g=.1;else if(i<16){let p=(i-4)%4,S=Math.floor((i-4)/4),M=f===p&&S===1,A=d[p][0]*.7;p===3&&S===2?(e.p.set(l[p][0]+.18,l[p][1]-.3,.04),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),v(e,.16,.16,.05),e.g=f===3?1:.4):p===2&&S===2?(e.p.set(l[p][0]+.22,l[p][1]-.3,.04),v(e,.14,.14,.05),e.g=f===2?1:.4):(e.p.set(l[p][0],l[p][1]+.25-S*.25,.03),v(e,A,.07,.02),e.g=M?1:.4)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.26,.32),f=x(a,.32,.42),d=x(a,.48,.58),p=x(a,.6,.68);if(i<5)if(i===0)e.p.set(-1.15,.15,0),v(e,.95,1.25,.04),e.g=.1;else{let S=.5-(i-1)*.24,M=i===2;e.p.set(-1.15,S,.03),v(e,.7,.09,.02),e.g=M?l>.5?1:.15+.6*(.5+.5*Math.sin(s*9)):.4}else if(i===5){let S=x(a,.18,.26)*(1-x(a,.34,.4));if(S<=.01){e.k=.001;return}e.p.set(-1.15+.6-.2*S,.26+.3*(1-S),.2),e.q.setFromAxisAngle(C.set(0,0,1),-.8),v(e,.5,.06,.06),e.g=.8}else if(i===6)e.p.set(0,-.85,0),v(e,.5,.3,.3),e.g=.15+.75*f;else if(i<9){let S=i===7?f:p;if(S<=.01||S>=.99){e.k=.001;return}let M=i===7?-1.15:0,A=i===7?.26:-.85,w=i===7?0:1.15,k=i===7?-.85:.26;e.p.set(M+(w-M)*S,A+(k-A)*S,.2),v(e,.11,.11,.11),e.g=1}else if(i<14){if(d<=.01){e.k=.001;return}let S=1.15+1.2*(1-d);i===9?(e.p.set(S,.15,0),v(e,.95,1.25,.04),e.g=.1):(e.p.set(S,.5-(i-10)*.24,.03),v(e,.7,.09,.02),e.g=i===11?.15+.85*p:.4)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.24),f=a>.24&&a<.3?1:0,d=-1.4,p=1.15;if(i===0)e.p.set(d,0,0),v(e,.8,.8,.5),e.g=.15;else if(i===1)e.p.set(d,.1,.26),v(e,.5,.08,.04),e.g=.9;else if(i===2)e.p.set(p,0,0),v(e,1.1,1.5,.5),e.g=.08;else if(i<6){let S=i-3,M=a>.3&&Math.floor((a-.3)*12)%3===S;e.p.set(p+.05,.4-S*.32,.26),v(e,.65,.12,.04),e.g=M?1:.25}else if(i===6)e.p.set(p-.56,-.2,0),v(e,.06,.24,.24),e.g=f?1:.3;else if(i<13){let S=i-6,M=d+.4+(p-.6-d-.4)*l,A=d+.4+(M-d-.4)*((S-1)/6),w=d+.4+(M-d-.4)*(S/6),k=B=>-.2-.35*Math.sin((B-d-.4)/(p-.6-d-.4)*Math.PI)*l;r(e,A,k(A),w,k(w),.06,0),e.g=.3}else if(i===13)e.p.set(d+.4+(p-.66-d-.4)*l,-.2,0),v(e,.16,.14,.14),e.g=.5;else if(i<17){if(a<.3){e.k=.001;return}let S=((a-.3)*3+(i-14)/3)%1,M=d+.4+(p-.6-d-.4)*S;e.p.set(M,-.2-.35*Math.sin(S*Math.PI),.08),v(e,.1,.1,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/12%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.22,.3),f=x(a,.34,.42),d=a>.46;if(i<5){if(x(a,.04+i*.03,.08+i*.03)<=.01){e.k=.001;return}e.p.set(-1.7,-.3+i*.12,0),v(e,.6,.06,.8),e.g=.2}else if(i===5){if(l<=.01){e.k=.001;return}r(e,-1.35,0,-1.35+.95*l,0,.06,0),e.g=.6}else if(i<8){if(f<=.01){e.k=.001;return}e.p.set(-.3,i===6?.25:-.25,0),v(e,.14,.42*f,.3),e.g=.5}else if(i<10){if(f<=.01){e.k=.001;return}let p=i===8;r(e,-.2,p?.12:-.12,-.2+2*f,p?.6:-.6,.05,-.05),e.g=p?.9:.2}else if(i<16){if(!d){e.k=.001;return}let p=i-10,S=((a-.46)*4+p/6)%1,M=p===0||p===3&&a<.7,A,w;if(S<.4)A=-1.35+1.15*S/.4,w=0;else{let k=(S-.4)/.6;A=-.2+2*k,w=(M?-.6:.6)*k}e.p.set(A,w,.1),v(e,.22,.16,.05),e.g=S>.4&&!M?1:.3}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.5,.62),f=x(a,.6,.66);if(i<5)i===0?(e.p.set(-1.2,0,0),v(e,.95,1.25,.05),e.g=.1+.5*f):i<4?(e.p.set(-1.25,.35-(i-1)*.25,.04),v(e,.6,.07,.02),e.g=.4+.6*f):(e.p.set(-.85,.48,.05),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),v(e,.14,.14,.05),e.g=.9);else if(i<8){let d=i-5,p=x(a,.08+d*.14,.24+d*.14);if(p<=.01||p>=.99){e.k=.001;return}e.p.set(-.6+2.3*p,.1*d-.1+.5*Math.sin(p*Math.PI),.1),e.q.setFromAxisAngle(C.set(0,0,1),.2*Math.sin(p*6)),v(e,.4,.26,.05),e.g=.45}else if(i===8){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(1.7-2.6*l,.2+.5*Math.sin(l*Math.PI),.1),e.q.setFromAxisAngle(J.set(0,1,0),s*6),v(e,.28,.28,.07),e.g=1}else if(i<11){if(f<=.01){e.k=.001;return}let d=-.55,p=-.45,S=.2*f;i===9?r(e,d-S,p,d-S*.3,p-S*.8,.07,.12):r(e,d-S*.3,p-S*.8,d+S*1.2,p+S,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.max(0,Math.sin(s*1.6))*.25*(Math.sin(s*.55)>-.2?1:0);if(i===0)e.p.set(-.9,-.4,0),v(e,1.1,.34,.6),e.g=.1;else if(i===1)e.p.set(-.9,-.1+l,.05),e.q.setFromAxisAngle(C.set(0,0,1),l*.6),v(e,1.15,.16,.24),e.g=.3+l;else if(i<4)e.p.set(-.9+(i===2?-.42:.42),-.16+l*(i===2?.6:1.4),.05),v(e,.22,.2,.28),e.g=.3;else if(i<14){let f=i-4,d=x(a,.05+f*.08,.09+f*.08);if(d<=.01){e.k=.001;return}e.p.set(1.1+(f%2?.04:-.03),-.55+f*.1+.6*(1-d),0),e.q.setFromAxisAngle(C.set(0,0,1),(f%3-1)*.06),v(e,.85,.06,.62),e.g=.12+.03*f}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F((a-.08)/.5),f=x(a,.64,.72),d=x(a,.72,.78),p=[-1.4,-.45,.5,1.45],S=M=>(l*4>M+.3?1:0)*(1-d);if(i===0)e.p.set(0,0,-.05),v(e,3.3,.04,.04),e.g=.25;else if(i===1)e.p.set(p[0],0,0),v(e,.16,.16,.16),e.g=.2+.8*S(0);else if(i===2)e.p.set(p[1],0,0),v(e,.26,.26,.26),e.g=.2+.8*S(1);else if(i<5)e.p.set(p[2]+(i===4?.12:0),i===4?.1:0,i===4?.06:0),v(e,i===4?.22:.44,i===4?.28:.3,.06),e.g=(i===4?.3:.15)+.7*S(2);else if(i<7)e.p.set(p[3],i===5?.02:.42,0),v(e,i===5?.34:.24,i===5?.52:.24,.24),e.g=.2+.8*S(3);else if(i===7){if(l<=0||l>=1||d>0){e.k=.001;return}e.p.set(-1.6+3.2*l,0,.12),v(e,.1,.1,.1),e.g=1}else if(i===8){if(f<=.01){e.k=.001;return}e.p.set(0,1.2-1.05*f,.1),e.q.setFromAxisAngle(J.set(0,1,0),s*5),v(e,.26,.26,.07),e.g=1}else if(i<11){if(d<=.01){e.k=.001;return}let M=0,A=.55,w=.2*d;i===9?r(e,M-w,A,M-w*.3,A-w*.8,.07,.12):r(e,M-w*.3,A-w*.8,M+w*1.2,A+w,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F((a-.05)/.5),f=Math.exp(-l*4),d=.55,p=a<.05?0:d+(0-d)*f*Math.cos(l*14),S=x(a,.5,.58);if(i<9){let M=Math.PI-(i+.5)/9*Math.PI,A=1.15;e.p.set(Math.cos(M)*A,-.4+Math.sin(M)*A,0),e.q.setFromAxisAngle(C.set(0,0,1),M+Math.PI/2),v(e,.34,.12+.03*i,.12),e.g=.1+.04*i+(i===Math.round(d*9-.5)?.8*S:0)}else if(i===9){let M=Math.PI-p*Math.PI;r(e,0,-.4,Math.cos(M)*.95,-.4+Math.sin(M)*.95,.06,.08),e.g=.9}else if(i===10)e.p.set(0,-.4,.1),v(e,.22,.22,.2),e.g=.6;else if(i===11)e.p.set(0,-.55,0),v(e,2.7,.06,.3),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/11%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.7,0,-.7],f=[4,3,2],d=x(a,.55,.68);if(i<3)e.p.set(-.15,l[i]-.22,0),v(e,2.3,.05,.4),e.g=.2;else if(i<6)e.p.set(-1.5,l[i-3],0),v(e,.18,.36,.1),e.g=.2+.35*(i-3);else if(i<15){let p=i-6,S=0;for(;p>=f[S];)p-=f[S],S++;let M=x(a,.06+(i-6)*.035,.12+(i-6)*.035);if(M<=.01){e.k=.001;return}let A=-1+p*.42,w=l[S],k=0;A=A+2.5*(1-M);let B=S===1&&p===1;B&&(A+=(1.65-A)*d,w+=.35*Math.sin(d*Math.PI)-0*d,k=.2*d),e.p.set(A,w,k),v(e,.3,.4,.05),e.g=B?.3+.7*d:.15+.12*S}else if(i===15){let p=x(a,.72,.78);if(p<=.01){e.k=.001;return}e.p.set(-1,l[2]+.38+.05*Math.sin(s*4),.05),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),v(e,.13*p,.13*p,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/12%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.95,.55],[.95,.55],[-.95,-.6],[.95,-.6]],f=x(a,.04,.16),d=M=>x(a,.22+M*.05,.27+M*.05),p=x(a,.42,.52),S=x(a,.6,.66);if(i<4){let M=(i-1.5)*.28*f;g(e,l[0][0],l[0][1]-.5,M,0,.5,i*.02),v(e,.5,.66,.04),e.g=.12+.05*i}else if(i===4)e.p.set(l[1][0],l[1][1],0),v(e,1,.75,.05),e.g=.1;else if(i<8){let M=i-5,A=d(M);if(A<=.01){e.k=.001;return}let w=.7*A;e.p.set(l[1][0]-.35+w/2,l[1][1]+.2-M*.2,.04),v(e,w,.07,.02),e.g=.6}else if(i<10){let M=i===8,A=l[2][0]+(M?-.45-.2*(1-p):.45+.2*(1-p));e.p.set(A,l[2][1],0),v(e,.5,.5,.3),e.g=.15+.4*p}else if(i<12){let M=i===10,A=l[2][0]+(M?-.13-.2*(1-p):.13+.2*(1-p));e.p.set(A,l[2][1]+(M?.06:-.06),0),v(e,.3,.08,.12),e.g=p>.95?1:.4}else if(i===12)e.p.set(l[3][0]-.3,l[3][1]-.2,0),v(e,.5,.18,.3),e.g=.15;else if(i===13){let M=.7-1.4*S;g(e,l[3][0]-.3,l[3][1]-.12,M,0,.3,.05),v(e,.07,.6,.07),e.g=.3+.7*S}else if(i<16){if(S<.99){e.k=.001;return}let M=((a-.66)*4+(i-14)*.5)%1;e.p.set(l[3][0]+.1+.8*M,l[3][1]+.4*Math.sin(M*Math.PI),.1),v(e,.3,.2,.04),e.g=.7*(1-M)+.2}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.42,.14,-.14,-.42],f=x(a,.62,.7),d=x(a,.7,.76);if(i===0)e.p.set(-.35,0,-.04),v(e,2.3,1.45,.06),e.g=.06;else if(i===1)e.p.set(-1.15,.12,0),v(e,.42,.5,.04),e.g=.3;else if(i<26){let p=i-2,S=Math.floor(p/6),M=p%6,A=x(a,.14+S*.1,.2+S*.1),w=-.7+M*.24+0,k=.17*(1-A)+.09*A,B=.1*(1-A)+.09*A;e.p.set(w,l[S],.03),v(e,k,B,.04+.04*A),e.g=A>.5?.25:.55}else if(i===26){if(f<=.01){e.k=.001;return}e.p.set(1.25,-.25+.6*(1-f),.1),v(e,.55,.45,.3),e.g=.6+.4*d}else if(i<30){if(f<=.01){e.k=.001;return}let p=-.25+.6*(1-f)+.22,S=.16*(1-d),M=1.25,A=p+.32+S;i===27?r(e,M-.17,p+0+S*.3,M-.17,A,.07,.1):i===28?r(e,M+.17,p+S,M+.17,A,.07,.1):r(e,M-.17,A,M+.17,A,.07,.1),e.g=.6+.4*d}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.2,.5);if(i<2)e.p.set(i?1.3:-1.3,-.35,0),v(e,.75,.9,.5),e.g=i?.15:.1+.3*l;else if(i===2)e.p.set(0,-.83,0),v(e,3.5,.06,.6),e.g=.2;else if(i===3)e.p.set(1.3,.25,.27),v(e,.42,.2,.04),e.g=.6;else if(i<7){let f=1.3-2.6*l,d=.5+.35*Math.sin(l*Math.PI),p=i-4;p===0?(e.p.set(f-.22,d,.1),v(e,.26,.26,.08)):p===1?(e.p.set(f+.1,d,.1),v(e,.48,.07,.07)):(e.p.set(f+.28,d-.09,.1),v(e,.07,.14,.07)),e.g=l>.98?1:.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=(f,d)=>[Math.cos(f)*d,-.25+Math.sin(f)*d*.38,Math.sin(f)*d*.7];if(i<12){let f=i/12*Math.PI*2+s*.15,d=(i+1)/12*Math.PI*2+s*.15,p=l(f,.95),S=l(d,.95);r(e,p[0],p[1],S[0],S[1],.07,(p[2]+S[2])/2),e.g=.3}else if(i<18){let f=i-12,d=f/6*Math.PI*2+s*.15,p=l(d,1.45),S=Math.floor(a*6.6)%6===f;e.p.set(p[0],p[1]+.12,p[2]),v(e,.3,.42,.3),e.g=S?1:.3}else if(i===18)e.p.set(0,-.25,0),v(e,.22,.22,.22),e.g=.9;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=a*2%1,f=1.8-1.45*x(l,0,.4)+1.3*x(l,.45,.72),d=l>.38&&l<.5;if(i<3){if(l>.8){e.k=.001;return}i===0?(e.p.set(f,.1,0),v(e,.52,.34,.05),e.g=.25):(r(e,f+(i===1?-.24:.24),.25,f,.08,.04,.04),e.g=.5)}else if(i===3)e.p.set(.12,.1,0),v(e,.1,1.3,.4),e.g=d?1:.45;else if(i===4)e.p.set(-1.25,0,0),v(e,.95,1.2,.06),e.g=.08;else if(i<10){let p=i-5,S=.7*x(a,.05+p*.12,.13+p*.12);if(S<=.01){e.k=.001;return}e.p.set(-1.6+S/2,.4-p*.2,.04),v(e,S,.06,.02),e.g=.55}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.45),f=x(a,.55,.85);if(i<2)r(e,i?.32:-.32,-1.05,i?.32:-.32,.75,.06,0),e.g=.25;else if(i<6){let d=-.8+(i-2)*.45;r(e,-.32,d,.32,d,.05,0),e.g=.2}else if(i===6)e.p.set(0,1.05,0),v(e,.8,.38,.4),e.g=.15+.85*(l>.98?1:0);else if(i<9){if(l<=.01||l>=.99){e.k=.001;return}let d=-1+1.75*l;i===7?(e.p.set(0,d,.2),v(e,.34,.24,.06)):(e.p.set(-.1,d-.15,.2),v(e,.08,.08,.06)),e.g=.55}else if(i<11){if(f<=.01||f>=.99){e.k=.001;return}let d=.85-1.85*f;i===9?(e.p.set(.9,d,.2),v(e,.34,.24,.06)):(e.p.set(1,d-.15,.2),v(e,.08,.08,.06)),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=p=>x(a,.15+p*.1,.2+p*.1),f=x(a,.5,.56),d=x(a,.6,.7)*(1-x(a,.84,.92));if(i<3)i===0?r(e,-.65,-.85,-.65,.85,.08,0):i===1?r(e,.6,-.85,.6,.85,.08,0):r(e,-.65,.85,.6,.85,.08,0),e.g=.3;else if(i===3){let p=-1.1*d;e.p.set(-.62+.6*Math.cos(p),-.02,-.6*Math.sin(p)),e.q.setFromAxisAngle(J.set(0,1,0),p),v(e,1.2,1.62,.07),e.g=.08}else if(i<6)e.p.set(.42,i===4?.22:-.22,.1+(1-d)*0),v(e,.16,.2,.12),e.g=i===4?1:.3+.7*f;else if(i===6)e.p.set(1.55,-.05,0),v(e,.5,.88,.07),e.g=.1;else if(i<10){let p=i-7,S=l(p);e.p.set(1.43+p*.12,.05,.05),v(e,.08,.08,.04),e.g=.2+.8*S}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.9,1.2],[1.9,1.1],[-1.8,-1.2],[1.9,-1.1]],f=[[-.8,.9],[.8,.9],[-.8,-.9],[.8,-.9]];if(i===0)e.p.set(0,0,-.05),v(e,1.5,1.85,.05),e.g=.07;else if(i===1)e.p.set(0,-.6,.05),v(e,.22,.22,.22),e.g=1;else if(i<6){let d=i-2,p=1.05*x(a,.1+d*.1,.18+d*.1);if(p<=.01){e.k=.001;return}e.p.set(0,.6-d*.27,.04),v(e,p,.12,.03),e.g=.55}else if(i<10){let d=i-6,p=(a*1.5+d/4)%1,S=p<.5?q(p*2):q((1-p)*2);e.p.set(l[d][0]+(f[d][0]-l[d][0])*S,l[d][1]+(f[d][1]-l[d][1])*S,.05),v(e,.14,.14,.14),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.25,.45),f=x(a,.55,.68),d=a<.5&&Math.sin(s*10)>0;if(i<8){let p=i<4?i:i+1,S=Math.floor(p/3),M=p%3;e.p.set(-1.4+M*.46,.4-S*.46,0),v(e,.42,.42,.12),e.g=.18}else if(i===8)e.p.set(-.94,.95,0),v(e,.2,.2,.2),e.g=d?1:.2;else if(i===9){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(-.7+2*l,.3+.4*Math.sin(l*Math.PI),.15),v(e,.36,.24,.05),e.g=.6}else if(i<12)e.p.set(1.45,i===10?.58:.1,0),v(e,i===10?.26:.38,i===10?.26:.6,.26),e.g=.25+.5*(l>.98?1:0);else if(i===12){if(f<=.01){e.k=.001;return}e.p.set(-.94,-.06-1*(1-f),.02),v(e,.42,.42,.14),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.5),f=x(a,.5,.6),d=a>.6&&a<.75?1:0;if(i===0)e.p.set(.45,-.55,0),v(e,1.3,.85,.8),e.g=.12+.6*d;else if(i===1)e.p.set(.45,-.12,0),v(e,.6,.03,.08),e.g=0;else if(i<4){if(f>=.99){e.k=.001;return}let p=-1.6+2.05*l,S=0+.8*Math.sin(l*Math.PI*.5)+.05*(l>=1?1:0)-.9*f;e.p.set(p,S,0),e.q.setFromAxisAngle(C.set(0,0,1),l>=1?Math.PI/2:0),i===2?(v(e,.5,.34,.05),e.g=.3):(e.p.z=.05,v(e,.1,.1,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],f=a*5,d=Math.floor(f)%4,p=f%1,S=q(F((p-.8)/.2)),M=l[d]+(l[(d+1)%4]-l[d])*S;if(i<4)e.p.set(l[i],.25,0),v(e,.72,.36,.14),e.g=Math.abs(M-l[i])<.2?.55:.15;else if(i<8){let A=i-4,w=.44,k=.27;A===0?r(e,M-w,.25+k,M+w,.25+k,.05,.08):A===1?r(e,M-w,.25-k,M+w,.25-k,.05,.08):A===2?r(e,M-w,.25-k,M-w,.25+k,.05,.08):r(e,M+w,.25-k,M+w,.25+k,.05,.08),e.g=1}else if(i===8)e.p.set(-.9,-.6,p>.75?-.06:0),v(e,.8,.38,.18),e.g=p>.75?.6:.2;else if(i===9)r(e,-1.1,-.6,-.72,-.6,.05,.12),e.g=.7;else if(i===10)r(e,-.72,-.72,-.72,-.48,.05,.12),e.g=.7;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)r(e,-2,-.55,2,-.55,.05,0),e.g=.2;else if(i<4)i===1?r(e,-.05,-.55,-.05,.75,.08,0):i===2?r(e,.65,-.55,.65,.75,.08,0):r(e,-.05,.75,.65,.75,.08,0),e.g=.4;else if(i<16){let l=(i-4)%4,f=Math.floor((i-4)/4),d=(a*1.1+l/4)%1,p=-2+4*d,S=p>.75;if(f===0)e.p.set(p,-.15,0),v(e,.42,.62,.04),e.g=S?.85:.15;else{if(!S){e.k=.001;return}let M=p,A=.45,w=.12;f===1?r(e,M-w,A,M-w*.3,A-w*.8,.05,.05):r(e,M-w*.3,A-w*.8,M+w*1.2,A+w,.05,.05),e.g=1}}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.45,.6);if(i<2){if(!(i===0?a<.25||a>.7:a>.2&&a<.45)){e.k=.001;return}e.p.set(i?1.35:-1.35,i?.6:.85,0),v(e,.6,.36,.08),e.g=i?.6:.3}else if(i<6){let f=i-2,d=f===2;e.p.set(d?.4*(1-l):0,-.95+f*.42,0),e.q.setFromAxisAngle(C.set(0,0,1),d?.25*(1-l):0),v(e,.62,.38,.4),e.g=d&&l>.95?1:.2}else if(i===6)e.p.set(.98-.25*l,-.11,0),v(e,.5,.12,.12),e.g=.5;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=a*1.6%1,f=1.9-.95*x(l,0,.4)+1*x(l,.45,.7),d=l>.38&&l<.48;if(i===0)e.p.set(-.3,0,-.03),v(e,1.7,1.05,.06),e.g=.06;else if(i<16){let p=i-1,S=Math.floor(p/5),M=p%5;e.p.set(-.85+M*.24,.27-S*.27,.03),v(e,.16,.14,.04),e.g=.75}else if(i===16)e.p.set(.35,.3,.05),v(e,.2,.18,.12),e.g=d?1:.55;else if(i<19){if(l>.8){e.k=.001;return}i===17?(e.p.set(f,0,.12),v(e,.6,.3,.06)):(e.p.set(f+.2,-.2,.12),v(e,.1,.12,.06)),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=-1.25+6*.27,f=-.4,d=x(a,.2,.4)*(1-x(a,.85,.92));if(i<2)e.p.set(0,i?-.4:.4,-.03),v(e,3,.4,.04),e.g=.07;else if(i<22){let p=i-2,S=Math.floor(p/10),M=p%10,A=S===1&&M===6;e.p.set(-1.25+M*.27,S?-.4+(A?.04:0):.4,.02),v(e,.17,A?.26:.18,.04),e.g=A?a>.4&&Math.sin(s*8)>0?1:.6:.4}else if(i<30){if(d<=.01){e.k=.001;return}let p=l+1.2*(1-d),S=f,M=i-22,A=M/8*Math.PI*2,w=(M+1)/8*Math.PI*2;r(e,p+Math.cos(A)*.3,S+Math.sin(A)*.3,p+Math.cos(w)*.3,S+Math.sin(w)*.3,.05,.12),e.g=.9}else if(i===30){if(d<=.01){e.k=.001;return}let p=l+1.2*(1-d);r(e,p+.22,f-.22,p+.55,f-.6,.08,.12),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.4),f=l>.98,d=-.7,p=.15;if(i<8){let S=i/8*Math.PI*2+Math.PI/8,M=(i+1)/8*Math.PI*2+Math.PI/8;r(e,d+Math.cos(S)*.85,p+Math.sin(S)*.85,d+Math.cos(M)*.85,p+Math.sin(M)*.85,.1,.02),e.g=f?1:.35}else if(i<10)e.p.set(d,p,0),e.q.setFromAxisAngle(C.set(0,0,1),i===8?0:Math.PI/4),v(e,1.15,1.15,.06),e.g=.1;else if(i===10)e.p.set(d,p,.06),v(e,.8,.14,.04),e.g=f?.9:.3;else if(i===11)r(e,d,p-.85,d,-1.2,.08,-.05),e.g=.2;else if(i===12){let S=2-1.55*l;e.p.set(S,-.95,.1),e.q.setFromAxisAngle(C.set(0,0,1),(1-l)*9),v(e,.34,.34,.08),e.g=1}else if(i===13)r(e,-1.6,-1.15,2.2,-1.15,.04,0),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.25),f=-1.4+3*.5,d=-.7+2*.45;if(i<20){let p=Math.floor(i/5),S=i%5,M=S===3&&p===2;e.p.set(-1.4+S*.5,-.7+p*.45,0),v(e,.42,.38,.05),e.g=M&&l>.98?1:.12}else if(i<22){let p=d+.3+1.6*(1-l);i===20?(e.p.set(f,p+.32,.15),v(e,.2,.2,.2)):r(e,f,p,f,p+.26,.04,.15),e.g=.9}else if(i<25){let p=i-22,S=x(a,.35+p*.08,.4+p*.08);e.p.set(1.3,-.6+p*.32,0),v(e,.3+p*.14,.18,.2),e.g=.15+.75*S}else if(i===25){let p=x(a,.62,.7);if(p<=.01){e.k=.001;return}e.p.set(1.45,.75,0),v(e,.6*p,.38,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=1.75*x(a,.15,.35)*(1-x(a,.58,.78)),f=l>1.7;if(i<12){let d=Math.floor(i/4),p=i%4;e.p.set(.35+p*.5+d%2*.25,-.45+d*.32,0),v(e,.46,.28,.4),e.g=i===5&&f?1:.15}else if(i===12){if(l<=.02){e.k=.001;return}r(e,-1.85,-.13,-1.85+l,-.13,.05,0),e.g=.45}else if(i===13)e.p.set(-1.95,-.13,0),v(e,.3,.3,.3),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.3,0,1.3],f=x(a,.15,.3),d=x(a,.4,.55),p=x(a,.6,.66);if(i===0)r(e,-1.8,-.45,1.8,-.45,.05,0),e.g=.2;else if(i<4){let S=i-1,M=S===0?1:S===1?f>.98?1:0:d>.98?1:0;e.p.set(l[S],-.62,0),v(e,.64,.28,.4),e.g=.15+.85*M}else if(i===4){let S=l[0]+1.3*f+1.3*d;e.p.set(S,0,.05),v(e,.48,.6,.05),e.g=.3}else if(i<7){if(p<=.01){e.k=.001;return}let S=.2*p;i===5?r(e,1.3-S,.75,1.3-S*.3,.75-S*.8,.07,.12):r(e,1.3-S*.3,.75-S*.8,1.3+S*1.2,.75+S,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=a*1.5%1,f=-.95+1.9*(l<.5?q(l*2):q((1-l)*2));if(i<2)e.p.set(i?1.35:-1.35,0,0),v(e,.7,.9,.6),e.g=.15+.4*(Math.abs(f-(i?.95:-.95))<.05?1:0);else if(i<4)r(e,-1,i===2?.17:-.17,1,i===2?.17:-.17,.05,0),e.g=.35;else if(i<9){let d=-.8+(i-4)*.4;e.p.set(d,0,0),v(e,.04,.4,.4),e.g=.2}else if(i===9)e.p.set(f,0,.02),v(e,.42,.18,.18),e.g=.3;else if(i===10)e.p.set(f,0,.02),v(e,.08,.2,.2),e.g=1;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.3,.5),f=[0,2,5];if(i===0)e.p.set(0,0,-.03),v(e,1.7,2.1,.05),e.g=.07;else if(i<9){let d=i-1,p=f.includes(d),S=p?1.3:1.3*(1-l);if(S<=.02){e.k=.001;return}e.p.set(0,.84-d*.24,.03),v(e,S,.13,.03),e.g=p?.35+.65*l:.3}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.55,-.5],[-.5,.05],[.5,-.35],[1.55,.2]],f=F((a-.05)/.6)*3,d=Math.min(2,Math.floor(f)),p=f-d;if(i<3)r(e,l[i][0],l[i][1],l[i+1][0],l[i+1][1],.06,0),e.g=.3;else if(i<7){let S=i-3;e.p.set(l[S][0],l[S][1],0),v(e,.26,.26,.26),e.g=f>=S?.9:.2}else if(i===7)r(e,-.5,.05,-.5,1.1,.04,-.05),e.g=.1;else if(i===8)e.p.set(-.5,.65,.05),v(e,.55,.1,.14),e.g=1;else if(i===9){if(a>.7){e.k=.001;return}let S=l[d],M=l[d+1];e.p.set(S[0]+(M[0]-S[0])*p,S[1]+(M[1]-S[1])*p+.25,.1),v(e,.16,.16,.16),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.45,.75],[1.45,.75],[-1.45,-.75],[1.45,-.75]],f=Math.floor(a*4.4)%4,d=a*4.4%1;if(i===0)e.p.set(0,0,0),v(e,.6,.6,.6),e.g=.35;else if(i<5){let p=i-1;r(e,0,0,l[p][0]*.82,l[p][1]*.82,.04,-.05),e.g=p===f?.5:.12}else if(i<9){let p=i-5;e.p.set(l[p][0],l[p][1],0),v(e,.42,.42,.3),e.g=p===f&&d>.5?1:.15}else if(i===9){let p=q(F(d/.5));e.p.set(l[f][0]*p,l[f][1]*p,.1),v(e,.12,.12,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.05,.55),f=x(a,.55,.65),d=a>.62&&a<.72?1:0;if(i<13){let p=-1.7+i*.25;r(e,p,-.1,p,i%3?0:.08,.03,0),e.g=.25}else if(i===13)r(e,-1.75,-.1,1.3,-.1,.04,0),e.g=.2;else if(i===14)e.p.set(1.55,-.8,0),v(e,.7,.6,.6),e.g=.12;else if(i===15)e.p.set(1.55,-.48,0),v(e,.76,.06,.66),e.g=.2+.8*d;else if(i===16){if(f>=.99){e.k=.001;return}e.p.set(-1.6+3.15*l,.3-1*f,0),v(e,.42*(1-.5*f),.5*(1-.5*f),.04),e.g=.4}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(a*4.4)%4,f=[[.6,.35],[1.3,.35],[.6,-.35],[1.3,-.35]];if(i===0)e.p.set(-.9,0,-.03),v(e,1.05,1.35,.05),e.g=.07;else if(i<5){let d=i-1;e.p.set(-.9,.42-d*.28,.03),v(e,.75,.1,.03),e.g=d===l?1:.35}else if(i<9){let d=i-5;e.p.set(f[d][0],f[d][1],d===l?-.08:0),v(e,.56,.5,.2),e.g=d===l?1:.15}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.4,.6)*(1-x(a,.8,.88));if(i<4)i===0?r(e,-1.3,.85,.9,.85,.06,0):i===1?r(e,-1.3,-.85,.9,-.85,.06,0):r(e,i===2?-1.3:.9,-.85,i===2?-1.3:.9,.85,.06,0),e.g=.3;else if(i===4)e.p.set(-.2,.68,0),v(e,2.2,.28,.04),e.g=.12;else if(i<10){let f=i-5,d=x(a,.05+f*.06,.15+f*.06);if(d<=.01){e.k=.001;return}e.p.set(-.95+f*.33,.6-1.25*d,0),e.q.setFromAxisAngle(C.set(0,0,1),(1-d)*3),v(e,.16,.16,.16),e.g=.6}else if(i===10)e.p.set(1.75,.2,0),v(e,.3,.3,.3),e.g=.1;else if(i===11){if(l<=.01){e.k=.001;return}r(e,1.6,.2,1.6-.62*l,.2,.04,0),e.g=.1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<4)e.p.set(-.1,.6-i*.4,0),v(e,1.7,.14,.04),e.g=i===3?.5:.25;else if(i<8)e.p.set(-1.2,.6-(i-4)*.4,0),v(e,.22,.22,.1),e.g=.15;else if(i<11){let l=i-8,f=x(a,.1+l*.12,.18+l*.12);if(f<=.01){e.k=.001;return}let d=.6-l*.4;r(e,-1.35,d,-1.35+2.4*f,d,.05,.06),e.g=.35}else if(i<13){let l=x(a,.5,.56);if(l<=.01){e.k=.001;return}let f=.14*l;i===11?r(e,-1.2-f,-.6,-1.2-f*.3,-.6-f*.8,.07,.12):r(e,-1.2-f*.3,-.6-f*.8,-1.2+f*1.2,-.6+f,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.3,.7),f=-1.5+3.1*l,d=x(a,.82,.9);if(i===0)e.p.set(0,-.5,0),v(e,3.1,.08,.9),e.g=.2;else if(i===1){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(f,-.2,0),v(e,.08,.5,.9),e.g=.9}else if(i<8){let p=i-2,S=-1.1+p*.42,M=Math.max(S,f+.14),A=-.36;if(a>.8?(M=S,A=-.36+1.2*(1-d)):M>1.55&&(A-=(M-1.55)*3),A<-1.4){e.k=.001;return}e.p.set(Math.min(M,1.9),A,0),v(e,.2,.2,.2),e.g=.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.3,.45);if(i<4)i===0?r(e,-1.2,.8,1,.8,.09,0):i===1?r(e,-1.2,-.8,1,-.8,.09,0):r(e,i===2?-1.2:1,-.8,i===2?-1.2:1,.8,.09,0),e.g=.35;else if(i===4)e.p.set(-.1,0,-.04),v(e,2.1,1.5,.04),e.g=.06;else if(i<7)i===5?r(e,-1,-.65,-.3,.2,.07,.02):r(e,-.3,.2,.6,-.65,.07,.02),e.g=.4;else if(i===7)e.p.set(.55,.4,.02),v(e,.22,.22,.05),e.g=.6;else if(i===8){if(l<=.01){e.k=.001;return}e.p.set(1+.6*(1-l),-.8-.5*(1-l),.12+.4*(1-l)),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+(1-l)*4),v(e,.36,.36,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.15,.6),f=.14*Math.sin(s*2.2)*(1-l),d=-f*4;if(i===0)g(e,0,0,f,0,0,0),v(e,3,.42,.42),e.g=.12;else if(i===1)g(e,0,0,f,0,0,.22),v(e,.9,.22,.04),e.g=.05;else if(i<4)g(e,0,0,f,i===2?-.16:.16,0,.23),v(e,.03,.24,.04),e.g=.5;else if(i===4)g(e,0,0,f,F(d,-.36,.36),0,.25),v(e,.18,.15,.04),e.g=.4+.6*l;else if(i<7)g(e,0,0,f,i===5?-1.1:1.1,0,.22),v(e,.24,.24,.04),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=a*2%1,f=l<.3?-.7*q(l/.3):-.7+.7*q(F((l-.3)/.12)),d=l>.42&&l<.7?(l-.42)/.28:-1,p=1.2,S=.25,M=.7+f;if(i===0)e.p.set(-.3,-.75,0),v(e,.9,.3,.7),e.g=d>=0&&d<.2?1:.25;else if(i===1){let A=p-Math.cos(M)*1.35,w=S-Math.sin(M)*1.35;r(e,p,S,A,w,.08,.05),e.g=.35}else if(i===2){let A=p-Math.cos(M)*1.45,w=S-Math.sin(M)*1.45;e.p.set(A,w,.05),e.q.setFromAxisAngle(C.set(0,0,1),M),v(e,.3,.6,.3),e.g=.5}else if(i<14){if(d<0){e.k=.001;return}let A=i-3,w=A/11*Math.PI*2,k=.5+1.1*d;e.p.set(-.3+Math.cos(w)*k,-.75+Math.sin(w)*k*.35,Math.sin(w)*k*.5),v(e,.12,.05,.05),e.g=1-d*.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.2,.45),f=x(a,.45,.6);if(i<5){let d=i-f;if(i===0&&f>.98){e.k=.001;return}e.p.set(-.2+d*.12,-.55+d*.16,d*.05),v(e,1.3,.05,1),e.g=.1+.05*i}else if(i===5){if(l<=.01){e.k=.001;return}let d=5-f;e.p.set(-.2+d*.12+1.8*(1-l),-.55+d*.16+.5*Math.sin((1-l)*Math.PI),d*.05),v(e,1.3,.05,1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(a*3.3)%3,f=[-1.25,0,1.25];if(i<3)e.p.set(f[i],0,-.06),v(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<7){let d=i-3,p=f[0],S=d<2?-1:1,M=d%2===0;r(e,p+S*.35,0,p+S*.15,M?.22:-.22,.06,.04),e.g=l===0?1:.35}else if(i<12){let d=i-7,p=d/5*Math.PI*2;e.p.set(f[1]+Math.cos(p)*.3,Math.sin(p)*.3,.04),v(e,.14,.14,.08),e.g=l===1?1:.35}else if(i<15){let d=i-12,p=.2+d*.18+(l===2?.08*Math.sin(s*4+d):0);e.p.set(f[2]-.25+d*.25,-.35+p/2,.04),v(e,.16,p,.1),e.g=l===2?1:.35}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(a*3.3)%3,f=[-1.25,0,1.25];if(i<3)e.p.set(f[i],0,-.06),v(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<6){let d=i-3;e.p.set(f[0],.25-d*.25,.04),v(e,.62,.18,.2),e.g=.25}else if(i<9){let d=i-6,p=l===0&&Math.sin(s*7+d*2)>0;e.p.set(f[0]+.2,.25-d*.25,.16),v(e,.06,.06,.04),e.g=p?1:.3}else if(i<13){let d=i-9,p=[[-.3,.3],[.3,.3],[.3,0],[0,-.35],[-.3,0],[-.3,.3]],S=p[d],M=p[d+1];r(e,f[1]+S[0],S[1],f[1]+M[0],M[1],.07,.04),e.g=l===1?1:.35}else if(i<21){let d=i-13,p=d/8*Math.PI*2+(l===2?s*1.5:0);g(e,f[2],0,p,.3,0,.04),v(e,.14,.12,.1),e.g=l===2?1:.35}else if(i===21)e.p.set(f[2],0,.04),v(e,.38,.38,.1),e.g=l===2?.6:.25;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)e.p.set(-.4,-.1,-.05),v(e,1.3,1.9,.5),e.g=.08;else if(i<13){let l=i-1,f=Math.floor(l/3),d=l%3,p=Math.floor(s*1.3+l*2.7)%4===0;e.p.set(-.75+d*.35,.55-f*.38,.22),v(e,.22,.24,.04),e.g=p?1:.2}else if(i===13)e.p.set(-.4,-.88,.22),v(e,.3,.34,.04),e.g=.4;else if(i===14)r(e,-.4,.85,-.4,1.35,.04,0),e.g=.4;else if(i===15)e.p.set(-.25,1.24+.02*Math.sin(s*3),0),e.q.setFromAxisAngle(J.set(0,1,0),.3*Math.sin(s*3)),v(e,.3,.18,.03),e.g=.8;else if(i===16){let l=x(a,.3,.45);e.p.set(1.2,.1,0),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+l*Math.PI/2),v(e,.6,.6,.12),e.g=.2+.8*l}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.35,.45],[-.2,.75],[.1,.82],[.35,.62],[.32,.35],[.05,.15],[0,-.15]];if(i<6)r(e,l[i][0]-.9,l[i][1],l[i+1][0]-.9,l[i+1][1],.11,0),e.g=.55;else if(i===6)e.p.set(-.9,-.5,0),v(e,.18,.18,.18),e.g=.5+.5*Math.sin(s*3);else if(i<9){let f=i===7?-1:1;e.p.set(1+f*.38,-.25,0),e.q.setFromAxisAngle(C.set(0,0,1),f*.18),v(e,.75,.06,.95),e.g=.2}else if(i<13){let f=i-9,d=f<2?-1:1;e.p.set(1+d*.38,-.15-.002,-.2+f%2*.3),e.q.setFromAxisAngle(C.set(0,0,1),d*.18),v(e,.5,.03,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.25,.5),f=x(a,.85,.93);if(i<5){let d=i,p=d===3,S=p?l*(1-f):0,M=-.8+d*.62,A=-.2,w=0;p?(M=M+(-.8-.62-M)*S,A+=.7*Math.sin(S*Math.PI),w=.3*S):d<3&&(M+=.62*l*(1-f)),e.p.set(M,A,w),v(e,.5,.66,.06),e.g=p?.5:.15}else if(i<7){let d=l*(1-f),p=-.8+3*.62+(-.8-.62-(-.8+3*.62))*d,S=-.2+.7*Math.sin(d*Math.PI);i===5?r(e,p+.18,S+.3,p+.18,S+.72,.04,.35*d+.05):(e.p.set(p+.32,S+.62,.35*d+.05),v(e,.26,.17,.03)),e.g=1}else if(i===7)r(e,-1.6,-.6,2,-.6,.04,0),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],f=F((a-.05)/.7)*3,d=p=>f>=p?1:0;if(i<4)e.p.set(l[i],-.45,0),v(e,.62,.62,.2),e.g=.1+.25*d(i);else if(i===4)e.p.set(l[0],-.45,.12),v(e,.14,.14,.08),e.g=.3+.7*d(0);else if(i<12){let p=i-5,S=p/7*Math.PI*2,M=(p+1)/7*Math.PI*2;r(e,l[1]+Math.cos(S)*.17,-.45+Math.sin(S)*.17,l[1]+Math.cos(M)*.17,-.45+Math.sin(M)*.17,.05,.12),e.g=.3+.7*d(1)}else if(i<14){let p=i===12?1:-1;r(e,l[2]-.18,-.45-.18*p,l[2]+.18,-.45+.18*p,.07,.12),e.g=.3+.7*d(2)}else if(i<16)i===14?r(e,l[3]-.02-.15,-.45,l[3]-.02-.15*.3,-.45-.15*.8,.07,.12):r(e,l[3]-.02-.15*.3,-.45-.15*.8,l[3]-.02+.15*1.2,-.45+.15,.07,.12),e.g=.3+.7*d(3);else if(i===16){if(a>.82){e.k=.001;return}let p=Math.min(2,Math.floor(f)),S=f-p,M=l[p]+(l[p+1]-l[p])*q(F(S*1.6));e.p.set(M,.3,.05),v(e,.5,.32,.05),e.g=.45}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=s*.7;if(i===0)e.p.set(0,0,0),v(e,1.1,.8,.12),e.g=.1;else if(i<4)e.p.set(-.1,.22-(i-1)*.2,.08),v(e,i===1?.8:.6,.07,.03),e.g=.45;else if(i<13){let f=Math.floor((i-4)/3),d=(i-4)%3,p=l+f/3*Math.PI*2,S=Math.cos(p)*1.5,M=Math.sin(p)*.55,A=Math.sin(p)*.9,w=.3+.7*F(Math.sin(p)*-1+.2);if(f===0)d===0?r(e,S-.2,M-.2,S+.12,M+.12,.07,A):d===1?(e.p.set(S+.16,M+.16,A),v(e,.16,.16,.08)):(e.p.set(S-.22,M-.22,A),v(e,.1,.1,.08));else if(f===1){let k=d*1.8,B=k+1.4;r(e,S+Math.cos(k)*.18,M+Math.sin(k)*.18,S+Math.cos(B)*.18,M+Math.sin(B)*.18,.06,A)}else if(d===0)r(e,S-.15,M,S-.05,M-.12,.06,A);else if(d===1)r(e,S-.05,M-.12,S+.18,M+.15,.06,A);else{e.k=.001;return}e.g=w}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=f=>x(a,.08+f*.13,.16+f*.13);if(i===0)e.p.set(0,-.05,0),v(e,1.4,1.85,.06),e.g=.07;else if(i===1)e.p.set(0,.92,.04),v(e,.6,.18,.12),e.g=.5;else if(i<5){let f=i-2,d=.95*l(f);if(d<=.01){e.k=.001;return}e.p.set(-.45+d/2,.55-f*.3,.04),v(e,d,.09,.02),e.g=.55}else if(i<8){let f=i-5;e.p.set(-.55,.55-f*.3,.05),v(e,.1,.1,.05),e.g=.2+.8*l(f)}else if(i<12){let f=l(3);if(f<=.01){e.k=.001;return}let d=i-8,p=-.5,S=.85*f,M=.45*f;d===0?r(e,-S/2,p+M/2,S/2,p+M/2,.04,.05):d===1?r(e,-S/2,p-M/2,S/2,p-M/2,.04,.05):r(e,d===2?-S/2:S/2,p-M/2,d===2?-S/2:S/2,p+M/2,.04,.05),e.g=.8}else if(i<14){if(l(3)<=.01){e.k=.001;return}i===12?r(e,-.3,-.65,-.05,-.38,.04,.05):r(e,-.05,-.38,.25,-.65,.04,.05),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=new ke,r=(s,e,a,h)=>{s.k=e,s.h=a/.3/e,s.d=h/.16/e},x=(s,e,a,h,l,f,d)=>{s.p.set((e+h)/2,(a+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-a,h-e)),r(s,Math.hypot(h-e,l-a)+f,f,f)},g=(s,e,a)=>q(F((s-e)/(a-e))),i=(s,e,a,h,l,f,d)=>{let p=Math.cos(h),S=Math.sin(h);s.p.set(e+l*p-f*S,a+l*S+f*p,d),s.q.setFromAxisAngle(C.set(0,0,1),h)};return(s,e,a)=>{let h=e/10%1,l=1-q(F((h-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(e*.2)*.18,0)),a.q.identity(),a.g=0,l<=.02){a.k=.001;return}let f=S=>g(h,.05+S*.07,.11+S*.07),d=g(h,.4,.5),p=g(h,.5,.85);if(s<5){if(d>.98){a.k=.001;return}if(s===0)a.p.set(0,0,0),r(a,1.2*(1-.7*d),1.5*(1-.7*d),.04),a.g=.12;else{let S=s-1,M=.9*f(S)*(1-d);if(M<=.01){a.k=.001;return}a.p.set(-.45+M/2,.45-S*.28,.03),r(a,M,.08,.02),a.g=.55}}else if(s<8){if(d<.98){a.k=.001;return}let S=1.9*p,M=.9*Math.sin(p*Math.PI*.8)-.1,A=.5*Math.cos(p*Math.PI*.8),w=[[.45,0],[-.35,.22],[-.2,0],[-.35,-.12]];s===5?(i(a,S,M,A,.05,.11,.05),r(a,.8,.04,.04),a.q.multiply(v.setFromAxisAngle(C.set(0,0,1),-.27))):s===6?(i(a,S,M,A,.05,-.05,.05),r(a,.7,.04,.04),a.q.multiply(v.setFromAxisAngle(C.set(0,0,1),.15))):(i(a,S,M,A,-.05,.03,0),r(a,.62,.2,.03)),a.g=.6+.4*p}else if(s<14){if(d<.98||p<.05){a.k=.001;return}let S=s-8,M=p-S*.05;if(M<=0){a.k=.001;return}a.p.set(1.9*M,.9*Math.sin(M*Math.PI*.8)-.1,0),r(a,.06,.06,.06),a.g=.9-S*.12}else{a.k=.001;return}a.p.applyQuaternion(R),a.q.premultiply(R)}})(),(()=>{let v=[-.746,-.972,-.596,-.972,-.446,-.972,-.296,-.972,-.146,-.972,.004,-.972,.154,-.972,.304,-.972,.454,-.972,.604,-.972,.754,-.972,-1.046,-.822,-.896,-.822,-.746,-.822,-.596,-.822,-.446,-.822,-.296,-.822,-.146,-.822,.004,-.822,.154,-.822,.304,-.822,.454,-.822,.604,-.822,.754,-.822,-1.196,-.672,-1.046,-.672,-.896,-.672,-.746,-.672,-.596,-.672,-.446,-.672,-.296,-.672,-.146,-.672,.004,-.672,.154,-.672,.304,-.672,.454,-.672,.604,-.672,.754,-.672,-1.346,-.522,-1.196,-.522,-1.046,-.522,-.896,-.522,-.746,-.522,-.596,-.522,-.446,-.522,-.296,-.522,-.146,-.522,.004,-.522,.154,-.522,.304,-.522,.454,-.522,.604,-.522,.754,-.522,.904,-.522,-1.346,-.372,-1.196,-.372,-1.046,-.372,-.896,-.372,-.746,-.372,-.596,-.372,-.446,-.372,-.296,-.372,-.146,-.372,.004,-.372,.154,-.372,.304,-.372,.454,-.372,.604,-.372,.754,-.372,.904,-.372,-1.496,-.222,-1.346,-.222,-1.196,-.222,-1.046,-.222,-.896,-.222,-.746,-.222,-.596,-.222,-.446,-.222,-.296,-.222,-.146,-.222,.004,-.222,.154,-.222,.304,-.222,.454,-.222,.604,-.222,.754,-.222,.904,-.222,1.054,-.222,1.204,-.222,.154,-.072,.304,-.072,.454,-.072,.604,-.072,.754,-.072,.904,-.072,1.054,-.072,1.204,-.072,.454,.078,.604,.078,.754,.078,.904,.078,1.054,.078,1.204,.078,.604,.228,.754,.228,.904,.228,1.054,.228,1.204,.228,.754,.378,.904,.378,1.054,.378,1.204,.378,1.354,.378,1.504,.378,.904,.528,1.054,.528,1.204,.528,1.354,.528,1.504,.528,1.054,.678,1.204,.678,1.354,.678,1.504,.678,1.204,.828,1.354,.828,1.504,.828,1.354,.978],r=127,x=1.34,g=.972,i=[],s=0;for(let f=0;f<r;f++)i[f]=Math.hypot(v[2*f]-x,v[2*f+1]-g),s=Math.max(s,i[f]);let e=(f,d,p,S)=>{f.k=d,f.h=p/.3/d,f.d=S/.16/d},a=(f,d,p,S,M,A,w)=>{f.p.set((d+S)/2,(p+M)/2,w),f.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(M-p,S-d)),e(f,Math.hypot(S-d,M-p)+A,A,A)},h=(f,d,p)=>q(F((f-d)/(p-d))),l=(f,d,p,S,M,A,w)=>{let k=Math.cos(S),B=Math.sin(S);f.p.set(d+M*k-A*B,p+M*B+A*k,w),f.q.setFromAxisAngle(C.set(0,0,1),S)};return(f,d,p)=>{let S=d/10%1,M=1-q(F((S-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(d*.2)*.18,0)),p.q.identity(),p.g=0,M<=.02){p.k=.001;return}let A=F(S/.45),w=h(S,.4,.55),k=(S-.55)*2.2%1;if(f<r){let B=q(F(A*1.6-i[f]/s*.6));if(B<=.01){p.k=.001;return}let $=Math.max(0,1-i[f]/(.15*3));p.p.set(v[2*f],v[2*f+1],-.15+.15*B+.05*$*Math.sin(d*2-i[f]*4)),e(p,.15*.82*B,.15*.82*B,.06+.1*$),p.g=.12+.5*$*w}else if(f===r){if(w<=.01){p.k=.001;return}let B=g+.45+.6*(1-w)-.06*Math.abs(Math.sin(w*Math.PI*2))*(1-w);p.p.set(x,B,.35),e(p,.24,.24,.24),p.g=1}else if(f===r+1){if(w<=.01){p.k=.001;return}a(p,x,g+.05,x,g+.33+.6*(1-w),.06,.3),p.g=.9}else if(f<r+18){if(S<.55){p.k=.001;return}let B=f-r-2,$=.12+k*.6,it=B/16*Math.PI*2,tt=(B+1)/16*Math.PI*2;a(p,x+Math.cos(it)*$,g+Math.sin(it)*$,x+Math.cos(tt)*$,g+Math.sin(tt)*$,.035,.05),p.g=.9*(1-k)}else{p.k=.001;return}p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(()=>{let v=[.012,-1.181,.105,-1.181,-.081,-1.088,.012,-1.088,.105,-1.088,-.081,-.995,.012,-.995,.105,-.995,.198,-.995,-.174,-.902,-.081,-.902,.012,-.902,.105,-.902,.198,-.902,-.174,-.809,-.081,-.809,.012,-.809,.105,-.809,.198,-.809,-.267,-.716,-.174,-.716,-.081,-.716,.012,-.716,.105,-.716,.198,-.716,.291,-.716,-.267,-.623,-.174,-.623,-.081,-.623,.012,-.623,.105,-.623,.198,-.623,.291,-.623,-.36,-.53,-.267,-.53,-.174,-.53,-.081,-.53,.012,-.53,.105,-.53,.198,-.53,.291,-.53,-.36,-.437,-.267,-.437,-.174,-.437,-.081,-.437,.012,-.437,.105,-.437,.198,-.437,.291,-.437,-.36,-.344,-.267,-.344,-.174,-.344,-.081,-.344,.012,-.344,.105,-.344,.198,-.344,.291,-.344,-.453,-.251,-.36,-.251,-.267,-.251,-.174,-.251,-.081,-.251,.012,-.251,.105,-.251,.198,-.251,.291,-.251,-.453,-.158,-.36,-.158,-.267,-.158,-.174,-.158,-.081,-.158,.012,-.158,.105,-.158,.198,-.158,.291,-.158,-.453,-.065,-.36,-.065,-.267,-.065,-.174,-.065,-.081,-.065,.012,-.065,.105,-.065,.198,-.065,.291,-.065,-.453,.028,-.36,.028,-.267,.028,-.174,.028,-.081,.028,.012,.028,.105,.028,.198,.028,.291,.028,-.453,.121,-.36,.121,-.267,.121,-.174,.121,-.081,.121,.012,.121,.105,.121,.198,.121,.291,.121,-.453,.214,-.36,.214,-.267,.214,-.174,.214,-.081,.214,.012,.214,.105,.214,.198,.214,.291,.214,-.453,.307,-.36,.307,-.267,.307,-.174,.307,-.081,.307,.012,.307,.105,.307,.198,.307,.291,.307,-.453,.4,-.36,.4,-.267,.4,-.174,.4,-.081,.4,.012,.4,.105,.4,.198,.4,.291,.4,-.453,.493,-.36,.493,-.267,.493,-.174,.493,-.081,.493,.012,.493,.105,.493,.198,.493,.291,.493,.384,.493,.477,.493,-.453,.586,-.36,.586,-.267,.586,-.174,.586,-.081,.586,.012,.586,.105,.586,.198,.586,.291,.586,.384,.586,.477,.586,-.453,.679,-.36,.679,-.267,.679,-.174,.679,-.081,.679,.012,.679,.105,.679,.198,.679,.291,.679,.384,.679,-.36,.772,-.267,.772,-.174,.772,-.081,.772,.012,.772,.105,.772,.198,.772,.291,.772,-.36,.865,-.267,.865,-.174,.865,-.081,.865,.012,.865,.105,.865,.198,.865,.291,.865,-.267,.958,-.174,.958,-.081,.958,.012,.958,.105,.958,.198,.958,-.081,1.051,.012,1.051,.384,1.051,.291,1.144,.384,1.144,.477,1.144,.57,1.144,.291,1.237,.384,1.237,.477,1.237],r=193,x=-.208,g=.754,i=[],s=0;for(let f=0;f<r;f++)i[f]=Math.hypot(v[2*f]-x,v[2*f+1]-g),s=Math.max(s,i[f]);let e=(f,d,p,S)=>{f.k=d,f.h=p/.3/d,f.d=S/.16/d},a=(f,d,p,S,M,A,w)=>{f.p.set((d+S)/2,(p+M)/2,w),f.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(M-p,S-d)),e(f,Math.hypot(S-d,M-p)+A,A,A)},h=(f,d,p)=>q(F((f-d)/(p-d))),l=(f,d,p,S,M,A,w)=>{let k=Math.cos(S),B=Math.sin(S);f.p.set(d+M*k-A*B,p+M*B+A*k,w),f.q.setFromAxisAngle(C.set(0,0,1),S)};return(f,d,p)=>{let S=d/10%1,M=1-q(F((S-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(d*.2)*.18,0)),p.q.identity(),p.g=0,M<=.02){p.k=.001;return}let A=F(S/.45),w=h(S,.4,.55),k=(S-.55)*2.2%1;if(f<r){let B=q(F(A*1.6-i[f]/s*.6));if(B<=.01){p.k=.001;return}let $=Math.max(0,1-i[f]/(.093*3));p.p.set(v[2*f],v[2*f+1],-.15+.15*B+.05*$*Math.sin(d*2-i[f]*4)),e(p,.093*.82*B,.093*.82*B,.06+.1*$),p.g=.12+.5*$*w}else if(f===r){if(w<=.01){p.k=.001;return}let B=g+.45+.6*(1-w)-.06*Math.abs(Math.sin(w*Math.PI*2))*(1-w);p.p.set(x,B,.35),e(p,.24,.24,.24),p.g=1}else if(f===r+1){if(w<=.01){p.k=.001;return}a(p,x,g+.05,x,g+.33+.6*(1-w),.06,.3),p.g=.9}else if(f<r+18){if(S<.55){p.k=.001;return}let B=f-r-2,$=.12+k*.6,it=B/16*Math.PI*2,tt=(B+1)/16*Math.PI*2;a(p,x+Math.cos(it)*$,g+Math.sin(it)*$,x+Math.cos(tt)*$,g+Math.sin(tt)*$,.035,.05),p.g=.9*(1-k)}else{p.k=.001;return}p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.6),f=-1.6,d=1.6,p=S=>[f+(d-f)*S,-.4+1.3*Math.sin(S*Math.PI)];if(i<2)e.p.set(i?d:f,-.55,0),v(e,i?.42:.5,i?.42:.5,.4),e.g=i?.15+.85*(l>.98?1:0):.6;else if(i<16){let S=i-2,M=p((S+.5)/14);e.p.set(M[0],M[1],0),v(e,.07,.07,.07),e.g=(S+.5)/14<l?.7:.2}else if(i===16){if(l<=.01||l>=.99){e.k=.001;return}let S=p(l);e.p.set(S[0],S[1],.08),v(e,.18,.18,.18),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.1,.5)*(1-x(a,.86,.94)),f=Math.abs(Math.sin(s*6))*.04*(l>.02&&l<.98?1:0);if(i===0)e.p.set(0,.05,-.1),v(e,.9,1,.5),e.g=.1;else if(i===1)e.p.set(0,-.25,.16),v(e,.26,.4,.04),e.g=.3+.5*(l>.98?1:0);else if(i===2)r(e,.3,.55,.3,1,.04,0),e.g=.4;else if(i===3)e.p.set(.44,.92+.02*Math.sin(s*3),0),v(e,.26,.15,.03),e.g=1;else if(i<8){let d=i-4,p=d<2?-1:1,S=d%2===0,M=p*(1.7-1.2*l);e.p.set(M,S?-.1+f:-.4+f,.2),v(e,S?.2:.26,S?.2:.42,.2),e.g=p<0?.55:.3}else if(i===8)r(e,-2,-.65,2,-.65,.04,0),e.g=.18;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=d=>x(a,.1+d*.1,.22+d*.1),f=(d,p,S,M)=>{let A=[[-.12,.12],[.12,.12],[-.12,-.12],[.12,-.12]][M];d.p.set(p+A[0],S+A[1],.04),v(d,.16,.16,.06)};if(i<5){let d=i,p=-1.7+.9*d;e.p.set(p,0,0),v(e,.6,.6,.12),e.g=d===0?.3:.08}else if(i<25){let d=Math.floor((i-5)/4),p=(i-5)%4,S=d===0?1:l(d-1);if(S<=.01){e.k=.001;return}let M=-1.7+.9*d*S;f(e,M,0+.3*Math.sin(S*Math.PI)*(d?1:0),p),e.g=p===1?1:.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.55,.38],[.55,.38],[-.55,-.38],[.55,-.38]],f=Math.floor(a*4.4)%4,d=x(a,.55,.65)*(1-x(a,.88,.94));if(i<4)e.p.set(l[i][0],l[i][1],0),v(e,1,.68,.06),e.g=.08;else if(i<12){let p=Math.floor((i-4)/2),S=(i-4)%2===0;e.p.set(l[p][0],l[p][1]+(S?.08:-.2),.04),v(e,S?.2:.42,.2,.08),e.g=p===f?.7:.3}else if(i<16){let p=i-12,S=l[f],M=.52,A=.36;p===0?r(e,S[0]-M,S[1]+A,S[0]+M,S[1]+A,.05,.06):p===1?r(e,S[0]-M,S[1]-A,S[0]+M,S[1]-A,.05,.06):r(e,p===2?S[0]-M:S[0]+M,S[1]-A,p===2?S[0]-M:S[0]+M,S[1]+A,.05,.06),e.g=1}else if(i<19){if(d<=.01){e.k=.001;return}let p=1.55+.8*(1-d);i===16?(e.p.set(p,0,0),v(e,.5,.7,.04),e.g=.15):(e.p.set(p,.12-(i-17)*.2,.03),v(e,.32,.06,.02),e.g=.6)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F(a/.7)*10,f=Math.floor(i/20),d=i%20;if(f<10){let p=.26+f*.15,S=F(l-f);if(S<=.01){e.k=.001;return}let M=d/20*Math.PI*2,A=(d+1)/20*Math.PI*2,w=p*(.85+.15*S),k=B=>1+.05*Math.sin(B*3+f);r(e,Math.cos(M)*w*k(M),Math.sin(M)*w*k(M)*.95,Math.cos(A)*w*k(A),Math.sin(A)*w*k(A)*.95,.065+.025*(f===9?1:0),-f*.02),e.g=f===9?.4+.6*S:.2+.03*f}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.15,.45),f=x(a,.45,.55),d=1-l*(1-x(a,.85,.93)),p=[[-1.4,.7,.5],[1.3,.8,-.4],[-1.2,-.8,-.3],[1.4,-.6,.6]];if(i<4){let S=i,M=p[S][0]*d,A=-.3+S*.12+(p[S][1]-(-.3+S*.12))*d;e.p.set(M,A,S*.03),e.q.setFromAxisAngle(C.set(0,0,1),p[S][2]*d),v(e,1.1,.08,.75),e.g=S===3?.2+.8*f*(1-d):.15+.05*S}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=x(a,.15,.4)*(1-x(a,.8,.92)),f=[[-1.5,.7],[1.4,.8],[-1.3,-.8],[1.5,-.6],[0,1.1]];if(i<5){let d=f[i][0]*(1-l),p=f[i][1]*(1-l);e.p.set(d,p,0),e.q.setFromAxisAngle(C.set(0,0,1),(1-l)*(i-2)*.3),v(e,.45+.35*l,.45+.35*l,.4),e.g=l>.95?1:.18}else if(i<10){if(l>.9){e.k=.001;return}let d=f[i-5],p=f[(i-3)%5];r(e,d[0]*(1-l),d[1]*(1-l),p[0]*(1-l),p[1]*(1-l),.03,-.1),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=a*2%1,f=-1.8+1.2*x(l,0,.4)-1*x(l,.45,.72),d=l>.38&&l<.5;if(i===0)e.p.set(1.1,0,0),v(e,.95,1.2,.05),e.g=.1;else if(i<4)e.p.set(1.1,.35-(i-1)*.25,.04),v(e,.6,.07,.02),e.g=.45;else if(i===4)e.p.set(-.3,0,.05),e.q.setFromAxisAngle(C.set(0,0,1),.4),v(e,.14,1.4,.3),e.g=d?1:.8;else if(i===5){if(l>.8){e.k=.001;return}e.p.set(f,0,.05),e.q.setFromAxisAngle(J.set(0,1,0),s*5),v(e,.34,.34,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let v=(i,s,e,a)=>{i.k=s,i.h=e/.3/s,i.d=a/.16/s},r=(i,s,e,a,h,l,f)=>{i.p.set((s+a)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,a-s)),v(i,Math.hypot(a-s,h-e)+l,l,l)},x=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,a,h,l,f)=>{let d=Math.cos(a),p=Math.sin(a);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),a)};return(i,s,e)=>{let a=s/10%1,h=1-q(F((a-.93)/.05));if(R.setFromEuler(ct.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=d=>x(a,.08+d*.17,.22+d*.17),f=x(a,.62,.7);if(i<3)e.p.set(0,.55-i*.55,-.04),v(e,2.4,.28,.06),e.g=.06;else if(i<6){let d=i-3,p=2.3*l(d);if(p<=.01){e.k=.001;return}e.p.set(-1.15+p/2,.55-d*.55,.02),v(e,p,.2,.08),e.g=l(d)>.98?.7:.35}else if(i===6){if(f<=.01){e.k=.001;return}e.p.set(1.38,-.55,.1),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+s*2),v(e,.16*f,.16*f,.1),e.g=1}else if(i<9){if(f<=.01||f>=.99){e.k=.001;return}let d=s*9+(i-7)*Math.PI;e.p.set(1.38+Math.cos(d)*.25,-.55+Math.sin(d)*.25,.1),v(e,.05,.05,.05),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(_,v,r)=>{r.p.set(0,0,0),r.q.identity(),r.k=.001,r.g=0},(_,v,r)=>{R.setFromEuler(ct.set(.12,-.35+Math.sin(v*.15)*.1,0)),r.q.copy(R),r.g=0;let x=(s,e,a)=>r.p.set(s,e,a).applyQuaternion(R),g=(s,e,a)=>{r.k=s,r.h=e/.3/s,r.d=a/.16/s},i=s=>r.q.copy(R).multiply(Pt.setFromAxisAngle(j.set(0,1,0),-s));if(_<96){let s=Math.floor(_/8),e=_%8/8*W+s*.2,a=.62-s*.024,h=-1.45+s*.2;x(Math.cos(e)*a,h,Math.sin(e)*a),i(e+Math.PI/2),g(.46-s*.012,.19,.08),r.g=s===3||s===4||s===8||s===9?.55:.04;return}if(_<108){let s=_-96,e=s/12*W;x(Math.cos(e)*.36,1.08,Math.sin(e)*.36),i(e+Math.PI/2),g(.18,.28,.04),r.g=.85+.15*Math.sin(v*2+s);return}if(_<116){let s=_-108,e=s/8*W;x(Math.cos(e)*.26,1.34,Math.sin(e)*.26),i(e+Math.PI/2),r.q.multiply(Pt.setFromAxisAngle(j.set(1,0,0),.6)),g(.24,.2,.05),r.g=.1;return}if(_<196){let s=_-116,e=s%16,a=Math.floor(s/16),h=v*.5,l=.45+e*.19,f=(a-2)*.045*l;x(Math.cos(h)*l-Math.sin(h)*f,1.08-e*.02,Math.sin(h)*l+Math.cos(h)*f),i(h),g(.15,.05+l*.03,.04),r.g=.55+.45*F(1-e/14)-Math.abs(a-2)*.12;return}if(_<232){let s=_-196,e=Math.floor(s/12),a=s%12/12*W+e*.26,h=.85+e*.38;x(Math.cos(a)*h,-1.6-e*.05,Math.sin(a)*h),i(a+Math.PI/2),g(.42+e*.1,.06,.3),r.g=.03;return}r.k=.001}],ee=_=>(v,r,x,g)=>{_(v,r,x,g),x.k<.003&&(x.h=x.d=1)},yt={spin:0,warm:0,core:0,full:0,up:0},Dt=Object.fromEntries([["sevenrings",{pose:[.25,.3,0],bulk:.95}],["tower",{pose:[.42,.7,0],bulk:.92,spin:.09}],["report",{pose:[.3,.12,-.06],bulk:.95}],["lens",{pose:[-.12,.42,.04],bulk:.9}],["server",{pose:[.34,.2,-.16],bulk:.74}],["shield",{pose:[.12,.2,0],bulk:.95,spin:.1,warm:.8,core:1}],["loop",{pose:[.18,-.4,.1],bulk:.86}],["stair",{pose:[.36,.1,0],bulk:.88,spin:.12,warm:.5}],["rings",{pose:[.16,-.65,.1],bulk:.8}],["sea",{pose:[.05,0,0],bulk:1,full:1}],["tap",{pose:[.1,0,0],bulk:1.15}],["lookup",{pose:[.1,0,0],bulk:.96}],["reflow",{pose:[.12,-.3,0],bulk:.95}],["key",{pose:[.2,-.45,.5],bulk:.88}],["bridge",{pose:[.26,.6,0],bulk:.82,up:.055}],["bubble",{pose:[.08,-.42,.02],bulk:.8,up:.055}],["cells",{pose:[.12,-.42,.02],bulk:.92}],["piles",{pose:[.3,.4,0],bulk:.92}],["block",{pose:[.45,.6,0],bulk:.95,spin:.1}],["flow",{pose:[.18,-.35,0],bulk:.76}],["lock",{pose:[.12,.5,0],bulk:1}],["gulf",{pose:[-.74,-.1,0],bulk:1}],["icons",{pose:[.1,-.45,.04],bulk:.95}],["scale",{pose:[.14,.3,0],bulk:.86,spin:.08}],["waves",{pose:[.42,.2,0],bulk:.94}],["devices",{pose:[.5,.3,0],bulk:1,spin:.12}],["seal",{pose:[.18,-.38,.05],bulk:.86}],["double",{pose:[.3,.6,0],bulk:.95}],["fan",{pose:[.1,-.3,.02],bulk:.95}],["squareup",{pose:[.14,.42,0],bulk:1.25}],["mirror",{pose:[.06,-.22,0],bulk:.9}],["book",{pose:[.62,-.35,.05],bulk:1}],["watch",{pose:[.1,-.35,.03],bulk:.92}],["chart",{pose:[.25,.5,0],bulk:.95}],["ledger",{pose:[.16,.42,0],bulk:.95}],["spread",{pose:[.15,0,0],bulk:.92}],["meetroom",{pose:[.14,-.72,.02],bulk:.8}],["frame",{pose:[.12,-.4,.02],bulk:.95}],["sorter",{pose:[.1,.3,0],bulk:.95}],["proof",{pose:[.1,-.35,.02],bulk:.92}],["tree",{pose:[.1,-.3,0],bulk:.9}],["graph",{pose:[.1,-.35,0],bulk:.92}],["orb",{pose:[.2,.3,0],bulk:.95,spin:.06}],["sources",{pose:[.12,-.6,.02],bulk:.9}],["radar",{pose:[.55,.25,0],bulk:.95}],["helix",{pose:[.25,.5,0],bulk:.95}],["rack",{pose:[.12,-.5,0],bulk:.95}],["year",{pose:[.1,.35,.02],bulk:.92}],["globe",{pose:[.25,-.3,0],bulk:.92}],["box",{pose:[.5,-.6,0],bulk:.9}],["tunnel",{pose:[0,-.25,0],bulk:.95}],["envelope",{pose:[.12,-.35,.02],bulk:.95}],["sort",{pose:[.15,.45,0],bulk:.92}],["pigeon",{pose:[.12,-.4,0],bulk:.92}],["stream",{pose:[.25,.35,0],bulk:.92}],["drawer",{pose:[.3,-.55,0],bulk:.95}],["cloud",{pose:[.15,-.3,0],bulk:.95}],["apart",{pose:[.25,.4,0],bulk:.92}],["orbit",{pose:[.1,-.3,0],bulk:.9}],["grow",{pose:[.45,.6,0],bulk:.92}],["nest",{pose:[.1,-.3,0],bulk:.9}],["scan",{pose:[.1,-.35,.02],bulk:.95}],["gaps",{pose:[.15,.75,0],bulk:.9}],["layers",{pose:[.45,-.5,0],bulk:.92}],["findings",{pose:[.1,.35,0],bulk:.92}],["fence",{pose:[.5,-.3,0],bulk:.92}],["vault",{pose:[.12,-.4,.02],bulk:.92}],["twin",{pose:[.1,.3,0],bulk:.95}],["code",{pose:[.08,-.35,.03],bulk:.88}],["crowd",{pose:[.55,.3,0],bulk:.95}],["gate",{pose:[.12,-.55,0],bulk:.92}],["mend",{pose:[.1,-.3,0],bulk:.9}],["alarm",{pose:[.1,.35,.02],bulk:.95}],["dome",{pose:[.35,-.3,0],bulk:.92}],["purge",{pose:[.12,.45,0],bulk:.92}],["barrier",{pose:[.4,-.95,0],bulk:.9}],["compass",{pose:[.45,-.3,0],bulk:.92}],["tangle",{pose:[.15,.4,0],bulk:.92}],["process",{pose:[.1,-.3,0],bulk:.92}],["coins",{pose:[.25,.35,0],bulk:.92}],["sign",{pose:[.3,-.5,0],bulk:.92}],["kit",{pose:[.3,-.4,0],bulk:.92}],["funnel",{pose:[.1,.35,0],bulk:.92}],["quad",{pose:[.15,-.35,0],bulk:.92}],["expand",{pose:[.2,.4,0],bulk:.9}],["checklist",{pose:[.08,-.35,.02],bulk:.92}],["thread",{pose:[.08,-.35,.02],bulk:.88}],["flood",{pose:[.15,.3,0],bulk:.92}],["router",{pose:[.1,-.3,0],bulk:.98}],["hub",{pose:[.5,.3,0],bulk:.95}],["verified",{pose:[.05,-.3,0],bulk:.9}],["split",{pose:[.25,-.35,0],bulk:.92}],["hourglass",{pose:[.12,.3,0],bulk:.88}],["folder",{pose:[.3,-.45,0],bulk:1.15}],["payback",{pose:[.2,.25,0],bulk:1.12}],["scales",{pose:[.1,-.3,0],bulk:.9}],["gallery",{pose:[.12,-.2,0],bulk:.85}],["stamp",{pose:[.3,-.45,0],bulk:1.05}],["signal",{pose:[.2,-.3,0],bulk:.9}],["plane",{pose:[.15,.3,0],bulk:.9}],["pin",{pose:[.45,-.4,0],bulk:.95}],["monolith",{pose:[.1,0,0],bulk:.9}],["roots",{pose:[.12,0,0],bulk:.9}],["radiate",{pose:[.4,0,0],bulk:.95}],["constellation",{pose:[.1,0,0],bulk:1.15}],["pillars",{pose:[.15,0,0],bulk:.95}],["keyhole",{pose:[.05,0,0],bulk:.95}],["doorway",{pose:[.25,0,0],bulk:.95}],["lifebuoy",{pose:[0,0,0],bulk:.95}],["lure",{pose:[.2,0,0],bulk:1.18}],["crack",{pose:[.05,0,0],bulk:.95}],["safe",{pose:[.1,0,0],bulk:.95}],["jar",{pose:[.15,0,0],bulk:.95}],["scroll",{pose:[.1,0,0],bulk:.95}],["linktree",{pose:[.1,0,0],bulk:1.05}],["stack",{pose:[.1,0,0],bulk:.95}],["editor",{pose:[.1,0,0],bulk:.68}],["brandmark",{pose:[.1,0,0],bulk:.95}],["refund",{pose:[.32,-.35,0],bulk:.95,warm:.5}],["paystreams",{pose:[.1,0,0],bulk:.84}],["plugs",{pose:[.1,0,0],bulk:.88}],["dash",{pose:[.1,-.2,0],bulk:1.12}],["route",{pose:[.1,0,0],bulk:.86}],["carriages",{pose:[.1,0,0],bulk:.82}],["homephone",{pose:[.1,0,0],bulk:1.3}],["weeks",{pose:[.1,0,0],bulk:1.05}],["listing",{pose:[.1,0,0],bulk:.9}],["buildstages",{pose:[.1,0,0],bulk:1.3}],["openday",{pose:[.1,0,0],bulk:.8,up:.05}],["untangle",{pose:[.1,0,0],bulk:.9}],["switches",{pose:[.1,0,0],bulk:.9}],["inboxtray",{pose:[.1,0,0],bulk:.9}],["parcel",{pose:[.1,0,0],bulk:.9}],["sync",{pose:[.1,0,0],bulk:1.08}],["directions",{pose:[.1,0,0],bulk:.95}],["filesdeck",{pose:[.1,0,0],bulk:.9}],["rebuild",{pose:[.1,0,0],bulk:1}],["askagain",{pose:[.1,0,0],bulk:1.1}],["move",{pose:[.1,0,0],bulk:.8,up:.055}],["teamboard",{pose:[.1,0,0],bulk:1.1,up:.055}],["switchtrack",{pose:[.1,0,0],bulk:1.2,up:.055}],["lockboard",{pose:[.1,0,0],bulk:1.05,up:.055}],["keyring",{pose:[.1,0,0],bulk:1.4,up:.055}],["quarantine",{pose:[.1,0,0],bulk:1.2,up:.055}],["planboard",{pose:[.1,0,0],bulk:1.35,up:.055}],["replydeck",{pose:[.1,0,0],bulk:1.35,up:.055}],["cardfan",{pose:[.08,-.3,.02],bulk:1}],["dominoes",{pose:[.15,.3,0],bulk:1}],["tagrail",{pose:[.1,-.3,0],bulk:.95}],["escalate",{pose:[.12,.3,0],bulk:1.25}],["grouppanel",{pose:[.1,-.3,0],bulk:1}],["datelist",{pose:[.1,0,0],bulk:1.2,up:.055}],["snapbill",{pose:[.08,-.3,.02],bulk:1.15}],["keypile",{pose:[.15,.3,0],bulk:1}],["docquartet",{pose:[.1,-.3,0],bulk:.95}],["relearn",{pose:[.12,.3,0],bulk:1.25}],["socket",{pose:[.1,-.3,0],bulk:1}],["twolane",{pose:[.1,0,0],bulk:1.2,up:.055}],["dunning",{pose:[.08,-.3,.02],bulk:1.15}],["putoff",{pose:[.15,.3,0],bulk:1}],["sequence",{pose:[.1,-.3,0],bulk:.95}],["tonedial",{pose:[.12,.3,0],bulk:1}],["ageshelf",{pose:[.1,-.3,0],bulk:1}],["paysteps",{pose:[.1,0,0],bulk:1.2,up:.055}],["masked",{pose:[.08,-.3,.02],bulk:1.1}],["handkey",{pose:[.15,.3,0],bulk:1.35}],["roundtable",{pose:[.1,-.3,0],bulk:1.35}],["pushback",{pose:[.15,.3,0],bulk:1.35}],["upline",{pose:[.1,-.3,0],bulk:1.35}],["twostep",{pose:[.15,.3,0],bulk:1.35}],["selfload",{pose:[.1,-.3,0],bulk:1.35}],["patchnote",{pose:[.15,.3,0],bulk:1.35}],["slotbox",{pose:[.1,-.3,0],bulk:1.35}],["focusring",{pose:[.15,.3,0],bulk:1.35}],["pagegate",{pose:[.1,-.3,0],bulk:1.2}],["fixblock",{pose:[.15,.3,0],bulk:1.35}],["lockedrows",{pose:[.15,.3,0],bulk:1.35}],["oddletter",{pose:[.1,-.3,0],bulk:1.2}],["haltcoin",{pose:[.15,.3,0],bulk:1.35}],["gridpin",{pose:[.15,.3,0],bulk:1.35}],["gentleprobe",{pose:[.1,-.3,0],bulk:1.2}],["threestages",{pose:[.15,.3,0],bulk:1.2}],["tubecapsule",{pose:[.1,-.3,0],bulk:1.2}],["fewfields",{pose:[.15,.3,0],bulk:1.35}],["onepath",{pose:[.1,-.3,0],bulk:1.35}],["spokes4",{pose:[.15,.3,0],bulk:1.35}],["expiry",{pose:[.1,-.3,0],bulk:1.2}],["rightsboard",{pose:[.15,.3,0],bulk:1.35}],["crumbs",{pose:[.15,.3,0],bulk:1.35}],["strikelist",{pose:[.1,-.3,0],bulk:1.35}],["sweepbar",{pose:[.15,.3,0],bulk:1.2}],["cornerseal",{pose:[.15,.3,0],bulk:1.35}],["spiritlevel",{pose:[.1,-.3,0],bulk:1.2}],["gavel",{pose:[.15,.3,0],bulk:1.35}],["newleaf",{pose:[.1,-.3,0],bulk:1.35}],["buildtrio",{pose:[.15,.3,0],bulk:1.35}],["runtrio",{pose:[.1,-.3,0],bulk:1.35}],["officeblock",{pose:[.15,.3,0],bulk:1.35}],["askbook",{pose:[.1,-.3,0],bulk:1.35}],["urgentflag",{pose:[.15,.3,0],bulk:1.35}],["ticketflow",{pose:[.1,-.3,0],bulk:1.3,up:.055}],["orbitcare",{pose:[.1,-.3,0],bulk:1.35}],["clipboardfill",{pose:[.15,.3,0],bulk:1.35}],["paperplane",{pose:[.08,-.3,.02],bulk:1.15}],["uaemap",{pose:[.15,.3,0],bulk:1.25}],["bahrainmap",{pose:[.1,-.3,0],bulk:1.45}],["longarc",{pose:[.1,-.3,0],bulk:1.35}],["meetup",{pose:[.15,.3,0],bulk:1.35}],["copyrow",{pose:[.1,-.3,0],bulk:1.35}],["callgrid",{pose:[.15,.3,0],bulk:1.35}],["treerings",{pose:[.1,-.3,0],bulk:1.3}],["neatstack",{pose:[.1,-.3,0],bulk:1.35}],["merge5",{pose:[.15,.3,0],bulk:1.35}],["nocoin",{pose:[.15,.3,0],bulk:1.35}],["finishbar",{pose:[.15,.3,0],bulk:1.35}],["quiet",{pose:[0,0,0],bulk:1}],["beacon",{pose:[.12,-.3,0],bulk:.95}]].map(([_,v],r)=>[_,{...yt,...v,place:ee(Zt[r])}])),R=new ke,Pt=new ke,zt=new ke,ct=new Un,Vt={p:new lt,q:new ke,k:1,g:0,h:1,d:1,c:null,col:new qt},Xt={p:new lt,q:new ke,k:1,g:0,h:1,d:1,c:null,col:new qt},Me=new lt,ye=new qt,oe=new Ni(new Zn(tl*.86,tl*.86,.05),new Di({color:"#ffffff",metalness:.9,roughness:.42}),kr.length);oe.frustumCulled=oe.visible=!1;let Ze=new qt("#143168"),ze=new qt("#ff9d2e").multiplyScalar(1.9);kr.forEach((_,v)=>oe.setColorAt(v,ye.copy(Ze).multiplyScalar(.55+_.luck*.6).lerp(ze,_.light))),O.add(oe);let nn=-1,Te=_=>{oe.visible=_>.01,!(Math.abs(_-nn)<5e-4)&&(nn=_,kr.forEach((v,r)=>{let x=q(F(_*2.6-v.far/5.6*1.3-v.luck*.3));Vt.q.setFromEuler(ct.set((v.luck-.5)*.3,(v.luck*7%1-.5)*.3,0)),oe.setMatrixAt(r,mt.compose(Vt.p.set(v.x,v.y,(x-1)*.8),Vt.q,Me.setScalar(Math.max(1e-4,x))))}),oe.instanceMatrix.needsUpdate=!0)},Tn=[...document.querySelectorAll(".places li")],He=document.querySelector(".plinth"),Mn=(_,v)=>{_&&!ut&&(_-=F(1-He.getBoundingClientRect().top/z-.3)*4),Tn.forEach((r,x)=>{let g=F(F(_)*4-3)*(x?F((v*5-(x-1)*.22-.5)*2):1);(g||r.style.opacity!=="0")&&(r.style.opacity=g),g&&(Vt.p.set(Ci[x].x,Ci[x].y,x?.2:.75).applyMatrix4(O.matrixWorld).project(o),r.style.transform=`translate(${(Vt.p.x+1)/2*Q}px,${(1-Vt.p.y)/2*z}px)`)})},sn=new Oe(new Cn(26,20),new Be({transparent:!0,depthWrite:!1,blending:Oi,uniforms:{warm:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float warm;
        void main(){
          float l=pow(max(0.,1.-length(p)),2.);
          float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/255.;
          gl_FragColor=vec4(mix(vec3(.004,.022,.085),vec3(.03,.024,.05),warm)*l+grain,1.);
        }`}));sn.position.z=-6,t.add(sn);let fn=innerWidth<700?350:900,ot=new Float32Array(fn*3);for(let _=0;_<fn;_++){let v=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*9;ot[_*3]=Math.cos(v)*r,ot[_*3+1]=(Math.random()-.5)*16,ot[_*3+2]=Math.sin(v)*r}let an=new ir(new _n().setAttribute("position",new An(ot,3)),new _s({color:"#8fb0ee",size:.018,transparent:!0,opacity:.55,depthWrite:!1}));t.add(an);let Ee=new Ue(1,1,{type:Qe,samples:4}),_e=new No(c,Ee);_e.addPass(new Do(t,o));let Ut=new ks(new $t(1,1),.14,.5,1.1);_e.addPass(Ut),_e.addPass(new Oo);let Ve=(()=>{let r=[-.6,.2],x=3.2/16,g=2/12,i=.82,s=1.776,e=[1.72,-.06],a=.22,h=new qt("#0b0d12"),l=new qt("#15181e"),f=new qt("#8c929c"),d=new qt("#a3a9b2"),p=new qt("#262b33"),S=new ke().setFromAxisAngle(new lt(1,0,0),-1.25),M=new lt(r[0],r[1]-2/2-.11,0),A=Array.from({length:192},(Wt,Yt)=>Math.abs(Math.sin(Yt*91.7+3.1)*15731.743)%1),w=(Wt,Yt)=>q(F((Yt-.12-A[Wt]*.2)/.07)),k=(Wt,Yt,te,Ae)=>{Wt.k=Yt,Wt.h=te/.3/Yt,Wt.d=Ae/.16/Yt},B=[],$=r[1]+2/2,it=r[1]-2/2,tt=r[0]-3.2/2,at=r[0]+3.2/2,ft=.11;for(let Wt=0;Wt<16;Wt++)B.push([tt+(Wt+.5)*x,$+ft/2,0,x,ft,.06,h,0]),B.push([tt+(Wt+.5)*x,it-ft/2,0,x,ft,.06,h,0]);for(let Wt=0;Wt<12;Wt++)B.push([tt-ft/2,$-(Wt+.5)*g,0,ft,g,.06,h,0]),B.push([at+ft/2,$-(Wt+.5)*g,0,ft,g,.06,h,0]);for(let[Wt,Yt]of[[tt-ft/2,$+ft/2],[at+ft/2,$+ft/2],[tt-ft/2,it-ft/2],[at+ft/2,it-ft/2]])B.push([Wt,Yt,0,ft,ft,.06,h,0]);let bt=3.2+.3,Bt=1.3;for(let Wt=0;Wt<6;Wt++)for(let Yt=0;Yt<16;Yt++)B.push([-1.5+(Yt+.5)*.1875,(Wt+.5)*.085+.1,.025,.165,.07,.03,l,1]);for(let Wt=0;Wt<4;Wt++)for(let Yt=0;Yt<9;Yt++){let te=Wt>=2&&Yt>=3&&Yt<=5;B.push([-bt/2+(Yt+.5)*(bt/9),(Wt+.5)*(Bt/4),-.02,bt/9+.002,Bt/4+.002,.05,te?d:f,1])}let Ot=(Wt,Yt,te,Ae)=>Ae.set(Wt,-Yt,te).applyQuaternion(S).add(M),ie=Array.from({length:192},(Wt,Yt)=>Yt*67%192),be=new qt,me=new qt,se=new lt,Ne=(Wt,Yt)=>(te,Ae,qe,Ke)=>{Gt(Wt,te,qe,Ke),qe.p.x*=Yt},Gt=(Wt,Yt,te,Ae)=>{if(te.q.identity(),te.g=0,Yt<192){let Ke=Yt%16,de=Math.floor(Yt/16),Xe=w(Yt,Ae),[Pi,Ds,Nr,Us,Yi,zo,mi,Dr]=B[ie[Yt]];se.set(tt+(Ke+.5)*x,$-(de+.5)*g,.06),Dr?Ot(Pi,Ds,Nr,te.p):te.p.set(Pi,Ds,Nr),te.p.lerpVectors(se,te.p,Xe),te.p.z+=Math.sin(Xe*Math.PI)*(.5+A[Yt]*.6),Dr&&Xe>0&&te.q.slerpQuaternions(te.q.identity(),S,Xe),k(te,Le(x-.012,Us,Xe),Le(g-.012,Yi,Xe),Le(.05,zo,Xe)),te.c=be.copy(Wt[Yt]).lerp(me.copy(mi),Xe);return}let qe=q(F((Ae-.4)/.16));if(Yt===192){te.p.set(r[0],r[1],-.045),k(te,3.2+.26,2+.26,.04),te.c=p;return}if(Yt===193){te.p.set(e[0]+(1-qe)*1.2,e[1],a),k(te,(i+.09)*Math.max(.001,qe),(s+.12)*Math.max(.001,qe),.09),te.c=h;return}te.p.set(r[0],r[1],-.2),te.k=.001},we=new Si(new Uint8Array([0,0,0,255]),1,1);we.needsUpdate=!0;let ge=new Si(new Uint8Array(A.flatMap(Wt=>[Math.round(Wt*255),0,0,255])),16,12);ge.needsUpdate=!0;let Hn=(Wt,Yt,te,Ae)=>new Be({transparent:!0,depthWrite:!1,uniforms:{t0:{value:we},t1:{value:we},t2:{value:we},lags:{value:ge},h:{value:new lt(1,0,0)},view:{value:Wt},scroll:{value:0},reveal:{value:1},alpha:{value:0},grid:{value:new $t(...Ae)},size:{value:new $t(...Yt)},radius:{value:te}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t0,t1,t2,lags;uniform vec3 h;uniform float view,scroll,reveal,alpha,radius;uniform vec2 grid,size;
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
        }`}),We=[];for(let Wt of document.querySelectorAll('[data-scene^="case-"]')){let Yt=Wt.dataset.scene,te=Array.from({length:192},(de,Xe)=>new qt(`#${Wt.dataset.mosaic.slice(Xe*6,Xe*6+6)}`)),Ae=Wt.classList.contains("right")?-1:1;Dt[Yt]={...yt,pose:[.14,-.42*Ae,0],bulk:1.2,flip:!0,place:ee(Ne(te,Ae))};let qe=new Oe(new Cn(3.2,2),Hn(2/3.2,[3.2,2],.008,[16,12]));qe.position.set(r[0]*Ae,r[1],.03);let Ke=new Oe(new Cn(i,s),Hn(s/i,[i,s],.08,[1,1]));for(let de of[qe,Ke])de.layers.set(1),de.visible=!1,O.add(de);We.push({el:Wt,shape:Dt[Yt],laptop:qe,phone:Ke,side:Ae,asked:!1})}let Xi=new ke,Vn=new lt(0,1,0);Dt.clientele={...yt,pose:[.32,0,0],bulk:1,full:1,flip:!0,place:ee((Wt,Yt,te)=>{let Ae=Wt%80,qe=Math.floor(Wt/80),Ke=Ae/80*Math.PI*2+Yt*.04*(qe===1?-1:1),de=3.3+qe*.36;te.p.set(Math.sin(Ke)*de,-2.05,Math.cos(Ke)*de-1.6),te.q.copy(Xi.setFromAxisAngle(Vn,Ke)),k(te,.22,.035,.28),te.g=Math.abs(Math.sin(Wt*12.9898)*43758.5453)%1>.88?1:0,te.c=null})};let Gn=(Wt,Yt)=>{let te=new cr;Promise.all(Yt.split(" ").map(Ae=>te.loadAsync(Ae))).then(Ae=>{let qe=Wt.uniforms,Ke=[0,0,0];Ae.slice(0,3).forEach((de,Xe)=>{de.colorSpace=rn,de.anisotropy=c.capabilities.getMaxAnisotropy(),Ke[Xe]=de.image.height/de.image.width,qe[`t${Xe}`].value=de}),qe.h.value.set(...Ke),Wt.userData.ready=!0},Ae=>console.warn("A project picture did not load.",Ae))},ue=new Ni(Z,new On({colorWrite:!1}),V);ue.instanceMatrix=K.instanceMatrix,ue.frustumCulled=!1,ue.layers.set(1),ue.renderOrder=-1,O.add(ue);let Ge=!1,vn=(Wt,Yt,te,Ae,qe)=>{Ge=!1;for(let de of We){let Xe=(Wt===de.shape?1-te:0)+(Yt===de.shape?te:0),Pi=Wt===de.shape?Ae:qe,Ds=Tt.indexOf(de.el);!de.asked&&Ds>=0&&Math.abs(Ds-st)<1.6&&(de.asked=!0,Gn(de.laptop.material,de.el.dataset.desk),Gn(de.phone.material,de.el.dataset.phone));let Nr=q(F((Pi-.4)/.56)),Us=q(F((Pi-.4)/.16)),Yi=Wt===de.shape&&Yt!==de.shape?te:0,zo=Yi?Math.min(Pi,.39-.27*F(Yi*2.4)):Pi;for(let[mi,Dr,th]of[[de.laptop,zo,1],[de.phone,1,Us*(1-F(Yi*4))]]){let Ur=mi.material.uniforms,nl=mi.material.userData.ready?Math.min(1,(mi.material.userData.fade??0)+.04):0;mi.material.userData.fade=nl,Ur.alpha.value=(Yi?1:Xe)*th*nl,Ur.reveal.value=Dr,Ur.scroll.value=Nr,mi.visible=Ur.alpha.value>.002,Ge||=mi.visible}de.phone.position.set((e[0]+(1-Us)*1.2)*de.side,e[1],a+.05),de.phone.scale.setScalar(Math.max(.001,Us))}let Ke=We.reduce((de,Xe)=>de+((Wt===Xe.shape?1-te:0)+(Yt===Xe.shape?te:0))*(1-F(((Wt===Xe.shape?Ae:qe)-.12)/.27)),0);nt.metalness=1-.72*F(Ke),nt.roughness=.17+.33*F(Ke),De.enabled=Ge};class Re extends gn{constructor(){super(),this.needsSwap=!0,this.target=new Ue(1,1,{samples:4}),this.quad=new Kn(new Be({uniforms:{base:{value:null},over:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D base,over;
            vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
            void main(){vec4 b=texture2D(base,v),o=texture2D(over,v);gl_FragColor=vec4(mix(b.rgb,srgb(o.rgb/max(o.a,1e-4)),o.a),1.);}`}))}setSize(Yt,te){this.target.setSize(Yt,te)}render(Yt,te,Ae){let qe=t.background,Ke=Yt.getClearColor(new qt),de=Yt.getClearAlpha();t.background=null,o.layers.set(1),Yt.setRenderTarget(this.target),Yt.setClearColor(0,0),Yt.clear(),Yt.render(t,o),o.layers.set(0),t.background=qe,Yt.setClearColor(Ke,de),this.quad.material.uniforms.base.value=Ae.texture,this.quad.material.uniforms.over.value=this.target.texture,Yt.setRenderTarget(this.renderToScreen?null:te),this.quad.render(Yt)}}let De=new Re;return De.enabled=!1,_e.addPass(De),vn})(),Kt=[1,1.25,1.5,1.5,2],ne=[!1,!1,!1,!0,!0],Q=1,z=1,ut=!0,Et=innerWidth*innerHeight>15e5?3:4,vt=()=>{Q=el.clientWidth,z=el.clientHeight,ut=Q>900;let _=F(devicePixelRatio,ut?1.5:1,ut?2:1.75),v=Math.max(1,Math.min(_,Kt[Et]));Ut.enabled=ne[Et],c.setPixelRatio(v),c.setSize(Q,z,!1),_e.setPixelRatio(v),_e.setSize(Q,z),o.aspect=Q/z,o.updateProjectionMatrix()};addEventListener("resize",vt),vt();let Tt,Nt,Mt=()=>{Tt=[...document.querySelectorAll("main:not([hidden]) [data-scene], .foot")],Nt=Tt.map(()=>0)};Mt();let xt=()=>{let _=scrollY,v=0;return Tt.forEach((r,x)=>{let g=r.offsetTop,i=g+r.offsetHeight-innerHeight;_>=g&&(v=x),Nt[x]=F((_-g)/Math.max(1,i-g));let s=Tt[x+1]?.offsetTop;s&&_>i&&_<s&&(v=x+q(F((_-i)/(s-i))))}),v},wt={x:0,y:0,tx:0,ty:0};matchMedia("(pointer: fine)").matches&&addEventListener("pointermove",_=>{wt.tx=_.clientX/innerWidth-.5,wt.ty=_.clientY/innerHeight-.5});let st=xt(),_t=[...Nt],pt=0,Ft=0,Rt=0,Lt=performance.now(),Qt=Lt;addEventListener("pagechange",()=>{Mt(),st=xt(),_t=[...Nt],qi=!0});let ce=()=>({p:new lt,q:new ke,k:0,g:0,h:1,d:1,col:new qt}),It=(_,v)=>{_.p.copy(v.p),_.q.copy(v.q),_.k=v.k,_.g=v.g,_.h=v.h,_.d=v.d,_.col.copy(v.col)},Jt=Array.from({length:V},ce),le=Array.from({length:V},ce),kt={x:0,y:0,z:0,size:1,slide:0,rise:0,core:0,land:0},ve=document.querySelector(".view"),Ie={...kt},Fe="",qi=!1,Fn=1,Wi=0,Lr=(_,v,r)=>{let x=document.documentElement.dataset.menu??"";(x!==Fe||qi)&&(x!==Fe&&(Wi=Ls?.9:0),Fe=x,qi=!1,Jt.forEach((tt,at)=>It(le[at],tt)),Ie={...kt},Fn=Ls?1:0),Fn=Math.min(1,Fn+r/1.1),Wi=Math.min(.9,Wi+r/2.2);let g=Tt.length-1,i=Math.min(g,Math.floor(st)),s=Math.min(g,i+1),e=Fe?0:st-i,a=q(e),h=Dt[Fe||Tt[i].dataset.scene],l=Dt[Fe||Tt[s].dataset.scene],f=Fe?Wi:_t[i],d=Fe?0:_t[s],p=(tt,at)=>at.full?0:tt.classList.contains("right")?-.22:.238,S=Fe||ut?0:Le(+(Tt[i].dataset.tight??0),+(Tt[s].dataset.tight??0),a),M=tt=>Le(h[tt],l[tt],a),A=tt=>q(F(Math.max(h[tt]&&1-e*1.6,l[tt]&&1-(1-e)*1.6)));for(let tt=0;tt<V;tt++){Vt.h=Vt.d=Xt.h=Xt.d=1,Vt.c=Xt.c=null,h.place(tt,Rt,Vt,f),Vt.col.copy(Vt.c??ye.copy(rt).lerp(ht,Vt.g));let at=q(F(e*1.5-et[tt]*.5));if(at>0){l.place(tt,Rt,Xt,d),Vt.p.lerp(Xt.p,at),Vt.q.slerp(Xt.q,at),Vt.k=Le(Vt.k,Xt.k,at),Vt.g=Le(Vt.g,Xt.g,at),Vt.h=Le(Vt.h,Xt.h,at),Vt.d=Le(Vt.d,Xt.d,at),Xt.col.copy(Xt.c??ye.copy(rt).lerp(ht,Xt.g));let ft=Math.sin(at*Math.PI);h.flip&&l.flip&&!Fe&&tt<192?(at>=.5&&Vt.col.copy(Xt.col),Vt.p.z+=ft*.35,Vt.q.multiply(R.setFromAxisAngle(J.set(0,1,0),at*Math.PI))):(Vt.col.lerp(Xt.col,at),Vt.p.multiplyScalar(1+ft*(.12+et[tt*7%V]*.4)),Vt.q.multiply(R.setFromAxisAngle(H.set(.6,.8,0),ft*(et[tt]-.5)*3)))}if(Fn<1){let ft=q(F(Fn*1.5-et[tt]*.5)),bt=le[tt],Bt=Math.sin(ft*Math.PI);Vt.p.lerpVectors(bt.p,Vt.p,ft).multiplyScalar(1+Bt*(.1+et[tt*7%V]*.35)),Vt.q.copy(Pt.copy(bt.q).slerp(Vt.q,ft)).multiply(R.setFromAxisAngle(H.set(.6,.8,0),Bt*(et[tt]-.5)*2.5));for(let Ot of["k","g","h","d"])Vt[Ot]=Le(bt[Ot],Vt[Ot],ft);Vt.col.lerpColors(bt.col,Vt.col,ft)}if(It(Jt[tt],Vt),v<1){let ft=1-q(F(v*1.5-et[tt]*.5));Vt.p.multiplyScalar(1+ft*(1.5+et[tt]*4)),Vt.k*=1-ft}K.setMatrixAt(tt,mt.compose(Vt.p,Vt.q,Me.set(Vt.k,Vt.k*Vt.h,Vt.k*Vt.d))),K.setColorAt(tt,Vt.col)}K.instanceMatrix.needsUpdate=K.instanceColor.needsUpdate=!0,Ve(h,l,a,f,d);let w=tt=>Le(h.pose[tt],l.pose[tt],a),k=M("spin")*Rt,B=Fe&&!ut?ve.getBoundingClientRect():null,$={x:w(0),y:w(1)+k,z:w(2),size:B?h.bulk*Math.min(B.height*1.1,B.width*1.05)/z:Fe?h.bulk*Math.min(.74,.4*Q/z):Le(_,1,M("full"))*M("bulk")*(1-S*.3),slide:B?(B.left+B.width/2)/Q-.5:Fe?.325:ut?Le(p(Tt[i],h),p(Tt[s],l),a):0,rise:B?.5-(B.top+B.height/2)/z:ut?0:Le(.22,.12,M("full"))+M("up")+S*.065,core:A("core"),land:Fe?0:Le(+(h===Dt.gulf),+(l===Dt.gulf),a)};if($.land>0){let tt=F(1-He.getBoundingClientRect().top/z),at=z/6.54,ft=ut?Math.min(1.06,Q/1340/(z/810))*Math.min(1,(1-tt)*1.4):.7*Q/390/(z/844),bt={size:ft,slide:.45-2.5*at*ft/Q,rise:ut?tt/2-.02:tt*.3-.12};for(let Bt in bt)$[Bt]=Le($[Bt],bt[Bt],$.land)}Ie.y+=Math.round(($.y-Ie.y)/W)*W;let it=q(Fn);sn.material.uniforms.warm.value=Le(sn.material.uniforms.warm.value,M("warm"),Ls?1:.12);for(let tt in $)kt[tt]=Le(Ie[tt],$[tt],it);Y.visible=kt.core>.01,Y.scale.setScalar(Math.max(.001,kt.core)*(1+Math.sin(Rt*1.6)*.03)),O.rotation.set(kt.x+wt.y*.22,kt.y+wt.x*.45+Math.sin(Rt*.25)*.06,kt.z),O.scale.setScalar(kt.size),o.setViewOffset(Q,z,-Q*kt.slide,z*kt.rise,Q,z),Te(kt.land)},Ns=_=>{requestAnimationFrame(Ns);let v=_-Lt,r=Math.min(.05,v/1e3);Fn<1?Ft=pt=0:_-Qt>900&&v<400&&(Ft++,pt+=v,Ft===20&&(Et>0&&pt/Ft>21&&(Et=Math.max(0,Et-(pt/Ft>34?2:1)),vt()),Ft=pt=0)),Lt=_,Ls||(Rt+=r);let x=xt(),g=Ls?1:1-Math.exp(-r*7);st=Le(st,x,g),Nt.forEach((e,a)=>{_t[a]=Le(_t[a],e,g)}),wt.x=Le(wt.x,wt.tx,g*.5),wt.y=Le(wt.y,wt.ty,g*.5);let i=Ls?1:1-Math.pow(1-F((_-Qt)/2600),3),s=ut?1:F(Q/430,.72,1.15)*.6;Lr(s,i,r),an.rotation.y=Rt*.012+st*.2,an.position.y=st*.25,o.position.set(wt.x*.6,.25-wt.y*.5,Le(12.5,11.4,i)),o.lookAt(0,0,0),oe.visible&&(O.updateMatrixWorld(),o.updateMatrixWorld()),Mn(kt.land,_t[Tt.length-1]),_e.render(r)};requestAnimationFrame(Ns)}try{W1()}catch(c){console.warn("3D is not available here; showing the plain page.",c),document.documentElement.classList.add("flat")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
