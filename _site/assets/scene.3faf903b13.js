(()=>{var ul=0,Qo=1,fl=2;var Js=1,dl=2,cs=3,Mi=0,on=1,hn=2,ti=0,hs=1,Ci=2,Jo=3,$o=4,pl=5;var Pi=100,ml=101,gl=102,Ml=103,_l=104,xl=200,yl=201,vl=202,Sl=203,Ko=204,jo=205,bl=206,Al=207,El=208,Tl=209,wl=210,Rl=211,Cl=212,Pl=213,Il=214,qr=0,Wr=1,Xr=2,Ji=3,Yr=4,Zr=5,Qr=6,Jr=7,t0=0,Fl=1,kl=2,Bn=0,$s=1,Ks=2,js=3,Ii=4,tr=5,er=6,nr=7;var e0=300,Fi=301,us=302,ya=303,va=304,$r=1e3,kn=1001,Kr=1002,qe=1003,Ll=1004;var ir=1005;var rn=1006,Sa=1007;var ei=1008;var un=1009,n0=1010,i0=1011,fs=1012,ba=1013,Cn=1014,vn=1015,Oe=1016,Aa=1017,Ea=1018,ki=1020,s0=35902,r0=35899,a0=1021,o0=1022,Pn=1023,Jn=1026,ni=1027,Ta=1028,wa=1029,_i=1030,Ra=1031;var Ca=1033,sr=33776,rr=33777,ar=33778,or=33779,Pa=35840,Ia=35841,Fa=35842,ka=35843,La=36196,Na=37492,Da=37496,Ua=37488,Oa=37489,lr=37490,Ba=37491,za=37808,Ga=37809,Va=37810,Ha=37811,qa=37812,Wa=37813,Xa=37814,Ya=37815,Za=37816,Qa=37817,Ja=37818,$a=37819,Ka=37820,ja=37821,to=36492,eo=36494,no=36495,io=36283,so=36284,cr=36285,ro=36286;var Ps=2300,jr=2301,Vr=2302,Go=2303,Vo=2400,Ho=2401,qo=2402;var Nl=3200;var ao=0,Dl=1,ii="",Ke="srgb",Is="srgb-linear",Fs="linear",me="srgb";var Hr=7680;var Ul=519,Ol=512,Bl=513,zl=514,l0=515,Gl=516,Vl=517,c0=518,h0=519,Hl=35044;var u0="300 es",yn=2e3,$i=2001;function kc(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}function Lc(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function ks(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function ql(){let c=ks("canvas");return c.style.display="block",c}var U0={},Ki=null;function f0(...c){let t="THREE."+c.shift();Ki?Ki("log",t,...c):console.log(t,...c)}function Wl(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=c[1];n&&n.isStackTrace?c[0]+=" "+n.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function te(...c){c=Wl(c);let t="THREE."+c.shift();if(Ki)Ki("warn",t,...c);else{let n=c[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...c)}}function ee(...c){c=Wl(c);let t="THREE."+c.shift();if(Ki)Ki("error",t,...c);else{let n=c[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...c)}}function ws(...c){let t=c.join(" ");t in U0||(U0[t]=!0,te(...c))}function Xl(c,t,n){return new Promise(function(o,u){function m(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:u();break;case c.TIMEOUT_EXPIRED:setTimeout(m,n);break;default:o()}}setTimeout(m,n)})}var Yl={[qr]:qr,[Xr]:Qr,[Yr]:Yr,[Ji]:Zr,[Wr]:Wr,[Qr]:Xr,[Jr]:Jr,[Zr]:Ji},Ln=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let o=this._listeners;o[t]===void 0&&(o[t]=[]),o[t].indexOf(n)===-1&&o[t].push(n)}hasEventListener(t,n){let o=this._listeners;return o===void 0?!1:o[t]!==void 0&&o[t].indexOf(n)!==-1}removeEventListener(t,n){let o=this._listeners;if(o===void 0)return;let u=o[t];if(u!==void 0){let m=u.indexOf(n);m!==-1&&u.splice(m,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let o=n[t.type];if(o!==void 0){t.target=this;let u=o.slice(0);for(let m=0,x=u.length;m<x;m++)u[m].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],O0=1234567,Rs=Math.PI/180,ji=180/Math.PI;function ds(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Je[c&255]+Je[c>>8&255]+Je[c>>16&255]+Je[c>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[n&63|128]+Je[n>>8&255]+"-"+Je[n>>16&255]+Je[n>>24&255]+Je[o&255]+Je[o>>8&255]+Je[o>>16&255]+Je[o>>24&255]).toLowerCase()}function he(c,t,n){return Math.max(t,Math.min(n,c))}function d0(c,t){return(c%t+t)%t}function Nc(c,t,n,o,u){return o+(c-t)*(u-o)/(n-t)}function Dc(c,t,n){return c!==t?(n-c)/(t-c):0}function Cs(c,t,n){return(1-n)*c+n*t}function Uc(c,t,n,o){return Cs(c,t,1-Math.exp(-n*o))}function Oc(c,t=1){return t-Math.abs(d0(c,t*2)-t)}function Bc(c,t,n){return c<=t?0:c>=n?1:(c=(c-t)/(n-t),c*c*(3-2*c))}function zc(c,t,n){return c<=t?0:c>=n?1:(c=(c-t)/(n-t),c*c*c*(c*(c*6-15)+10))}function Gc(c,t){return c+Math.floor(Math.random()*(t-c+1))}function Vc(c,t){return c+Math.random()*(t-c)}function Hc(c){return c*(.5-Math.random())}function qc(c){c!==void 0&&(O0=c);let t=O0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wc(c){return c*Rs}function Xc(c){return c*ji}function Yc(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function Zc(c){return Math.pow(2,Math.ceil(Math.log(c)/Math.LN2))}function p0(c){return Math.pow(2,Math.floor(Math.log(c)/Math.LN2))}function Qc(c,t,n,o,u){let m=Math.cos,x=Math.sin,b=m(n/2),T=x(n/2),E=m((t+o)/2),P=x((t+o)/2),U=m((t-o)/2),I=x((t-o)/2),L=m((o-t)/2),H=x((o-t)/2);switch(u){case"XYX":c.set(b*P,T*U,T*I,b*E);break;case"YZY":c.set(T*I,b*P,T*U,b*E);break;case"ZXZ":c.set(T*U,T*I,b*P,b*E);break;case"XZX":c.set(b*P,T*H,T*L,b*E);break;case"YXY":c.set(T*L,b*P,T*H,b*E);break;case"ZYZ":c.set(T*H,T*L,b*P,b*E);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function m0(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zl(c,t){if(t.constructor===Float32Array)return c;let n=m0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/n,-1)}function Ql(c,t){if(t.constructor===Float32Array)return c;let n=m0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*n)}var g0={DEG2RAD:Rs,RAD2DEG:ji,generateUUID:ds,clamp:he,euclideanModulo:d0,mapLinear:Nc,inverseLerp:Dc,lerp:Cs,damp:Uc,pingpong:Oc,smoothstep:Bc,smootherstep:zc,randInt:Gc,randFloat:Vc,randFloatSpread:Hc,seededRandom:qc,degToRad:Wc,radToDeg:Xc,isPowerOfTwo:Yc,ceilPowerOfTwo:Zc,floorPowerOfTwo:p0,setQuaternionFromProperEuler:Qc,normalize:Ql,denormalize:Zl},Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,o=this.y,u=t.elements;return this.x=u[0]*n+u[3]*o+u[6],this.y=u[1]*n+u[4]*o+u[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=he(this.x,t.x,n.x),this.y=he(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=he(this.x,t,n),this.y=he(this.y,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(he(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(he(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y;return n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let o=Math.cos(n),u=Math.sin(n),m=this.x-t.x,x=this.y-t.y;return this.x=m*o-x*u+t.x,this.y=m*u+x*o+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,n=0,o=0,u=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=o,this._w=u}static slerpFlat(t,n,o,u,m,x,b){let T=o[u+0],E=o[u+1],P=o[u+2],U=o[u+3],I=m[x+0],L=m[x+1],H=m[x+2],Y=m[x+3];if(U!==Y||T!==I||E!==L||P!==H){let D=T*I+E*L+P*H+U*Y;D<0&&(I=-I,L=-L,H=-H,Y=-Y,D=-D);let k=1-b;if(D<.9995){let V=Math.acos(D),W=Math.sin(V);k=Math.sin(k*V)/W,b=Math.sin(b*V)/W,T=T*k+I*b,E=E*k+L*b,P=P*k+H*b,U=U*k+Y*b}else{T=T*k+I*b,E=E*k+L*b,P=P*k+H*b,U=U*k+Y*b;let V=1/Math.sqrt(T*T+E*E+P*P+U*U);T*=V,E*=V,P*=V,U*=V}}t[n]=T,t[n+1]=E,t[n+2]=P,t[n+3]=U}static multiplyQuaternionsFlat(t,n,o,u,m,x){let b=o[u],T=o[u+1],E=o[u+2],P=o[u+3],U=m[x],I=m[x+1],L=m[x+2],H=m[x+3];return t[n]=b*H+P*U+T*L-E*I,t[n+1]=T*H+P*I+E*U-b*L,t[n+2]=E*H+P*L+b*I-T*U,t[n+3]=P*H-b*U-T*I-E*L,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,o,u){return this._x=t,this._y=n,this._z=o,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let o=t._x,u=t._y,m=t._z,x=t._order,b=Math.cos,T=Math.sin,E=b(o/2),P=b(u/2),U=b(m/2),I=T(o/2),L=T(u/2),H=T(m/2);switch(x){case"XYZ":this._x=I*P*U+E*L*H,this._y=E*L*U-I*P*H,this._z=E*P*H+I*L*U,this._w=E*P*U-I*L*H;break;case"YXZ":this._x=I*P*U+E*L*H,this._y=E*L*U-I*P*H,this._z=E*P*H-I*L*U,this._w=E*P*U+I*L*H;break;case"ZXY":this._x=I*P*U-E*L*H,this._y=E*L*U+I*P*H,this._z=E*P*H+I*L*U,this._w=E*P*U-I*L*H;break;case"ZYX":this._x=I*P*U-E*L*H,this._y=E*L*U+I*P*H,this._z=E*P*H-I*L*U,this._w=E*P*U+I*L*H;break;case"YZX":this._x=I*P*U+E*L*H,this._y=E*L*U+I*P*H,this._z=E*P*H-I*L*U,this._w=E*P*U-I*L*H;break;case"XZY":this._x=I*P*U-E*L*H,this._y=E*L*U-I*P*H,this._z=E*P*H+I*L*U,this._w=E*P*U+I*L*H;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+x)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let o=n/2,u=Math.sin(o);return this._x=t.x*u,this._y=t.y*u,this._z=t.z*u,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,o=n[0],u=n[4],m=n[8],x=n[1],b=n[5],T=n[9],E=n[2],P=n[6],U=n[10],I=o+b+U;if(I>0){let L=.5/Math.sqrt(I+1);this._w=.25/L,this._x=(P-T)*L,this._y=(m-E)*L,this._z=(x-u)*L}else if(o>b&&o>U){let L=2*Math.sqrt(1+o-b-U);this._w=(P-T)/L,this._x=.25*L,this._y=(u+x)/L,this._z=(m+E)/L}else if(b>U){let L=2*Math.sqrt(1+b-o-U);this._w=(m-E)/L,this._x=(u+x)/L,this._y=.25*L,this._z=(T+P)/L}else{let L=2*Math.sqrt(1+U-o-b);this._w=(x-u)/L,this._x=(m+E)/L,this._y=(T+P)/L,this._z=.25*L}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let o=t.dot(n)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,n){let o=this.angleTo(t);if(o===0)return this;let u=Math.min(1,n/o);return this.slerp(t,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let o=t._x,u=t._y,m=t._z,x=t._w,b=n._x,T=n._y,E=n._z,P=n._w;return this._x=o*P+x*b+u*E-m*T,this._y=u*P+x*T+m*b-o*E,this._z=m*P+x*E+o*T-u*b,this._w=x*P-o*b-u*T-m*E,this._onChangeCallback(),this}slerp(t,n){let o=t._x,u=t._y,m=t._z,x=t._w,b=this.dot(t);b<0&&(o=-o,u=-u,m=-m,x=-x,b=-b);let T=1-n;if(b<.9995){let E=Math.acos(b),P=Math.sin(E);T=Math.sin(T*E)/P,n=Math.sin(n*E)/P,this._x=this._x*T+o*n,this._y=this._y*T+u*n,this._z=this._z*T+m*n,this._w=this._w*T+x*n,this._onChangeCallback()}else this._x=this._x*T+o*n,this._y=this._y*T+u*n,this._z=this._z*T+m*n,this._w=this._w*T+x*n,this.normalize();return this}slerpQuaternions(t,n,o){return this.copy(t).slerp(n,o)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),o=Math.random(),u=Math.sqrt(1-o),m=Math.sqrt(o);return this.set(u*Math.sin(t),u*Math.cos(t),m*Math.sin(n),m*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ct=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,o=0){this.x=t,this.y=n,this.z=o}set(t,n,o){return o===void 0&&(o=this.z),this.x=t,this.y=n,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(B0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(B0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,o=this.y,u=this.z,m=t.elements;return this.x=m[0]*n+m[3]*o+m[6]*u,this.y=m[1]*n+m[4]*o+m[7]*u,this.z=m[2]*n+m[5]*o+m[8]*u,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,o=this.y,u=this.z,m=t.elements,x=1/(m[3]*n+m[7]*o+m[11]*u+m[15]);return this.x=(m[0]*n+m[4]*o+m[8]*u+m[12])*x,this.y=(m[1]*n+m[5]*o+m[9]*u+m[13])*x,this.z=(m[2]*n+m[6]*o+m[10]*u+m[14])*x,this}applyQuaternion(t){let n=this.x,o=this.y,u=this.z,m=t.x,x=t.y,b=t.z,T=t.w,E=2*(x*u-b*o),P=2*(b*n-m*u),U=2*(m*o-x*n);return this.x=n+T*E+x*U-b*P,this.y=o+T*P+b*E-m*U,this.z=u+T*U+m*P-x*E,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,o=this.y,u=this.z,m=t.elements;return this.x=m[0]*n+m[4]*o+m[8]*u,this.y=m[1]*n+m[5]*o+m[9]*u,this.z=m[2]*n+m[6]*o+m[10]*u,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=he(this.x,t.x,n.x),this.y=he(this.y,t.y,n.y),this.z=he(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=he(this.x,t,n),this.y=he(this.y,t,n),this.z=he(this.z,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(he(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let o=t.x,u=t.y,m=t.z,x=n.x,b=n.y,T=n.z;return this.x=u*T-m*b,this.y=m*x-o*T,this.z=o*b-u*x,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let o=t.dot(this)/n;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let o=this.dot(t)/n;return Math.acos(he(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,o=this.y-t.y,u=this.z-t.z;return n*n+o*o+u*u}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,o){let u=Math.sin(n)*t;return this.x=u*Math.sin(o),this.y=Math.cos(n)*t,this.z=u*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,o){return this.x=t*Math.sin(n),this.y=o,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),u=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=o,this.z=u,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,o=Math.sqrt(1-n*n);return this.x=o*Math.cos(t),this.y=n,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new ct,B0=new Pe,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,n,o,u,m,x,b,T,E){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,o,u,m,x,b,T,E)}set(t,n,o,u,m,x,b,T,E){let P=this.elements;return P[0]=t,P[1]=u,P[2]=b,P[3]=n,P[4]=m,P[5]=T,P[6]=o,P[7]=x,P[8]=E,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],this}extractBasis(t,n,o){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,u=n.elements,m=this.elements,x=o[0],b=o[3],T=o[6],E=o[1],P=o[4],U=o[7],I=o[2],L=o[5],H=o[8],Y=u[0],D=u[3],k=u[6],V=u[1],W=u[4],J=u[7],nt=u[2],K=u[5],O=u[8];return m[0]=x*Y+b*V+T*nt,m[3]=x*D+b*W+T*K,m[6]=x*k+b*J+T*O,m[1]=E*Y+P*V+U*nt,m[4]=E*D+P*W+U*K,m[7]=E*k+P*J+U*O,m[2]=I*Y+L*V+H*nt,m[5]=I*D+L*W+H*K,m[8]=I*k+L*J+H*O,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[1],u=t[2],m=t[3],x=t[4],b=t[5],T=t[6],E=t[7],P=t[8];return n*x*P-n*b*E-o*m*P+o*b*T+u*m*E-u*x*T}invert(){let t=this.elements,n=t[0],o=t[1],u=t[2],m=t[3],x=t[4],b=t[5],T=t[6],E=t[7],P=t[8],U=P*x-b*E,I=b*T-P*m,L=E*m-x*T,H=n*U+o*I+u*L;if(H===0)return this.set(0,0,0,0,0,0,0,0,0);let Y=1/H;return t[0]=U*Y,t[1]=(u*E-P*o)*Y,t[2]=(b*o-u*x)*Y,t[3]=I*Y,t[4]=(P*n-u*T)*Y,t[5]=(u*m-b*n)*Y,t[6]=L*Y,t[7]=(o*T-E*n)*Y,t[8]=(x*n-o*m)*Y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,o,u,m,x,b){let T=Math.cos(m),E=Math.sin(m);return this.set(o*T,o*E,-o*(T*x+E*b)+x+t,-u*E,u*T,-u*(-E*x+T*b)+b+n,0,0,1),this}scale(t,n){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(t,n)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-t)),this}translate(t,n){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,o,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,o=t.elements;for(let u=0;u<9;u++)if(n[u]!==o[u])return!1;return!0}fromArray(t,n=0){for(let o=0;o<9;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t}clone(){return new this.constructor().fromArray(this.elements)}},So=new ie,z0=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G0=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jc(){let c={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(u,m,x){return this.enabled===!1||m===x||!m||!x||(this.spaces[m].transfer===me&&(u.r=Qn(u.r),u.g=Qn(u.g),u.b=Qn(u.b)),this.spaces[m].primaries!==this.spaces[x].primaries&&(u.applyMatrix3(this.spaces[m].toXYZ),u.applyMatrix3(this.spaces[x].fromXYZ)),this.spaces[x].transfer===me&&(u.r=Qi(u.r),u.g=Qi(u.g),u.b=Qi(u.b))),u},workingToColorSpace:function(u,m){return this.convert(u,this.workingColorSpace,m)},colorSpaceToWorking:function(u,m){return this.convert(u,m,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===ii?Fs:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,m=this.workingColorSpace){return u.fromArray(this.spaces[m].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,m,x){return u.copy(this.spaces[x].fromXYZ).multiply(this.spaces[m].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],o=[.3127,.329];return c.define({[Is]:{primaries:t,whitePoint:o,transfer:Fs,toXYZ:z0,fromXYZ:G0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:o,transfer:me,toXYZ:z0,fromXYZ:G0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),c}var ce=Jc();function Qn(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function Qi(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var Ni,ta=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let o;if(t instanceof HTMLCanvasElement)o=t;else{Ni===void 0&&(Ni=ks("canvas")),Ni.width=t.width,Ni.height=t.height;let u=Ni.getContext("2d");t instanceof ImageData?u.putImageData(t,0,0):u.drawImage(t,0,0,t.width,t.height),o=Ni}return o.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ks("canvas");n.width=t.width,n.height=t.height;let o=n.getContext("2d");o.drawImage(t,0,0,t.width,t.height);let u=o.getImageData(0,0,t.width,t.height),m=u.data;for(let x=0;x<m.length;x++)m[x]=Qn(m[x]/255)*255;return o.putImageData(u,0,0),n}else if(t.data){let n=t.data.slice(0);for(let o=0;o<n.length;o++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[o]=Math.floor(Qn(n[o]/255)*255):n[o]=Qn(n[o]);return{data:n,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$c=0,ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let o={uuid:this.uuid,url:""},u=this.data;if(u!==null){let m;if(Array.isArray(u)){m=[];for(let x=0,b=u.length;x<b;x++)u[x].isDataTexture?m.push(bo(u[x].image)):m.push(bo(u[x]))}else m=bo(u);o.url=m}return n||(t.images[this.uuid]=o),o}};function bo(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?ta.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Kc=0,Ao=new ct,an=class c extends Ln{constructor(t=c.DEFAULT_IMAGE,n=c.DEFAULT_MAPPING,o=kn,u=kn,m=rn,x=ei,b=Pn,T=un,E=c.DEFAULT_ANISOTROPY,P=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=ds(),this.name="",this.source=new ts(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=o,this.wrapT=u,this.magFilter=m,this.minFilter=x,this.anisotropy=E,this.format=b,this.internalFormat=null,this.type=T,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=P,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let o=t[n];if(o===void 0){te(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let u=this[n];if(u===void 0){te(`Texture.setValues(): property '${n}' does not exist.`);continue}u&&o&&u.isVector2&&o.isVector2||u&&o&&u.isVector3&&o.isVector3||u&&o&&u.isMatrix3&&o.isMatrix3?u.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),n||(t.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==e0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=e0;an.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,o=0,u=1){this.x=t,this.y=n,this.z=o,this.w=u}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,o,u){return this.x=t,this.y=n,this.z=o,this.w=u,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,o=this.y,u=this.z,m=this.w,x=t.elements;return this.x=x[0]*n+x[4]*o+x[8]*u+x[12]*m,this.y=x[1]*n+x[5]*o+x[9]*u+x[13]*m,this.z=x[2]*n+x[6]*o+x[10]*u+x[14]*m,this.w=x[3]*n+x[7]*o+x[11]*u+x[15]*m,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,o,u,m,T=t.elements,E=T[0],P=T[4],U=T[8],I=T[1],L=T[5],H=T[9],Y=T[2],D=T[6],k=T[10];if(Math.abs(P-I)<.01&&Math.abs(U-Y)<.01&&Math.abs(H-D)<.01){if(Math.abs(P+I)<.1&&Math.abs(U+Y)<.1&&Math.abs(H+D)<.1&&Math.abs(E+L+k-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let W=(E+1)/2,J=(L+1)/2,nt=(k+1)/2,K=(P+I)/4,O=(U+Y)/4,Z=(H+D)/4;return W>J&&W>nt?W<.01?(o=0,u=.707106781,m=.707106781):(o=Math.sqrt(W),u=K/o,m=O/o):J>nt?J<.01?(o=.707106781,u=0,m=.707106781):(u=Math.sqrt(J),o=K/u,m=Z/u):nt<.01?(o=.707106781,u=.707106781,m=0):(m=Math.sqrt(nt),o=O/m,u=Z/m),this.set(o,u,m,n),this}let V=Math.sqrt((D-H)*(D-H)+(U-Y)*(U-Y)+(I-P)*(I-P));return Math.abs(V)<.001&&(V=1),this.x=(D-H)/V,this.y=(U-Y)/V,this.z=(I-P)/V,this.w=Math.acos((E+L+k-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=he(this.x,t.x,n.x),this.y=he(this.y,t.y,n.y),this.z=he(this.z,t.z,n.z),this.w=he(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=he(this.x,t,n),this.y=he(this.y,t,n),this.z=he(this.z,t,n),this.w=he(this.w,t,n),this}clampLength(t,n){let o=this.length();return this.divideScalar(o||1).multiplyScalar(he(o,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,o){return this.x=t.x+(n.x-t.x)*o,this.y=t.y+(n.y-t.y)*o,this.z=t.z+(n.z-t.z)*o,this.w=t.w+(n.w-t.w)*o,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends Ln{constructor(t=1,n=1,o={}){super(),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},o),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=o.depth,this.scissor=new Ee(0,0,t,n),this.scissorTest=!1,this.viewport=new Ee(0,0,t,n),this.textures=[];let u=o.count;for(let m=0;m<u;m++)this.textures[m]=new an({width:t,height:n,depth:o.depth}),this.textures[m].isRenderTargetTexture=!0,this.textures[m].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,o=1){if(this.width!==t||this.height!==n||this.depth!==o){this.width=t,this.height=n,this.depth=o;for(let u=0,m=this.textures.length;u<m;u++)this.textures[u].image.width=t,this.textures[u].image.height=n,this.textures[u].image.depth=o,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let u=Object.assign({},t.textures[n].image);this.textures[n].source=new ts(u)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends ea{constructor(t=1,n=1,o={}){super(t,n,o),this.isWebGLRenderTarget=!0}},Ls=class extends an{constructor(t=null,n=1,o=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:o,depth:u},this.magFilter=qe,this.minFilter=qe,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends an{constructor(t=null,n=1,o=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:o,depth:u},this.magFilter=qe,this.minFilter=qe,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class c{static{this.prototype.isMatrix4=!0}constructor(t,n,o,u,m,x,b,T,E,P,U,I,L,H,Y,D){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,o,u,m,x,b,T,E,P,U,I,L,H,Y,D)}set(t,n,o,u,m,x,b,T,E,P,U,I,L,H,Y,D){let k=this.elements;return k[0]=t,k[4]=n,k[8]=o,k[12]=u,k[1]=m,k[5]=x,k[9]=b,k[13]=T,k[2]=E,k[6]=P,k[10]=U,k[14]=I,k[3]=L,k[7]=H,k[11]=Y,k[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let n=this.elements,o=t.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],n[9]=o[9],n[10]=o[10],n[11]=o[11],n[12]=o[12],n[13]=o[13],n[14]=o[14],n[15]=o[15],this}copyPosition(t){let n=this.elements,o=t.elements;return n[12]=o[12],n[13]=o[13],n[14]=o[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,o){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),o.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this)}makeBasis(t,n,o){return this.set(t.x,n.x,o.x,0,t.y,n.y,o.y,0,t.z,n.z,o.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,o=t.elements,u=1/Di.setFromMatrixColumn(t,0).length(),m=1/Di.setFromMatrixColumn(t,1).length(),x=1/Di.setFromMatrixColumn(t,2).length();return n[0]=o[0]*u,n[1]=o[1]*u,n[2]=o[2]*u,n[3]=0,n[4]=o[4]*m,n[5]=o[5]*m,n[6]=o[6]*m,n[7]=0,n[8]=o[8]*x,n[9]=o[9]*x,n[10]=o[10]*x,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,o=t.x,u=t.y,m=t.z,x=Math.cos(o),b=Math.sin(o),T=Math.cos(u),E=Math.sin(u),P=Math.cos(m),U=Math.sin(m);if(t.order==="XYZ"){let I=x*P,L=x*U,H=b*P,Y=b*U;n[0]=T*P,n[4]=-T*U,n[8]=E,n[1]=L+H*E,n[5]=I-Y*E,n[9]=-b*T,n[2]=Y-I*E,n[6]=H+L*E,n[10]=x*T}else if(t.order==="YXZ"){let I=T*P,L=T*U,H=E*P,Y=E*U;n[0]=I+Y*b,n[4]=H*b-L,n[8]=x*E,n[1]=x*U,n[5]=x*P,n[9]=-b,n[2]=L*b-H,n[6]=Y+I*b,n[10]=x*T}else if(t.order==="ZXY"){let I=T*P,L=T*U,H=E*P,Y=E*U;n[0]=I-Y*b,n[4]=-x*U,n[8]=H+L*b,n[1]=L+H*b,n[5]=x*P,n[9]=Y-I*b,n[2]=-x*E,n[6]=b,n[10]=x*T}else if(t.order==="ZYX"){let I=x*P,L=x*U,H=b*P,Y=b*U;n[0]=T*P,n[4]=H*E-L,n[8]=I*E+Y,n[1]=T*U,n[5]=Y*E+I,n[9]=L*E-H,n[2]=-E,n[6]=b*T,n[10]=x*T}else if(t.order==="YZX"){let I=x*T,L=x*E,H=b*T,Y=b*E;n[0]=T*P,n[4]=Y-I*U,n[8]=H*U+L,n[1]=U,n[5]=x*P,n[9]=-b*P,n[2]=-E*P,n[6]=L*U+H,n[10]=I-Y*U}else if(t.order==="XZY"){let I=x*T,L=x*E,H=b*T,Y=b*E;n[0]=T*P,n[4]=-U,n[8]=E*P,n[1]=I*U+Y,n[5]=x*P,n[9]=L*U-H,n[2]=H*U-L,n[6]=b*P,n[10]=Y*U+I}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jc,t,th)}lookAt(t,n,o){let u=this.elements;return fn.subVectors(t,n),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),oi.crossVectors(o,fn),oi.lengthSq()===0&&(Math.abs(o.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),oi.crossVectors(o,fn)),oi.normalize(),xr.crossVectors(fn,oi),u[0]=oi.x,u[4]=xr.x,u[8]=fn.x,u[1]=oi.y,u[5]=xr.y,u[9]=fn.y,u[2]=oi.z,u[6]=xr.z,u[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let o=t.elements,u=n.elements,m=this.elements,x=o[0],b=o[4],T=o[8],E=o[12],P=o[1],U=o[5],I=o[9],L=o[13],H=o[2],Y=o[6],D=o[10],k=o[14],V=o[3],W=o[7],J=o[11],nt=o[15],K=u[0],O=u[4],Z=u[8],ht=u[12],at=u[1],z=u[5],$=u[9],C=u[13],j=u[2],gt=u[6],ft=u[10],et=u[14],Tt=u[3],Mt=u[7],bt=u[11],At=u[15];return m[0]=x*K+b*at+T*j+E*Tt,m[4]=x*O+b*z+T*gt+E*Mt,m[8]=x*Z+b*$+T*ft+E*bt,m[12]=x*ht+b*C+T*et+E*At,m[1]=P*K+U*at+I*j+L*Tt,m[5]=P*O+U*z+I*gt+L*Mt,m[9]=P*Z+U*$+I*ft+L*bt,m[13]=P*ht+U*C+I*et+L*At,m[2]=H*K+Y*at+D*j+k*Tt,m[6]=H*O+Y*z+D*gt+k*Mt,m[10]=H*Z+Y*$+D*ft+k*bt,m[14]=H*ht+Y*C+D*et+k*At,m[3]=V*K+W*at+J*j+nt*Tt,m[7]=V*O+W*z+J*gt+nt*Mt,m[11]=V*Z+W*$+J*ft+nt*bt,m[15]=V*ht+W*C+J*et+nt*At,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],o=t[4],u=t[8],m=t[12],x=t[1],b=t[5],T=t[9],E=t[13],P=t[2],U=t[6],I=t[10],L=t[14],H=t[3],Y=t[7],D=t[11],k=t[15],V=T*L-E*I,W=b*L-E*U,J=b*I-T*U,nt=x*L-E*P,K=x*I-T*P,O=x*U-b*P;return n*(Y*V-D*W+k*J)-o*(H*V-D*nt+k*K)+u*(H*W-Y*nt+k*O)-m*(H*J-Y*K+D*O)}determinantAffine(){let t=this.elements,n=t[0],o=t[4],u=t[8],m=t[1],x=t[5],b=t[9],T=t[2],E=t[6],P=t[10];return n*(x*P-b*E)-o*(m*P-b*T)+u*(m*E-x*T)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,o){let u=this.elements;return t.isVector3?(u[12]=t.x,u[13]=t.y,u[14]=t.z):(u[12]=t,u[13]=n,u[14]=o),this}invert(){let t=this.elements,n=t[0],o=t[1],u=t[2],m=t[3],x=t[4],b=t[5],T=t[6],E=t[7],P=t[8],U=t[9],I=t[10],L=t[11],H=t[12],Y=t[13],D=t[14],k=t[15],V=n*b-o*x,W=n*T-u*x,J=n*E-m*x,nt=o*T-u*b,K=o*E-m*b,O=u*E-m*T,Z=P*Y-U*H,ht=P*D-I*H,at=P*k-L*H,z=U*D-I*Y,$=U*k-L*Y,C=I*k-L*D,j=V*C-W*$+J*z+nt*at-K*ht+O*Z;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let gt=1/j;return t[0]=(b*C-T*$+E*z)*gt,t[1]=(u*$-o*C-m*z)*gt,t[2]=(Y*O-D*K+k*nt)*gt,t[3]=(I*K-U*O-L*nt)*gt,t[4]=(T*at-x*C-E*ht)*gt,t[5]=(n*C-u*at+m*ht)*gt,t[6]=(D*J-H*O-k*W)*gt,t[7]=(P*O-I*J+L*W)*gt,t[8]=(x*$-b*at+E*Z)*gt,t[9]=(o*at-n*$-m*Z)*gt,t[10]=(H*K-Y*J+k*V)*gt,t[11]=(U*J-P*K-L*V)*gt,t[12]=(b*ht-x*z-T*Z)*gt,t[13]=(n*z-o*ht+u*Z)*gt,t[14]=(Y*W-H*nt-D*V)*gt,t[15]=(P*nt-U*W+I*V)*gt,this}scale(t){let n=this.elements,o=t.x,u=t.y,m=t.z;return n[0]*=o,n[4]*=u,n[8]*=m,n[1]*=o,n[5]*=u,n[9]*=m,n[2]*=o,n[6]*=u,n[10]*=m,n[3]*=o,n[7]*=u,n[11]*=m,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],u=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,o,u))}makeTranslation(t,n,o){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,o,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),o=Math.sin(t);return this.set(1,0,0,0,0,n,-o,0,0,o,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,0,o,0,0,1,0,0,-o,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),o=Math.sin(t);return this.set(n,-o,0,0,o,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let o=Math.cos(n),u=Math.sin(n),m=1-o,x=t.x,b=t.y,T=t.z,E=m*x,P=m*b;return this.set(E*x+o,E*b-u*T,E*T+u*b,0,E*b+u*T,P*b+o,P*T-u*x,0,E*T-u*b,P*T+u*x,m*T*T+o,0,0,0,0,1),this}makeScale(t,n,o){return this.set(t,0,0,0,0,n,0,0,0,0,o,0,0,0,0,1),this}makeShear(t,n,o,u,m,x){return this.set(1,o,m,0,t,1,x,0,n,u,1,0,0,0,0,1),this}compose(t,n,o){let u=this.elements,m=n._x,x=n._y,b=n._z,T=n._w,E=m+m,P=x+x,U=b+b,I=m*E,L=m*P,H=m*U,Y=x*P,D=x*U,k=b*U,V=T*E,W=T*P,J=T*U,nt=o.x,K=o.y,O=o.z;return u[0]=(1-(Y+k))*nt,u[1]=(L+J)*nt,u[2]=(H-W)*nt,u[3]=0,u[4]=(L-J)*K,u[5]=(1-(I+k))*K,u[6]=(D+V)*K,u[7]=0,u[8]=(H+W)*O,u[9]=(D-V)*O,u[10]=(1-(I+Y))*O,u[11]=0,u[12]=t.x,u[13]=t.y,u[14]=t.z,u[15]=1,this}decompose(t,n,o){let u=this.elements;t.x=u[12],t.y=u[13],t.z=u[14];let m=this.determinantAffine();if(m===0)return o.set(1,1,1),n.identity(),this;let x=Di.set(u[0],u[1],u[2]).length(),b=Di.set(u[4],u[5],u[6]).length(),T=Di.set(u[8],u[9],u[10]).length();m<0&&(x=-x),An.copy(this);let E=1/x,P=1/b,U=1/T;return An.elements[0]*=E,An.elements[1]*=E,An.elements[2]*=E,An.elements[4]*=P,An.elements[5]*=P,An.elements[6]*=P,An.elements[8]*=U,An.elements[9]*=U,An.elements[10]*=U,n.setFromRotationMatrix(An),o.x=x,o.y=b,o.z=T,this}makePerspective(t,n,o,u,m,x,b=yn,T=!1){let E=this.elements,P=2*m/(n-t),U=2*m/(o-u),I=(n+t)/(n-t),L=(o+u)/(o-u),H,Y;if(T)H=m/(x-m),Y=x*m/(x-m);else if(b===yn)H=-(x+m)/(x-m),Y=-2*x*m/(x-m);else if(b===$i)H=-x/(x-m),Y=-x*m/(x-m);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+b);return E[0]=P,E[4]=0,E[8]=I,E[12]=0,E[1]=0,E[5]=U,E[9]=L,E[13]=0,E[2]=0,E[6]=0,E[10]=H,E[14]=Y,E[3]=0,E[7]=0,E[11]=-1,E[15]=0,this}makeOrthographic(t,n,o,u,m,x,b=yn,T=!1){let E=this.elements,P=2/(n-t),U=2/(o-u),I=-(n+t)/(n-t),L=-(o+u)/(o-u),H,Y;if(T)H=1/(x-m),Y=x/(x-m);else if(b===yn)H=-2/(x-m),Y=-(x+m)/(x-m);else if(b===$i)H=-1/(x-m),Y=-m/(x-m);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+b);return E[0]=P,E[4]=0,E[8]=0,E[12]=I,E[1]=0,E[5]=U,E[9]=0,E[13]=L,E[2]=0,E[6]=0,E[10]=H,E[14]=Y,E[3]=0,E[7]=0,E[11]=0,E[15]=1,this}equals(t){let n=this.elements,o=t.elements;for(let u=0;u<16;u++)if(n[u]!==o[u])return!1;return!0}fromArray(t,n=0){for(let o=0;o<16;o++)this.elements[o]=t[o+n];return this}toArray(t=[],n=0){let o=this.elements;return t[n]=o[0],t[n+1]=o[1],t[n+2]=o[2],t[n+3]=o[3],t[n+4]=o[4],t[n+5]=o[5],t[n+6]=o[6],t[n+7]=o[7],t[n+8]=o[8],t[n+9]=o[9],t[n+10]=o[10],t[n+11]=o[11],t[n+12]=o[12],t[n+13]=o[13],t[n+14]=o[14],t[n+15]=o[15],t}},Di=new ct,An=new ye,jc=new ct(0,0,0),th=new ct(1,1,1),oi=new ct,xr=new ct,fn=new ct,V0=new ye,H0=new Pe,Rn=class c{constructor(t=0,n=0,o=0,u=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=o,this._order=u}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,o,u=this._order){return this._x=t,this._y=n,this._z=o,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,o=!0){let u=t.elements,m=u[0],x=u[4],b=u[8],T=u[1],E=u[5],P=u[9],U=u[2],I=u[6],L=u[10];switch(n){case"XYZ":this._y=Math.asin(he(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(-P,L),this._z=Math.atan2(-x,m)):(this._x=Math.atan2(I,E),this._z=0);break;case"YXZ":this._x=Math.asin(-he(P,-1,1)),Math.abs(P)<.9999999?(this._y=Math.atan2(b,L),this._z=Math.atan2(T,E)):(this._y=Math.atan2(-U,m),this._z=0);break;case"ZXY":this._x=Math.asin(he(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-U,L),this._z=Math.atan2(-x,E)):(this._y=0,this._z=Math.atan2(T,m));break;case"ZYX":this._y=Math.asin(-he(U,-1,1)),Math.abs(U)<.9999999?(this._x=Math.atan2(I,L),this._z=Math.atan2(T,m)):(this._x=0,this._z=Math.atan2(-x,E));break;case"YZX":this._z=Math.asin(he(T,-1,1)),Math.abs(T)<.9999999?(this._x=Math.atan2(-P,E),this._y=Math.atan2(-U,m)):(this._x=0,this._y=Math.atan2(b,L));break;case"XZY":this._z=Math.asin(-he(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(I,E),this._y=Math.atan2(b,m)):(this._x=Math.atan2(-P,L),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,o===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,o){return V0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V0,n,o)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return H0.setFromEuler(this),this.setFromQuaternion(H0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eh=0,q0=new ct,Ui=new Pe,Hn=new ye,yr=new ct,vs=new ct,nh=new ct,ih=new Pe,W0=new ct(1,0,0),X0=new ct(0,1,0),Y0=new ct(0,0,1),Z0={type:"added"},sh={type:"removed"},Oi={type:"childadded",child:null},Eo={type:"childremoved",child:null},je=class c extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new ct,n=new Rn,o=new Pe,u=new ct(1,1,1);function m(){o.setFromEuler(n,!1)}function x(){n.setFromQuaternion(o,void 0,!1)}n._onChange(m),o._onChange(x),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new ye},normalMatrix:{value:new ie}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ui.setFromAxisAngle(t,n),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,n){return Ui.setFromAxisAngle(t,n),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(W0,t)}rotateY(t){return this.rotateOnAxis(X0,t)}rotateZ(t){return this.rotateOnAxis(Y0,t)}translateOnAxis(t,n){return q0.copy(t).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(W0,t)}translateY(t){return this.translateOnAxis(X0,t)}translateZ(t){return this.translateOnAxis(Y0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,n,o){t.isVector3?yr.copy(t):yr.set(t,n,o);let u=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(vs,yr,this.up):Hn.lookAt(yr,vs,this.up),this.quaternion.setFromRotationMatrix(Hn),u&&(Hn.extractRotation(u.matrixWorld),Ui.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Z0),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(sh),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Z0),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let o=0,u=this.children.length;o<u;o++){let x=this.children[o].getObjectByProperty(t,n);if(x!==void 0)return x}}getObjectsByProperty(t,n,o=[]){this[t]===n&&o.push(this);let u=this.children;for(let m=0,x=u.length;m<x;m++)u[m].getObjectsByProperty(t,n,o);return o}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,nh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let o=0,u=n.length;o<u;o++)n[o].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let o=0,u=n.length;o<u;o++)n[o].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,o=t.y,u=t.z,m=this.matrix.elements;m[12]+=n-m[0]*n-m[4]*o-m[8]*u,m[13]+=o-m[1]*n-m[5]*o-m[9]*u,m[14]+=u-m[2]*n-m[6]*o-m[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let o=0,u=n.length;o<u;o++)n[o].updateMatrixWorld(t)}updateWorldMatrix(t,n,o=!1){let u=this.parent;if(t===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||o)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,o=!0),n===!0){let m=this.children;for(let x=0,b=m.length;x<b;x++)m[x].updateWorldMatrix(!1,!0,o)}}toJSON(t){let n=t===void 0||typeof t=="string",o={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(b=>({...b,boundingBox:b.boundingBox?b.boundingBox.toJSON():void 0,boundingSphere:b.boundingSphere?b.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(b=>({...b})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(t),u.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function m(b,T){return b[T.uuid]===void 0&&(b[T.uuid]=T.toJSON(t)),T.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=m(t.geometries,this.geometry);let b=this.geometry.parameters;if(b!==void 0&&b.shapes!==void 0){let T=b.shapes;if(Array.isArray(T))for(let E=0,P=T.length;E<P;E++){let U=T[E];m(t.shapes,U)}else m(t.shapes,T)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(m(t.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let b=[];for(let T=0,E=this.material.length;T<E;T++)b.push(m(t.materials,this.material[T]));u.material=b}else u.material=m(t.materials,this.material);if(this.children.length>0){u.children=[];for(let b=0;b<this.children.length;b++)u.children.push(this.children[b].toJSON(t).object)}if(this.animations.length>0){u.animations=[];for(let b=0;b<this.animations.length;b++){let T=this.animations[b];u.animations.push(m(t.animations,T))}}if(n){let b=x(t.geometries),T=x(t.materials),E=x(t.textures),P=x(t.images),U=x(t.shapes),I=x(t.skeletons),L=x(t.animations),H=x(t.nodes);b.length>0&&(o.geometries=b),T.length>0&&(o.materials=T),E.length>0&&(o.textures=E),P.length>0&&(o.images=P),U.length>0&&(o.shapes=U),I.length>0&&(o.skeletons=I),L.length>0&&(o.animations=L),H.length>0&&(o.nodes=H)}return o.object=u,o;function x(b){let T=[];for(let E in b){let P=b[E];delete P.metadata,T.push(P)}return T}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let o=0;o<t.children.length;o++){let u=t.children[o];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new ct(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},rh={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let o of t.hand.values())this._getHandJoint(n,o)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,o){let u=null,m=null,x=null,b=this._targetRay,T=this._grip,E=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(E&&t.hand){x=!0;for(let Y of t.hand.values()){let D=n.getJointPose(Y,o),k=this._getHandJoint(E,Y);D!==null&&(k.matrix.fromArray(D.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.matrixWorldNeedsUpdate=!0,k.jointRadius=D.radius),k.visible=D!==null}let P=E.joints["index-finger-tip"],U=E.joints["thumb-tip"],I=P.position.distanceTo(U.position),L=.02,H=.005;E.inputState.pinching&&I>L+H?(E.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!E.inputState.pinching&&I<=L-H&&(E.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else T!==null&&t.gripSpace&&(m=n.getPose(t.gripSpace,o),m!==null&&(T.matrix.fromArray(m.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.matrixWorldNeedsUpdate=!0,m.linearVelocity?(T.hasLinearVelocity=!0,T.linearVelocity.copy(m.linearVelocity)):T.hasLinearVelocity=!1,m.angularVelocity?(T.hasAngularVelocity=!0,T.angularVelocity.copy(m.angularVelocity)):T.hasAngularVelocity=!1,T.eventsEnabled&&T.dispatchEvent({type:"gripUpdated",data:t,target:this})));b!==null&&(u=n.getPose(t.targetRaySpace,o),u===null&&m!==null&&(u=m),u!==null&&(b.matrix.fromArray(u.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,u.linearVelocity?(b.hasLinearVelocity=!0,b.linearVelocity.copy(u.linearVelocity)):b.hasLinearVelocity=!1,u.angularVelocity?(b.hasAngularVelocity=!0,b.angularVelocity.copy(u.angularVelocity)):b.hasAngularVelocity=!1,this.dispatchEvent(rh)))}return b!==null&&(b.visible=u!==null),T!==null&&(T.visible=m!==null),E!==null&&(E.visible=x!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let o=new Zn;o.matrixAutoUpdate=!1,o.visible=!1,t.joints[n.jointName]=o,t.add(o)}return t.joints[n.jointName]}},Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},vr={h:0,s:0,l:0};function To(c,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?c+(t-c)*6*n:n<1/2?t:n<2/3?c+(t-c)*6*(2/3-n):c}var Qt=class{constructor(t,n,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,o)}set(t,n,o){if(n===void 0&&o===void 0){let u=t;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(t,n,o);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,o,u=ce.workingColorSpace){return this.r=t,this.g=n,this.b=o,ce.colorSpaceToWorking(this,u),this}setHSL(t,n,o,u=ce.workingColorSpace){if(t=d0(t,1),n=he(n,0,1),o=he(o,0,1),n===0)this.r=this.g=this.b=o;else{let m=o<=.5?o*(1+n):o+n-o*n,x=2*o-m;this.r=To(x,m,t+1/3),this.g=To(x,m,t),this.b=To(x,m,t-1/3)}return ce.colorSpaceToWorking(this,u),this}setStyle(t,n=Ke){function o(m){m!==void 0&&parseFloat(m)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(t)){let m,x=u[1],b=u[2];switch(x){case"rgb":case"rgba":if(m=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setRGB(Math.min(255,parseInt(m[1],10))/255,Math.min(255,parseInt(m[2],10))/255,Math.min(255,parseInt(m[3],10))/255,n);if(m=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setRGB(Math.min(100,parseFloat(m[1]))/100,Math.min(100,parseFloat(m[2]))/100,Math.min(100,parseFloat(m[3]))/100,n);break;case"hsl":case"hsla":if(m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(b))return o(m[4]),this.setHSL(parseFloat(m[1])/360,parseFloat(m[2])/100,parseFloat(m[3])/100,n);break;default:te("Color: Unknown color model "+t)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(t)){let m=u[1],x=m.length;if(x===3)return this.setRGB(parseInt(m.charAt(0),16)/15,parseInt(m.charAt(1),16)/15,parseInt(m.charAt(2),16)/15,n);if(x===6)return this.setHex(parseInt(m,16),n);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ke){let o=Jl[t.toLowerCase()];return o!==void 0?this.setHex(o,n):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ce.workingToColorSpace($e.copy(this),t),Math.round(he($e.r*255,0,255))*65536+Math.round(he($e.g*255,0,255))*256+Math.round(he($e.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace($e.copy(this),n);let o=$e.r,u=$e.g,m=$e.b,x=Math.max(o,u,m),b=Math.min(o,u,m),T,E,P=(b+x)/2;if(b===x)T=0,E=0;else{let U=x-b;switch(E=P<=.5?U/(x+b):U/(2-x-b),x){case o:T=(u-m)/U+(u<m?6:0);break;case u:T=(m-o)/U+2;break;case m:T=(o-u)/U+4;break}T/=6}return t.h=T,t.s=E,t.l=P,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace($e.copy(this),n),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ke){ce.workingToColorSpace($e.copy(this),t);let n=$e.r,o=$e.g,u=$e.b;return t!==Ke?`color(${t} ${n.toFixed(3)} ${o.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(o*255)},${Math.round(u*255)})`}offsetHSL(t,n,o){return this.getHSL(li),this.setHSL(li.h+t,li.s+n,li.l+o)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,o){return this.r=t.r+(n.r-t.r)*o,this.g=t.g+(n.g-t.g)*o,this.b=t.b+(n.b-t.b)*o,this}lerpHSL(t,n){this.getHSL(li),t.getHSL(vr);let o=Cs(li.h,vr.h,n),u=Cs(li.s,vr.s,n),m=Cs(li.l,vr.l,n);return this.setHSL(o,u,m),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,o=this.g,u=this.b,m=t.elements;return this.r=m[0]*n+m[3]*o+m[6]*u,this.g=m[1]*n+m[4]*o+m[7]*u,this.b=m[2]*n+m[5]*o+m[8]*u,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Qt;Qt.NAMES=Jl;var Ds=class c{constructor(t,n=1,o=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=n,this.far=o}clone(){return new c(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},En=new ct,qn=new ct,wo=new ct,Wn=new ct,Bi=new ct,zi=new ct,Q0=new ct,Ro=new ct,Co=new ct,Po=new ct,Io=new Ee,Fo=new Ee,ko=new Ee,fi=class c{constructor(t=new ct,n=new ct,o=new ct){this.a=t,this.b=n,this.c=o}static getNormal(t,n,o,u){u.subVectors(o,n),En.subVectors(t,n),u.cross(En);let m=u.lengthSq();return m>0?u.multiplyScalar(1/Math.sqrt(m)):u.set(0,0,0)}static getBarycoord(t,n,o,u,m){En.subVectors(u,n),qn.subVectors(o,n),wo.subVectors(t,n);let x=En.dot(En),b=En.dot(qn),T=En.dot(wo),E=qn.dot(qn),P=qn.dot(wo),U=x*E-b*b;if(U===0)return m.set(0,0,0),null;let I=1/U,L=(E*T-b*P)*I,H=(x*P-b*T)*I;return m.set(1-L-H,H,L)}static containsPoint(t,n,o,u){return this.getBarycoord(t,n,o,u,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,n,o,u,m,x,b,T){return this.getBarycoord(t,n,o,u,Wn)===null?(T.x=0,T.y=0,"z"in T&&(T.z=0),"w"in T&&(T.w=0),null):(T.setScalar(0),T.addScaledVector(m,Wn.x),T.addScaledVector(x,Wn.y),T.addScaledVector(b,Wn.z),T)}static getInterpolatedAttribute(t,n,o,u,m,x){return Io.setScalar(0),Fo.setScalar(0),ko.setScalar(0),Io.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,o),ko.fromBufferAttribute(t,u),x.setScalar(0),x.addScaledVector(Io,m.x),x.addScaledVector(Fo,m.y),x.addScaledVector(ko,m.z),x}static isFrontFacing(t,n,o,u){return En.subVectors(o,n),qn.subVectors(t,n),En.cross(qn).dot(u)<0}set(t,n,o){return this.a.copy(t),this.b.copy(n),this.c.copy(o),this}setFromPointsAndIndices(t,n,o,u){return this.a.copy(t[n]),this.b.copy(t[o]),this.c.copy(t[u]),this}setFromAttributeAndIndices(t,n,o,u){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,o),this.c.fromBufferAttribute(t,u),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return c.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,o,u,m){return c.getInterpolation(t,this.a,this.b,this.c,n,o,u,m)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let o=this.a,u=this.b,m=this.c,x,b;Bi.subVectors(u,o),zi.subVectors(m,o),Ro.subVectors(t,o);let T=Bi.dot(Ro),E=zi.dot(Ro);if(T<=0&&E<=0)return n.copy(o);Co.subVectors(t,u);let P=Bi.dot(Co),U=zi.dot(Co);if(P>=0&&U<=P)return n.copy(u);let I=T*U-P*E;if(I<=0&&T>=0&&P<=0&&T-P>0)return x=T/(T-P),n.copy(o).addScaledVector(Bi,x);Po.subVectors(t,m);let L=Bi.dot(Po),H=zi.dot(Po);if(H>=0&&L<=H)return n.copy(m);let Y=L*E-T*H;if(Y<=0&&E>=0&&H<=0)return b=E/(E-H),n.copy(o).addScaledVector(zi,b);let D=P*H-L*U;if(D<=0&&U-P>=0&&L-H>=0)return Q0.subVectors(m,u),b=(U-P)/(U-P+(L-H)),n.copy(u).addScaledVector(Q0,b);let k=1/(D+Y+I);return x=Y*k,b=I*k,n.copy(o).addScaledVector(Bi,x).addScaledVector(zi,b)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new ct(1/0,1/0,1/0),n=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n+=3)this.expandByPoint(Tn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,o=t.count;n<o;n++)this.expandByPoint(Tn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,o=t.length;n<o;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let o=Tn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(o),this.max.copy(t).add(o),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let o=t.geometry;if(o!==void 0){let m=o.getAttribute("position");if(n===!0&&m!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let x=0,b=m.count;x<b;x++)t.isMesh===!0?t.getVertexPosition(x,Tn):Tn.fromBufferAttribute(m,x),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),Sr.copy(o.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let u=t.children;for(let m=0,x=u.length;m<x;m++)this.expandByObject(u[m],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,o;return t.normal.x>0?(n=t.normal.x*this.min.x,o=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,o=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,o+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,o+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,o+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,o+=t.normal.z*this.min.z),n<=-t.constant&&o>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),br.subVectors(this.max,Ss),Gi.subVectors(t.a,Ss),Vi.subVectors(t.b,Ss),Hi.subVectors(t.c,Ss),ci.subVectors(Vi,Gi),hi.subVectors(Hi,Vi),bi.subVectors(Gi,Hi);let n=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-bi.z,bi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,bi.z,0,-bi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-bi.y,bi.x,0];return!Lo(n,Gi,Vi,Hi,br)||(n=[1,0,0,0,1,0,0,0,1],!Lo(n,Gi,Vi,Hi,br))?!1:(Ar.crossVectors(ci,hi),n=[Ar.x,Ar.y,Ar.z],Lo(n,Gi,Vi,Hi,br))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Tn=new ct,Sr=new Nn,Gi=new ct,Vi=new ct,Hi=new ct,ci=new ct,hi=new ct,bi=new ct,Ss=new ct,br=new ct,Ar=new ct,Ai=new ct;function Lo(c,t,n,o,u){for(let m=0,x=c.length-3;m<=x;m+=3){Ai.fromArray(c,m);let b=u.x*Math.abs(Ai.x)+u.y*Math.abs(Ai.y)+u.z*Math.abs(Ai.z),T=t.dot(Ai),E=n.dot(Ai),P=o.dot(Ai);if(Math.max(-Math.max(T,E,P),Math.min(T,E,P))>b)return!1}return!0}var Fe=new ct,Er=new Kt,ah=0,pn=class extends Ln{constructor(t,n,o=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ah++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=o,this.usage=Hl,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?m0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,o){t*=this.itemSize,o*=n.itemSize;for(let u=0,m=this.itemSize;u<m;u++)this.array[t+u]=n.array[o+u];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,o=this.count;n<o;n++)Er.fromBufferAttribute(this,n),Er.applyMatrix3(t),this.setXY(n,Er.x,Er.y);else if(this.itemSize===3)for(let n=0,o=this.count;n<o;n++)Fe.fromBufferAttribute(this,n),Fe.applyMatrix3(t),this.setXYZ(n,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let n=0,o=this.count;n<o;n++)Fe.fromBufferAttribute(this,n),Fe.applyMatrix4(t),this.setXYZ(n,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let n=0,o=this.count;n<o;n++)Fe.fromBufferAttribute(this,n),Fe.applyNormalMatrix(t),this.setXYZ(n,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let n=0,o=this.count;n<o;n++)Fe.fromBufferAttribute(this,n),Fe.transformDirection(t),this.setXYZ(n,Fe.x,Fe.y,Fe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let o=this.array[t*this.itemSize+n];return this.normalized&&(o=this._denormalize(o)),o}setComponent(t,n,o){return this.normalized&&(o=this._normalize(o)),this.array[t*this.itemSize+n]=o,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=o,this}setXYZ(t,n,o,u){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),u=this._normalize(u)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=u,this}setXYZW(t,n,o,u,m){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),o=this._normalize(o),u=this._normalize(u),m=this._normalize(m)),this.array[t+0]=n,this.array[t+1]=o,this.array[t+2]=u,this.array[t+3]=m,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):Zl(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):Ql(t,this.array)}};var Us=class extends pn{constructor(t,n,o){super(new Uint16Array(t),n,o)}};var Os=class extends pn{constructor(t,n,o){super(new Uint32Array(t),n,o)}};var He=class extends pn{constructor(t,n,o){super(new Float32Array(t),n,o)}},oh=new Nn,bs=new ct,No=new ct,$n=class{constructor(t=new ct,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let o=this.center;n!==void 0?o.copy(n):oh.setFromPoints(t).getCenter(o);let u=0;for(let m=0,x=t.length;m<x;m++)u=Math.max(u,o.distanceToSquared(t[m]));return this.radius=Math.sqrt(u),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let o=this.center.distanceToSquared(t);return n.copy(t),o>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let n=bs.lengthSq();if(n>this.radius*this.radius){let o=Math.sqrt(n),u=(o-this.radius)*.5;this.center.addScaledVector(bs,u/o),this.radius+=u}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(No)),this.expandByPoint(bs.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lh=0,xn=new ye,Do=new je,qi=new ct,dn=new Nn,As=new Nn,Ve=new ct,cn=class c extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kc(t)?Os:Us)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,o=0){this.groups.push({start:t,count:n,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let o=this.attributes.normal;if(o!==void 0){let m=new ie().getNormalMatrix(t);o.applyNormalMatrix(m),o.needsUpdate=!0}let u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(t),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,n,o){return xn.makeTranslation(t,n,o),this.applyMatrix4(xn),this}scale(t,n,o){return xn.makeScale(t,n,o),this.applyMatrix4(xn),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let o=[];for(let u=0,m=t.length;u<m;u++){let x=t[u];o.push(x.x,x.y,x.z||0)}this.setAttribute("position",new He(o,3))}else{let o=Math.min(t.length,n.count);for(let u=0;u<o;u++){let m=t[u];n.setXYZ(u,m.x,m.y,m.z||0)}t.length>n.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let o=0,u=n.length;o<u;o++){let m=n[o];dn.setFromBufferAttribute(m),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let o=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),n)for(let m=0,x=n.length;m<x;m++){let b=n[m];As.setFromBufferAttribute(b),this.morphTargetsRelative?(Ve.addVectors(dn.min,As.min),dn.expandByPoint(Ve),Ve.addVectors(dn.max,As.max),dn.expandByPoint(Ve)):(dn.expandByPoint(As.min),dn.expandByPoint(As.max))}dn.getCenter(o);let u=0;for(let m=0,x=t.count;m<x;m++)Ve.fromBufferAttribute(t,m),u=Math.max(u,o.distanceToSquared(Ve));if(n)for(let m=0,x=n.length;m<x;m++){let b=n[m],T=this.morphTargetsRelative;for(let E=0,P=b.count;E<P;E++)Ve.fromBufferAttribute(b,E),T&&(qi.fromBufferAttribute(t,E),Ve.add(qi)),u=Math.max(u,o.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let o=n.position,u=n.normal,m=n.uv,x=this.getAttribute("tangent");(x===void 0||x.count!==o.count)&&(x=new pn(new Float32Array(4*o.count),4),this.setAttribute("tangent",x));let b=[],T=[],E=new Uint8Array(o.count);for(let ht=0;ht<o.count;ht++)b[ht]=new ct,T[ht]=new ct;let P=new ct,U=new ct,I=new ct,L=new Kt,H=new Kt,Y=new Kt,D=new ct,k=new ct;function V(ht,at,z){E[ht]=E[at]=E[z]=1,P.fromBufferAttribute(o,ht),U.fromBufferAttribute(o,at),I.fromBufferAttribute(o,z),L.fromBufferAttribute(m,ht),H.fromBufferAttribute(m,at),Y.fromBufferAttribute(m,z),U.sub(P),I.sub(P),H.sub(L),Y.sub(L);let $=1/(H.x*Y.y-Y.x*H.y);isFinite($)&&(D.copy(U).multiplyScalar(Y.y).addScaledVector(I,-H.y).multiplyScalar($),k.copy(I).multiplyScalar(H.x).addScaledVector(U,-Y.x).multiplyScalar($),b[ht].add(D),b[at].add(D),b[z].add(D),T[ht].add(k),T[at].add(k),T[z].add(k))}let W=this.groups;W.length===0&&(W=[{start:0,count:t.count}]);for(let ht=0,at=W.length;ht<at;++ht){let z=W[ht],$=z.start,C=z.count;for(let j=$,gt=$+C;j<gt;j+=3)V(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let J=new ct,nt=new ct,K=new ct,O=new ct;function Z(ht){K.fromBufferAttribute(u,ht),O.copy(K);let at=b[ht];J.copy(at),J.sub(K.multiplyScalar(K.dot(at))).normalize(),nt.crossVectors(O,at);let $=nt.dot(T[ht])<0?-1:1;x.setXYZW(ht,J.x,J.y,J.z,$)}for(let ht=0,at=o.count;ht<at;++ht)E[ht]&&Z(ht);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let o=this.getAttribute("normal");if(o===void 0||o.count!==n.count)o=new pn(new Float32Array(n.count*3),3),this.setAttribute("normal",o);else for(let I=0,L=o.count;I<L;I++)o.setXYZ(I,0,0,0);let u=new ct,m=new ct,x=new ct,b=new ct,T=new ct,E=new ct,P=new ct,U=new ct;if(t)for(let I=0,L=t.count;I<L;I+=3){let H=t.getX(I+0),Y=t.getX(I+1),D=t.getX(I+2);u.fromBufferAttribute(n,H),m.fromBufferAttribute(n,Y),x.fromBufferAttribute(n,D),P.subVectors(x,m),U.subVectors(u,m),P.cross(U),b.fromBufferAttribute(o,H),T.fromBufferAttribute(o,Y),E.fromBufferAttribute(o,D),b.add(P),T.add(P),E.add(P),o.setXYZ(H,b.x,b.y,b.z),o.setXYZ(Y,T.x,T.y,T.z),o.setXYZ(D,E.x,E.y,E.z)}else for(let I=0,L=n.count;I<L;I+=3)u.fromBufferAttribute(n,I+0),m.fromBufferAttribute(n,I+1),x.fromBufferAttribute(n,I+2),P.subVectors(x,m),U.subVectors(u,m),P.cross(U),o.setXYZ(I+0,P.x,P.y,P.z),o.setXYZ(I+1,P.x,P.y,P.z),o.setXYZ(I+2,P.x,P.y,P.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,o=t.count;n<o;n++)Ve.fromBufferAttribute(t,n),Ve.normalize(),t.setXYZ(n,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(b,T){let E=b.array,P=b.itemSize,U=b.normalized,I=new E.constructor(T.length*P),L=0,H=0;for(let Y=0,D=T.length;Y<D;Y++){b.isInterleavedBufferAttribute?L=T[Y]*b.data.stride+b.offset:L=T[Y]*P;for(let k=0;k<P;k++)I[H++]=E[L++]}return new pn(I,P,U)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new c,o=this.index.array,u=this.attributes;for(let b in u){let T=u[b],E=t(T,o);n.setAttribute(b,E)}let m=this.morphAttributes;for(let b in m){let T=[],E=m[b];for(let P=0,U=E.length;P<U;P++){let I=E[P],L=t(I,o);T.push(L)}n.morphAttributes[b]=T}n.morphTargetsRelative=this.morphTargetsRelative;let x=this.groups;for(let b=0,T=x.length;b<T;b++){let E=x[b];n.addGroup(E.start,E.count,E.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let T=this.parameters;for(let E in T)T[E]!==void 0&&(t[E]=T[E]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let o=this.attributes;for(let T in o){let E=o[T];t.data.attributes[T]=E.toJSON(t.data)}let u={},m=!1;for(let T in this.morphAttributes){let E=this.morphAttributes[T],P=[];for(let U=0,I=E.length;U<I;U++){let L=E[U];P.push(L.toJSON(t.data))}P.length>0&&(u[T]=P,m=!0)}m&&(t.data.morphAttributes=u,t.data.morphTargetsRelative=this.morphTargetsRelative);let x=this.groups;x.length>0&&(t.data.groups=JSON.parse(JSON.stringify(x)));let b=this.boundingSphere;return b!==null&&(t.data.boundingSphere=b.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let o=t.index;o!==null&&this.setIndex(o.clone());let u=t.attributes;for(let E in u){let P=u[E];this.setAttribute(E,P.clone(n))}let m=t.morphAttributes;for(let E in m){let P=[],U=m[E];for(let I=0,L=U.length;I<L;I++)P.push(U[I].clone(n));this.morphAttributes[E]=P}this.morphTargetsRelative=t.morphTargetsRelative;let x=t.groups;for(let E=0,P=x.length;E<P;E++){let U=x[E];this.addGroup(U.start,U.count,U.materialIndex)}let b=t.boundingBox;b!==null&&(this.boundingBox=b.clone());let T=t.boundingSphere;return T!==null&&(this.boundingSphere=T.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uo=new ct,ch=new ct,hh=new ie,wn=class{constructor(t=new ct(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,o,u){return this.normal.set(t,n,o),this.constant=u,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,o){let u=Uo.subVectors(o,n).cross(ch.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(u,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,o=!0){let u=t.delta(Uo),m=this.normal.dot(u);if(m===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let x=-(t.start.dot(this.normal)+this.constant)/m;return o===!0&&(x<0||x>1)?null:n.copy(t.start).addScaledVector(u,x)}intersectsLine(t){let n=this.distanceToPoint(t.start),o=this.distanceToPoint(t.end);return n<0&&o>0||o<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let o=n||hh.getNormalMatrix(t),u=this.coplanarPoint(Uo).applyMatrix4(t),m=this.normal.applyMatrix3(o).normalize();return this.constant=-u.dot(m),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uh=0,Kn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=hs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=jo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let o=t[n];if(o===void 0){te(`Material: parameter '${n}' has value of undefined.`);continue}let u=this[n];if(u===void 0){te(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(o):u&&u.isVector2&&o&&o.isVector2||u&&u.isEuler&&o&&o.isEuler||u&&u.isVector3&&o&&o.isVector3?u.copy(o):this[n]=o}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,o.blending=this.blending,o.side=this.side,o.shadowSide=this.shadowSide,o.vertexColors=this.vertexColors,o.opacity=this.opacity,o.transparent=this.transparent,o.blendSrc=this.blendSrc,o.blendDst=this.blendDst,o.blendEquation=this.blendEquation,o.blendSrcAlpha=this.blendSrcAlpha,o.blendDstAlpha=this.blendDstAlpha,o.blendEquationAlpha=this.blendEquationAlpha,o.blendColor=this.blendColor.getHex(),o.blendAlpha=this.blendAlpha,o.depthFunc=this.depthFunc,o.depthTest=this.depthTest,o.depthWrite=this.depthWrite,o.colorWrite=this.colorWrite,o.clipIntersection=this.clipIntersection,o.clipShadows=this.clipShadows,o.stencilWriteMask=this.stencilWriteMask,o.stencilFunc=this.stencilFunc,o.stencilRef=this.stencilRef,o.stencilFuncMask=this.stencilFuncMask,o.stencilFail=this.stencilFail,o.stencilZFail=this.stencilZFail,o.stencilZPass=this.stencilZPass,o.stencilWrite=this.stencilWrite,o.polygonOffset=this.polygonOffset,o.polygonOffsetFactor=this.polygonOffsetFactor,o.polygonOffsetUnits=this.polygonOffsetUnits,o.dithering=this.dithering,o.alphaTest=this.alphaTest,o.alphaHash=this.alphaHash,o.alphaToCoverage=this.alphaToCoverage,o.premultipliedAlpha=this.premultipliedAlpha,o.forceSinglePass=this.forceSinglePass,o.allowOverride=this.allowOverride,o.visible=this.visible,o.toneMapped=this.toneMapped,o.name=this.name,this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(o.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(o.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(o.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(o.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(t).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(t).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(t).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(t).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(t).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(o.clippingPlanes=this.clippingPlanes.map(m=>m.toJSON())),this.rotation!==void 0&&(o.rotation=this.rotation),this.depthPacking!==void 0&&(o.depthPacking=this.depthPacking),this.linewidth!==void 0&&(o.linewidth=this.linewidth),this.linecap!==void 0&&(o.linecap=this.linecap),this.linejoin!==void 0&&(o.linejoin=this.linejoin),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.wireframe!==void 0&&(o.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(o.flatShading=this.flatShading),this.fog!==void 0&&(o.fog=this.fog),Object.keys(this.userData).length>0&&(o.userData=this.userData);function u(m){let x=[];for(let b in m){let T=m[b];delete T.metadata,x.push(T)}return x}if(n){let m=u(t.textures),x=u(t.images);m.length>0&&(o.textures=m),x.length>0&&(o.images=x)}return o}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(o=>new wn().fromJSON(o))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let o=t.normalScale;Array.isArray(o)===!1&&(o=[o,o]),this.normalScale=new Kt().fromArray(o)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,o=null;if(n!==null){let u=n.length;o=new Array(u);for(let m=0;m!==u;++m)o[m]=n[m].clone()}return this.clippingPlanes=o,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new ct,Oo=new ct,Tr=new ct,wr=new ct,Bs=class{constructor(t=new ct,n=new ct(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let o=n.dot(this.direction);return o<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Yn.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,n),Yn.distanceToSquared(t))}distanceSqToSegment(t,n,o,u){Oo.copy(t).add(n).multiplyScalar(.5),Tr.copy(n).sub(t).normalize(),wr.copy(this.origin).sub(Oo);let m=t.distanceTo(n)*.5,x=-this.direction.dot(Tr),b=wr.dot(this.direction),T=-wr.dot(Tr),E=wr.lengthSq(),P=Math.abs(1-x*x),U,I,L,H;if(P>0)if(U=x*T-b,I=x*b-T,H=m*P,U>=0)if(I>=-H)if(I<=H){let Y=1/P;U*=Y,I*=Y,L=U*(U+x*I+2*b)+I*(x*U+I+2*T)+E}else I=m,U=Math.max(0,-(x*I+b)),L=-U*U+I*(I+2*T)+E;else I=-m,U=Math.max(0,-(x*I+b)),L=-U*U+I*(I+2*T)+E;else I<=-H?(U=Math.max(0,-(-x*m+b)),I=U>0?-m:Math.min(Math.max(-m,-T),m),L=-U*U+I*(I+2*T)+E):I<=H?(U=0,I=Math.min(Math.max(-m,-T),m),L=I*(I+2*T)+E):(U=Math.max(0,-(x*m+b)),I=U>0?m:Math.min(Math.max(-m,-T),m),L=-U*U+I*(I+2*T)+E);else I=x>0?-m:m,U=Math.max(0,-(x*I+b)),L=-U*U+I*(I+2*T)+E;return o&&o.copy(this.origin).addScaledVector(this.direction,U),u&&u.copy(Oo).addScaledVector(Tr,I),L}intersectSphere(t,n){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let o=Yn.dot(this.direction),u=Yn.dot(Yn)-o*o,m=t.radius*t.radius;if(u>m)return null;let x=Math.sqrt(m-u),b=o-x,T=o+x;return T<0?null:b<0?this.at(T,n):this.at(b,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let o=-(this.origin.dot(t.normal)+t.constant)/n;return o>=0?o:null}intersectPlane(t,n){let o=this.distanceToPlane(t);return o===null?null:this.at(o,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let o,u,m,x,b,T,E=1/this.direction.x,P=1/this.direction.y,U=1/this.direction.z,I=this.origin;return E>=0?(o=(t.min.x-I.x)*E,u=(t.max.x-I.x)*E):(o=(t.max.x-I.x)*E,u=(t.min.x-I.x)*E),P>=0?(m=(t.min.y-I.y)*P,x=(t.max.y-I.y)*P):(m=(t.max.y-I.y)*P,x=(t.min.y-I.y)*P),o>x||m>u||((m>o||isNaN(o))&&(o=m),(x<u||isNaN(u))&&(u=x),U>=0?(b=(t.min.z-I.z)*U,T=(t.max.z-I.z)*U):(b=(t.max.z-I.z)*U,T=(t.min.z-I.z)*U),o>T||b>u)||((b>o||o!==o)&&(o=b),(T<u||u!==u)&&(u=T),u<0)?null:this.at(o>=0?o:u,n)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,n,o,u,m){let x=this.origin,b=this.direction,T=b.x,E=b.y,P=b.z,U=t.x-x.x,I=t.y-x.y,L=t.z-x.z,H=n.x-x.x,Y=n.y-x.y,D=n.z-x.z,k=o.x-x.x,V=o.y-x.y,W=o.z-x.z,J=Math.abs(T),nt=Math.abs(E),K=Math.abs(P),O,Z,ht,at,z,$,C,j,gt,ft,et,Tt;if(J>=nt&&J>=K?(ht=T,$=U,gt=H,Tt=k,T>=0?(O=E,Z=P,at=I,z=L,C=Y,j=D,ft=V,et=W):(O=P,Z=E,at=L,z=I,C=D,j=Y,ft=W,et=V)):nt>=K?(ht=E,$=I,gt=Y,Tt=V,E>=0?(O=P,Z=T,at=L,z=U,C=D,j=H,ft=W,et=k):(O=T,Z=P,at=U,z=L,C=H,j=D,ft=k,et=W)):(ht=P,$=L,gt=D,Tt=W,P>=0?(O=T,Z=E,at=U,z=I,C=H,j=Y,ft=k,et=V):(O=E,Z=T,at=I,z=U,C=Y,j=H,ft=V,et=k)),ht===0)return null;let Mt=O/ht,bt=Z/ht,At=1/ht,Ht=at-Mt*$,ne=z-bt*$,vt=C-Mt*gt,Ut=j-bt*gt,R=ft-Mt*Tt,Rt=et-bt*Tt,Bt=R*Ut-Rt*vt,lt=Ht*Rt-ne*R,Xt=vt*ne-Ut*Ht;if(u){if(Bt<0||lt<0||Xt<0)return null}else if((Bt<0||lt<0||Xt<0)&&(Bt>0||lt>0||Xt>0))return null;let Yt=Bt+lt+Xt;if(Yt===0)return null;let de=At*(Bt*$+lt*gt+Xt*Tt);return(Yt>0?de<0:de>0)?null:this.at(de/Yt,m)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=t0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},J0=new ye,Ei=new Bs,Rr=new $n,$0=new ct,Cr=new ct,Pr=new ct,Ir=new ct,Bo=new ct,Fr=new ct,K0=new ct,kr=new ct,ke=class extends je{constructor(t=new cn,n=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let u=n[o[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let m=0,x=u.length;m<x;m++){let b=u[m].name||String(m);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=m}}}}getVertexPosition(t,n){let o=this.geometry,u=o.attributes.position,m=o.morphAttributes.position,x=o.morphTargetsRelative;n.fromBufferAttribute(u,t);let b=this.morphTargetInfluences;if(m&&b){Fr.set(0,0,0);for(let T=0,E=m.length;T<E;T++){let P=b[T],U=m[T];P!==0&&(Bo.fromBufferAttribute(U,t),x?Fr.addScaledVector(Bo,P):Fr.addScaledVector(Bo.sub(n),P))}n.add(Fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,u=this.material,m=this.matrixWorld;u!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Rr.copy(o.boundingSphere),Rr.applyMatrix4(m),Ei.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Rr,$0)===null||Ei.origin.distanceToSquared($0)>(t.far-t.near)**2))&&(J0.copy(m).invert(),Ei.copy(t.ray).applyMatrix4(J0),!(o.boundingBox!==null&&Ei.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(t,n,Ei)))}_computeIntersections(t,n,o){let u,m=this.geometry,x=this.material,b=m.index,T=m.attributes.position,E=m.attributes.uv,P=m.attributes.uv1,U=m.attributes.normal,I=m.groups,L=m.drawRange;if(b!==null)if(Array.isArray(x))for(let H=0,Y=I.length;H<Y;H++){let D=I[H],k=x[D.materialIndex],V=Math.max(D.start,L.start),W=Math.min(b.count,Math.min(D.start+D.count,L.start+L.count));for(let J=V,nt=W;J<nt;J+=3){let K=b.getX(J),O=b.getX(J+1),Z=b.getX(J+2);u=Lr(this,k,t,o,E,P,U,K,O,Z),u&&(u.faceIndex=Math.floor(J/3),u.face.materialIndex=D.materialIndex,n.push(u))}}else{let H=Math.max(0,L.start),Y=Math.min(b.count,L.start+L.count);for(let D=H,k=Y;D<k;D+=3){let V=b.getX(D),W=b.getX(D+1),J=b.getX(D+2);u=Lr(this,x,t,o,E,P,U,V,W,J),u&&(u.faceIndex=Math.floor(D/3),n.push(u))}}else if(T!==void 0)if(Array.isArray(x))for(let H=0,Y=I.length;H<Y;H++){let D=I[H],k=x[D.materialIndex],V=Math.max(D.start,L.start),W=Math.min(T.count,Math.min(D.start+D.count,L.start+L.count));for(let J=V,nt=W;J<nt;J+=3){let K=J,O=J+1,Z=J+2;u=Lr(this,k,t,o,E,P,U,K,O,Z),u&&(u.faceIndex=Math.floor(J/3),u.face.materialIndex=D.materialIndex,n.push(u))}}else{let H=Math.max(0,L.start),Y=Math.min(T.count,L.start+L.count);for(let D=H,k=Y;D<k;D+=3){let V=D,W=D+1,J=D+2;u=Lr(this,x,t,o,E,P,U,V,W,J),u&&(u.faceIndex=Math.floor(D/3),n.push(u))}}}};function fh(c,t,n,o,u,m,x,b){let T;if(t.side===on?T=o.intersectTriangle(x,m,u,!0,b):T=o.intersectTriangle(u,m,x,t.side===Mi,b),T===null)return null;kr.copy(b),kr.applyMatrix4(c.matrixWorld);let E=n.ray.origin.distanceTo(kr);return E<n.near||E>n.far?null:{distance:E,point:kr.clone(),object:c}}function Lr(c,t,n,o,u,m,x,b,T,E){c.getVertexPosition(b,Cr),c.getVertexPosition(T,Pr),c.getVertexPosition(E,Ir);let P=fh(c,t,n,o,Cr,Pr,Ir,K0);if(P){let U=new ct;fi.getBarycoord(K0,Cr,Pr,Ir,U),u&&(P.uv=fi.getInterpolatedAttribute(u,b,T,E,U,new Kt)),m&&(P.uv1=fi.getInterpolatedAttribute(m,b,T,E,U,new Kt)),x&&(P.normal=fi.getInterpolatedAttribute(x,b,T,E,U,new ct),P.normal.dot(o.direction)>0&&P.normal.multiplyScalar(-1));let I={a:b,b:T,c:E,normal:new ct,materialIndex:0};fi.getNormal(Cr,Pr,Ir,I.normal),P.face=I,P.barycoord=U}return P}var zs=class extends an{constructor(t=null,n=1,o=1,u,m,x,b,T,E=qe,P=qe,U,I){super(null,x,b,T,E,P,u,m,U,I),this.isDataTexture=!0,this.image={data:t,width:n,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends pn{constructor(t,n,o,u=1){super(t,n,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wi=new ye,j0=new ye,Nr=[],tl=new Nn,dh=new ye,Es=new ke,Ts=new $n,is=class extends ke{constructor(t,n,o){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(o*16),16),this.instanceColor=null,this.morphTexture=null,this.count=o,this.boundingBox=null,this.boundingSphere=null;for(let u=0;u<o;u++)this.setMatrixAt(u,dh)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,Wi),tl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(tl)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let o=0;o<n;o++)this.getMatrixAt(o,Wi),Ts.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ts)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let o=n.morphTargetInfluences,u=this.morphTexture.source.data.data,m=o.length+1,x=t*m+1;for(let b=0;b<o.length;b++)o[b]=u[x+b]}raycast(t,n){let o=this.matrixWorld,u=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(o),t.ray.intersectsSphere(Ts)!==!1))for(let m=0;m<u;m++){this.getMatrixAt(m,Wi),j0.multiplyMatrices(o,Wi),Es.matrixWorld=j0,Es.raycast(t,Nr);for(let x=0,b=Nr.length;x<b;x++){let T=Nr[x];T.instanceId=m,T.object=this,n.push(T)}Nr.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let o=n.morphTargetInfluences,u=o.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(u*this.count),u,this.count,Ta,vn));let m=this.morphTexture.source.data.data,x=0;for(let E=0;E<o.length;E++)x+=o[E];let b=this.geometry.morphTargetsRelative?1:1-x,T=u*t;return m[T]=b,m.set(o,T+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ti=new $n,ph=new Kt(.5,.5),Dr=new ct,di=class{constructor(t=new wn,n=new wn,o=new wn,u=new wn,m=new wn,x=new wn){this.planes=[t,n,o,u,m,x]}set(t,n,o,u,m,x){let b=this.planes;return b[0].copy(t),b[1].copy(n),b[2].copy(o),b[3].copy(u),b[4].copy(m),b[5].copy(x),this}copy(t){let n=this.planes;for(let o=0;o<6;o++)n[o].copy(t.planes[o]);return this}setFromProjectionMatrix(t,n=yn,o=!1){let u=this.planes,m=t.elements,x=m[0],b=m[1],T=m[2],E=m[3],P=m[4],U=m[5],I=m[6],L=m[7],H=m[8],Y=m[9],D=m[10],k=m[11],V=m[12],W=m[13],J=m[14],nt=m[15];if(u[0].setComponents(E-x,L-P,k-H,nt-V).normalize(),u[1].setComponents(E+x,L+P,k+H,nt+V).normalize(),u[2].setComponents(E+b,L+U,k+Y,nt+W).normalize(),u[3].setComponents(E-b,L-U,k-Y,nt-W).normalize(),o)u[4].setComponents(T,I,D,J).normalize(),u[5].setComponents(E-T,L-I,k-D,nt-J).normalize();else if(u[4].setComponents(E-T,L-I,k-D,nt-J).normalize(),n===yn)u[5].setComponents(E+T,L+I,k+D,nt+J).normalize();else if(n===$i)u[5].setComponents(T,I,D,J).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);let n=ph.distanceTo(t.center);return Ti.radius=.7071067811865476+n,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let n=this.planes,o=t.center,u=-t.radius;for(let m=0;m<6;m++)if(n[m].distanceToPoint(o)<u)return!1;return!0}intersectsBox(t){let n=this.planes;for(let o=0;o<6;o++){let u=n[o];if(Dr.x=u.normal.x>0?t.max.x:t.min.x,Dr.y=u.normal.y>0?t.max.y:t.min.y,Dr.z=u.normal.z>0?t.max.z:t.min.z,u.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let o=0;o<6;o++)if(n[o].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new ye,ia=class c{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,o=this._frustums;for(let u=0;u<n.length;u++){let m=n[u];el.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),o[u]===void 0&&(o[u]=new di),o[u].setFromProjectionMatrix(el,m.coordinateSystem,m.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let o=0;o<this._count;o++)if(n[o].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,o=t._frustums;for(let u=0;u<t._count;u++)n[u]===void 0&&(n[u]=new di),n[u].copy(o[u]);return this._count=t._count,this}clone(){return new c().copy(this)}};var ss=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nl=new ye,Wo=new Bs,Ur=new $n,Or=new ct,Vs=class extends je{constructor(t=new cn,n=new ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let o=this.geometry,u=this.matrixWorld,m=t.params.Points.threshold,x=o.drawRange;if(o.boundingSphere===null&&o.computeBoundingSphere(),Ur.copy(o.boundingSphere),Ur.applyMatrix4(u),Ur.radius+=m,t.ray.intersectsSphere(Ur)===!1)return;nl.copy(u).invert(),Wo.copy(t.ray).applyMatrix4(nl);let b=m/((this.scale.x+this.scale.y+this.scale.z)/3),T=b*b,E=o.index,U=o.attributes.position;if(E!==null){let I=Math.max(0,x.start),L=Math.min(E.count,x.start+x.count);for(let H=I,Y=L;H<Y;H++){let D=E.getX(H);Or.fromBufferAttribute(U,D),il(Or,D,T,u,t,n,this)}}else{let I=Math.max(0,x.start),L=Math.min(U.count,x.start+x.count);for(let H=I,Y=L;H<Y;H++)Or.fromBufferAttribute(U,H),il(Or,H,T,u,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){let u=n[o[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let m=0,x=u.length;m<x;m++){let b=u[m].name||String(m);this.morphTargetInfluences.push(0),this.morphTargetDictionary[b]=m}}}}};function il(c,t,n,o,u,m,x){let b=Wo.distanceSqToPoint(c);if(b<n){let T=new ct;Wo.closestPointToPoint(c,T),T.applyMatrix4(o);let E=u.ray.origin.distanceTo(T);if(E<u.near||E>u.far)return;m.push({distance:E,distanceToRay:Math.sqrt(b),point:T,index:t,face:null,faceIndex:null,barycoord:null,object:x})}}var Hs=class extends an{constructor(t=[],n=Fi,o,u,m,x,b,T,E,P){super(t,n,o,u,m,x,b,T,E,P),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends an{constructor(t,n,o,u,m,x,b,T,E){super(t,n,o,u,m,x,b,T,E),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends an{constructor(t,n,o=Cn,u,m,x,b=qe,T=qe,E,P=Jn,U=1){if(P!==Jn&&P!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let I={width:t,height:n,depth:U};super(I,u,m,x,b,T,P,o,E),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},qs=class extends jn{constructor(t,n=Cn,o=Fi,u,m,x=qe,b=qe,T,E=Jn){let P={width:t,height:t,depth:1},U=[P,P,P,P,P,P];super(t,t,n,o,u,m,x,b,T,E),this.image=U,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ws=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class c extends cn{constructor(t=1,n=1,o=1,u=1,m=1,x=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:o,widthSegments:u,heightSegments:m,depthSegments:x};let b=this;u=Math.floor(u),m=Math.floor(m),x=Math.floor(x);let T=[],E=[],P=[],U=[],I=0,L=0;H("z","y","x",-1,-1,o,n,t,x,m,0),H("z","y","x",1,-1,o,n,-t,x,m,1),H("x","z","y",1,1,t,o,n,u,x,2),H("x","z","y",1,-1,t,o,-n,u,x,3),H("x","y","z",1,-1,t,n,o,u,m,4),H("x","y","z",-1,-1,t,n,-o,u,m,5),this.setIndex(T),this.setAttribute("position",new He(E,3)),this.setAttribute("normal",new He(P,3)),this.setAttribute("uv",new He(U,2));function H(Y,D,k,V,W,J,nt,K,O,Z,ht){let at=J/O,z=nt/Z,$=J/2,C=nt/2,j=K/2,gt=O+1,ft=Z+1,et=0,Tt=0,Mt=new ct;for(let bt=0;bt<ft;bt++){let At=bt*z-C;for(let Ht=0;Ht<gt;Ht++){let ne=Ht*at-$;Mt[Y]=ne*V,Mt[D]=At*W,Mt[k]=j,E.push(Mt.x,Mt.y,Mt.z),Mt[Y]=0,Mt[D]=0,Mt[k]=K>0?1:-1,P.push(Mt.x,Mt.y,Mt.z),U.push(Ht/O),U.push(1-bt/Z),et+=1}}for(let bt=0;bt<Z;bt++)for(let At=0;At<O;At++){let Ht=I+At+gt*bt,ne=I+At+gt*(bt+1),vt=I+(At+1)+gt*(bt+1),Ut=I+(At+1)+gt*bt;T.push(Ht,ne,Ut),T.push(ne,vt,Ut),Tt+=6}b.addGroup(L,Tt,ht),L+=Tt,I+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sa=class c extends cn{constructor(t=[],n=[],o=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:o,detail:u};let m=[],x=[];b(u),E(o),P(),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(m.slice(),3)),this.setAttribute("uv",new He(x,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function b(V){let W=new ct,J=new ct,nt=new ct;for(let K=0;K<n.length;K+=3)L(n[K+0],W),L(n[K+1],J),L(n[K+2],nt),T(W,J,nt,V)}function T(V,W,J,nt){let K=nt+1,O=[];for(let Z=0;Z<=K;Z++){O[Z]=[];let ht=V.clone().lerp(J,Z/K),at=W.clone().lerp(J,Z/K),z=K-Z;for(let $=0;$<=z;$++)$===0&&Z===K?O[Z][$]=ht:O[Z][$]=ht.clone().lerp(at,$/z)}for(let Z=0;Z<K;Z++)for(let ht=0;ht<2*(K-Z)-1;ht++){let at=Math.floor(ht/2);ht%2===0?(I(O[Z][at+1]),I(O[Z+1][at]),I(O[Z][at])):(I(O[Z][at+1]),I(O[Z+1][at+1]),I(O[Z+1][at]))}}function E(V){let W=new ct;for(let J=0;J<m.length;J+=3)W.x=m[J+0],W.y=m[J+1],W.z=m[J+2],W.normalize().multiplyScalar(V),m[J+0]=W.x,m[J+1]=W.y,m[J+2]=W.z}function P(){let V=new ct;for(let W=0;W<m.length;W+=3){V.x=m[W+0],V.y=m[W+1],V.z=m[W+2];let J=D(V)/2/Math.PI+.5,nt=k(V)/Math.PI+.5;x.push(J,1-nt)}H(),U()}function U(){for(let V=0;V<x.length;V+=6){let W=x[V+0],J=x[V+2],nt=x[V+4],K=Math.max(W,J,nt),O=Math.min(W,J,nt);K>.9&&O<.1&&(W<.2&&(x[V+0]+=1),J<.2&&(x[V+2]+=1),nt<.2&&(x[V+4]+=1))}}function I(V){m.push(V.x,V.y,V.z)}function L(V,W){let J=V*3;W.x=t[J+0],W.y=t[J+1],W.z=t[J+2]}function H(){let V=new ct,W=new ct,J=new ct,nt=new ct,K=new Kt,O=new Kt,Z=new Kt;for(let ht=0,at=0;ht<m.length;ht+=9,at+=6){V.set(m[ht+0],m[ht+1],m[ht+2]),W.set(m[ht+3],m[ht+4],m[ht+5]),J.set(m[ht+6],m[ht+7],m[ht+8]),K.set(x[at+0],x[at+1]),O.set(x[at+2],x[at+3]),Z.set(x[at+4],x[at+5]),nt.copy(V).add(W).add(J).divideScalar(3);let z=D(nt);Y(K,at+0,V,z),Y(O,at+2,W,z),Y(Z,at+4,J,z)}}function Y(V,W,J,nt){nt<0&&V.x===1&&(x[W]=V.x-1),J.x===0&&J.z===0&&(x[W]=nt/2/Math.PI+.5)}function D(V){return Math.atan2(V.z,-V.x)}function k(V){return Math.atan2(-V.y,Math.sqrt(V.x*V.x+V.z*V.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.vertices,t.indices,t.radius,t.detail)}};var Xs=class c extends sa{constructor(t=1,n=0){let o=(1+Math.sqrt(5))/2,u=[-1,o,0,1,o,0,-1,-o,0,1,-o,0,0,-1,o,0,1,o,0,-1,-o,0,1,-o,o,0,-1,o,0,1,-o,0,-1,-o,0,1],m=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(u,m,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new c(t.radius,t.detail)}};var On=class c extends cn{constructor(t=1,n=1,o=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:o,heightSegments:u};let m=t/2,x=n/2,b=Math.floor(o),T=Math.floor(u),E=b+1,P=T+1,U=t/b,I=n/T,L=[],H=[],Y=[],D=[];for(let k=0;k<P;k++){let V=k*I-x;for(let W=0;W<E;W++){let J=W*U-m;H.push(J,-V,0),Y.push(0,0,1),D.push(W/b),D.push(1-k/T)}}for(let k=0;k<T;k++)for(let V=0;V<b;V++){let W=V+E*k,J=V+E*(k+1),nt=V+1+E*(k+1),K=V+1+E*k;L.push(W,J,K),L.push(J,nt,K)}this.setIndex(L),this.setAttribute("position",new He(H,3)),this.setAttribute("normal",new He(Y,3)),this.setAttribute("uv",new He(D,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}};function Li(c){let t={};for(let n in c){t[n]={};for(let o in c[n]){let u=c[n][o];if(sl(u))u.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][o]=null):t[n][o]=u.clone();else if(Array.isArray(u))if(sl(u[0])){let m=[];for(let x=0,b=u.length;x<b;x++)m[x]=u[x].clone();t[n][o]=m}else t[n][o]=u.slice();else t[n][o]=u}}return t}function tn(c){let t={};for(let n=0;n<c.length;n++){let o=Li(c[n]);for(let u in o)t[u]=o[u]}return t}function sl(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function mh(c){let t=[];for(let n=0;n<c.length;n++)t.push(c[n].clone());return t}function M0(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var si={clone:Li,merge:tn},gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gh,this.fragmentShader=Mh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=mh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let u in this.uniforms){let x=this.uniforms[u].value;x&&x.isTexture?n.uniforms[u]={type:"t",value:x.toJSON(t).uuid}:x&&x.isColor?n.uniforms[u]={type:"c",value:x.getHex()}:x&&x.isVector2?n.uniforms[u]={type:"v2",value:x.toArray()}:x&&x.isVector3?n.uniforms[u]={type:"v3",value:x.toArray()}:x&&x.isVector4?n.uniforms[u]={type:"v4",value:x.toArray()}:x&&x.isMatrix3?n.uniforms[u]={type:"m3",value:x.toArray()}:x&&x.isMatrix4?n.uniforms[u]={type:"m4",value:x.toArray()}:n.uniforms[u]={value:x}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let o={};for(let u in this.extensions)this.extensions[u]===!0&&(o[u]=!0);return Object.keys(o).length>0&&(n.extensions=o),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let o in t.uniforms){let u=t.uniforms[o];switch(this.uniforms[o]={},u.type){case"t":this.uniforms[o].value=n[u.value]||null;break;case"c":this.uniforms[o].value=new Qt().setHex(u.value);break;case"v2":this.uniforms[o].value=new Kt().fromArray(u.value);break;case"v3":this.uniforms[o].value=new ct().fromArray(u.value);break;case"v4":this.uniforms[o].value=new Ee().fromArray(u.value);break;case"m3":this.uniforms[o].value=new ie().fromArray(u.value);break;case"m4":this.uniforms[o].value=new ye().fromArray(u.value);break;default:this.uniforms[o].value=u.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let o in t.extensions)this.extensions[o]=t.extensions[o];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},as=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wi=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ra=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xi(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function Br(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var pi=class{constructor(t,n,o,u){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=u!==void 0?u:new n.constructor(o),this.sampleValues=n,this.valueSize=o,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,o=this._cachedIndex,u=n[o],m=n[o-1];n:{t:{let x;e:{i:if(!(t<u)){for(let b=o+2;;){if(u===void 0){if(t<m)break i;return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}if(o===b)break;if(m=u,u=n[++o],t<u)break t}x=n.length;break e}if(!(t>=m)){let b=n[1];t<b&&(o=2,m=b);for(let T=o-2;;){if(m===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===T)break;if(u=m,m=n[--o-1],t>=m)break t}x=o,o=0;break e}break n}for(;o<x;){let b=o+x>>>1;t<n[b]?x=b:o=b+1}if(u=n[o],m=n[o-1],m===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(u===void 0)return o=n.length,this._cachedIndex=o,this.copySampleValue_(o-1)}this._cachedIndex=o,this.intervalChanged_(o,m,u)}return this.interpolate_(o,m,t,u)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,o=this.sampleValues,u=this.valueSize,m=t*u;for(let x=0;x!==u;++x)n[x]=o[m+x];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends pi{constructor(t,n,o,u){super(t,n,o,u),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vo,endingEnd:Vo}}intervalChanged_(t,n,o){let u=this.parameterPositions,m=t-2,x=t+1,b=u[m],T=u[x];if(b===void 0)switch(this.getSettings_().endingStart){case Ho:m=t,b=2*n-o;break;case qo:m=u.length-2,b=n+u[m]-u[m+1];break;default:m=t,b=o}if(T===void 0)switch(this.getSettings_().endingEnd){case Ho:x=t,T=2*o-n;break;case qo:x=1,T=o+u[1]-u[0];break;default:x=t-1,T=n}let E=(o-n)*.5,P=this.valueSize;this._weightPrev=E/(n-b),this._weightNext=E/(T-o),this._offsetPrev=m*P,this._offsetNext=x*P}interpolate_(t,n,o,u){let m=this.resultBuffer,x=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=this._offsetPrev,U=this._offsetNext,I=this._weightPrev,L=this._weightNext,H=(o-n)/(u-n),Y=H*H,D=Y*H,k=-I*D+2*I*Y-I*H,V=(1+I)*D+(-1.5-2*I)*Y+(-.5+I)*H+1,W=(-1-L)*D+(1.5+L)*Y+.5*H,J=L*D-L*Y;for(let nt=0;nt!==b;++nt)m[nt]=k*x[P+nt]+V*x[E+nt]+W*x[T+nt]+J*x[U+nt];return m}},la=class extends pi{constructor(t,n,o,u){super(t,n,o,u)}interpolate_(t,n,o,u){let m=this.resultBuffer,x=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=(o-n)/(u-n),U=1-P;for(let I=0;I!==b;++I)m[I]=x[E+I]*U+x[T+I]*P;return m}},ca=class extends pi{constructor(t,n,o,u){super(t,n,o,u)}interpolate_(t){return this.copySampleValue_(t-1)}},ha=class extends pi{interpolate_(t,n,o,u){let m=this.resultBuffer,x=this.sampleValues,b=this.valueSize,T=t*b,E=T-b,P=this.inTangents,U=this.outTangents;if(!P||!U){let H=(o-n)/(u-n),Y=1-H;for(let D=0;D!==b;++D)m[D]=x[E+D]*Y+x[T+D]*H;return m}let I=b*2,L=t-1;for(let H=0;H!==b;++H){let Y=x[E+H],D=x[T+H],k=L*I+H*2,V=U[k],W=U[k+1],J=t*I+H*2,nt=P[J],K=P[J+1],O=xh(o,n,V,nt,u);m[H]=$l(O,Y,W,K,D)}return m}};function $l(c,t,n,o,u){let m=1-c;return m*m*m*t+3*m*m*c*n+3*m*c*c*o+c*c*c*u}function _h(c,t,n,o,u){let m=1-c;return 3*m*m*(n-t)+6*m*c*(o-n)+3*c*c*(u-o)}function xh(c,t,n,o,u){let m=(c-t)/(u-t);for(let x=0;x<8;x++){let b=$l(m,t,n,o,u)-c;if(Math.abs(b)<1e-10)break;let T=_h(m,t,n,o,u);if(Math.abs(T)<1e-10)break;m=Math.max(0,Math.min(1,m-b/T))}return m}var mn=class{constructor(t,n,o,u){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xi(n,this.TimeBufferType),this.values=Xi(o,this.ValueBufferType),this.setInterpolation(u||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,o;if(n.toJSON!==this.toJSON)o=n.toJSON(t);else{o={name:t.name,times:Xi(t.times,Array),values:Xi(t.values,Array)};let u=t.getInterpolation();u!==t.DefaultInterpolation&&(o.interpolation=u),Br(t.settings)&&(o.settings={inTangents:Xi(t.settings.inTangents,Array),outTangents:Xi(t.settings.outTangents,Array)})}return o.type=t.ValueTypeName,o}InterpolantFactoryMethodDiscrete(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Ps:n=this.InterpolantFactoryMethodDiscrete;break;case jr:n=this.InterpolantFactoryMethodLinear;break;case Vr:n=this.InterpolantFactoryMethodSmooth;break;case Go:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let o="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(o);return te("KeyframeTrack:",o),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let o=0,u=n.length;o!==u;++o)n[o]+=t;Br(this.settings)&&(rl(this.settings.inTangents,t),rl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let o=0,u=n.length;o!==u;++o)n[o]*=t;Br(this.settings)&&(al(this.settings.inTangents,t),al(this.settings.outTangents,t))}return this}trim(t,n){let o=this.times,u=o.length,m=0,x=u-1;for(;m!==u&&o[m]<t;)++m;for(;x!==-1&&o[x]>n;)--x;if(++x,m!==0||x!==u){m>=x&&(x=Math.max(x,1),m=x-1);let b=this.getValueSize();this.times=o.slice(m,x),this.values=this.values.slice(m*b,x*b)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let o=this.times,u=this.values,m=o.length;m===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let x=null;for(let b=0;b!==m;b++){let T=o[b];if(typeof T=="number"&&isNaN(T)){ee("KeyframeTrack: Time is not a valid number.",this,b,T),t=!1;break}if(x!==null&&x>T){ee("KeyframeTrack: Out of order keys.",this,b,T,x),t=!1;break}x=T}if(u!==void 0&&Lc(u))for(let b=0,T=u.length;b!==T;++b){let E=u[b];if(isNaN(E)){ee("KeyframeTrack: Value is not a valid number.",this,b,E),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),o=this.getValueSize(),u=this.getInterpolation()===Vr,m=t.length-1,x=1;for(let b=1;b<m;++b){let T=!1,E=t[b],P=t[b+1];if(E!==P&&(b!==1||E!==t[0]))if(u)T=!0;else{let U=b*o,I=U-o,L=U+o;for(let H=0;H!==o;++H){let Y=n[U+H];if(Y!==n[I+H]||Y!==n[L+H]){T=!0;break}}}if(T){if(b!==x){t[x]=t[b];let U=b*o,I=x*o;for(let L=0;L!==o;++L)n[I+L]=n[U+L]}++x}}if(m>0){t[x]=t[m];for(let b=m*o,T=x*o,E=0;E!==o;++E)n[T+E]=n[b+E];++x}return x!==t.length?(this.times=t.slice(0,x),this.values=n.slice(0,x*o)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),o=this.constructor,u=new o(this.name,t,n);return u.createInterpolant=this.createInterpolant,Br(this.settings)&&(u.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),u}};function rl(c,t){for(let n=0,o=c.length;n!==o;n+=2)c[n]+=t}function al(c,t){for(let n=0,o=c.length;n!==o;n+=2)c[n]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=jr;var mi=class extends mn{constructor(t,n,o){super(t,n,o)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ps;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends mn{constructor(t,n,o,u){super(t,n,o,u)}};ua.prototype.ValueTypeName="color";var fa=class extends mn{constructor(t,n,o,u){super(t,n,o,u)}};fa.prototype.ValueTypeName="number";var da=class extends pi{constructor(t,n,o,u){super(t,n,o,u)}interpolate_(t,n,o,u){let m=this.resultBuffer,x=this.sampleValues,b=this.valueSize,T=(o-n)/(u-n),E=t*b;for(let P=E+b;E!==P;E+=4)Pe.slerpFlat(m,0,x,E-b,x,E,T);return m}},Ys=class extends mn{constructor(t,n,o,u){super(t,n,o,u)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends mn{constructor(t,n,o){super(t,n,o)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ps;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends mn{constructor(t,n,o,u){super(t,n,o,u)}};pa.prototype.ValueTypeName="vector";var ma=class{constructor(t,n,o){let u=this,m=!1,x=0,b=0,T,E=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=o,this._abortController=null,this.itemStart=function(P){b++,m===!1&&u.onStart!==void 0&&u.onStart(P,x,b),m=!0},this.itemEnd=function(P){x++,u.onProgress!==void 0&&u.onProgress(P,x,b),x===b&&(m=!1,u.onLoad!==void 0&&u.onLoad())},this.itemError=function(P){u.onError!==void 0&&u.onError(P)},this.resolveURL=function(P){return P=P.normalize("NFC"),T?T(P):P},this.setURLModifier=function(P){return T=P,this},this.addHandler=function(P,U){return E.push(P,U),this},this.removeHandler=function(P){let U=E.indexOf(P);return U!==-1&&E.splice(U,2),this},this.getHandler=function(P){for(let U=0,I=E.length;U<I;U+=2){let L=E[U],H=E[U+1];if(L.global&&(L.lastIndex=0),L.test(P))return H}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kl=new ma,ga=class{constructor(t){this.manager=t!==void 0?t:Kl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let o=this;return new Promise(function(u,m){o.load(t,u,n,m)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var zo=new ye,ol=new ct,ll=new ct,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;ol.setFromMatrixPosition(t.matrixWorld),n.position.copy(ol),ll.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(ll),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,o,u){zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o.setFromProjectionMatrix(zo,t.coordinateSystem,t.reversedDepth);let m=this._frameExtents,x=u?u.z/m.x:1,b=u?u.w/m.y:1,T=u?u.x/m.x:0,E=u?u.y/m.y:0;t.coordinateSystem===$i||t.reversedDepth?n.set(.5*x,0,0,.5*x+T,0,.5*b,0,.5*b+E,0,0,1,0,0,0,0,1):n.set(.5*x,0,0,.5*x+T,0,.5*b,0,.5*b+E,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zr=new ct,Gr=new Pe,Fn=new ct,Zs=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zr,Gr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Gr,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,n,o=!1){super.updateWorldMatrix(t,n,o),this.matrixWorld.decompose(zr,Gr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,Gr,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ui=new ct,cl=new Kt,hl=new Kt,sn=class extends Zs{constructor(t=50,n=1,o=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=o,this.far=u,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,o){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,n){return this.getViewBounds(t,cl,hl),n.subVectors(hl,cl)}setViewOffset(t,n,o,u,m,x){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=u,this.view.width=m,this.view.height=x,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Rs*.5*this.fov)/this.zoom,o=2*n,u=this.aspect*o,m=-.5*u,x=this.view;if(this.view!==null&&this.view.enabled){let T=x.fullWidth,E=x.fullHeight;m+=x.offsetX*u/T,n-=x.offsetY*o/E,u*=x.width/T,o*=x.height/E}let b=this.filmOffset;b!==0&&(m+=t*b/this.getFilmWidth()),this.projectionMatrix.makePerspective(m,m+u,n,n-o,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Ri=class extends Zs{constructor(t=-1,n=1,o=1,u=-1,m=.1,x=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=o,this.bottom=u,this.near=m,this.far=x,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,o,u,m,x){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=u,this.view.width=m,this.view.height=x,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,u=(this.top+this.bottom)/2,m=o-t,x=o+t,b=u+n,T=u-n;if(this.view!==null&&this.view.enabled){let E=(this.right-this.left)/this.view.fullWidth/this.zoom,P=(this.top-this.bottom)/this.view.fullHeight/this.zoom;m+=E*this.view.offsetX,x=m+E*this.view.width,b-=P*this.view.offsetY,T=b-P*this.view.height}this.projectionMatrix.makeOrthographic(m,x,b,T,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Xo=class extends _a{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Ma{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Xo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var Yi=-90,Zi=1,ls=class extends je{constructor(t,n,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;let u=new sn(Yi,Zi,t,n);u.layers=this.layers,this.add(u);let m=new sn(Yi,Zi,t,n);m.layers=this.layers,this.add(m);let x=new sn(Yi,Zi,t,n);x.layers=this.layers,this.add(x);let b=new sn(Yi,Zi,t,n);b.layers=this.layers,this.add(b);let T=new sn(Yi,Zi,t,n);T.layers=this.layers,this.add(T);let E=new sn(Yi,Zi,t,n);E.layers=this.layers,this.add(E)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[o,u,m,x,b,T]=n;for(let E of n)this.remove(E);if(t===yn)o.up.set(0,1,0),o.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),m.up.set(0,0,-1),m.lookAt(0,1,0),x.up.set(0,0,1),x.lookAt(0,-1,0),b.up.set(0,1,0),b.lookAt(0,0,1),T.up.set(0,1,0),T.lookAt(0,0,-1);else if(t===$i)o.up.set(0,-1,0),o.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),m.up.set(0,0,1),m.lookAt(0,1,0),x.up.set(0,0,-1),x.lookAt(0,-1,0),b.up.set(0,-1,0),b.lookAt(0,0,1),T.up.set(0,-1,0),T.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let E of n)this.add(E),E.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:o,activeMipmapLevel:u}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[m,x,b,T,E,P]=this.children,U=t.getRenderTarget(),I=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),H=t.xr.enabled;t.xr.enabled=!1;let Y=o.texture.mipmapsAutoUpdate;o.texture.mipmapsAutoUpdate=!1;let D=!1;t.isWebGLRenderer===!0?D=t.state.buffers.depth.getReversed():D=t.reversedDepthBuffer,t.setRenderTarget(o,0,u),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),t.setRenderTarget(o,1,u),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,x),t.setRenderTarget(o,2,u),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,b),t.setRenderTarget(o,3,u),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,T),t.setRenderTarget(o,4,u),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,E),o.texture.mipmapsAutoUpdate=Y,t.setRenderTarget(o,5,u),D&&t.autoClear===!1&&t.clearDepth(),t.render(n,P),t.setRenderTarget(U,I,L),t.xr.enabled=H,o.texture.needsPMREMUpdate=!0}},xa=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Qs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=yh.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yh(){this._document.hidden===!1&&this.reset()}var _0="\\[\\]\\.:\\/",vh=new RegExp("["+_0+"]","g"),x0="[^"+_0+"]",Sh="[^"+_0.replace("\\.","")+"]",bh=/((?:WC+[\/:])*)/.source.replace("WC",x0),Ah=/(WCOD+)?/.source.replace("WCOD",Sh),Eh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",x0),Th=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",x0),wh=new RegExp("^"+bh+Ah+Eh+Th+"$"),Rh=["material","materials","bones","map"],Yo=class{constructor(t,n,o){let u=o||Ae.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,u)}getValue(t,n){this.bind();let o=this._targetGroup.nCachedObjects_,u=this._bindings[o];u!==void 0&&u.getValue(t,n)}setValue(t,n){let o=this._bindings;for(let u=this._targetGroup.nCachedObjects_,m=o.length;u!==m;++u)o[u].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,o=t.length;n!==o;++n)t[n].unbind()}},Ae=class c{constructor(t,n,o){this.path=n,this.parsedPath=o||c.parseTrackName(n),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,o){return t&&t.isAnimationObjectGroup?new c.Composite(t,n,o):new c(t,n,o)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vh,"")}static parseTrackName(t){let n=wh.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let o={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},u=o.nodeName&&o.nodeName.lastIndexOf(".");if(u!==void 0&&u!==-1){let m=o.nodeName.substring(u+1);Rh.indexOf(m)!==-1&&(o.nodeName=o.nodeName.substring(0,u),o.objectName=m)}if(o.propertyName===null||o.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return o}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let o=t.skeleton.getBoneByName(n);if(o!==void 0)return o}if(t.children){let o=function(m){for(let x=0;x<m.length;x++){let b=m[x];if(b.name===n||b.uuid===n)return b;let T=o(b.children);if(T)return T}return null},u=o(t.children);if(u)return u}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)t[n++]=o[u]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)o[u]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)o[u]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let o=this.resolvedProperty;for(let u=0,m=o.length;u!==m;++u)o[u]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,o=n.objectName,u=n.propertyName,m=n.propertyIndex;if(t||(t=c.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(o){let E=n.objectIndex;switch(o){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let P=0;P<t.length;P++)if(t[P].name===E){E=P;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[o]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[o]}if(E!==void 0){if(t[E]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[E]}}let x=t[u];if(x===void 0){let E=n.nodeName;ee("PropertyBinding: Trying to update property for track: "+E+"."+u+" but it wasn't found.",t);return}let b=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?b=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(b=this.Versioning.MatrixWorldNeedsUpdate);let T=this.BindingType.Direct;if(m!==void 0){if(u==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[m]!==void 0&&(m=t.morphTargetDictionary[m])}T=this.BindingType.ArrayElement,this.resolvedProperty=x,this.propertyIndex=m}else x.fromArray!==void 0&&x.toArray!==void 0?(T=this.BindingType.HasFromToArray,this.resolvedProperty=x):Array.isArray(x)?(T=this.BindingType.EntireArray,this.resolvedProperty=x):this.propertyName=u;this.getValue=this.GetterByBindingType[T],this.setValue=this.SetterByBindingTypeAndVersioning[T][b]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Yo;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A1=new Float32Array(1);var Zo=class{static{this.prototype.isMatrix2=!0}constructor(t,n,o,u){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,o,u)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let o=0;o<4;o++)this.elements[o]=t[o+n];return this}set(t,n,o,u){let m=this.elements;return m[0]=t,m[2]=n,m[1]=o,m[3]=u,this}};function y0(c,t,n,o){let u=Ch(o);switch(n){case a0:return c*t;case Ta:return c*t/u.components*u.byteLength;case wa:return c*t/u.components*u.byteLength;case _i:return c*t*2/u.components*u.byteLength;case Ra:return c*t*2/u.components*u.byteLength;case o0:return c*t*3/u.components*u.byteLength;case Pn:return c*t*4/u.components*u.byteLength;case Ca:return c*t*4/u.components*u.byteLength;case sr:case rr:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ia:case ka:return Math.max(c,16)*Math.max(t,8)/4;case Pa:case Fa:return Math.max(c,8)*Math.max(t,8)/2;case La:case Na:case Ua:case Oa:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case Da:case lr:case Ba:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case to:case eo:case no:return Math.ceil(c/4)*Math.ceil(t/4)*16;case io:case so:return Math.ceil(c/4)*Math.ceil(t/4)*8;case cr:case ro:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ch(c){switch(c){case un:case n0:return{byteLength:1,components:1};case fs:case i0:case Oe:return{byteLength:2,components:1};case Aa:case Ea:return{byteLength:2,components:4};case Cn:case ba:case vn:return{byteLength:4,components:1};case s0:case r0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${c}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yc(){let c=null,t=!1,n=null,o=null;function u(m,x){o=c.requestAnimationFrame(u),n(m,x)}return{start:function(){t!==!0&&n!==null&&c!==null&&(o=c.requestAnimationFrame(u),t=!0)},stop:function(){c!==null&&c.cancelAnimationFrame(o),t=!1},setAnimationLoop:function(m){n=m},setContext:function(m){c=m}}}function Ih(c){let t=new WeakMap;function n(b,T){let E=b.array,P=b.usage,U=E.byteLength,I=c.createBuffer();c.bindBuffer(T,I),c.bufferData(T,E,P),b.onUploadCallback();let L;if(E instanceof Float32Array)L=c.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)L=c.HALF_FLOAT;else if(E instanceof Uint16Array)b.isFloat16BufferAttribute?L=c.HALF_FLOAT:L=c.UNSIGNED_SHORT;else if(E instanceof Int16Array)L=c.SHORT;else if(E instanceof Uint32Array)L=c.UNSIGNED_INT;else if(E instanceof Int32Array)L=c.INT;else if(E instanceof Int8Array)L=c.BYTE;else if(E instanceof Uint8Array)L=c.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)L=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:I,type:L,bytesPerElement:E.BYTES_PER_ELEMENT,version:b.version,size:U}}function o(b,T,E){let P=T.array,U=T.updateRanges;if(c.bindBuffer(E,b),U.length===0)c.bufferSubData(E,0,P);else{U.sort((L,H)=>L.start-H.start);let I=0;for(let L=1;L<U.length;L++){let H=U[I],Y=U[L];Y.start<=H.start+H.count+1?H.count=Math.max(H.count,Y.start+Y.count-H.start):(++I,U[I]=Y)}U.length=I+1;for(let L=0,H=U.length;L<H;L++){let Y=U[L];c.bufferSubData(E,Y.start*P.BYTES_PER_ELEMENT,P,Y.start,Y.count)}T.clearUpdateRanges()}T.onUploadCallback()}function u(b){return b.isInterleavedBufferAttribute&&(b=b.data),t.get(b)}function m(b){b.isInterleavedBufferAttribute&&(b=b.data);let T=t.get(b);T&&(c.deleteBuffer(T.buffer),t.delete(b))}function x(b,T){if(b.isInterleavedBufferAttribute&&(b=b.data),b.isGLBufferAttribute){let P=t.get(b);(!P||P.version<b.version)&&t.set(b,{buffer:b.buffer,type:b.type,bytesPerElement:b.elementSize,version:b.version});return}let E=t.get(b);if(E===void 0)t.set(b,n(b,T));else if(E.version<b.version){if(E.size!==b.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(E.buffer,b,T),E.version=b.version}}return{get:u,remove:m,update:x}}var Fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kh=`#ifdef USE_ALPHAHASH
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
#endif`,Lh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oh=`#ifdef USE_AOMAP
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
#endif`,Bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zh=`#ifdef USE_BATCHING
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
#endif`,Gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wh=`#ifdef USE_IRIDESCENCE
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
#endif`,Xh=`#ifdef USE_BUMPMAP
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
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$h=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eu=`#define PI 3.141592653589793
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
} // validated`,nu=`vec3 transformedNormal = objectNormal;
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
#endif`,iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ru=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cu=`#ifdef USE_ENVMAP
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
#endif`,hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uu=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_u=`#ifdef USE_GRADIENTMAP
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
}`,xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Su=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bu=`#ifdef USE_ENVMAP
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
#endif`,Au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ru=`PhysicalMaterial material;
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
#endif`,Cu=`uniform sampler2D dfgLUT;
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
}`,Pu=`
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
#endif`,Iu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Du=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ou=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gu=`#if defined( USE_POINTS_UV )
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
#endif`,Vu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yu=`#ifdef USE_MORPHTARGETS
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
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ju=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ju=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mf=`float getShadowMask() {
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
}`,_f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,Sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ef=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kf=`uniform sampler2D t2D;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform float backgroundBlurriness;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`#include <common>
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
}`,Bf=`#if DEPTH_PACKING == 3200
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
}`,zf=`#define DISTANCE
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
}`,Gf=`#define DISTANCE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`uniform float scale;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#define LAMBERT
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
}`,Qf=`#define LAMBERT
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
}`,Jf=`#define MATCAP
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
}`,$f=`#define MATCAP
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
}`,Kf=`#define NORMAL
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
}`,jf=`#define NORMAL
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
}`,td=`#define PHONG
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
}`,ed=`#define PHONG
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
}`,nd=`#define STANDARD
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
}`,id=`#define STANDARD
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
}`,sd=`#define TOON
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
}`,rd=`#define TOON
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
}`,ad=`uniform float size;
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
}`,od=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 color;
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
}`,hd=`uniform float rotation;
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
}`,ud=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Fh,alphahash_pars_fragment:kh,alphamap_fragment:Lh,alphamap_pars_fragment:Nh,alphatest_fragment:Dh,alphatest_pars_fragment:Uh,aomap_fragment:Oh,aomap_pars_fragment:Bh,batching_pars_vertex:zh,batching_vertex:Gh,begin_vertex:Vh,beginnormal_vertex:Hh,bsdfs:qh,iridescence_fragment:Wh,bumpmap_pars_fragment:Xh,clipping_planes_fragment:Yh,clipping_planes_pars_fragment:Zh,clipping_planes_pars_vertex:Qh,clipping_planes_vertex:Jh,color_fragment:$h,color_pars_fragment:Kh,color_pars_vertex:jh,color_vertex:tu,common:eu,defaultnormal_vertex:nu,displacementmap_pars_vertex:iu,displacementmap_vertex:su,emissivemap_fragment:ru,emissivemap_pars_fragment:au,colorspace_fragment:ou,colorspace_pars_fragment:lu,envmap_fragment:cu,envmap_common_pars_fragment:hu,envmap_pars_fragment:uu,envmap_pars_vertex:fu,envmap_physical_pars_fragment:bu,envmap_vertex:du,fog_vertex:pu,fog_pars_vertex:mu,fog_fragment:gu,fog_pars_fragment:Mu,gradientmap_pars_fragment:_u,lightmap_pars_fragment:xu,lights_lambert_fragment:yu,lights_lambert_pars_fragment:vu,lights_pars_begin:Su,lights_toon_fragment:Au,lights_toon_pars_fragment:Eu,lights_phong_fragment:Tu,lights_phong_pars_fragment:wu,lights_physical_fragment:Ru,lights_physical_pars_fragment:Cu,lights_fragment_begin:Pu,lights_fragment_maps:Iu,lights_fragment_end:Fu,lightprobes_pars_fragment:ku,logdepthbuf_fragment:Lu,logdepthbuf_pars_fragment:Nu,logdepthbuf_pars_vertex:Du,logdepthbuf_vertex:Uu,map_fragment:Ou,map_pars_fragment:Bu,map_particle_fragment:zu,map_particle_pars_fragment:Gu,metalnessmap_fragment:Vu,metalnessmap_pars_fragment:Hu,morphinstance_vertex:qu,morphcolor_vertex:Wu,morphnormal_vertex:Xu,morphtarget_pars_vertex:Yu,morphtarget_vertex:Zu,normal_fragment_begin:Qu,normal_fragment_maps:Ju,normal_pars_fragment:$u,normal_pars_vertex:Ku,normal_vertex:ju,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:ef,clearcoat_normal_fragment_maps:nf,clearcoat_pars_fragment:sf,iridescence_pars_fragment:rf,opaque_fragment:af,packing:of,premultiplied_alpha_fragment:lf,project_vertex:cf,dithering_fragment:hf,dithering_pars_fragment:uf,roughnessmap_fragment:ff,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:pf,shadowmap_pars_vertex:mf,shadowmap_vertex:gf,shadowmask_pars_fragment:Mf,skinbase_vertex:_f,skinning_pars_vertex:xf,skinning_vertex:yf,skinnormal_vertex:vf,specularmap_fragment:Sf,specularmap_pars_fragment:bf,tonemapping_fragment:Af,tonemapping_pars_fragment:Ef,transmission_fragment:Tf,transmission_pars_fragment:wf,uv_pars_fragment:Rf,uv_pars_vertex:Cf,uv_vertex:Pf,worldpos_vertex:If,background_vert:Ff,background_frag:kf,backgroundCube_vert:Lf,backgroundCube_frag:Nf,cube_vert:Df,cube_frag:Uf,depth_vert:Of,depth_frag:Bf,distance_vert:zf,distance_frag:Gf,equirect_vert:Vf,equirect_frag:Hf,linedashed_vert:qf,linedashed_frag:Wf,meshbasic_vert:Xf,meshbasic_frag:Yf,meshlambert_vert:Zf,meshlambert_frag:Qf,meshmatcap_vert:Jf,meshmatcap_frag:$f,meshnormal_vert:Kf,meshnormal_frag:jf,meshphong_vert:td,meshphong_frag:ed,meshphysical_vert:nd,meshphysical_frag:id,meshtoon_vert:sd,meshtoon_frag:rd,points_vert:ad,points_frag:od,shadow_vert:ld,shadow_frag:cd,sprite_vert:hd,sprite_frag:ud},zt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Gn={basic:{uniforms:tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:tn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:tn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:tn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:tn([zt.points,zt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:tn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:tn([zt.common,zt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:tn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:tn([zt.sprite,zt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:tn([zt.common,zt.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:tn([zt.lights,zt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Gn.physical={uniforms:tn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var oo={r:0,b:0,g:0},fd=new ye,vc=new ie;vc.set(-1,0,0,0,1,0,0,0,1);function dd(c,t,n,o,u,m){let x=new Qt(0),b=u===!0?0:1,T,E,P=null,U=0,I=null;function L(V){let W=V.isScene===!0?V.background:null;if(W&&W.isTexture){let J=V.backgroundBlurriness>0;W=t.get(W,J)}return W}function H(V){let W=!1,J=L(V);J===null?D(x,b):J&&J.isColor&&(D(J,1),W=!0);let nt=c.xr.getEnvironmentBlendMode();nt==="additive"?n.buffers.color.setClear(0,0,0,1,m):nt==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,m),(c.autoClear||W)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function Y(V,W){let J=L(W);J&&J.isCubeTexture?(E===void 0&&(E=new ke(new Un(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Li(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(nt,K,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(E)),E.material.uniforms.envMap.value=J,E.material.uniforms.backgroundBlurriness.value=W.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=W.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(fd.makeRotationFromEuler(W.backgroundRotation)).transpose(),J.isRenderTargetTexture===!1&&E.material.uniforms.backgroundRotation.value.premultiply(vc),E.material.toneMapped=ce.getTransfer(J.colorSpace)!==me,(P!==J||U!==J.version||I!==c.toneMapping)&&(E.material.needsUpdate=!0,P=J,U=J.version,I=c.toneMapping),E.layers.enableAll(),V.unshift(E,E.geometry,E.material,0,0,null)):J&&J.isTexture&&(T===void 0&&(T=new ke(new On(2,2),new Le({name:"BackgroundMaterial",uniforms:Li(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),Object.defineProperty(T.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(T)),T.material.uniforms.t2D.value=J,T.material.uniforms.backgroundIntensity.value=W.backgroundIntensity,T.material.toneMapped=ce.getTransfer(J.colorSpace)!==me,J.matrixAutoUpdate===!0&&J.updateMatrix(),T.material.uniforms.uvTransform.value.copy(J.matrix),(P!==J||U!==J.version||I!==c.toneMapping)&&(T.material.needsUpdate=!0,P=J,U=J.version,I=c.toneMapping),T.layers.enableAll(),V.unshift(T,T.geometry,T.material,0,0,null))}function D(V,W){V.getRGB(oo,M0(c)),n.buffers.color.setClear(oo.r,oo.g,oo.b,W,m)}function k(){E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0),T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0)}return{getClearColor:function(){return x},setClearColor:function(V,W=1){x.set(V),b=W,D(x,b)},getClearAlpha:function(){return b},setClearAlpha:function(V){b=V,D(x,b)},render:H,addToRenderList:Y,dispose:k}}function pd(c,t){let n=c.getParameter(c.MAX_VERTEX_ATTRIBS),o={},u=I(null),m=u,x=!1;function b(z,$,C,j,gt){let ft=!1,et=U(z,j,C,$);m!==et&&(m=et,E(m.object)),ft=L(z,j,C,gt),ft&&H(z,j,C,gt),gt!==null&&t.update(gt,c.ELEMENT_ARRAY_BUFFER),(ft||x)&&(x=!1,J(z,$,C,j),gt!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function T(){return c.createVertexArray()}function E(z){return c.bindVertexArray(z)}function P(z){return c.deleteVertexArray(z)}function U(z,$,C,j){let gt=j.wireframe===!0,ft=o[$.id];ft===void 0&&(ft={},o[$.id]=ft);let et=z.isInstancedMesh===!0?z.id:0,Tt=ft[et];Tt===void 0&&(Tt={},ft[et]=Tt);let Mt=Tt[C.id];Mt===void 0&&(Mt={},Tt[C.id]=Mt);let bt=Mt[gt];return bt===void 0&&(bt=I(T()),Mt[gt]=bt),bt}function I(z){let $=[],C=[],j=[];for(let gt=0;gt<n;gt++)$[gt]=0,C[gt]=0,j[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:C,attributeDivisors:j,object:z,attributes:{},index:null}}function L(z,$,C,j){let gt=m.attributes,ft=$.attributes,et=0,Tt=C.getAttributes();for(let Mt in Tt)if(Tt[Mt].location>=0){let At=gt[Mt],Ht=ft[Mt];if(Ht===void 0&&(Mt==="instanceMatrix"&&z.instanceMatrix&&(Ht=z.instanceMatrix),Mt==="instanceColor"&&z.instanceColor&&(Ht=z.instanceColor)),At===void 0||At.attribute!==Ht||Ht&&At.data!==Ht.data)return!0;et++}return m.attributesNum!==et||m.index!==j}function H(z,$,C,j){let gt={},ft=$.attributes,et=0,Tt=C.getAttributes();for(let Mt in Tt)if(Tt[Mt].location>=0){let At=ft[Mt];At===void 0&&(Mt==="instanceMatrix"&&z.instanceMatrix&&(At=z.instanceMatrix),Mt==="instanceColor"&&z.instanceColor&&(At=z.instanceColor));let Ht={};Ht.attribute=At,At&&At.data&&(Ht.data=At.data),gt[Mt]=Ht,et++}m.attributes=gt,m.attributesNum=et,m.index=j}function Y(){let z=m.newAttributes;for(let $=0,C=z.length;$<C;$++)z[$]=0}function D(z){k(z,0)}function k(z,$){let C=m.newAttributes,j=m.enabledAttributes,gt=m.attributeDivisors;C[z]=1,j[z]===0&&(c.enableVertexAttribArray(z),j[z]=1),gt[z]!==$&&(c.vertexAttribDivisor(z,$),gt[z]=$)}function V(){let z=m.newAttributes,$=m.enabledAttributes;for(let C=0,j=$.length;C<j;C++)$[C]!==z[C]&&(c.disableVertexAttribArray(C),$[C]=0)}function W(z,$,C,j,gt,ft,et){et===!0?c.vertexAttribIPointer(z,$,C,gt,ft):c.vertexAttribPointer(z,$,C,j,gt,ft)}function J(z,$,C,j){Y();let gt=j.attributes,ft=C.getAttributes(),et=$.defaultAttributeValues;for(let Tt in ft){let Mt=ft[Tt];if(Mt.location>=0){let bt=gt[Tt];if(bt===void 0&&(Tt==="instanceMatrix"&&z.instanceMatrix&&(bt=z.instanceMatrix),Tt==="instanceColor"&&z.instanceColor&&(bt=z.instanceColor)),bt!==void 0){let At=bt.normalized,Ht=bt.itemSize,ne=t.get(bt);if(ne===void 0)continue;let vt=ne.buffer,Ut=ne.type,R=ne.bytesPerElement,Rt=Ut===c.INT||Ut===c.UNSIGNED_INT||bt.gpuType===ba;if(bt.isInterleavedBufferAttribute){let Bt=bt.data,lt=Bt.isInterleavedBuffer===!0?Bt.stride:Bt.itemSize,Xt=bt.offset;if(Bt.isInstancedInterleavedBuffer||Bt.isInstancedBufferAttribute){for(let Yt=0;Yt<Mt.locationSize;Yt++)k(Mt.location+Yt,Bt.meshPerAttribute);z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let Yt=0;Yt<Mt.locationSize;Yt++)D(Mt.location+Yt);c.bindBuffer(c.ARRAY_BUFFER,vt);for(let Yt=0;Yt<Mt.locationSize;Yt++)W(Mt.location+Yt,Ht/Mt.locationSize,Ut,At,lt*R,(Xt+Ht/Mt.locationSize*Yt)*R,Rt)}else{if(bt.isInstancedBufferAttribute){for(let Bt=0;Bt<Mt.locationSize;Bt++)k(Mt.location+Bt,bt.meshPerAttribute);z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Bt=0;Bt<Mt.locationSize;Bt++)D(Mt.location+Bt);c.bindBuffer(c.ARRAY_BUFFER,vt);for(let Bt=0;Bt<Mt.locationSize;Bt++)W(Mt.location+Bt,Ht/Mt.locationSize,Ut,At,Ht*R,Ht/Mt.locationSize*Bt*R,Rt)}}else if(et!==void 0){let At=et[Tt];if(At!==void 0)switch(At.length){case 2:c.vertexAttrib2fv(Mt.location,At);break;case 3:c.vertexAttrib3fv(Mt.location,At);break;case 4:c.vertexAttrib4fv(Mt.location,At);break;default:c.vertexAttrib1fv(Mt.location,At)}}}}V()}function nt(){ht();for(let z in o){let $=o[z];for(let C in $){let j=$[C];for(let gt in j){let ft=j[gt];for(let et in ft)P(ft[et].object),delete ft[et];delete j[gt]}}delete o[z]}}function K(z){if(o[z.id]===void 0)return;let $=o[z.id];for(let C in $){let j=$[C];for(let gt in j){let ft=j[gt];for(let et in ft)P(ft[et].object),delete ft[et];delete j[gt]}}delete o[z.id]}function O(z){for(let $ in o){let C=o[$];for(let j in C){let gt=C[j];if(gt[z.id]===void 0)continue;let ft=gt[z.id];for(let et in ft)P(ft[et].object),delete ft[et];delete gt[z.id]}}}function Z(z){for(let $ in o){let C=o[$],j=z.isInstancedMesh===!0?z.id:0,gt=C[j];if(gt!==void 0){for(let ft in gt){let et=gt[ft];for(let Tt in et)P(et[Tt].object),delete et[Tt];delete gt[ft]}delete C[j],Object.keys(C).length===0&&delete o[$]}}}function ht(){at(),x=!0,m!==u&&(m=u,E(m.object))}function at(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:b,reset:ht,resetDefaultState:at,dispose:nt,releaseStatesOfGeometry:K,releaseStatesOfObject:Z,releaseStatesOfProgram:O,initAttributes:Y,enableAttribute:D,disableUnusedAttributes:V}}function md(c,t,n){let o;function u(T){o=T}function m(T,E){c.drawArrays(o,T,E),n.update(E,o,1)}function x(T,E,P){P!==0&&(c.drawArraysInstanced(o,T,E,P),n.update(E,o,P))}function b(T,E,P){if(P===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,T,0,E,0,P);let I=0;for(let L=0;L<P;L++)I+=E[L];n.update(I,o,1)}this.setMode=u,this.render=m,this.renderInstances=x,this.renderMultiDraw=b}function gd(c,t,n,o){let u;function m(){if(u!==void 0)return u;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");u=c.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function x(O){return!(O!==Pn&&o.convert(O)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function b(O){let Z=O===Oe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==un&&O!==vn&&!Z&&o.convert(O)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE))}function T(O){if(O==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=n.precision!==void 0?n.precision:"highp",P=T(E);P!==E&&(te("WebGLRenderer:",E,"not supported, using",P,"instead."),E=P);let U=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),I=n.logarithmicDepthBuffer===!0&&U===!1;n.reversedDepthBuffer===!0&&U===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&U===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let L=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),H=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Y=c.getParameter(c.MAX_TEXTURE_SIZE),D=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),k=c.getParameter(c.MAX_VERTEX_ATTRIBS),V=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),W=c.getParameter(c.MAX_VARYING_VECTORS),J=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),nt=c.getParameter(c.MAX_SAMPLES),K=c.getParameter(c.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:m,getMaxPrecision:T,textureFormatReadable:x,textureTypeReadable:b,precision:E,logarithmicDepthBuffer:I,reversedDepthBuffer:U,maxTextures:L,maxVertexTextures:H,maxTextureSize:Y,maxCubemapSize:D,maxAttributes:k,maxVertexUniforms:V,maxVaryings:W,maxFragmentUniforms:J,maxSamples:nt,samples:K}}function Md(c){let t=this,n=null,o=0,u=!1,m=!1,x=new wn,b=new ie,T={value:null,needsUpdate:!1};this.uniform=T,this.numPlanes=0,this.numIntersection=0,this.init=function(U,I){let L=U.length!==0||I||o!==0||u;return u=I,o=U.length,L},this.beginShadows=function(){m=!0,P(null)},this.endShadows=function(){m=!1},this.setGlobalState=function(U,I){n=P(U,I,0)},this.setState=function(U,I,L){let H=U.clippingPlanes,Y=U.clipIntersection,D=U.clipShadows,k=c.get(U);if(!u||H===null||H.length===0||m&&!D)m?P(null):E();else{let V=m?0:o,W=V*4,J=k.clippingState||null;T.value=J,J=P(H,I,W,L);for(let nt=0;nt!==W;++nt)J[nt]=n[nt];k.clippingState=J,this.numIntersection=Y?this.numPlanes:0,this.numPlanes+=V}};function E(){T.value!==n&&(T.value=n,T.needsUpdate=o>0),t.numPlanes=o,t.numIntersection=0}function P(U,I,L,H){let Y=U!==null?U.length:0,D=null;if(Y!==0){if(D=T.value,H!==!0||D===null){let k=L+Y*4,V=I.matrixWorldInverse;b.getNormalMatrix(V),(D===null||D.length<k)&&(D=new Float32Array(k));for(let W=0,J=L;W!==Y;++W,J+=4)x.copy(U[W]).applyMatrix4(V,b),x.normal.toArray(D,J),D[J+3]=x.constant}T.value=D,T.needsUpdate=!0}return t.numPlanes=Y,t.numIntersection=0,D}}var fr=class extends Ie{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let o={width:t,height:t,depth:1},u=[o,o,o,o,o,o];this.texture=new Hs(u),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Un(5,5,5),m=new Le({name:"CubemapFromEquirect",uniforms:Li(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:on,blending:ti});m.uniforms.tEquirect.value=n;let x=new ke(u,m),b=n.minFilter;return n.minFilter===ei&&(n.minFilter=rn),new ls(1,10,this).update(t,x),n.minFilter=b,x.geometry.dispose(),x.material.dispose(),this}clear(t,n=!0,o=!0,u=!0){let m=t.getRenderTarget();for(let x=0;x<6;x++)t.setRenderTarget(this,x),t.clear(n,o,u);t.setRenderTarget(m)}},jl=256,_d=3,xd=20,Sc=256,bc=16,yd=3,vd=new ct,Sd=new Qt,ms=class c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new ke(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,o=.1,u=100,m={}){let{size:x=256,position:b=vd}=m,T=this._renderer;this._setSize(x);let E=this._allocateTarget(),P=this._getSourceTarget(!0);n>0&&(P.texture.mipmapsAutoUpdate=!1);let U=T.autoClear,I=T.autoClearColor,L=T.autoClearDepth,H=T.autoClearStencil,Y=t.background;T.autoClear=!0,T.autoClearColor=!0,T.autoClearDepth=!0,T.autoClearStencil=!0,Y===null&&(t.background=T.getClearColor(Sd));let D=new ls(o,u,P);return D.position.copy(b),D.update(T,t),T.autoClear=U,T.autoClearColor=I,T.autoClearDepth=L,T.autoClearStencil=H,t.background=Y,n>0&&(P.texture.mipmapsAutoUpdate=!0,this._blur(E,n)),this._applyPMREM(E),E}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(jl,p0(t))}_fromTexture(t,n){t.mapping===Fi||t.mapping===us?this._setSize(t.image.length===0?jl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let o=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(o),o}_allocateTarget(){let t=this._cubeSize,n=tc(t,!1,!1),o=Math.log2(t)-_d;for(let u=0;u<=o;u++)n.texture.mipmaps.push({width:t>>u,height:t>>u});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,o=this._sourceTarget;return(o===null||o.width!==n||t&&o.depthBuffer===!1)&&(o!==null&&o.dispose(),this._sourceTarget=tc(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,o){let u=this._boxMesh,m=this._cubeCamera;u.material=o,m.renderTarget=t,m.activeMipmapLevel=n;let x=t.width>>n;t.viewport.set(0,0,x,x),m.update(this._renderer,u),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Fi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ec()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bd(),this._integrationMaterial=Ad());let n=this._cubeSize,o=t.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;let m=this._integrationMaterial.uniforms;m.envMap.value=this._sourceTarget.texture,m.sourceLod.value=Math.log2(n/bc);for(let x=0;x<=o;x++){let b=c.lodToRoughness(x,o);if(x>o-yd)m.roughness.value=b,this._renderCube(t,x,this._integrationMaterial);else{let T=b>0?Math.log2(n)+.5*Math.log2(6/(Sc*Math.pow(b,4)))+.5:0;u.roughness.value=b,u.lodBias.value=T,this._renderCube(t,x,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Ed());let o=this._blurMaterial,u=o.uniforms,m=this._sourceTarget;u.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,u.envMap.value=m.texture,this._renderCube(t,0,o),u.envMap.value=t.texture,this._renderCube(m,0,o)}};function tc(c,t,n){return new fr(c,{minFilter:ei,generateMipmaps:t,type:Oe,colorSpace:Is,depthBuffer:n})}function dr(c,t,n){return new Le({name:c,uniforms:t,vertexShader:le.cube_vert,fragmentShader:n,side:on,blending:ti,depthTest:!1,depthWrite:!1})}function bd(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sc}u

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
	`)}function Ad(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bc}},`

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
	`)}function Ed(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xd}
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
	`)}function ec(){return dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nc(){return dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Td(c){let t=new WeakMap,n=new WeakMap,o=null;function u(I,L=!1){return I==null?null:L?x(I):m(I)}function m(I){if(I&&I.isTexture){let L=I.mapping;if(L===ya||L===va)if(t.has(I)){let H=t.get(I).texture;return b(H,I.mapping)}else{let H=I.image;if(H&&H.height>0){let Y=new fr(H.height);return Y.fromEquirectangularTexture(c,I),t.set(I,Y),I.addEventListener("dispose",E),b(Y.texture,I.mapping)}else return null}}return I}function x(I){if(I&&I.isTexture&&I.isPMREMTexture!==!0){let L=I.mapping,H=L===ya||L===va,Y=L===Fi||L===us;if(H||Y){let D=n.get(I),k=D!==void 0?D.texture.pmremVersion:0;if(I.isRenderTargetTexture&&I.pmremVersion!==k)return o===null&&(o=new ms(c)),D=H?o.fromEquirectangular(I,D):o.fromCubemap(I,D),D.texture.pmremVersion=I.pmremVersion,n.set(I,D),D.texture;if(D!==void 0)return D.texture;{let V=I.image;return H&&V&&V.height>0||Y&&V&&T(V)?(o===null&&(o=new ms(c)),D=H?o.fromEquirectangular(I):o.fromCubemap(I),D.texture.pmremVersion=I.pmremVersion,n.set(I,D),I.addEventListener("dispose",P),D.texture):null}}}return I}function b(I,L){return L===ya?I.mapping=Fi:L===va&&(I.mapping=us),I}function T(I){let L=0,H=6;for(let Y=0;Y<H;Y++)I[Y]!==void 0&&L++;return L===H}function E(I){let L=I.target;L.removeEventListener("dispose",E);let H=t.get(L);H!==void 0&&(t.delete(L),H.dispose())}function P(I){let L=I.target;L.removeEventListener("dispose",P);let H=n.get(L);H!==void 0&&(n.delete(L),H.dispose())}function U(){t=new WeakMap,n=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:u,dispose:U}}function wd(c){let t={};function n(o){if(t[o]!==void 0)return t[o];let u=c.getExtension(o);return t[o]=u,u}return{has:function(o){return n(o)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(o){let u=n(o);return u===null&&ws("WebGLRenderer: "+o+" extension not supported."),u}}}function Rd(c,t,n,o){let u={},m=new WeakMap,x=new FinalizationRegistry(H=>delete u[H]);function b(H){T(H.target)}function T(H){H.index!==null&&t.remove(H.index);for(let D in H.attributes)t.remove(H.attributes[D]);H.removeEventListener("dispose",b),delete u[H.id],x.unregister(H);let Y=m.get(H);Y&&(t.remove(Y),m.delete(H)),o.releaseStatesOfGeometry(H),H.isInstancedBufferGeometry===!0&&delete H._maxInstanceCount,n.memory.geometries--}function E(H,Y){return u[Y.id]!==void 0||(Y.addEventListener("dispose",b),u[Y.id]=new WeakRef(Y),x.register(Y,Y.id,Y),n.memory.geometries++),Y}function P(H){let Y=H.attributes;for(let D in Y)t.update(Y[D],c.ARRAY_BUFFER)}function U(H){let Y=H.index,D=H.attributes.position,k=0;if(D===void 0)return;let V=Y!==null?Y.array.length:D.array.length/3-1,W=D.count>=65535?Os:Us,J=new W(Math.ceil(V/3)*6,1),nt=J.array;if(Y!==null){let O=Y.array;k=Y.version;for(let Z=0,ht=0;Z<V;Z+=3){let at=O[Z+0],z=O[Z+1],$=O[Z+2];nt[ht++]=at,nt[ht++]=z,nt[ht++]=z,nt[ht++]=$,nt[ht++]=$,nt[ht++]=at}}else{k=D.version;for(let O=0,Z=0;O<V;O+=3){let ht=O+0,at=O+1,z=O+2;nt[Z++]=ht,nt[Z++]=at,nt[Z++]=at,nt[Z++]=z,nt[Z++]=z,nt[Z++]=ht}}J.version=k;let K=m.get(H);K&&t.remove(K),m.set(H,J)}function I(H){let Y=m.get(H);if(Y){let D=H.index;D!==null&&Y.version<D.version&&U(H)}else U(H);return m.get(H)}function L(){for(let H in u){let Y=u[H].deref();Y!==void 0&&T(Y)}}return{get:E,update:P,getWireframeAttribute:I,dispose:L}}function Cd(c,t,n){let o;function u(U){o=U}let m,x;function b(U){m=U.type,x=U.bytesPerElement}function T(U,I){c.drawElements(o,I,m,U*x),n.update(I,o,1)}function E(U,I,L){L!==0&&(c.drawElementsInstanced(o,I,m,U*x,L),n.update(I,o,L))}function P(U,I,L){if(L===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,I,0,m,U,0,L);let Y=0;for(let D=0;D<L;D++)Y+=I[D];n.update(Y,o,1)}this.setMode=u,this.setIndex=b,this.render=T,this.renderInstances=E,this.renderMultiDraw=P}function Pd(c){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function o(m,x,b){switch(n.calls++,x){case c.TRIANGLES:n.triangles+=b*(m/3);break;case c.LINES:n.lines+=b*(m/2);break;case c.LINE_STRIP:n.lines+=b*(m-1);break;case c.LINE_LOOP:n.lines+=b*m;break;case c.POINTS:n.points+=b*m;break;default:ee("WebGLInfo: Unknown draw mode:",x);break}}function u(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:u,update:o}}function Id(c,t,n){let o=new WeakMap,u=new Ee;function m(x,b,T){let E=x.morphTargetInfluences,P=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,U=P!==void 0?P.length:0,I=o.get(b);if(I===void 0||I.count!==U){let ht=function(){O.dispose(),o.delete(b),b.removeEventListener("dispose",ht)};I!==void 0&&I.texture.dispose();let L=b.morphAttributes.position!==void 0,H=b.morphAttributes.normal!==void 0,Y=b.morphAttributes.color!==void 0,D=b.morphAttributes.position||[],k=b.morphAttributes.normal||[],V=b.morphAttributes.color||[],W=0;L===!0&&(W=1),H===!0&&(W=2),Y===!0&&(W=3);let J=b.attributes.position.count*W,nt=1;J>t.maxTextureSize&&(nt=Math.ceil(J/t.maxTextureSize),J=t.maxTextureSize);let K=new Float32Array(J*nt*4*U),O=new Ls(K,J,nt,U);O.type=vn,O.needsUpdate=!0;let Z=W*4;for(let at=0;at<U;at++){let z=D[at],$=k[at],C=V[at],j=J*nt*4*at;for(let gt=0;gt<z.count;gt++){let ft=gt*Z;L===!0&&(u.fromBufferAttribute(z,gt),K[j+ft+0]=u.x,K[j+ft+1]=u.y,K[j+ft+2]=u.z,K[j+ft+3]=0),H===!0&&(u.fromBufferAttribute($,gt),K[j+ft+4]=u.x,K[j+ft+5]=u.y,K[j+ft+6]=u.z,K[j+ft+7]=0),Y===!0&&(u.fromBufferAttribute(C,gt),K[j+ft+8]=u.x,K[j+ft+9]=u.y,K[j+ft+10]=u.z,K[j+ft+11]=C.itemSize===4?u.w:1)}}I={count:U,texture:O,size:new Kt(J,nt)},o.set(b,I),b.addEventListener("dispose",ht)}if(x.isInstancedMesh===!0&&x.morphTexture!==null)T.getUniforms().setValue(c,"morphTexture",x.morphTexture,n);else{let L=0;for(let Y=0;Y<E.length;Y++)L+=E[Y];let H=b.morphTargetsRelative?1:1-L;T.getUniforms().setValue(c,"morphTargetBaseInfluence",H),T.getUniforms().setValue(c,"morphTargetInfluences",E)}T.getUniforms().setValue(c,"morphTargetsTexture",I.texture,n),T.getUniforms().setValue(c,"morphTargetsTextureSize",I.size)}return{update:m}}function Fd(c,t,n,o,u){let m=new WeakMap;function x(E){let P=u.render.frame,U=E.geometry,I=t.get(E,U);if(m.get(I)!==P&&(t.update(I),m.set(I,P)),E.isInstancedMesh&&(E.hasEventListener("dispose",T)===!1&&E.addEventListener("dispose",T),m.get(E)!==P&&(n.update(E.instanceMatrix,c.ARRAY_BUFFER),E.instanceColor!==null&&n.update(E.instanceColor,c.ARRAY_BUFFER),m.set(E,P))),E.isSkinnedMesh){let L=E.skeleton;m.get(L)!==P&&(L.update(),m.set(L,P))}return I}function b(){m=new WeakMap}function T(E){let P=E.target;P.removeEventListener("dispose",T),o.releaseStatesOfObject(P),n.remove(P.instanceMatrix),P.instanceColor!==null&&n.remove(P.instanceColor)}return{update:x,dispose:b}}var kd={[$s]:"LINEAR_TONE_MAPPING",[Ks]:"REINHARD_TONE_MAPPING",[js]:"CINEON_TONE_MAPPING",[Ii]:"ACES_FILMIC_TONE_MAPPING",[er]:"AGX_TONE_MAPPING",[nr]:"NEUTRAL_TONE_MAPPING",[tr]:"CUSTOM_TONE_MAPPING"};function Ld(c,t,n,o,u,m){let x=new Ie(t,n,{type:c,depthBuffer:u,stencilBuffer:m,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),b=null,T=null,E=null,P=new cn;P.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),P.setAttribute("uv",new He([0,2,0,0,2,0],2));let U=new as({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),I=new ke(P,U),L=new Ri(-1,1,1,-1,0,1),H=null,Y=null,D=!1,k,V=null,W=[],J=!1;this.setSize=function(nt,K){x.setSize(nt,K),b!==null&&b.setSize(nt,K),T!==null&&T.setSize(nt,K);for(let O=0;O<W.length;O++){let Z=W[O];Z.setSize&&Z.setSize(nt,K)}},this.setEffects=function(nt){W=nt,J=W.length>0&&W[0].isRenderPass===!0;let K=x.width,O=x.height;W.length>0&&b===null&&(b=new Ie(K,O,{type:Oe,depthBuffer:!1,stencilBuffer:!1}),T=new Ie(K,O,{type:Oe,depthBuffer:!1,stencilBuffer:!1}));let Z=u===!0&&W.some(ht=>ht.needsDepthTexture===!0);Z!==(x.depthTexture!==null)&&(Z===!0&&E===null&&(E=new jn(K,O),m===!0&&(E.format=ni,E.type=ki)),x.dispose(),x.depthTexture=Z?E:null,x.resolveDepthBuffer=Z,x.storeMultisampledDepthBuffer=Z);for(let ht=0;ht<W.length;ht++){let at=W[ht];at.setSize&&at.setSize(K,O),Z&&at.needsDepthTexture===!0&&at.setDepthTexture&&at.setDepthTexture(E)}},this.begin=function(nt,K){if(D||nt.toneMapping===Bn&&W.length===0)return!1;if(V=K,K!==null){let O=K.width,Z=K.height;(x.width!==O||x.height!==Z)&&this.setSize(O,Z)}return J===!1&&nt.setRenderTarget(x),k=nt.toneMapping,nt.toneMapping=Bn,!0},this.hasRenderPass=function(){return J},this.end=function(nt,K){nt.toneMapping=k,D=!0;let O=x,Z=b;for(let ht=0;ht<W.length;ht++){let at=W[ht];at.enabled!==!1&&(at.render(nt,Z,O,K),at.needsSwap!==!1&&(O=Z,Z=Z===b?T:b))}if(H!==nt.outputColorSpace||Y!==nt.toneMapping){H=nt.outputColorSpace,Y=nt.toneMapping,U.defines={},ce.getTransfer(H)===me&&(U.defines.SRGB_TRANSFER="");let ht=kd[Y];ht&&(U.defines[ht]=""),U.needsUpdate=!0}U.uniforms.tDiffuse.value=O.texture,nt.setRenderTarget(V),nt.render(I,L),V=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){x.dispose(),b!==null&&b.dispose(),T!==null&&T.dispose(),P.dispose(),U.dispose()}}var Ac=new an,Ec=new jn(1,1),Tc=new qs(1),wc=new Ls,Rc=new na,Cc=new Hs,ic=[],sc=[],rc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function gs(c,t,n){let o=c[0];if(o<=0||o>0)return c;let u=t*n,m=ic[u];if(m===void 0&&(m=new Float32Array(u),ic[u]=m),t!==0){o.toArray(m,0);for(let x=1,b=0;x!==t;++x)b+=n,c[x].toArray(m,b)}return m}function Be(c,t){if(c.length!==t.length)return!1;for(let n=0,o=c.length;n<o;n++)if(c[n]!==t[n])return!1;return!0}function ze(c,t){for(let n=0,o=t.length;n<o;n++)c[n]=t[n]}function ho(c,t){let n=sc[t];n===void 0&&(n=new Int32Array(t),sc[t]=n);for(let o=0;o!==t;++o)n[o]=c.allocateTextureUnit();return n}function Nd(c,t){let n=this.cache;n[0]!==t&&(c.uniform1f(this.addr,t),n[0]=t)}function Dd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Be(n,t))return;c.uniform2fv(this.addr,t),ze(n,t)}}function Ud(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Be(n,t))return;c.uniform3fv(this.addr,t),ze(n,t)}}function Od(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Be(n,t))return;c.uniform4fv(this.addr,t),ze(n,t)}}function Bd(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Be(n,t))return;c.uniformMatrix2fv(this.addr,!1,t),ze(n,t)}else{if(Be(n,o))return;oc.set(o),c.uniformMatrix2fv(this.addr,!1,oc),ze(n,o)}}function zd(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Be(n,t))return;c.uniformMatrix3fv(this.addr,!1,t),ze(n,t)}else{if(Be(n,o))return;ac.set(o),c.uniformMatrix3fv(this.addr,!1,ac),ze(n,o)}}function Gd(c,t){let n=this.cache,o=t.elements;if(o===void 0){if(Be(n,t))return;c.uniformMatrix4fv(this.addr,!1,t),ze(n,t)}else{if(Be(n,o))return;rc.set(o),c.uniformMatrix4fv(this.addr,!1,rc),ze(n,o)}}function Vd(c,t){let n=this.cache;n[0]!==t&&(c.uniform1i(this.addr,t),n[0]=t)}function Hd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Be(n,t))return;c.uniform2iv(this.addr,t),ze(n,t)}}function qd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Be(n,t))return;c.uniform3iv(this.addr,t),ze(n,t)}}function Wd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Be(n,t))return;c.uniform4iv(this.addr,t),ze(n,t)}}function Xd(c,t){let n=this.cache;n[0]!==t&&(c.uniform1ui(this.addr,t),n[0]=t)}function Yd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Be(n,t))return;c.uniform2uiv(this.addr,t),ze(n,t)}}function Zd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Be(n,t))return;c.uniform3uiv(this.addr,t),ze(n,t)}}function Qd(c,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Be(n,t))return;c.uniform4uiv(this.addr,t),ze(n,t)}}function uo(c){return c.version===0&&(c.compareFunction=h0,c.needsUpdate=!0),c}function Jd(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u);let m;this.type===c.SAMPLER_2D_SHADOW?m=uo(Ec):m=Ac,n.setTexture2D(t||m,u)}function $d(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u),n.setTexture3D(t||Rc,u)}function Kd(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u);let m;this.type===c.SAMPLER_CUBE_SHADOW?m=uo(Tc):m=Cc,n.setTextureCube(t||m,u)}function jd(c,t,n){let o=this.cache,u=n.allocateTextureUnit();o[0]!==u&&(c.uniform1i(this.addr,u),o[0]=u),n.setTexture2DArray(t||wc,u)}function tp(c){switch(c){case 5126:return Nd;case 35664:return Dd;case 35665:return Ud;case 35666:return Od;case 35674:return Bd;case 35675:return zd;case 35676:return Gd;case 5124:case 35670:return Vd;case 35667:case 35671:return Hd;case 35668:case 35672:return qd;case 35669:case 35673:return Wd;case 5125:return Xd;case 36294:return Yd;case 36295:return Zd;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return Jd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return jd}}function ep(c,t){c.uniform1fv(this.addr,t)}function np(c,t){let n=gs(t,this.size,2);c.uniform2fv(this.addr,n)}function ip(c,t){let n=gs(t,this.size,3);c.uniform3fv(this.addr,n)}function sp(c,t){let n=gs(t,this.size,4);c.uniform4fv(this.addr,n)}function rp(c,t){let n=gs(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,n)}function ap(c,t){let n=gs(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,n)}function op(c,t){let n=gs(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,n)}function lp(c,t){c.uniform1iv(this.addr,t)}function cp(c,t){c.uniform2iv(this.addr,t)}function hp(c,t){c.uniform3iv(this.addr,t)}function up(c,t){c.uniform4iv(this.addr,t)}function fp(c,t){c.uniform1uiv(this.addr,t)}function dp(c,t){c.uniform2uiv(this.addr,t)}function pp(c,t){c.uniform3uiv(this.addr,t)}function mp(c,t){c.uniform4uiv(this.addr,t)}function gp(c,t,n){let o=this.cache,u=t.length,m=ho(n,u);Be(o,m)||(c.uniform1iv(this.addr,m),ze(o,m));let x;this.type===c.SAMPLER_2D_SHADOW?x=uo(Ec):x=Ac;for(let b=0;b!==u;++b)n.setTexture2D(t[b]||x,m[b])}function Mp(c,t,n){let o=this.cache,u=t.length,m=ho(n,u);Be(o,m)||(c.uniform1iv(this.addr,m),ze(o,m));for(let x=0;x!==u;++x)n.setTexture3D(t[x]||Rc,m[x])}function _p(c,t,n){let o=this.cache,u=t.length,m=ho(n,u);Be(o,m)||(c.uniform1iv(this.addr,m),ze(o,m));let x;this.type===c.SAMPLER_CUBE_SHADOW?x=uo(Tc):x=Cc;for(let b=0;b!==u;++b)n.setTextureCube(t[b]||x,m[b])}function xp(c,t,n){let o=this.cache,u=t.length,m=ho(n,u);Be(o,m)||(c.uniform1iv(this.addr,m),ze(o,m));for(let x=0;x!==u;++x)n.setTexture2DArray(t[x]||wc,m[x])}function yp(c){switch(c){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return rp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return fp;case 36294:return dp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return xp}}var b0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.setValue=tp(n.type)}},A0=class{constructor(t,n,o){this.id=t,this.addr=o,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yp(n.type)}},E0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,o){let u=this.seq;for(let m=0,x=u.length;m!==x;++m){let b=u[m];b.setValue(t,n[b.id],o)}}},v0=/(\w+)(\])?(\[|\.)?/g;function lc(c,t){c.seq.push(t),c.map[t.id]=t}function vp(c,t,n){let o=c.name,u=o.length;for(v0.lastIndex=0;;){let m=v0.exec(o),x=v0.lastIndex,b=m[1],T=m[2]==="]",E=m[3];if(T&&(b=b|0),E===void 0||E==="["&&x+2===u){lc(n,E===void 0?new b0(b,c,t):new A0(b,c,t));break}else{let U=n.map[b];U===void 0&&(U=new E0(b),lc(n,U)),n=U}}}var ps=class{constructor(t,n){this.seq=[],this.map={};let o=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let x=0;x<o;++x){let b=t.getActiveUniform(n,x),T=t.getUniformLocation(n,b.name);vp(b,T,this)}let u=[],m=[];for(let x of this.seq)x.type===t.SAMPLER_2D_SHADOW||x.type===t.SAMPLER_CUBE_SHADOW||x.type===t.SAMPLER_2D_ARRAY_SHADOW?u.push(x):m.push(x);u.length>0&&(this.seq=u.concat(m))}setValue(t,n,o,u){let m=this.map[n];m!==void 0&&m.setValue(t,o,u)}setOptional(t,n,o){let u=n[o];u!==void 0&&this.setValue(t,o,u)}static upload(t,n,o,u){for(let m=0,x=n.length;m!==x;++m){let b=n[m],T=o[b.id];T.needsUpdate!==!1&&b.setValue(t,T.value,u)}}static seqWithValue(t,n){let o=[];for(let u=0,m=t.length;u!==m;++u){let x=t[u];x.id in n&&o.push(x)}return o}};function cc(c,t,n){let o=c.createShader(t);return c.shaderSource(o,n),c.compileShader(o),o}var Sp=37297,bp=0;function Ap(c,t){let n=c.split(`
`),o=[],u=Math.max(t-6,0),m=Math.min(t+6,n.length);for(let x=u;x<m;x++){let b=x+1;o.push(`${b===t?">":" "} ${b}: ${n[x]}`)}return o.join(`
`)}var hc=new ie;function Ep(c){ce._getMatrix(hc,ce.workingColorSpace,c);let t=`mat3( ${hc.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(c)){case Fs:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function uc(c,t,n){let o=c.getShaderParameter(t,c.COMPILE_STATUS),m=(c.getShaderInfoLog(t)||"").trim();if(o&&m==="")return"";let x=/ERROR: 0:(\d+)/.exec(m);if(x){let b=parseInt(x[1]);return n.toUpperCase()+`

`+m+`

`+Ap(c.getShaderSource(t),b)}else return m}function Tp(c,t){let n=Ep(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wp={[$s]:"Linear",[Ks]:"Reinhard",[js]:"Cineon",[Ii]:"ACESFilmic",[er]:"AgX",[nr]:"Neutral",[tr]:"Custom"};function Rp(c,t){let n=wp[t];return n===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+c+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+c+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var lo=new ct;function Cp(){ce.getLuminanceCoefficients(lo);let c=lo.x.toFixed(4),t=lo.y.toFixed(4),n=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pp(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Ip(c){let t=[];for(let n in c){let o=c[n];o!==!1&&t.push("#define "+n+" "+o)}return t.join(`
`)}function Fp(c,t){let n={},o=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let u=0;u<o;u++){let m=c.getActiveAttrib(t,u),x=m.name,b=1;m.type===c.FLOAT_MAT2&&(b=2),m.type===c.FLOAT_MAT3&&(b=3),m.type===c.FLOAT_MAT4&&(b=4),n[x]={type:m.type,location:c.getAttribLocation(t,x),locationSize:b}}return n}function ur(c){return c!==""}function fc(c,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dc(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kp=/^[ \t]*#include +<([\w\d./]+)>/gm;function T0(c){return c.replace(kp,Lp)}function Lp(c,t){let n=le[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return T0(n)}var Np=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(c){return c.replace(Np,Dp)}function Dp(c,t,n,o){let u="";for(let m=parseInt(t);m<parseInt(n);m++)u+=o.replace(/\[\s*i\s*\]/g,"[ "+m+" ]").replace(/UNROLLED_LOOP_INDEX/g,m);return u}function mc(c){let t=`precision ${c.precision} float;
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
#define LOW_PRECISION`),t}var Up={[Js]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function Op(c){return Up[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bp={[us]:"ENVMAP_MODE_REFRACTION"};function zp(c){return c.envMap===!1?"ENVMAP_MODE_REFLECTION":Bp[c.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gp={[t0]:"ENVMAP_BLENDING_MULTIPLY",[Fl]:"ENVMAP_BLENDING_MIX",[kl]:"ENVMAP_BLENDING_ADD"};function Vp(c){return c.envMap===!1?"ENVMAP_BLENDING_NONE":Gp[c.combine]||"ENVMAP_BLENDING_NONE"}function Hp(c,t,n,o){let u=c.getContext(),m=n.defines,x=n.vertexShader,b=n.fragmentShader,T=Op(n),E=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",P=zp(n),U=Vp(n),I=Pp(n),L=Ip(m),H=u.createProgram(),Y,D,k=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(Y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L].filter(ur).join(`
`),Y.length>0&&(Y+=`
`),D=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L].filter(ur).join(`
`),D.length>0&&(D+=`
`)):(Y=[mc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+P:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),D=[mc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,L,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+E:"",n.envMap?"#define "+P:"",n.envMap?"#define "+U:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Bn?"#define TONE_MAPPING":"",n.toneMapping!==Bn?le.tonemapping_pars_fragment:"",n.toneMapping!==Bn?Rp("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Tp("linearToOutputTexel",n.outputColorSpace),Cp(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ur).join(`
`)),x=T0(x),x=fc(x,n),x=dc(x,n),b=T0(b),b=fc(b,n),b=dc(b,n),x=pc(x),b=pc(b),n.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,Y=[I,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+Y,D=["#define varying in",n.glslVersion===u0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===u0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D);let V=k+Y+x,W=k+D+b,J=cc(u,u.VERTEX_SHADER,V),nt=cc(u,u.FRAGMENT_SHADER,W);u.attachShader(H,J),u.attachShader(H,nt),n.index0AttributeName!==void 0?u.bindAttribLocation(H,0,n.index0AttributeName):n.hasPositionAttribute===!0&&u.bindAttribLocation(H,0,"position"),u.linkProgram(H);function K(at){if(c.debug.checkShaderErrors){let z=u.getProgramInfoLog(H)||"",$=u.getShaderInfoLog(J)||"",C=u.getShaderInfoLog(nt)||"",j=z.trim(),gt=$.trim(),ft=C.trim(),et=!0,Tt=!0;if(u.getProgramParameter(H,u.LINK_STATUS)===!1)if(et=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(u,H,J,nt);else{let Mt=uc(u,J,"vertex"),bt=uc(u,nt,"fragment");ee("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(H,u.VALIDATE_STATUS)+`

Material Name: `+at.name+`
Material Type: `+at.type+`

Program Info Log: `+j+`
`+Mt+`
`+bt)}else j!==""?te("WebGLProgram: Program Info Log:",j):(gt===""||ft==="")&&(Tt=!1);Tt&&(at.diagnostics={runnable:et,programLog:j,vertexShader:{log:gt,prefix:Y},fragmentShader:{log:ft,prefix:D}})}u.deleteShader(J),u.deleteShader(nt),O=new ps(u,H),Z=Fp(u,H)}let O;this.getUniforms=function(){return O===void 0&&K(this),O};let Z;this.getAttributes=function(){return Z===void 0&&K(this),Z};let ht=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ht===!1&&(ht=u.getProgramParameter(H,Sp)),ht},this.destroy=function(){o.releaseStatesOfProgram(this),u.deleteProgram(H),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bp++,this.cacheKey=t,this.usedTimes=1,this.program=H,this.vertexShader=J,this.fragmentShader=nt,this}var qp=0,w0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,o){let u=this._getShaderCacheForMaterial(t);return u.has(n)===!1&&(u.add(n),n.usedTimes++),u.has(o)===!1&&(u.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let o of n)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,o=n.get(t);return o===void 0&&(o=new Set,n.set(t,o)),o}_getShaderStage(t){let n=this.shaderCache,o=n.get(t);return o===void 0&&(o=new R0(t),n.set(t,o)),o}},R0=class{constructor(t){this.id=qp++,this.code=t,this.usedTimes=0}};function Wp(c){return c===_i||c===lr||c===cr}function Xp(c,t,n,o,u,m){let x=new Ns,b=new w0,T=new Set,E=[],P=new Map,U=o.logarithmicDepthBuffer,I={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(O){return T.add(O),O===0?"uv":`uv${O}`}function H(O,Z,ht,at,z,$){let C=at.fog,j=z.geometry,gt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,ft=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,et=t.get(O.envMap||gt,ft),Tt=I[O.type],Mt=o.precision;O.precision!==null&&(Mt=o.getMaxPrecision(O.precision),Mt!==O.precision&&te("WebGLProgram.getParameters:",O.precision,"not supported, using",Mt,"instead."));let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,At=bt!==void 0?bt.length:0,Ht=0;j.morphAttributes.position!==void 0&&(Ht=1),j.morphAttributes.normal!==void 0&&(Ht=2),j.morphAttributes.color!==void 0&&(Ht=3);let ne,vt,Ut,R;if(Tt){let Ot=Gn[Tt];ne=Ot.vertexShader,vt=Ot.fragmentShader}else{ne=O.vertexShader,vt=O.fragmentShader;let Ot=b.getVertexShaderStage(O),ue=b.getFragmentShaderStage(O);b.update(O,Ot,ue),Ut=Ot.id,R=ue.id}let Rt=c.getRenderTarget(),Bt=c.state.buffers.depth.getReversed(),lt=z.isInstancedMesh===!0,Xt=z.isBatchedMesh===!0,Yt=!!O.map,de=!!O.matcap,xe=!!et,se=xe&&et.isPMREMTexture===!0,De=!!O.aoMap,we=!!O.lightMap,We=!!O.bumpMap&&O.wireframe===!1,be=!!O.normalMap,Mn=!!O.displacementMap,Re=!!O.emissiveMap,ln=!!O.metalnessMap,Xe=!!O.roughnessMap,en=O.anisotropy>0,ot=O.clearcoat>0,Ze=O.diffuseRoughness>0,ve=O.dispersion>0,ge=O.retroreflectivity>0,Dt=O.iridescence>0,Ce=O.sheen>0,$t=O.transmission>0,qt=en&&!!O.anisotropyMap,Q=ot&&!!O.clearcoatMap,G=ot&&!!O.clearcoatNormalMap,ut=ot&&!!O.clearcoatRoughnessMap,Et=Ze&&!!O.diffuseRoughnessMap,xt=Dt&&!!O.iridescenceMap,Ft=Dt&&!!O.iridescenceThicknessMap,Lt=Ce&&!!O.sheenColorMap,_t=Ce&&!!O.sheenRoughnessMap,mt=!!O.specularMap,Pt=!!O.specularColorMap,it=!!O.specularIntensityMap,yt=$t&&!!O.transmissionMap,pt=$t&&!!O.thicknessMap,It=!!O.gradientMap,Ct=!!O.alphaMap,kt=O.alphaTest>0,Wt=!!O.alphaHash,re=!!O.extensions,wt=Bn;O.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(wt=c.toneMapping);let Zt=se?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,Jt={shaderID:Tt,shaderType:O.type,shaderName:O.name,vertexShader:ne,fragmentShader:vt,defines:O.defines,customVertexShaderID:Ut,customFragmentShaderID:R,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:Mt,batching:Xt,batchingColor:Xt&&z._colorsTexture!==null,instancing:lt,instancingColor:lt&&z.instanceColor!==null,instancingMorph:lt&&z.morphTexture!==null,outputColorSpace:Rt===null?c.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:Yt,matcap:de,envMap:xe,envMapMode:xe&&et.mapping,envMapPMREM:se,envMapMaxLod:se?Zt.length-1:null,envMapSize:se?Zt[0].width:null,aoMap:De,lightMap:we,bumpMap:We,normalMap:be,displacementMap:Mn,emissiveMap:Re,normalMapObjectSpace:be&&O.normalMapType===Dl,normalMapTangentSpace:be&&O.normalMapType===ao,packedNormalMap:be&&O.normalMapType===ao&&Wp(O.normalMap.format),metalnessMap:ln,roughnessMap:Xe,anisotropy:en,anisotropyMap:qt,clearcoat:ot,clearcoatMap:Q,clearcoatNormalMap:G,clearcoatRoughnessMap:ut,diffuseRoughness:Ze,diffuseRoughnessMap:Et,dispersion:ve,retroreflection:ge,iridescence:Dt,iridescenceMap:xt,iridescenceThicknessMap:Ft,sheen:Ce,sheenColorMap:Lt,sheenRoughnessMap:_t,specularMap:mt,specularColorMap:Pt,specularIntensityMap:it,transmission:$t,transmissionMap:yt,thicknessMap:pt,gradientMap:It,opaque:O.transparent===!1&&O.blending===hs&&O.alphaToCoverage===!1,alphaMap:Ct,alphaTest:kt,alphaHash:Wt,combine:O.combine,mapUv:Yt&&L(O.map.channel),aoMapUv:De&&L(O.aoMap.channel),lightMapUv:we&&L(O.lightMap.channel),bumpMapUv:We&&L(O.bumpMap.channel),normalMapUv:be&&L(O.normalMap.channel),displacementMapUv:Mn&&L(O.displacementMap.channel),emissiveMapUv:Re&&L(O.emissiveMap.channel),metalnessMapUv:ln&&L(O.metalnessMap.channel),roughnessMapUv:Xe&&L(O.roughnessMap.channel),anisotropyMapUv:qt&&L(O.anisotropyMap.channel),clearcoatMapUv:Q&&L(O.clearcoatMap.channel),clearcoatNormalMapUv:G&&L(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&L(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&L(O.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&L(O.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&L(O.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&L(O.sheenColorMap.channel),sheenRoughnessMapUv:_t&&L(O.sheenRoughnessMap.channel),specularMapUv:mt&&L(O.specularMap.channel),specularColorMapUv:Pt&&L(O.specularColorMap.channel),specularIntensityMapUv:it&&L(O.specularIntensityMap.channel),transmissionMapUv:yt&&L(O.transmissionMap.channel),thicknessMapUv:pt&&L(O.thicknessMap.channel),alphaMapUv:Ct&&L(O.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(be||en),vertexNormals:!!j.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(Yt||Ct),fog:!!C,useFog:O.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||j.attributes.normal===void 0&&be===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:U,reversedDepthBuffer:Bt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numSunLights:Z.sun.length,numDirLights:Z.directional.length,numPointLights:Z.point.length,numSpotLights:Z.spot.length,numSpotLightMaps:Z.spotLightMap.length,numRectAreaLights:Z.rectArea.length,numHemiLights:Z.hemi.length,numSunLightShadows:Z.sunShadowMap.length,numDirLightShadows:Z.directionalShadowMap.length,numPointLightShadows:Z.pointShadowMap.length,numSpotLightShadows:Z.spotShadowMap.length,numSpotLightShadowsWithMaps:Z.numSpotLightShadowsWithMaps,numLightProbes:Z.numLightProbes,numLightProbeGrids:$.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:m.numPlanes,numClipIntersection:m.numIntersection,dithering:O.dithering,shadowMapEnabled:c.shadowMap.enabled&&ht.length>0,shadowMapType:c.shadowMap.type,toneMapping:wt,decodeVideoTexture:Yt&&O.map.isVideoTexture===!0&&ce.getTransfer(O.map.colorSpace)===me,decodeVideoTextureEmissive:Re&&O.emissiveMap.isVideoTexture===!0&&ce.getTransfer(O.emissiveMap.colorSpace)===me,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===hn,flipSided:O.side===on,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:re&&O.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&O.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return Jt.vertexUv1s=T.has(1),Jt.vertexUv2s=T.has(2),Jt.vertexUv3s=T.has(3),T.clear(),Jt}function Y(O){let Z=[];if(O.shaderID?Z.push(O.shaderID):(Z.push(O.customVertexShaderID),Z.push(O.customFragmentShaderID)),O.defines!==void 0)for(let ht in O.defines)Z.push(ht),Z.push(O.defines[ht]);return O.isRawShaderMaterial===!1&&(D(Z,O),k(Z,O),Z.push(c.outputColorSpace)),Z.push(O.customProgramCacheKey),Z.join()}function D(O,Z){O.push(Z.precision),O.push(Z.outputColorSpace),O.push(Z.envMapMode),O.push(Z.envMapPMREM),O.push(Z.envMapMaxLod),O.push(Z.envMapSize),O.push(Z.mapUv),O.push(Z.alphaMapUv),O.push(Z.lightMapUv),O.push(Z.aoMapUv),O.push(Z.bumpMapUv),O.push(Z.normalMapUv),O.push(Z.displacementMapUv),O.push(Z.emissiveMapUv),O.push(Z.metalnessMapUv),O.push(Z.roughnessMapUv),O.push(Z.anisotropyMapUv),O.push(Z.clearcoatMapUv),O.push(Z.clearcoatNormalMapUv),O.push(Z.clearcoatRoughnessMapUv),O.push(Z.diffuseRoughnessMapUv),O.push(Z.iridescenceMapUv),O.push(Z.iridescenceThicknessMapUv),O.push(Z.sheenColorMapUv),O.push(Z.sheenRoughnessMapUv),O.push(Z.specularMapUv),O.push(Z.specularColorMapUv),O.push(Z.specularIntensityMapUv),O.push(Z.transmissionMapUv),O.push(Z.thicknessMapUv),O.push(Z.combine),O.push(Z.fogExp2),O.push(Z.sizeAttenuation),O.push(Z.morphTargetsCount),O.push(Z.numSunLights),O.push(Z.numDirLights),O.push(Z.numPointLights),O.push(Z.numSpotLights),O.push(Z.numSpotLightMaps),O.push(Z.numHemiLights),O.push(Z.numRectAreaLights),O.push(Z.numSunLightShadows),O.push(Z.numDirLightShadows),O.push(Z.numPointLightShadows),O.push(Z.numSpotLightShadows),O.push(Z.numSpotLightShadowsWithMaps),O.push(Z.numLightProbes),O.push(Z.numLightProbeGrids),O.push(Z.shadowMapType),O.push(Z.toneMapping),O.push(Z.numClippingPlanes),O.push(Z.numClipIntersection),O.push(Z.depthPacking)}function k(O,Z){x.disableAll(),Z.instancing&&x.enable(0),Z.instancingColor&&x.enable(1),Z.instancingMorph&&x.enable(2),Z.matcap&&x.enable(3),Z.envMap&&x.enable(4),Z.normalMapObjectSpace&&x.enable(5),Z.normalMapTangentSpace&&x.enable(6),Z.clearcoat&&x.enable(7),Z.iridescence&&x.enable(8),Z.alphaTest&&x.enable(9),Z.vertexColors&&x.enable(10),Z.vertexAlphas&&x.enable(11),Z.vertexUv1s&&x.enable(12),Z.vertexUv2s&&x.enable(13),Z.vertexUv3s&&x.enable(14),Z.vertexTangents&&x.enable(15),Z.anisotropy&&x.enable(16),Z.alphaHash&&x.enable(17),Z.batching&&x.enable(18),Z.dispersion&&x.enable(19),Z.retroreflection&&x.enable(24),Z.diffuseRoughness&&x.enable(25),Z.batchingColor&&x.enable(20),Z.gradientMap&&x.enable(21),Z.packedNormalMap&&x.enable(22),Z.vertexNormals&&x.enable(23),O.push(x.mask),x.disableAll(),Z.fog&&x.enable(0),Z.useFog&&x.enable(1),Z.flatShading&&x.enable(2),Z.logarithmicDepthBuffer&&x.enable(3),Z.reversedDepthBuffer&&x.enable(4),Z.skinning&&x.enable(5),Z.morphTargets&&x.enable(6),Z.morphNormals&&x.enable(7),Z.morphColors&&x.enable(8),Z.premultipliedAlpha&&x.enable(9),Z.shadowMapEnabled&&x.enable(10),Z.doubleSided&&x.enable(11),Z.flipSided&&x.enable(12),Z.useDepthPacking&&x.enable(13),Z.dithering&&x.enable(14),Z.transmission&&x.enable(15),Z.sheen&&x.enable(16),Z.opaque&&x.enable(17),Z.pointsUvs&&x.enable(18),Z.decodeVideoTexture&&x.enable(19),Z.decodeVideoTextureEmissive&&x.enable(20),Z.alphaToCoverage&&x.enable(21),Z.numLightProbeGrids>0&&x.enable(22),Z.hasPositionAttribute&&x.enable(23),O.push(x.mask)}function V(O){let Z=I[O.type],ht;if(Z){let at=Gn[Z];ht=si.clone(at.uniforms)}else ht=O.uniforms;return ht}function W(O,Z){let ht=P.get(Z);return ht!==void 0?++ht.usedTimes:(ht=new Hp(c,Z,O,u),E.push(ht),P.set(Z,ht)),ht}function J(O){if(--O.usedTimes===0){let Z=E.indexOf(O);E[Z]=E[E.length-1],E.pop(),P.delete(O.cacheKey),O.destroy()}}function nt(O){b.remove(O)}function K(){b.dispose()}return{getParameters:H,getProgramCacheKey:Y,getUniforms:V,acquireProgram:W,releaseProgram:J,releaseShaderCache:nt,programs:E,dispose:K}}function Yp(){let c=new WeakMap;function t(x){return c.has(x)}function n(x){let b=c.get(x);return b===void 0&&(b={},c.set(x,b)),b}function o(x){c.delete(x)}function u(x,b,T){c.get(x)[b]=T}function m(){c=new WeakMap}return{has:t,get:n,remove:o,update:u,dispose:m}}function Zp(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.materialVariant!==t.materialVariant?c.materialVariant-t.materialVariant:c.z!==t.z?c.z-t.z:c.id-t.id}function gc(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function Mc(){let c=[],t=0,n=[],o=[],u=[];function m(){t=0,n.length=0,o.length=0,u.length=0}function x(I){let L=0;return I.isInstancedMesh&&(L+=2),I.isSkinnedMesh&&(L+=1),L}function b(I,L,H,Y,D,k){let V=c[t];return V===void 0?(V={id:I.id,object:I,geometry:L,material:H,materialVariant:x(I),groupOrder:Y,renderOrder:I.renderOrder,z:D,group:k},c[t]=V):(V.id=I.id,V.object=I,V.geometry=L,V.material=H,V.materialVariant=x(I),V.groupOrder=Y,V.renderOrder=I.renderOrder,V.z=D,V.group=k),t++,V}function T(I,L,H,Y,D,k,V){V.reversedDepth===!0&&(D=-D);let W=b(I,L,H,Y,D,k);H.transmission>0?o.push(W):H.transparent===!0?u.push(W):n.push(W)}function E(I,L,H,Y,D,k){let V=b(I,L,H,Y,D,k);H.transmission>0?o.unshift(V):H.transparent===!0?u.unshift(V):n.unshift(V)}function P(I,L){n.length>1&&n.sort(I||Zp),o.length>1&&o.sort(L||gc),u.length>1&&u.sort(L||gc)}function U(){for(let I=t,L=c.length;I<L;I++){let H=c[I];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:n,transmissive:o,transparent:u,init:m,push:T,unshift:E,finish:U,sort:P}}function Qp(){let c=new WeakMap;function t(o,u){let m=c.get(o),x;return m===void 0?(x=new Mc,c.set(o,[x])):u>=m.length?(x=new Mc,m.push(x)):x=m[u],x}function n(){c=new WeakMap}return{get:t,dispose:n}}function Jp(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new ct,color:new Qt};break;case"SpotLight":n={position:new ct,direction:new ct,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ct,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ct,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return c[t.id]=n,n}}}function $p(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=n,n}}}var Kp=0;function jp(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function t1(c){let t=new Jp,n=$p(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)o.probe.push(new ct);let u=new ct,m=new ye,x=new ye;function b(E){let P=0,U=0,I=0;for(let $=0;$<9;$++)o.probe[$].set(0,0,0);let L=0,H=0,Y=0,D=0,k=0,V=0,W=0,J=0,nt=0,K=0,O=0,Z=0,ht=0,at=0;E.sort(jp);for(let $=0,C=E.length;$<C;$++){let j=E[$],gt=j.color,ft=j.intensity,et=j.distance,Tt=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===_i?Tt=j.shadow.map.texture:Tt=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)P+=gt.r*ft,U+=gt.g*ft,I+=gt.b*ft;else if(j.isLightProbe){for(let Mt=0;Mt<9;Mt++)o.probe[Mt].addScaledVector(j.sh.coefficients[Mt],ft);at++}else if(j.isSunLight){let Mt=t.get(j);if(Mt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let bt=j.shadow,At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),o.sunShadow[H]=At,o.sunShadowMap[H]=Tt;let Ht=bt.getViewportCount();for(let ne=0;ne<Ht;ne++)o.sunShadowMatrix[Y+ne]=bt.getMatrix(ne),o.sunShadowCascade[Y+ne]=bt._cascadeData[ne];Y+=Ht,H++}o.sun[L]=Mt,L++}else if(j.isDirectionalLight){let Mt=t.get(j);if(Mt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let bt=j.shadow,At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,o.directionalShadow[D]=At,o.directionalShadowMap[D]=Tt,o.directionalShadowMatrix[D]=j.shadow.matrix,nt++}o.directional[D]=Mt,D++}else if(j.isSpotLight){let Mt=t.get(j);Mt.position.setFromMatrixPosition(j.matrixWorld),Mt.color.copy(gt).multiplyScalar(ft),Mt.distance=et,Mt.coneCos=Math.cos(j.angle),Mt.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Mt.decay=j.decay,o.spot[V]=Mt;let bt=j.shadow;if(j.map&&(o.spotLightMap[Z]=j.map,Z++,bt.updateMatrices(j),j.castShadow&&ht++),o.spotLightMatrix[V]=bt.matrix,j.castShadow){let At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,o.spotShadow[V]=At,o.spotShadowMap[V]=Tt,O++}V++}else if(j.isRectAreaLight){let Mt=t.get(j);Mt.color.copy(gt).multiplyScalar(ft),Mt.halfWidth.set(j.width*.5,0,0),Mt.halfHeight.set(0,j.height*.5,0),o.rectArea[W]=Mt,W++}else if(j.isPointLight){let Mt=t.get(j);if(Mt.color.copy(j.color).multiplyScalar(j.intensity),Mt.distance=j.distance,Mt.decay=j.decay,j.castShadow){let bt=j.shadow,At=n.get(j);At.shadowIntensity=bt.intensity,At.shadowBias=bt.bias,At.shadowNormalBias=bt.normalBias,At.shadowRadius=bt.radius,At.shadowMapSize=bt.mapSize,At.shadowCameraNear=bt.camera.near,At.shadowCameraFar=bt.camera.far,o.pointShadow[k]=At,o.pointShadowMap[k]=Tt,o.pointShadowMatrix[k]=j.shadow.matrix,K++}o.point[k]=Mt,k++}else if(j.isHemisphereLight){let Mt=t.get(j);Mt.skyColor.copy(j.color).multiplyScalar(ft),Mt.groundColor.copy(j.groundColor).multiplyScalar(ft),o.hemi[J]=Mt,J++}}W>0&&(c.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=zt.LTC_FLOAT_1,o.rectAreaLTC2=zt.LTC_FLOAT_2):(o.rectAreaLTC1=zt.LTC_HALF_1,o.rectAreaLTC2=zt.LTC_HALF_2)),o.ambient[0]=P,o.ambient[1]=U,o.ambient[2]=I;let z=o.hash;(z.sunLength!==L||z.directionalLength!==D||z.pointLength!==k||z.spotLength!==V||z.rectAreaLength!==W||z.hemiLength!==J||z.numSunShadows!==H||z.numDirectionalShadows!==nt||z.numPointShadows!==K||z.numSpotShadows!==O||z.numSpotMaps!==Z||z.numLightProbes!==at)&&(o.sun.length=L,o.directional.length=D,o.spot.length=V,o.rectArea.length=W,o.point.length=k,o.hemi.length=J,o.sunShadow.length=H,o.sunShadowMap.length=H,o.sunShadowMatrix.length=Y,o.sunShadowCascade.length=Y,o.directionalShadow.length=nt,o.directionalShadowMap.length=nt,o.directionalShadowMatrix.length=nt,o.pointShadow.length=K,o.pointShadowMap.length=K,o.pointShadowMatrix.length=K,o.spotShadow.length=O,o.spotShadowMap.length=O,o.spotLightMatrix.length=O+Z-ht,o.spotLightMap.length=Z,o.numSpotLightShadowsWithMaps=ht,o.numLightProbes=at,z.sunLength=L,z.directionalLength=D,z.pointLength=k,z.spotLength=V,z.rectAreaLength=W,z.hemiLength=J,z.numSunShadows=H,z.numDirectionalShadows=nt,z.numPointShadows=K,z.numSpotShadows=O,z.numSpotMaps=Z,z.numLightProbes=at,o.version=Kp++)}function T(E,P){let U=0,I=0,L=0,H=0,Y=0,D=0,k=P.matrixWorldInverse;for(let V=0,W=E.length;V<W;V++){let J=E[V];if(J.isSunLight){let nt=o.sun[U];nt.direction.setFromMatrixPosition(J.matrixWorld),nt.direction.transformDirection(k),U++}else if(J.isDirectionalLight){let nt=o.directional[I];nt.direction.setFromMatrixPosition(J.matrixWorld),u.setFromMatrixPosition(J.target.matrixWorld),nt.direction.sub(u),nt.direction.transformDirection(k),I++}else if(J.isSpotLight){let nt=o.spot[H];nt.position.setFromMatrixPosition(J.matrixWorld),nt.position.applyMatrix4(k),nt.direction.setFromMatrixPosition(J.matrixWorld),u.setFromMatrixPosition(J.target.matrixWorld),nt.direction.sub(u),nt.direction.transformDirection(k),H++}else if(J.isRectAreaLight){let nt=o.rectArea[Y];nt.position.setFromMatrixPosition(J.matrixWorld),nt.position.applyMatrix4(k),x.identity(),m.copy(J.matrixWorld),m.premultiply(k),x.extractRotation(m),nt.halfWidth.set(J.width*.5,0,0),nt.halfHeight.set(0,J.height*.5,0),nt.halfWidth.applyMatrix4(x),nt.halfHeight.applyMatrix4(x),Y++}else if(J.isPointLight){let nt=o.point[L];nt.position.setFromMatrixPosition(J.matrixWorld),nt.position.applyMatrix4(k),L++}else if(J.isHemisphereLight){let nt=o.hemi[D];nt.direction.setFromMatrixPosition(J.matrixWorld),nt.direction.transformDirection(k),D++}}}return{setup:b,setupView:T,state:o}}function _c(c){let t=new t1(c),n=[],o=[],u=[];function m(U){P.camera=U,n.length=0,o.length=0,u.length=0}function x(U){U.isLightProbeGrid?u.push(U):n.push(U)}function b(U){o.push(U)}function T(){t.setup(n),u.sort((U,I)=>U.priority-I.priority||U.id-I.id)}function E(U){t.setupView(n,U)}let P={lightsArray:n,shadowsArray:o,lightProbeGridArray:u,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:m,state:P,setupLights:T,setupLightsView:E,pushLight:x,pushShadow:b}}function e1(c){let t=new WeakMap;function n(u,m=0){let x=t.get(u),b;return x===void 0?(b=new _c(c),t.set(u,[b])):m>=x.length?(b=new _c(c),x.push(b)):b=x[m],b}function o(){t=new WeakMap}return{get:n,dispose:o}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,s1=[new ct(1,0,0),new ct(-1,0,0),new ct(0,1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1)],r1=[new ct(0,-1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,-1,0),new ct(0,-1,0)],xc=new ye,hr=new ct,S0=new ct;function a1(c,t,n){let o=new di,u=new Kt,m=new Kt,x=new Ee,b=new ra,T=new aa,E={},P=n.maxTextureSize,U={[Mi]:on,[on]:Mi,[hn]:hn},I=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),L=I.clone();L.defines.HORIZONTAL_PASS=1;let H=new cn;H.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let Y=new ke(H,I),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let k=this.type;this.render=function(K,O,Z){if(D.enabled===!1||D.autoUpdate===!1&&D.needsUpdate===!1||K.length===0)return;this.type===dl&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let ht=c.getRenderTarget(),at=c.getActiveCubeFace(),z=c.getActiveMipmapLevel(),$=c.state;$.setBlending(ti),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let C=k!==this.type;C&&O.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(gt=>gt.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,gt=K.length;j<gt;j++){let ft=K[j],et=ft.shadow;if(et===void 0){te("WebGLShadowMap:",ft,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;u.copy(et.mapSize);let Tt=et.getFrameExtents();u.multiply(Tt),m.copy(et.mapSize),(u.x>P||u.y>P)&&(u.x>P&&(m.x=Math.floor(P/Tt.x),u.x=m.x*Tt.x,et.mapSize.x=m.x),u.y>P&&(m.y=Math.floor(P/Tt.y),u.y=m.y*Tt.y,et.mapSize.y=m.y));let Mt=c.state.buffers.depth.getReversed();if(et.camera._reversedDepth=Mt,et.map===null||C===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===cs){if(ft.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new Ie(u.x,u.y,{format:_i,type:Oe,minFilter:rn,magFilter:rn,generateMipmaps:!1}),et.map.texture.name=ft.name+".shadowMap",et.map.depthTexture=new jn(u.x,u.y,vn),et.map.depthTexture.name=ft.name+".shadowMapDepth",et.map.depthTexture.format=Jn,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=qe,et.map.depthTexture.magFilter=qe}else ft.isPointLight?(et.map=new fr(u.x),et.map.depthTexture=new qs(u.x,Cn)):(et.map=new Ie(u.x,u.y),et.map.depthTexture=new jn(u.x,u.y,Cn)),et.map.depthTexture.name=ft.name+".shadowMap",et.map.depthTexture.format=Jn,this.type===Js?(et.map.depthTexture.compareFunction=Mt?c0:l0,et.map.depthTexture.minFilter=rn,et.map.depthTexture.magFilter=rn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=qe,et.map.depthTexture.magFilter=qe);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==u.x||et.map.height!==u.y)&&et.map.setSize(u.x,u.y);let bt=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();ft.isPointLight!==!0&&et.updateMatrices(ft,Z);let At=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:Z.layers;for(let Ht=0;Ht<bt;Ht++){let ne=et.getCamera(Ht);if(ft.isPointLight){let vt=et.camera,Ut=et.matrix,R=ft.distance||vt.far;R!==vt.far&&(vt.far=R,vt.updateProjectionMatrix()),hr.setFromMatrixPosition(ft.matrixWorld),vt.position.copy(hr),S0.copy(vt.position),S0.add(s1[Ht]),vt.up.copy(r1[Ht]),vt.lookAt(S0),vt.updateMatrixWorld(),Ut.makeTranslation(-hr.x,-hr.y,-hr.z),xc.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(xc,vt.coordinateSystem,vt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)c.setRenderTarget(et.map,Ht),c.clear();else{Ht===0&&(c.setRenderTarget(et.map),c.clear());let vt=et.getViewport(Ht);x.set(m.x*vt.x,m.y*vt.y,m.x*vt.z,m.y*vt.w),$.viewport(x)}o=et.getFrustum(Ht),J(O,Z,ne,ft,At,this.type)}et.isPointLightShadow!==!0&&this.type===cs&&V(et,Z),et.needsUpdate=!1}k=this.type,D.needsUpdate=!1,c.setRenderTarget(ht,at,z)};function V(K,O){let Z=t.update(Y);I.defines.VSM_SAMPLES!==K.blurSamples&&(I.defines.VSM_SAMPLES=K.blurSamples,L.defines.VSM_SAMPLES=K.blurSamples,I.needsUpdate=!0,L.needsUpdate=!0),K.mapPass===null?K.mapPass=new Ie(u.x,u.y,{format:_i,type:Oe}):(K.mapPass.width!==K.map.width||K.mapPass.height!==K.map.height)&&K.mapPass.setSize(K.map.width,K.map.height),I.uniforms.shadow_pass.value=K.map.depthTexture,I.uniforms.resolution.value.set(K.map.width,K.map.height),I.uniforms.radius.value=K.radius,c.setRenderTarget(K.mapPass),c.clear(),c.renderBufferDirect(O,null,Z,I,Y,null),L.uniforms.shadow_pass.value=K.mapPass.texture,L.uniforms.resolution.value.set(K.map.width,K.map.height),L.uniforms.radius.value=K.radius,c.setRenderTarget(K.map),c.clear(),c.renderBufferDirect(O,null,Z,L,Y,null)}function W(K,O,Z,ht){let at=null,z=Z.isPointLight===!0?K.customDistanceMaterial:K.customDepthMaterial;if(z!==void 0)at=z;else if(at=Z.isPointLight===!0?T:b,c.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let $=at.uuid,C=O.uuid,j=E[$];j===void 0&&(j={},E[$]=j);let gt=j[C];gt===void 0&&(gt=at.clone(),j[C]=gt,O.addEventListener("dispose",nt)),at=gt}if(at.visible=O.visible,at.wireframe=O.wireframe,ht===cs?at.side=O.shadowSide!==null?O.shadowSide:O.side:at.side=O.shadowSide!==null?O.shadowSide:U[O.side],at.alphaMap=O.alphaMap,at.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,at.map=O.map,at.clipShadows=O.clipShadows,at.clippingPlanes=O.clippingPlanes,at.clipIntersection=O.clipIntersection,at.displacementMap=O.displacementMap,at.displacementScale=O.displacementScale,at.displacementBias=O.displacementBias,at.wireframeLinewidth=O.wireframeLinewidth,at.linewidth=O.linewidth,Z.isPointLight===!0&&at.isMeshDistanceMaterial===!0){let $=c.properties.get(at);$.light=Z}return at}function J(K,O,Z,ht,at,z){if(K.visible===!1)return;if(K.layers.test(at)&&(K.isMesh||K.isLine||K.isPoints)&&(K.castShadow||K.receiveShadow&&z===cs)&&(!K.frustumCulled||K.intersectsFrustum(o))){K.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,K.matrixWorld);let j=t.update(K),gt=K.material;if(Array.isArray(gt)){let ft=j.groups;for(let et=0,Tt=ft.length;et<Tt;et++){let Mt=ft[et],bt=gt[Mt.materialIndex];if(bt&&bt.visible){let At=W(K,bt,ht,z);K.onBeforeShadow(c,K,O,Z,j,At,Mt),c.renderBufferDirect(Z,null,j,At,K,Mt),K.onAfterShadow(c,K,O,Z,j,At,Mt)}}}else if(gt.visible){let ft=W(K,gt,ht,z);K.onBeforeShadow(c,K,O,Z,j,ft,null),c.renderBufferDirect(Z,null,j,ft,K,null),K.onAfterShadow(c,K,O,Z,j,ft,null)}}let C=K.children;for(let j=0,gt=C.length;j<gt;j++)J(C[j],O,Z,ht,at,z)}function nt(K){K.target.removeEventListener("dispose",nt);for(let Z in E){let ht=E[Z],at=K.target.uuid;at in ht&&(ht[at].dispose(),delete ht[at])}}}function o1(c,t){function n(){let it=!1,yt=new Ee,pt=null,It=new Ee(0,0,0,0);return{setMask:function(Ct){pt!==Ct&&!it&&(c.colorMask(Ct,Ct,Ct,Ct),pt=Ct)},setLocked:function(Ct){it=Ct},setClear:function(Ct,kt,Wt,re,wt){wt===!0&&(Ct*=re,kt*=re,Wt*=re),yt.set(Ct,kt,Wt,re),It.equals(yt)===!1&&(c.clearColor(Ct,kt,Wt,re),It.copy(yt))},reset:function(){it=!1,pt=null,It.set(-1,0,0,0)}}}function o(){let it=!1,yt=!1,pt=null,It=null,Ct=null;return{setReversed:function(kt){if(yt!==kt){let Wt=t.get("EXT_clip_control");kt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),yt=kt;let re=Ct;Ct=null,this.setClear(re)}},getReversed:function(){return yt},setTest:function(kt){kt?Bt(c.DEPTH_TEST):lt(c.DEPTH_TEST)},setMask:function(kt){pt!==kt&&!it&&(c.depthMask(kt),pt=kt)},setFunc:function(kt){if(yt&&(kt=Yl[kt]),It!==kt){switch(kt){case qr:c.depthFunc(c.NEVER);break;case Wr:c.depthFunc(c.ALWAYS);break;case Xr:c.depthFunc(c.LESS);break;case Ji:c.depthFunc(c.LEQUAL);break;case Yr:c.depthFunc(c.EQUAL);break;case Zr:c.depthFunc(c.GEQUAL);break;case Qr:c.depthFunc(c.GREATER);break;case Jr:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}It=kt}},setLocked:function(kt){it=kt},setClear:function(kt){Ct!==kt&&(Ct=kt,yt&&(kt=1-kt),c.clearDepth(kt))},reset:function(){it=!1,pt=null,It=null,Ct=null,yt=!1}}}function u(){let it=!1,yt=null,pt=null,It=null,Ct=null,kt=null,Wt=null,re=null,wt=null;return{setTest:function(Zt){it||(Zt?Bt(c.STENCIL_TEST):lt(c.STENCIL_TEST))},setMask:function(Zt){yt!==Zt&&!it&&(c.stencilMask(Zt),yt=Zt)},setFunc:function(Zt,Jt,Ot){(pt!==Zt||It!==Jt||Ct!==Ot)&&(c.stencilFunc(Zt,Jt,Ot),pt=Zt,It=Jt,Ct=Ot)},setOp:function(Zt,Jt,Ot){(kt!==Zt||Wt!==Jt||re!==Ot)&&(c.stencilOp(Zt,Jt,Ot),kt=Zt,Wt=Jt,re=Ot)},setLocked:function(Zt){it=Zt},setClear:function(Zt){wt!==Zt&&(c.clearStencil(Zt),wt=Zt)},reset:function(){it=!1,yt=null,pt=null,It=null,Ct=null,kt=null,Wt=null,re=null,wt=null}}}let m=new n,x=new o,b=new u,T={},E=new WeakMap,P={},U={},I={},L=new WeakMap,H=[],Y=null,D=!1,k=null,V=null,W=null,J=null,nt=null,K=null,O=null,Z=new Qt(0,0,0),ht=0,at=!1,z=null,$=null,C=null,j=null,gt=null,ft=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,Tt=0,Mt=c.getParameter(c.VERSION);Mt.indexOf("WebGL")!==-1?(Tt=parseFloat(/^WebGL (\d)/.exec(Mt)[1]),et=Tt>=1):Mt.indexOf("OpenGL ES")!==-1&&(Tt=parseFloat(/^OpenGL ES (\d)/.exec(Mt)[1]),et=Tt>=2);let bt=null,At={},Ht=c.getParameter(c.SCISSOR_BOX),ne=c.getParameter(c.VIEWPORT),vt=new Ee().fromArray(Ht),Ut=new Ee().fromArray(ne);function R(it,yt,pt,It){let Ct=new Uint8Array(4),kt=c.createTexture();c.bindTexture(it,kt),c.texParameteri(it,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(it,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let Wt=0;Wt<pt;Wt++)it===c.TEXTURE_3D||it===c.TEXTURE_2D_ARRAY?c.texImage3D(yt,0,c.RGBA,1,1,It,0,c.RGBA,c.UNSIGNED_BYTE,Ct):c.texImage2D(yt+Wt,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,Ct);return kt}let Rt={};Rt[c.TEXTURE_2D]=R(c.TEXTURE_2D,c.TEXTURE_2D,1),Rt[c.TEXTURE_CUBE_MAP]=R(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[c.TEXTURE_2D_ARRAY]=R(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),Rt[c.TEXTURE_3D]=R(c.TEXTURE_3D,c.TEXTURE_3D,1,1),m.setClear(0,0,0,1),x.setClear(1),b.setClear(0),Bt(c.DEPTH_TEST),x.setFunc(Ji),We(!1),be(Qo),Bt(c.CULL_FACE),De(ti);function Bt(it){P[it]!==!0&&(c.enable(it),P[it]=!0)}function lt(it){P[it]!==!1&&(c.disable(it),P[it]=!1)}function Xt(it,yt){return I[it]!==yt?(c.bindFramebuffer(it,yt),I[it]=yt,it===c.DRAW_FRAMEBUFFER&&(I[c.FRAMEBUFFER]=yt),it===c.FRAMEBUFFER&&(I[c.DRAW_FRAMEBUFFER]=yt),!0):!1}function Yt(it,yt){let pt=H,It=!1;if(it){pt=L.get(yt),pt===void 0&&(pt=[],L.set(yt,pt));let Ct=it.textures;if(pt.length!==Ct.length||pt[0]!==c.COLOR_ATTACHMENT0){for(let kt=0,Wt=Ct.length;kt<Wt;kt++)pt[kt]=c.COLOR_ATTACHMENT0+kt;pt.length=Ct.length,It=!0}}else pt[0]!==c.BACK&&(pt[0]=c.BACK,It=!0);It&&c.drawBuffers(pt)}function de(it){return Y!==it?(c.useProgram(it),Y=it,!0):!1}let xe={[Pi]:c.FUNC_ADD,[ml]:c.FUNC_SUBTRACT,[gl]:c.FUNC_REVERSE_SUBTRACT};xe[Ml]=c.MIN,xe[_l]=c.MAX;let se={[xl]:c.ZERO,[yl]:c.ONE,[vl]:c.SRC_COLOR,[Ko]:c.SRC_ALPHA,[wl]:c.SRC_ALPHA_SATURATE,[El]:c.DST_COLOR,[bl]:c.DST_ALPHA,[Sl]:c.ONE_MINUS_SRC_COLOR,[jo]:c.ONE_MINUS_SRC_ALPHA,[Tl]:c.ONE_MINUS_DST_COLOR,[Al]:c.ONE_MINUS_DST_ALPHA,[Rl]:c.CONSTANT_COLOR,[Cl]:c.ONE_MINUS_CONSTANT_COLOR,[Pl]:c.CONSTANT_ALPHA,[Il]:c.ONE_MINUS_CONSTANT_ALPHA};function De(it,yt,pt,It,Ct,kt,Wt,re,wt,Zt){if(it===ti){D===!0&&(lt(c.BLEND),D=!1);return}if(D===!1&&(Bt(c.BLEND),D=!0),it!==pl){if(it!==k||Zt!==at){if((V!==Pi||nt!==Pi)&&(c.blendEquation(c.FUNC_ADD),V=Pi,nt=Pi),Zt)switch(it){case hs:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Ci:c.blendFunc(c.ONE,c.ONE);break;case Jo:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case $o:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:ee("WebGLState: Invalid blending: ",it);break}else switch(it){case hs:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Ci:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case Jo:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",it);break}W=null,J=null,K=null,O=null,Z.set(0,0,0),ht=0,k=it,at=Zt}return}Ct=Ct||yt,kt=kt||pt,Wt=Wt||It,(yt!==V||Ct!==nt)&&(c.blendEquationSeparate(xe[yt],xe[Ct]),V=yt,nt=Ct),(pt!==W||It!==J||kt!==K||Wt!==O)&&(c.blendFuncSeparate(se[pt],se[It],se[kt],se[Wt]),W=pt,J=It,K=kt,O=Wt),(re.equals(Z)===!1||wt!==ht)&&(c.blendColor(re.r,re.g,re.b,wt),Z.copy(re),ht=wt),k=it,at=!1}function we(it,yt){it.side===hn?lt(c.CULL_FACE):Bt(c.CULL_FACE);let pt=it.side===on;yt&&(pt=!pt),We(pt),it.blending===hs&&it.transparent===!1?De(ti):De(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),x.setFunc(it.depthFunc),x.setTest(it.depthTest),x.setMask(it.depthWrite),m.setMask(it.colorWrite);let It=it.stencilWrite;b.setTest(It),It&&(b.setMask(it.stencilWriteMask),b.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),b.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),Re(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?Bt(c.SAMPLE_ALPHA_TO_COVERAGE):lt(c.SAMPLE_ALPHA_TO_COVERAGE)}function We(it){z!==it&&(it?c.frontFace(c.CW):c.frontFace(c.CCW),z=it)}function be(it){it!==ul?(Bt(c.CULL_FACE),it!==$&&(it===Qo?c.cullFace(c.BACK):it===fl?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):lt(c.CULL_FACE),$=it}function Mn(it){it!==C&&(et&&c.lineWidth(it),C=it)}function Re(it,yt,pt){it?(Bt(c.POLYGON_OFFSET_FILL),(j!==yt||gt!==pt)&&(j=yt,gt=pt,x.getReversed()&&(yt=-yt,pt=-pt),c.polygonOffset(yt,pt))):lt(c.POLYGON_OFFSET_FILL)}function ln(it){it?Bt(c.SCISSOR_TEST):lt(c.SCISSOR_TEST)}function Xe(it){it===void 0&&(it=c.TEXTURE0+ft-1),bt!==it&&(c.activeTexture(it),bt=it)}function en(it,yt,pt){pt===void 0&&(bt===null?pt=c.TEXTURE0+ft-1:pt=bt);let It=At[pt];It===void 0&&(It={type:void 0,texture:void 0},At[pt]=It),(It.type!==it||It.texture!==yt)&&(bt!==pt&&(c.activeTexture(pt),bt=pt),c.bindTexture(it,yt||Rt[it]),It.type=it,It.texture=yt)}function ot(){let it=At[bt];it!==void 0&&it.type!==void 0&&(c.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Ze(){try{c.compressedTexImage2D(...arguments)}catch(it){ee("WebGLState:",it)}}function ve(){try{c.compressedTexImage3D(...arguments)}catch(it){ee("WebGLState:",it)}}function ge(){try{c.texSubImage2D(...arguments)}catch(it){ee("WebGLState:",it)}}function Dt(){try{c.texSubImage3D(...arguments)}catch(it){ee("WebGLState:",it)}}function Ce(){try{c.compressedTexSubImage2D(...arguments)}catch(it){ee("WebGLState:",it)}}function $t(){try{c.compressedTexSubImage3D(...arguments)}catch(it){ee("WebGLState:",it)}}function qt(){try{c.texStorage2D(...arguments)}catch(it){ee("WebGLState:",it)}}function Q(){try{c.texStorage3D(...arguments)}catch(it){ee("WebGLState:",it)}}function G(){try{c.texImage2D(...arguments)}catch(it){ee("WebGLState:",it)}}function ut(){try{c.texImage3D(...arguments)}catch(it){ee("WebGLState:",it)}}function Et(it){return U[it]!==void 0?U[it]:c.getParameter(it)}function xt(it,yt){U[it]!==yt&&(c.pixelStorei(it,yt),U[it]=yt)}function Ft(it){vt.equals(it)===!1&&(c.scissor(it.x,it.y,it.z,it.w),vt.copy(it))}function Lt(it){Ut.equals(it)===!1&&(c.viewport(it.x,it.y,it.z,it.w),Ut.copy(it))}function _t(it,yt){let pt=E.get(yt);pt===void 0&&(pt=new WeakMap,E.set(yt,pt));let It=pt.get(it);It===void 0&&(It=c.getUniformBlockIndex(yt,it.name),c.uniformBlockBinding(yt,It,It),pt.set(it,It))}function mt(it,yt,pt){let Ct=E.get(yt).get(it);T[Ct]!==pt&&(c.bindBufferBase(c.UNIFORM_BUFFER,Ct,pt),T[Ct]=pt)}function Pt(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),x.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),c.pixelStorei(c.PACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,c.BROWSER_DEFAULT_WEBGL),c.pixelStorei(c.PACK_ROW_LENGTH,0),c.pixelStorei(c.PACK_SKIP_PIXELS,0),c.pixelStorei(c.PACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_ROW_LENGTH,0),c.pixelStorei(c.UNPACK_IMAGE_HEIGHT,0),c.pixelStorei(c.UNPACK_SKIP_PIXELS,0),c.pixelStorei(c.UNPACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_SKIP_IMAGES,0),P={},U={},bt=null,At={},I={},T={},L=new WeakMap,H=[],Y=null,D=!1,k=null,V=null,W=null,J=null,nt=null,K=null,O=null,Z=new Qt(0,0,0),ht=0,at=!1,z=null,$=null,C=null,j=null,gt=null,vt.set(0,0,c.canvas.width,c.canvas.height),Ut.set(0,0,c.canvas.width,c.canvas.height),m.reset(),x.reset(),b.reset()}return{buffers:{color:m,depth:x,stencil:b},enable:Bt,disable:lt,bindFramebuffer:Xt,drawBuffers:Yt,useProgram:de,setBlending:De,setMaterial:we,setFlipSided:We,setCullFace:be,setLineWidth:Mn,setPolygonOffset:Re,setScissorTest:ln,activeTexture:Xe,bindTexture:en,unbindTexture:ot,compressedTexImage2D:Ze,compressedTexImage3D:ve,texImage2D:G,texImage3D:ut,pixelStorei:xt,getParameter:Et,updateUBOMapping:_t,uniformBlockBinding:mt,texStorage2D:qt,texStorage3D:Q,texSubImage2D:ge,texSubImage3D:Dt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:$t,scissor:Ft,viewport:Lt,reset:Pt}}function l1(c,t,n,o,u,m,x){let b=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,T=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new Kt,P=new WeakMap,U=new Set,I,L=new WeakMap,H=new Set,Y=new FinalizationRegistry(Q=>H.delete(Q)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(Q,G){return D?new OffscreenCanvas(Q,G):ks("canvas")}function V(Q,G,ut){let Et=1,xt=qt(Q);if((xt.width>ut||xt.height>ut)&&(Et=ut/Math.max(xt.width,xt.height)),Et<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let Ft=Math.floor(Et*xt.width),Lt=Math.floor(Et*xt.height);I===void 0&&(I=k(Ft,Lt));let _t=G?k(Ft,Lt):I;return _t.width=Ft,_t.height=Lt,_t.getContext("2d").drawImage(Q,0,0,Ft,Lt),te("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Ft+"x"+Lt+")."),_t}else return"data"in Q&&te("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),Q;return Q}function W(Q){return Q.generateMipmaps}function J(Q){c.generateMipmap(Q)}function nt(Q){return Q.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?c.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function K(Q,G,ut,Et,xt,Ft=!1){if(Q!==null){if(c[Q]!==void 0)return c[Q];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let Lt;Et&&(Lt=t.get("EXT_texture_norm16"),Lt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=G;if(G===c.RED&&(ut===c.FLOAT&&(_t=c.R32F),ut===c.HALF_FLOAT&&(_t=c.R16F),ut===c.UNSIGNED_BYTE&&(_t=c.R8),ut===c.UNSIGNED_SHORT&&Lt&&(_t=Lt.R16_EXT),ut===c.SHORT&&Lt&&(_t=Lt.R16_SNORM_EXT)),G===c.RED_INTEGER&&(ut===c.UNSIGNED_BYTE&&(_t=c.R8UI),ut===c.UNSIGNED_SHORT&&(_t=c.R16UI),ut===c.UNSIGNED_INT&&(_t=c.R32UI),ut===c.BYTE&&(_t=c.R8I),ut===c.SHORT&&(_t=c.R16I),ut===c.INT&&(_t=c.R32I)),G===c.RG&&(ut===c.FLOAT&&(_t=c.RG32F),ut===c.HALF_FLOAT&&(_t=c.RG16F),ut===c.UNSIGNED_BYTE&&(_t=c.RG8),ut===c.UNSIGNED_SHORT&&Lt&&(_t=Lt.RG16_EXT),ut===c.SHORT&&Lt&&(_t=Lt.RG16_SNORM_EXT)),G===c.RG_INTEGER&&(ut===c.UNSIGNED_BYTE&&(_t=c.RG8UI),ut===c.UNSIGNED_SHORT&&(_t=c.RG16UI),ut===c.UNSIGNED_INT&&(_t=c.RG32UI),ut===c.BYTE&&(_t=c.RG8I),ut===c.SHORT&&(_t=c.RG16I),ut===c.INT&&(_t=c.RG32I)),G===c.RGB_INTEGER&&(ut===c.UNSIGNED_BYTE&&(_t=c.RGB8UI),ut===c.UNSIGNED_SHORT&&(_t=c.RGB16UI),ut===c.UNSIGNED_INT&&(_t=c.RGB32UI),ut===c.BYTE&&(_t=c.RGB8I),ut===c.SHORT&&(_t=c.RGB16I),ut===c.INT&&(_t=c.RGB32I)),G===c.RGBA_INTEGER&&(ut===c.UNSIGNED_BYTE&&(_t=c.RGBA8UI),ut===c.UNSIGNED_SHORT&&(_t=c.RGBA16UI),ut===c.UNSIGNED_INT&&(_t=c.RGBA32UI),ut===c.BYTE&&(_t=c.RGBA8I),ut===c.SHORT&&(_t=c.RGBA16I),ut===c.INT&&(_t=c.RGBA32I)),G===c.RGB&&(ut===c.UNSIGNED_SHORT&&Lt&&(_t=Lt.RGB16_EXT),ut===c.SHORT&&Lt&&(_t=Lt.RGB16_SNORM_EXT),ut===c.UNSIGNED_INT_5_9_9_9_REV&&(_t=c.RGB9_E5),ut===c.UNSIGNED_INT_10F_11F_11F_REV&&(_t=c.R11F_G11F_B10F)),G===c.RGBA){let mt=Ft?Fs:ce.getTransfer(xt);ut===c.FLOAT&&(_t=c.RGBA32F),ut===c.HALF_FLOAT&&(_t=c.RGBA16F),ut===c.UNSIGNED_BYTE&&(_t=mt===me?c.SRGB8_ALPHA8:c.RGBA8),ut===c.UNSIGNED_SHORT&&Lt&&(_t=Lt.RGBA16_EXT),ut===c.SHORT&&Lt&&(_t=Lt.RGBA16_SNORM_EXT),ut===c.UNSIGNED_SHORT_4_4_4_4&&(_t=c.RGBA4),ut===c.UNSIGNED_SHORT_5_5_5_1&&(_t=c.RGB5_A1)}return(_t===c.R16F||_t===c.R32F||_t===c.RG16F||_t===c.RG32F||_t===c.RGBA16F||_t===c.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function O(Q,G){let ut;return Q?G===null||G===Cn||G===ki?ut=c.DEPTH24_STENCIL8:G===vn?ut=c.DEPTH32F_STENCIL8:G===fs&&(ut=c.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Cn||G===ki?ut=c.DEPTH_COMPONENT24:G===vn?ut=c.DEPTH_COMPONENT32F:G===fs&&(ut=c.DEPTH_COMPONENT16),ut}function Z(Q,G){return W(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==qe&&Q.minFilter!==rn?Math.log2(Math.max(G.width,G.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?G.mipmaps.length:1}function ht(Q){let G=new WeakRef(Q);o.get(Q).__ref=G,H.add(G),Y.register(Q,G,G)}function at(Q){let G=o.get(Q).__ref;G!==void 0&&(H.delete(G),Y.unregister(G))}function z(Q){C(Q.target)}function $(Q){j(Q.target)}function C(Q){Q.removeEventListener("dispose",z),at(Q),ft(Q),Q.isVideoTexture&&P.delete(Q),Q.isHTMLTexture&&U.delete(Q)}function j(Q){Q.removeEventListener("dispose",$),at(Q),Tt(Q)}function gt(){for(let Q of H){let G=Q.deref();G!==void 0&&(G.isRenderTarget===!0?j(G):C(G))}H.clear(),U.clear()}function ft(Q){let G=o.get(Q);if(G.__webglInit===void 0)return;let ut=Q.source,Et=L.get(ut);if(Et){let xt=Et[G.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&et(Q),Object.keys(Et).length===0&&L.delete(ut)}o.remove(Q)}function et(Q){let G=o.get(Q);c.deleteTexture(G.__webglTexture);let ut=Q.source,Et=L.get(ut);delete Et[G.__cacheKey],x.memory.textures--}function Tt(Q){let G=o.get(Q);G.__depthDisposeCallback&&G.__depthDisposeCallback();let ut=Q.depthTexture;if(ut&&ut.renderTarget===Q&&C(ut),Q.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(G.__webglFramebuffer[xt]))for(let Ft=0;Ft<G.__webglFramebuffer[xt].length;Ft++)c.deleteFramebuffer(G.__webglFramebuffer[xt][Ft]);else c.deleteFramebuffer(G.__webglFramebuffer[xt]);G.__webglDepthbuffer&&c.deleteRenderbuffer(G.__webglDepthbuffer[xt])}else{if(Array.isArray(G.__webglFramebuffer))for(let xt=0;xt<G.__webglFramebuffer.length;xt++)c.deleteFramebuffer(G.__webglFramebuffer[xt]);else c.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&c.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&c.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let xt=0;xt<G.__webglColorRenderbuffer.length;xt++)G.__webglColorRenderbuffer[xt]&&c.deleteRenderbuffer(G.__webglColorRenderbuffer[xt]);G.__webglDepthRenderbuffer&&c.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let Et=Q.textures;for(let xt=0,Ft=Et.length;xt<Ft;xt++){let Lt=o.get(Et[xt]);Lt.__webglTexture&&(c.deleteTexture(Lt.__webglTexture),x.memory.textures--),o.remove(Et[xt])}o.remove(Q)}let Mt=0;function bt(){Mt=0}function At(){return Mt}function Ht(Q){Mt=Q}function ne(){let Q=Mt;return Q>=u.maxTextures&&te("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+u.maxTextures),Mt+=1,Q}function vt(Q){let G=[];return G.push(Q.wrapS),G.push(Q.wrapT),G.push(Q.wrapR||0),G.push(Q.magFilter),G.push(Q.minFilter),G.push(Q.anisotropy),G.push(Q.internalFormat),G.push(Q.format),G.push(Q.type),G.push(Q.generateMipmaps),G.push(Q.mipmapsAutoUpdate),G.push(Q.premultiplyAlpha),G.push(Q.flipY),G.push(Q.unpackAlignment),G.push(Q.colorSpace),G.join()}function Ut(Q,G){let ut=o.get(Q);if(Q.isVideoTexture&&Ce(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&ut.__version!==Q.version){let Et=Q.image;if(Et===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{we(ut,Q,G);return}}else Q.isExternalTexture&&(ut.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);n.bindTexture(c.TEXTURE_2D,ut.__webglTexture,c.TEXTURE0+G)}function R(Q,G){let ut=o.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ut.__version!==Q.version){we(ut,Q,G);return}else Q.isExternalTexture&&(ut.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);n.bindTexture(c.TEXTURE_2D_ARRAY,ut.__webglTexture,c.TEXTURE0+G)}function Rt(Q,G){let ut=o.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&ut.__version!==Q.version){we(ut,Q,G);return}n.bindTexture(c.TEXTURE_3D,ut.__webglTexture,c.TEXTURE0+G)}function Bt(Q,G){let ut=o.get(Q);if(Q.version>0&&ut.__version!==Q.version){We(ut,Q,G);return}n.bindTexture(c.TEXTURE_CUBE_MAP,ut.__webglTexture,c.TEXTURE0+G)}let lt={[$r]:c.REPEAT,[kn]:c.CLAMP_TO_EDGE,[Kr]:c.MIRRORED_REPEAT},Xt={[qe]:c.NEAREST,[Ll]:c.NEAREST_MIPMAP_NEAREST,[ir]:c.NEAREST_MIPMAP_LINEAR,[rn]:c.LINEAR,[Sa]:c.LINEAR_MIPMAP_NEAREST,[ei]:c.LINEAR_MIPMAP_LINEAR},Yt={[Ol]:c.NEVER,[h0]:c.ALWAYS,[Bl]:c.LESS,[l0]:c.LEQUAL,[zl]:c.EQUAL,[c0]:c.GEQUAL,[Gl]:c.GREATER,[Vl]:c.NOTEQUAL};function de(Q,G){if(G.type===vn&&t.has("OES_texture_float_linear")===!1&&(G.magFilter===rn||G.magFilter===Sa||G.magFilter===ir||G.magFilter===ei||G.minFilter===rn||G.minFilter===Sa||G.minFilter===ir||G.minFilter===ei)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),c.texParameteri(Q,c.TEXTURE_WRAP_S,lt[G.wrapS]),c.texParameteri(Q,c.TEXTURE_WRAP_T,lt[G.wrapT]),(Q===c.TEXTURE_3D||Q===c.TEXTURE_2D_ARRAY)&&c.texParameteri(Q,c.TEXTURE_WRAP_R,lt[G.wrapR]),c.texParameteri(Q,c.TEXTURE_MAG_FILTER,Xt[G.magFilter]),c.texParameteri(Q,c.TEXTURE_MIN_FILTER,Xt[G.minFilter]),G.compareFunction&&(c.texParameteri(Q,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(Q,c.TEXTURE_COMPARE_FUNC,Yt[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===qe||G.minFilter!==ir&&G.minFilter!==ei||G.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||o.get(G).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");c.texParameterf(Q,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,u.getMaxAnisotropy())),o.get(G).__currentAnisotropy=G.anisotropy}}}function xe(Q,G){let ut=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,G.addEventListener("dispose",z),ht(G));let Et=G.source,xt=L.get(Et);xt===void 0&&(xt={},L.set(Et,xt));let Ft=vt(G);if(Ft!==Q.__cacheKey){xt[Ft]===void 0&&(xt[Ft]={texture:c.createTexture(),usedTimes:0},x.memory.textures++,ut=!0),xt[Ft].usedTimes++;let Lt=xt[Q.__cacheKey];Lt!==void 0&&(xt[Q.__cacheKey].usedTimes--,Lt.usedTimes===0&&et(G)),Q.__cacheKey=Ft,Q.__webglTexture=xt[Ft].texture}return ut}function se(Q,G,ut){return Math.floor(Math.floor(Q/ut)/G)}function De(Q,G,ut,Et){let Ft=Q.updateRanges;if(Ft.length===0)n.texSubImage2D(c.TEXTURE_2D,0,0,0,G.width,G.height,ut,Et,G.data);else{Ft.sort((it,yt)=>it.start-yt.start);let Lt=0;for(let it=1;it<Ft.length;it++){let yt=Ft[Lt],pt=Ft[it],It=yt.start+yt.count,Ct=se(pt.start,G.width,4),kt=se(yt.start,G.width,4);pt.start<=It+1&&Ct===kt&&se(pt.start+pt.count-1,G.width,4)===Ct?yt.count=Math.max(yt.count,pt.start+pt.count-yt.start):(++Lt,Ft[Lt]=pt)}Ft.length=Lt+1;let _t=n.getParameter(c.UNPACK_ROW_LENGTH),mt=n.getParameter(c.UNPACK_SKIP_PIXELS),Pt=n.getParameter(c.UNPACK_SKIP_ROWS);n.pixelStorei(c.UNPACK_ROW_LENGTH,G.width);for(let it=0,yt=Ft.length;it<yt;it++){let pt=Ft[it],It=Math.floor(pt.start/4),Ct=Math.ceil(pt.count/4),kt=It%G.width,Wt=Math.floor(It/G.width),re=Ct,wt=1;n.pixelStorei(c.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(c.UNPACK_SKIP_ROWS,Wt),n.texSubImage2D(c.TEXTURE_2D,0,kt,Wt,re,wt,ut,Et,G.data)}Q.clearUpdateRanges(),n.pixelStorei(c.UNPACK_ROW_LENGTH,_t),n.pixelStorei(c.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(c.UNPACK_SKIP_ROWS,Pt)}}function we(Q,G,ut){let Et=c.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(Et=c.TEXTURE_2D_ARRAY),G.isData3DTexture&&(Et=c.TEXTURE_3D);let xt=xe(Q,G),Ft=G.source;n.bindTexture(Et,Q.__webglTexture,c.TEXTURE0+ut);let Lt=o.get(Ft);if(Ft.version!==Lt.__version||xt===!0){if(n.activeTexture(c.TEXTURE0+ut),(typeof ImageBitmap<"u"&&G.image instanceof ImageBitmap)===!1){let wt=ce.getPrimaries(ce.workingColorSpace),Zt=G.colorSpace===ii?null:ce.getPrimaries(G.colorSpace),Jt=G.colorSpace===ii||wt===Zt?c.NONE:c.BROWSER_DEFAULT_WEBGL;n.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,G.flipY),n.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),n.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}n.pixelStorei(c.UNPACK_ALIGNMENT,G.unpackAlignment);let mt=V(G.image,!1,u.maxTextureSize);mt=$t(G,mt);let Pt=m.convert(G.format,G.colorSpace),it=m.convert(G.type),yt=K(G.internalFormat,Pt,it,G.normalized,G.colorSpace,G.isVideoTexture);de(Et,G);let pt,It=G.mipmaps,Ct=G.isVideoTexture!==!0,kt=Lt.__version===void 0||xt===!0,Wt=Ft.dataReady,re=Z(G,mt);if(G.isDepthTexture)yt=O(G.format===ni,G.type),kt&&(Ct?n.texStorage2D(c.TEXTURE_2D,1,yt,mt.width,mt.height):n.texImage2D(c.TEXTURE_2D,0,yt,mt.width,mt.height,0,Pt,it,null));else if(G.isDataTexture)if(It.length>0){Ct&&kt&&n.texStorage2D(c.TEXTURE_2D,re,yt,It[0].width,It[0].height);for(let wt=0,Zt=It.length;wt<Zt;wt++)pt=It[wt],Ct?Wt&&n.texSubImage2D(c.TEXTURE_2D,wt,0,0,pt.width,pt.height,Pt,it,pt.data):n.texImage2D(c.TEXTURE_2D,wt,yt,pt.width,pt.height,0,Pt,it,pt.data);G.generateMipmaps=!1}else Ct?(kt&&n.texStorage2D(c.TEXTURE_2D,re,yt,mt.width,mt.height),Wt&&De(G,mt,Pt,it)):n.texImage2D(c.TEXTURE_2D,0,yt,mt.width,mt.height,0,Pt,it,mt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){Ct&&kt&&n.texStorage3D(c.TEXTURE_2D_ARRAY,re,yt,It[0].width,It[0].height,mt.depth);for(let wt=0,Zt=It.length;wt<Zt;wt++)if(pt=It[wt],G.format!==Pn)if(Pt!==null)if(Ct){if(Wt)if(G.layerUpdates.size>0){let Jt=y0(pt.width,pt.height,G.format,G.type);for(let Ot of G.layerUpdates){let ue=pt.data.subarray(Ot*Jt/pt.data.BYTES_PER_ELEMENT,(Ot+1)*Jt/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,wt,0,0,Ot,pt.width,pt.height,1,Pt,ue)}}else n.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,wt,0,0,0,pt.width,pt.height,mt.depth,Pt,pt.data)}else n.compressedTexImage3D(c.TEXTURE_2D_ARRAY,wt,yt,pt.width,pt.height,mt.depth,0,pt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Wt&&n.texSubImage3D(c.TEXTURE_2D_ARRAY,wt,0,0,0,pt.width,pt.height,mt.depth,Pt,it,pt.data):n.texImage3D(c.TEXTURE_2D_ARRAY,wt,yt,pt.width,pt.height,mt.depth,0,Pt,it,pt.data);G.layerUpdates.size>0&&G.clearLayerUpdates()}else{Ct&&kt&&n.texStorage2D(c.TEXTURE_2D,re,yt,It[0].width,It[0].height);for(let wt=0,Zt=It.length;wt<Zt;wt++)pt=It[wt],G.format!==Pn?Pt!==null?Ct?Wt&&n.compressedTexSubImage2D(c.TEXTURE_2D,wt,0,0,pt.width,pt.height,Pt,pt.data):n.compressedTexImage2D(c.TEXTURE_2D,wt,yt,pt.width,pt.height,0,pt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Wt&&n.texSubImage2D(c.TEXTURE_2D,wt,0,0,pt.width,pt.height,Pt,it,pt.data):n.texImage2D(c.TEXTURE_2D,wt,yt,pt.width,pt.height,0,Pt,it,pt.data)}else if(G.isDataArrayTexture)if(Ct){if(kt&&n.texStorage3D(c.TEXTURE_2D_ARRAY,re,yt,mt.width,mt.height,mt.depth),Wt)if(G.layerUpdates.size>0){let wt=y0(mt.width,mt.height,G.format,G.type);for(let Zt of G.layerUpdates){let Jt=mt.data.subarray(Zt*wt/mt.data.BYTES_PER_ELEMENT,(Zt+1)*wt/mt.data.BYTES_PER_ELEMENT);n.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,Zt,mt.width,mt.height,1,Pt,it,Jt)}G.clearLayerUpdates()}else n.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,it,mt.data)}else n.texImage3D(c.TEXTURE_2D_ARRAY,0,yt,mt.width,mt.height,mt.depth,0,Pt,it,mt.data);else if(G.isData3DTexture)Ct?(kt&&n.texStorage3D(c.TEXTURE_3D,re,yt,mt.width,mt.height,mt.depth),Wt&&n.texSubImage3D(c.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,it,mt.data)):n.texImage3D(c.TEXTURE_3D,0,yt,mt.width,mt.height,mt.depth,0,Pt,it,mt.data);else if(G.isFramebufferTexture){if(kt)if(Ct)n.texStorage2D(c.TEXTURE_2D,re,yt,mt.width,mt.height);else{let wt=mt.width,Zt=mt.height;for(let Jt=0;Jt<re;Jt++)n.texImage2D(c.TEXTURE_2D,Jt,yt,wt,Zt,0,Pt,it,null),wt>>=1,Zt>>=1}}else if(G.isHTMLTexture){if("texElementImage2D"in c){let wt=c.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),mt.parentNode!==wt){wt.appendChild(mt),U.add(G),wt.onpaint=Zt=>{let Jt=Zt.changedElements;for(let Ot of U)Jt.includes(Ot.image)&&(Ot.needsUpdate=!0)},wt.requestPaint();return}if(c.texElementImage2D.length===3)c.texElementImage2D(c.TEXTURE_2D,c.RGBA8,mt);else{let Jt=c.RGBA,Ot=c.RGBA,ue=c.UNSIGNED_BYTE;c.texElementImage2D(c.TEXTURE_2D,0,Jt,Ot,ue,mt)}c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}}else if(It.length>0){if(Ct&&kt){let wt=qt(It[0]);n.texStorage2D(c.TEXTURE_2D,re,yt,wt.width,wt.height)}for(let wt=0,Zt=It.length;wt<Zt;wt++)pt=It[wt],Ct?Wt&&n.texSubImage2D(c.TEXTURE_2D,wt,0,0,Pt,it,pt):n.texImage2D(c.TEXTURE_2D,wt,yt,Pt,it,pt);G.generateMipmaps=!1}else if(Ct){if(kt){let wt=qt(mt);n.texStorage2D(c.TEXTURE_2D,re,yt,wt.width,wt.height)}Wt&&n.texSubImage2D(c.TEXTURE_2D,0,0,0,Pt,it,mt)}else n.texImage2D(c.TEXTURE_2D,0,yt,Pt,it,mt);W(G)&&G.mipmapsAutoUpdate===!0&&J(Et),Lt.__version=Ft.version,G.onUpdate&&G.onUpdate(G)}Q.__version=G.version}function We(Q,G,ut){if(G.image.length!==6)return;let Et=xe(Q,G),xt=G.source;n.bindTexture(c.TEXTURE_CUBE_MAP,Q.__webglTexture,c.TEXTURE0+ut);let Ft=o.get(xt);if(xt.version!==Ft.__version||Et===!0){n.activeTexture(c.TEXTURE0+ut);let Lt=ce.getPrimaries(ce.workingColorSpace),_t=G.colorSpace===ii?null:ce.getPrimaries(G.colorSpace),mt=G.colorSpace===ii||Lt===_t?c.NONE:c.BROWSER_DEFAULT_WEBGL;n.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,G.flipY),n.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),n.pixelStorei(c.UNPACK_ALIGNMENT,G.unpackAlignment),n.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Pt=G.isCompressedTexture||G.image[0].isCompressedTexture,it=G.image[0]&&G.image[0].isDataTexture,yt=[];for(let Ot=0;Ot<6;Ot++)!Pt&&!it?yt[Ot]=V(G.image[Ot],!0,u.maxCubemapSize):yt[Ot]=it?G.image[Ot].image:G.image[Ot],yt[Ot]=$t(G,yt[Ot]);let pt=yt[0],It=m.convert(G.format,G.colorSpace),Ct=m.convert(G.type),kt=K(G.internalFormat,It,Ct,G.normalized,G.colorSpace),Wt=G.isVideoTexture!==!0,re=Ft.__version===void 0||Et===!0,wt=xt.dataReady,Zt=Z(G,pt);de(c.TEXTURE_CUBE_MAP,G);let Jt;if(G.isDepthTexture){if(kt=O(G.format===ni,G.type),re)if(Wt)n.texStorage2D(c.TEXTURE_CUBE_MAP,1,kt,pt.width,pt.height);else for(let Ot=0;Ot<6;Ot++)n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,kt,pt.width,pt.height,0,It,Ct,null)}else if(Pt){Wt&&re&&n.texStorage2D(c.TEXTURE_CUBE_MAP,Zt,kt,pt.width,pt.height);for(let Ot=0;Ot<6;Ot++){Jt=yt[Ot].mipmaps;for(let ue=0;ue<Jt.length;ue++){let pe=Jt[ue];G.format!==Pn?It!==null?Wt?wt&&n.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue,0,0,pe.width,pe.height,It,pe.data):n.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue,kt,pe.width,pe.height,0,pe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?wt&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue,0,0,pe.width,pe.height,It,Ct,pe.data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue,kt,pe.width,pe.height,0,It,Ct,pe.data)}}}else{if(Jt=G.mipmaps,Wt&&re){Jt.length>0&&Zt++;let Ot=qt(yt[0]);n.texStorage2D(c.TEXTURE_CUBE_MAP,Zt,kt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(it){Wt?wt&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,yt[Ot].width,yt[Ot].height,It,Ct,yt[Ot].data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,kt,yt[Ot].width,yt[Ot].height,0,It,Ct,yt[Ot].data);for(let ue=0;ue<Jt.length;ue++){let _n=Jt[ue].image[Ot].image;Wt?wt&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue+1,0,0,_n.width,_n.height,It,Ct,_n.data):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue+1,kt,_n.width,_n.height,0,It,Ct,_n.data)}}else{Wt?wt&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,It,Ct,yt[Ot]):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,kt,It,Ct,yt[Ot]);for(let ue=0;ue<Jt.length;ue++){let pe=Jt[ue];Wt?wt&&n.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue+1,0,0,It,Ct,pe.image[Ot]):n.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ue+1,kt,It,Ct,pe.image[Ot])}}}W(G)&&G.mipmapsAutoUpdate===!0&&J(c.TEXTURE_CUBE_MAP),Ft.__version=xt.version,G.onUpdate&&G.onUpdate(G)}Q.__version=G.version}function be(Q,G,ut,Et,xt,Ft){let Lt=m.convert(ut.format,ut.colorSpace),_t=m.convert(ut.type),mt=K(ut.internalFormat,Lt,_t,ut.normalized,ut.colorSpace),Pt=o.get(G),it=o.get(ut);if(it.__renderTarget=G,!Pt.__hasExternalTextures){let yt=Math.max(1,G.width>>Ft),pt=Math.max(1,G.height>>Ft);xt===c.TEXTURE_3D||xt===c.TEXTURE_2D_ARRAY?n.texImage3D(xt,Ft,mt,yt,pt,G.depth,0,Lt,_t,null):n.texImage2D(xt,Ft,mt,yt,pt,0,Lt,_t,null)}n.bindFramebuffer(c.FRAMEBUFFER,Q),Dt(G)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Et,xt,it.__webglTexture,0,ge(G)):(xt===c.TEXTURE_2D||xt>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,Et,xt,it.__webglTexture,Ft),n.bindFramebuffer(c.FRAMEBUFFER,null)}function Mn(Q,G,ut){if(c.bindRenderbuffer(c.RENDERBUFFER,Q),G.depthBuffer){let Et=G.depthTexture,xt=Et&&Et.isDepthTexture?Et.type:null,Ft=O(G.stencilBuffer,xt),Lt=G.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;Dt(G)?b.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,ge(G),Ft,G.width,G.height):ut?c.renderbufferStorageMultisample(c.RENDERBUFFER,ge(G),Ft,G.width,G.height):c.renderbufferStorage(c.RENDERBUFFER,Ft,G.width,G.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,Lt,c.RENDERBUFFER,Q)}else{let Et=G.textures;for(let xt=0;xt<Et.length;xt++){let Ft=Et[xt],Lt=m.convert(Ft.format,Ft.colorSpace),_t=m.convert(Ft.type),mt=K(Ft.internalFormat,Lt,_t,Ft.normalized,Ft.colorSpace);Dt(G)?b.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,ge(G),mt,G.width,G.height):ut?c.renderbufferStorageMultisample(c.RENDERBUFFER,ge(G),mt,G.width,G.height):c.renderbufferStorage(c.RENDERBUFFER,mt,G.width,G.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function Re(Q,G,ut){let Et=G.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(c.FRAMEBUFFER,Q),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=o.get(G.depthTexture);xt.__renderTarget=G;let Ft=Et?G.depthTexture.image[0]:G.depthTexture.image;(!xt.__webglTexture||Ft.width!==G.width||Ft.height!==G.height)&&(Ft.width=G.width,Ft.height=G.height,G.depthTexture.needsUpdate=!0),Et?Bt(G.depthTexture,0):Ut(G.depthTexture,0);let Lt=xt.__webglTexture,_t=ge(G),mt=Et?c.TEXTURE_CUBE_MAP_POSITIVE_X+ut:c.TEXTURE_2D,Pt=G.depthTexture.format===ni?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;if(G.depthTexture.format===Jn)Dt(G)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Pt,mt,Lt,0,_t):c.framebufferTexture2D(c.FRAMEBUFFER,Pt,mt,Lt,0);else if(G.depthTexture.format===ni)Dt(G)?b.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,Pt,mt,Lt,0,_t):c.framebufferTexture2D(c.FRAMEBUFFER,Pt,mt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(Q){let G=o.get(Q),ut=Q.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Q.depthTexture){let Et=Q.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),Et){let xt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,Et.removeEventListener("dispose",xt)};Et.addEventListener("dispose",xt),G.__depthDisposeCallback=xt}G.__boundDepthTexture=Et}if(Q.depthTexture&&!G.__autoAllocateDepthBuffer)if(ut)for(let Et=0;Et<6;Et++)Re(G.__webglFramebuffer[Et],Q,Et);else Q.texture.mipmaps.length>0?Re(G.__webglFramebuffer[0],Q,0):Re(G.__webglFramebuffer,Q,0);else if(ut){G.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(n.bindFramebuffer(c.FRAMEBUFFER,G.__webglFramebuffer[Et]),G.__webglDepthbuffer[Et]===void 0)G.__webglDepthbuffer[Et]=c.createRenderbuffer(),Mn(G.__webglDepthbuffer[Et],Q,!1);else{let xt=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Ft=G.__webglDepthbuffer[Et];c.bindRenderbuffer(c.RENDERBUFFER,Ft),c.framebufferRenderbuffer(c.FRAMEBUFFER,xt,c.RENDERBUFFER,Ft)}}else if(Q.texture.mipmaps.length>0?n.bindFramebuffer(c.FRAMEBUFFER,G.__webglFramebuffer[0]):n.bindFramebuffer(c.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=c.createRenderbuffer(),Mn(G.__webglDepthbuffer,Q,!1);else{let xt=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Ft=G.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,Ft),c.framebufferRenderbuffer(c.FRAMEBUFFER,xt,c.RENDERBUFFER,Ft)}n.bindFramebuffer(c.FRAMEBUFFER,null)}function Xe(Q,G,ut){let Et=o.get(Q);G!==void 0&&be(Et.__webglFramebuffer,Q,Q.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),ut!==void 0&&ln(Q)}function en(Q){let G=Q.texture,ut=o.get(Q),Et=o.get(G);Q.addEventListener("dispose",$),ht(Q);let xt=Q.textures,Ft=Q.isWebGLCubeRenderTarget===!0,Lt=xt.length>1;if(Lt||(Et.__webglTexture===void 0&&(Et.__webglTexture=c.createTexture()),Et.__version=G.version,x.memory.textures++),Ft){ut.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(G.mipmaps.length>0){ut.__webglFramebuffer[_t]=[];for(let mt=0;mt<G.mipmaps.length;mt++)ut.__webglFramebuffer[_t][mt]=c.createFramebuffer()}else ut.__webglFramebuffer[_t]=c.createFramebuffer()}else{if(G.mipmaps.length>0){ut.__webglFramebuffer=[];for(let _t=0;_t<G.mipmaps.length;_t++)ut.__webglFramebuffer[_t]=c.createFramebuffer()}else ut.__webglFramebuffer=c.createFramebuffer();if(Lt)for(let _t=0,mt=xt.length;_t<mt;_t++){let Pt=o.get(xt[_t]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=c.createTexture(),x.memory.textures++)}if(Q.samples>0&&Dt(Q)===!1){ut.__webglMultisampledFramebuffer=c.createFramebuffer(),ut.__webglColorRenderbuffer=[],n.bindFramebuffer(c.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let _t=0;_t<xt.length;_t++){let mt=xt[_t];ut.__webglColorRenderbuffer[_t]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,ut.__webglColorRenderbuffer[_t]);let Pt=m.convert(mt.format,mt.colorSpace),it=m.convert(mt.type),yt=K(mt.internalFormat,Pt,it,mt.normalized,mt.colorSpace,Q.isXRRenderTarget===!0),pt=ge(Q);c.renderbufferStorageMultisample(c.RENDERBUFFER,pt,yt,Q.width,Q.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+_t,c.RENDERBUFFER,ut.__webglColorRenderbuffer[_t])}c.bindRenderbuffer(c.RENDERBUFFER,null),Q.depthBuffer&&(ut.__webglDepthRenderbuffer=c.createRenderbuffer(),Mn(ut.__webglDepthRenderbuffer,Q,!0)),n.bindFramebuffer(c.FRAMEBUFFER,null)}}if(Ft){n.bindTexture(c.TEXTURE_CUBE_MAP,Et.__webglTexture),de(c.TEXTURE_CUBE_MAP,G);for(let _t=0;_t<6;_t++)if(G.mipmaps.length>0)for(let mt=0;mt<G.mipmaps.length;mt++)be(ut.__webglFramebuffer[_t][mt],Q,G,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+_t,mt);else be(ut.__webglFramebuffer[_t],Q,G,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);W(G)?J(c.TEXTURE_CUBE_MAP):G.mipmaps.length>0&&c.texParameteri(c.TEXTURE_CUBE_MAP,c.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),n.unbindTexture()}else if(Lt){for(let _t=0,mt=xt.length;_t<mt;_t++){let Pt=xt[_t],it=o.get(Pt),yt=c.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(yt=Q.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),n.bindTexture(yt,it.__webglTexture),de(yt,Pt),be(ut.__webglFramebuffer,Q,Pt,c.COLOR_ATTACHMENT0+_t,yt,0),W(Pt)&&J(yt)}n.unbindTexture()}else{let _t=c.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(_t=Q.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),n.bindTexture(_t,Et.__webglTexture),de(_t,G),G.mipmaps.length>0)for(let mt=0;mt<G.mipmaps.length;mt++)be(ut.__webglFramebuffer[mt],Q,G,c.COLOR_ATTACHMENT0,_t,mt);else be(ut.__webglFramebuffer,Q,G,c.COLOR_ATTACHMENT0,_t,0);W(G)?J(_t):G.mipmaps.length>0&&c.texParameteri(_t,c.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),n.unbindTexture()}Q.depthBuffer&&ln(Q)}function ot(Q){let G=Q.textures;for(let ut=0,Et=G.length;ut<Et;ut++){let xt=G[ut];if(W(xt)&&xt.mipmapsAutoUpdate===!0){let Ft=nt(Q),Lt=o.get(xt).__webglTexture;n.bindTexture(Ft,Lt),J(Ft),n.unbindTexture()}}}let Ze=[];function ve(Q){if(Q.samples>0){if(Dt(Q)===!1){let G=Q.textures,ut=Q.width,Et=Q.height,xt=c.COLOR_BUFFER_BIT,Ft=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,Lt=o.get(Q),_t=G.length>1;if(_t)for(let Pt=0;Pt<G.length;Pt++)n.bindFramebuffer(c.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Pt,c.RENDERBUFFER,null),n.bindFramebuffer(c.FRAMEBUFFER,Lt.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+Pt,c.TEXTURE_2D,null,0);n.bindFramebuffer(c.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?n.bindFramebuffer(c.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):n.bindFramebuffer(c.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<G.length;Pt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(xt|=c.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(xt|=c.STENCIL_BUFFER_BIT)),_t){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let it=o.get(G[Pt]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,it,0)}c.blitFramebuffer(0,0,ut,Et,0,0,ut,Et,xt,c.NEAREST),T===!0&&(Ze.length=0,Ze.push(c.COLOR_ATTACHMENT0+Pt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&Ze.push(Ft),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,Ze))}if(n.bindFramebuffer(c.READ_FRAMEBUFFER,null),n.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),_t)for(let Pt=0;Pt<G.length;Pt++){n.bindFramebuffer(c.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Pt,c.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let it=o.get(G[Pt]).__webglTexture;n.bindFramebuffer(c.FRAMEBUFFER,Lt.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+Pt,c.TEXTURE_2D,it,0)}n.bindFramebuffer(c.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&T){let G=Q.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[G])}}}function ge(Q){return Math.min(u.maxSamples,Q.samples)}function Dt(Q){let G=o.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function Ce(Q){let G=x.render.frame;P.get(Q)!==G&&(P.set(Q,G),Q.update())}function $t(Q,G){let ut=Q.colorSpace,Et=Q.format,xt=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||ut!==Is&&ut!==ii&&(ce.getTransfer(ut)===me?(Et!==Pn||xt!==un)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",ut)),G}function qt(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(E.width=Q.naturalWidth||Q.width,E.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(E.width=Q.displayWidth,E.height=Q.displayHeight):(E.width=Q.width,E.height=Q.height),E}this.allocateTextureUnit=ne,this.resetTextureUnits=bt,this.getTextureUnits=At,this.setTextureUnits=Ht,this.setTexture2D=Ut,this.setTexture2DArray=R,this.setTexture3D=Rt,this.setTextureCube=Bt,this.rebindTextures=Xe,this.setupRenderTarget=en,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Dt,this.dispose=gt}function c1(c,t){function n(o,u=ii){let m,x=ce.getTransfer(u);if(o===un)return c.UNSIGNED_BYTE;if(o===Aa)return c.UNSIGNED_SHORT_4_4_4_4;if(o===Ea)return c.UNSIGNED_SHORT_5_5_5_1;if(o===s0)return c.UNSIGNED_INT_5_9_9_9_REV;if(o===r0)return c.UNSIGNED_INT_10F_11F_11F_REV;if(o===n0)return c.BYTE;if(o===i0)return c.SHORT;if(o===fs)return c.UNSIGNED_SHORT;if(o===ba)return c.INT;if(o===Cn)return c.UNSIGNED_INT;if(o===vn)return c.FLOAT;if(o===Oe)return c.HALF_FLOAT;if(o===a0)return c.ALPHA;if(o===o0)return c.RGB;if(o===Pn)return c.RGBA;if(o===Jn)return c.DEPTH_COMPONENT;if(o===ni)return c.DEPTH_STENCIL;if(o===Ta)return c.RED;if(o===wa)return c.RED_INTEGER;if(o===_i)return c.RG;if(o===Ra)return c.RG_INTEGER;if(o===Ca)return c.RGBA_INTEGER;if(o===sr||o===rr||o===ar||o===or)if(x===me)if(m=t.get("WEBGL_compressed_texture_s3tc_srgb"),m!==null){if(o===sr)return m.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===rr)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===ar)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===or)return m.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(m=t.get("WEBGL_compressed_texture_s3tc"),m!==null){if(o===sr)return m.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===rr)return m.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===ar)return m.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===or)return m.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Pa||o===Ia||o===Fa||o===ka)if(m=t.get("WEBGL_compressed_texture_pvrtc"),m!==null){if(o===Pa)return m.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===Ia)return m.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Fa)return m.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===ka)return m.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===La||o===Na||o===Da||o===Ua||o===Oa||o===lr||o===Ba)if(m=t.get("WEBGL_compressed_texture_etc"),m!==null){if(o===La||o===Na)return x===me?m.COMPRESSED_SRGB8_ETC2:m.COMPRESSED_RGB8_ETC2;if(o===Da)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:m.COMPRESSED_RGBA8_ETC2_EAC;if(o===Ua)return m.COMPRESSED_R11_EAC;if(o===Oa)return m.COMPRESSED_SIGNED_R11_EAC;if(o===lr)return m.COMPRESSED_RG11_EAC;if(o===Ba)return m.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===za||o===Ga||o===Va||o===Ha||o===qa||o===Wa||o===Xa||o===Ya||o===Za||o===Qa||o===Ja||o===$a||o===Ka||o===ja)if(m=t.get("WEBGL_compressed_texture_astc"),m!==null){if(o===za)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:m.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===Ga)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:m.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Va)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:m.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===Ha)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:m.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===qa)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:m.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Wa)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:m.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Xa)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:m.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Ya)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:m.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Za)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:m.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===Qa)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:m.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===Ja)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:m.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===$a)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:m.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Ka)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:m.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===ja)return x===me?m.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:m.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===to||o===eo||o===no)if(m=t.get("EXT_texture_compression_bptc"),m!==null){if(o===to)return x===me?m.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:m.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===eo)return m.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===no)return m.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===io||o===so||o===cr||o===ro)if(m=t.get("EXT_texture_compression_rgtc"),m!==null){if(o===io)return m.COMPRESSED_RED_RGTC1_EXT;if(o===so)return m.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===cr)return m.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===ro)return m.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===ki?c.UNSIGNED_INT_24_8:c[o]!==void 0?c[o]:null}return{convert:n}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let o=new Ws(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,o=new Le({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ke(new On(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},P0=class extends Ln{constructor(t,n){super();let o=this,u=null,m=1,x=null,b="local-floor",T=1,E=null,P=null,U=null,I=null,L=null,H=null,Y=typeof XRWebGLBinding<"u",D=new C0,k={},V=n.getContextAttributes(),W=null,J=null,nt=[],K=[],O=new Kt,Z=null,ht=null,at=new sn;at.viewport=new Ee;let z=new sn;z.viewport=new Ee;let $=[at,z],C=new xa,j=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(vt){let Ut=nt[vt];return Ut===void 0&&(Ut=new es,nt[vt]=Ut),Ut.getTargetRaySpace()},this.getControllerGrip=function(vt){let Ut=nt[vt];return Ut===void 0&&(Ut=new es,nt[vt]=Ut),Ut.getGripSpace()},this.getHand=function(vt){let Ut=nt[vt];return Ut===void 0&&(Ut=new es,nt[vt]=Ut),Ut.getHandSpace()};function ft(vt){let Ut=K.indexOf(vt.inputSource);if(Ut===-1)return;let R=nt[Ut];R!==void 0&&(R.update(vt.inputSource,vt.frame,E||x),R.dispatchEvent({type:vt.type,data:vt.inputSource}))}function et(){u.removeEventListener("select",ft),u.removeEventListener("selectstart",ft),u.removeEventListener("selectend",ft),u.removeEventListener("squeeze",ft),u.removeEventListener("squeezestart",ft),u.removeEventListener("squeezeend",ft),u.removeEventListener("end",et),u.removeEventListener("inputsourceschange",Tt);for(let vt=0;vt<nt.length;vt++){let Ut=K[vt];Ut!==null&&(K[vt]=null,nt[vt].disconnect(Ut))}j=null,gt=null,D.reset();for(let vt in k)delete k[vt];if(t.setRenderTarget(W),L=null,I=null,U=null,u=null,J=null,ne.stop(),o.isPresenting=!1,t.setPixelRatio(Z),t.setSize(O.width,O.height,!1),ht!==null){let vt=ht.camera;vt.fov=ht.fov,vt.zoom=ht.zoom,vt.updateProjectionMatrix(),ht=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(vt){m=vt,o.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(vt){b=vt,o.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||x},this.setReferenceSpace=function(vt){E=vt},this.getBaseLayer=function(){return I!==null?I:L},this.getBinding=function(){return U===null&&Y&&(U=new XRWebGLBinding(u,n)),U},this.getFrame=function(){return H},this.getSession=function(){return u},this.setSession=async function(vt){if(u=vt,u!==null){if(W=t.getRenderTarget(),u.addEventListener("select",ft),u.addEventListener("selectstart",ft),u.addEventListener("selectend",ft),u.addEventListener("squeeze",ft),u.addEventListener("squeezestart",ft),u.addEventListener("squeezeend",ft),u.addEventListener("end",et),u.addEventListener("inputsourceschange",Tt),V.xrCompatible!==!0&&await n.makeXRCompatible(),Z=t.getPixelRatio(),t.getSize(O),Y&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,Rt=null,Bt=null;V.depth&&(Bt=V.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,R=V.stencil?ni:Jn,Rt=V.stencil?ki:Cn);let lt={colorFormat:n.RGBA8,depthFormat:Bt,scaleFactor:m};U=this.getBinding(),I=U.createProjectionLayer(lt),u.updateRenderState({layers:[I]}),t.setPixelRatio(1),t.setSize(I.textureWidth,I.textureHeight,!1),J=new Ie(I.textureWidth,I.textureHeight,{format:Pn,type:un,depthTexture:new jn(I.textureWidth,I.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:V.stencil,colorSpace:t.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:I.ignoreDepthValues===!1,resolveStencilBuffer:I.ignoreDepthValues===!1,storeMultisampledDepthBuffer:I.ignoreDepthValues===!1,storeMultisampledStencilBuffer:I.ignoreDepthValues===!1})}else{let R={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:m};L=new XRWebGLLayer(u,n,R),u.updateRenderState({baseLayer:L}),t.setPixelRatio(1),t.setSize(L.framebufferWidth,L.framebufferHeight,!1),J=new Ie(L.framebufferWidth,L.framebufferHeight,{format:Pn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:V.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1,storeMultisampledDepthBuffer:L.ignoreDepthValues===!1,storeMultisampledStencilBuffer:L.ignoreDepthValues===!1})}J.isXRRenderTarget=!0,this.setFoveation(T),E=null,x=await u.requestReferenceSpace(b),ne.setContext(u),ne.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function Tt(vt){for(let Ut=0;Ut<vt.removed.length;Ut++){let R=vt.removed[Ut],Rt=K.indexOf(R);Rt>=0&&(K[Rt]=null,nt[Rt].disconnect(R))}for(let Ut=0;Ut<vt.added.length;Ut++){let R=vt.added[Ut],Rt=K.indexOf(R);if(Rt===-1){for(let lt=0;lt<nt.length;lt++)if(lt>=K.length){K.push(R),Rt=lt;break}else if(K[lt]===null){K[lt]=R,Rt=lt;break}if(Rt===-1)break}let Bt=nt[Rt];Bt&&Bt.connect(R)}}function Mt(vt,Ut){Ut===null?vt.matrixWorld.copy(vt.matrix):vt.matrixWorld.multiplyMatrices(Ut.matrixWorld,vt.matrix),vt.matrixWorldInverse.copy(vt.matrixWorld).invert()}this.updateCamera=function(vt){if(u===null)return;let Ut=vt.near,R=vt.far;D.texture!==null&&(D.depthNear>0&&(Ut=D.depthNear),D.depthFar>0&&(R=D.depthFar)),C.near=z.near=at.near=Ut,C.far=z.far=at.far=R,(j!==C.near||gt!==C.far)&&(u.updateRenderState({depthNear:C.near,depthFar:C.far}),j=C.near,gt=C.far),C.layers.mask=vt.layers.mask|6,at.layers.mask=C.layers.mask&-5,z.layers.mask=C.layers.mask&-3;let Rt=vt.parent,Bt=C.cameras;Mt(C,Rt);for(let lt=0;lt<Bt.length;lt++)Mt(Bt[lt],Rt);C.projectionMatrix.copy(at.projectionMatrix),C.projectionMatrixInverse.copy(at.projectionMatrixInverse),ht===null&&vt.isPerspectiveCamera&&(ht={camera:vt,fov:vt.fov,zoom:vt.zoom}),bt(vt,C,Rt)};function bt(vt,Ut,R){R===null?vt.matrix.copy(Ut.matrixWorld):(vt.matrix.copy(R.matrixWorld),vt.matrix.invert(),vt.matrix.multiply(Ut.matrixWorld)),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.updateMatrixWorld(!0),vt.projectionMatrix.copy(Ut.projectionMatrix),vt.projectionMatrixInverse.copy(Ut.projectionMatrixInverse),vt.isPerspectiveCamera&&(vt.fov=ji*2*Math.atan(1/vt.projectionMatrix.elements[5]),vt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(I===null&&L===null))return T},this.setFoveation=function(vt){T=vt,I!==null&&(I.fixedFoveation=vt),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=vt)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(C)},this.getCameraTexture=function(vt){return k[vt]};let At=null;function Ht(vt,Ut){if(P=Ut.getViewerPose(E||x),H=Ut,P!==null){let R=P.views;L!==null&&(t.setRenderTargetFramebuffer(J,L.framebuffer),t.setRenderTarget(J));let Rt=!1;R.length!==C.cameras.length&&(C.cameras.length=0,Rt=!0);for(let Yt=0;Yt<R.length;Yt++){let de=R[Yt],xe=null;if(L!==null)xe=L.getViewport(de);else{let De=U.getViewSubImage(I,de);xe=De.viewport,Yt===0&&(t.setRenderTargetTextures(J,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(J))}let se=$[Yt];se===void 0&&(se=new sn,se.layers.enable(Yt),se.viewport=new Ee,$[Yt]=se),se.matrix.fromArray(de.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(de.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(xe.x,xe.y,xe.width,xe.height),Yt===0&&(C.matrix.copy(se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Rt===!0&&C.cameras.push(se)}let Bt=u.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&Y){U=o.getBinding();let Yt=U.getDepthInformation(R[0]);Yt&&Yt.isValid&&Yt.texture&&D.init(Yt,u.renderState)}if(Bt&&Bt.includes("camera-access")&&Y){t.state.unbindTexture(),U=o.getBinding();for(let Yt=0;Yt<R.length;Yt++){let de=R[Yt].camera;if(de){let xe=k[de];xe||(xe=new Ws,k[de]=xe);let se=U.getCameraImage(de);xe.sourceTexture=se}}}}for(let R=0;R<nt.length;R++){let Rt=K[R],Bt=nt[R];Rt!==null&&Bt!==void 0&&Bt.update(Rt,Ut,E||x)}At&&At(vt,Ut),Ut.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:Ut}),H=null}let ne=new yc;ne.setAnimationLoop(Ht),this.setAnimationLoop=function(vt){At=vt},this.dispose=function(){}}},f1=new ye,Pc=new ie;Pc.set(-1,0,0,0,1,0,0,0,1);function d1(c,t){function n(D,k){D.matrixAutoUpdate===!0&&D.updateMatrix(),k.value.copy(D.matrix)}function o(D,k){k.color.getRGB(D.fogColor.value,M0(c)),k.isFog?(D.fogNear.value=k.near,D.fogFar.value=k.far):k.isFogExp2&&(D.fogDensity.value=k.density)}function u(D,k,V,W,J){k.isNodeMaterial?k.uniformsNeedUpdate=!1:k.isMeshBasicMaterial?m(D,k):k.isMeshLambertMaterial?(m(D,k),k.envMap&&(D.envMapIntensity.value=k.envMapIntensity)):k.isMeshToonMaterial?(m(D,k),U(D,k)):k.isMeshPhongMaterial?(m(D,k),P(D,k),k.envMap&&(D.envMapIntensity.value=k.envMapIntensity)):k.isMeshStandardMaterial?(m(D,k),I(D,k),k.isMeshPhysicalMaterial&&L(D,k,J)):k.isMeshMatcapMaterial?(m(D,k),H(D,k)):k.isMeshDepthMaterial?m(D,k):k.isMeshDistanceMaterial?(m(D,k),Y(D,k)):k.isMeshNormalMaterial?m(D,k):k.isLineBasicMaterial?(x(D,k),k.isLineDashedMaterial&&b(D,k)):k.isPointsMaterial?T(D,k,V,W):k.isSpriteMaterial?E(D,k):k.isShadowMaterial?(D.color.value.copy(k.color),D.opacity.value=k.opacity):k.isShaderMaterial&&(k.uniformsNeedUpdate=!1)}function m(D,k){D.opacity.value=k.opacity,k.color&&D.diffuse.value.copy(k.color),k.emissive&&D.emissive.value.copy(k.emissive).multiplyScalar(k.emissiveIntensity),k.map&&(D.map.value=k.map,n(k.map,D.mapTransform)),k.alphaMap&&(D.alphaMap.value=k.alphaMap,n(k.alphaMap,D.alphaMapTransform)),k.bumpMap&&(D.bumpMap.value=k.bumpMap,n(k.bumpMap,D.bumpMapTransform),D.bumpScale.value=k.bumpScale,k.side===on&&(D.bumpScale.value*=-1)),k.normalMap&&(D.normalMap.value=k.normalMap,n(k.normalMap,D.normalMapTransform),D.normalScale.value.copy(k.normalScale),k.side===on&&D.normalScale.value.negate()),k.displacementMap&&(D.displacementMap.value=k.displacementMap,n(k.displacementMap,D.displacementMapTransform),D.displacementScale.value=k.displacementScale,D.displacementBias.value=k.displacementBias),k.emissiveMap&&(D.emissiveMap.value=k.emissiveMap,n(k.emissiveMap,D.emissiveMapTransform)),k.specularMap&&(D.specularMap.value=k.specularMap,n(k.specularMap,D.specularMapTransform)),k.alphaTest>0&&(D.alphaTest.value=k.alphaTest);let V=t.get(k),W=V.envMap,J=V.envMapRotation;W&&(D.envMap.value=W,D.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(J)).transpose(),W.isCubeTexture&&W.isRenderTargetTexture===!1&&D.envMapRotation.value.premultiply(Pc),D.reflectivity.value=k.reflectivity,D.ior.value=k.ior,D.refractionRatio.value=k.refractionRatio),k.lightMap&&(D.lightMap.value=k.lightMap,D.lightMapIntensity.value=k.lightMapIntensity,n(k.lightMap,D.lightMapTransform)),k.aoMap&&(D.aoMap.value=k.aoMap,D.aoMapIntensity.value=k.aoMapIntensity,n(k.aoMap,D.aoMapTransform))}function x(D,k){D.diffuse.value.copy(k.color),D.opacity.value=k.opacity,k.map&&(D.map.value=k.map,n(k.map,D.mapTransform))}function b(D,k){D.dashSize.value=k.dashSize,D.totalSize.value=k.dashSize+k.gapSize,D.scale.value=k.scale}function T(D,k,V,W){D.diffuse.value.copy(k.color),D.opacity.value=k.opacity,D.size.value=k.size*V,D.scale.value=W*.5,k.map&&(D.map.value=k.map,n(k.map,D.uvTransform)),k.alphaMap&&(D.alphaMap.value=k.alphaMap,n(k.alphaMap,D.alphaMapTransform)),k.alphaTest>0&&(D.alphaTest.value=k.alphaTest)}function E(D,k){D.diffuse.value.copy(k.color),D.opacity.value=k.opacity,D.rotation.value=k.rotation,k.map&&(D.map.value=k.map,n(k.map,D.mapTransform)),k.alphaMap&&(D.alphaMap.value=k.alphaMap,n(k.alphaMap,D.alphaMapTransform)),k.alphaTest>0&&(D.alphaTest.value=k.alphaTest)}function P(D,k){D.specular.value.copy(k.specular),D.shininess.value=Math.max(k.shininess,1e-4)}function U(D,k){k.gradientMap&&(D.gradientMap.value=k.gradientMap)}function I(D,k){D.metalness.value=k.metalness,k.metalnessMap&&(D.metalnessMap.value=k.metalnessMap,n(k.metalnessMap,D.metalnessMapTransform)),D.roughness.value=k.roughness,k.roughnessMap&&(D.roughnessMap.value=k.roughnessMap,n(k.roughnessMap,D.roughnessMapTransform)),k.envMap&&(D.envMapIntensity.value=k.envMapIntensity)}function L(D,k,V){D.ior.value=k.ior,k.diffuseRoughness>0&&(D.diffuseRoughness.value=k.diffuseRoughness,k.diffuseRoughnessMap&&(D.diffuseRoughnessMap.value=k.diffuseRoughnessMap,n(k.diffuseRoughnessMap,D.diffuseRoughnessMapTransform))),k.sheen>0&&(D.sheenColor.value.copy(k.sheenColor).multiplyScalar(k.sheen),D.sheenRoughness.value=k.sheenRoughness,k.sheenColorMap&&(D.sheenColorMap.value=k.sheenColorMap,n(k.sheenColorMap,D.sheenColorMapTransform)),k.sheenRoughnessMap&&(D.sheenRoughnessMap.value=k.sheenRoughnessMap,n(k.sheenRoughnessMap,D.sheenRoughnessMapTransform))),k.clearcoat>0&&(D.clearcoat.value=k.clearcoat,D.clearcoatRoughness.value=k.clearcoatRoughness,k.clearcoatMap&&(D.clearcoatMap.value=k.clearcoatMap,n(k.clearcoatMap,D.clearcoatMapTransform)),k.clearcoatRoughnessMap&&(D.clearcoatRoughnessMap.value=k.clearcoatRoughnessMap,n(k.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform)),k.clearcoatNormalMap&&(D.clearcoatNormalMap.value=k.clearcoatNormalMap,n(k.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(k.clearcoatNormalScale),k.side===on&&D.clearcoatNormalScale.value.negate())),k.dispersion>0&&(D.dispersion.value=k.dispersion),k.retroreflectivity>0&&(D.retroreflectivity.value=k.retroreflectivity),k.iridescence>0&&(D.iridescence.value=k.iridescence,D.iridescenceIOR.value=k.iridescenceIOR,D.iridescenceThicknessMinimum.value=k.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=k.iridescenceThicknessMaximum,k.iridescenceMap&&(D.iridescenceMap.value=k.iridescenceMap,n(k.iridescenceMap,D.iridescenceMapTransform)),k.iridescenceThicknessMap&&(D.iridescenceThicknessMap.value=k.iridescenceThicknessMap,n(k.iridescenceThicknessMap,D.iridescenceThicknessMapTransform))),k.transmission>0&&(D.transmission.value=k.transmission,D.transmissionSamplerMap.value=V.texture,D.transmissionSamplerSize.value.set(V.width,V.height),k.transmissionMap&&(D.transmissionMap.value=k.transmissionMap,n(k.transmissionMap,D.transmissionMapTransform)),D.thickness.value=k.thickness,k.thicknessMap&&(D.thicknessMap.value=k.thicknessMap,n(k.thicknessMap,D.thicknessMapTransform)),D.attenuationDistance.value=k.attenuationDistance,D.attenuationColor.value.copy(k.attenuationColor)),k.anisotropy>0&&(D.anisotropyVector.value.set(k.anisotropy*Math.cos(k.anisotropyRotation),k.anisotropy*Math.sin(k.anisotropyRotation)),k.anisotropyMap&&(D.anisotropyMap.value=k.anisotropyMap,n(k.anisotropyMap,D.anisotropyMapTransform))),D.specularIntensity.value=k.specularIntensity,D.specularColor.value.copy(k.specularColor),k.specularColorMap&&(D.specularColorMap.value=k.specularColorMap,n(k.specularColorMap,D.specularColorMapTransform)),k.specularIntensityMap&&(D.specularIntensityMap.value=k.specularIntensityMap,n(k.specularIntensityMap,D.specularIntensityMapTransform))}function H(D,k){k.matcap&&(D.matcap.value=k.matcap)}function Y(D,k){let V=t.get(k).light;D.referencePosition.value.setFromMatrixPosition(V.matrixWorld),D.nearDistance.value=V.shadow.camera.near,D.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:u}}function p1(c,t,n,o){let u={},m={};function x(V,W){let J=W.program;o.uniformBlockBinding(V,J,u[V.id])}function b(V,W){let J=u[V.id];J===void 0&&(H(V),J=T(V),u[V.id]=J,V.addEventListener("dispose",D));let nt=W.program;o.updateUBOMapping(V,nt);let K=t.render.frame;m[V.id]!==K&&(E(V),m[V.id]=K)}function T(V){let W=c.createBuffer(),J=V.__size,nt=V.usage;return c.bindBuffer(c.UNIFORM_BUFFER,W),c.bufferData(c.UNIFORM_BUFFER,J,nt),c.bindBuffer(c.UNIFORM_BUFFER,null),W}function E(V){let W=u[V.id],J=V.uniforms,nt=V.__cache;c.bindBuffer(c.UNIFORM_BUFFER,W);for(let K=0,O=J.length;K<O;K++){let Z=J[K];if(Array.isArray(Z))for(let ht=0,at=Z.length;ht<at;ht++)P(Z[ht],K,ht,nt);else P(Z,K,0,nt)}c.bindBuffer(c.UNIFORM_BUFFER,null)}function P(V,W,J,nt){if(I(V,W,J,nt)===!0){let K=V.__offset,O=V.value;if(Array.isArray(O)){let Z=0;for(let ht=0;ht<O.length;ht++){let at=O[ht],z=Y(at,!0);U(at,V.__data,Z),Z+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else U(O,V.__data,0);c.bufferSubData(c.UNIFORM_BUFFER,K,V.__data)}}function U(V,W,J){typeof V=="number"||typeof V=="boolean"?W[J]=V:V.isMatrix3?(W[J]=V.elements[0],W[J+1]=V.elements[1],W[J+2]=V.elements[2],W[J+3]=0,W[J+4]=V.elements[3],W[J+5]=V.elements[4],W[J+6]=V.elements[5],W[J+7]=0,W[J+8]=V.elements[6],W[J+9]=V.elements[7],W[J+10]=V.elements[8],W[J+11]=0):ArrayBuffer.isView(V)?W.set(V.subarray(0,W.length-J),J):V.toArray(W,J)}function I(V,W,J,nt){let K=V.value,O=W+"_"+J;if(Array.isArray(K)){nt[O]===void 0&&(nt[O]=[]);let Z=nt[O],ht=!1;for(let at=0;at<K.length;at++)L(K[at],Z,at)===!0&&(ht=!0);return ht}return L(K,nt,O)}function L(V,W,J){if(W[J]===void 0)return typeof V=="number"||typeof V=="boolean"?W[J]=V:ArrayBuffer.isView(V)?W[J]=V.slice():W[J]=V.clone(),!0;{let nt=W[J];if(typeof V=="number"||typeof V=="boolean"){if(nt!==V)return W[J]=V,!0}else{if(ArrayBuffer.isView(V))return!0;if(nt.equals(V)===!1)return nt.copy(V),!0}}return!1}function H(V){let W=V.uniforms,J=0,nt=16;for(let O=0,Z=W.length;O<Z;O++){let ht=Array.isArray(W[O])?W[O]:[W[O]];for(let at=0,z=ht.length;at<z;at++){let $=ht[at],C=Array.isArray($.value)?$.value:[$.value],j=Array.isArray(W[O])||Array.isArray($.value),gt=J;for(let et=0,Tt=C.length;et<Tt;et++){let Mt=C[et],bt=Y(Mt,j),At=J%nt,Ht=At%bt.boundary,ne=At+Ht;J+=Ht,ne!==0&&nt-ne<bt.storage&&(J+=nt-ne),et===0&&(gt=J),J+=bt.storage}let ft=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ft((J-gt)/Float32Array.BYTES_PER_ELEMENT),$.__offset=gt}}let K=J%nt;return K>0&&(J+=nt-K),V.__size=J,V.__cache={},this}function Y(V,W){let J={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(J.boundary=4,J.storage=4):V.isVector2?(J.boundary=8,J.storage=8):V.isVector3||V.isColor?(J.boundary=16,J.storage=12):V.isVector4?(J.boundary=16,J.storage=16):V.isMatrix3?(J.boundary=16,J.storage=48):V.isMatrix4?(J.boundary=16,J.storage=64):V.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(V)?(J.boundary=16,J.storage=V.byteLength):te("WebGLRenderer: Unsupported uniform value type.",V),W===!0&&(J.boundary=16,J.storage=Math.ceil(J.storage/16)*16),J}function D(V){let W=V.target;W.removeEventListener("dispose",D),c.deleteBuffer(u[W.id]),delete u[W.id],delete m[W.id]}function k(){for(let V in u)c.deleteBuffer(u[V]);u={},m={}}return{bind:x,update:b,dispose:k}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function g1(){return zn===null&&(zn=new zs(m1,16,16,_i,Oe),zn.name="DFG_LUT",zn.minFilter=rn,zn.magFilter=rn,zn.wrapS=kn,zn.wrapT=kn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var co=class{constructor(t={}){let{canvas:n=ql(),context:o=null,depth:u=!0,stencil:m=!1,alpha:x=!1,antialias:b=!1,premultipliedAlpha:T=!0,preserveDrawingBuffer:E=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:U=!1,reversedDepthBuffer:I=!1,outputBufferType:L=un}=t;this.isWebGLRenderer=!0;let H;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");H=o.getContextAttributes().alpha}else H=x;let Y=L,D=new Set([Ca,Ra,wa]),k=new Set([un,Cn,fs,ki,Aa,Ea]),V=new Uint32Array(4),W=new Int32Array(4),J={textures:[],min:[],max:[],resolution:[]},nt=null,K=null,O=[],Z=[],ht=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let at=this,z=!1,$=null,C=null,j=null,gt=null;this._outputColorSpace=Ke;let ft=0,et=0,Tt=null,Mt=-1,bt=null,At=new Ee,Ht=new Ee,ne=null,vt=new Qt(0),Ut=0,R=n.width,Rt=n.height,Bt=1,lt=null,Xt=null,Yt=new Ee(0,0,R,Rt),de=new Ee(0,0,R,Rt),xe=!1,se=new di,De=new ia,we=!1,We=!1,be=new ye,Mn=new ct,Re=new Ee,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function en(){return Tt===null?Bt:1}let ot=o;function Ze(v,w){return n.getContext(v,w)}let ve,ge,Dt,Ce,$t,qt,Q,G,ut,Et,xt,Ft,Lt,_t,mt,Pt,it,yt,pt,It,Ct,kt,Wt;try{let v={alpha:!0,depth:u,stencil:m,antialias:b,premultipliedAlpha:T,preserveDrawingBuffer:E,powerPreference:P,failIfMajorPerformanceCaveat:U};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Zt,!1),n.addEventListener("webglcontextrestored",Jt,!1),n.addEventListener("webglcontextcreationerror",Ot,!1),ot===null){let w="webgl2";if(ot=Ze(w,v),ot===null)throw Ze(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(v){throw n.removeEventListener("webglcontextlost",Zt,!1),n.removeEventListener("webglcontextrestored",Jt,!1),n.removeEventListener("webglcontextcreationerror",Ot,!1),ee("WebGLRenderer: "+v.message),v}function re(){ve=new wd(ot),ve.init(),Ct=new c1(ot,ve),ge=new gd(ot,ve,t,Ct),Dt=new o1(ot,ve),ge.reversedDepthBuffer&&I&&Dt.buffers.depth.setReversed(!0),C=ot.createFramebuffer(),j=ot.createFramebuffer(),gt=ot.createFramebuffer(),Ce=new Pd(ot),$t=new Yp,qt=new l1(ot,ve,Dt,$t,ge,Ct,Ce),Q=new Td(at),G=new Ih(ot),kt=new pd(ot,G),ut=new Rd(ot,G,Ce,kt),Et=new Fd(ot,ut,G,kt,Ce),yt=new Id(ot,ge,qt),mt=new Md($t),xt=new Xp(at,Q,ve,ge,kt,mt),Ft=new d1(at,$t),Lt=new Qp,_t=new e1(ve),it=new dd(at,Q,Dt,Et,H,T),Pt=new a1(at,Et,ge),Wt=new p1(ot,Ce,ge,Dt),pt=new md(ot,ve,Ce),It=new Cd(ot,ve,Ce),Ce.programs=xt.programs,at.capabilities=ge,at.extensions=ve,at.properties=$t,at.renderLists=Lt,at.shadowMap=Pt,at.state=Dt,at.info=Ce}Y!==un&&(ht=new Ld(Y,n.width,n.height,b,u,m));let wt=new P0(at,ot);this.xr=wt,this.getContext=function(){return ot},this.getContextAttributes=function(){return ot.getContextAttributes()},this.forceContextLoss=function(){let v=ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Bt},this.setPixelRatio=function(v){v!==void 0&&(Bt=v,this.setSize(R,Rt,!1))},this.getSize=function(v){return v.set(R,Rt)},this.setSize=function(v,w,N=!0){if(wt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}R=v,Rt=w,n.width=Math.floor(v*Bt),n.height=Math.floor(w*Bt),N===!0&&(n.style.width=v+"px",n.style.height=w+"px"),ht!==null&&ht.setSize(n.width,n.height),this.setViewport(0,0,v,w)},this.getDrawingBufferSize=function(v){return v.set(R*Bt,Rt*Bt).floor()},this.setDrawingBufferSize=function(v,w,N){R=v,Rt=w,Bt=N,n.width=Math.floor(v*N),n.height=Math.floor(w*N),this.setViewport(0,0,v,w)},this.setEffects=function(v){if(Y===un){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let w=0;w<v.length;w++)if(v[w].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ht.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(At)},this.getViewport=function(v){return v.copy(Yt)},this.setViewport=function(v,w,N,B){v.isVector4?Yt.set(v.x,v.y,v.z,v.w):Yt.set(v,w,N,B),Dt.viewport(At.copy(Yt).multiplyScalar(en()).round())},this.getScissor=function(v){return v.copy(de)},this.setScissor=function(v,w,N,B){v.isVector4?de.set(v.x,v.y,v.z,v.w):de.set(v,w,N,B),Dt.scissor(Ht.copy(de).multiplyScalar(en()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){Dt.setScissorTest(xe=v)},this.setOpaqueSort=function(v){lt=v},this.setTransparentSort=function(v){Xt=v},this.getClearColor=function(v){return v.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(v=!0,w=!0,N=!0){let B=0;if(v){let X=!1;if(Tt!==null){let tt=Tt.texture.format;X=D.has(tt)}if(X){let tt=Tt.texture.type,st=k.has(tt),rt=it.getClearColor(),dt=it.getClearAlpha(),St=rt.r,Nt=rt.g,jt=rt.b;st?(V[0]=St,V[1]=Nt,V[2]=jt,V[3]=dt,ot.clearBufferuiv(ot.COLOR,0,V)):(W[0]=St,W[1]=Nt,W[2]=jt,W[3]=dt,ot.clearBufferiv(ot.COLOR,0,W))}else B|=ot.COLOR_BUFFER_BIT}w&&(B|=ot.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(B|=ot.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&ot.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),$=v},this.dispose=function(){n.removeEventListener("webglcontextlost",Zt,!1),n.removeEventListener("webglcontextrestored",Jt,!1),n.removeEventListener("webglcontextcreationerror",Ot,!1),it.dispose(),Lt.dispose(),_t.dispose(),qt.dispose(),$t.dispose(),Q.dispose(),Et.dispose(),ut.dispose(),kt.dispose(),Wt.dispose(),xt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",ys),wt.removeEventListener("sessionend",M),y.stop()};function Zt(v){v.preventDefault(),f0("WebGLRenderer: Context Lost."),z=!0}function Jt(){f0("WebGLRenderer: Context Restored."),z=!1;let v=Ce.autoReset,w=Pt.enabled,N=Pt.autoUpdate,B=Pt.needsUpdate,X=Pt.type;re(),Ce.autoReset=v,Pt.enabled=w,Pt.autoUpdate=N,Pt.needsUpdate=B,Pt.type=X}function Ot(v){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ue(v){let w=v.target;w.removeEventListener("dispose",ue),pe(w)}function pe(v){_n(v),$t.remove(v)}function _n(v){let w=$t.get(v).programs;w!==void 0&&(w.forEach(function(N){xt.releaseProgram(N)}),v.isShaderMaterial&&xt.releaseShaderCache(v))}this.renderBufferDirect=function(v,w,N,B,X,tt){w===null&&(w=ln);let st=X.isMesh&&X.matrixWorld.determinantAffine()<0,rt=d(v,w,N,B,X);Dt.setMaterial(B,st);let dt=N.index,St=1;if(B.wireframe===!0){if(dt=ut.getWireframeAttribute(N),dt===void 0)return;St=2}let Nt=N.drawRange,jt=N.attributes.position,Gt=Nt.start*St,oe=(Nt.start+Nt.count)*St;tt!==null&&(Gt=Math.max(Gt,tt.start*St),oe=Math.min(oe,(tt.start+tt.count)*St)),dt!==null?(Gt=Math.max(Gt,0),oe=Math.min(oe,dt.count)):jt!=null&&(Gt=Math.max(Gt,0),oe=Math.min(oe,jt.count));let Se=oe-Gt;if(Se<0||Se===1/0)return;kt.setup(X,B,rt,N,dt);let ae,Me=pt;if(dt!==null&&(ae=G.get(dt),Me=It,Me.setIndex(ae)),X.isMesh)B.wireframe===!0?(Dt.setLineWidth(B.wireframeLinewidth*en()),Me.setMode(ot.LINES)):Me.setMode(ot.TRIANGLES);else if(X.isLine){let Ue=B.linewidth;Ue===void 0&&(Ue=1),Dt.setLineWidth(Ue*en()),X.isLineSegments?Me.setMode(ot.LINES):X.isLineLoop?Me.setMode(ot.LINE_LOOP):Me.setMode(ot.LINE_STRIP)}else X.isPoints?Me.setMode(ot.POINTS):X.isSprite&&Me.setMode(ot.TRIANGLES);if(X.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ue=X._multiDrawStarts,Vt=X._multiDrawCounts,nn=X._multiDrawCount,_e=dt?G.get(dt).bytesPerElement:1,vi=$t.get(B).currentProgram.getUniforms();for(let Qe=0;Qe<nn;Qe++)vi.setValue(ot,"_gl_DrawID",Qe),Me.render(Ue[Qe]/_e,Vt[Qe])}else if(X.isInstancedMesh)Me.renderInstances(Gt,Se,X.count);else if(N.isInstancedBufferGeometry){let Ue=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Vt=Math.min(N.instanceCount,Ue);Me.renderInstances(Gt,Se,Vt)}else Me.render(Gt,Se)};function In(v,w,N,B){$!==null&&v.isNodeMaterial&&$.setObject(B,v),we===!0&&mt.setState(v,N,!1),v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=on,v.needsUpdate=!0,r(v,w,B),v.side=Mi,v.needsUpdate=!0,r(v,w,B),v.side=hn):r(v,w,B)}this.compile=function(v,w,N=null){N===null&&(N=v),$!==null&&$.renderStart(v,w,N),K=_t.get(N),K.init(w),Z.push(K),N.traverseVisible(function(X){X.isLight&&X.layers.test(w.layers)&&(K.pushLight(X),X.castShadow&&K.pushShadow(X))}),v!==N&&v.traverseVisible(function(X){X.isLight&&X.layers.test(w.layers)&&(K.pushLight(X),X.castShadow&&K.pushShadow(X))}),K.setupLights(),$!==null&&$.updateLights(K.state.lightsArray),We=this.localClippingEnabled,we=mt.init(this.clippingPlanes,We),we===!0&&mt.setGlobalState(this.clippingPlanes,w),$!==null&&Pt.render(K.state.shadowsArray,N,w);let B=new Set;return v.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let tt=X.material;if(tt)if(Array.isArray(tt))for(let st=0;st<tt.length;st++){let rt=tt[st];In(rt,N,w,X),B.add(rt)}else In(tt,N,w,X),B.add(tt)}),K=Z.pop(),$!==null&&$.renderEnd(),B},this.compileAsync=function(v,w,N=null){let B=this.compile(v,w,N);return new Promise(X=>{function tt(){if(B.forEach(function(st){let dt=$t.get(st).currentProgram;(dt===void 0||dt.isReady())&&B.delete(st)}),B.size===0){X(v);return}setTimeout(tt,10)}ve.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ri=null;function yo(v){ri&&ri(v)}function ys(){y.stop()}function M(){y.start()}let y=new yc;y.setAnimationLoop(yo),typeof self<"u"&&y.setContext(self),this.setAnimationLoop=function(v){ri=v,wt.setAnimationLoop(v),v===null?y.stop():y.start()},wt.addEventListener("sessionstart",ys),wt.addEventListener("sessionend",M),this.render=function(v,w){if(w!==void 0&&w.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;$!==null&&$.renderStart(v,w);let N=wt.enabled===!0&&wt.isPresenting===!0,B=ht!==null&&(Tt===null||N)&&ht.begin(at,Tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(ht===null||ht.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(w),w=wt.getCamera()),v.isScene===!0&&v.onBeforeRender(at,v,w,Tt),K=_t.get(v,Z.length),K.init(w),K.state.textureUnits=qt.getTextureUnits(),Z.push(K),be.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?De.setFromArrayCamera(w):se.setFromProjectionMatrix(be,yn,w.reversedDepth),We=this.localClippingEnabled,we=mt.init(this.clippingPlanes,We),nt=Lt.get(v,O.length),nt.init(),O.push(nt),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let st=at.xr.getDepthSensingMesh();st!==null&&a(st,w,-1/0,at.sortObjects)}a(v,w,0,at.sortObjects),nt.finish(),$!==null&&$.updateLights(K.state.lightsArray),at.sortObjects===!0&&nt.sort(lt,Xt),Xe=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Xe&&it.addToRenderList(nt,v),this.info.autoReset===!0&&this.info.reset(),we===!0&&mt.beginShadows();let X=K.state.shadowsArray;if(Pt.render(X,v,w),we===!0&&mt.endShadows(),(B&&ht.hasRenderPass())===!1){let st=nt.opaque,rt=nt.transmissive;if(K.setupLights(),w.isArrayCamera){let dt=w.cameras;if(rt.length>0)for(let St=0,Nt=dt.length;St<Nt;St++){let jt=dt[St];g(st,rt,v,jt)}Xe&&it.render(v);for(let St=0,Nt=dt.length;St<Nt;St++){let jt=dt[St];_(nt,v,jt,jt.viewport)}}else rt.length>0&&g(st,rt,v,w),Xe&&it.render(v),_(nt,v,w)}Tt!==null&&et===0&&(qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt)),B&&ht.end(at),v.isScene===!0&&v.onAfterRender(at,v,w),kt.resetDefaultState(),Mt=-1,bt=null,Z.pop(),Z.length>0?(K=Z[Z.length-1],qt.setTextureUnits(K.state.textureUnits),we===!0&&mt.setGlobalState(at.clippingPlanes,K.state.camera)):K=null,O.pop(),O.length>0?nt=O[O.length-1]:nt=null,$!==null&&$.renderEnd()};function a(v,w,N,B){if(v.visible===!1)return;if(v.layers.test(w.layers)){if(v.isGroup)N=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(w);else if(v.isLight)K.pushLight(v),v.castShadow&&K.pushShadow(v);else if(v.isSprite){let st=w.isArrayCamera?De:se;if(!v.frustumCulled||v.intersectsFrustum(st)){B&&Re.setFromMatrixPosition(v.matrixWorld).applyMatrix4(be);let rt=Et.update(v),dt=v.material;dt.visible&&nt.push(v,rt,dt,N,Re.z,null,w)}}else if(v.isMesh||v.isLine||v.isPoints){let st=w.isArrayCamera?De:se;if(!v.frustumCulled||v.intersectsFrustum(st)){let rt=Et.update(v),dt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Re.copy(v.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Re.copy(rt.boundingSphere.center)),Re.applyMatrix4(v.matrixWorld).applyMatrix4(be)),Array.isArray(dt)){let St=rt.groups;for(let Nt=0,jt=St.length;Nt<jt;Nt++){let Gt=St[Nt],oe=dt[Gt.materialIndex];oe&&oe.visible&&nt.push(v,rt,oe,N,Re.z,Gt,w)}}else dt.visible&&nt.push(v,rt,dt,N,Re.z,null,w)}}}let tt=v.children;for(let st=0,rt=tt.length;st<rt;st++)a(tt[st],w,N,B)}function _(v,w,N,B){let{opaque:X,transmissive:tt,transparent:st}=v;K.setupLightsView(N),we===!0&&mt.setGlobalState(at.clippingPlanes,N),B&&Dt.viewport(At.copy(B)),X.length>0&&i(X,w,N),tt.length>0&&i(tt,w,N),st.length>0&&i(st,w,N),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function g(v,w,N,B){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(K.state.transmissionRenderTarget[B.id]===void 0){let Gt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");K.state.transmissionRenderTarget[B.id]=new Ie(1,1,{generateMipmaps:!0,type:Gt?Oe:un,minFilter:ei,samples:Math.max(4,ge.samples),stencilBuffer:m,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let tt=K.state.transmissionRenderTarget[B.id],st=B.viewport||At;tt.setSize(st.z*at.transmissionResolutionScale,st.w*at.transmissionResolutionScale);let rt=at.getRenderTarget(),dt=at.getActiveCubeFace(),St=at.getActiveMipmapLevel();at.setRenderTarget(tt),at.getClearColor(vt),Ut=at.getClearAlpha(),Ut<1&&at.setClearColor(16777215,.5),at.clear(),Xe&&it.render(N);let Nt=at.toneMapping;at.toneMapping=Bn;let jt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),K.setupLightsView(B),we===!0&&mt.setGlobalState(at.clippingPlanes,B),i(v,N,B),qt.updateMultisampleRenderTarget(tt),qt.updateRenderTargetMipmap(tt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let oe=0,Se=w.length;oe<Se;oe++){let ae=w[oe],{object:Me,geometry:Ue,material:Vt,group:nn}=ae;if(Vt.side===hn&&Me.layers.test(B.layers)){let _e=Vt.side;Vt.side=on,Vt.needsUpdate=!0,s(Me,N,B,Ue,Vt,nn),Vt.side=_e,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(qt.updateMultisampleRenderTarget(tt),qt.updateRenderTargetMipmap(tt))}at.setRenderTarget(rt,dt,St),at.setClearColor(vt,Ut),jt!==void 0&&(B.viewport=jt),at.toneMapping=Nt}function i(v,w,N){let B=w.isScene===!0?w.overrideMaterial:null;for(let X=0,tt=v.length;X<tt;X++){let st=v[X],{object:rt,geometry:dt,group:St}=st,Nt=st.material;Nt.allowOverride===!0&&B!==null&&(Nt=B),rt.layers.test(N.layers)&&s(rt,w,N,dt,Nt,St)}}function s(v,w,N,B,X,tt){$!==null&&X.isNodeMaterial&&$.setObject(v,X),v.onBeforeRender(at,w,N,B,X,tt),v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),X.onBeforeRender(at,w,N,B,v,tt),X.transparent===!0&&X.side===hn&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,at.renderBufferDirect(N,w,B,X,v,tt),X.side=Mi,X.needsUpdate=!0,at.renderBufferDirect(N,w,B,X,v,tt),X.side=hn):at.renderBufferDirect(N,w,B,X,v,tt),v.onAfterRender(at,w,N,B,X,tt)}function e(v){let w=0;for(let N of v)N.texture!==null&&w++;return w}function r(v,w,N){w.isScene!==!0&&(w=ln);let B=$t.get(v),X=K.state.lights,tt=K.state.shadowsArray,st=X.state.version,rt=xt.getParameters(v,X.state,tt,w,N,K.state.lightProbeGridArray),dt=xt.getProgramCacheKey(rt),St=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,B.fog=w.fog;let Nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=Q.get(v.envMap||B.environment,Nt),B.envMapRotation=B.environment!==null&&v.envMap===null?w.environmentRotation:v.envMapRotation,St===void 0&&(v.addEventListener("dispose",ue),St=new Map,B.programs=St,B.programVariants=new Map);let jt=St.get(dt);if(jt!==void 0){if(B.currentProgram===jt&&B.lightsStateVersion===st)return f(v,rt),jt}else rt.uniforms=xt.getUniforms(v),$!==null&&v.isNodeMaterial&&$.build(v,N,rt),v.onBeforeCompile(rt,at),jt=xt.acquireProgram(rt,dt),St.set(dt,jt),B.uniforms=rt.uniforms;let Gt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),f(v,rt),B.needsLights=S(v),B.lightsStateVersion=st,B.needsLights&&(Gt.ambientLightColor.value=X.state.ambient,Gt.lightProbe.value=X.state.probe,Gt.sunLights.value=X.state.sun,Gt.sunLightShadows.value=X.state.sunShadow,Gt.directionalLights.value=X.state.directional,Gt.directionalLightShadows.value=X.state.directionalShadow,Gt.spotLights.value=X.state.spot,Gt.spotLightShadows.value=X.state.spotShadow,Gt.rectAreaLights.value=X.state.rectArea,Gt.ltc_1.value=X.state.rectAreaLTC1,Gt.ltc_2.value=X.state.rectAreaLTC2,Gt.pointLights.value=X.state.point,Gt.pointLightShadows.value=X.state.pointShadow,Gt.hemisphereLights.value=X.state.hemi,Gt.sunShadowMatrix.value=X.state.sunShadowMatrix,Gt.sunShadowCascade.value=X.state.sunShadowCascade,Gt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Gt.spotLightMatrix.value=X.state.spotLightMatrix,Gt.spotLightMap.value=X.state.spotLightMap,Gt.pointShadowMatrix.value=X.state.pointShadowMatrix),B.numLightProbeGrids=e(K.state.lightProbeGridArray),B.currentProgram=jt,B.uniformsList=null,jt}function h(v,w,N,B,X){let tt=$t.get(v),st=tt.currentProgram.id+","+B+","+X,rt=tt.programVariants.get(st);return rt===void 0?(rt=r(v,w,N),tt.programVariants.set(st,rt)):(tt.currentProgram=rt,tt.uniformsList=null,tt.outputColorSpace=B,tt.toneMapping=X),rt}function l(v){if(v.uniformsList===null){let w=v.currentProgram.getUniforms();v.uniformsList=ps.seqWithValue(w.seq,v.uniforms)}return v.uniformsList}function f(v,w){let N=$t.get(v);N.outputColorSpace=w.outputColorSpace,N.batching=w.batching,N.batchingColor=w.batchingColor,N.instancing=w.instancing,N.instancingColor=w.instancingColor,N.instancingMorph=w.instancingMorph,N.skinning=w.skinning,N.morphTargets=w.morphTargets,N.morphNormals=w.morphNormals,N.morphColors=w.morphColors,N.morphTargetsCount=w.morphTargetsCount,N.numClippingPlanes=w.numClippingPlanes,N.numIntersection=w.numClipIntersection,N.vertexAlphas=w.vertexAlphas,N.vertexTangents=w.vertexTangents,N.toneMapping=w.toneMapping}function d(v,w,N,B,X){w.isScene!==!0&&(w=ln),qt.resetTextureUnits();let tt=w.fog,st=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?w.environment:null,rt=Tt===null?at.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ce.workingColorSpace,dt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,St=Q.get(B.envMap||st,dt),Nt=B.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,jt=!!N.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Gt=!!N.morphAttributes.position,oe=!!N.morphAttributes.normal,Se=!!N.morphAttributes.color,ae=Bn;B.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ae=at.toneMapping);let Me=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ue=Me!==void 0?Me.length:0,Vt=$t.get(B),nn=K.state.lights;if(we===!0&&(We===!0||v!==bt)){let Te=v===bt&&B.id===Mt;mt.setState(B,v,Te)}let _e=!1,vi=!1;B.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==nn.state.version||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==St||B.fog===!0&&Vt.fog!==tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==mt.numPlanes||Vt.numIntersection!==mt.numIntersection)||Vt.vertexAlphas!==Nt||Vt.vertexTangents!==jt||Vt.morphTargets!==Gt||Vt.morphNormals!==oe||Vt.morphColors!==Se||Vt.morphTargetsCount!==Ue||Vt.numLightProbeGrids!==e(K.state.lightProbeGridArray)?_e=!0:(Vt.outputColorSpace!==rt||Vt.toneMapping!==ae)&&(vi=!0):(_e=!0,Vt.__version=B.version);let Qe=Vt.currentProgram;(_e===!0||vi===!0)&&(Qe=vi===!0?h(B,w,X,rt,ae):r(B,w,X),$&&B.isNodeMaterial&&$.onUpdateProgram(B,Qe,Vt));let _r=!1,ai=!1,Si=!1,fe=Qe.getUniforms(),Ye=Vt.uniforms;if(Dt.useProgram(Qe.program)&&(_r=!0,ai=!0,Si=!0),B.id!==Mt&&(Mt=B.id,ai=!0),_r||bt!==v){Dt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),fe.setValue(ot,"projectionMatrix",v.projectionMatrix),fe.setValue(ot,"viewMatrix",v.matrixWorldInverse);let Ge=fe.map.cameraPosition;Ge!==void 0&&Ge.setValue(ot,Mn.setFromMatrixPosition(v.matrixWorld)),ge.logarithmicDepthBuffer&&fe.setValue(ot,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&fe.setValue(ot,"isOrthographic",v.isOrthographicCamera===!0),bt!==v&&(bt=v,ai=!0,Si=!0)}if(Vt.needsLights&&(nn.state.sunShadowMap.length>0&&fe.setValue(ot,"sunShadowMap",nn.state.sunShadowMap,qt),nn.state.directionalShadowMap.length>0&&fe.setValue(ot,"directionalShadowMap",nn.state.directionalShadowMap,qt),nn.state.spotShadowMap.length>0&&fe.setValue(ot,"spotShadowMap",nn.state.spotShadowMap,qt),nn.state.pointShadowMap.length>0&&fe.setValue(ot,"pointShadowMap",nn.state.pointShadowMap,qt)),X.isSkinnedMesh){fe.setOptional(ot,X,"bindMatrix"),fe.setOptional(ot,X,"bindMatrixInverse");let Te=X.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),fe.setValue(ot,"boneTexture",Te.boneTexture,qt))}X.isBatchedMesh&&(fe.setOptional(ot,X,"batchingTexture"),fe.setValue(ot,"batchingTexture",X._matricesTexture,qt),fe.setOptional(ot,X,"batchingIdTexture"),fe.setValue(ot,"batchingIdTexture",X._indirectTexture,qt),fe.setOptional(ot,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(ot,"batchingColorTexture",X._colorsTexture,qt));let bn=N.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&yt.update(X,N,Qe),(ai||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,fe.setValue(ot,"receiveShadow",X.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&w.environment!==null&&(Ye.envMapIntensity.value=w.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=g1()),ai){if(fe.setValue(ot,"toneMappingExposure",at.toneMappingExposure),Vt.needsLights&&p(Ye,Si),tt&&B.fog===!0&&Ft.refreshFogUniforms(Ye,tt),Ft.refreshMaterialUniforms(Ye,B,Bt,Rt,K.state.transmissionRenderTarget[v.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Te=J,Ge=0;for(let Vn of K.state.lightProbeGridArray)Vn.texture!==null&&(Te.textures[Ge]=Vn.texture,Te.min[Ge]=Vn.boundingBox.min,Te.max[Ge]=Vn.boundingBox.max,Te.resolution[Ge]=Vn.resolution,Ge++);for(let Vn in Te)Te[Vn].length=Ge;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution}ps.upload(ot,l(Vt),Ye,qt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ps.upload(ot,l(Vt),Ye,qt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&fe.setValue(ot,"center",X.center),fe.setValue(ot,"modelViewMatrix",X.modelViewMatrix),fe.setValue(ot,"normalMatrix",X.normalMatrix),fe.setValue(ot,"modelMatrix",X.matrixWorld),B.uniformsGroups!==void 0){let Te=B.uniformsGroups;for(let Ge=0,Vn=Te.length;Ge<Vn;Ge++){let D0=Te[Ge];Wt.update(D0,Qe),Wt.bind(D0,Qe)}}return Qe}function p(v,w){v.ambientLightColor.needsUpdate=w,v.lightProbe.needsUpdate=w,v.sunLights.needsUpdate=w,v.sunLightShadows.needsUpdate=w,v.directionalLights.needsUpdate=w,v.directionalLightShadows.needsUpdate=w,v.pointLights.needsUpdate=w,v.pointLightShadows.needsUpdate=w,v.spotLights.needsUpdate=w,v.spotLightShadows.needsUpdate=w,v.rectAreaLights.needsUpdate=w,v.hemisphereLights.needsUpdate=w}function S(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return Tt},this.setRenderTargetTextures=function(v,w,N){let B=$t.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),$t.get(v.texture).__webglTexture=w,$t.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:N,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,w){let N=$t.get(v);N.__webglFramebuffer=w,N.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(v,w=0,N=0){Tt=v,ft=w,et=N;let B=null,X=!1,tt=!1;if(v){let rt=$t.get(v);if(rt.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(ot.FRAMEBUFFER,rt.__webglFramebuffer),At.copy(v.viewport),Ht.copy(v.scissor),ne=v.scissorTest,Dt.viewport(At),Dt.scissor(Ht),Dt.setScissorTest(ne),Mt=-1;return}else if(rt.__webglFramebuffer===void 0)qt.setupRenderTarget(v);else if(rt.__hasExternalTextures)qt.rebindTextures(v,$t.get(v.texture).__webglTexture,$t.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Nt=v.depthTexture;if(rt.__boundDepthTexture!==Nt){if(Nt!==null&&$t.has(Nt)&&(v.width!==Nt.image.width||v.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(v)}}let dt=v.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(tt=!0);let St=$t.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(St[w])?B=St[w][N]:B=St[w],X=!0):v.samples>0&&qt.useMultisampledRTT(v)===!1?B=$t.get(v).__webglMultisampledFramebuffer:Array.isArray(St)?B=St[N]:B=St,At.copy(v.viewport),Ht.copy(v.scissor),ne=v.scissorTest}else At.copy(Yt).multiplyScalar(Bt).floor(),Ht.copy(de).multiplyScalar(Bt).floor(),ne=xe;if(N!==0&&(B=C),Dt.bindFramebuffer(ot.FRAMEBUFFER,B)&&Dt.drawBuffers(v,B),Dt.viewport(At),Dt.scissor(Ht),Dt.setScissorTest(ne),X){let rt=$t.get(v.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_CUBE_MAP_POSITIVE_X+w,rt.__webglTexture,N)}else if(tt){let rt=w;for(let dt=0;dt<v.textures.length;dt++){let St=$t.get(v.textures[dt]);ot.framebufferTextureLayer(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0+dt,St.__webglTexture,N,rt)}}else if(v!==null&&N!==0){let rt=$t.get(v.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,rt.__webglTexture,N)}Mt=-1};function A(v){let w=$t.get(v);return(w.__readFormat!==v.format||w.__readType!==v.type)&&(w.__readFormat=v.format,w.__readType=v.type,w.__formatReadable=ge.textureFormatReadable(v.format),w.__typeReadable=ge.textureTypeReadable(v.type)),w}this.readRenderTargetPixels=function(v,w,N,B,X,tt,st,rt=0){if(!(v&&v.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=$t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st],Array.isArray(dt)&&(dt=dt[0])),dt){Dt.bindFramebuffer(ot.FRAMEBUFFER,dt);try{let St=v.textures[rt],Nt=St.format,jt=St.type;v.textures.length>1&&ot.readBuffer(ot.COLOR_ATTACHMENT0+rt);let Gt=A(St);if(Gt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=v.width-B&&N>=0&&N<=v.height-X&&ot.readPixels(w,N,B,X,Ct.convert(Nt),Ct.convert(jt),tt)}finally{let St=Tt!==null?$t.get(Tt).__webglFramebuffer:null;Dt.bindFramebuffer(ot.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(v,w,N,B,X,tt,st,rt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=$t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st],Array.isArray(dt)&&(dt=dt[0])),dt)if(w>=0&&w<=v.width-B&&N>=0&&N<=v.height-X){Dt.bindFramebuffer(ot.FRAMEBUFFER,dt);let St=v.textures[rt],Nt=St.format,jt=St.type;v.textures.length>1&&ot.readBuffer(ot.COLOR_ATTACHMENT0+rt);let Gt=A(St);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=ot.createBuffer();ot.bindBuffer(ot.PIXEL_PACK_BUFFER,oe),ot.bufferData(ot.PIXEL_PACK_BUFFER,tt.byteLength,ot.STREAM_READ),ot.readPixels(w,N,B,X,Ct.convert(Nt),Ct.convert(jt),0),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,null);let Se=Tt!==null?$t.get(Tt).__webglFramebuffer:null;Dt.bindFramebuffer(ot.FRAMEBUFFER,Se);let ae=ot.fenceSync(ot.SYNC_GPU_COMMANDS_COMPLETE,0);return ot.flush(),await Xl(ot,ae,4),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,oe),ot.getBufferSubData(ot.PIXEL_PACK_BUFFER,0,tt),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,null),ot.deleteBuffer(oe),ot.deleteSync(ae),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,w=null,N=0){let B=Math.pow(2,-N),X=Math.floor(v.image.width*B),tt=Math.floor(v.image.height*B),st=w!==null?w.x:0,rt=w!==null?w.y:0;qt.setTexture2D(v,0),ot.copyTexSubImage2D(ot.TEXTURE_2D,N,0,0,st,rt,X,tt),Dt.unbindTexture()},this.copyTextureToTexture=function(v,w,N=null,B=null,X=0,tt=0){let st,rt,dt,St,Nt,jt,Gt,oe,Se,ae=v.isCompressedTexture?v.mipmaps[tt]:v.image;if(N!==null)st=N.max.x-N.min.x,rt=N.max.y-N.min.y,dt=N.isBox3?N.max.z-N.min.z:1,St=N.min.x,Nt=N.min.y,jt=N.isBox3?N.min.z:0;else{let fe=Math.pow(2,-X);st=Math.floor(ae.width*fe),rt=Math.floor(ae.height*fe),v.isDataArrayTexture?dt=ae.depth:v.isData3DTexture?dt=Math.floor(ae.depth*fe):dt=1,St=0,Nt=0,jt=0}B!==null?(Gt=B.x,oe=B.y,Se=B.z):(Gt=0,oe=0,Se=0);let Me=Ct.convert(w.format),Ue=Ct.convert(w.type),Vt;w.isData3DTexture?(qt.setTexture3D(w,0),Vt=ot.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(qt.setTexture2DArray(w,0),Vt=ot.TEXTURE_2D_ARRAY):(qt.setTexture2D(w,0),Vt=ot.TEXTURE_2D),Dt.activeTexture(ot.TEXTURE0),Dt.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,w.flipY),Dt.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Dt.pixelStorei(ot.UNPACK_ALIGNMENT,w.unpackAlignment);let nn=Dt.getParameter(ot.UNPACK_ROW_LENGTH),_e=Dt.getParameter(ot.UNPACK_IMAGE_HEIGHT),vi=Dt.getParameter(ot.UNPACK_SKIP_PIXELS),Qe=Dt.getParameter(ot.UNPACK_SKIP_ROWS),_r=Dt.getParameter(ot.UNPACK_SKIP_IMAGES);Dt.pixelStorei(ot.UNPACK_ROW_LENGTH,ae.width),Dt.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,ae.height),Dt.pixelStorei(ot.UNPACK_SKIP_PIXELS,St),Dt.pixelStorei(ot.UNPACK_SKIP_ROWS,Nt),Dt.pixelStorei(ot.UNPACK_SKIP_IMAGES,jt);let ai=v.isDataArrayTexture||v.isData3DTexture,Si=w.isDataArrayTexture||w.isData3DTexture;if(v.isDepthTexture){let fe=$t.get(v),Ye=$t.get(w),bn=$t.get(fe.__renderTarget),Te=$t.get(Ye.__renderTarget);Dt.bindFramebuffer(ot.READ_FRAMEBUFFER,bn.__webglFramebuffer),Dt.bindFramebuffer(ot.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ge=0;Ge<dt;Ge++)ai&&(ot.framebufferTextureLayer(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,$t.get(v).__webglTexture,X,jt+Ge),ot.framebufferTextureLayer(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,tt,Se+Ge)),ot.blitFramebuffer(St,Nt,St+st,Nt+rt,Gt,oe,Gt+st,oe+rt,ot.DEPTH_BUFFER_BIT,ot.NEAREST);Dt.bindFramebuffer(ot.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(ot.DRAW_FRAMEBUFFER,null)}else if(X!==0||v.isRenderTargetTexture||$t.has(v)){let fe=$t.get(v),Ye=$t.get(w);Dt.bindFramebuffer(ot.READ_FRAMEBUFFER,j),Dt.bindFramebuffer(ot.DRAW_FRAMEBUFFER,gt);for(let bn=0;bn<dt;bn++)ai?ot.framebufferTextureLayer(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,fe.__webglTexture,X,jt+bn):ot.framebufferTexture2D(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,fe.__webglTexture,X),Si?ot.framebufferTextureLayer(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,Ye.__webglTexture,tt,Se+bn):ot.framebufferTexture2D(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,Ye.__webglTexture,tt),X!==0?ot.blitFramebuffer(St,Nt,St+st,Nt+rt,Gt,oe,Gt+st,oe+rt,ot.COLOR_BUFFER_BIT,ot.NEAREST):Si?ot.copyTexSubImage3D(Vt,tt,Gt,oe,Se+bn,St,Nt,st,rt):ot.copyTexSubImage2D(Vt,tt,Gt,oe,St,Nt,st,rt);Dt.bindFramebuffer(ot.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(ot.DRAW_FRAMEBUFFER,null)}else Si?v.isDataTexture||v.isData3DTexture?ot.texSubImage3D(Vt,tt,Gt,oe,Se,st,rt,dt,Me,Ue,ae.data):w.isCompressedArrayTexture?ot.compressedTexSubImage3D(Vt,tt,Gt,oe,Se,st,rt,dt,Me,ae.data):ot.texSubImage3D(Vt,tt,Gt,oe,Se,st,rt,dt,Me,Ue,ae):v.isDataTexture?ot.texSubImage2D(ot.TEXTURE_2D,tt,Gt,oe,st,rt,Me,Ue,ae.data):v.isCompressedTexture?ot.compressedTexSubImage2D(ot.TEXTURE_2D,tt,Gt,oe,ae.width,ae.height,Me,ae.data):ot.texSubImage2D(ot.TEXTURE_2D,tt,Gt,oe,st,rt,Me,Ue,ae);Dt.pixelStorei(ot.UNPACK_ROW_LENGTH,nn),Dt.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,_e),Dt.pixelStorei(ot.UNPACK_SKIP_PIXELS,vi),Dt.pixelStorei(ot.UNPACK_SKIP_ROWS,Qe),Dt.pixelStorei(ot.UNPACK_SKIP_IMAGES,_r),tt===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&ot.generateMipmap(Vt),Dt.unbindTexture()},this.initRenderTarget=function(v){$t.get(v).__webglFramebuffer===void 0&&qt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?qt.setTextureCube(v,0):v.isData3DTexture?qt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?qt.setTexture2DArray(v,0):qt.setTexture2D(v,0),Dt.unbindTexture()},this.resetState=function(){ft=0,et=0,Tt=null,Dt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}};var Ms={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_1=new Ri(-1,1,1,-1,0,1),I0=class extends cn{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},x1=new I0,xi=class{constructor(t){this._mesh=new ke(x1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var fo=class extends gn{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=si.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xi(this.material)}render(t,n,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pr=class extends gn{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,o){let u=t.getContext(),m=t.state;m.buffers.color.setMask(!1),m.buffers.depth.setMask(!1),m.buffers.color.setLocked(!0),m.buffers.depth.setLocked(!0);let x,b;this.inverse?(x=0,b=1):(x=1,b=0),m.buffers.stencil.setTest(!0),m.buffers.stencil.setOp(u.REPLACE,u.REPLACE,u.REPLACE),m.buffers.stencil.setFunc(u.ALWAYS,x,4294967295),m.buffers.stencil.setClear(b),m.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),m.buffers.color.setLocked(!1),m.buffers.depth.setLocked(!1),m.buffers.color.setMask(!0),m.buffers.depth.setMask(!0),m.buffers.stencil.setLocked(!1),m.buffers.stencil.setFunc(u.EQUAL,1,4294967295),m.buffers.stencil.setOp(u.KEEP,u.KEEP,u.KEEP),m.buffers.stencil.setLocked(!0)}},po=class extends gn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var mo=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let o=t.getSize(new Kt);this._width=o.width,this._height=o.height,n=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oe}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fo(Ms),this.copyPass.material.blending=ti,this.timer=new Qs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let n=this.renderer.getRenderTarget(),o=!1;for(let u=0,m=this.passes.length;u<m;u++){let x=this.passes[u];if(x.enabled!==!1){if(x.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(u),x.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),x.needsSwap){if(o){let b=this.renderer.getContext(),T=this.renderer.state.buffers.stencil;T.setFunc(b.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),T.setFunc(b.EQUAL,1,4294967295)}this.swapBuffers()}pr!==void 0&&(x instanceof pr?o=!0:x instanceof po&&(o=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let o=this._width*this._pixelRatio,u=this._height*this._pixelRatio;this.renderTarget1.setSize(o,u),this.renderTarget2.setSize(o,u);for(let m=0;m<this.passes.length;m++)this.passes[m].setSize(o,u)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var go=class extends gn{constructor(t,n,o=null,u=null,m=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=o,this.clearColor=u,this.clearAlpha=m,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qt}render(t,n,o){let u=t.autoClear;t.autoClear=!1;let m,x;this.overrideMaterial!==null&&(x=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(m=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(m),this.overrideMaterial!==null&&(this.scene.overrideMaterial=x),t.autoClear=u}};var Ic={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _s=class c extends gn{constructor(t,n=1,o,u){super(),this.strength=n,this.radius=o,this.threshold=u,this.resolution=t!==void 0?new Kt(t.x,t.y):new Kt(256,256),this.clearColor=new Qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let m=Math.round(this.resolution.x/2),x=Math.round(this.resolution.y/2);this.renderTargetBright=new Ie(m,x,{type:Oe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let P=0;P<this.nMips;P++){let U=new Ie(m,x,{type:Oe,depthBuffer:!1});U.texture.name="UnrealBloomPass.h"+P,U.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(U);let I=new Ie(m,x,{type:Oe,depthBuffer:!1});I.texture.name="UnrealBloomPass.v"+P,I.texture.generateMipmaps=!1,this.renderTargetsVertical.push(I),m=Math.round(m/2),x=Math.round(x/2)}let b=Ic;this.highPassUniforms=si.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=u,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];let T=[6,10,14,18,22];m=Math.round(this.resolution.x/2),x=Math.round(this.resolution.y/2);for(let P=0;P<this.nMips;P++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(T[P])),this.separableBlurMaterials[P].uniforms.invSize.value=new Kt(1/m,1/x),m=Math.round(m/2),x=Math.round(x/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let E=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=E,this.bloomTintColors=[new ct(1,1,1),new ct(1,1,1),new ct(1,1,1),new ct(1,1,1),new ct(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=si.clone(Ms.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ms.vertexShader,fragmentShader:Ms.fragmentShader,premultipliedAlpha:!0,blending:Ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qt,this._oldClearAlpha=1,this._basic=new Dn,this._fsQuad=new xi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let o=Math.round(t/2),u=Math.round(n/2);this.renderTargetBright.setSize(o,u);for(let m=0;m<this.nMips;m++)this.renderTargetsHorizontal[m].setSize(o,u),this.renderTargetsVertical[m].setSize(o,u),this.separableBlurMaterials[m].uniforms.invSize.value=new Kt(1/o,1/u),o=Math.round(o/2),u=Math.round(u/2)}render(t,n,o,u,m){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let x=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),m&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let b=this.renderTargetBright;for(let T=0;T<this.nMips;T++)this._fsQuad.material=this.separableBlurMaterials[T],this.separableBlurMaterials[T].uniforms.colorTexture.value=b.texture,this.separableBlurMaterials[T].uniforms.direction.value=c.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[T]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[T].uniforms.colorTexture.value=this.renderTargetsHorizontal[T].texture,this.separableBlurMaterials[T].uniforms.direction.value=c.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[T]),t.clear(),this._fsQuad.render(t),b=this.renderTargetsVertical[T];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,m&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=x}_getSeparableBlurMaterial(t){let n=[],o=t/3;for(let x=0;x<t;x++)n.push(.39894*Math.exp(-.5*x*x/(o*o))/o);let u=[],m=[];for(let x=1;x<t;x+=2){let b=n[x],T=x+1<t?n[x+1]:0,E=b+T;u.push((x*b+(x+1)*T)/E),m.push(E)}return new Le({defines:{KERNEL_PAIRS:u.length},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:u},gaussianWeights:{value:m}},vertexShader:`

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

				}`})}};_s.BlurDirectionX=new Kt(1,0);_s.BlurDirectionY=new Kt(0,1);var mr=new ct;function Sn(c,t,n,o,u,m){let x=2*Math.PI*u/4,b=Math.max(m-2*u,0),T=Math.PI/4;mr.copy(t),mr[o]=0,mr.normalize();let E=.5*x/(x+b),P=1-mr.angleTo(c)/T;return Math.sign(mr[n])===1?P*E:b/(x+b)+E+E*(1-P)}var Mo=class c extends Un{constructor(t=1,n=1,o=1,u=2,m=.1){let x=u*2+1;if(m=Math.min(t/2,n/2,o/2,m),super(1,1,1,x,x,x),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:o,segments:u,radius:m},x===1)return;let b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;let T=new ct,E=new ct,P=new ct(t,n,o).divideScalar(2).subScalar(m),U=this.attributes.position.array,I=this.attributes.normal.array,L=this.attributes.uv.array,H=U.length/6,Y=new ct,D=.5/x;for(let k=0,V=0;k<U.length;k+=3,V+=2)switch(T.fromArray(U,k),E.copy(T),E.x-=Math.sign(E.x)*D,E.y-=Math.sign(E.y)*D,E.z-=Math.sign(E.z)*D,E.normalize(),U[k+0]=P.x*Math.sign(T.x)+E.x*m,U[k+1]=P.y*Math.sign(T.y)+E.y*m,U[k+2]=P.z*Math.sign(T.z)+E.z*m,I[k+0]=E.x,I[k+1]=E.y,I[k+2]=E.z,Math.floor(k/H)){case 0:Y.set(1,0,0),L[V+0]=Sn(Y,E,"z","y",m,o),L[V+1]=1-Sn(Y,E,"y","z",m,n);break;case 1:Y.set(-1,0,0),L[V+0]=1-Sn(Y,E,"z","y",m,o),L[V+1]=1-Sn(Y,E,"y","z",m,n);break;case 2:Y.set(0,1,0),L[V+0]=1-Sn(Y,E,"x","z",m,t),L[V+1]=Sn(Y,E,"z","x",m,o);break;case 3:Y.set(0,-1,0),L[V+0]=1-Sn(Y,E,"x","z",m,t),L[V+1]=1-Sn(Y,E,"z","x",m,o);break;case 4:Y.set(0,0,1),L[V+0]=1-Sn(Y,E,"x","y",m,t),L[V+1]=1-Sn(Y,E,"y","x",m,n);break;case 5:Y.set(0,0,-1),L[V+0]=Sn(Y,E,"x","y",m,t),L[V+1]=1-Sn(Y,E,"y","x",m,n);break}}static fromJSON(t){return new c(t.width,t.height,t.depth,t.segments,t.radius)}};var gr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _o=class extends gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=si.clone(gr.uniforms),this.material=new as({name:gr.name,uniforms:this.uniforms,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader}),this._fsQuad=new xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$s?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===js?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ii?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===er?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xo=[[34.95,29.35],[34.65,28.1],[35.2,28.05],[35.69,27.35],[36.45,26.23],[37.27,25.02],[38.06,24.09],[38.5,23.6],[39.03,22.8],[39.15,21.5],[39.5,20.6],[40.27,20.15],[41.08,19.13],[41.5,18.3],[42.3,17.4],[42.55,16.89],[42.78,16.4],[43.2,16.7],[43.15,17.3],[43.4,17.55],[44.2,17.4],[45.2,17.43],[46.3,17.25],[47,16.95],[47.45,17.1],[48.2,18.15],[49.1,18.6],[52,19],[52.8,17.35],[53.1,16.65],[54.1,17],[54.7,17],[55.3,17.4],[56.3,17.95],[56.7,18.6],[57.8,19],[57.7,19.65],[57.8,20.2],[58.2,20.6],[58.6,20.5],[59.3,21.4],[59.8,22.5],[59.5,22.6],[58.9,23.25],[58.55,23.62],[57.9,23.75],[56.75,24.35],[56.36,25.1],[56.27,25.6],[56.4,26.35],[56.05,26.05],[55.95,25.8],[55.25,25.25],[54.35,24.45],[52.7,24.15],[51.6,24.2],[51.4,24.6],[51.65,25.2],[51.6,25.8],[51.25,26.15],[50.85,25.6],[50.72,25],[50.65,24.8],[50.35,25.4],[50.15,25.7],[50.2,26.3],[50.1,26.6],[49.65,27.05],[49.2,27.5],[48.8,27.8],[48.5,28.4],[48.2,29],[48.05,29.35],[47.8,29.4],[48.1,29.6],[47.95,30],[47.1,30.05],[46.55,29.1],[44.7,29.2],[42,31.1],[40.4,31.95],[39.2,32.15],[37,31.5],[38,30.5],[37.5,30],[36.07,29.2]],k0=.3,y1=k0*Math.cos(24.6*Math.PI/180),Fc=(c,t)=>[(c-51)*y1,(t-24.6)*k0],yi=[["Manama",50.56,26.15],["Riyadh",46.7,24.7],["Kuwait City",47.95,29.3],["Doha",51.5,25.3],["Dubai",55.3,25.15],["Muscat",58.4,23.5]].map(([c,t,n])=>{let[o,u]=Fc(t,n);return{name:c,x:o,y:u}}),v1=[[46.7,24.7,1],[39.3,21.5,.9],[39.8,21.4,.8],[39.6,24.5,.6],[49.9,26.4,.9],[49.6,25.3,.6],[47.9,29.3,.9],[51.5,25.3,.9],[54.5,24.4,.8],[55.3,25.1,1],[58.3,23.5,.8],[56.7,24.3,.4],[54.1,17.1,.5],[42.6,18.2,.5],[44,26.3,.5],[41.7,27.5,.4],[36.6,28.4,.4],[42.6,17,.4]],S1=(c,t)=>{let n=!1;for(let o=0,u=xo.length-1;o<xo.length;u=o++){let[m,x]=xo[o],[b,T]=xo[u];x>t!=T>t&&c<(b-m)*(t-x)/(T-x)+m&&(n=!n)}return n},Mr=[],F0=.36;for(let c=0,t=16.4;t<32.3;t+=F0,c++)for(let n=34.4+c%2*.2;n<60;n+=F0*1.1){if(!S1(n,t))continue;let[o,u]=Fc(n,t),m=Math.abs(Math.sin(n*91.7+t*47.3)*43758.5453)%1,x=Math.max(...v1.map(([b,T,E])=>E*Math.exp(-((b-n)**2+(T-t)**2)/.55)));Mr.push({x:o,y:u,luck:m,far:Math.hypot(o-yi[0].x,u-yi[0].y),light:x>.12+m*.5?Math.min(1,x+.35):m>.985?.5:0})}var L0=F0*k0;var xs=matchMedia("(prefers-reduced-motion: reduce)").matches,N0=document.getElementById("stage"),F=(c,t=0,n=1)=>Math.min(n,Math.max(t,c)),q=c=>c*c*(3-2*c),Ne=g0.lerp;function b1(){let c=new co({canvas:N0,antialias:!1,powerPreference:"high-performance"});c.toneMapping=Ii,c.toneMappingExposure=1.15;let t=new ns,n=new Qt("#06122b");t.background=n,t.fog=new Ds(n,11,30);let o=new sn(32,1,.1,80),u=new ns;u.background=new Qt("#081228");let m=(M,y,a,_,g,i,s)=>{let e=new Dn({color:new Qt(M).multiplyScalar(y),side:hn}),r=new ke(new On(a,_),e);r.position.set(g,i,s),r.lookAt(0,0,0),u.add(r)};m("#ffffff",9,10,2.2,0,8,3);let x=document.createElement("canvas");x.width=x.height=512;let b=x.getContext("2d"),T=b.createLinearGradient(0,0,512,420);for(let[M,y]of[[0,"#1a1a1e"],[.2,"#4a4238"],[.32,"#fff6e6"],[.4,"#8d8172"],[.52,"#2a2a30"],[.62,"#c9bda8"],[.7,"#fffaf0"],[.8,"#55504a"],[1,"#16181f"]])T.addColorStop(M,y);b.fillStyle=T,b.fillRect(0,0,512,512);let E=new rs(x);E.colorSpace=Ke;let P=new ke(new On(13,13),new Dn({map:E,color:new Qt(2.3,2.3,2.3),side:hn}));P.position.set(-6.5,.5,6),P.lookAt(0,0,0),u.add(P);let U=document.createElement("canvas");U.width=U.height=256;let I=U.getContext("2d"),L=I.createLinearGradient(0,0,256,256);for(let[M,y]of[[0,"#0d1526"],[.3,"#33415e"],[.46,"#dfe7f8"],[.56,"#73829f"],[.75,"#1b2740"],[1,"#4a5b7d"]])L.addColorStop(M,y);I.fillStyle=L,I.fillRect(0,0,256,256);let H=new rs(U);H.colorSpace=Ke;let Y=new ke(new On(18,12),new Dn({map:H,color:new Qt(1.5,1.5,1.5),side:hn}));Y.position.set(3,2,11),Y.lookAt(0,0,0),u.add(Y),m("#b4c4e8",.4,16,3,0,-8,6),m("#b4c4e8",.8,9,4,2,9,-6),m("#ffffff",5,.8,9,-9,1,1),m("#ffe2ad",6,2.4,7,8,2,2),m("#5f93ff",5,7,5,3,-3,-9),m("#2c62d8",3,12,2,0,-7,3),m("#ffffff",5,5,.6,2,2,9),t.environment=new ms(c).fromScene(u,.008,.1,100,{size:512}).texture;let D=new os("#fff1d6",1.5);D.position.set(4,6,6);let k=new os("#4d86ff",1.6);k.position.set(-6,2,-6),t.add(D,k);let V=240,W=Math.PI*2,J=new Mo(1,.3,.16,3,.035),nt=new wi({color:"#ffffff",metalness:1,roughness:.17}),K=new is(J,nt,V);K.frustumCulled=!1;let O=new Zn;O.add(K);let Z=new ke(new Xs(.85,4),new wi({color:"#d29a3c",metalness:1,roughness:.2,emissive:"#ffb545",emissiveIntensity:.9}));O.add(Z),t.add(O),O.position.y=-.14;let ht=new Qt("#d69d3d"),at=new Qt("#2557a8"),z=new ct,$=new ct,C=new ct,j=new ct,gt=new ye,ft=(M,y,a,_)=>M.setFromRotationMatrix(gt.makeBasis(y,a,_)),et=Array.from({length:V},(M,y)=>Math.abs(Math.sin(y*127.1)*43758.5453)%1),Tt=[6,9,9,6,9,21,21,9,9,21,21,9,6,9,9,6],Mt=[2,3,3,2,3,7,7,3,3,7,7,3,2,3,3,2],bt=[[0,7,0,8],[7,12,0,4],[7,12,4,8],[0,4,8,20],[4,12,8,14],[4,12,14,20]],At=[];[[0,0,26],[1,0,19],[0,1,17],[-1,0,22],[0,-1,20],[1,1,12],[-1,1,14],[-1,-1,15],[1,-1,16],[2,0,9],[-2,0,11],[0,2,8],[0,-2,10],[2,1,6],[-2,-1,7],[-2,1,5],[2,-1,7],[1,2,5],[-1,2,5],[1,-2,3],[-1,-2,3]].forEach(([M,y,a])=>{for(let _=0;_<a;_++)At.push([M,y,_,a])});let Ht=[(()=>{let y=[];for(let i=0;i<7;i++){let s=1-(i+.5)/7,e=Math.sqrt(1-s*s),r=i*2.39996;y.push([Math.cos(r)*e,s,Math.sin(r)*e])}let a=new ct,_=new ct,g=new ct;return(i,s,e)=>{let r=s/11%1;if(i<30){let w=1-(i+.5)/30*2,N=Math.sqrt(1-w*w),B=i*2.39996;C.set(Math.cos(B)*N,w,Math.sin(B)*N),e.p.copy(C).multiplyScalar(.52+Math.sin(s*1.6)*.02),z.set(-C.z,0,C.x),z.lengthSq()<1e-6&&z.set(1,0,0),z.normalize(),$.crossVectors(C,z),ft(e.q,z,$,C),e.k=.36,e.h=1.2,e.d=1.2,e.g=.75+.25*Math.sin(s*1.6);return}let h=i-30,l=h%7,f=Math.floor(h/7);a.set(...y[l]),_.set(0,1,0).cross(a),_.lengthSq()<1e-4&&_.set(1,0,0),_.normalize(),g.crossVectors(a,_);let d=1.35+l*.17,p=f/30*W+s*(.12+l*.025)*(l%2?-1:1);e.p.copy(_).multiplyScalar(Math.cos(p)*d).addScaledVector(g,Math.sin(p)*d),z.copy(_).multiplyScalar(-Math.sin(p)).addScaledVector(g,Math.cos(p)),ft(e.q,z,a,C.crossVectors(z,a)),e.k=W*d/30*.82,e.h=.07/.3/e.k,e.d=.14/.16/e.k;let S=q(F((r-.04-l*.075)/.06)),A=q(F((r-.86)/.1)),v=r>.6&&r<.86?.15*Math.sin((r-.6)/.26*Math.PI):0;e.g=Math.min(1,S*(1-A)*.85+v)}})(),(M,y,a,_)=>{let[g,i,s,e]=At[M],r=F(_*2.1+.45-s/26*.95-et[M]*.1);a.p.set(g*.74,-2.45+s*.19+(1-q(F(r*4)))*(2.4+et[M]*2),i*.74),a.q.identity(),a.k=.62,a.d=6,a.g=s===e-1||g===0&&i===0?1:0},(M,y,a,_)=>{let g=Math.floor(M/20),i=M%20,s=i%2,e=Math.floor(i/2),r=.35+.65*q(F(_*1.8+.1)),h=(g/11-.5)*2.75*r+Math.sin(y*.5+g*.4)*.025;z.set(Math.sin(h),0,Math.cos(h)),a.p.copy(z).multiplyScalar(.62+s*1.06).setY((e-4.5)*.335),a.p.z-=1,$.set(0,1,0),C.crossVectors(z,$),ft(a.q,z,$,C),a.k=1.04,a.d=.3,a.g=g===0||g===11||g%3===1&&e===8?1:0},(M,y,a,_)=>{let g=q(F(_*2));if(M<120){let i=M%60/60*W+y*.05;z.set(Math.cos(i),Math.sin(i),0),a.p.copy(z).multiplyScalar(1.72).setZ(M<60?.13:-.13),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=.46,a.h=1.2,a.d=2.6}else if(M<160){let i=M-120,s=Math.floor(i/4),e=i%4*(Math.PI/2);z.set(Math.SQRT1_2,-Math.SQRT1_2,0),$.set(Math.SQRT1_2,Math.SQRT1_2,0),a.p.copy(z).multiplyScalar(2.2+s*.2).addScaledVector($,Math.cos(e)*.15).setZ(Math.sin(e)*.15),ft(a.q,$,z.negate(),C.set(0,0,1)),a.k=.36,a.h=1.6,a.d=3,a.g=s<2?1:0}else{let i=M-160,s=Math.sqrt((i+.5)/80),e=i*2.39996,r=q(F(g*1.6-s*1.5));a.p.set(Math.cos(e)*s*1.3,Math.sin(e)*s*1.3,r*.45+Math.sin(y*1.2-s*5)*.06),a.q.identity(),a.k=.21+r*.03,a.h=2.4,a.g=r}},(()=>{let M=[[-2.75,1.95,.6],[2.7,.5,.6],[-2.6,-1.75,.6]];return(y,a,_)=>{if(y<180){let d=Math.floor(y/20),p=y%20/20*W+(d%2?.16:0)+a*.06*(d%3===1?-1:1),S=d%3===1?1.5:1.72;z.set(Math.cos(p),0,Math.sin(p)),_.p.copy(z).multiplyScalar(S).setY((d-4)*.42),C.set(-z.z,0,z.x),ft(_.q,z,$.set(0,1,0),C.negate()),_.k=.9,_.h=1.15,_.g=d%3===1?.85+.15*Math.sin(a*1.4+d):0;return}let g=y-180,i=Math.floor(g/20),s=g%20,[e,r,h]=M[i],l=(d,p,S)=>{_.k=d,_.h=p/.3/d,_.d=S/.16/d};if(_.q.identity(),_.g=0,s<14){let d=(a*.32+s/14+i*.21)%1;z.set(e,r,h),$.set(e,r,h).setLength(1.75).setZ(.35).setY(r*.55),_.p.copy(z).lerp($,d),l(.11,.11,.11),_.g=.9,_.k*=Math.sin(d*Math.PI)*.9+.1;return}let f=s-14;if(_.p.set(e,r,h),i===0)f===0?l(1,.68,.06):f===1?(l(1,.11,.08),_.p.y+=.29,_.p.z+=.04,_.g=.9):f===2?(l(.42,.34,.06),_.p.x-=.22,_.p.y-=.04,_.p.z+=.05,_.g=.3):f===3?(l(.36,.06,.06),_.p.x+=.24,_.p.y+=.04,_.p.z+=.05,_.g=.15):f===4?(l(.3,.06,.06),_.p.x+=.21,_.p.y-=.1,_.p.z+=.05,_.g=.15):_.k=.001;else if(i===1)if(f===0)l(.9,.58,.06);else if(f===1||f===2){let d=f===1?-1:1;_.q.setFromAxisAngle(C.set(0,0,1),d*.56),l(.53,.07,.06),_.p.x+=d*.22,_.p.y+=.12,_.p.z+=.05,_.g=.9}else _.k=.001;else f===0?l(.58,.95,.06):f<4?(l(.4,.18,.06),_.p.y+=.28-(f-1)*.27,_.p.z+=.05,_.g=f===1?.85:.2):_.k=.001;_.p.y+=Math.sin(a*.8+i*2)*.05}})(),(M,y,a,_)=>{let g=1-(M+.5)/V*2,i=M*2.39996,s=Math.sqrt(1-g*g);C.set(Math.cos(i)*s,g,Math.sin(i)*s);let e=1-q(F(_*1.5-et[M]*.35));a.p.copy(C).multiplyScalar(2.02+e*(.35+et[M]*1.1)),z.set(-C.z,0,C.x).normalize(),$.crossVectors(C,z),ft(a.q,z,$,C),a.q.multiply(R.setFromAxisAngle(z.set(1,0,0),e*1.1)),a.k=.66,a.h=2.1,a.g=M%8===0?1:0},(M,y,a)=>{let _=M%4,g=Math.floor(M/4)/60*W+y*.16,i=(e,r)=>{let h=Math.sin(e),l=Math.cos(e),f=1+h*h*.55;return r.set(l*2.75/f,h*l*3.1/f,h*.85)};i(g,a.p),i(g+.02,z).sub(a.p).normalize(),C.set(0,0,1),$.crossVectors(C,z).normalize(),C.crossVectors(z,$);let s=g*1.5+_*Math.PI/2;a.p.addScaledVector($,Math.cos(s)*.34).addScaledVector(C,Math.sin(s)*.34),ft(a.q,z,$,C),a.q.multiply(R.setFromAxisAngle(z.set(1,0,0),s)),a.k=.52,a.g=_===0?1:0},(M,y,a,_)=>{let g=Math.floor(M/8),i=M%8,s=g/30*W*1.15+.4,e=.75+i*.235;z.set(Math.cos(s),0,Math.sin(s)),a.p.copy(z).multiplyScalar(e).setY(-2.35+g*.163),C.set(-z.z,0,z.x),ft(a.q,C.clone(),$.set(0,1,0),z.clone().negate()),a.k=.36+i*.085,a.d=1.5,a.g=q(F(_*16-g))*(g<13?1:0)},(M,y,a,_)=>{let g=Math.floor(M/80),i=M%80/80*W+y*.1*(g===1?-1:1),s=Math.cos(i),e=Math.sin(i);g===1?(z.set(0,e,s),$.set(1,0,0)):(z.set(s,e,0),$.set(0,0,1)),C.crossVectors(z,$),a.p.copy(z).multiplyScalar(1.2),a.p.y+=(1-g)*1.62,ft(a.q,z,$,C),a.k=.5,a.h=1.5,a.g=q(F(_*6-g*1.9+.4))},(M,y,a)=>{let _=M%24,g=Math.floor(M/24),i=(_-11.5)*.86,s=3.2-g*1.05,e=Math.sin(i*.55+y*.5)*.28+Math.sin(s*.8-y*.4+i*.2)*.24;a.p.set(i+g%2*.43,-2.75+e,s),a.q.setFromEuler(lt.set(-.5+Math.cos(s*.8-y*.4)*.2,0,Math.cos(i*.55+y*.5)*.18)),a.k=.8,a.g=(_+g*5)%9===0?1:0},(()=>{let _=new Pe,g=new ct;return(i,s,e)=>{R.setFromEuler(lt.set(.1,.35+Math.sin(s*.25)*.15,0)),e.q.copy(R),e.g=0;let r=Math.floor(s/3.2),h=s/3.2%1,l=r%12,f=h>=.4+.02;if(i<66){let d=i%6,p=Math.floor(i/6),S=(d-2.5)*.18,A=(5-p)*.18,v=p>=1&&p<=4&&d>=1&&d<=4,w=p===6&&d<=4||p===7&&d<=2,N=p===9,B=(h-.4)*3.2,X=Math.hypot(S-.1,A+.35),tt=B>0&&B<1.3?Math.exp(-((X-B*1.5)**2)/.015)*(1-B/1.3):0;e.k=.165,e.h=.165/.3/.165,e.d=.04/.16/.165,e.p.set(-.2+S,A,.04+(v?.03:0)+tt*.12),e.g=Math.min(1,(N?.75:v?.22:w?.08:0)+tt)}else if(i===66)e.k=1.24,e.h=2.24/.3/1.24,e.d=.08/.16/1.24,e.p.set(-.2,-.09,-.03);else if(i<74){let d=q(F((h-.2)/.2))-q(F((h-.48)/.27));_.setFromEuler(lt.set(0,-.65+d*.55,.28-d*.22)),g.set(1.3+(-.2+.15-1.3)*d,.35-.7*d,.85-.6*d);let p=i-67;p===0?(e.k=1.6,e.h=1/.3/1.6,e.d=.05/.16/1.6,e.p.set(0,0,0),e.g=.18):p===1?(e.k=.26,e.h=.2/.3/.26,e.d=.03/.16/.26,e.p.set(-.5,.12,.035),e.g=1):p<6?(e.k=.27,e.h=.06/.3/.27,e.d=.03/.16/.27,e.p.set(-.54+(p-2)*.36,-.22,.035),e.g=.55):(e.k=.6,e.h=.05/.3/.6,e.d=.03/.16/.6,e.p.set(-.42,-.38,.035),e.g=.3),e.p.applyQuaternion(_).add(g),e.q.copy(R).multiply(_)}else if(i<90){let d=i-74,p=3+l,S=d<p||d===p&&f,A=l===0&&d>=3&&h<.25;if(!S&&!A){e.k=.001;return}let v=A?1-q(h/.25):1,w=d===p?(1-q(F((h-.4)/.18)))*.7:0;e.k=.62*v+.001,e.h=.1/.3/.62,e.d=.32/.16/.62,e.p.set(-1.45,-1.05+d*.13+w,0),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R)}})(),(()=>{let s={A:[[0,0,0,1],[0,1,1,1],[1,1,1,0],[0,.5,1,.5]],B:[[0,0,0,1],[0,1,.7,1],[.7,1,.7,.52],[0,.52,1,.52],[1,.52,1,0],[0,0,1,0]],C:[[0,0,0,1],[0,1,1,1],[0,0,1,0]],E:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[0,.5,.75,.5]],G:[[0,0,0,1],[0,1,1,1],[0,0,1,0],[1,0,1,.45],[.5,.45,1,.45]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],I:[[.5,0,.5,1],[.15,1,.85,1],[.15,0,.85,0]],L:[[0,0,0,1],[0,0,1,0]],M:[[0,0,0,1],[1,0,1,1],[0,1,.5,.45],[.5,.45,1,1]],N:[[0,0,0,1],[1,0,1,1],[0,1,1,0]],O:[[0,0,0,1],[1,0,1,1],[0,1,1,1],[0,0,1,0]],P:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5]],R:[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.4,.5,1,0]],S:[[0,1,1,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[0,0,1,0]],T:[[0,1,1,1],[.5,0,.5,1]],Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},e=["CONTRACTING COMPANY IN BAHRAIN","BEST CLINIC NEAR ME","CAR RENTAL MANAMA"].map(l=>{let f=[];return[...l].forEach((d,p)=>(s[d]||[]).forEach(([S,A,v,w])=>{let N=-2+p*.135;f.push([p,N+S*.088,-.2/2+A*.2,N+v*.088,-.2/2+w*.2])})),{len:l.length,strokes:f}}),r=(l,f,d,p)=>{l.k=f,l.h=d/.3/f,l.d=p/.16/f},h=(l,f,d,p,S,A,v)=>{let w=p-f,N=S-d;l.p.set((f+p)/2,(d+S)/2,v),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(N,w)),r(l,Math.hypot(w,N)+A,A,A)};return(l,f,d,p)=>{let S=Math.floor(f/9.5),A=f/9.5%1,v=e[S%3],w=Math.max(0,Math.min(v.len,Math.floor((A-.04)/(.34/v.len))+1)),N=A>.42&&A<.47?Math.sin((A-.42)/.05*Math.PI):0,B=A>=.55&&A<.97;if(R.setFromEuler(lt.set(.12,Math.sin(f*.2)*.12,0)),d.q.identity(),d.g=0,l<5){if(l===0)d.p.set(0,0,0),r(d,4.9,.62,.08);else{let X=l<3?-1:1,tt=(l-1)%2;d.p.set(X*(2.5+tt*.08),0,0),r(d,.1,tt?.32:.5,.08)}d.g=.05+N*.5}else if(l<14){let X=l-5;if(X<8){let tt=X/8*W,st=(X+1)/8*W,rt=.085;h(d,-2.27+Math.cos(tt)*rt,.03+Math.sin(tt)*rt,-2.27+Math.cos(st)*rt,.03+Math.sin(st)*rt,.026,.06)}else h(d,-2.21,-.03,-2.14,-.11,.03,.06);d.g=.6}else if(l<19){let X=l-14,tt=2.27;X===0?(d.p.set(tt,.05,.06),r(d,.07,.15,.05)):X===1?h(d,tt-.07,.04,tt-.07,-.04,.02,.06):X===2?h(d,tt+.07,.04,tt+.07,-.04,.02,.06):X===3?h(d,tt-.07,-.05,tt+.07,-.05,.02,.06):h(d,tt,-.05,tt,-.12,.02,.06),d.g=.6}else if(l===19){if(A>=.45||Math.sin(f*9)<0){d.k=.001;return}d.p.set(-2+w*.135-.03,0,.07),r(d,.018,.25,.03),d.g=1}else if(l<28){let X=l-20,tt=X>>1,st=X&1;if(A<.46+tt*.025||A>=.97){d.k=.001;return}let rt=st?2.4-tt*.2:1.6-tt%2*.3;d.p.set(-2+rt/2,-.62-tt*.38-st*.13,.02+(tt===0&&B?.08:0)),r(d,rt,st?.05:.09,.04),d.g=tt===0&&B?1:st?.06:.16}else if(l<100){let X=l-28,tt=X%12,st=Math.floor(X/12);if(st>=4&&tt%4===3){d.k=.001;return}let rt=A<.6?0:A<.93?q(F((A-.6)/.16-et[l]*.25)):1-q((A-.93)/.04);if(rt<.01){d.k=.001;return}let dt=1+q(F(p*1.6))*.08,St=.15+(tt-5.5)*.3*dt,Nt=-1.2+(2.5-st)*.3*dt,jt=st>=1&&st<=3&&tt<=6,Gt=st>=1&&st<=3&&tt>=8&&st%2===1;d.p.set(-1.2+(St+1.2)*rt,-.62+(Nt+.62)*rt,.08+(.45+(jt?.05:0))*rt),r(d,.27*dt*rt+.001,.27*dt*rt+.001,.05),d.g=st===0?tt===0?1:.05:jt?.3+.25*Math.sin(tt*.6+st*.5-f*1.2):Gt?.2:st>=4?.12:0}else{let X=v.strokes[l-100];if(!X||X[0]>=w||A>=.97){d.k=.001;return}h(d,X[1],X[2],X[3],X[4],.03,.06),d.g=.9}d.p.y+=.55,d.p.applyQuaternion(R),d.q.premultiply(R)}})(),(()=>{let y=[-1.2,.5],a=2.7,_=1.7,g=[1.6,.05],i=.86,s=1.72,e=(f,d,p,S)=>{f.k=d,f.h=p/.3/d,f.d=S/.16/d},r=(f,d,p,S,A,v,w)=>{f.p.set((d+S)/2,(p+A)/2,w),f.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A-p,S-d)),e(f,Math.hypot(S-d,A-p)+v,v,v)},h=[[[0,0,1,.1],[0,0,1,.07],.05],[[.03,.025,.08,.05],[.05,.017,.14,.036],1],[[.6,.04,.08,.025],[.8,.014,.13,.009],.3],[[.72,.04,.08,.025],[.8,.031,.13,.009],.3],[[.84,.04,.08,.025],[.8,.048,.13,.009],.3],[[.05,.15,.55,.4],[.05,.1,.9,.24],.35],[[.65,.2,.3,.05],[.05,.37,.8,.03],.2],[[.65,.28,.24,.05],[.05,.42,.6,.03],.2],[[.65,.38,.16,.07],[.05,.48,.5,.05],1],[[.05,.62,.28,.3],[.05,.57,.9,.12],.12],[[.36,.62,.28,.3],[.05,.71,.9,.12],.12],[[.67,.62,.28,.3],[.05,.85,.9,.12],.12]],l=(f,d,p,S,A)=>A.set(d[0]-p/2+(f[0]+f[2]/2)*p,d[1]+S/2-(f[1]+f[3]/2)*S,.06);return(f,d,p)=>{let S=d/10%1;if(R.setFromEuler(lt.set(.08,Math.sin(d*.2)*.1,0)),p.q.identity(),p.g=0,f<h.length){let[A,v,w]=h[f],N=q(F((S-.12-f*.012)/.2))*(1-q(F((S-.9)/.08))),B=S>.53&&S<.6?0:S>=.6&&S<.7?q(F((S-.6-f*.004)/.04)):1;l(A,y,a,_,z),l(v,g,i,s,$),p.p.copy(z).lerp($,N),p.p.z+=Math.sin(N*Math.PI)*.6;let X=A[2]*a*(1-N)+v[2]*i*N,tt=A[3]*_*(1-N)+v[3]*s*N,st=N>.99?B:1;e(p,X*st+.001,tt*st+.001,.04),p.g=w}else if(f===12)p.p.set(y[0],y[1],-.02),e(p,a+.14,_+.14,.06);else if(f===13)p.p.set(y[0],y[1]-_/2-.16,.35),p.q.setFromAxisAngle(z.set(1,0,0),-1.25),e(p,a+.45,.9,.06);else if(f===14)p.p.set(g[0],g[1]-.02,-.02),e(p,i+.12,s+.3,.07);else if(f<19){let A=f-15,v=.035+A*.022,w=S>.45&&S<.9&&A>0;p.p.set(g[0]+.22+A*.05,g[1]+s/2+.07+v/2-.035,.05),e(p,.03,v,.03),p.g=w?0:.9}else if(f===19){let A=F((S-.53)/.07);if(S<.53||S>.66){p.k=.001;return}p.p.set(g[0]-i/2+i*A/2,g[1]+s/2-.01,.08),e(p,i*A+.001,.02,.02),p.g=1}else{p.k=.001;return}p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(M,y,a,_)=>{let g;if(M<96){let i=M%48/48*W;z.set(Math.cos(i),Math.sin(i),0),a.p.copy(z).multiplyScalar(.98).setZ(M<48?.12:-.12),g=a.p.x+1,a.p.x-=1.75,ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=.42,a.h=1.05,a.d=2.8}else if(M<192){let i=M-96,s=Math.floor(i/4),e=i%4;a.p.set(-.62+s*.135,(e<2?1:-1)*.105,(e%2?1:-1)*.105),g=a.p.x+2.75,a.q.identity(),a.k=.13,a.h=5.1,a.d=9.5}else{let i=M-192,s=Math.floor(i/16),e=i%16,r=Math.floor(e/4);a.p.set([1.35,1.95,2.42][s]+(e%2?.1:-.1),-.3-r*.17*[1,.72,1.12][s],(e%4<2?1:-1)*.1),g=a.p.x+2.75,a.q.identity(),a.k=.19,a.h=3.1,a.d=6.2}a.g=q(F(_*8-g*.9))},(M,y,a,_)=>{let g=M%80,i=Math.floor(g/2)/39,s=g%2?.62:-.62,e=(i-.5)*6;a.g=0;let r=h=>1.95*Math.sqrt(Math.max(0,1-(h/3.02)**2))-.75;if(a.q.identity(),M<80)a.p.set(e,-.8+Math.cos(e*.5)*.16,s*.52),a.k=.145,a.h=3.4,a.d=27;else if(M<160){let h=Math.PI*(1-i);a.p.set(Math.cos(h)*3.02,Math.sin(h)*1.95-.75,s),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(1.95*Math.cos(h),-3.02*Math.sin(h))+Math.PI),a.k=.3,a.h=1.9,a.d=4,a.g=q(F(_*9-i*5.5))}else{let h=(Math.floor(g/4)/19-.5)*5.5,l=Math.floor(g/2)%2,f=r(h),d=-.7+Math.cos(h*.5)*.16,p=Math.max(.05,f-d);a.p.set(h,d+p*(l?.75:.25),s),a.k=.06,a.h=p*.5/(.3*.06),a.d=5}},(M,y,a)=>{if(a.q.identity(),a.k=.235,a.h=3.5,a.d=2.4,M<220){let _=M%20,g=Math.floor(M/20),i=(_-9.5)*.25,s=(5-g)*.262+.25,e=Math.max(0,Math.abs(_-9.5)-7.5)+Math.max(0,Math.abs(g-5)-3),r=0;for(let h=0;h<3;h++)Math.hypot(i-(h-1)*1.25,s-.25)<.42&&(r=.55+.45*Math.sin(y*2.2-h*.9));a.p.set(i,s,r*.28),e>3&&(a.k=.001),a.g=r?1:0}else{let _=M-220,g=_<8?0:_<14?1:_<18?2:3,i=_-[0,8,14,18][g];a.p.set(-1.65+i*.25,-1.32-g*.262,0)}},(M,y,a)=>{let _=M%16,g=Math.floor(M/16),i=et[M],s=et[(M*7+3)%V],e=et[(M*13+5)%V],r=F((_-6+i*3)/10)**1.5*(1+Math.sin(y*.5+s*W)*.12);a.p.set((_-7.5)*.29+r*s*.7,(7-g)*.225+r*(i-.5)*2.1,r*(e-.35)*2.4),a.q.setFromEuler(lt.set(r*(i-.5)*3,r*(s-.5)*3,r*(e-.5)*2)),a.k=.272,a.h=2.5,a.d=1.5,a.g=g===0||_===0||e>.93?1:0},(M,y,a,_)=>{let g=M<108?0:M<184?1:2,i=M-[0,108,184][g],s=.35+_*.9,e=i/100;a.p.set([-.1,1.45,-1.5][g]+Math.sin(e*3+g*2)*.3*s*e*2+(et[M]-.5)*.12,-2.05+i*.0385,[-.35,.35,.5][g]+(et[M*5%V]-.5)*.12),a.q.setFromEuler(lt.set(0,(et[M*3%V]-.5)*.5*s+g*.2,0)),a.k=1.12,a.h=.085,a.d=8,a.g=(i+g*5)%17<2?1:0},(M,y,a,_)=>{let g=M%6,i=Math.floor(M/6)%8,s=Math.floor(M/48),r=1.03+(1-q(F(_*1.7)))*(.42+et[M]*.25);a.p.set((g-2.5)*.52*r,(i-3.5)*.39*r,(s-2)*.52*r),a.q.identity(),a.k=.5,a.h=2.5,a.d=6.2,a.g=(g+i+s)%5===0?1:0},(M,y,a,_)=>{let g=(s,e)=>e.set((s-.5)*5.4,Math.sin(s*Math.PI*2.5)*1.15,Math.cos(s*Math.PI*2.5)*.5),i;if(M<120){let s=Math.floor(M/24),e=M%24,r=e%12/12*W+y*.35*(s%2?-1:1);i=s/4,g(i,a.p),z.set(Math.cos(r),Math.sin(r),0),a.p.addScaledVector(z,.36).z+=e<12?.1:-.1,ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=.36,a.h=1.35,a.d=3.2}else{let s=M-120;i=(Math.floor(s/2)+.5)/60,g(i,a.p),g(i+.01,z).sub(a.p).normalize(),C.set(0,0,1),$.crossVectors(C,z).normalize(),C.crossVectors(z,$),a.p.addScaledVector(C,s%2?.07:-.07),ft(a.q,z,$,C),a.k=.12,a.h=2.6,a.d=6}a.g=q(F(_*9-i*6))},(M,y,a,_)=>{let g=q(F(_*2.4));if(a.q.identity(),M<144){let i=M%8,s=Math.floor(M/8)%9,e=M>=72;a.p.set((i-3.5)*.37,(4-s)*.265-.85,e?-.24:.24),a.k=(i===0||i===7)&&(s===0||s===8)?.3:.355,a.h=2.4,a.d=8,a.g=0}else if(M<216){let i=M-144,s=(Math.floor(i/2)+.5)/36,e=s*4.9,r=.95,h=Math.PI*.95;if(e<r)a.p.set(-.95,e,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2);else if(e<r+h){let l=Math.PI-(e-r)/.95;a.p.set(Math.cos(l)*.95,r+Math.sin(l)*.95,0),a.q.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)}else a.p.set(.95,r-(e-r-h),0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2);a.p.y+=.2+(1-g)*.75,a.p.z=i%2?.1:-.1,a.k=.16,a.h=5.4,a.d=7.6,a.g=1}else{let i=M-216,s=i/12*W;i<12?(a.p.set(Math.cos(s)*.15,-.68+Math.sin(s)*.15,.5),a.q.setFromAxisAngle(C.set(0,0,1),s),a.k=.24,a.h=1.3):(a.p.set(0,-.86-(i-12)*.045,.5),a.k=.17,a.h=1.1),a.d=2.4,a.g=g}},(M,y,a,_)=>{let g=yi[0];if(M<180){let i=M%5,s=(Math.floor(M/5)+.5)/36,e=yi[i+1],r=e.x-g.x,h=e.y-g.y,l=Math.hypot(r,h),f=q(F(_*5-i*.22)),d=(.16+l*.3)*f;a.p.set(g.x+r*s,g.y+h*s,.07+Math.sin(s*Math.PI)*d),z.set(r,h,Math.cos(s*Math.PI)*Math.PI*d).normalize(),$.set(-h,r,0).normalize(),C.crossVectors(z,$),ft(a.q,z,$,C);let p=Math.abs(s-(y*.22+i*.31)%1.25),S=.022+f*.04*F(1-p*9);a.k=l/36*(1+d*.5),a.h=S/.3/a.k,a.d=S/.16/a.k,a.g=F(f*2.2-s*1.2)}else{let i=M-180,s=i<20?0:1+(i-20)%5,e=i<20?i:Math.floor((i-20)/5),r=yi[s];a.p.set(r.x,r.y,.06+e*(s?.034:.038)),a.q.setFromAxisAngle(C.set(0,0,1),y*(s?.1:.2)+e*.1),a.k=(s?.11:.2)*(1-e*(s?.05:.03)),a.h=1/.3,a.d=.026/.16/a.k,a.g=s?q(F(_*5-(s-1)*.22-.4)):1}},(M,y,a)=>{let _=Math.floor(M/10),g=M%10,i=_%4,s=Math.floor(_/4),e=_===5,r=(i-1.5)*.74,h=(2.5-s)*.74,l=Math.sin(y*.8-i*.6-s*.45)*.14;if(a.q.identity(),g===0)a.p.set(r,h,l),a.k=.56,a.h=.56/.3,a.d=.09/.16/.56,a.g=e?1:0;else if(e&&g===9){let f=1+Math.sin(y*2.4)*.12;a.p.set(r+.27,h+.27,l+.1),a.k=.17*f,a.h=1/.3,a.d=.07/.16/a.k,a.g=1}else{let f=g-1,d=f%3,p=Math.floor(f/3),S=e?p<3&&d!==1:et[(_*9+f)%V]>.4||f===4;a.p.set(r+(d-1)*.15,h+(1-p)*.15,l+.07),a.k=S?.12:.001,a.h=1/.3,a.d=.05/.16/.12,a.g=e?0:et[_*3+1]>.55?1:0}},(M,y,a,_)=>{let g=.24*(1-q(F(_*1.6)))+Math.sin(y*.7)*.025,i=Math.cos(g),s=Math.sin(g),e=(h,l)=>l.set(h*2*i,1.05+h*2*s,0),r=(h,l)=>{a.k=h,a.h=l/.3/h,a.d=l/.16/h};if(a.g=0,a.q.identity(),M<20){let h=M/20*W;z.set(Math.cos(h),0,Math.sin(h)),a.p.copy(z).multiplyScalar(.38).setY(-2.1),ft(a.q,z,$.set(0,1,0),C.set(-z.z,0,z.x).negate()),r(.72,.09)}else if(M<50){let h=M-20;a.p.set(h%2?.05:-.05,-2.02+Math.floor(h/2)*.205,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2),r(.21,.1)}else if(M<90){let h=M-50,l=(Math.floor(h/2)+.5)/20*2-1;e(l,a.p).z=h%2?.06:-.06,a.q.setFromAxisAngle(C.set(0,0,1),g),r(.21,.09),a.g=1}else{let h=M<165?-1:1,l=M-(h<0?90:165);e(h,j);let f=j.y-1.55;if(l<20){let d=l%4,p=Math.floor(l/4),S=d/4*W+.4,A=(p+.5)/5;z.set(Math.cos(S)*.7,f+.08,Math.sin(S)*.7).sub(j),a.p.copy(j).addScaledVector(z,A),z.normalize(),ft(a.q,z,$.set(0,0,1).cross(z).normalize(),C.copy(z).cross($)),r(.33,.025)}else{let d=l-20,p=d<35,S=(p?d:d-35)/(p?35:20)*W,A=p?.72:.42;z.set(Math.cos(S),0,Math.sin(S)),a.p.copy(z).multiplyScalar(A).add(j).setY(f+(p?.06:-.12)),ft(a.q,C.set(-z.z,0,z.x),$.set(0,1,0),z.clone().negate()),a.q.multiply(R.setFromAxisAngle(z.set(1,0,0),p?.5:.2)),r(p?.14:.15,.1),a.g=p?1:0}}},(M,y,a)=>{if(a.q.identity(),M<216){let _=Math.floor(M/36),g=M%36/36*W+_*.3,i=(y*.22+_/6)%1,s=.55+i*2.7;z.set(Math.cos(g),0,Math.sin(g)),a.p.copy(z).multiplyScalar(s).setY(-.62+Math.sin(i*Math.PI)*.06),ft(a.q,C.set(-z.z,0,z.x),$.set(0,1,0),z.clone().negate()),a.k=s*W/36*.62*Math.sin(i*Math.PI)**.6+.001,a.h=.06/.3/a.k,a.d=.14/.16/a.k,a.g=F(1.25-i*1.5)}else{let _=M-216,g=_%4,i=Math.floor(_/4),s=g===0||g===3||i===0||i===5;a.p.set((g-1.5)*.19,-.05+(5-i)*.19,0),a.k=.17,a.h=1/.3,a.d=.08/.16/.17,a.g=s?0:.6+Math.sin(y*2.4)*.4}},(M,y,a,_)=>{if(a.g=0,M<75){let g=Math.floor(M/15),i=M%15,s=i%3,e=Math.floor(i/3),r=g/5*W;C.set(Math.cos(r),0,Math.sin(r)),z.set(-C.z,0,C.x),a.p.copy(C).multiplyScalar(2.3).addScaledVector(z,(s-1)*.23).setY(-.45+(4-e)*.23+Math.sin(y*.9+g)*.06),ft(a.q,z,$.set(0,1,0),C),a.k=.21,a.h=1/.3,a.d=.05/.16/.21,a.g=s===1&&e>0&&e<4?q(F(_*5-g*.6)):0}else if(M<120){let g=M-75,i=Math.floor(g/15),s=g%15/15*W+y*.1*(i===1?-1:1);z.set(Math.cos(s),0,Math.sin(s)),a.p.copy(z).multiplyScalar(.52).setY((i-1)*.3),ft(a.q,C.set(-z.z,0,z.x),$.set(0,1,0),z.clone().negate()),a.k=.2,a.h=.24/.3/.2,a.d=.1/.16/.2,a.g=i===1?1:0}else{let g=M-120,i=Math.floor(g/24),s=g%24,e=(Math.floor(s/2)+.5)/12,r=i/5*W;z.set(Math.cos(r),0,Math.sin(r)),a.p.copy(z).multiplyScalar(.62+e*1.5).setY(s%2?.04:-.04),ft(a.q,z,$.set(0,1,0),C.set(-z.z,0,z.x).negate()),a.k=.12,a.h=.035/.3/.12,a.d=.035/.16/.12;let h=Math.abs(e-(y*.45+i*.37)%1.4);a.g=F(1-h*7)*q(F(_*5-i*.6))}},(M,y,a,_)=>{let g,i;if(M<96)g=M/96*W+y*.04,i=1.95+M%2*.12,z.set(Math.cos(g),Math.sin(g),0),a.p.copy(z).multiplyScalar(i),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=M%2?.5:.34,a.h=.3,a.d=1.4,a.g=q(F(_*3.2-(g-y*.04)/W%1*2.2));else if(M<168){let s=M-96;g=s%36/36*W-y*.03,z.set(Math.cos(g),Math.sin(g),0),a.p.copy(z).multiplyScalar(1.5).setZ(s<36?.08:-.08),ft(a.q,$.set(-z.y,z.x,0),z.clone().negate(),C.set(0,0,1)),a.k=.27,a.h=.55,a.d=1.6,a.g=0}else{let s=M-168,e=Math.floor(s/24);g=s%24/24*W+e*.13,i=.38+e*.33,z.set(Math.cos(g),Math.sin(g),0),a.p.copy(z).multiplyScalar(i).setZ(.1-e*.04+Math.sin(y*1.1-e)*.03),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=.3,a.h=.45+e*.12,a.d=1.2,a.g=q(F(_*3-.3-e*.35))}},(M,y,a,_)=>{a.q.identity();let g=M>=60,i=g?M-60:M,s=0,e=0,r=0,h=g?Tt:Mt;for(let p=0;p<16;p++){if(i<h[p]){s=p%4,e=Math.floor(p/4),r=i;break}i-=h[p]}let l=g?.55+q(F(_*1.7))*.45:1,f=g?.5*l:.19,d=g?.165*l:.175;a.p.set((s-1.5)*f+(g?-.55:1.75),-1.9+(r+.5)*d,(e-1.5)*f+(g?-1.1:1.3)),a.k=f*.88,a.h=d*.84/.3/a.k,a.d=1/.16,a.g=g?r===h[e*4+s]-1?1:0:1},(M,y,a,_)=>{let g=Math.floor(M/10),i=M%10,s=.35+q(F(_*1.8+.15))*1.5,e=Math.PI/2+(g/23-.5)*s+Math.sin(y*.4)*.02,r=.55+i*.3;z.set(Math.cos(e),Math.sin(e),0),a.p.copy(z).multiplyScalar(r).setY(Math.sin(e)*r-2).setZ(g*.035-.4),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=.29,a.h=(.36+i*.012)/.3/.29,a.d=.03/.16/.29,a.g=i>6?g/23:0},(()=>{let y=[{c:[-1.6,.05],w:1.1,h:1.5,m:[-.32,.5,.22],b:[[-.05,.15,.75,.06],[-.12,-.1,.6,.06],[-.1,-.32,.7,.06]],d:[-.25,.4,.22],tone:.12,ms:1.5,mo:[.18,-.12],bs:.15},{c:[0,-.25],w:1.3,h:.78,m:[-.4,.12,.26],b:[[.2,.12,.55,.06],[.12,-.12,.7,.06]],d:[.15,-.4,-.3],tone:.5,ms:.6,mo:[.5,.05],bs:-.14},{c:[1.65,.3],w:1.5,h:.62,m:[-.5,0,.3],b:[[.2,.08,.8,.1],[.1,-.13,.6,.06]],d:[.3,.35,.16],tone:.85,ms:1,mo:[.32,-.06],bs:.2}],a=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/9%1,e=1-q(F((s-.92)/.06)),r=q(F((s-.15)/.35)),h=1-r,l=q(F((s-.52)/.08))*e;if(R.setFromEuler(lt.set(.12,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,_>=15||e<=.02){i.k=.001;return}let f=y[Math.floor(_/5)],d=_%5;if(d>1+f.b.length){i.k=.001;return}let p=f.d[2]*h,S=Math.cos(p),A=Math.sin(p),v=f.c[0]+f.d[0]*h,w=f.c[1]+f.d[1]*h,N=(B,X,tt)=>i.p.set(v+(B*S-X*A)*e,w+(B*A+X*S)*e,tt);if(d===0)N(0,0,0),i.q.setFromAxisAngle(C.set(0,0,1),p),a(i,f.w*e,f.h*e,.06),i.g=.04+.08*l;else if(d===1){let B=f.m[2]*(1+(f.ms-1)*h)*e;N(f.m[0]+f.mo[0]*h,f.m[1]+f.mo[1]*h,.08),i.q.setFromAxisAngle(C.set(0,0,1),p+Math.PI/4),a(i,B,B,.08),i.g=f.tone*h+r}else{let B=f.b[d-2];N(B[0]+f.bs*h*(d%2?1:-1),B[1],.05),i.q.setFromAxisAngle(C.set(0,0,1),p),a(i,B[2]*e,B[3]*e,.04),i.g=.18}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(M,y,a,_)=>{if(a.q.identity(),M>=216){let l=M-216;a.p.set(0,1.6-l*.135,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/2),a.k=.11,a.h=.05/.3/.11,a.d=.05/.16/.11,a.g=1;return}let g=M>=108,i=M%108,s=Math.floor(i/12),e=i%12,r=s===0?7:6+Math.floor(et[s*3+(g?40:0)]*6.99),h=e<r*q(F(_*2.4+.2-s*.12));a.p.set(g?2.45-e*.19:-2.45+e*.19,1.5-s*.34-(s?.14:0),Math.sin(y*.6+s*.5+(g?1:0))*.04),a.k=h?.195:.001,a.h=(s?.15:.22)/.3/.195,a.d=.1/.16/.195,a.g=s===0?1:0},(M,y,a)=>{if(a.q.identity(),M<200){let r=M>=100,h=M%100;a.p.set(r?.9:-.9,-.6+h*.007,0),a.k=1.7,a.h=.0062/.3/1.7,a.d=2.3/.16/1.7,a.g=h%11===5?1:h===99?.22:0;return}let _=M-200,g=(_+.5)/40*1.7,i=y*.16%1,s=q(F(i*1.35))*Math.PI,e=s-Math.sin(s)*.55*(g/1.7);a.p.set(Math.cos(e)*g,.1+Math.sin(e)*g,0),a.q.setFromAxisAngle(C.set(0,0,1),e),a.k=.048,a.h=.008/.3/.048,a.d=2.3/.16/.048,a.g=1},(M,y,a,_)=>{let g=q(F(_*1.4))*.82+.04,i=s=>Math.PI/2-s*W;if(a.g=0,M<60){let s=i(M/60),e=M%5===0;z.set(Math.cos(s),Math.sin(s),0),a.p.copy(z).multiplyScalar(1.88-(e?.07:0)),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=e?.32:.17,a.h=(e?.07:.045)/.3/a.k,a.d=.08/.16/a.k,a.g=e?1:0}else if(M<132){let s=M-60,e=s%36/36*W;z.set(Math.cos(e),Math.sin(e),0),a.p.copy(z).multiplyScalar(2.18).setZ(s<36?.08:-.08),ft(a.q,$.set(-z.y,z.x,0),z.clone().negate(),C.set(0,0,1)),a.k=.39,a.h=.55,a.d=1.2}else if(M<204){let s=(M-132)/72,e=i(s),r=s<g;z.set(Math.cos(e),Math.sin(e),0),a.p.copy(z).multiplyScalar(1.02).setZ(-.05),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=r?1.35:.001,a.h=.06/.3/1.35,a.d=.03/.16/1.35,a.g=1}else if(M<224){let s=M-204,e=i(g),r=Math.floor(s/2)/10;z.set(Math.cos(e),Math.sin(e),0),a.p.copy(z).multiplyScalar(-.25+r*1.85).setZ(.12+s%2*.04),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=.2,a.h=.07/.3/.2,a.d=.05/.16/.2,a.g=1}else{let s=M-224;if(a.q.identity(),a.p.set(s<8?0:(s<12?-1:1)*0,2.3+s%8*.07,0),s>=8){let e=i(s<12?-.08:.08);a.p.set(Math.cos(e)*(2.32+s%4*.07),Math.sin(e)*(2.32+s%4*.07),0),a.q.setFromAxisAngle(C.set(0,0,1),e)}a.k=s<8?.4-(s===7?0:.12):.07,a.h=s<8?.065/.3/a.k:.22/.3/.07,a.d=.2/.16/a.k,a.g=s===7?1:0}},(M,y,a,_)=>{let g=Math.floor(M/24),i=M%24,e=Math.round(7+g*1.45+Math.sin(g*1.7)*1.6)*q(F(_*1.8+.2-g*.06));a.q.identity(),a.p.set((g-4.5)*.5,-2.05+i*.165,0),a.k=i<e?.4:.001,a.h=.14/.3/.4,a.d=.4/.16/.4,a.g=g===9||i===Math.ceil(e)-1?1:0},(M,y,a,_)=>{let g=M%12,i=Math.floor(M/12),s=_*24-2,e=Math.abs(i-s)<.8;if(a.q.identity(),a.p.set((g-5.5)*.36+(g===11?.12:0),(9.5-i)*.205,e?.16:0),g===11){a.k=i&&i<s?.13:.001,a.h=1/.3,a.d=.06/.16/.13,a.g=1;return}let r=i&&g>1&&et[M]>.84;a.k=r?.001:g===0?.33:.3,a.h=(i?.1:.13)/.3/a.k,a.d=.05/.16/a.k,a.g=i===0?1:e?.4:0},(M,y,a,_)=>{let g=M>=120,i=M%120,s=Math.floor(i/12),e=i%12,r=s===0||s===5,h=r?5:7+Math.floor(et[s*5+(g?61:0)]*4.99),l=.55-q(F(_*1.6))*.3,f=2.55-e*.2,d=g?1:-1;a.p.set(d*f*Math.cos(l),1.3-s*.29-(s>4?.12:0),-f*Math.sin(l)),a.q.setFromAxisAngle($.set(0,1,0),d*l),a.k=e<h?.18:.001,a.h=(r?.17:.11)/.3/.18,a.d=.06/.16/.18,a.g=r?1:0},(()=>{let a=[[[0,.98,1.2,.18,1],[0,.68,1.5,.06,.3],[0,.52,1.1,.06,.3]],[[-.6,.45,.24,.3,.3],[-.2,.55,.24,.5,.3],[.2,.65,.24,.7,.3],[.6,.77,.24,.95,1],[0,.29,1.6,.03,.3]],[[-.4,.78,.9,.42,.25],[.5,.62,.6,.3,.25],[.15,1,.2,.2,1,Math.PI/4]]],_=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/10%1,r=1-q(F((e-.93)/.05)),h=q(F((e-.1)/.35)),l=q(F((e-.5)/.12))*r;if(R.setFromEuler(lt.set(.42,-.42+Math.sin(i*.2)*.12,0)),s.q.identity(),s.g=0,g===0)s.p.set(0,-.4,0),_(s,4.2,.1,1.5),s.g=.06;else if(g<5){let f=g-1;s.p.set(f%2?1.8:-1.8,-.4-.55,f<3?.55:-.55),_(s,.1,1,.1),s.g=.04}else if(g<17){let f=g-5,d=f>>1,p=f%2,S=[-1.2,0,1.2][d%3],A=d<3?1:-1;p?(s.p.set(S,-.4-.05,A*1.32),_(s,.55,.7,.08)):(s.p.set(S,-.4-.32,A*1.05),_(s,.55,.08,.5)),s.g=.08}else if(g===17)s.p.set(2.6,-.4-.32,0),_(s,.5,.08,.55),s.g=.1+.4*l;else if(g===18)s.p.set(2.88,-.4-.05,0),_(s,.08,.7,.55),s.g=.1+.4*l;else if(g===19)s.p.set(0,.75,-1.95),_(s,2.75,1.6,.05),s.g=0;else if(g===20)s.p.set(0,.75,-1.9),_(s,2.55,1.42,.04),s.g=.1;else if(g<26){let f=Math.max(0,i/10*3),d=Math.floor(f)%3,p=a[d][g-21];if(!p){s.k=.001;return}let S=q(F(f%1/.12));s.p.set(p[0],p[1],-1.85),s.q.setFromAxisAngle(C.set(0,0,1),p[5]||0),_(s,p[2]*S+.001,p[3]*S,.03),s.g=p[4]}else if(g<28){if(r<=.02){s.k=.001;return}let f=-1.7+3.6*h,d=-.4+.09;if(g===26)s.p.set(f,d,0),_(s,.6,.07,.8),s.g=.3;else{let p=l*Math.PI*.96,S=f-.3;s.p.set(S+Math.cos(p)*.3,d+.045+Math.sin(p)*.3,0),s.q.setFromAxisAngle(C.set(0,0,1),p),_(s,.6,.025,.82),s.g=1}}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(M,y,a,_)=>{let g=M%12,i=Math.floor(M/12),s=bt.findIndex(([A,v,w,N])=>g>=A&&g<v&&i>=w&&i<N),[e,r,h,l]=bt[s],f=1-q(F(_*1.7)),d=((e+r)/2-6)*.25,p=(10-(h+l)/2)*.17;a.q.setFromEuler(lt.set(0,(s-2.5)*.12*f,0)),a.p.set((g-5.5)*.25+d*(f*.8+.07),(9.5-i)*.17+p*(f*.8+.1),(s%3-1)*f*.7+(s===1?.12:0));let S=g===e||g===r-1||i===h||i===l-1;a.k=.235,a.h=.16/.3/.235,a.d=(S?.07:.04)/.16/.235,a.g=s===1||s===4&&i===h?1:s===0&&i>h+1&&i<l-1&&g>e&&g<r-1?.18:0},(()=>{let y=[[-.2,.18,.5,.07],[0,.05,.82,.05],[0,-.07,.82,.05],[-.05,-.19,.72,.05]],a=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/10%1,e=1-q(F((s-.92)/.06));if(R.setFromEuler(lt.set(.14,.28+Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(_<40){let r=Math.floor(_/5),h=_%5,l=r>>2,f=r%4,d=-1.65+f*1.1,p=l?-.05:.72;if(l===0){let S=.12+f*.08,A=q(F((s-S)/.14));if(h===0)i.p.set(d,p,0),a(i,1,.62,.04),i.g=.06+.06*A;else if(h===1){let v=y[0],w=v[0]*(1-A),N=v[1]*(1-A)+.02*A;i.p.set(d+w,p+N,.04),a(i,v[2]+(.5-v[2])*A,v[3]+(.26-v[3])*A,.05),i.g=.35+.65*A}else{let v=y[h-1],w=-1.2+(f*3+h-2)*.2,N=-1,B=d+v[0]+(w-d-v[0])*A,X=p+v[1]+(N-p-v[1])*A+Math.sin(A*Math.PI)*.35;i.p.set(B,X,.04+.2*Math.sin(A*Math.PI)),a(i,v[2]*(1-.75*A),v[3],.04),i.g=.3}}else{let S=.5+f*.06,A=q(F((s-S)/.14)),v=1-.6*A,w=d+(-1.05+f*.7-d)*A,N=p+(-1-p)*A,B=h?y[h-1]:[0,0,1,.62];i.p.set(w+B[0]*v,N+B[1]*v,(h?.04:0)+.15*Math.sin(A*Math.PI)),a(i,B[2]*v,B[3]*v,.04),i.g=h?.3:.05}}else if(_<43){let r=[[0,-1.12,3.4,.06,.9],[-1.68,-.98,.06,.32,.9],[1.68,-.98,.06,.32,.9]][_-40];i.p.set(r[0],r[1],0),a(i,r[2],r[3],r[4]),i.g=.2}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(M,y,a,_)=>{if(a.q.identity(),M<160){let v=M%10,w=Math.floor(M/10),N=w%4===0?5:7+Math.floor(et[w*7]*3.99);a.p.set((v-4.5)*.26,(7.5-w)*.2,-.1),a.k=v<N?.23:.001,a.h=(w%4===0?.1:.07)/.3/.23,a.d=.04/.16/.23,a.g=0;return}let g=-.95,i=.05,s=-.3,e=-.75,r=1.3,h=1.25,l=Math.hypot(s-g,e-i),f=Math.hypot(r-s,h-e),d=(M-160+.5)/80*(l+f),p=q(F(_*2.2+.05))*(l+f),S=d<l,A=S?d/l:(d-l)/f;a.p.set(S?g+(s-g)*A:s+(r-s)*A,S?i+(e-i)*A:e+(h-e)*A,.35),a.q.setFromAxisAngle(C.set(0,0,1),S?Math.atan2(e-i,s-g):Math.atan2(h-e,r-s)),a.k=d<p?.075:.001,a.h=.24/.3/.075,a.d=.14/.16/.075,a.g=1},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=[-2.4,-.8,.8,2.4],i=(r,h,l,f,d,p,S)=>{a.p.set(r+(d%l-(l-1)/2)*p,h+(Math.floor(d/l)-(f-1)/2)*p,0),a.k=S?p*.9:.001,a.h=1/.3,a.d=.06/.16/a.k},s=(r,h,l,f,d,p)=>{let S=l-r,A=f-h,v=Math.hypot(S,A);a.p.set(r+S*d,h+A*d,-.03),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A,S)),a.k=p?v/6.5:.001,a.h=.025/.3/a.k,a.d=.025/.16/a.k},e=_*2.4+.25;if(M<20)i(0,1.8,5,4,M,.16,!0),a.g=1;else if(M<84){let r=M-20,h=Math.floor(r/16);i(g[h],.45,4,4,r%16,.14,e>.3),a.g=h===1?1:0}else if(M<192){let r=M-84,h=Math.floor(r/9),l=Math.floor(h/3);i(g[l]+(h%3-1)*.52,-.95,3,3,r%9,.12,e>1+h*.06),a.g=l===1&&h%3===0?1:0}else if(M<216){let r=M-192,h=Math.floor(r/6);s(0,1.5,g[h],.75,(r%6+.5)/6,e>.3),a.g=h===1?.6:0}else{let r=M-216,h=Math.floor(r/2),l=Math.floor(h/3);s(g[l],.17,g[l]+(h%3-1)*.52,-.77,(r%2+.5)/2,e>1+h*.06),a.g=l===1&&h%3===0?.6:0}},(M,y,a,_)=>{a.q.identity();let g=e=>-1.15+(e+2.4)/4.8*2.3+Math.sin(e*2.2)*.18+Math.sin(e*5.1)*.06;if(M<50){let e=M>=30,r=e?M-30:M;a.p.set(e?-2.55:-2.4+r*.165,e?-1.5+r*.15:-1.55,-.05),a.k=e?.03:.15,a.h=(e?.14:.03)/.3/a.k,a.d=.04/.16/a.k,a.g=0;return}let i=-2.4+q(F(_*1.8+.1))*4.8;if(M<230){let e=(M-50+.5)/180,r=-2.4+e*4.8,h=g(r),l=(g(r+.01)-h)/.01;a.p.set(r,h,0),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan(l)),a.k=r<i?.032*Math.hypot(1,l):.001,a.h=.06/.3/Math.max(a.k,.001),a.d=.06/.16/Math.max(a.k,.001),a.g=.15;return}let s=-2.4+(M-230+.5)/10*4.8;a.p.set(s,g(s),.03),a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),a.k=s<i?.15:.001,a.h=1/.3,a.d=.1/.16/.15,a.g=1},(M,y,a,_)=>{let g=1-(M+.5)/V*2,i=M*2.39996+y*.08,s=Math.sqrt(1-g*g),e=q(F(_*1.6-et[M]*.3));C.set(Math.cos(i)*s,g,Math.sin(i)*s),j.set((et[M]-.5)*7,(et[(M*7+1)%V]-.5)*4.6,(et[(M*13+2)%V]-.5)*4),a.p.copy(j).lerp(C.clone().multiplyScalar(1.85),e),z.set(-C.z,0,C.x).normalize(),$.crossVectors(C,z),ft(a.q,z,$,C),a.q.slerp(R.setFromEuler(lt.set(et[M]*6,et[M*3%V]*6,0)),1-e),a.k=.28,a.h=1.15,a.d=.9,a.g=M%7===0?1:0},(()=>{let y=[[-2.3,.85],[2.3,.85],[-2.3,-.85],[2.3,-.85]],a=[.42,.14,-.14,-.42],_=[[[0,0,.95,.68,0,.08],[0,.27,.95,.1,0,.6]],[[0,.12,.34,.34,Math.PI/4,1],[0,-.2,.06,.34,0,.6]],[[0,0,.9,.7,0,.08],[0,.17,.66,.06,0,.35],[0,-.03,.66,.06,0,.35]],[[0,0,.8,.8,0,.08],[0,.14,.24,.24,0,.5],[0,-.17,.5,.06,0,.35]]],g=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.92)/.06)),l=q(F((r-.62)/.08));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)e.p.set(0,0,0),g(e,1.6,1.6,.06),e.g=.07+.08*l;else if(i===1)e.p.set(0,.68,.04),g(e,1.6,.14,.07),e.g=.9;else if(i<6)e.p.set(0,a[i-2],.02),g(e,1.3,.16,.04),e.g=.04;else if(i<16){let f=i-6,d=f<2?0:f<4?1:f<7?2:3,p=_[d][f-[0,2,4,7][d]];e.p.set(y[d][0]+p[0],y[d][1]+p[1],0),e.q.setFromAxisAngle(C.set(0,0,1),p[4]),g(e,p[2],p[3],.06),e.g=p[5]}else if(i<20){let f=i-16,d=q(F((r-.12-f*.1)/.13));if(d<=.01){e.k=.001;return}let p=y[f][0]*(1-d),S=y[f][1]+(a[f]-y[f][1])*d;e.p.set(p,S,.08+.4*Math.sin(d*Math.PI)),g(e,.55+.6*d,.13,.05),e.g=f===2?d<1?.15:.15+.85*l:.75}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(M,y,a,_)=>{let g=y*.9;if(a.g=0,M<120){let i=Math.floor(M/40),s=M%40/40*W,e=.8+i*.7;z.set(Math.cos(s),Math.sin(s),0),a.p.copy(z).multiplyScalar(e),ft(a.q,$.set(-z.y,z.x,0),z.clone().negate(),C.set(0,0,1)),a.k=e*W/40*.8,a.h=.035/.3/a.k,a.d=.05/.16/a.k}else if(M<180){let i=M-120,s=i<24?0:(i-23)*.06,e=g-s,r=i<24?.092:2.2;z.set(Math.cos(e),Math.sin(e),0),a.p.copy(z).multiplyScalar(i<24?.1+i*.092:1.15).setZ(.02),ft(a.q,z,$.set(-z.y,z.x,0),C.set(0,0,1)),a.k=r,a.h=(i<24?.06:.025)/.3/r,a.d=.03/.16/r,a.g=i<24?1:F(.6-s*.9)}else{let i=M-180,s=et[i*3%V]*W,e=.35+et[(i*5+1)%V]*1.8,r=((g-s)%W+W)%W;a.p.set(Math.cos(s)*e,Math.sin(s)*e,.05+F(1-r/2)*.15),a.q.identity(),a.k=i<18+_*42?.13:.001,a.h=1/.3,a.d=.1/.16/.13,a.g=F(1-r/2.2)}},(M,y,a,_)=>{if(M<96){let l=M%12,f=Math.floor(M/12);a.q.identity(),a.p.set((l-5.5)*.38,-2,(f-3.5)*.38),a.k=.34,a.h=.06/.3/.34,a.d=.34/.16/.34,a.g=(l+f)%7===3?.7:0;return}let g=M-96,i=Math.floor(g/3),s=g%3,e=i*.3+y*.4,r=i<_*64+10,h=-1.8+i*.082;if(a.q.setFromAxisAngle($.set(0,1,0),-e),s<2){let l=s?-1:1;a.p.set(Math.cos(e)*.62*l,h,Math.sin(e)*.62*l),a.k=r?.22:.001,a.h=.08/.3/.22,a.d=.14/.16/.22,a.g=s?0:1}else a.p.set(0,h,0),a.k=r?1.15:.001,a.h=.025/.3/1.15,a.d=.025/.16/1.15,a.g=.2},(M,y,a)=>{a.q.identity(),a.g=0;let _=(l,f,d,p,S,A)=>{a.p.set(l,f,d),a.k=p,a.h=S/.3/p,a.d=A/.16/p},g=M<120?-.8:.8,i=M%120;if(i<4){i<2?_(g+(i?.72:-.72),0,0,.07,3.75,.62):_(g,i===2?1.85:-1.85,0,1.51,.07,.62);return}let s=i-4,e=Math.floor(s/11),r=s%11,h=1.53-e*.34;if(e>9){a.k=.001;return}if(r===0)_(g,h,0,1.34,.29,.5);else if(r<7)_(g-.58+(r-1)*.09,h,.26,.06,.16,.03);else{let l=et[(M*7+r)%V],f=Math.sin(y*(1.5+l*3)+l*20)>.2-l*.6;_(g+.2+(r-7)*.13,h,.27,.07,.07,.04),a.g=f?1:.08}},(M,y,a,_)=>{let g=Math.floor(M/20),i=M%20,s=(g*7+3)%20,e=y*.7%12,r=g===Math.floor(e)&&i===s;a.q.identity(),a.p.set(-2.25+g%4*1.5+(i%5-2)*.25,1.3-Math.floor(g/4)*1.3-(Math.floor(i/5)-1.5)*.25,i===s?.08+(r?.25:0):0),a.k=.21,a.h=.21/.3/.21,a.d=(i===s?.14:.07)/.16/.21,a.g=i===s?g<e?.55:1:g<e?.12:0},(M,y,a)=>{let _=y*.15,g=[.45,.87+_],i=(p,S,A)=>j.set(Math.cos(p)*Math.cos(S)*A,Math.sin(p)*A,Math.cos(p)*Math.sin(S)*A);if(M<200){let p=1-(M+.5)/200*2,S=Math.asin(p),A=M*2.39996+_;i(S,A,1.8),a.p.copy(j),C.copy(j).normalize(),z.set(-C.z,0,C.x).normalize(),$.crossVectors(C,z),ft(a.q,z,$,C);let v=i(g[0],g[1],1).clone(),w=C.dot(v);a.k=.26,a.h=1/.3,a.d=.05/.16/.26,a.g=w>.96?1:w>.9?.35:0;return}let s=M-200,e=Math.floor(s/10),r=(s%10+.5)/10,h=[[.9,-.5],[-.3,1.9],[.15,-1.2],[-.6,.4]][e],l=(y*.35+e*.27)%1.4/1,f=i(g[0],g[1],1).clone(),d=i(g[0]+h[0],g[1]+h[1],1).clone();a.p.copy(f.lerp(d,r).normalize().multiplyScalar(1.85+Math.sin(r*Math.PI)*.55)),a.q.identity(),a.k=r<l?.1:.001,a.h=1/.3,a.d=.1/.16/.1,a.g=1},(M,y,a,_)=>{a.g=0;let g=(A,v,w,N,B,X)=>{a.p.set(A,v,w),a.k=N,a.h=B/.3/N,a.d=X/.16/N};if(a.q.identity(),M<25){g((M%5-2)*.4,-1.6,(Math.floor(M/5)-2)*.4,.38,.05,.38);return}if(M<85){let A=M-25,v=Math.floor(A/15),w=A%15%5,N=Math.floor(A%15/5),B=(w-2)*.4,X=-1.4+N*.4;v<2?g(B,X,v?-1:1,.38,.38,.05):(a.q.setFromAxisAngle($.set(0,1,0),Math.PI/2),g(v===2?-1:1,X,B,.38,.38,.05)),a.g=N===2&&v===0?.25:0;return}let i=q(F(_*1.6))*1.95;if(M<110){let A=M-85,v=(A%5-2)*.4,w=(Math.floor(A/5)+.5)*.4;a.q.setFromAxisAngle(z.set(1,0,0),-i),g(v,-.4+w*Math.sin(i),-1+w*Math.cos(i),.38,.05,.38);return}let s=q(F(_*1.6-.35)),e=M-110,r=[[-.55,0,.42,.42,.42,1],[.05,.25,.62,.82,.05,0],[.32,.12,.62,.82,.05,0],[.6,-.1,.3,.3,.3,1],[-.05,-.3,.9,.12,.12,1]];if(e>=r.length){a.k=.001;return}let[h,l,f,d,p,S]=r[e];a.q.setFromAxisAngle($.set(0,1,0),Math.sin(y*.6+e)*.25),g(h,-1.2+s*(1.9+e*.12)+Math.sin(y*1.1+e*1.7)*.05*s,l,f,d,p),a.g=S},(M,y,a,_)=>{let g=Math.floor(M/24),i=M%24,s=(g+y*(.7+_*1.2))%10,e=i/24*W+g*.13,r=-8+s*.95,h=F(s*.8)*F((10-s)*1.5);a.p.set(Math.cos(e)*1.6,Math.sin(e)*1.6,r),ft(a.q,z.set(0,0,1),$.set(-Math.sin(e),Math.cos(e),0),C.set(-Math.cos(e),-Math.sin(e),0)),a.k=.7*h+5e-4,a.h=.3/.3/.7,a.d=.05/.16/.7,a.g=i%6===g%6?h:0},(M,y,a)=>{a.q.identity(),a.g=0;let _=(r,h,l,f,d,p)=>{a.p.set(r,h,l),a.k=f,a.h=d/.3/f,a.d=p/.16/f},g=(y*.16+.62)%1,i=q(F((g-.35)/.2))*(1-q(F((g-.9)/.1)));if(M<84){_((M%12-5.5)*.3,(Math.floor(M/12)-3)*.3,0,.28,.28,.06);return}if(M<120){let r=M-84,h=0;for(;r>=11-h*2;)r-=11-h*2,h++;let l=(r-(10-h*2)/2)*.3,f=(h+.5)*.3,d=Math.PI*.78*(1-i);a.q.setFromAxisAngle(z.set(1,0,0),d),_(l,1.05-f*Math.cos(d),.12-f*Math.sin(d),.28,.28,.05),a.g=h===5?.4:0;return}let s=q(F(g/.32)),e=2.4-s*2.4;if(M===120){_(0,e,-.12,3.1,1.85,.03),a.g=.1;return}if(M<133){let r=M-121;_(-.2+r%2*1.35-(r%2?.35:0),e+.6-Math.floor(r/2)*.22,-.09,r%2?.7:1.9,.07,.02);return}if(M===133){let r=q(F((g-.55)/.08))*(1-q(F((g-.88)/.04)));a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),_(0,-.72,.22,.42*r+5e-4,.42*r+5e-4,.12*r+5e-4),a.g=1;return}a.k=.001},(M,y,a,_)=>{if(a.g=0,M<40){let d=M/40*7.2,p=1.6,S=2,A,v;d<p?(A=1,v=-.8+d):d<p+S?(v=.8,A=1-(d-p)):d<2*p+S?(A=-1,v=.8-(d-p-S)):(v=-.8,A=-1+(d-2*p-S)),a.p.set(0,A,v),a.q.identity(),a.k=.08,a.h=.17/.3/.08,a.d=.17/.16/.08,a.g=.7;return}let g=M-40,i=(et[g]+y*.1)%1,s=-2.9+i*5.8,e=g%4===0,r=(et[(g*7+3)%V]-.5)*1.5,h=(et[(g*13+5)%V]-.5)*1.2,l=!e&&s>0?s*s*.9:0,f=F(i*12)*F((1-i)*12)*(l?F(1-l/2.5):1);a.p.set(s,r*(e&&s>0?1-F(s/2.4)*.6:1)-l,h*(e&&s>0?1-F(s/2.4)*.6:1)),a.q.setFromAxisAngle(C.set(0,0,1),l?-l*.6:0),a.k=.3*f+5e-4,a.h=.2/.3/.3,a.d=.03/.16/.3,a.g=e?1:0},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<120){let i=Math.floor(M/5),s=M%5,e=(i%6-2.5)*.66,r=(1.5-Math.floor(i/6))*.66;s===0?g(e,r,-.25,.62,.62,.03):s<3?g(e,r+(s===1?.31:-.31),0,.64,.03,.5):g(e+(s===3?-.31:.31),r,0,.03,.64,.5),a.g=(i===0||i===9||i===17)&&s===1?.8:0;return}if(M<144){let i=M-120,s=(i%6-2.5)*.66,e=(1.5-Math.floor(i/6))*.66,r=i*7%24,h=q(F(_*1.7*24/20-r/20));a.q.setFromAxisAngle(z.set(1,0,0),-.25*h),g(s,e-.12,1.1-h*1.05,h>.02?.46:.001,.3,.03),a.g=i===0||i===9||i===17?1:.2;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=F(_*1.25)*64,i=(l,f,d)=>{a.p.set(l+(f%4-1.5)*.4,(Math.floor(f/16)-1.5)*.4,(Math.floor(f/4)%4-1.5)*.4),a.k=d?.34:.001,a.h=1/.3,a.d=.34/.16/.34};if(M<64){i(-1.9,63-M,63-M>=g),a.g=0;return}if(M<128){i(1.9,M-64,M-64<g),a.g=(M-64)%9===0?.8:0;return}let s=M-128,e=(s/112+y*.25)%1,r=-1.9+e*3.8,h=g>.5&&g<63.5;a.p.set(r,.9+Math.sin(e*Math.PI)*1.1,Math.sin(e*W*2+s)*.08),a.k=h?.11*Math.sin(e*Math.PI)+5e-4:.001,a.h=1/.3,a.d=.11/.16/.11,a.g=1},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<15){let i=Math.floor(M/5),s=M%5,e=(i-1)*1.1;s<2?g(e,s?-1.12:1.12,0,1.04,.04,1):s<4?g(e+(s===2?-.51:.51),0,0,.04,2.28,1):g(e,0,-.5,1,2.24,.04);return}if(M<75){let i=M-15,s=Math.floor(i/5),e=i%5,r=s%3,h=Math.floor(s/3),l=(r-1)*1.1,f=.825-h*.55,d=s===4,p=d?q(F(_*1.6))*.95:0;e===0?g(l,f,.5+p,.96,.5,.05):e===1?(g(l,f+.08,.56+p,.3,.05,.06),a.g=d?1:.45):e===2?g(l,f-.22,p,d?.9:.001,.03,.95):g(l+(e===3?-.45:.45),f-.1,p,d?.03:.001,.25,.95);return}if(M<83){let i=M-75,s=q(F(_*1.6))*.95;g(0,.275-.05+(i===3?.06:0),s-.38+i*.1,.8,.34,.02),a.g=i===3?1:.15;return}a.k=.001},(M,y,a)=>{if(M<220){let i=M%5,s=Math.floor(M/5),e=[[-1.35,-.05,0,.85],[-.45,.35,.1,1.1],[.6,.28,-.05,1],[1.45,-.1,0,.72],[.1,-.3,.25,.9]][i],r=1-(s+.5)/44*2,h=s*2.39996,l=Math.sqrt(1-r*r),f=e[3]*(.82+et[M]*.22)*(1+Math.sin(y*.7+i)*.03);a.p.set(e[0]+Math.cos(h)*l*f,Math.max(e[1]+r*f*.8,-.65)+Math.sin(y*.6+i)*.05,e[2]+Math.sin(h)*l*f),a.q.setFromEuler(lt.set(et[M]*6+y*.1,et[M*3%V]*6,0)),a.k=.22*(.8+et[M*5%V]*.45),a.h=1/.3,a.d=1/.16,a.g=M%9===0?1:0;return}let _=M-220,g=(y*.45+et[_+30])%1;a.q.identity(),a.p.set(-1.6+_*.17,-.75-g*1.5,(et[_+60]-.5)*.6),a.k=.03,a.h=.22*F((1-g)*4)/.3/.03+.01,a.d=.03/.16/.03,a.g=1},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r)=>{a.p.set(i,s,e),a.k=r,a.h=1/.3,a.d=1/.16};if(M<160){g(-1.5+(M%8-3.5)*.22,(Math.floor(M/8)%5-2)*.22,(Math.floor(M/40)-1.5)*.22,.18);return}if(M<224){let i=M-160,s=q(F(_*1.6)),e=i%4-1.5,r=Math.floor(i/16)-1.5,h=Math.floor(i/4)%4-1.5;j.set(-.6+e*.22,r*.22,h*.22),$.set(1.35+e*.36,r*.36+Math.sin(y*.8)*.05*s,h*.36),a.p.copy(j).lerp($,s),a.p.y+=Math.sin(s*Math.PI)*.6,a.k=.18+s*.14,a.h=1/.3,a.d=1/.16,a.g=s*(i%5===0?1:.15);return}a.k=.001},(M,y,a)=>{if(a.g=0,M<27){a.q.setFromAxisAngle($.set(0,1,0),y*.2),a.p.set((M%3-1)*.36,(Math.floor(M/9)-1)*.36,(Math.floor(M/3)%3-1)*.36).applyQuaternion(a.q),a.k=.32,a.h=1/.3,a.d=1/.16,a.g=M===13?1:.1;return}let _=M-27,g=Math.floor(_/48),i=_%48,s=1.45+g*.22;if(g>3){a.k=.001;return}let e=[[1.2,.3],[.4,1.1],[-.9,.6],[.2,-.4]][g];if(R.setFromEuler(lt.set(e[0],e[1]+y*.05,0)),i<40){let l=i/40*W;a.p.set(Math.cos(l)*s,Math.sin(l)*s,0).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)),a.k=.18,a.h=.06/.3/.18,a.d=.06/.16/.18,a.g=.3;return}let r=i-40,h=y*(.35+g*.12)+g*1.6;a.p.set(Math.cos(h)*s+(r%2-.5)*.17,Math.sin(h)*s+(Math.floor(r/2)%2-.5)*.17,(Math.floor(r/4)-.5)*.17).applyQuaternion(R),a.q.copy(R),a.k=.15,a.h=1/.3,a.d=1/.16,a.g=1},(M,y,a,_)=>{let g=Math.floor(M/6),i=M%6;if(a.q.identity(),g>35){a.k=.001;return}let s=1.2+et[g]*1.6+q(F(_*1.5))*(1.4+et[g+40]*1.8)+Math.sin(y*.8+g)*.12,e=F(s-i);a.p.set((g%6-2.5)*.44,-1.3+i*.44,(Math.floor(g/6)-2.5)*.44),a.k=.38*e+5e-4,a.h=1/.3,a.d=1/.16,a.g=s-i>0&&s-i<=1?1:0},(M,y,a,_)=>{if(a.g=0,M<156){let g=M<72?0:M<120?1:2,i=M-[0,72,120][g],s=[6,4,3][g],e=Math.floor(i/s),r=(i%s+.5)/s*2-1,h=[1.6,1.1,.68][g]*(1+(1-q(F(_*1.5)))*.35),l=Math.floor(e/4),f=e&1?1:-1,d=e&2?1:-1,p=[0,0,0],S=[0,1,2].filter(v=>v!==l);p[l]=r*h,p[S[0]]=f*h,p[S[1]]=d*h;let A=g===1?-1:1;R.setFromEuler(lt.set(.5+y*.12*A,y*.17*A+g,0)),a.p.set(p[0],p[1],p[2]).applyQuaternion(R),l===0?Rt.identity():l===1?Rt.setFromAxisAngle(C.set(0,0,1),Math.PI/2):Rt.setFromAxisAngle($.set(0,1,0),-Math.PI/2),a.q.copy(R).multiply(Rt),a.k=2*h/s*.78,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=g===2?.35:0;return}if(M<183){let g=M-156;a.q.setFromAxisAngle($.set(0,1,0),-y*.3),a.p.set((g%3-1)*.23,(Math.floor(g/9)-1)*.23,(Math.floor(g/3)%3-1)*.23).applyQuaternion(a.q),a.k=.21,a.h=1/.3,a.d=1/.16,a.g=1;return}a.k=.001},(M,y,a)=>{a.q.identity(),a.g=0;let _=-2.7+y*.45%1.25/1*5.4;if(M<192){let i=(M%16-7.5)*.3,s=(Math.floor(M/16)-5.5)*.3,e=et[M*17%V]<.075&&i<_,r=F(1-Math.abs(i-_)/.35);a.p.set(i,s,e?.16:r*.08),a.k=.27,a.h=1/.3,a.d=(e?.12:.06)/.16/.27,a.g=e?1:r*.25;return}let g=M-192;if(g>=26){a.k=.001;return}a.p.set(_,-1.85+g*.148,.2),a.k=.05,a.h=.13/.3/.05,a.d=.05/.16/.05,a.g=1},(M,y,a)=>{a.q.identity(),a.g=0;let _=[16,29,51,66,80,94],g=p=>[(p%12-5.5)*.34,(Math.floor(p/12)-4)*.34];if(M<108){let[p,S]=g(M);a.p.set(p,S,0),a.k=_.includes(M)?.001:.32,a.h=1/.3,a.d=.14/.16/.32;return}let i=M-108,s=(et[i]+y*.22)%1,e=i%5===0,r,h;e?[r,h]=g(_[Math.floor(i/5)%6]):(r=(et[(i*7+1)%V]-.5)*3.8,h=(et[(i*11+2)%V]-.5)*2.8);let l=2.8-s*5,f=e?l:Math.max(l,.16),d=F(s*10)*F(e?(1-s)*10:1-(.16-l)*2.5);a.p.set(r,h,f),a.k=(e?.13:.09)*d+5e-4,a.h=1/.3,a.d=(e?.35:.09)/.16/(e?.13:.09),a.g=e?1:0},(M,y,a,_)=>{a.q.setFromAxisAngle($.set(0,1,0),y*.08),a.g=0;let g=.32+q(F(_*1.5))*.5;if(M<144){let i=Math.floor(M/36),s=M%36,e=s===(i*13+7)%36;a.p.set((s%6-2.5)*.4,(i-1.5)*g+(e?.08:0),(Math.floor(s/6)-2.5)*.4).applyQuaternion(a.q),a.k=.36,a.h=(e?.1:.05)/.3/.36,a.d=.36/.16/.36,a.g=e?1:i===3?.08:0;return}if(M<148){let i=M-144;a.p.set((i%2?1:-1)*1.22,0,(i>1?1:-1)*1.22).applyQuaternion(a.q),a.k=.04,a.h=(g*3+.3)/.3/.04,a.d=.04/.16/.04,a.g=.5;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(S,A,v,w,N,B)=>{a.p.set(S,A,v),a.k=w,a.h=N/.3/w,a.d=B/.16/w};if(M===0){a.k=.001;return}let i=M-1,s=Math.floor(i/16),e=i%16;if(s>7){a.k=.001;return}let r=[5,2,7,0,4,1,6,3][s],h=q(F(_*1.6-s*.04)),f=1.45-(r+(s-r)*h)*.41,d=Math.sin(h*Math.PI)*.25*Math.sign(s-r);if(e===0){g(-1.8,f,d+.04,.32,.32,.14),a.g=s<2?1:s<4?.45:.05;return}let p=14-s*1.3;g(-1.48+e*.22,f,d,e<=p?.2:.001,.2,.08),a.g=s<2&&e<3?.5:0},(M,y,a,_)=>{let g=y*.06,i=q(F(_*1.6+.2));if(a.g=0,a.q.setFromAxisAngle($.set(0,1,0),g),M<140){let l=(M%14-6.5)*.38,f=(Math.floor(M/14)-4.5)*.38,d=Math.hypot(l,f)<1.5;a.p.set(l,-.8+(d?.06:0),f).applyQuaternion(a.q),a.k=d?.34:.2,a.h=(d?.06:.03)/.3/a.k,a.d=1/.16,a.g=d&&et[M*3%V]<.18?1:d?.12:0;return}let s=M-140,e=s<40,r=((e?s:s-40)+(e?0:.5))/40*W,h=1.65;if(s>=80){a.k=.001;return}j.set(Math.cos(r)*h,0,Math.sin(r)*h),e?(a.p.set(j.x,-.75+.42*i,j.z).applyQuaternion(a.q),a.k=.06,a.h=(.84*i+.001)/.3/.06,a.d=.06/.16/.06,a.g=.35):(a.p.set(j.x,-.75+.8*i,j.z).applyQuaternion(a.q),a.q.multiply(Rt.setFromAxisAngle($.set(0,1,0),-r+Math.PI/2)),a.k=W*h/40,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=1)},(M,y,a)=>{a.g=0;let _=(i,s,e,r,h,l)=>{a.p.set(Math.cos(i)*s,Math.sin(i)*s,h),a.q.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2),a.k=W*s/l*.86,a.h=e/.3/a.k,a.d=r/.16/a.k};if(M<96){let i=[[.55,10],[1,20],[1.45,30],[1.85,36]],s=M,e=0;for(;s>=i[e][1];)s-=i[e][1],e++;let[r,h]=i[e],l=(e%2?-1:1)*y*.05;_(s/h*W+l,r,.38,.14,.12-e*.03,h),a.g=e===2&&s%5===0?.45:0;return}if(M<136){_((M-96)/40*W,2.2,.3,.4,-.05,40),a.g=.1;return}let g=F(Math.sin(y*.7)*2+.5);if(M<144){let i=(M-136)/8*W+Math.PI/8,s=1.9+g*.28;a.p.set(Math.cos(i)*s,Math.sin(i)*s,.02),a.q.setFromAxisAngle(C.set(0,0,1),i),a.k=.5,a.h=.16/.3/.5,a.d=.16/.16/.5,a.g=1;return}if(M<147){let i=(M-144)/3*W+g*1.2;a.p.set(Math.cos(i)*.32,Math.sin(i)*.32,.3),a.q.setFromAxisAngle(C.set(0,0,1),i),a.k=.64,a.h=.09/.3/.64,a.d=.09/.16/.64,a.g=.8;return}if(M===147){a.q.identity(),a.p.set(0,0,.32),a.k=.26,a.h=1/.3,a.d=.2/.16/.26,a.g=1;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(h,l,f,d,p,S)=>{a.p.set(h,l,f),a.k=d,a.h=p/.3/d,a.d=S/.16/d},i=M>=35&&M<70||M>=75&&M<80||M===81,s=i?q(F(_*1.5)):0,e=h=>{a.p.x+=(et[h%V]-.5)*1.3*s,a.p.y-=s*s*(.6+et[h*7%V]*1.4),a.p.z+=et[h*3%V]*s*.8,a.q.setFromEuler(lt.set(et[h*5%V]*3*s,et[h*11%V]*3*s,et[h*13%V]*2*s))},r=Math.sin(y*.7)*.04;if(M<70){let h=M%35;g((i?.9:-.9)+(h%5-2)*.27,.8-Math.floor(h/5)*.27+r,0,.25,.25,.04),i&&e(M);return}if(M<80){let h=M%5;g((i?.9:-.9)-.12+(h===0?-.1:0),.62-h*.32+r,.05,h===0?.6:.95-h%2*.3,.07,.03),a.g=h===0?.3:0,i&&e(M);return}if(M<82){g((i?.9:-.9)+.36,-.75+r,.08,.3,.3,.1),a.g=i?1-s:1,i?e(M):a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+y*.3);return}a.k=.001},(M,y,a)=>{a.q.identity(),a.g=0;let _=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r},g=y*.85%10;if(M===0){_(0,0,0,2.5,3.8,.14);return}if(M===1){_(0,1.7,.09,.5,.06,.03),a.g=.2;return}if(M<10){_(-.84+(M-2)*.24,1.1,.1,.16,.16,.08),a.g=.25;return}if(M<100){let i=M-10,s=Math.floor(i/15),e=i%3,r=Math.floor(i%15/3),l=[[5,5,7,1,1],[7,5,7,5,7],[7,1,7,4,7],[7,5,7,1,7],[2,6,2,2,7],[7,4,7,5,7]][s][r]>>2-e&1,f=g>s*.45+.4;_(-.95+s*.36+(s>2?.1:0)+(e-1)*.105,.45-r*.105,.11,l&&f?.1:.001,.1,.08),a.g=1;return}if(M<102){let i=g>3.4?q(F((g-3.4)*3)):0,s=M===101;a.q.setFromAxisAngle(C.set(0,0,1),s?Math.PI/4:-Math.PI/4),_(s?.16:-.28,s?-.75:-.9,.12,(s?.9:.45)*i+5e-4,.14,.1),a.g=1;return}a.k=.001},(M,y,a,_)=>{a.g=0;let g=q(F(_*1.5)),i=s=>{let e=s<8?0:s<22?1:2,r=s-[0,8,22][e],h=[8,14,20][e],l=r/h*W+y*.08*(e%2?-1:1),f=.85+e*.6,d=(et[s*7%V]-.5)*4.6,p=(et[(s*13+1)%V]-.5)*3.4;return[d+(Math.cos(l)*f-d)*g,p+(Math.sin(l)*f-p)*g,l,f,h,e,r]};if(M<84){let s=Math.floor(M/2),e=M%2,[r,h,l]=i(s);a.q.setFromAxisAngle($.set(0,1,0),-l),a.p.set(r,e?-.2:-.62,h),a.k=e?.2:.3,a.h=(e?.2:.46)/.3/a.k,a.d=(e?.2:.18)/.16/a.k,a.g=e&&s<8?1:0;return}if(M<126){let s=M-84,[e,r,h,l,f,d,p]=i(s),S=[0,8,22][d]+(p+1)%f,[A,v]=i(S),w=Math.hypot(A-e,v-r),N=F((g-.75)*4);a.p.set((e+A)/2,-.5,(r+v)/2),a.q.setFromAxisAngle($.set(0,1,0),-Math.atan2(v-r,A-e)),a.k=w*.7*N+5e-4,a.h=.04/.3/Math.max(a.k,.01),a.d=.04/.16/Math.max(a.k,.01),a.g=1;return}if(M<153){let s=M-126;a.q.setFromAxisAngle($.set(0,1,0),y*.3),a.p.set((s%3-1)*.2,-.45+(Math.floor(s/9)-1)*.2,(Math.floor(s/3)%3-1)*.2).applyQuaternion(a.q),a.k=.18,a.h=1/.3,a.d=1/.16,a.g=1;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(A,v,w,N,B,X)=>{a.p.set(A,v,w),a.k=N,a.h=B/.3/N,a.d=X/.16/N},i=q(F(_*1.6)),s=.9*(1-i);if(M<3){M<2?g(M?1:-1,0,0,.14,2.14,.4):g(0,1.02,0,2.14,.14,.4),a.g=.6;return}if(M<39){let A=M-3,v=A<18?-1:1,w=A%18,N=w%3,B=Math.floor(w/3),X=N===2;g(v*(.15+(2-N)*.3+s),-.75+B*.3,.02,.28,.28,.08),a.g=X?.8:0;return}if(M<81){let A=M-39,v=A<21?-1:1,w=A%21;g(v*(1.4+w%3*.32),-.9+Math.floor(w/3)*.32,-.05,.3,.3,.2);return}let e=M-81,r=(et[e]+y*.2)%1,h=(et[(e*7+1)%V]-.5)*1.6,l=(et[(e*11+3)%V]-.5)*1.6,f=-3+r*5.2,d=Math.abs(h)>s-.05,p=d&&f>-.15?-.15-(f+.15)*.7:f,S=F(r*10)*F((1-r)*10)*(d&&f>-.15?F(1-(f+.15)*.8):1);g(h,l,p,.1*S+5e-4,.1*S+5e-4,.1*S+5e-4)},(M,y,a)=>{let _=M%6,g=Math.floor(M/36),i=Math.floor(M/6)%6,s=_>=3&&g>=3&&i>=3,e=y*.22%1,r=s?q(F((e-.08)/.12))*(1-q(F((e-.5)/.3))):0;R.setFromEuler(lt.set(.35,y*.15,0)),j.set((_-2.5)*.42,(g-2.5)*.42,(i-2.5)*.42),r&&j.add($.copy(j).normalize().multiplyScalar(r*(1.3+et[M]*1.2)).add(z.set(et[M*7%V]-.5,et[M*3%V]-.5,et[M*5%V]-.5).multiplyScalar(r*1.2))),a.p.copy(j).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromEuler(lt.set(et[M]*5*r,et[M*9%V]*5*r,0))),a.k=.38,a.h=1/.3,a.d=1/.16,a.g=s?1-r*.6:0},(M,y,a)=>{if(a.q.identity(),a.g=0,M<55){let h=0,l=M;for(;l>h;)l-=h+1,h++;let f=(l-h/2)*.3,d=l===0||l===h||h===9,p=Math.abs(f)<.16&&h>=3&&h<=6||Math.abs(f)<.16&&h===8;a.p.set(f,1.35-h*.3,p?.14:d?.06:0),a.k=.28,a.h=1/.3,a.d=(p?.2:.08)/.16/.28,a.g=p?0:d?1:.75;return}let _=M-55,g=Math.floor(_/40);if(g>2){a.k=.001;return}let i=(y*.35+g/3)%1,s=_%40/40*W,e=1.5+i*1.8,r=F((1-i)*2)*F(i*8);a.p.set(Math.cos(s)*e,.05+Math.sin(s)*e,-.25),a.q.setFromAxisAngle(C.set(0,0,1),s+Math.PI/2),a.k=W*e/40*.6*r+5e-4,a.h=.06/.3/Math.max(a.k,.01),a.d=.04/.16/Math.max(a.k,.01),a.g=.8*r},(M,y,a)=>{a.g=0;let _=-.9,g=1.9,i=s=>{let e=.15+et[s+100]*.8,r=s*2.39996+.7,h=Math.sqrt(1-e*e),l=(y*.4+et[s+140])%1;return[Math.cos(r)*h,e,Math.sin(r)*h,l]};if(M<180){let s=(M+.5)/180,e=M*2.39996,r=Math.sqrt(1-s*s);C.set(Math.cos(e)*r,s,Math.sin(e)*r),a.p.copy(C).multiplyScalar(g).setY(_+s*g),z.set(-C.z,0,C.x).normalize(),$.crossVectors(C,z),ft(a.q,z,$,C);let h=0;for(let l=0;l<30;l++){let[f,d,p,S]=i(l);S>.82&&(h=Math.max(h,F(1-(1-(f*C.x+d*C.y+p*C.z))/.03)*(1-(S-.82)/.18)))}a.k=.3,a.h=1/.3,a.d=.04/.16/.3,a.g=.04+h;return}if(M<207){let s=M-180;a.q.identity(),a.p.set((s%3-1)*.3,_+.15+Math.floor(s/9)*.3,(Math.floor(s/3)%3-1)*.3),a.k=.26,a.h=1/.3,a.d=1/.16,a.g=Math.floor(s/9)===2?1:.1;return}if(M<237){let[s,e,r,h]=i(M-207),l=3.6-h*1.65;a.q.identity(),a.p.set(s*l,_+e*l,r*l),a.k=.12*F(h*8)+5e-4,a.h=1/.3,a.d=1/.16;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=-2.8+F(_*1.05)*5.6,i=s=>[(s%14-6.5)*.36,(Math.floor(s/14)-4.5)*.36];if(M<140){let[s,e]=i(M);a.p.set(s,e,0),a.k=.34,a.h=1/.3,a.d=.1/.16/.34,a.g=s<g?.06:0;return}if(M<158){let s=M-140,e=Math.floor(et[(s*31+7)%V]*140),[r,h]=i(e),l=F((g-r)*1.6);a.p.set(r+l*.4,h-l*l*1.8,.2+l*.8),a.q.setFromEuler(lt.set(.4+l*3,.5+et[s]*.6,.3+l*2)),a.k=.3*(1-l)+5e-4,a.h=1/.3,a.d=.3/.16/.3,a.g=1;return}if(M<182){let s=M-158;a.p.set(g,-1.85+s*.16,.25),a.k=.06,a.h=.14/.3/.06,a.d=.06/.16/.06,a.g=1;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(s,e,r,h,l,f)=>{a.p.set(s,e,r),a.k=h,a.h=l/.3/h,a.d=f/.16/h},i=q(F(_*1.6));if(M<40){let s=M%20;g(-2.66+s*.28,-.82,M<20?.15:.55,s<20?.27:.001,.03,.38),a.g=s%4===0?.15:.03;return}if(M===40){g(.25,-.5,-.45,.14,.62,.14),a.g=.3;return}if(M===41){g(.25,-.62,1.25,.08,.38,.08);return}if(M<52){let s=M-42,e=i*1.35,r=.1+s*.17;a.q.setFromAxisAngle(z.set(1,0,0),-e),g(.25,-.22+Math.sin(e)*r,-.45+Math.cos(e)*r,.08,.08,.16),a.g=s%2?1:0;return}if(M<68){let s=M-52,e=Math.floor(s/2),r=s%2,h=-.75-e*.88,l=(y*.7+e*.75)%6-3,f=h+(l-h)*i,d=F((f+2.8)*3)*F((2.8-f)*3);r?g(f-.05,-.38,.35,.38*d+5e-4,.18,.34):g(f,-.6,.35,.72*d+5e-4,.22,.4),a.g=r?.2:e%3===0?.7:.08;return}a.k=.001},(M,y,a)=>{a.g=0;let _=(g,i,s,e,r,h)=>{a.p.set(Math.cos(g)*i,Math.sin(g)*i,h),a.q.setFromAxisAngle(C.set(0,0,1),g),a.k=s,a.h=e/.3/s,a.d=r/.16/s};if(M<48){let g=M/48*W;_(g+Math.PI/2,0,0,0,0,0),a.p.set(Math.cos(g)*1.95,Math.sin(g)*1.95,0),a.k=W*1.95/48*.86,a.h=.2/.3/a.k,a.d=.18/.16/a.k,a.g=.1;return}if(M<64){let g=M-48,i=g%4===0;_(g/16*W,i?1.6:1.68,i?.3:.14,.05,.06,.04),a.g=i?.7:0;return}if(M<96){let g=M-64,i=Math.floor(g/8),s=g%8;_(i/4*W+Math.PI/2,.22+s*.16,.15,.4*(1-s/8)+.04,.07,-.02),a.g=i===0?.25:0;return}if(M<110){let g=y*.35%5,i=.9+Math.sin(y*2.4)*Math.exp(-g*1.1)*1.4,s=M-96,e=-1.3+s*.2;_(i,e,.19,.2*(1-Math.abs(e)/1.45)+.04,.06,.16),a.g=e>0?1:.05;return}if(M===110){a.q.identity(),a.p.set(0,0,.22),a.k=.22,a.h=1/.3,a.d=.14/.16/.22,a.g=1;return}a.k=.001},(M,y,a,_)=>{let g=Math.floor(M/24),i=M%24,s=q(F(_*1.5)),e=f=>{let d=Math.sin(f*Math.PI),p=(g-3.5)*.36,S=p+(Math.sin(f*7+g*1.3+y*.4)*.9+Math.sin(f*13+g*2.1)*.4)*d,A=Math.cos(f*9+g+y*.3)*.8*d;return j.set(-2.4+f*4.8,S+(p-S)*s,A*(1-s)).clone()},r=e(i/24),h=e((i+1)/24);z.copy(h).sub(r);let l=z.length();z.normalize(),$.set(0,1,0).addScaledVector(z,-z.y).normalize(),C.crossVectors(z,$),ft(a.q,z,$,C),a.p.copy(r).add(h).multiplyScalar(.5),a.k=l*1.04,a.h=.07/.3/a.k,a.d=.07/.16/a.k,a.g=g===3?1:0},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=q(F(_*1.5)),i=[[-2.4,0],[-1.35,.7],[-1.35,-.7],[-.25,0],[.85,0],[1.9,.7],[1.9,-.7]],s=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[4,6]];if(M<63){let e=Math.floor(M/9),r=M%9,h=e===3,l=h?1+Math.sin(y*3)*.08*(1-g):1;a.p.set(i[e][0]+(r%3-1)*.2*l,i[e][1]+(Math.floor(r/3)-1)*.2*l,0),a.k=.18*l,a.h=1/.3,a.d=.14/.16/a.k,a.g=h?1-g*.5:.08;return}if(M<105){let e=M-63,[r,h]=s[Math.floor(e/6)],l=.22+(e%6+.5)/6*.56,f=i[h][0]-i[r][0],d=i[h][1]-i[r][1];a.p.set(i[r][0]+f*l,i[r][1]+d*l,-.02),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d,f)),a.k=.07,a.h=.03/.3/.07,a.d=.03/.16/.07,a.g=.2;return}if(M<145){let e=M-105,r=(et[e]+y*.07)%1,h=.85*(1-g),l=F(r+h*Math.sin(W*(r+.05))/W),f=e%2?1:2,d=e%2?5:6,p=[[0,f],[f,3],[3,4],[4,d]],S=Math.min(3,Math.floor(l*4)),A=l*4-S,[v,w]=p[S];a.p.set(i[v][0]+(i[w][0]-i[v][0])*A,i[v][1]+(i[w][1]-i[v][1])*A,.12),a.k=.11*F(r*20)*F((1-r)*20)+5e-4,a.h=1/.3,a.d=1/.16,a.g=.4;return}a.k=.001},(M,y,a,_)=>{a.q.setFromAxisAngle($.set(0,1,0),.3);let g=Math.floor(M/18),i=M%18;if(g>5){a.k=.001;return}let s=3+g*3,e=F(_*1.6*6.5-g),r=i<s*e;a.p.set((g-2.5)*.72+(et[M]-.5)*.03,-1.25+i*.11,(et[M*3%V]-.5)*.03),a.k=r?.52:.001,a.h=.09/.3/.52,a.d=.52/.16/.52,a.g=i%2?1:.65},(M,y,a,_)=>{a.g=0;let g=[2.75,.15,.95],i=(s,e,r,h,l,f,d,p)=>{a.q.setFromAxisAngle($.set(0,1,0),s),p&&a.q.multiply(Rt.setFromAxisAngle(C.set(0,0,1),p)),a.p.set(e*Math.cos(s),h+r,-e*Math.sin(s)),a.k=l,a.h=f/.3/l,a.d=d/.16/l};if(M===0){a.q.identity(),a.p.set(0,-.2,0),a.k=.12,a.h=3/.3/.12,a.d=.12/.16/.12,a.g=.2;return}if(M<43){let s=M-1,e=Math.floor(s/14),r=s%14,h=1-e*.5;r<12?i(g[e],.22+r%6*.22,(Math.floor(r/6)-.5)*.2,h,.21,.19,.06,0):i(g[e],1.5,r===12?.07:-.07,h,.2,.06,.06,r===12?-.7:.7),a.g=e===1?1:0;return}if(M<85){let s=M-43,e=Math.floor(s/14),r=s%14,h=.3+r*.16,l=g[e];a.q.setFromAxisAngle($.set(0,1,0),l),a.p.set(Math.cos(l)*h,-1.7,-Math.sin(l)*h),a.k=.2,a.h=.03/.3/.2,a.d=.3/.16/.2,a.g=e===1&&r<_*1.7*14?1:.04;return}a.k=.001},(M,y,a)=>{a.q.identity(),a.g=0;let _=y*.14%1,g=q(F(_/.3))*(1-q(F((_-.86)/.14)));if(M<36){a.p.set((M%6-2.5)*.42,-.75,(Math.floor(M/6)-2.5)*.42),a.k=.38,a.h=.06/.3/.38,a.d=.38/.16/.38,a.g=M%6===0||M%6===5||M<6||M>=30?.25+g*.75:.03;return}let i=[36,53,67,79,95],s=i.findIndex((B,X)=>M>=B&&M<i[X+1]);if(s<0){a.k=.001;return}let e=M-i[s],r=0,h=0,l=.16,f=.12,d=0,p=0;if(s===0)e<15?(r=(e%5-2)*.18,h=Math.floor(e/5)*.14+.28,p=Math.floor(e/5)===2?.6:0):(h=e===15?.15:.06,l=e===15?.05:.3,f=e===15?.14:.04);else if(s===1)e<12?(r=(e%4-1.5)*.18,h=Math.floor(e/4)*.14+.12):(r=e===12?-.15:.15,h=.36,l=.36,f=.05,d=e===12?-.5:.5,p=1);else if(s===2)if(e<9){let B=e/8*W;r=e<8?Math.cos(B)*.15:0,h=.45+(e<8?Math.sin(B)*.15:0),l=f=e<8?.1:.12,p=1}else h=.26-(e-9)*.08,l=f=.1-(e-9)*.025,p=1;else{if(e<12){let B=e/12*W;r=Math.cos(B)*.24,h=.32+Math.sin(B)*.24,l=.12,f=.05,d=B+Math.PI/2}else r=e<14?(e-12.5)*.16:0,h=.32+(e<14?0:(e-14.5)*.16),l=e<14?.45:.04,f=e<14?.04:.45;p=e>=12?.4:0}let S=s*(Math.PI/2)+y*.4,A=2.1-g*.45,v=Math.cos(S)*2.2*(1-g)+(s%2?.62:-.62)*g,w=.1*(1-g)-.72*g,N=Math.sin(S)*1.4*(1-g)+(s<2?.5:-.5)*g;a.p.set(v+r*A,w+h*A,N),a.q.setFromAxisAngle(C.set(0,0,1),d),a.k=l*A,a.h=f/.3/l,a.d=.06/.16/l,a.g=p},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=q(F(_*1.5)),i=[[-2,1.25],[2,1.25],[-2,-1.25],[2,-1.25]],s=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],e=(r,h,l,f,d,p,S)=>{let A=l-r,v=f-h,w=Math.hypot(A,v);a.p.set(r+A*d,h+v*d,-.03),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(v,A)),a.k=w/10*.62*p+5e-4,a.h=S/.3/Math.max(a.k,.01),a.d=S/.16/Math.max(a.k,.01)};if(M<36){let r=Math.floor(M/9),h=M%9;a.p.set(i[r][0]+(h%3-1)*.22,i[r][1]+(Math.floor(h/3)-1)*.22,0),a.k=.2,a.h=1/.3,a.d=1/.16,a.g=.08;return}if(M<52){let r=M-36,h=g;a.p.set((r%4-1.5)*.24*h,(Math.floor(r/4)-1.5)*.24*h,.05),a.k=.22*h+5e-4,a.h=1/.3,a.d=1/.16,a.g=1;return}if(M<112){let r=M-52,[h,l]=s[Math.floor(r/10)],f=Math.sin(y*1.3+r)*.12*(1-g);e(i[h][0],i[h][1]+f,i[l][0],i[l][1]-f,(r%10+.5)/10,1-g,.04),a.g=.15;return}if(M<152){let r=M-112,h=Math.floor(r/10);e(i[h][0],i[h][1],0,0,(r%10+.5)/10,g,.06),a.g=.7;return}if(M<192){let r=M-152,h=(et[r]+y*.3)%1,l=r%2===0?g:1-g,f,d,p,S;if(r%2===0){let A=i[r%4];f=A[0],d=A[1],p=0,S=0}else{let[A,v]=s[r%6];f=i[A][0],d=i[A][1],p=i[v][0],S=i[v][1]}a.p.set(f+(p-f)*h,d+(S-d)*h,.06),a.k=.1*l*F(h*10)*F((1-h)*10)+5e-4,a.h=1/.3,a.d=1/.16,a.g=r%2===0?1:.2;return}a.k=.001},(M,y,a,_)=>{let g=q(F(_*1.5)),i=Math.floor(M/20),s=M%20;if(i>3){a.k=.001;return}let e=i%2?1:-1,r=i<2?1:-1,h=(1-g)*.35*e*r,l=e*(.78+(1-g)*.7),f=r*(.78+(1-g)*.45),d=(1-g)*(et[i+9]-.5)*1.2,p,S,A=0,v=.36,w=0;s<16?(p=(s%4-1.5)*.39,S=(Math.floor(s/4)-1.5)*.39):(p=(s%2-.5)*.2,S=(Math.floor((s-16)/2)-.5)*.2,A=.12,v=.18,w=1);let N=Math.cos(h),B=Math.sin(h);a.p.set(l+p*N-S*B,f+p*B+S*N,d+A),a.q.setFromAxisAngle(C.set(0,0,1),h),a.k=v,a.h=1/.3,a.d=(w?.14:.08)/.16/v,a.g=w?1:.04},(()=>{let M=[];for(let y=-4;y<=4;y++)for(let a=-4;a<=4;a++)for(let _=-4;_<=4;_++){let g=Math.hypot(y,a*1.15,_)+Math.abs(Math.sin(y*12.9+a*78.2+_*37.7))*.9;M.push([y,a,_,g])}return M.sort((y,a)=>y[3]-a[3]),(y,a,_,g)=>{let[i,s,e]=M[y],r=20+q(F(g*1.5))*220,h=r-y;R.setFromEuler(lt.set(.3,a*.12,0)),_.p.set(i*.36,s*.36,e*.36).applyQuaternion(R),_.q.copy(R),_.k=.32*F(h)+5e-4,_.h=1/.3,_.d=1/.16,_.g=h>0&&h<18?1-h/18:y<8?.6:0}})(),(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<63){g((M%7-3)*.37,(Math.floor(M/7)-4)*.37,-.06,.35,.35,.03),a.g=.02;return}if(M===63){g(-.3,1.32,.02,1.4,.13,.04),a.g=.3;return}if(M===64){g(.9,1.32,.02,.24,.24,.05),a.g=1;return}if(M<89){let i=M-65,s=Math.floor(i/4),e=i%4,r=.82-s*.42,h=F(_*1.7*6-s);if(e===0)g(-.92,r,.03,.24,.24,.05),a.g=.25;else if(e===1)g(.25-s%3*.12,r,.02,1.5-s%3*.25,.09,.03),a.g=h>.9?.15:0;else{let l=e===3,f=q(h);a.q.setFromAxisAngle(C.set(0,0,1),l?.9:-.75),g(l?-.86:-1,l?r+.03:r-.04,.12,(l?.32:.16)*f+5e-4,.06,.05),a.g=1}return}a.k=.001},(M,y,a)=>{a.q.identity(),a.g=0;let _=(f,d,p,S,A,v)=>{a.p.set(f,d,p),a.k=S,a.h=A/.3/S,a.d=v/.16/S};if(M<4){M<2?_(M?1.42:-1.42,0,0,.08,4.4,.16):_(0,M===2?2.2:-2.2,0,2.92,.08,.16),a.g=.3;return}let g=M-4,i=Math.floor(g/15),s=g%15;if(i>7){a.k=.001;return}let e=i%2===1,r=3+i*5%4,h=-2.1+(y*.45+i*.52)%4.16,l=F((h+2)*4)*F((1.85-h)*4);if(s<14){let f=Math.floor(s/7),d=s%7;_(e?1.1-d*.22:-1.1+d*.22,h+(.5-f)*.2,.05,d<r?.2*l+5e-4:.001,.18,.06)}else a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),_(e?1.2:-1.2,h-.24,.05,.12*l+5e-4,.12,.06);a.g=e?1:.04},(M,y,a,_)=>{if(a.g=0,M<9){a.q.identity(),a.p.set((M%3-1)*.26,(Math.floor(M/3)-1)*.26,0),a.k=.24*(1+Math.sin(y*3)*.04),a.h=1/.3,a.d=1/.16,a.g=1;return}let g=M-9,i=et[g]*W,s=(et[(g*7+3)%V]-.5)*3.2,e=(et[(g*13+5)%V]+y*.2)%1,r=et[(g*17+9)%V]<.15+_*1,h=e>.5;j.set(Math.cos(i)*2.7,s,Math.sin(i)*1.5);let l=h?q((e-.5)*2):1-q(e*2);a.p.copy(j).multiplyScalar(.12+l*.88),a.q.setFromAxisAngle(C.set(0,0,1),(et[g]-.5)*.4);let f=h?r?F(l*6):0:F(l*6);a.k=.22*f+5e-4,a.h=.15/.3/.22,a.d=.06/.16/.22,a.g=h?1:0},(M,y,a)=>{a.q.identity(),a.g=0;let _=[-.55,0],g=[[2,1.15],[2,0],[2,-1.15]],i=(s,e,r,h,l,f)=>{let d=r-s,p=h-e,S=Math.hypot(d,p);a.p.set(s+d*l,e+p*l,-.02),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p,d)),a.k=S/f*.6,a.h=.05/.3/a.k,a.d=.05/.16/a.k};if(M<27){let s=Math.floor(M/9),e=M%9,r=F(1-(y*.35+s/3)%1*5);a.p.set(g[s][0]+(e%3-1)*.24,g[s][1]+(Math.floor(e/3)-1)*.24,0),a.k=.22,a.h=1/.3,a.d=.16/.16/.22,a.g=.08+r*.8;return}if(M<31){a.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+y*.4);let s=M-27;a.p.set(_[0]+(s%2-.5)*.24,_[1]+(Math.floor(s/2)-.5)*.24,.02).sub($.set(_[0],_[1],.02)).applyQuaternion(a.q).add($),a.k=.22,a.h=1/.3,a.d=.2/.16/.22,a.g=1;return}if(M<41){i(-2.6,0,_[0]-.25,0,(M-31+.5)/10,10),a.g=.2;return}if(M<71){let s=M-41,e=Math.floor(s/10);i(_[0]+.25,0,g[e][0]-.38,g[e][1],(s%10+.5)/10,10),a.g=.2;return}if(M<101){let s=M-71,e=(y*.35+s/30)%1,r=s%3,h,l;if(e<.45){let f=e/.45;h=-2.6+(_[0]+2.6)*f,l=0}else{let f=(e-.45)/.55;h=_[0]+(g[r][0]-.38-_[0])*f,l=g[r][1]*f}a.p.set(h,l,.08),a.k=.12*F(e*15)*F((1-e)*15)+5e-4,a.h=.09/.3/.12,a.d=.05/.16/.12,a.g=.6;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=1+Math.floor(F(_*1.6)*5.99),i=y*.1,s=e=>{let r=e/6*W+i;return[Math.cos(r)*1.9,Math.sin(r)*1.9]};if(M===0){a.p.set(0,-.2,0),a.k=.8,a.h=.14/.3/.8,a.d=1.4/.16/.8,a.g=.1;return}if(M<7){a.p.set((M-1)%2?.12:-.12,-.11,.42-Math.floor((M-1)/2)*.32),a.k=.3,a.h=.04/.3/.3,a.d=.16/.16/.3,a.g=1;return}if(M<19){let e=Math.floor((M-7)/2),r=(M-7)%2,[h,l]=s(e),f=e<g;a.p.set(h,r?.32:-.08,l),a.k=f?r?.22:.32:.001,a.h=(r?.22:.5)/.3/Math.max(a.k,.01),a.d=(r?.22:.2)/.16/Math.max(a.k,.01),a.g=r?.5:0;return}if(M<67){let e=M-19,r=Math.floor(e/8),h=.22+(e%8+.5)/8*.62,[l,f]=s(r);a.p.set(l*h,-.12,f*h),a.q.setFromAxisAngle($.set(0,1,0),-Math.atan2(f,l)),a.k=r<g?.12:.001,a.h=.035/.3/Math.max(a.k,.01),a.d=.035/.16/Math.max(a.k,.01),a.g=.5;return}if(M<79){let e=M-67,r=e%6,h=(y*.5+e/12)%1,[l,f]=s(r),p=.22+(e<6?h:1-h)*.62;a.p.set(l*p,-.06,f*p),a.k=r<g?.1:.001,a.h=1/.3,a.d=1/.16,a.g=1;return}a.k=.001},(M,y,a,_)=>{let g=Math.sin(y*.5)*.25;if(R.setFromEuler(lt.set(0,g,0)),a.g=0,M<24){let i=M/24*W;a.p.set(Math.cos(i)*1.62,Math.sin(i)*1.62,0).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/4)),a.k=.36,a.h=1/.3,a.d=.12/.16/.36,a.g=.9;return}if(M<144){let i=M-24,s=Math.sqrt((i+.5)/120)*1.42,e=i*2.39996;a.p.set(Math.cos(e)*s,Math.sin(e)*s,.02).applyQuaternion(R),a.q.copy(R),a.k=.21,a.h=1/.3,a.d=.1/.16/.21,a.g=i%3?.85:1;return}if(M<160){let i=M-144,s=i<6?[-.62,.02,-.15,-.46,i/5]:[-.15,-.46,.78,.56,(i-6)/9],e=s[0]+(s[2]-s[0])*s[4],r=s[1]+(s[3]-s[1])*s[4],h=i<_*1.8*16;a.p.set(e,r,.2).applyQuaternion(R),a.q.copy(R),a.k=h?.2:.001,a.h=1/.3,a.d=.2/.16/.2,a.g=0;return}if(M<208){let i=(M-160)/48*W;a.p.set(Math.cos(i)*1.92,Math.sin(i)*1.92,-.05).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2)),a.k=W*1.92/48*.7,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=.2;return}a.k=.001},(M,y,a)=>{a.q.identity(),a.g=0;let _=y*.12%1,g=q(F(_/.25)),i=1-q(F((_-.9)/.1));if(M<48){let s=M%12,e=Math.floor(M/12),r=s>=7,h=(s-5.5)*.32,l=-.55+(e-1.5)*.32,f=F(g*13-s)*(r?1:i+(1-i)),d=h,p=l,S=0;if(r){let A=q(F((_-.42)/.38)),v=-1.12+(s-7-2)*.32,w=1+(e-1.5)*.32;d=h+(v-h)*A,p=l+(w-l)*A+Math.sin(A*Math.PI)*1,S=Math.sin(A*Math.PI)*.6,a.g=F((_-.3)/.1)*i,a.q.setFromAxisAngle(C.set(0,0,1),Math.sin(A*Math.PI)*.6)}else a.g=.03;a.p.set(d,p,S),a.k=.3*(r?f*i+5e-4:f+5e-4),a.h=1/.3,a.d=.3/.16/.3;return}if(M<72){let s=M-48,e=s/24*W+y*.3;a.p.set(Math.cos(e)*2.6,-.55+Math.sin(e)*.35,Math.sin(e)*1.2-.4),a.k=.07,a.h=1/.3,a.d=1/.16,a.g=.3;return}a.k=.001},(()=>{let M=[];for(let _=-1.45;_<=-.19;_+=.15)for(let g=-.9;g<=.91;g+=.15)for(let i=-.9;i<=.91;i+=.15)Math.hypot(g,i)<=.08+.85*(-.2-_)/1.25&&M.push([g,_,i]);let y=M.slice().sort((_,g)=>_[1]+.55*Math.hypot(_[0],_[2])-(g[1]+.55*Math.hypot(g[0],g[2]))).slice(0,70),a=M.slice().sort((_,g)=>g[1]-_[1]).slice(0,70).map(([_,g,i])=>[_,-g,i]);return(_,g,i)=>{let s=g*.07%1;R.setFromEuler(lt.set(0,g*.15,0)),i.q.copy(R),i.g=0;let e=(h,l,f)=>i.p.set(h,l,f).applyQuaternion(R),r=(h,l,f,d,p,S,A,v)=>{$.set(d-h,p-l,S-f);let w=$.length();e(h+(d-h)*A,l+(p-l)*A,f+(S-f)*A),i.q.setFromUnitVectors(j.set(1,0,0),$.normalize()).premultiply(R),i.k=w*.22,i.h=v/.3/i.k,i.d=v/.16/i.k};if(_<70){let[h,l,f]=a[_];e(h,l,f),i.k=_<(1-s)*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(_<140){let[h,l,f]=y[_-70];e(h,l,f),i.k=_-70<s*70?.13:.001,i.h=1/.3,i.d=1/.16,i.g=.85;return}if(_<150){let h=_-140,l=(h/10+g*1.2)%1;e(0,.15-l*1.4,0),i.k=s<.97?.07:.001,i.h=1/.3,i.d=1/.16,i.g=1;return}if(_<174){let h=_-150,l=h%12/12*W,f=h<12?1.58:-1.58,d=Math.cos(l)*1.05,p=Math.sin(l)*1.05,S=l+W/12;r(d,f,p,Math.cos(S)*1.05,f,Math.sin(S)*1.05,.5,.12),i.k=i.k/.22*.9,i.h=.12/.3/i.k,i.d=.12/.16/i.k,i.g=.35;return}if(_<222){let h=_-174,l=h<24?1:-1,f=h%24,d=Math.floor(f/4)/6*W+W/12;r(0,l*.12,0,Math.cos(d)*1,l*1.55,Math.sin(d)*1,(f%4+.5)/4,.035),i.g=.12;return}i.k=.001}})(),(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(i,s,e,r,h,l)=>{a.p.set(i,s,e),a.k=r,a.h=h/.3/r,a.d=l/.16/r};if(M<24){g((M%6-2.5)*.36,-.82+Math.floor(M/6)*.36,-.5,.34,.34,.04),a.g=.04;return}if(M<42){let i=M-24;a.q.setFromAxisAngle(j.set(1,0,0),Math.PI/2),g((i%6-2.5)*.36,-1.02,-.36+Math.floor(i/6)*.36,.34,.34,.04),a.g=.02;return}if(M<54){let i=M-42;a.q.setFromAxisAngle(j.set(1,0,0),-.18),g((i%6-2.5)*.36,-.82+Math.floor(i/6)*.36,.48,.34,.34,.04),a.g=.06;return}if(M<56){g(-.72+(M-54)*.36,.62,-.5,.34,.2,.05),a.g=1;return}if(M<80){let i=M-56,s=Math.floor(i/3),e=i%3,r=q(F(1.5+_*1.7*7-s)),h=0,l=-.45+s%2*.06,f=-.36+s*.1,d=(et[s+40]-.5)*4,p=2.6+et[s+50],S=1.2,A=d+(h-d)*r,v=p+(l-p)*r,w=S+(f-S)*r;a.q.setFromAxisAngle(C.set(0,0,1),(1-r)*(et[s+60]-.5)*2.4);let N=F(r*6);e===0?(g(A,v,w,1.7*N+5e-4,1.1,.02),a.g=.18):(j.set(-.2+(e===2?-.15:0),.3-(e-1)*.18,.02).applyQuaternion(a.q),g(A+j.x,v+j.y,w+j.z,(e===1?1:.7)*N+5e-4,.06,.02),a.g=s===Math.floor(1.5+_*1.7*7)-1?1:.5);return}a.k=.001},(M,y,a)=>{a.q.identity(),a.g=0;let _=y*.09%1,g=[-1.9,-.95],i=[1.4,-.55],s=(f,d,p)=>{a.p.set(f,d,p),a.k=.46,a.h=.09/.3/.46,a.d=.46/.16/.46},e=Math.floor(F(_/.4)*6),r=Math.floor(F((_-.65)/.3)*4.999),h=F((_-.96)/.04);if(M<10){s(g[0],g[1]+M*.11,0),M>=10-e&&h<.5&&(a.k=.001),a.g=.15;return}if(M<15){let f=M-10;s(g[0],g[1]+(10-e+f)*.11,0),a.k=f<r&&h<.5?.46:.001,a.g=1;return}if(M<42){let f=M-15,d=F(_/.4)*27;a.p.set(i[0]+(f%3-1)*.3,i[1]-.3+Math.floor(f/9)*.3,(Math.floor(f/3)%3-1)*.3),a.k=f<d&&h<.5?.28:.001,a.h=1/.3,a.d=1/.16,a.g=.12;return}if(M<62){let f=M-42,d=f/20*W,p=f<F((_-.4)/.25)*20&&h<.5;a.p.set(i[0]+Math.cos(d)*.95,i[1]+Math.sin(d)*.95,-.3),a.q.setFromAxisAngle(C.set(0,0,1),d+Math.PI/2),a.k=.22,a.h=.07/.3/.22,a.d=.07/.16/.22,a.g=p?1:.05;return}let l=(f,d)=>[g[0]+(i[0]-g[0])*f,g[1]+.6+(i[1]+.2-(g[1]+.6))*f+Math.sin(f*Math.PI)*(d?1.5:-.7),d?0:.5];if(M<70){let f=M-62,d=_/.4*1.4-f*.06,p=F(d),[S,A,v]=l(p,!0);s(S,A,v),a.q.setFromAxisAngle(j.set(1,0,0),1.2),a.k=d>0&&d<1&&_<.4?.36:.001,a.h=.08/.3/.36,a.d=.36/.16/.36,a.g=.1;return}if(M<75){let f=M-70,d=F((_-.65)/.3*4.999-f),[p,S,A]=l(1-d,!1);s(p,S,A),a.q.setFromAxisAngle(j.set(1,0,0),1.2),a.k=d>0&&d<1?.36:.001,a.h=.08/.3/.36,a.d=.36/.16/.36,a.g=1;return}if(M<99){let f=M-75,d=f<12,p=(f%12+.5)/12,[S,A,v]=l(p,d);a.p.set(S,A,v-.1),a.k=.09,a.h=1/.3,a.d=1/.16,a.g=d?.15:.45;return}a.k=.001},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=q(F(_*1.6)),i=(1-g)*.32*Math.cos(y*.9)+(1-g)*.08,s=[0,1.15],e=h=>[s[0]+h*1.55*Math.cos(i),s[1]+h*1.55*Math.sin(i)],r=(h,l,f,d,p,S)=>{a.p.set(h,l,f),a.k=d,a.h=p/.3/d,a.d=S/.16/d};if(M<6){r((M%3-1)*.34,-1.55+Math.floor(M/3)*.12,0,.32,.1,.6),a.g=.1;return}if(M<14){r(0,-1.32+(M-6)*.31,0,.12,.3,.12),a.g=.05;return}if(M<26){let h=M-14,l=(h-5.5)/6*1.55;a.q.setFromAxisAngle(C.set(0,0,1),i),r(s[0]+l*Math.cos(i),s[1]+l*Math.sin(i),0,.25,.08,.1),a.g=.15;return}if(M<28){r(0,s[1]+.1+(M-26)*.14,.02,.16,.16,.16),a.g=1;return}if(M<36){let h=M-28,l=h<4?-1:1,[f,d]=e(l);r(f,d-.14-h%4*.24,0,.03,.2,.03),a.g=.4;return}if(M<60){let h=M-36,l=h<12?-1:1,f=h%12/12*W,[d,p]=e(l);a.q.setFromAxisAngle(j.set(0,1,0),-f),r(d+Math.cos(f)*.5,p-1.08,Math.sin(f)*.5,.27,.06,.08),a.g=.3;return}if(M<72){let h=M-60,l=h<6?-1:1,f=h%6,[d,p]=e(l);r(d+(f%3-1)*.2,p-.98+Math.floor(f/3)*.2,0,.18,.18,.18),a.g=l>0?1:.05;return}a.k=.001},(M,y,a)=>{let _=Math.floor(M/20),g=M%20;if(_>6){a.k=.001;return}let i=(_-3)*.3+Math.sin(y*.2)*.08,s=Math.sin(i)*2.9,e=2.2-Math.cos(i)*2.9,r=Math.floor(y*.3)%7,h=y*.3%1,l=_===r?F(Math.sin(h*Math.PI)*2.5):0;R.setFromAxisAngle(j.set(0,1,0),-i);let f,d,p,S,A;if(g<12)f=(g%4-1.5)*.25,d=(Math.floor(g/4)-1)*.25,p=S=.23,A=.05;else{let v=g-12,w=Math.floor(v/2),N=v%2?1:-1;w<2?(f=N*.28,d=w?.43:-.43,p=.56,S=.05):(f=w===2?-.59:.59,d=N*.22,p=.05,S=.44),A=.09}a.p.set(f,d+.05*Math.sin(y*.6+_),0).applyQuaternion(R).add($.set(s,-.1,e)),a.q.copy(R),a.k=p,a.h=S/.3/p,a.d=A/.16/p,a.g=g<12?.04+l*.96:.25+l*.5},(M,y,a,_)=>{a.q.identity(),a.g=0;let g=(l,f,d,p,S,A)=>{a.p.set(l,f,d),a.k=p,a.h=S/.3/p,a.d=A/.16/p},i=q(F(_*3.2))*(1-q(F((_-.42)*4))),s=F((_-.3)*10),e=.5,r=-.75,h=.12+(1-i)*1.9;if(M<35){g((M%5-2)*.37,(Math.floor(M/5)-3)*.37,-.05,.35,.35,.03),a.g=.1;return}if(M<41){let l=M-35;g(-.15-l%2*.12,1-l*.24,0,1.2-l%3*.2,.07,.03),a.g=.15;return}if(M<55){let l=M-41,f=l/14*W;a.q.setFromAxisAngle(C.set(0,0,1),f+Math.PI/2),g(e+Math.cos(f)*.4,r+Math.sin(f)*.4,.02,.18*s+5e-4,.07,.04),a.g=1;return}if(M<60){let l=M-55;g(e+(l===4?0:(l%2-.5)*.2),r+(l===4?0:(Math.floor(l/2)-.5)*.2),.03,(l===4?.16:.13)*s+5e-4,l===4?.16:.13,.04),a.g=1;return}if(M<72){let l=M-60,f=l/12*W;a.q.setFromAxisAngle(C.set(0,0,1),f+Math.PI/2),g(e+Math.cos(f)*.4,r+Math.sin(f)*.4,h+.06,.22,.12,.12),a.g=.2;return}if(M<76){g(e,r,h+.22+(M-72)*.2,.2,.2,.2),a.g=.06;return}if(M<80){let l=M-76;g(e+(l%2-.5)*.2,r+(Math.floor(l/2)-.5)*.2,h+1.08,.2,.2,.2),a.g=.5;return}a.k=.001},(M,y,a)=>{if(a.q.identity(),a.g=0,M<8){a.p.set((M%2-.5)*.24,(Math.floor(M/2)%2-.5)*.24,(Math.floor(M/4)-.5)*.24),a.k=.22*(1+Math.sin(y*2.4)*.06),a.h=1/.3,a.d=1/.16,a.g=1;return}if(M<104){let _=M-8,g=Math.floor(_/24),i=_%24/24*W,s=(y*.28+g/4)%1,e=.45+s*2.5;a.p.set(Math.cos(i)*e,Math.sin(i)*e*.55,Math.sin(i)*e*.35),a.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(Math.sin(i)*.55,Math.cos(i))+Math.PI/2);let r=Math.sin(s*Math.PI);a.k=(.22+s*.25)*r+5e-4,a.h=.06/.3/.3,a.d=.06/.16/.3,a.g=.15+(1-s)*.75;return}if(M<128){let _=M-104,g=_/24*W+y*.15,i=2+et[_]*.9;a.p.set(Math.cos(g)*i,(et[_+30]-.5)*1.6,Math.sin(g)*i*.5),a.k=.08,a.h=1/.3,a.d=1/.16,a.g=_%4===0?.8:.1;return}a.k=.001},(()=>{let M=[];for(let a=0;a<5;a++)for(let _=0;_<5-a;_++)M.push([-.6+a*.3,(_+.5)*.17]);let y=(a,_)=>_.set(2.1*Math.sin(a),.45*Math.sin(2*a),.9*Math.sin(2*a)*.8);return(a,_,g)=>{let i=_*.45;if(y(i,j),y(i+.01,$),$.sub(j).normalize(),R.setFromUnitVectors(C.set(1,0,0),$),a<35){let s,e,r,h=.16,l=0;if(a<30){let[f,d]=M[a%15],p=a<15?1:-1;s=f,r=d*p,e=d*.3}else s=-.5+(a-30)*.28,e=-.07,r=0,l=1;g.p.set(s,e,r).multiplyScalar(1.3).applyQuaternion(R).add(j),g.q.copy(R),g.k=h*1.3,g.h=.03/.3/g.k,g.d=.16*1.3/.16/g.k,g.g=l?1:.12;return}if(a<95){let s=a-35,e=i-.1-s*.05;y(e,g.p),g.q.identity();let r=1-s/60;g.k=.09*r+5e-4,g.h=1/.3,g.d=1/.16,g.g=r;return}g.k=.001}})(),(M,y,a,_)=>{a.q.identity(),a.g=0;let g=q(F(_*2.4)),i=Math.abs(Math.sin(F(_*2.4-1)*Math.PI*2))*.3*(1-F(_*2.4-1)),s=(1-g)*3.2+(g>=1?i:0),e=-1,r=_*2.4>=1;if(M<81){let h=(M%9-4)*.38,l=(Math.floor(M/9)-4)*.38,f=Math.hypot(h,l),d=y*.5%1;a.p.set(h,e+Math.sin(f*2-y)*.03,l),a.k=.35,a.h=.06/.3/.35,a.d=.35/.16/.35,a.g=r?Math.max(.03,.8*F(1-Math.abs(f-d*1.8)*3)*(1-d)):.03;return}if(R.setFromAxisAngle(j.set(0,1,0),Math.sin(y*.5)*.6),M<93){let h=M-81,l=h/10*W;h<10?(a.p.set(Math.cos(l)*.36,Math.sin(l)*.36,0),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),l+Math.PI/2)),a.k=.24,a.h=.14/.3/.24,a.d=.14/.16/.24):(a.p.set(0,0,(h-10.5)*.1),a.q.copy(R),a.k=.2,a.h=1/.3,a.d=.1/.16/.2),a.p.applyQuaternion(R).add($.set(0,e+1.05+s,0)),a.g=1;return}if(M<97){let h=M-93,l=.2-h*.045;a.p.set(0,e+.62-h*.16+s,0),a.q.copy(R),a.k=l,a.h=.16/.3/l,a.d=l*.6/.16/l,a.g=1;return}a.k=.001},(M,y,a)=>{if(R.setFromEuler(lt.set(0,.5+Math.sin(y*.25)*.35,0)),a.g=0,M<120){let _=M%5,g=Math.floor(M/5)%12,i=Math.floor(M/60),s=1-.015*(.5+.5*Math.sin(y*.7+g*.4))*et[M],e=et[M+7]*W,r=Math.cos(e)*(3+et[M+3]*2),h=(et[M+11]-.5)*5,l=Math.sin(e)*3,f=(_-2)*.29,d=(g-5.5)*.29,p=(i-.5)*.29;a.p.set(r+(f-r)*s,h+(d-h)*s,l+(p-l)*s).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(1,1,0).normalize(),(1-s)*3)),a.k=.27,a.h=1/.3,a.d=1/.16;let S=y*3%18-3;a.g=_===2?.4+.6*F(1-Math.abs(g-S)/2.2):.02;return}if(M<144){let _=M-120,g=_/24*W;a.p.set(Math.cos(g)*1.25,-1.95,Math.sin(g)*1.25).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-g+Math.PI/2)),a.k=.3,a.h=.05/.3/.3,a.d=.1/.16/.3,a.g=.35;return}a.k=.001},(()=>{let M=[];for(let y=0;y<70;y++){let a=1-(y+.5)/35,_=Math.sqrt(1-a*a),g=y*2.39996;M.push([Math.cos(g)*_,a,Math.sin(g)*_])}return(y,a,_,g)=>{R.setFromEuler(lt.set(0,a*.12,0)),_.g=0;let i=q(F(.15+g*1.6)),s=(e,r,h)=>_.p.set(e,r,h).applyQuaternion(R);if(y<70){let[e,r,h]=M[y];s(e*.95,.95+r*.8,h*.95),_.q.copy(R),_.k=.22,_.h=1/.3,_.d=1/.16,_.g=y%9===0?1:.06;return}if(y<76){s(0,-.2+(y-70)*.2,0),_.q.copy(R),_.k=.2,_.h=1/.3,_.d=1/.16,_.g=.1;return}if(y<100){let e=(y-76)/24*W;s(Math.cos(e)*1.5,-.32,Math.sin(e)*1.5),_.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-e+Math.PI/2)),_.k=.36,_.h=.04/.3/.36,_.d=.08/.16/.36,_.g=.2;return}if(y<160){let e=y-100,r=Math.floor(e/10),h=e%10,l=r/6*W+.3,f=(h+.5)/10,d=f<i,p=f*1.7,S=Math.cos(l+f*.6)*p,A=Math.sin(l+f*.6)*p,v=-.38-Math.sqrt(f)*1.2;s(S,v,A),_.q.copy(R),_.k=d?.17*(1-f*.5):.001,_.h=1/.3,_.d=1/.16,_.g=d&&Math.abs(f-i)<.15?1:.35;return}_.k=.001}})(),(M,y,a)=>{R.setFromEuler(lt.set(0,y*.08,0)),a.q.copy(R),a.g=0;let _=(s,e,r)=>a.p.set(s,e,r).applyQuaternion(R),g=[.3,1.5,2.6,3.9,5.1].map((s,e)=>[Math.cos(s)*(1.7+e%2*.35),Math.sin(s)*(1.7+e%2*.35)]);if(M<80){let s=M<8?0:M<24?1:M<48?2:3,e=[0,8,24,48][s],r=[8,16,24,32][s],h=(M-e)/r*W+s*.2,l=.55+s*.55;_(Math.cos(h)*l,-.6,Math.sin(h)*l),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-h+Math.PI/2)),a.k=.3,a.h=.04/.3/.3,a.d=.24/.16/.3,a.g=.04;return}if(M<84){let s=M-80;_((s%2-.5)*.24,-.45,(Math.floor(s/2)-.5)*.24),a.k=.22,a.h=1/.3,a.d=1/.16,a.g=1;return}let i=(s,e)=>{let[r,h]=g[s];return[r*e,-.45+Math.sin(e*Math.PI)*(1+s%3*.25)+e*-.1,h*e]};if(M<144){let s=M-84,e=Math.floor(s/12),r=(s%12+.5)/12,[h,l,f]=i(e,r);_(h,l,f),a.k=.1,a.h=1/.3,a.d=1/.16,a.g=.55;return}if(M<159){let s=M-144,e=s%5,r=(y*.35+e*.2+Math.floor(s/5)*.06)%1,[h,l,f]=i(e,r);_(h,l,f),a.k=.13*Math.sin(r*Math.PI)+5e-4,a.h=1/.3,a.d=1/.16,a.g=1;return}if(M<169){let s=M-159,e=s%5,[r,h]=g[e];_(r,-.5+Math.floor(s/5)*.2,h),a.k=.18,a.h=1/.3,a.d=1/.16,a.g=.6;return}a.k=.001},(()=>{let M=[];for(let a=0;a<18;a++){let _=a*2.39996,g=.6+1.6*Math.sqrt((a+.5)/18);M.push([Math.cos(_)*g,Math.sin(a*1.7)*.9,Math.sin(_)*g*.6])}let y=[];for(let a=0;a<18;a++){let _=M.map((g,i)=>[i,Math.hypot(g[0]-M[a][0],g[1]-M[a][1],g[2]-M[a][2])]).filter(([g])=>g>a).sort((g,i)=>g[1]-i[1]).slice(0,2);for(let[g]of _)y.push([a,g])}return(a,_,g)=>{R.setFromEuler(lt.set(.15,_*.1,0)),g.q.copy(R),g.g=0;let i=Math.floor(_*.8)%18,s=_*.8%1;if(a<18){g.p.set(...M[a]).applyQuaternion(R);let l=a===i?Math.sin(s*Math.PI):0;g.k=.27+l*.1,g.h=1/.3,g.d=1/.16,g.g=(a%4===0?.7:.12)+l*.6;return}let e=a-18,r=y.length;if(e<r*5){let[l,f]=y[Math.floor(e/5)],d=(e%5+.5)/5,p=M[l],S=M[f];$.set(S[0]-p[0],S[1]-p[1],S[2]-p[2]);let A=$.length();g.p.set(p[0]+$.x*d,p[1]+$.y*d,p[2]+$.z*d).applyQuaternion(R),g.q.setFromUnitVectors(j.set(1,0,0),$.normalize()).premultiply(R),g.k=A/5*.6,g.h=.05/.3/g.k,g.d=.05/.16/g.k,g.g=.45;return}let h=e-r*5;if(h<r){let[l,f]=y[h],d=(_*.4+h*.37)%1,p=M[l],S=M[f];g.p.set(p[0]+(S[0]-p[0])*d,p[1]+(S[1]-p[1])*d,p[2]+(S[2]-p[2])*d).applyQuaternion(R),g.k=.12*Math.sin(d*Math.PI)+5e-4,g.h=1/.3,g.d=1/.16,g.g=1;return}g.k=.001}})(),(M,y,a)=>{R.setFromEuler(lt.set(0,.55+Math.sin(y*.2)*.3,0)),a.q.copy(R),a.g=0;let _=(g,i,s,e,r,h)=>{a.p.set(g,i,s).applyQuaternion(R),a.k=e,a.h=r/.3/e,a.d=h/.16/e};if(M<64){let g=Math.floor(M/16),i=M%16,s=i%4,e=Math.floor(i/4),r=(g-1.5)*.85,h=s/4*W+Math.PI/4,l=(y*1.6-g*1.2)%6;_(r+Math.cos(h)*.09,-.95+e*.48+.22,Math.sin(h)*.09,.16,.46,.16),a.g=.04+.9*F(1-Math.abs(e-l)/1.2);return}if(M<68){_((M-64-1.5)*.85,1.05,0,.36,.12,.36),a.g=1;return}if(M<86){let g=M-68;_((g%6-2.5)*.62,1.22,(Math.floor(g/6)-1)*.36,.6,.12,.34),a.g=.08;return}if(M<92){let g=M-86,i=g%3,s=Math.floor(g/3);_((i-1)*1.05,1.36+s*.1,0,1-s*.3,.09,.9-s*.4),a.g=s?.6:.15;return}if(M<110){let g=M-92,i=Math.floor(g/6),s=g%6;_((s-2.5)*(.62+i*.06),-1.08-i*.12,0,.6+i*.06,.11,.9+i*.25),a.g=.05;return}a.k=.001},(()=>{let M=(a,_)=>Math.hypot(a,_-.55)<.62||_>-1.25&&_<.45&&Math.abs(a)<.2+(.45-_)*.13,y=[];for(let a=0;a<12;a++)for(let _=0;_<9;_++){let g=(_-4)*.34,i=(a-5.5)*.34;M(g,i)||y.push([g,i])}return(a,_,g)=>{R.setFromEuler(lt.set(0,Math.sin(_*.3)*.45,0)),g.q.copy(R),g.g=0;let i=(e,r,h)=>g.p.set(e,r,h).applyQuaternion(R);if(a<y.length){let[e,r]=y[a];i(e,r,0),g.k=.32,g.h=1/.3,g.d=.16/.16/.32,g.g=.03;return}let s=a-y.length;if(s<22){let e=s/22*W;if(Math.sin(e)<-.32&&Math.abs(Math.cos(e))<.4){g.k=.001;return}i(Math.cos(e)*.58,.55+Math.sin(e)*.58,.06),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),e+Math.PI/2)),g.k=.18,g.h=.07/.3/.18,g.d=.2/.16/.18,g.g=1;return}if(s<32){let e=s-22,r=e<5?-1:1,h=e%5/4,l=-1.2+h*1.5,f=r*(.22+(.45-l)*.13);i(f,l,.06),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.PI/2-r*.13)),g.k=.34,g.h=.07/.3/.34,g.d=.2/.16/.34,g.g=1;return}if(s<47){let e=s-32,r=(e%3-1)*.3,h=.9-Math.floor(e/3)*.45,l=.5+.5*Math.sin(_*1.8-Math.floor(e/3)*.6);i(r,h,-.55),g.k=.26,g.h=1/.3,g.d=.1/.16/.26,g.g=.35+l*.65;return}g.k=.001}})(),(M,y,a)=>{R.setFromEuler(lt.set(0,-.45+Math.sin(y*.2)*.2,0)),a.q.copy(R),a.g=0;let _=(i,s,e)=>a.p.set(i,s,e).applyQuaternion(R),g=(i,s,e)=>{a.k=i,a.h=s/.3/i,a.d=e/.16/i};if(M<14){let i=M<7?-1:1;_(i*.72,-1.05+M%7*.36,0),g(.18,.34,.24),a.g=.2;return}if(M<19){_((M-16)*.36,1.5,0),g(.34,.18,.24),a.g=.2;return}if(M<37){let i=M-19,s=i%3,e=Math.floor(i/3),r=1.15+Math.sin(y*.6)*.12;Rt.setFromAxisAngle(j.set(0,1,0),r),$.set(.21+s*.42,-1+e*.42,0).applyQuaternion(Rt).add(j.set(-.62,0,0)),_($.x,$.y,$.z),a.q.copy(R).multiply(Rt),g(.4,.4,.06),a.g=s===2&&e===3?1:.05;return}if(M<46){let i=M-37;_((i%3-1)*.42,-.4+Math.floor(i/3)*.6,-.4),g(.4,.56,.05),a.g=.75+.25*Math.sin(y*1.5+i);return}if(M<86){let i=M-46,s=Math.floor(i/8),e=i%8,r=.45+s*.22,h=(e-3.5)/3.5*r,l=.35+s*.42;_(h,-1.3,l),g(.36*(.6+r*.25),.04,.36),a.g=F(1-s/5)*(.6+.4*Math.sin(y*1.2-s))*F(1.3-Math.abs(h)/r);return}a.k=.001},(M,y,a)=>{if(R.setFromEuler(lt.set(.35+Math.sin(y*.3)*.1,Math.sin(y*.25)*.3,y*.15)),a.g=0,M<160){let _=M%32/32*W,g=Math.floor(M/32)/5*W,i=1.25,s=.38;$.set(Math.cos(_),Math.sin(_),0),a.p.copy($).multiplyScalar(i+Math.cos(g)*s).add(j.set(0,0,Math.sin(g)*s)).applyQuaternion(R),Rt.setFromAxisAngle(C.set(0,0,1),_),a.q.copy(R).multiply(Rt).multiply(Bt.setFromAxisAngle(j.set(0,1,0),-g)),a.k=.27,a.h=.26/.3/.27,a.d=.08/.16/.27,a.g=Math.floor(M%32/4)%2===0&&M%32%8<3?1:.06;return}if(M<208){let _=M-160,g=_/48*W,i=1.82+Math.sin(g*4+y)*.04;a.p.set(Math.cos(g)*i,Math.sin(g)*i,Math.sin(g*4)*.08).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),g+Math.PI/2)),a.k=W*1.82/48*.75,a.h=.05/.3/a.k,a.d=.05/.16/a.k,a.g=.35;return}a.k=.001},(M,y,a)=>{let _=Math.sin(y*.7)*.12;R.setFromEuler(lt.set(0,Math.sin(y*.25)*.5,_)),a.g=0;let g=(s,e,r)=>a.p.set(s,e+.2,r).applyQuaternion(R),i=(s,e,r,h,l)=>{g((s+r)/2,(e+h)/2,0),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s))),a.k=Math.hypot(r-s,h-e)*1.08,a.h=l/.3/a.k,a.d=l/.16/a.k};if(M<14){let s=2.2-M*.14;i(0,s,0,s-.12,.03),a.g=.25;return}if(M<16){let s=(M-14)*Math.PI,e=.12;i(Math.cos(s)*e,.32+Math.sin(s)*e,Math.cos(s+Math.PI)*e,.32+Math.sin(s+Math.PI)*e,.09),a.g=.85;return}if(M<26){let s=M-16,e=.2-s*.13;i(0,e,0,e-.13,.15),a.g=.85;return}if(M<44){let s=M-26,e=Math.PI+s/18*Math.PI*1.15,r=Math.PI+(s+1)/18*Math.PI*1.15,h=.62,l=.62,f=-1.1;i(l+Math.cos(e)*h,f+Math.sin(e)*h,l+Math.cos(r)*h,f+Math.sin(r)*h,.15-s*.004),a.g=.85;return}if(M<47){let s=M-44,e=1.24+Math.cos(.15*Math.PI)*0,r=[1.3,-.62];i(r[0]-.05*s,r[1]-.06-s*.06,r[0]-.13-.05*s,r[1]-.2-s*.06,.08),a.g=.85;return}if(M<62){let s=M-47,e=s%5,r=Math.floor(s/5),h=Math.sin(y*.9)*.04;Rt.setFromAxisAngle(C.set(0,0,1),.3),$.set((e-2)*.27,(r-1)*.27+h,0).applyQuaternion(Rt).add(j.set(1.05,-.4,.1)),a.p.copy($).applyQuaternion(R),a.q.copy(R).multiply(Rt),a.k=.26,a.h=1/.3,a.d=.16/.16/.26,a.g=.03;return}if(M<68){let s=M-62,e=s<3?-1:1,r=(s%3+.5)/3,h=Math.sin(y*.9)*.04;Rt.setFromAxisAngle(C.set(0,0,1),.3),$.set(e*.68*(1-r),.38-r*.42+h,.1).applyQuaternion(Rt).add(j.set(1.05,-.4,.1)),a.p.copy($).applyQuaternion(R),a.q.copy(R).multiply(Rt).multiply(Bt.setFromAxisAngle(C.set(0,0,1),e*.55)),a.k=.27,a.h=.06/.3/.27,a.d=.08/.16/.27,a.g=1;return}a.k=.001},(()=>{let M=[[-.3,1.75],[.12,1.05],[-.22,.4],[.26,-.25],[-.06,-.9],[.3,-1.75]],y=a=>{for(let _=0;_<M.length-1;_++){let[g,i]=M[_],[s,e]=M[_+1];if(a<=i&&a>=e)return g+(s-g)*(i-a)/(i-e)}return a>0?M[0][0]:M[M.length-1][0]};return(a,_,g)=>{R.setFromEuler(lt.set(0,Math.sin(_*.3)*.4,0)),g.q.copy(R),g.g=0;let i=(e,r,h)=>g.p.set(e,r,h).applyQuaternion(R),s=.07+.04*Math.sin(_*.8);if(a<120){let e=a%10,r=Math.floor(a/10),h=(e-4.5)*.3,l=(r-5.5)*.28,f=y(l);if(Math.abs(h-f)<.1){g.k=.001;return}i(h+(h<f?-s:s),l,0),g.k=.28,g.h=.26/.3/.28,g.d=.16/.16/.28,g.g=.03;return}if(a<150){let e=a-120,r=1.6-e/30*3.2,h=r-3.2/30,l=y(r),f=y(h);i((l+f)/2,(r+h)/2,.02),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-r,f-l))),g.k=Math.hypot(f-l,h-r)*1.05,g.h=.07/.3/g.k,g.d=.18/.16/g.k,g.g=.6+.4*Math.sin(_*2-e*.3);return}g.k=.001}})(),(M,y,a)=>{R.setFromEuler(lt.set(.05,-.35+Math.sin(y*.25)*.3,0)),a.q.copy(R),a.g=0;let _=(g,i,s)=>a.p.set(g,i,s).applyQuaternion(R);if(M<36){let g=M%6,i=Math.floor(M/6),s=(g-2.5)*.48,e=(i-2.5)*.48;if(Math.hypot(s,e)<.62){a.k=.001;return}_(s,e,0),a.k=.46,a.h=1/.3,a.d=.3/.16/.46,a.g=.03;return}if(M<60){let g=M-36,i=g/24*W+y*.5;_(Math.cos(i)*.5,Math.sin(i)*.5,.12),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),i+Math.PI/2)),a.k=.14,a.h=.1/.3/.14,a.d=.14/.16/.14,a.g=g%6===0?.35:1;return}if(M<64){let g=(M-60)/4*W+y*.5;_(Math.cos(g)*.2,Math.sin(g)*.2,.16),a.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),g)),a.k=.36,a.h=.06/.3/.36,a.d=.08/.16/.36,a.g=1;return}if(M<76){let g=M-64,i=g<6?-1:1,s=.5+.5*Math.sin(y*.8);_(i*(1.45+s*.35),(g%6-2.5)*.4,-.02),a.k=.5,a.h=.12/.3/.5,a.d=.12/.16/.5,a.g=.85;return}if(M<104){let g=M-76,i=Math.floor(g/7),s=g%7/6,e=1.44,r,h,l,f;i<2?(r=(s-.5)*2*e,h=(i?1:-1)*1.56,l=.48,f=.18):(r=(i===2?-1:1)*1.56,h=(s-.5)*2*e,l=.18,f=.48),_(r,h,-.05),a.k=l,a.h=f/.3/l,a.d=.42/.16/l,a.g=.12;return}a.k=.001},(M,y,a)=>{R.setFromEuler(lt.set(.32,y*.2,0)),a.g=0;let _=.95,g=30;if(M<180){let s=M%g,e=Math.floor(M/g),r=s/g*W,h=-1.15+e*.38,l=e===5?_*.82:_;a.p.set(Math.cos(r)*l,h,Math.sin(r)*l).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-r+Math.PI/2)),a.k=W*l/g*.34,a.h=.37/.3/a.k,a.d=.05/.16/a.k,a.g=e===0||e===5?.3:.06;return}let i=.12+.18*(.5+.5*Math.sin(y*.9));if(M<204){let s=(M-180)/24*W;a.p.set(Math.cos(s)*_*.9,1+i,Math.sin(s)*_*.9).applyQuaternion(R),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(0,1,0),-s+Math.PI/2)),a.k=W*_*.9/24*1.02,a.h=.16/.3/a.k,a.d=.14/.16/a.k,a.g=1;return}if(M<213){let s=M-204,e=s%3,r=Math.floor(s/3);a.p.set((e-1)*.5,1.1+i,(r-1)*.5).applyQuaternion(R),a.q.copy(R),a.k=.5,a.h=.05/.3/.5,a.d=.5/.16/.5,a.g=.9;return}if(M<217){let s=(M-213)/4*W;a.p.set(Math.cos(s)*.08,1.24+i,Math.sin(s)*.08).applyQuaternion(R),a.q.copy(R),a.k=.16,a.h=.16/.3/.16,a.d=.16/.16/.16,a.g=1;return}a.k=.001},(M,y,a)=>{R.setFromEuler(lt.set(.12,-.3+Math.sin(y*.25)*.3,.04)),a.g=0;let _=1.35*(.78+.22*Math.sin(y*.6)),g=(i,s,e)=>a.p.set(i,s,e).applyQuaternion(R);if(M<64){let i=M<32?1:-1,s=M%32,e=s%4,r=Math.floor(s/4)/8*W+i*y*.6;g((e-1.5)*.56,i*(_+.16)+Math.cos(r)*.18,Math.sin(r)*.18),a.q.copy(R).multiply(Rt.setFromAxisAngle(j.set(1,0,0),r)),a.k=.55,a.h=.06/.3/.55,a.d=.16/.16/.55,a.g=.1;return}if(M<68){let i=M-64,s=i<2?1:-1,e=i%2?1:-1;g(e*1.18,s*(_+.16),0),a.q.copy(R),a.k=.1,a.h=.46/.3/.1,a.d=.46/.16/.1,a.g=1;return}if(M<116){let i=M-68,s=i%6,e=Math.floor(i/6),r=2*_/8;g((s-2.5)*.37,(e-3.5)*r,0),a.q.copy(R),a.k=.36,a.h=r*.96/.3/.36,a.d=.03/.16/.36,a.g=.03;return}if(M<123){let i=M-116,s=[1.7,1.5,1.8,1.3,1.6,1.1,.6],e=s[i],r=2*_/8;g(-1+e/2,(3-i)*r,.04),a.q.copy(R),a.k=e,a.h=.05/.3/e,a.d=.03/.16/e,a.g=i===6?1:.75;return}a.k=.001},(()=>{let M=[[0,1.35,0]],y=[];for(let a=0;a<4;a++)M.push([(a-1.5)*1.05,.25,0]),y.push([0,1+a]);for(let a=0;a<4;a++)for(let _=0;_<3;_++)M.push([(a-1.5)*1.05+(_-1)*.34,-.95,(_-1)*.12]),y.push([1+a,5+a*3+_]);return(a,_,g)=>{if(R.setFromEuler(lt.set(.08,Math.sin(_*.25)*.5,0)),g.q.copy(R),g.g=0,a<M.length){let[s,e,r]=M[a],h=a===0?0:a<5?1:2,l=[.42,.3,.2][h];g.p.set(s,e,r).applyQuaternion(R),g.k=l,g.h=1/.3,g.d=1/.16,g.g=h===0?1:h===1?.12:.2+.6*Math.max(0,Math.sin(_*1.4-2.2-a%3*.3));return}let i=a-M.length;if(i<y.length*2){let[s,e]=y[i%y.length],r=M[s],h=M[e],l=h[0]-r[0],f=h[1]-r[1],d=Math.hypot(l,f);if(i<y.length)g.p.set((r[0]+h[0])/2,(r[1]+h[1])/2,(r[2]+h[2])/2).applyQuaternion(R),g.q.copy(R).multiply(Rt.setFromAxisAngle(C.set(0,0,1),Math.atan2(f,l))),g.k=d,g.h=.035/.3/d,g.d=.035/.16/d,g.g=.3;else{let p=(_*.45+(e<5?0:.5))%1;g.p.set(r[0]+l*p,r[1]+f*p,r[2]+(h[2]-r[2])*p).applyQuaternion(R),g.k=.09,g.h=1/.3,g.d=1/.16,g.g=1}return}g.k=.001}})(),(M,y,a,_)=>{let g=Math.floor(M/60),i=M%60,s=i%10,e=Math.floor(i/10),r=.55+.3*q(F(_*1.8+.1));Rt.setFromAxisAngle($.set(0,1,0),y*.12*(g%2?-1:1)+g*.5),R.setFromAxisAngle(z.set(1,0,0),.5),a.p.set((s-4.5)*.33,0,(e-2.5)*.33).applyQuaternion(Rt),a.p.y+=(1.5-g)*r+Math.sin(y*.8+et[M]*6)*.02,a.p.applyQuaternion(R),a.q.copy(R).multiply(Rt),a.k=.29,a.h=.045/.3/.29,a.d=.29/.16/.29;let h=Math.max(0,Math.sin(y*.9+g*1.3-et[M]*.6));a.g=(s===0||s===9||e===0||e===5?.25:0)+h*h*h*.85},(()=>{let _=(r,h,l,f)=>{r.k=h,r.h=l/.3/h,r.d=f/.16/h},g=(r,h,l,f,d,p,S)=>{r.p.set((h+f)/2,(l+d)/2,S),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-l,f-h)),_(r,Math.hypot(f-h,d-l)+p,p,p)},i=[[[0,1.33,2.4,.24,.05],[-.95,1.33,.32,.1,1]],[[0,.62,2.4,.95,.3],[-.4,.75,1.2,.1,.95]],[[-.1,0,2.2,.06,.12],[-.2,-.12,2,.06,.12],[-.5,-.24,1.4,.06,.12]],[[-.85,-.47,.7,.2,.6]],[[-.82,-.95,.72,.6,.15],[0,-.95,.72,.6,.15],[.82,-.95,.72,.6,.15]],[[0,-1.47,2.4,.16,.05]]],s=[];i.forEach((r,h)=>r.forEach(l=>s.push([h,...l])));let e=i.map(r=>[r.reduce((h,l)=>h+l[0],0)/r.length,r.reduce((h,l)=>h+l[1],0)/r.length]);return(r,h,l)=>{let f=h/10%1;R.setFromEuler(lt.set(.06,-.25+Math.sin(h*.2)*.12,0)),l.q.identity(),l.g=0;let d=s.length;if(r<2*d){let[p,S,A,v,w,N]=s[r%d],[B,X]=e[p],tt=r>=d,st=-1.75+(S-B)*.28,rt=1.15-p*.47+(A-X)*.28;if(tt)l.p.set(st,rt,.02),_(l,v*.28,w*.28,.03),l.g=.04;else{let dt=q(F((f-.08-p*.1)/.09))*(1-q(F((f-.9)/.07)));if(dt<.005){l.k=.001;return}let St=.28+.72*dt;l.p.set(st+(.6+S-st)*dt,rt+(A-rt)*dt,.06+Math.sin(dt*Math.PI)*.7),_(l,v*St,w*St,.05),l.g=dt<.98?Math.max(N,.6):N}}else if(r===2*d)l.p.set(.6,0,-.03),_(l,2.65,3.3,.06);else if(r===2*d+1)l.p.set(-1.75,-.02,-.03),_(l,.95,3.1,.06);else if(r===2*d+2){let p=f>.7&&f<.9?.5+.5*Math.sin((f-.7)*40):0;l.p.set(.6+.95,1.85,.03),_(l,.6,.2,.06),l.g=.25+p*.75}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let y=[{x:-2.05,y:-1.35,w:1.25,h:.74,mx:-.2,my:0,ms:.3,lines:[[.25,.1,.45],[.25,-.08,.35]]},{x:2.1,y:-.25,w:1.05,h:1.45,mx:0,my:.3,ms:.36,lines:[[0,-.28,.6],[0,-.45,.45]]},{x:-1.85,y:1.45,w:1.55,h:.88,mx:-.24,my:.02,ms:.32,lines:[[.3,.12,.55],[.3,-.06,.45]]}],a=(_,g,i,s,e)=>{if(_<g){let f=_/g*W;return e.set(Math.cos(f)*s,Math.sin(f)*s,0),f+Math.PI/2}let r=_-g,h=r<i?-1:1,l=(r%i+.5)/i;return e.set(h*.42*s*(1-l),s*(-.28+.62*l),0),Math.atan2(.62,-h*.42)};return(_,g,i)=>{let s=g/8.5%1,e=Math.sin(g*.25)*.18;R.setFromEuler(lt.set(.05,e,0));let r=q(F((s-.9)/.08)),h=(f,d,p)=>{i.k=f,i.h=d/.3/f,i.d=p/.16/f};i.g=0;let l=0;if(_<28){l=a(_,20,4,.78,z),z.y+=.1,z.z=.35;let f=q(F(s/.22-et[_]*.35))*(1-r);$.set((et[_]-.5)*7,(et[(_+7)%V]-.5)*5,-2-et[(_+3)%V]*2),i.p.copy($).lerp(z,f),h(_<20?.27:.25,.13,.1),i.g=1}else if(_<82){let f=_-28,d=y[Math.floor(f/18)],p=f%18,S=q(F((s-.22)/.12))*(1-r);if(S<.01){i.k=.001;return}if(p===0)i.p.set(d.x,d.y,-.25),h(d.w*S,d.h*S,.06);else if(p<3){let[A,v,w]=d.lines[p-1];i.p.set(d.x+A*d.w,d.y+v*d.h-(d.h>1,0),-.19),h(w*d.w*S,.06,.05),i.g=.15}else{let A=p-3;l=a(A,11,2,d.ms,z),z.x+=d.x+d.mx*d.w,z.y+=d.y+d.my*d.h,z.z=-.17;let v=A<11?Math.round(A*20/11):20+(A-11)*2;a(v,20,4,.78,$),$.y+=.1,$.z=.35;let w=q(F((s-.36)/.2-et[_]*.2));if(w<.01){i.k=.001;return}i.p.copy($).lerp(z,w),i.p.z+=Math.sin(w*Math.PI)*.6;let N=A<11?W*d.ms/11*.9:d.ms*.36;h((A<11?.27:.25)+(N-(A<11?.27:.25))*w,.13-.055*w,.07),i.g=1}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.setFromAxisAngle(C.set(0,0,1),l).premultiply(R)}})(),(()=>{let _=[[.45,0],[1.1,.35],[1.75,0],[1.1,-.4]],g=-.95,i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r,h,l,f,d,p)=>{e.p.set((r+l)/2,(h+f)/2,p),e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(f-h,l-r)),i(e,Math.hypot(l-r,f-h)+d,d,d)};return(e,r,h)=>{let l=r/9.5%1,f=q(F((l-.42)/.06))*(1-q(F((l-.92)/.06)));if(h.q.identity(),h.g=0,e<10)if(e===0)h.p.set(-1.25,.05,0),i(h,1.35,1.8,.06);else if(e===1)h.p.set(-1.25,.05+.72,.04),i(h,1.35,.16,.08),h.g=.85;else if(e<7){let d=[.9,.7,.95,.6,.8][e-2];h.p.set(-1.25-.5+d/2,.05+.42-(e-2)*.17,.04),i(h,d,.05,.05),h.g=.08}else if(e===7)h.p.set(-1.25+.2,.05-.6,.04),i(h,.7,.09,.06),h.g=.15+f*.85;else{let d=q(F((l-.46)/.05))*(1-q(F((l-.92)/.06)));if(d<.01){h.k=.001;return}e===8?s(h,-1.25-.45,.05-.6,-1.25-.33,.05-.72,.05*d,.08):s(h,-1.25-.33,.05-.72,-1.25-.1,.05-.42,.05*d,.08),h.g=1}else if(e<50){let d=e-10,p=Math.floor(d/10),S=d%10,[A,v]=_[p];z.set(A,g+S*.085,v),$.set(-1.25+(et[e]-.5)*.5,.05+(et[(e+5)%V]-.5)*.6,.05);let w=q(F((l-.12-(p*10+9-S)*.006)/.14)),N=p===0?q(F((l-.56-S*.012)/.16)):0,B=q(F((l-.9-et[e]*.04)/.06)),X=w*(1-N),tt=X;B>0&&(X=(p===0?0:1)*(1-B),tt=X),h.p.copy(z).lerp($,X),h.p.y+=Math.sin(X*Math.PI)*.9;let st=1-q(F((tt-.85)/.15))*.999;h.q.setFromAxisAngle($.set(0,1,0),et[e]*.6),i(h,.46*st+.001,.07,.46),h.g=1}else{h.k=.001;return}}})(),(()=>{let M=[[-2.3,1.15],[-2.3,0],[-2.3,-1.15]],y=1.6,a=-.15,_=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},g=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),_(i,Math.hypot(r-s,h-e)+l,l,l)};return(i,s,e)=>{if(R.setFromEuler(lt.set(.08,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<15){let r=Math.floor(i/5),h=i%5,[l,f]=M[r],d=Math.sin(s*.8+r*2)*.05;e.p.set(l,f+d,0),r<2?h===0?(_(e,1,.63,.04),e.g=r?.3:.08):h===1?(e.p.y+=.18,e.p.z+=.03,_(e,1,.1,.04),e.g=.02):h===2?(e.p.x-=.27,e.p.z+=.03,_(e,.17,.13,.04),e.g=1):h===3?(e.p.y-=.17,e.p.z+=.03,_(e,.6,.05,.03),e.g=.5):r===1?(e.p.x+=.33,e.p.y-=.17,e.p.z+=.03,_(e,.16,.1,.03),e.g=1):e.k=.001:h===0?_(e,.48,.9,.05):h===1?(e.p.z+=.03,_(e,.4,.74,.03),e.g=.25+.15*Math.sin(s*2)):h===2?(e.p.z+=.06,_(e,.2,.2,.03),e.g=1):e.k=.001}else if(i<75){let r=i-15,h=Math.floor(r/20),l=r%20,[f,d]=M[h],p=(s*.3+l/20+h*.17)%1,S=f+.6,A=y-.75;e.p.set(S+(A-S)*p,d+(a-d)*q(p),.05+Math.sin(p*Math.PI)*.3),_(e,.1,.1,.1),e.g=.95,e.k*=.2+.8*Math.sin(p*Math.PI)}else if(i<85){let r=i-75,h=.65+.2*Math.sin(s*1.8);r===0?(e.p.set(y,a-.78,0),_(e,1.75,.1,.5)):r===1?(e.p.set(y,a-.66,0),_(e,1.55,.1,.45)):r<6?(e.p.set(y-.6+(r-2)*.4,a-.1,0),_(e,.15,1,.15),e.g=h):r===6?(e.p.set(y,a+.46,0),_(e,1.7,.12,.45)):r===7?(g(e,y-.85,a+.55,y,a+.95,.09,0),e.g=1):r===8?(g(e,y,a+.95,y+.85,a+.55,.09,0),e.g=1):(e.p.set(y,a+.68,.1),_(e,.18,.12,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let M=[[-2.35,1.3],[2.35,1.3],[-2.35,-1.3],[2.35,-1.3]],y=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g},a=(_,g,i,s,e,r,h)=>{_.p.set((g+s)/2,(i+e)/2,h),_.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(e-i,s-g)),y(_,Math.hypot(s-g,e-i)+r,r,r)};return(_,g,i)=>{if(R.setFromEuler(lt.set(.1,Math.sin(g*.2)*.15,0)),i.q.identity(),i.g=0,_<6)_===0?(i.p.set(0,0,0),y(i,1.7,1.2,.06)):_===1?(i.p.set(0,.48,.04),y(i,1.7,.14,.06),i.g=.9):_===2?(i.p.set(-.38,.02,.05),y(i,.75,.6,.05),i.g=.3):(i.p.set(.42,.18-(_-3)*.17,.05),y(i,.6-(_-3)*.1,.06,.05),i.g=.12);else if(_<26){let s=_-6,e=Math.floor(s/5),r=s%5,[h,l]=M[e],f=Math.sin(g*.8+e*1.7)*.05;i.p.set(h,l+f,0),e===0?r===0?(y(i,.95,.6,.04),i.g=.15):r===1?(i.p.x-=.25,i.p.z+=.03,y(i,.16,.12,.04),i.g=1):r===2?(i.p.y-=.16,i.p.z+=.03,y(i,.6,.05,.03),i.g=.5):i.k=.001:e===1?r===0?(y(i,.9,.6,.05),i.g=.1):r<4?(i.p.x+=(r-2)*.22,i.p.z+=.04,y(i,.1,.1,.05),i.g=r-1===Math.floor(g*2.5)%3?1:.4):a(i,h-.25,l+f-.3,h-.38,l+f-.48,.09,0):e===2?r===0?(y(i,.9,.58,.05),i.g=.1):r<3?(a(i,h+(r===1?-1:1)*.42,l+f+.25,h,l+f-.02,.06,.04),i.g=.9):i.k=.001:r===0?(i.p.x-=.12,y(i,.65,.45,.35),i.g=.12):r===1?(i.p.x+=.37,i.p.y-=.06,y(i,.3,.33,.33),i.g=.5):r<4?(i.p.x+=r===2?-.28:.35,i.p.y-=.28,i.p.z+=.18,y(i,.16,.16,.06),i.g=.9):i.k=.001}else if(_<98){let s=_-26,e=Math.floor(s/18),r=s%18,[h,l]=M[e],f=Math.sign(h)*.85,d=Math.sign(l)*.35,p=h-Math.sign(h)*.55,S=l-Math.sign(l)*.1;if(r<10){let A=(r+.5)/10;i.p.set(f+(p-f)*A,d+(S-d)*A,0),y(i,.07,.03,.03),i.g=.15}else{let A=r<14?1:-1,v=(g*.35+r%4/4+e*.13)%1,w=A>0?v:1-v;i.p.set(f+(p-f)*w,d+(S-d)*w,.04),y(i,.11,.11,.11),i.g=1,i.k*=.3+.7*Math.sin(v*Math.PI)}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let _=[[-.485,.395],[.955,.395],[-.485,-.555],[.955,-.555]],g=1.33,i=.85,s=(r,h,l,f)=>{r.k=h,r.h=l/.3/h,r.d=f/.16/h},e=[.1,.25,.2,.42,.38,.55,.5,.7,.66,.85,.92];return(r,h,l)=>{let f=h/12%1,d=q(F((f-.9)/.07));R.setFromEuler(lt.set(.12,-.25+Math.sin(h*.2)*.12,0)),l.q.identity(),l.g=0;let p=v=>{let w=1-q(F((f-.06-v*.07)/.16));return[_[v][0],_[v][1]+w*.9+d*.3,w*1.6+d*1.2,(1-w*.3)*(1-d)]},S=v=>q(F((f-.32-v*.07)/.2)),A=(v,w,N,B,X,tt)=>{let[st,rt,dt,St]=p(v);l.p.set(st+w*St,rt+N*St,.05+tt+dt),s(l,B*St+.001,X*St+.001,.03)};if(r===0)l.p.set(0,0,-.04),s(l,3.4,2.1,.06);else if(r===1)l.p.set(-3.4/2+.25,0,.01),s(l,.42,2.1-.1,.04),l.g=.05;else if(r<6){let v=r-2;l.p.set(-3.4/2+.25,.45-v*.24,.04),s(l,.26,.07,.03),l.g=v===Math.floor(h*.5)%4?.9:.15}else if(r===6)l.p.set(.25,2.1/2-.09,.01),s(l,3.4-.55,.1,.04),l.g=.05;else if(r===7)l.p.set(-3.4/2+.25,2.1/2-.16,.04),s(l,.16,.16,.04),l.g=1;else if(r<12){let[v,w,N,B]=p(r-8);l.p.set(v,w,.02+N),s(l,g*B+.001,i*B+.001,.04),l.g=.04}else if(r<17){let v=r-12,w=S(0);A(0,-.12-(1-w)*.3,.3-v*.15,(.8-v%2*.2)*w,.05,0),l.g=.15}else if(r<22){let v=r-17,w=S(0);A(0,.5,.3-v*.15,.1*w,.08,0),l.g=v%2?.2:1}else if(r<32){let v=r-22,w=F(S(1)*10-v),[N,B,X,tt]=p(1);if(w<=0){l.k=.001;return}let st=-.55+v*.11,rt=-.3+e[v]*.6,dt=st+.11*w,St=rt+(e[v+1]-e[v])*.6*w;l.p.set(N+(st+dt)/2*tt,B+(rt+St)/2*tt,.08+X),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(St-rt,dt-st)),s(l,(Math.hypot(dt-st,St-rt)+.04)*tt,.045*tt,.045),l.g=1}else if(r<36){let v=r-32;A(1,0,-.3+v*.2,1.15,.012,-.01),l.g=.05}else if(r<42){let v=r-36,w=(.2+v*37%5*.11)*S(2);A(2,-.5+v*.2,-.32+w/2,.12,w,0),l.g=v===3?.9:.25}else if(r<46){let v=r-42,w=S(3),N=-.55+v*.2,B=(.35+v%2*.1)*w;A(3,N+B/2,.27-v*.15,B,.08,0),l.g=.3}else if(r<48){let v=r-46,w=q(F((f-.62)/.06)),[N,B,X,tt]=p(3);if(w<=0){l.k=.001;return}let st=v===0?[.34,-.25,.42,-.33]:[.42,-.33,.58,-.12];l.p.set(N+(st[0]+st[2])/2*tt,B+(st[1]+st[3])/2*tt,.09+X),l.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(st[3]-st[1],st[2]-st[0])),s(l,(Math.hypot(st[2]-st[0],st[3]-st[1])+.06)*tt*w,.06*tt,.05),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let y=[-2.1,-.7],a=[2.1,.7],_=44,g=[.17,.33,.5,.67,.83],i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r)=>r.set(y[0]+(a[0]-y[0])*e,y[1]+(a[1]-y[1])*e+.55*Math.sin(e*Math.PI*3),0);return(e,r,h)=>{let l=r/11%1,f=q(F((l-.92)/.06)),d=q(F((l-.45)/.3))*(1-f);if(R.setFromEuler(lt.set(.35,Math.sin(r*.2)*.12,0)),h.q.identity(),h.g=0,e<3){let p=[[0,0,.5,.92,.1,.05],[0,.04,.38,.66,.11,.3],[0,-.38,.12,.05,.11,.9]][e];h.p.set(y[0]-.45+p[0],y[1]+p[1],p[4]-.05),i(h,p[2],p[3],.06),h.g=p[5]}else if(e<6||e>=93&&e<96)h.p.set(a[0]+.45,a[1],0),h.q.setFromAxisAngle(C.set(0,0,1),(e<6?e-3:e-90)*(Math.PI/12)),i(h,.56,.56,.1),h.g=.6+.4*q(F((l-.72)/.06))*(1-f);else if(e<6+_){let p=e-6;s(p/_,z),s((p+1)/_,$),h.p.copy(z).add($).multiplyScalar(.5),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2($.y-z.y,$.x-z.x)),i(h,z.distanceTo($)*.62,.085,.085),h.g=.12*(1-d*.5)}else if(e<6+_+10){let p=e-6-_,S=Math.floor(p/2),A=S===2;s(g[S],h.p),h.p.z=.04,h.q.setFromAxisAngle(C.set(0,0,1),p%2*(Math.PI/4));let v=A?F((l-.12)/.05)*(1-F((l-.55)/.08)):0,w=1+v*.5*Math.abs(Math.sin(r*4));i(h,.22*w,.22*w,.1),h.g=A?.2+v*.8:.15}else if(e<6+_+10+30){let p=e-6-_-10,S=p/30,A=(p+1)/30,v=F(d*30-p);if(v<=0){h.k=.001;return}let w=0,N=.95,B=y[0]+(a[0]-y[0])*S,X=y[1]+(a[1]-y[1])*S+N,tt=y[0]+(a[0]-y[0])*(S+(A-S)*v),st=y[1]+(a[1]-y[1])*(S+(A-S)*v)+N,rt=Math.sin(S*Math.PI);h.p.set((B+tt)/2+w,(X+st)/2-N*(1-rt)*0,.3+rt*.2),h.p.y-=N*(1-rt),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(st-X,tt-B)),i(h,Math.hypot(tt-B,st-X)*.75+.001,.1,.1);let dt=r*.6%1;h.g=.75+.25*(Math.abs(S-dt)<.05?1:0)}else if(e<93){let p=e-90,S=(r*1.5-p*.25)%1;h.p.set(y[0]-.05+p*.12,y[1]+.35+p*.05,0),i(h,.04,.12+p*.08,.04),h.g=S<.5?.9:.2}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let y=[1.6,0,-1.6],a=1.45,_=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/12%1,r=q(F((e-.92)/.06));if(R.setFromEuler(lt.set(.32,-.45+Math.sin(i*.2)*.1,0)),s.q.identity(),s.g=0,g<2)s.p.set(0,-.78,g?.3:-.3),_(s,5.8,.06,.06),s.g=.12;else if(g<16){let h=g-2,l=((h*.41-i*.7)%5.74+5.74)%5.74-2.87;s.p.set(l,-.84,0),_(s,.12,.05,.9),s.g=.03}else if(g<37){let h=g-16,l=Math.floor(h/7),f=h%7,d=q(F(l===0?e/.08:(e-(l===1?.2:.48))/.18));if(d<=0){s.k=.001;return}let p=l===0?1:F((e-(l===1?.38:.66))/.04),S=y[l]-(1-d)*4.6,A=1-r,v=-.25,w=l===0?1:p;if(f===0)s.p.set(S,v,0),_(s,a*A+.001,.72*A,.56),s.g=.06;else if(f===1)s.p.set(S,v+.39*A,0),_(s,(a-.08)*A+.001,.06*A,.5),s.g=.2+w*.6;else if(f===2)s.p.set(S,v+.1*A,.29),_(s,(a-.26)*A+.001,.2*A,.02),s.g=.1+w*.9;else if(f<5)s.p.set(S+(f===3?-.45:.45)*A,-.66,.29),s.q.setFromAxisAngle(C.set(0,0,1),-i*3*(1+(1-d)*3)),_(s,.24*A+.001,.24*A,.06),s.g=.3;else if(f===5){if(l===0){s.k=.001;return}let N=p>0&&p<1?1:F(1-(e-(l===1?.42:.7))/.1);s.p.set(S+a/2+.07,v-.18,0),_(s,.18*A*(.3+p*.7)+.001,.07*A,.07),s.g=.3+N*.7}else s.p.set(S,v-.34*A,0),_(s,(a-.1)*A+.001,.04,.5),s.g=w*.8}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let s=(h,l,f,d)=>{h.k=l,h.h=f/.3/l,h.d=d/.16/l},e=(h,l,f,d,p,S,A)=>{h.p.set((l+d)/2,(f+p)/2,A),h.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(p-f,d-l)),s(h,Math.hypot(d-l,p-f)+S,S,S)},r=(h,l)=>l.set(-.42+h%4*.28,.78-Math.floor(h/4)*.3,.05);return(h,l,f)=>{let d=l/9%1,p=q(F((d-.18)/.08))*(1-q(F((d-.3)/.03))),S=d>.3&&d<.34?.85:1,A=q(F((d-.33)/.1))*(1-q(F((d-.82)/.08)));if(R.setFromEuler(lt.set(.05,-.35+Math.sin(l*.25)*.15,.04)),f.q.identity(),f.g=0,h===0)f.p.set(0,0,-.06),s(f,1.25,2.45,.12),f.g=.05;else if(h===1)f.p.set(0,0,.005),s(f,1.1,2.2,.02),f.g=.03;else if(h===2)f.p.set(0,2.2/2-.07,.03),s(f,.3,.07,.03);else if(h===3)f.p.set(0,-2.2/2+.05,.03),s(f,.34,.025,.02),f.g=.4;else if(h<24){let v=h-4,w=v===9;r(v,f.p);let N=w?(1+p*.2)*S:1;w&&(f.p.z+=p*.18),s(f,.2*N,.2*N,.05),f.g=w?1:.08+v*7%5*.04}else if(h<28)f.p.set(-.42+(h-24)*.28,-.84,.06),s(f,.2,.2,.05),f.g=.12;else if(h===28)f.p.set(0,-.84,.025),s(f,1.1-.1,.3,.02),f.g=.06;else if(h===29){if(A<=0){f.k=.001;return}r(9,z),f.p.set(z.x*(1-A),z.y*(1-A),.12),s(f,.2+(1.1-.2)*A,.2+(2.2-.2)*A,.03),f.g=.08+(1-A)*.9}else if(h<35){let v=h-30,w=A>.98?q(F((d-.45-v*.04)/.08))*(1-q(F((d-.8)/.03))):0;if(w<=0){f.k=.001;return}let N=[[0,.9,1,.22,.85],[0,.45,.9,.45,.2],[0,-.1,.9,.45,.2],[0,-.55,.9,.3,.15],[0,-.88,.7,.16,1]][v];f.p.set(N[0]+(1-w)*.6,N[1],.16),s(f,N[2]*w+.001,N[3],.03),f.g=N[4]}else{f.k=.001;return}f.p.applyQuaternion(R),f.q.premultiply(R)}})(),(()=>{let _=[9,35],g=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},i=(s,e,r,h,l,f,d)=>{s.p.set((e+h)/2,(r+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),g(s,Math.hypot(h-e,l-r)+f,f,f)};return(s,e,r)=>{let h=e/11%1,l=F((h-.05)/.7)*52,f=q(F((h-.92)/.06));if(R.setFromEuler(lt.set(.3,-.3+Math.sin(e*.2)*.12,0)),r.q.identity(),r.g=0,s<104){let d=s>=52,p=s%52,S=p%13,A=Math.floor(p/13),v=d?-.6:.7,w=l>p+.5,N=d||_.includes(p),B=w&&N?q(F(l-p-.5))*(1-f):0;r.p.set(-1+S*.21,v+.315-A*.21,B*.12);let X=Math.abs(l-p-.5)<.5&&h<.76?1:0;g(r,.17,.17,.05+B*.08),r.g=N&&B>0?.3+B*.7:.06+X*.25}else if(s<107){let d=[[0,0,.62,.48,.05],[0,.2,.62,.08,.25],[-.12,-.05,.28,.2,.12]][s-104];r.p.set(-1.75+d[0],.7+d[1],.02*(s-104)),g(r,d[2],d[3],.05),r.g=d[4]}else if(s<110){let d=[[0,0,.36,.66,.05],[0,.02,.28,.52,.2],[0,.12,.1,.1,1]][s-107];r.p.set(-1.75+d[0],-.6+d[1],.02*(s-107)),g(r,d[2],d[3],.06),r.g=d[4]}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},g=[[[-1,1,0,.1],[1,1,0,.1],[0,.1,0,-1]],[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],[[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]],[[-1,-1,-1,1],[-1,1,1,1],[1,1,1,0],[1,0,-1,0],[-.3,0,1,-1]],[[1,1,-1,1],[-1,1,-1,0],[-1,0,1,0],[1,0,1,-1],[1,-1,-1,-1]]].flatMap((i,s)=>i.map(e=>[s,...e]));return(i,s,e)=>{let r=s/10%1,h=q(F((r-.92)/.06)),l=q(F((r-.52)/.1))*(1-h);R.setFromEuler(lt.set(.1,-.3+Math.sin(s*.22)*.12,0)),e.q.identity(),e.g=0;let f=.78,d=1.12+(1-l)*.9,p=.2+(1-l)*1.2;if(i===0)e.p.set(0,0,-.04),y(e,2.2,2.7,.06),e.g=.03;else if(i===1)e.p.set(-.6,.75,.04),y(e,.6,.6,.08),e.g=1;else if(i<4)e.p.set(i===2?.25:.12,i===2?.92:.76,.02),y(e,i===2?.95:.7,.09,.03),e.g=.2;else if(i===4){let S=1+.05*Math.sin(s*3);e.p.set(0,.55,.04),y(e,.5*S,.18*S,.05),e.g=1}else if(i<15){let S=i-5,A=Math.floor(S/2),v=q(F((r-.15-A*.06)/.05))*(1-h);e.p.set(-.8+A*.3,.15,.04+v*.06),e.q.setFromAxisAngle(C.set(0,0,1),S%2*(Math.PI/4));let w=1+v*.25*(1-F((r-.2-A*.06)/.05));y(e,.17*w,.17*w,.05),e.g=.1+v*.9}else if(i<18)e.p.set(-.68+(i-15)*.68,-.5,.02),y(e,.56,.9,.04),e.g=.12+(i===16?.1:0);else if(i<21)e.p.set(-.25+(i===20?-.2:0),-1.08-(i-18)*.1,.02),y(e,1.5-(i-18)*.25,.04,.02),e.g=.1;else if(i===21){if(l<=0){e.k=.001;return}e.p.set(f,d,p),y(e,1,.4,.06),e.g=.9}else if(i<22+g.length){if(l<=0){e.k=.001;return}let[S,A,v,w,N]=g[i-22],B=f-.36+S*.18,X=.05,tt=.1;a(e,B+A*X,d+v*tt,B+w*X,d+N*tt,.03,p+.04),e.g=.04}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},g=(s,e,r,h,l,f,d)=>{s.p.set((e+h)/2,(r+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),_(s,Math.hypot(h-e,l-r)+f,f,f)},i=[[0,.62,.8,.22],[0,.12,.8,.6],[0,-.48,.8,.4]];return(s,e,r)=>{let h=e/14%1,l=1-q(F((h-.93)/.05)),f=F(h/.2),d=q(F((h-.24)/.1)),p=q(F((h-.36)/.12)),S=q(F((h-.76)/.06));if(R.setFromEuler(lt.set(.08,Math.sin(e*.22)*.18,0)),r.q.identity(),r.g=0,s<20){let A=s<10?-1:1,v=s%10,w=A*.72*p,N=l;if(v<4){let B=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]][v],X=F(f*4-v);if(X<=0){r.k=.001;return}let tt=w+B[0]*.95/2*N,st=B[1]*1.9/2*N,rt=tt+(B[2]-B[0])*.95/2*N*X,dt=st+(B[3]-B[1])*1.9/2*N*X;g(r,tt,st,rt,dt,.05,.07),r.g=.85-d*.5}else if(v===4){if(d<=0){r.k=.001;return}r.p.set(w,0,-.02),_(r,.95*N*d+.001,1.9*N,.1),r.g=.05}else if(v===5){if(d<=0){r.k=.001;return}r.p.set(w,0,.035),_(r,(.95-.1)*N*d+.001,(1.9-.14)*N,.02),r.g=.04+S*.25}else if(v<9){let B=i[v-6],X=F(f*3-(v-6));if(X<=0){r.k=.001;return}r.p.set(w+B[0],B[1]*N,.06),_(r,B[2]*N*X+.001,(.025+(B[3]-.025)*d)*N,.03),r.g=v===6?.3+d*.6:.4-d*.25+S*.2}else{if(p<=.5){r.k=.001;return}r.p.set(w,(1.9/2-.12)*N,.07),_(r,A<0?.26:.07,.06,.03)}}else if(s<26){let A=s-20,v=Math.floor(A/2),w=q(F((h-.52-v*.05)/.05))*(1-S);if(w<=0){r.k=.001;return}let N=[-.95,0,.95][v],B=1.25+(v===1?.2:0),X=.22*w;A%2===0?g(r,N-X*.8,B,N-X*.2,B-X*.6,.06,.3):g(r,N-X*.2,B-X*.6,N+X,B+X*.7,.06,.3),r.g=1}else if(s<29){if(S<=0){r.k=.001;return}r.p.set(0,1.25,.3+(1-S)*.8),r.q.setFromAxisAngle(C.set(0,0,1),(s-26)*(Math.PI/6)+e*.4);let A=.5*S*l;_(r,A+.001,A,.08),r.g=1}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let y=[[-2.15,.85],[2.15,.85],[-2.15,-.8],[2.15,-.8]],a=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},_=(g,i,s,e,r,h,l)=>{g.p.set((i+e)/2,(s+r)/2,l),g.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(r-s,e-i)),a(g,Math.hypot(e-i,r-s)+h,h,h)};return(g,i,s)=>{let e=i/11%1,r=1-q(F((e-.92)/.06)),h=e>.1?(e<.16?Math.sin(e*300)>0?1:.2:1)*r:0;R.setFromEuler(lt.set(.18,-.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0;let l=f=>q(F((e-.24-f*.1)/.08))*r;if(g<10){let f=[[0,-.86,0,2.2,.06,1.3,.04],[0,-.2,0,1.6,1.25,.8,.05],[0,.47,0,1.78,.1,.95,.1],[0,-.55,.41,.36,.55,.02,.02],[0,.2,.42,.9,.16,.04,.1+h*.9],[-.5,0,.41,.34,.24,.02,0],[.5,0,.41,.34,.24,.02,0],[-.5,-.45,.41,.34,.24,.02,0],[.5,-.45,.41,.34,.24,.02,0],[.12,-.56,.43,.04,.04,.02,.9]][g];s.p.set(f[0],f[1],f[2]),a(s,f[3],f[4],f[5]),s.g=f[6],g>=5&&g<9&&(s.g=.1+.7*q(F((e-.18-(g-5)*.03)/.05))*r)}else if(g<24){let f=g<14?0:g<17?1:g<20?2:3,d=l(f),[p,S]=y[f];if(d<=0){s.k=.001;return}let A=(1-d)*1.2,v=d;if(f===0){let w=[[0,0,.9,.62,.08],[0,.25,.9,.1,.9],[-.1,.02,.6,.06,.25],[-.18,-.14,.44,.06,.25]][g-10];s.p.set(p+w[0]*v,S+w[1]*v,A+(g>10?.04:0)),a(s,w[2]*v+.001,w[3]*v,.05),s.g=w[4]}else if(f===1)g===14?(s.p.set(p,S,A),a(s,.9*v+.001,.58*v,.06),s.g=.1):(_(s,p+(g===15?-1:1)*.42*v,S+.27*v,p,S-.04*v,.06*v+.001,A+.05),s.g=.9);else if(f===2)g===17?(s.p.set(p,S+.12*v,A),s.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),a(s,.42*v+.001,.42*v,.1),s.g=1):g===18?(s.p.set(p,S+.12*v,A+.06),a(s,.14*v+.001,.14*v,.04),s.g=.05):(_(s,p,S-.1*v,p,S-.32*v,.07*v+.001,A),s.g=.9);else{let w=[[0,0,.92,.54,.1],[-.3,.12,.2,.2,1],[.15,.14,.45,.05,.3],[.1,-.1,.6,.05,.2]][g-20];s.p.set(p+w[0]*v,S+w[1]*v,A+(g>20?.04:0)),a(s,w[2]*v+.001,w[3]*v,.04),s.g=w[4]}}else if(g<56){let f=g-24,d=Math.floor(f/8),p=f%8,[S,A]=y[d],v=F((e-.3-d*.1)*14-p*.3)*r;if(v<=0){s.k=.001;return}let w=S-Math.sign(S)*.55,N=A,B=Math.sign(S)*.9,X=A*.35,tt=(p+.5)/8;s.p.set(w+(B-w)*tt,N+(X-N)*tt,.1),a(s,.08*v+.001,.05,.05),s.g=.9}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let a=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},_=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),a(i,Math.hypot(r-s,h-e)+l,l,l)},g=(i,s,e,r,h)=>{let l=.9-i*.6;return h.set(-1.95+2.15*s,l*(1-s)+e*Math.sin(s*Math.PI)*.55*Math.sin(s*9+i*1.7+r*.6),e*Math.sin(s*Math.PI)*.45*Math.cos(s*7+i*2.1)),h};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.32)/.2))+q(F((r-.9)/.08)),l=F((r-.55)/.15),f=q(F((r-.7)/.05))*(1-q(F((r-.9)/.05)));if(R.setFromEuler(lt.set(.2,-.25+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<8){let d=i%4,p=i>=4,S=.9-d*.6;e.p.set(-2.3,S+(p?.2:-.05),0),a(e,p?.16:.26,p?.16:.26,p?.16:.2),e.g=p?.5:.15}else if(i<56){let d=i-8,p=Math.floor(d/12),S=d%12;g(p,S/12,h,s,z),g(p,(S+1)/12,h,s,$),e.p.copy(z).add($).multiplyScalar(.5),j.copy($).sub(z).normalize(),e.q.setFromUnitVectors(C.set(1,0,0),j),a(e,z.distanceTo($)+.03,.05,.05),e.g=.12+(1-h)*.6}else if(i<66){let d=i-8-48,p=F(l*10-d);if(p<=0){e.k=.001;return}let S=.2+d*.17;e.p.set(S+.085*p,0,0),a(e,.17*p+.001,.07,.07),e.g=1}else if(i<69){let d=[[0,0,.52,.98,.1,.05],[0,.02,.42,.8,.12,.05+f*.9],[0,.42,.12,.04,.13,.3]][i-8-48-10];e.p.set(2.25+d[0],d[1],.02*(i-8-48-10)),a(e,d[2],d[3],d[4]),e.g=d[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g},a=(_,g,i,s,e,r,h)=>{_.p.set((g+s)/2,(i+e)/2,h),_.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(e-i,s-g)),y(_,Math.hypot(s-g,e-i)+r,r,r)};return(_,g,i)=>{let s=g/11%1,e=1-q(F((s-.92)/.06)),r=l=>q(F((s-.1-l*.15)/.04))*e,h=q(F((s-.72)/.06))*e;if(R.setFromEuler(lt.set(.32,Math.sin(g*.2)*.2,0)),i.q.identity(),i.g=0,_===0)i.p.set(0,-.35,-.1),y(i,3.4,1.5,.16),i.g=.04;else if(_<5){let l=_-1;i.p.set(-1.2+l*.8,-.55,.02),y(i,.42,.62,.12),i.g=.08}else if(_<9){let l=_-5,f=-.6+r(l)*1.2;i.p.set(-1.2+l*.8,-.55+Math.sin(f)*.18,.12+Math.cos(f)*.18),i.q.setFromAxisAngle(z.set(1,0,0),f),y(i,.12,.08,.42),i.g=.2+r(l)*.8}else if(_<13){let l=_-9;i.p.set(-1.2+l*.8,0,.02),y(i,.16,.16,.1+r(l)*.08),i.g=.1+r(l)*.9}else if(_<16){i.p.set(0,.95,0),i.q.setFromAxisAngle(C.set(0,0,1),(_-13)*(Math.PI/6));let l=.55*(1+h*.12);y(i,l,l,.12+h*.1),i.g=.15+h*.85}else if(_<28){if(h<=0){i.k=.001;return}let l=_-16,f=l/12*Math.PI*2+g*.3,d=.5+h*.25+.05*Math.sin(g*4+l);a(i,Math.cos(f)*d,.95+Math.sin(f)*d,Math.cos(f)*(d+.18*h),.95+Math.sin(f)*(d+.18*h),.05,.02),i.g=1}else if(_===28)i.p.set(0,.45,-.05),y(i,.08,.5,.08),i.g=.1+h*.5;else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let g=[-2.3,.35],i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r,h,l,f,d,p)=>{e.p.set((r+l)/2,(h+f)/2,p),e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(f-h,l-r)),i(e,Math.hypot(l-r,f-h)+d,d,d)};return(e,r,h)=>{let l=r/10%1,f=1-q(F((l-.92)/.06));if(R.setFromEuler(lt.set(.12,-.3+Math.sin(r*.2)*.12,0)),h.q.identity(),h.g=0,e===0)h.p.set(1.25,0,-.05),i(h,1.9,2.3,.08),h.g=.04;else if(e===1)h.p.set(1.25,2.3/2-.16,.01),i(h,1.9-.12,.16,.04),h.g=.9;else if(e<27){let d=e-2,p=Math.floor(d/5),S=d%5,A=.06+p*.13,v=q(F((l-A)/.1));if(l<A||f<=.02){h.k=.001;return}let w=F((v-.8)/.2),N=2.3/2-.5-p*.38,B=g[0]+(1.25-g[0])*v,X=g[1]+(N-g[1])*v+Math.sin(v*Math.PI)*.5,tt=.06+Math.sin(v*Math.PI)*.4,st=.7+(1.9-.3-.7)*w,rt=.45+(.28-.45)*w;if(S===0)h.p.set(B,X,tt),i(h,st*f+.001,rt,.04),h.g=.12+(1-w)*.1;else if(S<3){if(w>=1){h.k=.001;return}let dt=S===1?-1:1,St=1-w;s(h,B+dt*st/2*.95,X+rt/2*.9,B,X-rt*.08,.05*St+.001,tt+.03),h.g=.9}else{let dt=F((l-A-.1)/.03)*f;if(dt<=0){h.k=.001;return}let St=1.25+1.9/2-.32,Nt=.1*dt;S===3?s(h,St-Nt,X,St-Nt*.3,X-Nt*.8,.045,tt+.04):s(h,St-Nt*.3,X-Nt*.8,St+Nt*1.2,X+Nt,.045,tt+.04),h.g=1}}else if(e<31){let d=[[0,-.28,.62,.05,.4],[-.3,0,.05,.56,.4],[.3,0,.05,.56,.4],[0,0,.62,.56,.05]][e-27];h.p.set(-.55+d[0],-1+d[1],e===30?-.2:0),i(h,d[2],d[3],d[4]),h.g=.05}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let y=[.25,.55,.85],a=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},_=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),a(i,Math.hypot(r-s,h-e)+l,l,l)},g=(i,s)=>s.set(-2.3+4.1*i,-.65+.55*i+.28*Math.sin(i*Math.PI*2),0);return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.92)/.06)),l=q(F((r-.06)/.72)),f=q(F((r-.78)/.06))*h;if(R.setFromEuler(lt.set(.45,-.2+Math.sin(s*.2)*.12,0)),e.q.identity(),e.g=0,i<30)g(i/30,z),g((i+.6)/30,$),e.p.copy(z).add($).multiplyScalar(.5),e.p.z=-.1,e.q.setFromAxisAngle(C.set(0,0,1),Math.atan2($.y-z.y,$.x-z.x)),a(e,z.distanceTo($),.05,.3),e.g=(i+.5)/30<l?.55:.08;else if(i<36){let d=Math.floor((i-30)/2),p=(i-30)%2,S=l>y[d]?h:0;g(y[d],e.p),e.p.y+=.32+(p?.24:0),e.p.z=.2,p?(a(e,.16,.16,.16),e.g=.1+S*.9):(a(e,.05,.5,.05),e.g=.1)}else if(i<39){let d=1-f*.9;g(Math.min(l,.98),e.p),e.p.y+=.22*d,e.p.z=.05,i===36?(a(e,.42*d+.001,.42*d,.42),e.g=.3):i===37?(e.p.z+=.02,a(e,.08*d+.001,.43*d,.44),e.g=1):(e.p.x+=.1*d,e.p.y-=.05*d,e.p.z+=.22,a(e,.14*d+.001,.1*d,.01),e.g=.6)}else if(i<43){let d=[[0,.1,.9,.85,.7,.05],[0,.6,1.05,.12,.8,.2],[0,-.12,.26,.4,.02,.1+f*.9],[0,-.34,.5,.05,.3,.1]][i-39];g(1,z),e.p.set(z.x+.35+d[0],z.y+.1+d[1],i===41?.36:0),a(e,d[2],d[3],d[4]),e.g=d[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},g=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),_(i,Math.hypot(r-s,h-e)+l,l,l)};return(i,s,e)=>{let r=s/8%1,h=Math.floor(s/8*4)%6,l=6-h;if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,i<5){let f=[[0,0,1.4,1.7,.06,.04],[0,.72,1.4,.14,.07,.9],[-.38,.25,.42,.5,.08,.2],[.12,.25,.42,.5,.08,.2],[-.13,-.32,.9,.3,.08,.15]][i];e.p.set(-1.55+f[0],f[1],i?.04:-.03),_(e,f[2],f[3],f[4]),e.g=f[5]}else if(i<11){let f=i-5,d=f===0?[0,0,1.4,1.7,.3,.04]:f===1?[0,.72,1.4,.14,.31,.5]:[-.1,.4-(f-2)*.28,1-f*3%4*.12,.08,.31,.18];e.p.set(1.55+d[0],d[1],f?.12:-.03),_(e,d[2],d[3],d[4]),e.g=d[5]}else if(i<23){let f=i-11,d=f<6?-1:1,p=f%6,S=(d<0?-1.55:1.55)+d*.95;e.p.set(S,-.7+p*.22,.05),_(e,.22,.16,.16),e.g=p<l?.75:.05}else if(i<29){let f=i-23,d=f>=3,p=(s*.25+f%3/3)%1,S=d?1.55-.75-(1.55- -1.55-1.5)*p:-1.55+.75+(1.55- -1.55-1.5)*p,A=d?-.38:.38;e.p.set(S,A+Math.sin(p*Math.PI)*.15,.25),_(e,.34,.22,.03),e.g=d?.35:1,e.k*=.3+.7*Math.sin(p*Math.PI)}else if(i<31)e.p.set(0,i===29?.38:-.38,.1),_(e,1.55- -1.55-1.5,.02,.02),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let _=[Array.from({length:8},(s,e)=>{let r=e/8*Math.PI*2;return[Math.cos(r)*.27,.12+Math.sin(r)*.27,.22,.07,r+Math.PI/2]}),[[0,.12,.4,.4,Math.PI/4],[0,.12,.16,.16,Math.PI/4]],[[-.2,.02,.09,.42,0],[.2,.02,.09,.42,0],[0,.27,.49,.09,0],[0,.36,.25,.09,0]]],g=[[0,0,1.7,1.15,0],[0,-.38,.9,.07,0]],i=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e};return(s,e,r)=>{let h=e/11%1,l=1-q(F((h-.92)/.06)),f=q(F((h-.03)/.15)),d=q(F((h-.3)/.14)),p=q(F((h-.44)/.12)),S=q(F((h-.6)/.2));if(R.setFromEuler(lt.set(.15,.2+Math.sin(e*.2)*.15,0)),r.q.identity(),r.g=0,s<33){let A=Math.floor(s/11),v=s%11,w=A-1,N=A===1,B=-w*.18*f,X=v<2?g[v]:_[A][v-2];if(!X){r.k=.001;return}let tt=w*1.85*f,st=-Math.abs(w)*.12*f,rt=l;if(N?(rt*=1+.15*p,tt-=.9*S):(st-=2.4*d,tt+=w*.5*d,rt*=1-d),rt<=.02){r.k=.001;return}let dt=Math.cos(B),St=Math.sin(B);r.p.set(tt+(X[0]*dt-X[1]*St)*rt,st+(X[0]*St+X[1]*dt)*rt,(v?.06:0)+(N?.1:0)),r.q.setFromAxisAngle(C.set(0,0,1),B+X[4]),i(r,X[2]*rt,X[3]*rt,v?.06:.05),r.g=v===0?.05:v===1?.15:N?.6+.4*p:.6}else if(s<39){let A=s-33,v=F(S*1.3-A*.06)*l;if(v<=.02){r.k=.001;return}r.p.set(-.9*S+(.75+A*.3)*v,.15-A*.1*v,-.12-A*.06),r.q.setFromAxisAngle(C.set(0,0,1),-.1*A*v),i(r,1*v,1.35*v,.04),r.g=A%2?.15:.5}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let y=[{at:[-1.9,.7,.3],p:[[0,0,.9,.7,0,.08],[0,.02,.75,.5,0,.25],[.22,.12,.12,.12,Math.PI/4,1]]},{at:[1.8,.8,-.25],p:[[0,0,.8,1.05,0,.12],[0,.3,.5,.05,0,.3],[0,.16,.56,.04,0,.3],[.18,-.26,.2,.2,Math.PI/4,1],[.18,-.42,.06,.2,0,.9]]},{at:[-1.6,-.75,-.2],p:[[0,0,1,.75,0,.1],[0,.15,.9,.025,0,.4],[0,-.05,.9,.025,0,.4],[0,-.25,.9,.025,0,.4],[-.18,0,.025,.7,0,.4]]},{at:[1.7,-.65,.28],p:[[0,0,.75,1,0,.2],[0,.3,.5,.1,0,.8],[0,.12,.5,.04,0,.3]]}],a=[[[0,0,1,1.25,0,.15,.22],[-.46,0,.08,1.25,0,1,.24],[.05,.3,.55,.1,0,.8,.24]],[[0,0,1.2,.8,0,.12,.04],[-.3,.2,.72,.05,-.588,1,.06],[.3,.2,.72,.05,.588,1,.06],[0,-.22,.4,.08,0,.6,.06]],[[0,0,.85,1.1,0,.1,.04],[-.05,.3,.5,.05,0,.35,.06],[-.05,.15,.5,.05,0,.35,.06],[.12,-.22,.7,.08,.8,1,.1]]],_=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},g=(i,s,e,r,h,l,f,d)=>{let p=Math.cos(h),S=Math.sin(h);i.p.set(s+(f[0]*p-f[1]*S)*l,e+(f[0]*S+f[1]*p)*l,r+d),i.q.setFromAxisAngle(C.set(0,0,1),h+f[4])};return(i,s,e)=>{let r=s/11%1,h=1-q(F((r-.92)/.06)),l=q(F((r-.04)/.14)),f=q(F((r-.24)/.18)),d=q(F((r-.45)/.1)),p=q(F((r-.6)/.15));if(R.setFromEuler(lt.set(.12,.26+Math.sin(s*.2)*.15,0)),e.q.identity(),e.g=0,i<24){let S=Math.floor(i/6),A=y[S],v=A.p[i%6],w=l*(1-d)*h;if(!v||w<=.02){e.k=.001;return}let N=1-f,B=A.at[0]*N,X=.05+(A.at[1]-.05)*N+.06*S*f,tt=A.at[2]*N;g(e,B,X,S*.09*f,tt,w,v,i%6?.04:0),_(e,v[2]*w,v[3]*w,.04),e.g=v[5]}else if(i<35){let S=i-24,A=S<3?0:S<7?1:2,v=a[A][A===0?S:A===1?S-3:S-7],w=(A===0?d:p)*h;if(w<=.02){e.k=.001;return}let N=A===0?-1.7*p:A===1?0:1.7*p,B=A===0?.05:-.05+.1*(1-p);g(e,N,B,A?.25*(1-p):0,0,w,v,0),_(e,v[2]*w,v[3]*w,v[6]),e.g=v[5]}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=[1,4],a=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i},_=(g,i,s,e,r,h,l)=>{g.p.set((i+e)/2,(s+r)/2,l),g.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(r-s,e-i)),a(g,Math.hypot(e-i,r-s)+h,h,h)};return(g,i,s)=>{let e=i/11%1,r=1-q(F((e-.92)/.06)),h=F((e-.05)/.22),l=q(F((e-.3)/.14)),f=F((e-.7)/.18);if(R.setFromEuler(lt.set(.2,.3+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,r<=.02){s.k=.001;return}if(g<6){let d=-1.5+g*.6,p=y.includes(g);if(p&&l<=.01){s.k=.001;return}s.p.set(d,-.95+(p?1.2*(1-l):0),p?.6*(1-l):0),a(s,.56,.3,.5),s.g=p?1:.1}else if(g<8){let d=-1.5+y[g-6]*.6,p=F(h*3.6-y[g-6]*.6)*(1-l);if(p<=.02){s.k=.001;return}s.p.set(d,-.95,.27),a(s,.5,.25,.02),s.g=.4+.5*Math.abs(Math.sin(i*4))*p}else if(g===8)s.p.set(0,-.3,0),a(s,3.5,.95,.5),s.g=.07;else if(g===9)s.p.set(0,.1,.27),a(s,3.3,.12,.02),s.g=.6;else if(g===10){if(h<=0||h>=1){s.k=.001;return}s.p.set(-1.95+3.9*h,-.45,.32),a(s,.04,1.5,.04),s.g=1}else if(g<18){let d=g-11,p=d>>1,S=d%2,A=q(F((e-.5-p*.045)/.08));if(A<=.01){s.k=.001;return}let v=-1.2+p*.8;S?(s.p.set(v-.05,.55+.42*A-.12,.2),a(s,.36,.05,.02),s.g=1):(s.p.set(v,.18+.4*A,0),a(s,.62,.8*A,.4),s.g=.18)}else if(g<25){let d=Math.PI*(1-(g-18)/7),p=Math.PI*(1-(g-17)/7);_(s,2.55+Math.cos(d)*.5,0+Math.sin(d)*.5,2.55+Math.cos(p)*.5,Math.sin(p)*.5,.06,0),s.g=.25}else if(g===25){let d=f<=0?-1.3:-1.3+2.2*q(Math.min(1,f*1.4))-.35*Math.sin(Math.min(1,f)*Math.PI)*(f>.7?1:0),p=Math.PI/2-Math.min(1.3,Math.max(-1.3,d));_(s,2.55,0,2.55+Math.cos(p)*.42,Math.sin(p)*.42,.05,.05),s.g=1}else if(g===26)s.p.set(2.55,0,.05),a(s,.12,.12,.12),s.g=.8;else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let _=(g,i,s,e)=>{g.k=i,g.h=s/.3/i,g.d=e/.16/i};return(g,i,s)=>{let e=i/11%1,r=1-q(F((e-.93)/.05)),h=q(F((e-.1)/.1)),l=q(F((e-.3)/.1)),f=q(F((e-.45)/.1)),d=F((e-.58)/.14),p=q(F((e-.74)/.08)),S=e>.72&&e<.8?.5+.5*Math.sin(i*12):0;if(R.setFromEuler(lt.set(.12,.25+Math.sin(i*.2)*.15,0)),s.q.identity(),s.g=0,r<=.02){s.k=.001;return}if(g===0)s.p.set(-1.35,.95,.05),_(s,1.5,.5,.08),s.g=.3+.6*S;else if(g===1)s.p.set(-.9,.66,.05),s.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),_(s,.18,.18,.08),s.g=.3+.6*S;else if(g===2){if(h<=.01){s.k=.001;return}s.p.set(.45,-.25,0),_(s,2.1*h,1.3*h,.06),s.g=.06}else if(g<7){if(h<=.5){s.k=.001;return}let A=-.25+[.32,.02,.02,-.28][g-3];if(g===3)s.p.set(.45-.1,A,.05),_(s,1.5,.12,.04),s.g=.5+.5*p;else if(g===4){if(l>=.99){s.k=.001;return}s.p.set(.45-.1+1.8*l,A,.05+.3*l),_(s,1.5*(1-l)+.001,.12,.04),s.g=.1}else if(g===5){if(l<=.01){s.k=.001;return}s.p.set(.45-.1-1.2*(1-l),A,.05),_(s,1.5*l,.12,.04),s.g=.6+.4*p}else{let v=.2+1.1*f;s.p.set(.45-.85+v/2,A,.05),_(s,v,f>.01?.12:.03,.04),s.g=f>.01?.6+.4*p:.15}}else if(g<19){let A=g-7,v=Math.PI/2-A/12*Math.PI*2,w=Math.PI/2-(A+.8)/12*Math.PI*2,N=.42,B=d*12>A?1:0;s.p.set(2.25+Math.cos((v+w)/2)*N,.95+Math.sin((v+w)/2)*N,0),s.q.setFromAxisAngle(C.set(0,0,1),(v+w)/2+Math.PI/2),_(s,.18,.07,.07),s.g=.15+.85*B}else{s.k=.001;return}s.p.applyQuaternion(R),s.q.premultiply(R)}})(),(()=>{let g=[[0,.28,1.1,.12],[-.27,0,.5,.32],[.27,0,.5,.32],[0,-.28,1.1,.1]],i=new Pe().setFromAxisAngle(new ct(0,0,1),Math.PI/4),s=(r,h,l,f)=>{r.k=h,r.h=l/.3/h,r.d=f/.16/h},e=(r,h,l,f,d,p,S)=>{r.p.set((h+f)/2,(l+d)/2,S),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-l,f-h)),s(r,Math.hypot(f-h,d-l)+p,p,p)};return(r,h,l)=>{let f=h/12%1,d=1-q(F((f-.93)/.05)),p=F((f-.04)/.16),S=q(F((f-.48)/.06)),A=q(F((f-.6)/.1)),v=f>.74?.55+.45*Math.sin(h*2.5):0;if(R.setFromEuler(lt.set(.15,.28+Math.sin(h*.2)*.15,0)),l.q.identity(),l.g=0,d<=.02){l.k=.001;return}if(r<8){let w=r>=4,N=w?1.55:-1.55,B=r%4;B===0?(l.p.set(N,-.4,0),s(l,.9,1.3,.7),l.g=w?.08:.08*(1-.6*A)):B<3?(l.p.set(N,-.4+(B===1?.25:-.05),.36),s(l,.7,.06,.02),l.g=.25):(l.p.set(N+.3,-.85,.36),s(l,.1,.1,.04),l.g=w?f>.6?.4+.6*Math.max(A,v):.15:.8*(1-A)+.1)}else if(r<13){let w=r-8,N=1-.7*A;if(w===0)l.p.set(-1.55,.95,-.03),s(l,1.25,.82,.05),l.g=.05;else{let B=g[w-1],X=p*4>w-1?1:0;l.p.set(-1.55+B[0],.95+B[1],.03),s(l,B[2],B[3],.04),l.g=(.15+.35*X)*N}}else if(r<18){let w=r-13;if(w===0){let N=q(F((f-.2)/.05));if(N<=.01){l.k=.001;return}l.p.set(1.55,.95,-.03),s(l,1.25*N,.82*N,.05),l.g=.05+.1*S}else{let N=g[w-1],B=q(F((f-.22-(w-1)*.055)/.09));if(B<=.01){l.k=.001;return}l.p.set(-1.55+N[0]+(1.55- -1.55)*B,.95+N[1]+Math.sin(B*Math.PI)*.75,.03+Math.sin(B*Math.PI)*.3),s(l,N[2],N[3],.04),l.g=.5+.4*S}}else if(r===18){if(p<=0||p>=1){l.k=.001;return}l.p.set(-1.55,.95+.4-.8*p,.1),s(l,1.3,.03,.03),l.g=1}else if(r<27){let w=r-19;if(!(f>.2&&f<.5?1:0)){l.k=.001;return}let B=(w+.5)/8,X=-1.55+(1.55- -1.55)*(B-.03),tt=-1.55+(1.55- -1.55)*(B+.03),st=rt=>.95+.6+Math.sin(rt*Math.PI)*.75;e(l,X,st(B-.03),tt,st(B+.03),.04,0),l.g=.7}else if(r<29){if(S<=.01||f>.6){l.k=.001;return}let w=.18*S,N=1.55+.75,B=.95+.45;r===27?e(l,N-w,B,N-w*.3,B-w*.8,.06,.2):e(l,N-w*.3,B-w*.8,N+w*1.2,B+w,.06,.2),l.g=1}else if(r===29)l.p.set(0,-.5,0),s(l,.07,1.1,.07),l.g=.2;else if(r<32){let w=Math.PI*(1-A),N=r===31,B=N?.86:.42;l.p.set(Math.cos(w)*B,.05,-Math.sin(w)*B),l.q.setFromAxisAngle($.set(0,1,0),w),N?(l.q.multiply(i),s(l,.2,.2,.06)):s(l,.8,.24,.06),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let y=[.66,.22,-.22,-.66],a=(_,g,i,s)=>{_.k=g,_.h=i/.3/g,_.d=s/.16/g};return(_,g,i)=>{let s=g/13%1,e=1-q(F((s-.93)/.05)),r=s>.86&&s<.93?Math.sin((s-.86)/.07*Math.PI):0;if(R.setFromEuler(lt.set(.12,Math.sin(g*.2)*.16,0)),i.q.identity(),i.g=0,e<=.02){i.k=.001;return}if(_===0)i.p.set(0,0,-.05),a(i,3.9,2.1,.05),i.g=.05+.25*r;else if(_===1){let h=q(F((s-.1)/.05));if(h<=.01){i.k=.001;return}i.p.set(-1.78,y[1],.03),i.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),a(i,.13*h,.13*h,.05),i.g=.9}else if(_<30){let h=Math.floor((_-2)/7),l=(_-2)%7,f=y[h];if(l===0){let d=q(F((s-.04-h*.04)/.06));if(d<=.01){i.k=.001;return}let p=1.1*d;i.p.set(-1.6+p/2,f,.02),a(i,p,.12,.04),i.g=.3+.3*r}else if(l===1){let d=q(F((s-.24-h*.04)/.06));if(d<=.01){i.k=.001;return}let p=F((s-.42-h*.02)/.18);i.p.set(.05,f,.02),a(i,.46*d,.32*d,.12),i.g=.25+.55*p+.2*r}else if(l===2){let d=.42+h*.02;if(s<d||s>.6){i.k=.001;return}let p=(s-d)/.06%1,S=q(p);i.p.set(-.45+.45*S,f,.1),a(i,.2*(1-.6*S),.13*(1-.6*S),.03),i.g=.8}else{let d=.62+h*.06+(l===3?0:l===6?.03:.015),p=q(F((s-d)/.04));if(p<=.01){i.k=.001;return}l===3?(i.p.set(.75,f,.02),a(i,.16*p,.3*p,.05),i.g=.35+.45*p):l===4?(i.p.set(1.4,f+.04,.02),a(i,.5*p,.28*p,.03),i.g=.35+.45*p):l===5?(i.p.set(1.4,f-.13,.08),a(i,.58*p,.035,.18),i.g=.2):(i.p.set(.75,f-.02,.07),a(i,.08*p,.09*p,.03),i.g=1)}}else{i.k=.001;return}i.p.applyQuaternion(R),i.q.premultiply(R)}})(),(()=>{let e=[[-1.5,.67],[-.5,.67],[.5,-.33000000000000007],[1.45,-.33000000000000007]],r=e.slice(1).map((p,S)=>Math.hypot(p[0]-e[S][0],p[1]-e[S][1])),h=r.reduce((p,S)=>p+S,0),l=p=>{let S=p*h;for(let A=0;A<3;A++){if(S<=r[A]||A===2){let v=Math.min(1,S/r[A]);return[e[A][0]+(e[A+1][0]-e[A][0])*v,e[A][1]+(e[A+1][1]-e[A][1])*v]}S-=r[A]}},f=(p,S,A,v)=>{p.k=S,p.h=A/.3/S,p.d=v/.16/S},d=(p,S,A,v,w,N,B)=>{p.p.set((S+v)/2,(A+w)/2,B),p.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(w-A,v-S)),f(p,Math.hypot(v-S,w-A)+N,N,N)};return(p,S,A)=>{let v=S/12%1,w=1-q(F((v-.93)/.05)),N=F((v-.04)/.16),B=q(F((v-.48)/.04)),X=q(F((v-.52)/.18)),tt=F((v-.7)/.03),st=rt=>q(F((v-rt)/.05));if(R.setFromEuler(lt.set(.15,Math.sin(S*.2)*.16,0)),A.q.identity(),A.g=0,w<=.02){A.k=.001;return}if(p===0)A.p.set(-1.5,.45,0),f(A,.75,.12,.5),A.g=.12*(1-.5*X);else if(p===1)d(A,-1.5+.35,.45,-.5,.45,.09,0),A.g=.5-.3*X;else if(p===2){let rt=l(X);A.p.set(rt[0],rt[1],.05),f(A,.48,.3,.36),A.g=.75+.25*tt}else if(p===3){if(N<=0||N>=1){A.k=.001;return}A.p.set(-1.5-.3+.6*N,.45+.2,.25),f(A,.05,.6,.05),A.g=1}else if(p===4)A.p.set(-.5,.45+.06,.28),f(A,.18,.08,.08),A.g=.2;else if(p===5){let rt=Math.PI/2+.5-1*B;d(A,-.5,.45+.08,-.5+Math.cos(rt)*.3,.45+.08+Math.sin(rt)*.3,.045,.28),A.g=.4+.6*B}else if(p===6||p===7){let rt=st(p===6?.22:.28);if(rt<=.01){A.k=.001;return}let dt=p===6?-.5:.5,St=p===6?.45:-.55,Nt=p===6?.5:1.45-.35;d(A,dt,St,dt+(Nt-dt)*rt,St+(-.55-St)*rt,.09,0),A.g=.3+.5*tt}else if(p<14){let rt=p-8,dt=st(.22+rt*.022);if(dt<=.01){A.k=.001;return}let St=rt<4?[-.5+(.5- -.5)*(rt+.6)/4,.45+(-.55-.45)*(rt+.6)/4]:[.5+(1.45-.35-.5)*(rt-3.4)/2,-.55],Nt=rt<4?Math.atan2(-.55-.45,.5- -.5)+Math.PI/2:Math.PI/2;A.p.set(St[0],St[1],0),A.q.setFromAxisAngle(C.set(0,0,1),Nt),f(A,.3*dt,.07,.07),A.g=.25}else if(p<18){let rt=st(p===14?.34:p===17?.42:.38);if(rt<=.01){A.k=.001;return}p===14?(A.p.set(1.45,-.55,0),f(A,.75*rt,.12,.5)):p<17?(A.p.set(1.45+(p===15?-.3:.3),-.55+.06+.25*rt,-.18),f(A,.08,.5*rt,.08)):(A.p.set(1.45,-.55+.58,-.05),f(A,.85*rt,.07,.45)),A.g=.12+.2*tt}else if(p<24){let rt=p-18,dt=st(.72+rt*.012);if(dt<=.01){A.k=.001;return}let St=Math.PI*(.15+.7*rt/5),Nt=Math.floor((v-.74)/.025)%6===rt&&v>.74;A.p.set(1.45+Math.cos(St)*.75,-.55+.15+Math.sin(St)*.75,0),f(A,.12*dt,.12*dt,.12),A.g=Nt?1:.3}else{A.k=.001;return}A.p.applyQuaternion(R),A.q.premultiply(R)}})(),(()=>{let y=[[-1.1,.45],[0,.45],[1.1,.45],[-1.1,-.45],[0,-.45],[1.1,-.45]],a=[0,1,3,4],_={1:[-.55,-1.35],3:[.55,-1.35]},g=[[-1.7,.98,.6,.98],[.6,.98,.6,-.98],[.6,-.98,-1.7,-.98],[-1.7,-.98,-1.7,.98]],i=(r,h,l,f)=>{r.k=h,r.h=l/.3/h,r.d=f/.16/h},s=(r,h,l,f,d,p,S)=>{r.p.set((h+f)/2,(l+d)/2,S),r.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(d-l,f-h)),i(r,Math.hypot(f-h,d-l)+p,p,p)},e=(r,h,l)=>q(F((r-h)/(l-h)));return(r,h,l)=>{let f=h/13%1,d=1-q(F((f-.93)/.05)),p=e(f,.46,.55),S=e(f,.62,.71),A=F((f-.7)/.03),v=F((f-.2)/.22),w=F((f-.77)/.1);if(R.setFromEuler(lt.set(.15,Math.sin(h*.2)*.16,0)),l.q.identity(),l.g=0,d<=.02){l.k=.001;return}if(r===0)l.p.set(0,0,-.12),i(l,3.5,2.2,.06),l.g=.05;else if(r<25){let N=Math.floor((r-1)/4),B=(r-1)%4,X=a.includes(N),tt=_[N],st=a.indexOf(N),rt=tt&&v*4>st+.5&&f<.7,dt=y[N][0],St=y[N][1],Nt=1;if(tt){let ae=p*(1-S);dt+=(tt[0]-dt)*ae,St+=(tt[1]-St)*ae,Nt=1-.2*ae}let jt=rt?.16:0,Gt=tt?.35*p*(1-S):0,oe=X?f>.04?.35:.2:.1,Se=tt&&A>0?1:0;if(B===0)l.p.set(dt,St-.1*Nt,Gt),i(l,.42*Nt,.34*Nt,.2),l.g=rt?.75:Se?.95:oe;else{let ae=dt-.13*Nt,Me=dt+.13*Nt,Ue=St+.07*Nt,Vt=St+.27*Nt+jt;if(B===1)s(l,ae,Ue+jt,ae,Vt,.06*Nt,Gt);else if(B===2){if(rt){l.k=.001;return}s(l,Me,Ue,Me,Vt,.06*Nt,Gt)}else s(l,ae,Vt,Me,Vt,.06*Nt,Gt);l.g=Se?1:oe+.1}}else if(r<29){let N=g[r-25],B=e(f,.04+(r-25)*.03,.08+(r-25)*.03);if(B<=.01){l.k=.001;return}s(l,N[0],N[1],N[0]+(N[2]-N[0])*B,N[1]+(N[3]-N[1])*B,.04,.05),l.g=.9}else if(r===29){let N=v>0&&v<1?v:w>0&&w<1?w:-1;if(N<0){l.k=.001;return}let B=Math.min(3,Math.floor(N*4)),X=y[a[B]],tt=N*4%1;l.p.set(X[0]+.32,X[1]+.1+.08*Math.sin(tt*Math.PI),.4),i(l,.1,.1,.1),l.g=1}else if(r===30){let N=p*(1-S);if(N<=.01){l.k=.001;return}l.p.set(0,-1.42,.2),i(l,2.3*N,.62,.05),l.g=.12}else if(r<33){let N=e(f,.88,.9);if(N<=.01){l.k=.001;return}let B=.95,X=1.15,tt=.16*N;r===31?s(l,B-tt,X,B-tt*.3,X-tt*.8,.07,.2):s(l,B-tt*.3,X-tt*.8,B+tt*1.2,X+tt,.07,.2),l.g=1}else{l.k=.001;return}l.p.applyQuaternion(R),l.q.premultiply(R)}})(),(()=>{let g=[1,4],i=[228,246,264,282,300,318].map(h=>h*Math.PI/180),s=140*Math.PI/180,e=(h,l,f,d)=>{h.k=l,h.h=f/.3/l,h.d=d/.16/l},r=(h,l,f)=>q(F((h-l)/(f-l)));return(h,l,f)=>{let d=l/12%1,p=1-q(F((d-.93)/.05)),S=d>.66&&d<.88?.55*Math.sin((d-.66)/.22*Math.PI):0,A=d>.86&&d<.93?Math.sin((d-.86)/.07*Math.PI):0,v=(w,N,B,X)=>{let tt=Math.cos(S),st=Math.sin(S),rt=w-0,dt=N-.5;f.p.set(0+rt*tt-dt*st,.5+rt*st+dt*tt,X),f.q.setFromAxisAngle(C.set(0,0,1),B+S)};if(R.setFromEuler(lt.set(.15,Math.sin(l*.2)*.18,0)),f.q.identity(),f.g=0,p<=.02){f.k=.001;return}if(h<16){let w=r(d,.02+h*.004,.06+h*.004);if(w<=.01){f.k=.001;return}let N=(h+.5)/16*Math.PI*2;v(0+Math.cos(N)*.5,.5+Math.sin(N)*.5,N+Math.PI/2,0),e(f,.23*w,.06,.06),f.g=.3+.5*A}else if(h<34){let w=Math.floor((h-16)/3),N=(h-16)%3,B=i[w],X=g.includes(w),tt=X?1.15:.8,st=r(d,.1+w*.04,.17+w*.04);if(st<=.01){f.k=.001;return}let rt=Math.cos(B),dt=Math.sin(B),St=.6*(1-st),Nt=0+rt*(.5+St),jt=.5+dt*(.5+St),Gt=X?r(d,.36,.4):r(d,.44+w*.015,.48+w*.015),oe=Math.floor((d-.68)/.03),Se=d>.68&&d<.86&&oe===w;if(N===0){let ae=X?.3:.23;v(Nt+rt*.17,jt+dt*.17,B+Math.PI/4,.02),e(f,ae,ae,.08),f.g=.2+.8*Gt+.3*A}else if(N===1){let ae=(.27+tt)/2;v(Nt+rt*ae,jt+dt*ae,B,.02),e(f,tt-.27,.075,.075),f.g=Se?1:.25+.2*A}else{let ae=tt-.12;v(Nt+rt*ae-dt*.08,jt+dt*ae+rt*.08,B,.02),e(f,.12,.15,.075),f.g=Se?1:.25+.2*A}}else if(h<36){let w=r(d,.06,.1),N=r(d,.58,.64);if(w<=.01){f.k=.001;return}let B=Math.cos(s),X=Math.sin(s),tt=.5+.12+.12*(1-N);if(h===34)v(0+B*tt,.5+X*tt,s,.01),e(f,.22,.05,.05),f.g=.2+.7*N;else{let st=tt+.32;v(0+B*st,.5+X*st,s,.01),e(f,.46*w,.3*w,.05),f.g=.12+.88*N+.2*A}}else{f.k=.001;return}f.p.applyQuaternion(R),f.q.premultiply(R)}})(),(()=>{let y=[-.62,0,.62],a=[0,1],_=1,g=1.18,i=.62,s=(d,p,S,A)=>{d.k=p,d.h=S/.3/p,d.d=A/.16/p},e=(d,p,S,A,v,w,N)=>{d.p.set((p+A)/2,(S+v)/2,N),d.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(v-S,A-p)),s(d,Math.hypot(A-p,v-S)+w,w,w)},r=(d,p,S)=>q(F((d-p)/(S-p))),h=(d,p,S,A,v)=>e(d,p[0],p[1],p[0]+(p[2]-p[0])*S,p[1]+(p[3]-p[1])*S,A,v),l=[[-.97,.97,.35,.97],[.35,.97,.35,.27],[.35,.27,-.97,.27],[-.97,.27,-.97,.97]],f=[[-g,g,g,g],[g,g,g,-g],[g,-g,-g,-g],[-g,-g,-g,g]];return(d,p,S)=>{let A=p/12%1,v=1-q(F((A-.93)/.05)),w=r(A,.5,.6),N=r(A,.2,.3)*(1-r(A,.62,.67)),B=r(A,.66,.7),X=.5+.5*Math.sin(p*17);if(R.setFromEuler(lt.set(.15,Math.sin(p*.2)*.18,0)),S.q.identity(),S.g=0,v<=.02){S.k=.001;return}if(d<9){let tt=y[d%3],st=y[2-Math.floor(d/3)],rt=a.includes(d);if(S.p.set(tt,st,0),rt){let dt=r(A,.04+d*.05,.08+d*.05)*(1-(w>.5?1:0));S.q.setFromAxisAngle($.set(0,1,0),Math.PI*w),S.g=dt>.01?.12*X*(A<.3?1:.3):w>.5?.6+.4*(1-r(A,.62,.75)):.6}else d===4?S.g=A>.16&&A<.27?.15+.45*X:.6:S.g=.6;s(S,.5,.5,.14)}else if(d<14){let tt=[[-_,_,_,_],[_,_,_,-_],[_,-_,-_,-_],[-_,-_,-_,i-.2],[-_,i+.2,-_,_]][d-9];h(S,tt,1,.08,0),S.g=.2+.3*B}else if(d<18){if(N<=.01){S.k=.001;return}h(S,l[d-14],N,.09,.14),S.g=1}else if(d===18){let tt=r(A,.34,.46);if(tt<=.01||A>.5){S.k=.001;return}S.p.set(-.3+(-_+.3)*tt,i,.3),s(S,.15,.15,.15),S.g=1}else if(d===19){let tt=r(A,.44,.48);if(tt<=.01){S.k=.001;return}let st=A<.66?.5+.5*Math.sin(p*8):1;S.p.set(-_,i,.02),s(S,.07,.4*Math.max(tt,.15),.07+.05*B),S.g=.4+.6*st,B<.01&&(S.h*=.6)}else if(d<24){let tt=r(A,.68+(d-20)*.02,.72+(d-20)*.02);if(tt<=.01){S.k=.001;return}h(S,f[d-20],tt,.08,-.05),S.g=.9}else if(d===24){if(A<.77){S.k=.001;return}let tt=(A-.77)/.15*4%4,st=Math.floor(tt),rt=f[st],dt=tt-st;S.p.set(rt[0]+(rt[2]-rt[0])*dt,rt[1]+(rt[3]-rt[1])*dt,.05),s(S,.17,.17,.17),S.g=1}else{S.k=.001;return}S.p.applyQuaternion(R),S.q.premultiply(R)}})(),(()=>{let y=[2,5],a=[[-1.4,.7,.25],[.2,.95,-.18],[1.3,.55,.12],[-.9,-.55,-.2],[.45,-.25,.3],[1.45,-.7,-.1]],_=[[-.75,.4],[0,.4],[.75,.4],[-.75,-.15],[0,-.15],[.75,-.15]],g={2:[-1.05,.42],5:[-1.05,-.05],0:[0,.42],1:[0,-.05],3:[1.05,.42],4:[1.05,-.05]},i=(e,r,h,l)=>{e.k=r,e.h=h/.3/r,e.d=l/.16/r},s=(e,r,h)=>q(F((e-r)/(h-r)));return(e,r,h)=>{let l=r/12%1,f=1-q(F((l-.93)/.05)),d=s(l,.28,.38),p=s(l,.42,.5),S=s(l,.54,.6);if(R.setFromEuler(lt.set(.12,Math.sin(r*.2)*.18,0)),h.q.identity(),h.g=0,f<=.02){h.k=.001;return}if(e<12){let A=e%6,v=e>=6,w=s(l,.04+A*.03,.08+A*.03);if(w<=.01){h.k=.001;return}let N=y.includes(A),B=s(l,.6+A*.015,.7+A*.015),X=a[A][0]+(_[A][0]-a[A][0])*d,tt=a[A][1]+(_[A][1]-a[A][1])*d;X+=(g[A][0]-X)*B,tt+=(g[A][1]-tt)*B;let st=N?.25*p*(1-B):0,rt=a[A][2]*(1-d);h.q.setFromAxisAngle(C.set(0,0,1),rt),v?(h.p.set(X-.02,tt+.04,st+.04),i(h,.28*w,.04,.02),h.g=N&&p>.5?.3:.6):(h.p.set(X,tt,st),i(h,.46*w,.36*w,.05),h.g=N?.25+.75*p:.25)}else if(e<14){let A=y[e-12],v=s(l,.6+A*.015,.7+A*.015);if(p<=.01){h.k=.001;return}let w=_[A][0]+(g[A][0]-_[A][0])*v,N=_[A][1]+(g[A][1]-_[A][1])*v;h.p.set(w,N+.14,.12+.25*(1-v)),i(h,.09*p,.09*p,.09),h.g=1}else if(e<20){if(S<=.01){h.k=.001;return}let A=(e-14)%3,v=e>=17,w=[-1.05,0,1.05][A];v?(h.p.set(w,.82,-.02),i(h,.6*S,.09,.05),h.g=A===0?.9:.35):(h.p.set(w,.18,-.1),i(h,.78,1.45*S,.03),h.g=.05)}else{h.k=.001;return}h.p.applyQuaternion(R),h.q.premultiply(R)}})(),(()=>{let y=[.72,.26,-.2,-.66],a=-.95,_=.95,g=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},i=(s,e,r)=>q(F((s-e)/(r-e)));return(s,e,r)=>{let h=e/12%1,l=1-q(F((h-.93)/.05)),f=i(h,.22,.28),d=i(h,.66,.84),p=i(h,.7,.75),S=i(h,.76,.82);if(R.setFromEuler(lt.set(.12,Math.sin(e*.2)*.18,0)),r.q.identity(),r.g=0,l<=.02){r.k=.001;return}if(s<8){let A=s%4,v=s>=4,w=i(h,.04+A*.04,.09+A*.04);if(w<=.01){r.k=.001;return}let N=y[A],B=a-.4*(1-w);v?(r.p.set(B-.43,N-.14,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),g(r,.11,.11,.08)):(r.p.set(B,N,0),g(r,.95,.3,.08)),r.g=.3}else if(s<20){let A=(s-8)%4,v=Math.floor((s-8)/4),w=i(h,.38+A*.06,.44+A*.06);if(w<=.01){r.k=.001;return}let N=y[A],B=_-.6*(1-w),X=.95,tt=.4+.6*w;A===2&&(X=.95-.45*p+.25*S,tt=tt*(1-.7*p+.7*S)),v===0?(r.p.set(B+(.95-X)/2,N,0),g(r,X,.3,.08),r.g=tt):v===1?(r.p.set(B+.43,N-.14,0),r.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),g(r,.11,.11,.08),r.g=tt):(r.p.set(0,N,-.02),g(r,.9*w,.04,.04),r.g=.5)}else if(s===20){if(f<=.01){r.k=.001;return}r.p.set(0,1.2,0),g(r,1.1*f,.26,.08),r.g=.12}else if(s<24){let A=s-21,v=i(h,.28+A*.025,.31+A*.025);if(f<=.01){r.k=.001;return}r.p.set(-.3+A*.3,1.2,.06),g(r,.1,.1,.06),r.g=.15+.85*v}else if(s===24){let A=i(h,.62,.66);if(A<=.01){r.k=.001;return}r.p.set(0,-1.15,0),g(r,1.6*A,.05,.05),r.g=.3}else if(s===25){let A=i(h,.64,.67);if(A<=.01){r.k=.001;return}r.p.set(-.75+1.5*d,-1.15,.04),g(r,.16*A,.16*A,.12),r.g=1}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.05,.2)*(1-_(r,.84,.92)),f=_(r,.55,.64),d=_(r,.62,.72);if(i<25){let p=Math.floor(i/5),S=i%5,A=-(p-2)*.3*l,v=0,w=-.9,N=p*.02,B=1;if(p===2&&(w-=1.4*f,B=1-f,N=.1),B<=.02){e.k=.001;return}let X=v+Math.sin(-A)*.95,tt=w+Math.cos(A)*.95,st=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][S];g(e,X,tt,A,st[0],st[1],N+(S?.05:0)),y(e,st[2],st[3],st[4]);let rt=p===2&&r>.22&&r<.56?.5+.5*Math.sin(s*9):0;e.g=S===0?.08:S===4?p===2?.2+.8*rt:.3:.45}else if(i<30){if(d<=.01){e.k=.001;return}let p=i-25,S=.05+1.3*(1-d),A=[[0,0,1,.64,.08],[-.28,.06,.22,.26,.03],[.17,.13,.42,.05,.02],[.17,-.01,.42,.05,.02],[0,-.24,.86,.07,.02]][p];g(e,0,S,0,A[0],A[1],.12+(p?.05:0)),y(e,A[2],A[3],A[4]),e.g=p===0?.12:p===4?1:.55}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/9%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<7){let l=-1.65+i*.5,f=i<4?1.05*_(r,.2+i*.07,.27+i*.07):0,d=l+.07,p=Math.cos(-f),S=Math.sin(-f),A=-.07,v=.42;e.p.set(d+A*p-v*S,-.5+A*S+v*p,0),e.q.setFromAxisAngle(C.set(0,0,1),-f),y(e,.14,.84,.36),e.g=i<4?.12:.3+.2*_(r,.5,.6),i===3&&(e.k*=1)}else if(i===7){let l=_(r,.24,.34);if(l<=.01){e.k=.001;return}e.p.set(.25,-.5+.28*l,0),y(e,.22,.56*l,.42),e.g=1}else if(i===8)e.p.set(0,-.53,0),y(e,3.7,.04,.5),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.2,-.4,.4,1.2],f=Math.floor(r*4.4)%4;if(i===0)e.p.set(0,.95,0),y(e,3.2,.07,.07),e.g=.3;else if(i<21){let d=(i-1)%4,p=Math.floor((i-1)/4),S=.12*Math.sin(s*1.2+d*1.3),A=l[d],v=.95,w=A+Math.sin(S)*.62,N=v-Math.cos(S)*.62,B=f===d?1:0;if(p===0)a(e,A,v,A+Math.sin(S)*.25,v-Math.cos(S)*.25,.03,0),e.g=.3;else if(p===1)g(e,w,N,S,0,0,0),y(e,.62,.78,.05),e.g=.07;else{let X=[[[0,0,.4,.26],[-.1,0,.1,.12],[.08,.04,.14,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[0,-.04,.2,.04]],[[0,0,.3,.42],[0,.08,.2,.04],[.07,-.12,.1,.1]],[[0,.03,.44,.16],[-.12,-.08,.1,.1],[.12,-.08,.1,.1]]][d][p-2];g(e,w,N,S+(d===2&&p===4?Math.PI/4:0),X[0],X[1],.05),y(e,X[2],X[3],.05),e.g=p===2?.2+.8*B:.4+.6*B}}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=-1.5,f=.2,d=.4,p=-.35,S=1.4,A=.6,v=_(r,.12,.26),w=_(r,.44,.56),N=_(r,.56,.66),B=_(r,.72,.76),X=r>.1&&r<.2||r>.42&&r<.52;if(i===0)e.p.set(l,f+.1,0),y(e,.36,.4,.3),e.g=X?.9:.3;else if(i===1)e.p.set(l,f-.12,0),y(e,.56,.07,.36),e.g=.3;else if(i===2)e.p.set(l+(X?.06*Math.sin(s*30):0),f-.2,.05),y(e,.09,.09,.09),e.g=.6;else if(i<7){let tt=i>=5,st=tt?S:d,rt=tt?A:p,dt=i%2===0,St=tt?_(r,.64,.68):r>.26&&r<.4?.15:B;e.p.set(st,dt?rt+.42:rt,0),y(e,dt?.24:.36,dt?.24:.56,.24),e.g=.2+.8*St}else if(i<10){let tt=i===7?v:i===8?w:N;if(tt<=.01||tt>=.99){e.k=.001;return}let st=i===9?d:l,rt=i===9?p+.4:f,dt=i===9?S:d,St=i===9?A+.2:p+.3;e.p.set(st+(dt-st)*tt,rt+(St-rt)*tt+.3*Math.sin(tt*Math.PI),.15),y(e,.12,.12,.12),e.g=1}else if(i<18){if(!X){e.k=.001;return}let tt=(i-10)/8*Math.PI*2,st=.45+.35*(s*1.5%1);e.p.set(l+Math.cos(tt)*st,f+Math.sin(tt)*st,0),e.q.setFromAxisAngle(C.set(0,0,1),tt+Math.PI/2),y(e,.14,.04,.04),e.g=.7}else if(i<20){if(B<=.01){e.k=.001;return}let tt=d+.55,st=p+.75,rt=.15*B;i===18?a(e,tt-rt,st,tt-rt*.3,st-rt*.8,.06,.1):a(e,tt-rt*.3,st-rt*.8,tt+rt*1.2,st+rt,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.75,0,-.75],f=[.7,.44,.18,-.08,-.34,-.6],d=[3,0,5,1,4,2];if(i<3)e.p.set(-1.6,l[i],0),y(e,.5,.5,.3),e.g=.15+.3*(r>.1&&r<.45&&Math.floor(r*20)%3===i?1:0);else if(i===3)e.p.set(.6,.05,-.05),y(e,1.75,1.85,.05),e.g=.05;else if(i<10){let p=i-4,S=_(r,.1+p*.05,.18+p*.05),A=_(r,.5,.64);if(S<=.01){e.k=.001;return}let v=d.indexOf(p),w=f[p],N=f[v],B=w+(N-w)*A,X=-1.6,tt=l[p%3];e.p.set(X+(.6-X)*S,tt+(B-tt)*S,.04+.2*Math.sin(S*Math.PI)),y(e,1.45*(.4+.6*S),.17,.05),e.g=v===0&&A>.5?1:.3}else if(i<13)e.p.set(-1.6+.12*(i-11),l[i-10]+.1,.17),y(e,.08,.08,.04),e.g=.6;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=new Pe,a=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},_=(s,e,r,h,l,f,d)=>{s.p.set((e+h)/2,(r+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),a(s,Math.hypot(h-e,l-r)+f,f,f)},g=(s,e,r)=>q(F((s-e)/(r-e))),i=(s,e,r,h,l,f,d)=>{let p=Math.cos(h),S=Math.sin(h);s.p.set(e+l*p-f*S,r+l*S+f*p,d),s.q.setFromAxisAngle(C.set(0,0,1),h)};return(s,e,r)=>{let h=e/12%1,l=1-q(F((h-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(e*.2)*.18,0)),r.q.identity(),r.g=0,l<=.02){r.k=.001;return}let f=[.75,.45,.15,-.15,-.45,-.75],d=[[-1.6,1.1],[1.5,1],[-1.4,-1],[1.6,-.9],[-.2,1.3],[.2,-1.3]];if(s<12){let p=s%6,S=s>=6,A=g(h,.04+p*.03,.14+p*.03);if(A<=.01){r.k=.001;return}let v=S?-.95:0,w=d[p][0]+(v-d[p][0])*A,N=d[p][1]+(f[p]-d[p][1])*A;if(r.p.set(w,N,0),r.q.setFromAxisAngle(C.set(0,0,1),(1-A)*(p%2?.6:-.6)),S){let B=p===2?g(h,.72,.8):0;r.q.multiply(y.setFromAxisAngle(z.set(1,0,0),Math.PI*B)),a(r,.42,.22,.06),r.g=B>.5?1:.35}else a(r,1.3,.22,.05),r.g=.12}else if(s<18){let p=s-12,S=g(h,.3+p*.025,.34+p*.025);if(S<=.01){r.k=.001;return}r.p.set(.9,f[p],.05),a(r,.16*S,.16*S,.16),r.g=.5}else if(s<20){let p=g(h,.5,.56),S=h>.56&&h<.68;if(p<=.01){r.k=.001;return}r.p.set(1.55+(S?.04*Math.sin(e*28):0),s===18?.95:.76,0),a(r,s===18?.3*p:.44*p,s===18?.32:.06,.26),r.g=.3+.7*(S||h>.68?1:0)}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r>.2&&r<.26?1-(r-.2)/.06:0,f=_(r,.24,.3);if(i<6)i===0?(e.p.set(-1.35,0,0),y(e,.95,1.3,.04),e.g=.14):(e.p.set(-1.4+(i===1?0:.06),.42-(i-1)*.2,.03),y(e,i===1?.5:.7,.06,.02),e.g=.5);else if(i===6)e.p.set(.2,0,0),y(e,.82,1.5,.1),e.g=.1;else if(i===7)e.p.set(.2,.02,.06),y(e,.68,1.28,.02),e.g=.05+l;else if(i===8){if(f<=.01){e.k=.001;return}e.p.set(.2,.05,.08),y(e,.42*f,.58*f,.02),e.g=.35}else if(i<12){let d=i-9,p=_(r,.36+d*.08,.44+d*.08);if(p<=.01){e.k=.001;return}e.p.set(.2+(1.4-.2)*p,.05+(.5-d*.48-.05)*p,.1+.3*Math.sin(p*Math.PI)),y(e,.75*p,.26,.06),e.g=.6+.4*p}else if(i<14){let d=_(r,.66,.7);if(d<=.01){e.k=.001;return}let p=1.95,S=.95,A=.15*d;i===12?a(e,p-A,S,p-A*.3,S-A*.8,.06,.1):a(e,p-A*.3,S-A*.8,p+A*1.2,S+A,.06,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/12%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<18){let l=Math.floor(i/6),f=i%6,d=Math.floor(s*7+i*5.3)%9===0;e.p.set(-1.75+f*.32+l*.08,-.45-l*.3,d?-.05:.02),y(e,.26,.24,.12),e.g=d?.55:.12}else if(i===18)e.p.set(-1,-.75,-.08),y(e,2.1,1.05,.06),e.g=.05;else if(i<28){let l=i-19,f=r*3%1;if(l===8){let p=q(F(f/.6));e.p.set(1+.9*p,-.7+8*.09+(-0-8*.09)*p+.4*Math.sin(p*Math.PI),0),y(e,.8,.05,.6),e.g=.3}else e.p.set(1,-.7+l*.09,0),y(e,.8,.05,.6),e.g=.12+.02*l}else if(i<31)e.p.set(1.9,-.7+(i-28)*.09,0),y(e,.8,.05,.6),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.8,.55],[.8,.55],[-.8,-.65],[.8,-.65]],f=Math.floor(r*4.4)%4,d=[[.8,1],[.42,1.15],[.8,1],[.8,1]];if(i<4)e.p.set(l[i][0],l[i][1],0),y(e,d[i][0],d[i][1],.04),e.g=.1;else if(i<16){let p=(i-4)%4,S=Math.floor((i-4)/4),A=f===p&&S===1,v=d[p][0]*.7;p===3&&S===2?(e.p.set(l[p][0]+.18,l[p][1]-.3,.04),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),y(e,.16,.16,.05),e.g=f===3?1:.4):p===2&&S===2?(e.p.set(l[p][0]+.22,l[p][1]-.3,.04),y(e,.14,.14,.05),e.g=f===2?1:.4):(e.p.set(l[p][0],l[p][1]+.25-S*.25,.03),y(e,v,.07,.02),e.g=A?1:.4)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.26,.32),f=_(r,.32,.42),d=_(r,.48,.58),p=_(r,.6,.68);if(i<5)if(i===0)e.p.set(-1.15,.15,0),y(e,.95,1.25,.04),e.g=.1;else{let S=.5-(i-1)*.24,A=i===2;e.p.set(-1.15,S,.03),y(e,.7,.09,.02),e.g=A?l>.5?1:.15+.6*(.5+.5*Math.sin(s*9)):.4}else if(i===5){let S=_(r,.18,.26)*(1-_(r,.34,.4));if(S<=.01){e.k=.001;return}e.p.set(-1.15+.6-.2*S,.26+.3*(1-S),.2),e.q.setFromAxisAngle(C.set(0,0,1),-.8),y(e,.5,.06,.06),e.g=.8}else if(i===6)e.p.set(0,-.85,0),y(e,.5,.3,.3),e.g=.15+.75*f;else if(i<9){let S=i===7?f:p;if(S<=.01||S>=.99){e.k=.001;return}let A=i===7?-1.15:0,v=i===7?.26:-.85,w=i===7?0:1.15,N=i===7?-.85:.26;e.p.set(A+(w-A)*S,v+(N-v)*S,.2),y(e,.11,.11,.11),e.g=1}else if(i<14){if(d<=.01){e.k=.001;return}let S=1.15+1.2*(1-d);i===9?(e.p.set(S,.15,0),y(e,.95,1.25,.04),e.g=.1):(e.p.set(S,.5-(i-10)*.24,.03),y(e,.7,.09,.02),e.g=i===11?.15+.85*p:.4)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.24),f=r>.24&&r<.3?1:0,d=-1.4,p=1.15;if(i===0)e.p.set(d,0,0),y(e,.8,.8,.5),e.g=.15;else if(i===1)e.p.set(d,.1,.26),y(e,.5,.08,.04),e.g=.9;else if(i===2)e.p.set(p,0,0),y(e,1.1,1.5,.5),e.g=.08;else if(i<6){let S=i-3,A=r>.3&&Math.floor((r-.3)*12)%3===S;e.p.set(p+.05,.4-S*.32,.26),y(e,.65,.12,.04),e.g=A?1:.25}else if(i===6)e.p.set(p-.56,-.2,0),y(e,.06,.24,.24),e.g=f?1:.3;else if(i<13){let S=i-6,A=d+.4+(p-.6-d-.4)*l,v=d+.4+(A-d-.4)*((S-1)/6),w=d+.4+(A-d-.4)*(S/6),N=B=>-.2-.35*Math.sin((B-d-.4)/(p-.6-d-.4)*Math.PI)*l;a(e,v,N(v),w,N(w),.06,0),e.g=.3}else if(i===13)e.p.set(d+.4+(p-.66-d-.4)*l,-.2,0),y(e,.16,.14,.14),e.g=.5;else if(i<17){if(r<.3){e.k=.001;return}let S=((r-.3)*3+(i-14)/3)%1,A=d+.4+(p-.6-d-.4)*S;e.p.set(A,-.2-.35*Math.sin(S*Math.PI),.08),y(e,.1,.1,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/12%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.22,.3),f=_(r,.34,.42),d=r>.46;if(i<5){if(_(r,.04+i*.03,.08+i*.03)<=.01){e.k=.001;return}e.p.set(-1.7,-.3+i*.12,0),y(e,.6,.06,.8),e.g=.2}else if(i===5){if(l<=.01){e.k=.001;return}a(e,-1.35,0,-1.35+.95*l,0,.06,0),e.g=.6}else if(i<8){if(f<=.01){e.k=.001;return}e.p.set(-.3,i===6?.25:-.25,0),y(e,.14,.42*f,.3),e.g=.5}else if(i<10){if(f<=.01){e.k=.001;return}let p=i===8;a(e,-.2,p?.12:-.12,-.2+2*f,p?.6:-.6,.05,-.05),e.g=p?.9:.2}else if(i<16){if(!d){e.k=.001;return}let p=i-10,S=((r-.46)*4+p/6)%1,A=p===0||p===3&&r<.7,v,w;if(S<.4)v=-1.35+1.15*S/.4,w=0;else{let N=(S-.4)/.6;v=-.2+2*N,w=(A?-.6:.6)*N}e.p.set(v,w,.1),y(e,.22,.16,.05),e.g=S>.4&&!A?1:.3}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.5,.62),f=_(r,.6,.66);if(i<5)i===0?(e.p.set(-1.2,0,0),y(e,.95,1.25,.05),e.g=.1+.5*f):i<4?(e.p.set(-1.25,.35-(i-1)*.25,.04),y(e,.6,.07,.02),e.g=.4+.6*f):(e.p.set(-.85,.48,.05),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),y(e,.14,.14,.05),e.g=.9);else if(i<8){let d=i-5,p=_(r,.08+d*.14,.24+d*.14);if(p<=.01||p>=.99){e.k=.001;return}e.p.set(-.6+2.3*p,.1*d-.1+.5*Math.sin(p*Math.PI),.1),e.q.setFromAxisAngle(C.set(0,0,1),.2*Math.sin(p*6)),y(e,.4,.26,.05),e.g=.45}else if(i===8){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(1.7-2.6*l,.2+.5*Math.sin(l*Math.PI),.1),e.q.setFromAxisAngle($.set(0,1,0),s*6),y(e,.28,.28,.07),e.g=1}else if(i<11){if(f<=.01){e.k=.001;return}let d=-.55,p=-.45,S=.2*f;i===9?a(e,d-S,p,d-S*.3,p-S*.8,.07,.12):a(e,d-S*.3,p-S*.8,d+S*1.2,p+S,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.max(0,Math.sin(s*1.6))*.25*(Math.sin(s*.55)>-.2?1:0);if(i===0)e.p.set(-.9,-.4,0),y(e,1.1,.34,.6),e.g=.1;else if(i===1)e.p.set(-.9,-.1+l,.05),e.q.setFromAxisAngle(C.set(0,0,1),l*.6),y(e,1.15,.16,.24),e.g=.3+l;else if(i<4)e.p.set(-.9+(i===2?-.42:.42),-.16+l*(i===2?.6:1.4),.05),y(e,.22,.2,.28),e.g=.3;else if(i<14){let f=i-4,d=_(r,.05+f*.08,.09+f*.08);if(d<=.01){e.k=.001;return}e.p.set(1.1+(f%2?.04:-.03),-.55+f*.1+.6*(1-d),0),e.q.setFromAxisAngle(C.set(0,0,1),(f%3-1)*.06),y(e,.85,.06,.62),e.g=.12+.03*f}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F((r-.08)/.5),f=_(r,.64,.72),d=_(r,.72,.78),p=[-1.4,-.45,.5,1.45],S=A=>(l*4>A+.3?1:0)*(1-d);if(i===0)e.p.set(0,0,-.05),y(e,3.3,.04,.04),e.g=.25;else if(i===1)e.p.set(p[0],0,0),y(e,.16,.16,.16),e.g=.2+.8*S(0);else if(i===2)e.p.set(p[1],0,0),y(e,.26,.26,.26),e.g=.2+.8*S(1);else if(i<5)e.p.set(p[2]+(i===4?.12:0),i===4?.1:0,i===4?.06:0),y(e,i===4?.22:.44,i===4?.28:.3,.06),e.g=(i===4?.3:.15)+.7*S(2);else if(i<7)e.p.set(p[3],i===5?.02:.42,0),y(e,i===5?.34:.24,i===5?.52:.24,.24),e.g=.2+.8*S(3);else if(i===7){if(l<=0||l>=1||d>0){e.k=.001;return}e.p.set(-1.6+3.2*l,0,.12),y(e,.1,.1,.1),e.g=1}else if(i===8){if(f<=.01){e.k=.001;return}e.p.set(0,1.2-1.05*f,.1),e.q.setFromAxisAngle($.set(0,1,0),s*5),y(e,.26,.26,.07),e.g=1}else if(i<11){if(d<=.01){e.k=.001;return}let A=0,v=.55,w=.2*d;i===9?a(e,A-w,v,A-w*.3,v-w*.8,.07,.12):a(e,A-w*.3,v-w*.8,A+w*1.2,v+w,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F((r-.05)/.5),f=Math.exp(-l*4),d=.55,p=r<.05?0:d+(0-d)*f*Math.cos(l*14),S=_(r,.5,.58);if(i<9){let A=Math.PI-(i+.5)/9*Math.PI,v=1.15;e.p.set(Math.cos(A)*v,-.4+Math.sin(A)*v,0),e.q.setFromAxisAngle(C.set(0,0,1),A+Math.PI/2),y(e,.34,.12+.03*i,.12),e.g=.1+.04*i+(i===Math.round(d*9-.5)?.8*S:0)}else if(i===9){let A=Math.PI-p*Math.PI;a(e,0,-.4,Math.cos(A)*.95,-.4+Math.sin(A)*.95,.06,.08),e.g=.9}else if(i===10)e.p.set(0,-.4,.1),y(e,.22,.22,.2),e.g=.6;else if(i===11)e.p.set(0,-.55,0),y(e,2.7,.06,.3),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/11%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.7,0,-.7],f=[4,3,2],d=_(r,.55,.68);if(i<3)e.p.set(-.15,l[i]-.22,0),y(e,2.3,.05,.4),e.g=.2;else if(i<6)e.p.set(-1.5,l[i-3],0),y(e,.18,.36,.1),e.g=.2+.35*(i-3);else if(i<15){let p=i-6,S=0;for(;p>=f[S];)p-=f[S],S++;let A=_(r,.06+(i-6)*.035,.12+(i-6)*.035);if(A<=.01){e.k=.001;return}let v=-1+p*.42,w=l[S],N=0;v=v+2.5*(1-A);let B=S===1&&p===1;B&&(v+=(1.65-v)*d,w+=.35*Math.sin(d*Math.PI)-0*d,N=.2*d),e.p.set(v,w,N),y(e,.3,.4,.05),e.g=B?.3+.7*d:.15+.12*S}else if(i===15){let p=_(r,.72,.78);if(p<=.01){e.k=.001;return}e.p.set(-1,l[2]+.38+.05*Math.sin(s*4),.05),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4),y(e,.13*p,.13*p,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/12%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.95,.55],[.95,.55],[-.95,-.6],[.95,-.6]],f=_(r,.04,.16),d=A=>_(r,.22+A*.05,.27+A*.05),p=_(r,.42,.52),S=_(r,.6,.66);if(i<4){let A=(i-1.5)*.28*f;g(e,l[0][0],l[0][1]-.5,A,0,.5,i*.02),y(e,.5,.66,.04),e.g=.12+.05*i}else if(i===4)e.p.set(l[1][0],l[1][1],0),y(e,1,.75,.05),e.g=.1;else if(i<8){let A=i-5,v=d(A);if(v<=.01){e.k=.001;return}let w=.7*v;e.p.set(l[1][0]-.35+w/2,l[1][1]+.2-A*.2,.04),y(e,w,.07,.02),e.g=.6}else if(i<10){let A=i===8,v=l[2][0]+(A?-.45-.2*(1-p):.45+.2*(1-p));e.p.set(v,l[2][1],0),y(e,.5,.5,.3),e.g=.15+.4*p}else if(i<12){let A=i===10,v=l[2][0]+(A?-.13-.2*(1-p):.13+.2*(1-p));e.p.set(v,l[2][1]+(A?.06:-.06),0),y(e,.3,.08,.12),e.g=p>.95?1:.4}else if(i===12)e.p.set(l[3][0]-.3,l[3][1]-.2,0),y(e,.5,.18,.3),e.g=.15;else if(i===13){let A=.7-1.4*S;g(e,l[3][0]-.3,l[3][1]-.12,A,0,.3,.05),y(e,.07,.6,.07),e.g=.3+.7*S}else if(i<16){if(S<.99){e.k=.001;return}let A=((r-.66)*4+(i-14)*.5)%1;e.p.set(l[3][0]+.1+.8*A,l[3][1]+.4*Math.sin(A*Math.PI),.1),y(e,.3,.2,.04),e.g=.7*(1-A)+.2}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[.42,.14,-.14,-.42],f=_(r,.62,.7),d=_(r,.7,.76);if(i===0)e.p.set(-.35,0,-.04),y(e,2.3,1.45,.06),e.g=.06;else if(i===1)e.p.set(-1.15,.12,0),y(e,.42,.5,.04),e.g=.3;else if(i<26){let p=i-2,S=Math.floor(p/6),A=p%6,v=_(r,.14+S*.1,.2+S*.1),w=-.7+A*.24+0,N=.17*(1-v)+.09*v,B=.1*(1-v)+.09*v;e.p.set(w,l[S],.03),y(e,N,B,.04+.04*v),e.g=v>.5?.25:.55}else if(i===26){if(f<=.01){e.k=.001;return}e.p.set(1.25,-.25+.6*(1-f),.1),y(e,.55,.45,.3),e.g=.6+.4*d}else if(i<30){if(f<=.01){e.k=.001;return}let p=-.25+.6*(1-f)+.22,S=.16*(1-d),A=1.25,v=p+.32+S;i===27?a(e,A-.17,p+0+S*.3,A-.17,v,.07,.1):i===28?a(e,A+.17,p+S,A+.17,v,.07,.1):a(e,A-.17,v,A+.17,v,.07,.1),e.g=.6+.4*d}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.2,.5);if(i<2)e.p.set(i?1.3:-1.3,-.35,0),y(e,.75,.9,.5),e.g=i?.15:.1+.3*l;else if(i===2)e.p.set(0,-.83,0),y(e,3.5,.06,.6),e.g=.2;else if(i===3)e.p.set(1.3,.25,.27),y(e,.42,.2,.04),e.g=.6;else if(i<7){let f=1.3-2.6*l,d=.5+.35*Math.sin(l*Math.PI),p=i-4;p===0?(e.p.set(f-.22,d,.1),y(e,.26,.26,.08)):p===1?(e.p.set(f+.1,d,.1),y(e,.48,.07,.07)):(e.p.set(f+.28,d-.09,.1),y(e,.07,.14,.07)),e.g=l>.98?1:.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=(f,d)=>[Math.cos(f)*d,-.25+Math.sin(f)*d*.38,Math.sin(f)*d*.7];if(i<12){let f=i/12*Math.PI*2+s*.15,d=(i+1)/12*Math.PI*2+s*.15,p=l(f,.95),S=l(d,.95);a(e,p[0],p[1],S[0],S[1],.07,(p[2]+S[2])/2),e.g=.3}else if(i<18){let f=i-12,d=f/6*Math.PI*2+s*.15,p=l(d,1.45),S=Math.floor(r*6.6)%6===f;e.p.set(p[0],p[1]+.12,p[2]),y(e,.3,.42,.3),e.g=S?1:.3}else if(i===18)e.p.set(0,-.25,0),y(e,.22,.22,.22),e.g=.9;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*2%1,f=1.8-1.45*_(l,0,.4)+1.3*_(l,.45,.72),d=l>.38&&l<.5;if(i<3){if(l>.8){e.k=.001;return}i===0?(e.p.set(f,.1,0),y(e,.52,.34,.05),e.g=.25):(a(e,f+(i===1?-.24:.24),.25,f,.08,.04,.04),e.g=.5)}else if(i===3)e.p.set(.12,.1,0),y(e,.1,1.3,.4),e.g=d?1:.45;else if(i===4)e.p.set(-1.25,0,0),y(e,.95,1.2,.06),e.g=.08;else if(i<10){let p=i-5,S=.7*_(r,.05+p*.12,.13+p*.12);if(S<=.01){e.k=.001;return}e.p.set(-1.6+S/2,.4-p*.2,.04),y(e,S,.06,.02),e.g=.55}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.45),f=_(r,.55,.85);if(i<2)a(e,i?.32:-.32,-1.05,i?.32:-.32,.75,.06,0),e.g=.25;else if(i<6){let d=-.8+(i-2)*.45;a(e,-.32,d,.32,d,.05,0),e.g=.2}else if(i===6)e.p.set(0,1.05,0),y(e,.8,.38,.4),e.g=.15+.85*(l>.98?1:0);else if(i<9){if(l<=.01||l>=.99){e.k=.001;return}let d=-1+1.75*l;i===7?(e.p.set(0,d,.2),y(e,.34,.24,.06)):(e.p.set(-.1,d-.15,.2),y(e,.08,.08,.06)),e.g=.55}else if(i<11){if(f<=.01||f>=.99){e.k=.001;return}let d=.85-1.85*f;i===9?(e.p.set(.9,d,.2),y(e,.34,.24,.06)):(e.p.set(1,d-.15,.2),y(e,.08,.08,.06)),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=p=>_(r,.15+p*.1,.2+p*.1),f=_(r,.5,.56),d=_(r,.6,.7)*(1-_(r,.84,.92));if(i<3)i===0?a(e,-.65,-.85,-.65,.85,.08,0):i===1?a(e,.6,-.85,.6,.85,.08,0):a(e,-.65,.85,.6,.85,.08,0),e.g=.3;else if(i===3){let p=-1.1*d;e.p.set(-.62+.6*Math.cos(p),-.02,-.6*Math.sin(p)),e.q.setFromAxisAngle($.set(0,1,0),p),y(e,1.2,1.62,.07),e.g=.08}else if(i<6)e.p.set(.42,i===4?.22:-.22,.1+(1-d)*0),y(e,.16,.2,.12),e.g=i===4?1:.3+.7*f;else if(i===6)e.p.set(1.55,-.05,0),y(e,.5,.88,.07),e.g=.1;else if(i<10){let p=i-7,S=l(p);e.p.set(1.43+p*.12,.05,.05),y(e,.08,.08,.04),e.g=.2+.8*S}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.9,1.2],[1.9,1.1],[-1.8,-1.2],[1.9,-1.1]],f=[[-.8,.9],[.8,.9],[-.8,-.9],[.8,-.9]];if(i===0)e.p.set(0,0,-.05),y(e,1.5,1.85,.05),e.g=.07;else if(i===1)e.p.set(0,-.6,.05),y(e,.22,.22,.22),e.g=1;else if(i<6){let d=i-2,p=1.05*_(r,.1+d*.1,.18+d*.1);if(p<=.01){e.k=.001;return}e.p.set(0,.6-d*.27,.04),y(e,p,.12,.03),e.g=.55}else if(i<10){let d=i-6,p=(r*1.5+d/4)%1,S=p<.5?q(p*2):q((1-p)*2);e.p.set(l[d][0]+(f[d][0]-l[d][0])*S,l[d][1]+(f[d][1]-l[d][1])*S,.05),y(e,.14,.14,.14),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.25,.45),f=_(r,.55,.68),d=r<.5&&Math.sin(s*10)>0;if(i<8){let p=i<4?i:i+1,S=Math.floor(p/3),A=p%3;e.p.set(-1.4+A*.46,.4-S*.46,0),y(e,.42,.42,.12),e.g=.18}else if(i===8)e.p.set(-.94,.95,0),y(e,.2,.2,.2),e.g=d?1:.2;else if(i===9){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(-.7+2*l,.3+.4*Math.sin(l*Math.PI),.15),y(e,.36,.24,.05),e.g=.6}else if(i<12)e.p.set(1.45,i===10?.58:.1,0),y(e,i===10?.26:.38,i===10?.26:.6,.26),e.g=.25+.5*(l>.98?1:0);else if(i===12){if(f<=.01){e.k=.001;return}e.p.set(-.94,-.06-1*(1-f),.02),y(e,.42,.42,.14),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.5),f=_(r,.5,.6),d=r>.6&&r<.75?1:0;if(i===0)e.p.set(.45,-.55,0),y(e,1.3,.85,.8),e.g=.12+.6*d;else if(i===1)e.p.set(.45,-.12,0),y(e,.6,.03,.08),e.g=0;else if(i<4){if(f>=.99){e.k=.001;return}let p=-1.6+2.05*l,S=0+.8*Math.sin(l*Math.PI*.5)+.05*(l>=1?1:0)-.9*f;e.p.set(p,S,0),e.q.setFromAxisAngle(C.set(0,0,1),l>=1?Math.PI/2:0),i===2?(y(e,.5,.34,.05),e.g=.3):(e.p.z=.05,y(e,.1,.1,.05),e.g=1)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],f=r*5,d=Math.floor(f)%4,p=f%1,S=q(F((p-.8)/.2)),A=l[d]+(l[(d+1)%4]-l[d])*S;if(i<4)e.p.set(l[i],.25,0),y(e,.72,.36,.14),e.g=Math.abs(A-l[i])<.2?.55:.15;else if(i<8){let v=i-4,w=.44,N=.27;v===0?a(e,A-w,.25+N,A+w,.25+N,.05,.08):v===1?a(e,A-w,.25-N,A+w,.25-N,.05,.08):v===2?a(e,A-w,.25-N,A-w,.25+N,.05,.08):a(e,A+w,.25-N,A+w,.25+N,.05,.08),e.g=1}else if(i===8)e.p.set(-.9,-.6,p>.75?-.06:0),y(e,.8,.38,.18),e.g=p>.75?.6:.2;else if(i===9)a(e,-1.1,-.6,-.72,-.6,.05,.12),e.g=.7;else if(i===10)a(e,-.72,-.72,-.72,-.48,.05,.12),e.g=.7;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)a(e,-2,-.55,2,-.55,.05,0),e.g=.2;else if(i<4)i===1?a(e,-.05,-.55,-.05,.75,.08,0):i===2?a(e,.65,-.55,.65,.75,.08,0):a(e,-.05,.75,.65,.75,.08,0),e.g=.4;else if(i<16){let l=(i-4)%4,f=Math.floor((i-4)/4),d=(r*1.1+l/4)%1,p=-2+4*d,S=p>.75;if(f===0)e.p.set(p,-.15,0),y(e,.42,.62,.04),e.g=S?.85:.15;else{if(!S){e.k=.001;return}let A=p,v=.45,w=.12;f===1?a(e,A-w,v,A-w*.3,v-w*.8,.05,.05):a(e,A-w*.3,v-w*.8,A+w*1.2,v+w,.05,.05),e.g=1}}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.45,.6);if(i<2){if(!(i===0?r<.25||r>.7:r>.2&&r<.45)){e.k=.001;return}e.p.set(i?1.35:-1.35,i?.6:.85,0),y(e,.6,.36,.08),e.g=i?.6:.3}else if(i<6){let f=i-2,d=f===2;e.p.set(d?.4*(1-l):0,-.95+f*.42,0),e.q.setFromAxisAngle(C.set(0,0,1),d?.25*(1-l):0),y(e,.62,.38,.4),e.g=d&&l>.95?1:.2}else if(i===6)e.p.set(.98-.25*l,-.11,0),y(e,.5,.12,.12),e.g=.5;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*1.6%1,f=1.9-.95*_(l,0,.4)+1*_(l,.45,.7),d=l>.38&&l<.48;if(i===0)e.p.set(-.3,0,-.03),y(e,1.7,1.05,.06),e.g=.06;else if(i<16){let p=i-1,S=Math.floor(p/5),A=p%5;e.p.set(-.85+A*.24,.27-S*.27,.03),y(e,.16,.14,.04),e.g=.75}else if(i===16)e.p.set(.35,.3,.05),y(e,.2,.18,.12),e.g=d?1:.55;else if(i<19){if(l>.8){e.k=.001;return}i===17?(e.p.set(f,0,.12),y(e,.6,.3,.06)):(e.p.set(f+.2,-.2,.12),y(e,.1,.12,.06)),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=-1.25+6*.27,f=-.4,d=_(r,.2,.4)*(1-_(r,.85,.92));if(i<2)e.p.set(0,i?-.4:.4,-.03),y(e,3,.4,.04),e.g=.07;else if(i<22){let p=i-2,S=Math.floor(p/10),A=p%10,v=S===1&&A===6;e.p.set(-1.25+A*.27,S?-.4+(v?.04:0):.4,.02),y(e,.17,v?.26:.18,.04),e.g=v?r>.4&&Math.sin(s*8)>0?1:.6:.4}else if(i<30){if(d<=.01){e.k=.001;return}let p=l+1.2*(1-d),S=f,A=i-22,v=A/8*Math.PI*2,w=(A+1)/8*Math.PI*2;a(e,p+Math.cos(v)*.3,S+Math.sin(v)*.3,p+Math.cos(w)*.3,S+Math.sin(w)*.3,.05,.12),e.g=.9}else if(i===30){if(d<=.01){e.k=.001;return}let p=l+1.2*(1-d);a(e,p+.22,f-.22,p+.55,f-.6,.08,.12),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.4),f=l>.98,d=-.7,p=.15;if(i<8){let S=i/8*Math.PI*2+Math.PI/8,A=(i+1)/8*Math.PI*2+Math.PI/8;a(e,d+Math.cos(S)*.85,p+Math.sin(S)*.85,d+Math.cos(A)*.85,p+Math.sin(A)*.85,.1,.02),e.g=f?1:.35}else if(i<10)e.p.set(d,p,0),e.q.setFromAxisAngle(C.set(0,0,1),i===8?0:Math.PI/4),y(e,1.15,1.15,.06),e.g=.1;else if(i===10)e.p.set(d,p,.06),y(e,.8,.14,.04),e.g=f?.9:.3;else if(i===11)a(e,d,p-.85,d,-1.2,.08,-.05),e.g=.2;else if(i===12){let S=2-1.55*l;e.p.set(S,-.95,.1),e.q.setFromAxisAngle(C.set(0,0,1),(1-l)*9),y(e,.34,.34,.08),e.g=1}else if(i===13)a(e,-1.6,-1.15,2.2,-1.15,.04,0),e.g=.15;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.25),f=-1.4+3*.5,d=-.7+2*.45;if(i<20){let p=Math.floor(i/5),S=i%5,A=S===3&&p===2;e.p.set(-1.4+S*.5,-.7+p*.45,0),y(e,.42,.38,.05),e.g=A&&l>.98?1:.12}else if(i<22){let p=d+.3+1.6*(1-l);i===20?(e.p.set(f,p+.32,.15),y(e,.2,.2,.2)):a(e,f,p,f,p+.26,.04,.15),e.g=.9}else if(i<25){let p=i-22,S=_(r,.35+p*.08,.4+p*.08);e.p.set(1.3,-.6+p*.32,0),y(e,.3+p*.14,.18,.2),e.g=.15+.75*S}else if(i===25){let p=_(r,.62,.7);if(p<=.01){e.k=.001;return}e.p.set(1.45,.75,0),y(e,.6*p,.38,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=1.75*_(r,.15,.35)*(1-_(r,.58,.78)),f=l>1.7;if(i<12){let d=Math.floor(i/4),p=i%4;e.p.set(.35+p*.5+d%2*.25,-.45+d*.32,0),y(e,.46,.28,.4),e.g=i===5&&f?1:.15}else if(i===12){if(l<=.02){e.k=.001;return}a(e,-1.85,-.13,-1.85+l,-.13,.05,0),e.g=.45}else if(i===13)e.p.set(-1.95,-.13,0),y(e,.3,.3,.3),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.3,0,1.3],f=_(r,.15,.3),d=_(r,.4,.55),p=_(r,.6,.66);if(i===0)a(e,-1.8,-.45,1.8,-.45,.05,0),e.g=.2;else if(i<4){let S=i-1,A=S===0?1:S===1?f>.98?1:0:d>.98?1:0;e.p.set(l[S],-.62,0),y(e,.64,.28,.4),e.g=.15+.85*A}else if(i===4){let S=l[0]+1.3*f+1.3*d;e.p.set(S,0,.05),y(e,.48,.6,.05),e.g=.3}else if(i<7){if(p<=.01){e.k=.001;return}let S=.2*p;i===5?a(e,1.3-S,.75,1.3-S*.3,.75-S*.8,.07,.12):a(e,1.3-S*.3,.75-S*.8,1.3+S*1.2,.75+S,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*1.5%1,f=-.95+1.9*(l<.5?q(l*2):q((1-l)*2));if(i<2)e.p.set(i?1.35:-1.35,0,0),y(e,.7,.9,.6),e.g=.15+.4*(Math.abs(f-(i?.95:-.95))<.05?1:0);else if(i<4)a(e,-1,i===2?.17:-.17,1,i===2?.17:-.17,.05,0),e.g=.35;else if(i<9){let d=-.8+(i-4)*.4;e.p.set(d,0,0),y(e,.04,.4,.4),e.g=.2}else if(i===9)e.p.set(f,0,.02),y(e,.42,.18,.18),e.g=.3;else if(i===10)e.p.set(f,0,.02),y(e,.08,.2,.2),e.g=1;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.3,.5),f=[0,2,5];if(i===0)e.p.set(0,0,-.03),y(e,1.7,2.1,.05),e.g=.07;else if(i<9){let d=i-1,p=f.includes(d),S=p?1.3:1.3*(1-l);if(S<=.02){e.k=.001;return}e.p.set(0,.84-d*.24,.03),y(e,S,.13,.03),e.g=p?.35+.65*l:.3}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.55,-.5],[-.5,.05],[.5,-.35],[1.55,.2]],f=F((r-.05)/.6)*3,d=Math.min(2,Math.floor(f)),p=f-d;if(i<3)a(e,l[i][0],l[i][1],l[i+1][0],l[i+1][1],.06,0),e.g=.3;else if(i<7){let S=i-3;e.p.set(l[S][0],l[S][1],0),y(e,.26,.26,.26),e.g=f>=S?.9:.2}else if(i===7)a(e,-.5,.05,-.5,1.1,.04,-.05),e.g=.1;else if(i===8)e.p.set(-.5,.65,.05),y(e,.55,.1,.14),e.g=1;else if(i===9){if(r>.7){e.k=.001;return}let S=l[d],A=l[d+1];e.p.set(S[0]+(A[0]-S[0])*p,S[1]+(A[1]-S[1])*p+.25,.1),y(e,.16,.16,.16),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-1.45,.75],[1.45,.75],[-1.45,-.75],[1.45,-.75]],f=Math.floor(r*4.4)%4,d=r*4.4%1;if(i===0)e.p.set(0,0,0),y(e,.6,.6,.6),e.g=.35;else if(i<5){let p=i-1;a(e,0,0,l[p][0]*.82,l[p][1]*.82,.04,-.05),e.g=p===f?.5:.12}else if(i<9){let p=i-5;e.p.set(l[p][0],l[p][1],0),y(e,.42,.42,.3),e.g=p===f&&d>.5?1:.15}else if(i===9){let p=q(F(d/.5));e.p.set(l[f][0]*p,l[f][1]*p,.1),y(e,.12,.12,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.05,.55),f=_(r,.55,.65),d=r>.62&&r<.72?1:0;if(i<13){let p=-1.7+i*.25;a(e,p,-.1,p,i%3?0:.08,.03,0),e.g=.25}else if(i===13)a(e,-1.75,-.1,1.3,-.1,.04,0),e.g=.2;else if(i===14)e.p.set(1.55,-.8,0),y(e,.7,.6,.6),e.g=.12;else if(i===15)e.p.set(1.55,-.48,0),y(e,.76,.06,.66),e.g=.2+.8*d;else if(i===16){if(f>=.99){e.k=.001;return}e.p.set(-1.6+3.15*l,.3-1*f,0),y(e,.42*(1-.5*f),.5*(1-.5*f),.04),e.g=.4}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(r*4.4)%4,f=[[.6,.35],[1.3,.35],[.6,-.35],[1.3,-.35]];if(i===0)e.p.set(-.9,0,-.03),y(e,1.05,1.35,.05),e.g=.07;else if(i<5){let d=i-1;e.p.set(-.9,.42-d*.28,.03),y(e,.75,.1,.03),e.g=d===l?1:.35}else if(i<9){let d=i-5;e.p.set(f[d][0],f[d][1],d===l?-.08:0),y(e,.56,.5,.2),e.g=d===l?1:.15}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.4,.6)*(1-_(r,.8,.88));if(i<4)i===0?a(e,-1.3,.85,.9,.85,.06,0):i===1?a(e,-1.3,-.85,.9,-.85,.06,0):a(e,i===2?-1.3:.9,-.85,i===2?-1.3:.9,.85,.06,0),e.g=.3;else if(i===4)e.p.set(-.2,.68,0),y(e,2.2,.28,.04),e.g=.12;else if(i<10){let f=i-5,d=_(r,.05+f*.06,.15+f*.06);if(d<=.01){e.k=.001;return}e.p.set(-.95+f*.33,.6-1.25*d,0),e.q.setFromAxisAngle(C.set(0,0,1),(1-d)*3),y(e,.16,.16,.16),e.g=.6}else if(i===10)e.p.set(1.75,.2,0),y(e,.3,.3,.3),e.g=.1;else if(i===11){if(l<=.01){e.k=.001;return}a(e,1.6,.2,1.6-.62*l,.2,.04,0),e.g=.1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i<4)e.p.set(-.1,.6-i*.4,0),y(e,1.7,.14,.04),e.g=i===3?.5:.25;else if(i<8)e.p.set(-1.2,.6-(i-4)*.4,0),y(e,.22,.22,.1),e.g=.15;else if(i<11){let l=i-8,f=_(r,.1+l*.12,.18+l*.12);if(f<=.01){e.k=.001;return}let d=.6-l*.4;a(e,-1.35,d,-1.35+2.4*f,d,.05,.06),e.g=.35}else if(i<13){let l=_(r,.5,.56);if(l<=.01){e.k=.001;return}let f=.14*l;i===11?a(e,-1.2-f,-.6,-1.2-f*.3,-.6-f*.8,.07,.12):a(e,-1.2-f*.3,-.6-f*.8,-1.2+f*1.2,-.6+f,.07,.12),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.3,.7),f=-1.5+3.1*l,d=_(r,.82,.9);if(i===0)e.p.set(0,-.5,0),y(e,3.1,.08,.9),e.g=.2;else if(i===1){if(l<=.01||l>=.99){e.k=.001;return}e.p.set(f,-.2,0),y(e,.08,.5,.9),e.g=.9}else if(i<8){let p=i-2,S=-1.1+p*.42,A=Math.max(S,f+.14),v=-.36;if(r>.8?(A=S,v=-.36+1.2*(1-d)):A>1.55&&(v-=(A-1.55)*3),v<-1.4){e.k=.001;return}e.p.set(Math.min(A,1.9),v,0),y(e,.2,.2,.2),e.g=.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.3,.45);if(i<4)i===0?a(e,-1.2,.8,1,.8,.09,0):i===1?a(e,-1.2,-.8,1,-.8,.09,0):a(e,i===2?-1.2:1,-.8,i===2?-1.2:1,.8,.09,0),e.g=.35;else if(i===4)e.p.set(-.1,0,-.04),y(e,2.1,1.5,.04),e.g=.06;else if(i<7)i===5?a(e,-1,-.65,-.3,.2,.07,.02):a(e,-.3,.2,.6,-.65,.07,.02),e.g=.4;else if(i===7)e.p.set(.55,.4,.02),y(e,.22,.22,.05),e.g=.6;else if(i===8){if(l<=.01){e.k=.001;return}e.p.set(1+.6*(1-l),-.8-.5*(1-l),.12+.4*(1-l)),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+(1-l)*4),y(e,.36,.36,.1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.15,.6),f=.14*Math.sin(s*2.2)*(1-l),d=-f*4;if(i===0)g(e,0,0,f,0,0,0),y(e,3,.42,.42),e.g=.12;else if(i===1)g(e,0,0,f,0,0,.22),y(e,.9,.22,.04),e.g=.05;else if(i<4)g(e,0,0,f,i===2?-.16:.16,0,.23),y(e,.03,.24,.04),e.g=.5;else if(i===4)g(e,0,0,f,F(d,-.36,.36),0,.25),y(e,.18,.15,.04),e.g=.4+.6*l;else if(i<7)g(e,0,0,f,i===5?-1.1:1.1,0,.22),y(e,.24,.24,.04),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*2%1,f=l<.3?-.7*q(l/.3):-.7+.7*q(F((l-.3)/.12)),d=l>.42&&l<.7?(l-.42)/.28:-1,p=1.2,S=.25,A=.7+f;if(i===0)e.p.set(-.3,-.75,0),y(e,.9,.3,.7),e.g=d>=0&&d<.2?1:.25;else if(i===1){let v=p-Math.cos(A)*1.35,w=S-Math.sin(A)*1.35;a(e,p,S,v,w,.08,.05),e.g=.35}else if(i===2){let v=p-Math.cos(A)*1.45,w=S-Math.sin(A)*1.45;e.p.set(v,w,.05),e.q.setFromAxisAngle(C.set(0,0,1),A),y(e,.3,.6,.3),e.g=.5}else if(i<14){if(d<0){e.k=.001;return}let v=i-3,w=v/11*Math.PI*2,N=.5+1.1*d;e.p.set(-.3+Math.cos(w)*N,-.75+Math.sin(w)*N*.35,Math.sin(w)*N*.5),y(e,.12,.05,.05),e.g=1-d*.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.2,.45),f=_(r,.45,.6);if(i<5){let d=i-f;if(i===0&&f>.98){e.k=.001;return}e.p.set(-.2+d*.12,-.55+d*.16,d*.05),y(e,1.3,.05,1),e.g=.1+.05*i}else if(i===5){if(l<=.01){e.k=.001;return}let d=5-f;e.p.set(-.2+d*.12+1.8*(1-l),-.55+d*.16+.5*Math.sin((1-l)*Math.PI),d*.05),y(e,1.3,.05,1),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(r*3.3)%3,f=[-1.25,0,1.25];if(i<3)e.p.set(f[i],0,-.06),y(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<7){let d=i-3,p=f[0],S=d<2?-1:1,A=d%2===0;a(e,p+S*.35,0,p+S*.15,A?.22:-.22,.06,.04),e.g=l===0?1:.35}else if(i<12){let d=i-7,p=d/5*Math.PI*2;e.p.set(f[1]+Math.cos(p)*.3,Math.sin(p)*.3,.04),y(e,.14,.14,.08),e.g=l===1?1:.35}else if(i<15){let d=i-12,p=.2+d*.18+(l===2?.08*Math.sin(s*4+d):0);e.p.set(f[2]-.25+d*.25,-.35+p/2,.04),y(e,.16,p,.1),e.g=l===2?1:.35}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=Math.floor(r*3.3)%3,f=[-1.25,0,1.25];if(i<3)e.p.set(f[i],0,-.06),y(e,1.05,1.05,.06),e.g=i===l?.25:.07;else if(i<6){let d=i-3;e.p.set(f[0],.25-d*.25,.04),y(e,.62,.18,.2),e.g=.25}else if(i<9){let d=i-6,p=l===0&&Math.sin(s*7+d*2)>0;e.p.set(f[0]+.2,.25-d*.25,.16),y(e,.06,.06,.04),e.g=p?1:.3}else if(i<13){let d=i-9,p=[[-.3,.3],[.3,.3],[.3,0],[0,-.35],[-.3,0],[-.3,.3]],S=p[d],A=p[d+1];a(e,f[1]+S[0],S[1],f[1]+A[0],A[1],.07,.04),e.g=l===1?1:.35}else if(i<21){let d=i-13,p=d/8*Math.PI*2+(l===2?s*1.5:0);g(e,f[2],0,p,.3,0,.04),y(e,.14,.12,.1),e.g=l===2?1:.35}else if(i===21)e.p.set(f[2],0,.04),y(e,.38,.38,.1),e.g=l===2?.6:.25;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}if(i===0)e.p.set(-.4,-.1,-.05),y(e,1.3,1.9,.5),e.g=.08;else if(i<13){let l=i-1,f=Math.floor(l/3),d=l%3,p=Math.floor(s*1.3+l*2.7)%4===0;e.p.set(-.75+d*.35,.55-f*.38,.22),y(e,.22,.24,.04),e.g=p?1:.2}else if(i===13)e.p.set(-.4,-.88,.22),y(e,.3,.34,.04),e.g=.4;else if(i===14)a(e,-.4,.85,-.4,1.35,.04,0),e.g=.4;else if(i===15)e.p.set(-.25,1.24+.02*Math.sin(s*3),0),e.q.setFromAxisAngle($.set(0,1,0),.3*Math.sin(s*3)),y(e,.3,.18,.03),e.g=.8;else if(i===16){let l=_(r,.3,.45);e.p.set(1.2,.1,0),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+l*Math.PI/2),y(e,.6,.6,.12),e.g=.2+.8*l}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.35,.45],[-.2,.75],[.1,.82],[.35,.62],[.32,.35],[.05,.15],[0,-.15]];if(i<6)a(e,l[i][0]-.9,l[i][1],l[i+1][0]-.9,l[i+1][1],.11,0),e.g=.55;else if(i===6)e.p.set(-.9,-.5,0),y(e,.18,.18,.18),e.g=.5+.5*Math.sin(s*3);else if(i<9){let f=i===7?-1:1;e.p.set(1+f*.38,-.25,0),e.q.setFromAxisAngle(C.set(0,0,1),f*.18),y(e,.75,.06,.95),e.g=.2}else if(i<13){let f=i-9,d=f<2?-1:1;e.p.set(1+d*.38,-.15-.002,-.2+f%2*.3),e.q.setFromAxisAngle(C.set(0,0,1),d*.18),y(e,.5,.03,.05),e.g=.6}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.25,.5),f=_(r,.85,.93);if(i<5){let d=i,p=d===3,S=p?l*(1-f):0,A=-.8+d*.62,v=-.2,w=0;p?(A=A+(-.8-.62-A)*S,v+=.7*Math.sin(S*Math.PI),w=.3*S):d<3&&(A+=.62*l*(1-f)),e.p.set(A,v,w),y(e,.5,.66,.06),e.g=p?.5:.15}else if(i<7){let d=l*(1-f),p=-.8+3*.62+(-.8-.62-(-.8+3*.62))*d,S=-.2+.7*Math.sin(d*Math.PI);i===5?a(e,p+.18,S+.3,p+.18,S+.72,.04,.35*d+.05):(e.p.set(p+.32,S+.62,.35*d+.05),y(e,.26,.17,.03)),e.g=1}else if(i===7)a(e,-1.6,-.6,2,-.6,.04,0),e.g=.2;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[-1.35,-.45,.45,1.35],f=F((r-.05)/.7)*3,d=p=>f>=p?1:0;if(i<4)e.p.set(l[i],-.45,0),y(e,.62,.62,.2),e.g=.1+.25*d(i);else if(i===4)e.p.set(l[0],-.45,.12),y(e,.14,.14,.08),e.g=.3+.7*d(0);else if(i<12){let p=i-5,S=p/7*Math.PI*2,A=(p+1)/7*Math.PI*2;a(e,l[1]+Math.cos(S)*.17,-.45+Math.sin(S)*.17,l[1]+Math.cos(A)*.17,-.45+Math.sin(A)*.17,.05,.12),e.g=.3+.7*d(1)}else if(i<14){let p=i===12?1:-1;a(e,l[2]-.18,-.45-.18*p,l[2]+.18,-.45+.18*p,.07,.12),e.g=.3+.7*d(2)}else if(i<16)i===14?a(e,l[3]-.02-.15,-.45,l[3]-.02-.15*.3,-.45-.15*.8,.07,.12):a(e,l[3]-.02-.15*.3,-.45-.15*.8,l[3]-.02+.15*1.2,-.45+.15,.07,.12),e.g=.3+.7*d(3);else if(i===16){if(r>.82){e.k=.001;return}let p=Math.min(2,Math.floor(f)),S=f-p,A=l[p]+(l[p+1]-l[p])*q(F(S*1.6));e.p.set(A,.3,.05),y(e,.5,.32,.05),e.g=.45}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=s*.7;if(i===0)e.p.set(0,0,0),y(e,1.1,.8,.12),e.g=.1;else if(i<4)e.p.set(-.1,.22-(i-1)*.2,.08),y(e,i===1?.8:.6,.07,.03),e.g=.45;else if(i<13){let f=Math.floor((i-4)/3),d=(i-4)%3,p=l+f/3*Math.PI*2,S=Math.cos(p)*1.5,A=Math.sin(p)*.55,v=Math.sin(p)*.9,w=.3+.7*F(Math.sin(p)*-1+.2);if(f===0)d===0?a(e,S-.2,A-.2,S+.12,A+.12,.07,v):d===1?(e.p.set(S+.16,A+.16,v),y(e,.16,.16,.08)):(e.p.set(S-.22,A-.22,v),y(e,.1,.1,.08));else if(f===1){let N=d*1.8,B=N+1.4;a(e,S+Math.cos(N)*.18,A+Math.sin(N)*.18,S+Math.cos(B)*.18,A+Math.sin(B)*.18,.06,v)}else if(d===0)a(e,S-.15,A,S-.05,A-.12,.06,v);else if(d===1)a(e,S-.05,A-.12,S+.18,A+.15,.06,v);else{e.k=.001;return}e.g=w}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=f=>_(r,.08+f*.13,.16+f*.13);if(i===0)e.p.set(0,-.05,0),y(e,1.4,1.85,.06),e.g=.07;else if(i===1)e.p.set(0,.92,.04),y(e,.6,.18,.12),e.g=.5;else if(i<5){let f=i-2,d=.95*l(f);if(d<=.01){e.k=.001;return}e.p.set(-.45+d/2,.55-f*.3,.04),y(e,d,.09,.02),e.g=.55}else if(i<8){let f=i-5;e.p.set(-.55,.55-f*.3,.05),y(e,.1,.1,.05),e.g=.2+.8*l(f)}else if(i<12){let f=l(3);if(f<=.01){e.k=.001;return}let d=i-8,p=-.5,S=.85*f,A=.45*f;d===0?a(e,-S/2,p+A/2,S/2,p+A/2,.04,.05):d===1?a(e,-S/2,p-A/2,S/2,p-A/2,.04,.05):a(e,d===2?-S/2:S/2,p-A/2,d===2?-S/2:S/2,p+A/2,.04,.05),e.g=.8}else if(i<14){if(l(3)<=.01){e.k=.001;return}i===12?a(e,-.3,-.65,-.05,-.38,.04,.05):a(e,-.05,-.38,.25,-.65,.04,.05),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=new Pe,a=(s,e,r,h)=>{s.k=e,s.h=r/.3/e,s.d=h/.16/e},_=(s,e,r,h,l,f,d)=>{s.p.set((e+h)/2,(r+l)/2,d),s.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(l-r,h-e)),a(s,Math.hypot(h-e,l-r)+f,f,f)},g=(s,e,r)=>q(F((s-e)/(r-e))),i=(s,e,r,h,l,f,d)=>{let p=Math.cos(h),S=Math.sin(h);s.p.set(e+l*p-f*S,r+l*S+f*p,d),s.q.setFromAxisAngle(C.set(0,0,1),h)};return(s,e,r)=>{let h=e/10%1,l=1-q(F((h-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(e*.2)*.18,0)),r.q.identity(),r.g=0,l<=.02){r.k=.001;return}let f=S=>g(h,.05+S*.07,.11+S*.07),d=g(h,.4,.5),p=g(h,.5,.85);if(s<5){if(d>.98){r.k=.001;return}if(s===0)r.p.set(0,0,0),a(r,1.2*(1-.7*d),1.5*(1-.7*d),.04),r.g=.12;else{let S=s-1,A=.9*f(S)*(1-d);if(A<=.01){r.k=.001;return}r.p.set(-.45+A/2,.45-S*.28,.03),a(r,A,.08,.02),r.g=.55}}else if(s<8){if(d<.98){r.k=.001;return}let S=1.9*p,A=.9*Math.sin(p*Math.PI*.8)-.1,v=.5*Math.cos(p*Math.PI*.8),w=[[.45,0],[-.35,.22],[-.2,0],[-.35,-.12]];s===5?(i(r,S,A,v,.05,.11,.05),a(r,.8,.04,.04),r.q.multiply(y.setFromAxisAngle(C.set(0,0,1),-.27))):s===6?(i(r,S,A,v,.05,-.05,.05),a(r,.7,.04,.04),r.q.multiply(y.setFromAxisAngle(C.set(0,0,1),.15))):(i(r,S,A,v,-.05,.03,0),a(r,.62,.2,.03)),r.g=.6+.4*p}else if(s<14){if(d<.98||p<.05){r.k=.001;return}let S=s-8,A=p-S*.05;if(A<=0){r.k=.001;return}r.p.set(1.9*A,.9*Math.sin(A*Math.PI*.8)-.1,0),a(r,.06,.06,.06),r.g=.9-S*.12}else{r.k=.001;return}r.p.applyQuaternion(R),r.q.premultiply(R)}})(),(()=>{let y=[-.746,-.972,-.596,-.972,-.446,-.972,-.296,-.972,-.146,-.972,.004,-.972,.154,-.972,.304,-.972,.454,-.972,.604,-.972,.754,-.972,-1.046,-.822,-.896,-.822,-.746,-.822,-.596,-.822,-.446,-.822,-.296,-.822,-.146,-.822,.004,-.822,.154,-.822,.304,-.822,.454,-.822,.604,-.822,.754,-.822,-1.196,-.672,-1.046,-.672,-.896,-.672,-.746,-.672,-.596,-.672,-.446,-.672,-.296,-.672,-.146,-.672,.004,-.672,.154,-.672,.304,-.672,.454,-.672,.604,-.672,.754,-.672,-1.346,-.522,-1.196,-.522,-1.046,-.522,-.896,-.522,-.746,-.522,-.596,-.522,-.446,-.522,-.296,-.522,-.146,-.522,.004,-.522,.154,-.522,.304,-.522,.454,-.522,.604,-.522,.754,-.522,.904,-.522,-1.346,-.372,-1.196,-.372,-1.046,-.372,-.896,-.372,-.746,-.372,-.596,-.372,-.446,-.372,-.296,-.372,-.146,-.372,.004,-.372,.154,-.372,.304,-.372,.454,-.372,.604,-.372,.754,-.372,.904,-.372,-1.496,-.222,-1.346,-.222,-1.196,-.222,-1.046,-.222,-.896,-.222,-.746,-.222,-.596,-.222,-.446,-.222,-.296,-.222,-.146,-.222,.004,-.222,.154,-.222,.304,-.222,.454,-.222,.604,-.222,.754,-.222,.904,-.222,1.054,-.222,1.204,-.222,.154,-.072,.304,-.072,.454,-.072,.604,-.072,.754,-.072,.904,-.072,1.054,-.072,1.204,-.072,.454,.078,.604,.078,.754,.078,.904,.078,1.054,.078,1.204,.078,.604,.228,.754,.228,.904,.228,1.054,.228,1.204,.228,.754,.378,.904,.378,1.054,.378,1.204,.378,1.354,.378,1.504,.378,.904,.528,1.054,.528,1.204,.528,1.354,.528,1.504,.528,1.054,.678,1.204,.678,1.354,.678,1.504,.678,1.204,.828,1.354,.828,1.504,.828,1.354,.978],a=127,_=1.34,g=.972,i=[],s=0;for(let f=0;f<a;f++)i[f]=Math.hypot(y[2*f]-_,y[2*f+1]-g),s=Math.max(s,i[f]);let e=(f,d,p,S)=>{f.k=d,f.h=p/.3/d,f.d=S/.16/d},r=(f,d,p,S,A,v,w)=>{f.p.set((d+S)/2,(p+A)/2,w),f.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A-p,S-d)),e(f,Math.hypot(S-d,A-p)+v,v,v)},h=(f,d,p)=>q(F((f-d)/(p-d))),l=(f,d,p,S,A,v,w)=>{let N=Math.cos(S),B=Math.sin(S);f.p.set(d+A*N-v*B,p+A*B+v*N,w),f.q.setFromAxisAngle(C.set(0,0,1),S)};return(f,d,p)=>{let S=d/10%1,A=1-q(F((S-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(d*.2)*.18,0)),p.q.identity(),p.g=0,A<=.02){p.k=.001;return}let v=F(S/.45),w=h(S,.4,.55),N=(S-.55)*2.2%1;if(f<a){let B=q(F(v*1.6-i[f]/s*.6));if(B<=.01){p.k=.001;return}let X=Math.max(0,1-i[f]/(.15*3));p.p.set(y[2*f],y[2*f+1],-.15+.15*B+.05*X*Math.sin(d*2-i[f]*4)),e(p,.15*.82*B,.15*.82*B,.06+.1*X),p.g=.12+.5*X*w}else if(f===a){if(w<=.01){p.k=.001;return}let B=g+.45+.6*(1-w)-.06*Math.abs(Math.sin(w*Math.PI*2))*(1-w);p.p.set(_,B,.35),e(p,.24,.24,.24),p.g=1}else if(f===a+1){if(w<=.01){p.k=.001;return}r(p,_,g+.05,_,g+.33+.6*(1-w),.06,.3),p.g=.9}else if(f<a+18){if(S<.55){p.k=.001;return}let B=f-a-2,X=.12+N*.6,tt=B/16*Math.PI*2,st=(B+1)/16*Math.PI*2;r(p,_+Math.cos(tt)*X,g+Math.sin(tt)*X,_+Math.cos(st)*X,g+Math.sin(st)*X,.035,.05),p.g=.9*(1-N)}else{p.k=.001;return}p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(()=>{let y=[.012,-1.181,.105,-1.181,-.081,-1.088,.012,-1.088,.105,-1.088,-.081,-.995,.012,-.995,.105,-.995,.198,-.995,-.174,-.902,-.081,-.902,.012,-.902,.105,-.902,.198,-.902,-.174,-.809,-.081,-.809,.012,-.809,.105,-.809,.198,-.809,-.267,-.716,-.174,-.716,-.081,-.716,.012,-.716,.105,-.716,.198,-.716,.291,-.716,-.267,-.623,-.174,-.623,-.081,-.623,.012,-.623,.105,-.623,.198,-.623,.291,-.623,-.36,-.53,-.267,-.53,-.174,-.53,-.081,-.53,.012,-.53,.105,-.53,.198,-.53,.291,-.53,-.36,-.437,-.267,-.437,-.174,-.437,-.081,-.437,.012,-.437,.105,-.437,.198,-.437,.291,-.437,-.36,-.344,-.267,-.344,-.174,-.344,-.081,-.344,.012,-.344,.105,-.344,.198,-.344,.291,-.344,-.453,-.251,-.36,-.251,-.267,-.251,-.174,-.251,-.081,-.251,.012,-.251,.105,-.251,.198,-.251,.291,-.251,-.453,-.158,-.36,-.158,-.267,-.158,-.174,-.158,-.081,-.158,.012,-.158,.105,-.158,.198,-.158,.291,-.158,-.453,-.065,-.36,-.065,-.267,-.065,-.174,-.065,-.081,-.065,.012,-.065,.105,-.065,.198,-.065,.291,-.065,-.453,.028,-.36,.028,-.267,.028,-.174,.028,-.081,.028,.012,.028,.105,.028,.198,.028,.291,.028,-.453,.121,-.36,.121,-.267,.121,-.174,.121,-.081,.121,.012,.121,.105,.121,.198,.121,.291,.121,-.453,.214,-.36,.214,-.267,.214,-.174,.214,-.081,.214,.012,.214,.105,.214,.198,.214,.291,.214,-.453,.307,-.36,.307,-.267,.307,-.174,.307,-.081,.307,.012,.307,.105,.307,.198,.307,.291,.307,-.453,.4,-.36,.4,-.267,.4,-.174,.4,-.081,.4,.012,.4,.105,.4,.198,.4,.291,.4,-.453,.493,-.36,.493,-.267,.493,-.174,.493,-.081,.493,.012,.493,.105,.493,.198,.493,.291,.493,.384,.493,.477,.493,-.453,.586,-.36,.586,-.267,.586,-.174,.586,-.081,.586,.012,.586,.105,.586,.198,.586,.291,.586,.384,.586,.477,.586,-.453,.679,-.36,.679,-.267,.679,-.174,.679,-.081,.679,.012,.679,.105,.679,.198,.679,.291,.679,.384,.679,-.36,.772,-.267,.772,-.174,.772,-.081,.772,.012,.772,.105,.772,.198,.772,.291,.772,-.36,.865,-.267,.865,-.174,.865,-.081,.865,.012,.865,.105,.865,.198,.865,.291,.865,-.267,.958,-.174,.958,-.081,.958,.012,.958,.105,.958,.198,.958,-.081,1.051,.012,1.051,.384,1.051,.291,1.144,.384,1.144,.477,1.144,.57,1.144,.291,1.237,.384,1.237,.477,1.237],a=193,_=-.208,g=.754,i=[],s=0;for(let f=0;f<a;f++)i[f]=Math.hypot(y[2*f]-_,y[2*f+1]-g),s=Math.max(s,i[f]);let e=(f,d,p,S)=>{f.k=d,f.h=p/.3/d,f.d=S/.16/d},r=(f,d,p,S,A,v,w)=>{f.p.set((d+S)/2,(p+A)/2,w),f.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(A-p,S-d)),e(f,Math.hypot(S-d,A-p)+v,v,v)},h=(f,d,p)=>q(F((f-d)/(p-d))),l=(f,d,p,S,A,v,w)=>{let N=Math.cos(S),B=Math.sin(S);f.p.set(d+A*N-v*B,p+A*B+v*N,w),f.q.setFromAxisAngle(C.set(0,0,1),S)};return(f,d,p)=>{let S=d/10%1,A=1-q(F((S-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(d*.2)*.18,0)),p.q.identity(),p.g=0,A<=.02){p.k=.001;return}let v=F(S/.45),w=h(S,.4,.55),N=(S-.55)*2.2%1;if(f<a){let B=q(F(v*1.6-i[f]/s*.6));if(B<=.01){p.k=.001;return}let X=Math.max(0,1-i[f]/(.093*3));p.p.set(y[2*f],y[2*f+1],-.15+.15*B+.05*X*Math.sin(d*2-i[f]*4)),e(p,.093*.82*B,.093*.82*B,.06+.1*X),p.g=.12+.5*X*w}else if(f===a){if(w<=.01){p.k=.001;return}let B=g+.45+.6*(1-w)-.06*Math.abs(Math.sin(w*Math.PI*2))*(1-w);p.p.set(_,B,.35),e(p,.24,.24,.24),p.g=1}else if(f===a+1){if(w<=.01){p.k=.001;return}r(p,_,g+.05,_,g+.33+.6*(1-w),.06,.3),p.g=.9}else if(f<a+18){if(S<.55){p.k=.001;return}let B=f-a-2,X=.12+N*.6,tt=B/16*Math.PI*2,st=(B+1)/16*Math.PI*2;r(p,_+Math.cos(tt)*X,g+Math.sin(tt)*X,_+Math.cos(st)*X,g+Math.sin(st)*X,.035,.05),p.g=.9*(1-N)}else{p.k=.001;return}p.p.applyQuaternion(R),p.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.6),f=-1.6,d=1.6,p=S=>[f+(d-f)*S,-.4+1.3*Math.sin(S*Math.PI)];if(i<2)e.p.set(i?d:f,-.55,0),y(e,i?.42:.5,i?.42:.5,.4),e.g=i?.15+.85*(l>.98?1:0):.6;else if(i<16){let S=i-2,A=p((S+.5)/14);e.p.set(A[0],A[1],0),y(e,.07,.07,.07),e.g=(S+.5)/14<l?.7:.2}else if(i===16){if(l<=.01||l>=.99){e.k=.001;return}let S=p(l);e.p.set(S[0],S[1],.08),y(e,.18,.18,.18),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.1,.5)*(1-_(r,.86,.94)),f=Math.abs(Math.sin(s*6))*.04*(l>.02&&l<.98?1:0);if(i===0)e.p.set(0,.05,-.1),y(e,.9,1,.5),e.g=.1;else if(i===1)e.p.set(0,-.25,.16),y(e,.26,.4,.04),e.g=.3+.5*(l>.98?1:0);else if(i===2)a(e,.3,.55,.3,1,.04,0),e.g=.4;else if(i===3)e.p.set(.44,.92+.02*Math.sin(s*3),0),y(e,.26,.15,.03),e.g=1;else if(i<8){let d=i-4,p=d<2?-1:1,S=d%2===0,A=p*(1.7-1.2*l);e.p.set(A,S?-.1+f:-.4+f,.2),y(e,S?.2:.26,S?.2:.42,.2),e.g=p<0?.55:.3}else if(i===8)a(e,-2,-.65,2,-.65,.04,0),e.g=.18;else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=d=>_(r,.1+d*.1,.22+d*.1),f=(d,p,S,A)=>{let v=[[-.12,.12],[.12,.12],[-.12,-.12],[.12,-.12]][A];d.p.set(p+v[0],S+v[1],.04),y(d,.16,.16,.06)};if(i<5){let d=i,p=-1.7+.9*d;e.p.set(p,0,0),y(e,.6,.6,.12),e.g=d===0?.3:.08}else if(i<25){let d=Math.floor((i-5)/4),p=(i-5)%4,S=d===0?1:l(d-1);if(S<=.01){e.k=.001;return}let A=-1.7+.9*d*S;f(e,A,0+.3*Math.sin(S*Math.PI)*(d?1:0),p),e.g=p===1?1:.5}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=[[-.55,.38],[.55,.38],[-.55,-.38],[.55,-.38]],f=Math.floor(r*4.4)%4,d=_(r,.55,.65)*(1-_(r,.88,.94));if(i<4)e.p.set(l[i][0],l[i][1],0),y(e,1,.68,.06),e.g=.08;else if(i<12){let p=Math.floor((i-4)/2),S=(i-4)%2===0;e.p.set(l[p][0],l[p][1]+(S?.08:-.2),.04),y(e,S?.2:.42,.2,.08),e.g=p===f?.7:.3}else if(i<16){let p=i-12,S=l[f],A=.52,v=.36;p===0?a(e,S[0]-A,S[1]+v,S[0]+A,S[1]+v,.05,.06):p===1?a(e,S[0]-A,S[1]-v,S[0]+A,S[1]-v,.05,.06):a(e,p===2?S[0]-A:S[0]+A,S[1]-v,p===2?S[0]-A:S[0]+A,S[1]+v,.05,.06),e.g=1}else if(i<19){if(d<=.01){e.k=.001;return}let p=1.55+.8*(1-d);i===16?(e.p.set(p,0,0),y(e,.5,.7,.04),e.g=.15):(e.p.set(p,.12-(i-17)*.2,.03),y(e,.32,.06,.02),e.g=.6)}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=F(r/.7)*10,f=Math.floor(i/20),d=i%20;if(f<10){let p=.26+f*.15,S=F(l-f);if(S<=.01){e.k=.001;return}let A=d/20*Math.PI*2,v=(d+1)/20*Math.PI*2,w=p*(.85+.15*S),N=B=>1+.05*Math.sin(B*3+f);a(e,Math.cos(A)*w*N(A),Math.sin(A)*w*N(A)*.95,Math.cos(v)*w*N(v),Math.sin(v)*w*N(v)*.95,.065+.025*(f===9?1:0),-f*.02),e.g=f===9?.4+.6*S:.2+.03*f}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.15,.45),f=_(r,.45,.55),d=1-l*(1-_(r,.85,.93)),p=[[-1.4,.7,.5],[1.3,.8,-.4],[-1.2,-.8,-.3],[1.4,-.6,.6]];if(i<4){let S=i,A=p[S][0]*d,v=-.3+S*.12+(p[S][1]-(-.3+S*.12))*d;e.p.set(A,v,S*.03),e.q.setFromAxisAngle(C.set(0,0,1),p[S][2]*d),y(e,1.1,.08,.75),e.g=S===3?.2+.8*f*(1-d):.15+.05*S}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=_(r,.15,.4)*(1-_(r,.8,.92)),f=[[-1.5,.7],[1.4,.8],[-1.3,-.8],[1.5,-.6],[0,1.1]];if(i<5){let d=f[i][0]*(1-l),p=f[i][1]*(1-l);e.p.set(d,p,0),e.q.setFromAxisAngle(C.set(0,0,1),(1-l)*(i-2)*.3),y(e,.45+.35*l,.45+.35*l,.4),e.g=l>.95?1:.18}else if(i<10){if(l>.9){e.k=.001;return}let d=f[i-5],p=f[(i-3)%5];a(e,d[0]*(1-l),d[1]*(1-l),p[0]*(1-l),p[1]*(1-l),.03,-.1),e.g=.12}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=r*2%1,f=-1.8+1.2*_(l,0,.4)-1*_(l,.45,.72),d=l>.38&&l<.5;if(i===0)e.p.set(1.1,0,0),y(e,.95,1.2,.05),e.g=.1;else if(i<4)e.p.set(1.1,.35-(i-1)*.25,.04),y(e,.6,.07,.02),e.g=.45;else if(i===4)e.p.set(-.3,0,.05),e.q.setFromAxisAngle(C.set(0,0,1),.4),y(e,.14,1.4,.3),e.g=d?1:.8;else if(i===5){if(l>.8){e.k=.001;return}e.p.set(f,0,.05),e.q.setFromAxisAngle($.set(0,1,0),s*5),y(e,.34,.34,.08),e.g=1}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(()=>{let y=(i,s,e,r)=>{i.k=s,i.h=e/.3/s,i.d=r/.16/s},a=(i,s,e,r,h,l,f)=>{i.p.set((s+r)/2,(e+h)/2,f),i.q.setFromAxisAngle(C.set(0,0,1),Math.atan2(h-e,r-s)),y(i,Math.hypot(r-s,h-e)+l,l,l)},_=(i,s,e)=>q(F((i-s)/(e-s))),g=(i,s,e,r,h,l,f)=>{let d=Math.cos(r),p=Math.sin(r);i.p.set(s+h*d-l*p,e+h*p+l*d,f),i.q.setFromAxisAngle(C.set(0,0,1),r)};return(i,s,e)=>{let r=s/10%1,h=1-q(F((r-.93)/.05));if(R.setFromEuler(lt.set(.12,Math.sin(s*.2)*.18,0)),e.q.identity(),e.g=0,h<=.02){e.k=.001;return}let l=d=>_(r,.08+d*.17,.22+d*.17),f=_(r,.62,.7);if(i<3)e.p.set(0,.55-i*.55,-.04),y(e,2.4,.28,.06),e.g=.06;else if(i<6){let d=i-3,p=2.3*l(d);if(p<=.01){e.k=.001;return}e.p.set(-1.15+p/2,.55-d*.55,.02),y(e,p,.2,.08),e.g=l(d)>.98?.7:.35}else if(i===6){if(f<=.01){e.k=.001;return}e.p.set(1.38,-.55,.1),e.q.setFromAxisAngle(C.set(0,0,1),Math.PI/4+s*2),y(e,.16*f,.16*f,.1),e.g=1}else if(i<9){if(f<=.01||f>=.99){e.k=.001;return}let d=s*9+(i-7)*Math.PI;e.p.set(1.38+Math.cos(d)*.25,-.55+Math.sin(d)*.25,.1),y(e,.05,.05,.05),e.g=.9}else{e.k=.001;return}e.p.applyQuaternion(R),e.q.premultiply(R)}})(),(M,y,a)=>{a.p.set(0,0,0),a.q.identity(),a.k=.001,a.g=0}],ne=M=>(y,a,_,g)=>{M(y,a,_,g),_.k<.003&&(_.h=_.d=1)},vt={spin:0,warm:0,core:0,full:0,up:0},Ut=Object.fromEntries([["sevenrings",{pose:[.25,.3,0],bulk:.95}],["tower",{pose:[.42,.7,0],bulk:.92,spin:.09}],["report",{pose:[.3,.12,-.06],bulk:.95}],["lens",{pose:[-.12,.42,.04],bulk:.9}],["server",{pose:[.34,.2,-.16],bulk:.74}],["shield",{pose:[.12,.2,0],bulk:.95,spin:.1,warm:.8,core:1}],["loop",{pose:[.18,-.4,.1],bulk:.86}],["stair",{pose:[.36,.1,0],bulk:.88,spin:.12,warm:.5}],["rings",{pose:[.16,-.65,.1],bulk:.8}],["sea",{pose:[.05,0,0],bulk:1,full:1}],["tap",{pose:[.1,0,0],bulk:1.15}],["lookup",{pose:[.1,0,0],bulk:.96}],["reflow",{pose:[.12,-.3,0],bulk:.95}],["key",{pose:[.2,-.45,.5],bulk:.88}],["bridge",{pose:[.26,.6,0],bulk:.82,up:.055}],["bubble",{pose:[.08,-.42,.02],bulk:.8,up:.055}],["cells",{pose:[.12,-.42,.02],bulk:.92}],["piles",{pose:[.3,.4,0],bulk:.92}],["block",{pose:[.45,.6,0],bulk:.95,spin:.1}],["flow",{pose:[.18,-.35,0],bulk:.76}],["lock",{pose:[.12,.5,0],bulk:1}],["gulf",{pose:[-.74,-.1,0],bulk:1}],["icons",{pose:[.1,-.45,.04],bulk:.95}],["scale",{pose:[.14,.3,0],bulk:.86,spin:.08}],["waves",{pose:[.42,.2,0],bulk:.94}],["devices",{pose:[.5,.3,0],bulk:1,spin:.12}],["seal",{pose:[.18,-.38,.05],bulk:.86}],["double",{pose:[.3,.6,0],bulk:.95}],["fan",{pose:[.1,-.3,.02],bulk:.95}],["squareup",{pose:[.14,.42,0],bulk:1.25}],["mirror",{pose:[.06,-.22,0],bulk:.9}],["book",{pose:[.62,-.35,.05],bulk:1}],["watch",{pose:[.1,-.35,.03],bulk:.92}],["chart",{pose:[.25,.5,0],bulk:.95}],["ledger",{pose:[.16,.42,0],bulk:.95}],["spread",{pose:[.15,0,0],bulk:.92}],["meetroom",{pose:[.14,-.72,.02],bulk:.8}],["frame",{pose:[.12,-.4,.02],bulk:.95}],["sorter",{pose:[.1,.3,0],bulk:.95}],["proof",{pose:[.1,-.35,.02],bulk:.92}],["tree",{pose:[.1,-.3,0],bulk:.9}],["graph",{pose:[.1,-.35,0],bulk:.92}],["orb",{pose:[.2,.3,0],bulk:.95,spin:.06}],["sources",{pose:[.12,-.6,.02],bulk:.9}],["radar",{pose:[.55,.25,0],bulk:.95}],["helix",{pose:[.25,.5,0],bulk:.95}],["rack",{pose:[.12,-.5,0],bulk:.95}],["year",{pose:[.1,.35,.02],bulk:.92}],["globe",{pose:[.25,-.3,0],bulk:.92}],["box",{pose:[.5,-.6,0],bulk:.9}],["tunnel",{pose:[0,-.25,0],bulk:.95}],["envelope",{pose:[.12,-.35,.02],bulk:.95}],["sort",{pose:[.15,.45,0],bulk:.92}],["pigeon",{pose:[.12,-.4,0],bulk:.92}],["stream",{pose:[.25,.35,0],bulk:.92}],["drawer",{pose:[.3,-.55,0],bulk:.95}],["cloud",{pose:[.15,-.3,0],bulk:.95}],["apart",{pose:[.25,.4,0],bulk:.92}],["orbit",{pose:[.1,-.3,0],bulk:.9}],["grow",{pose:[.45,.6,0],bulk:.92}],["nest",{pose:[.1,-.3,0],bulk:.9}],["scan",{pose:[.1,-.35,.02],bulk:.95}],["gaps",{pose:[.15,.75,0],bulk:.9}],["layers",{pose:[.45,-.5,0],bulk:.92}],["findings",{pose:[.1,.35,0],bulk:.92}],["fence",{pose:[.5,-.3,0],bulk:.92}],["vault",{pose:[.12,-.4,.02],bulk:.92}],["twin",{pose:[.1,.3,0],bulk:.95}],["code",{pose:[.08,-.35,.03],bulk:.88}],["crowd",{pose:[.55,.3,0],bulk:.95}],["gate",{pose:[.12,-.55,0],bulk:.92}],["mend",{pose:[.1,-.3,0],bulk:.9}],["alarm",{pose:[.1,.35,.02],bulk:.95}],["dome",{pose:[.35,-.3,0],bulk:.92}],["purge",{pose:[.12,.45,0],bulk:.92}],["barrier",{pose:[.4,-.95,0],bulk:.9}],["compass",{pose:[.45,-.3,0],bulk:.92}],["tangle",{pose:[.15,.4,0],bulk:.92}],["process",{pose:[.1,-.3,0],bulk:.92}],["coins",{pose:[.25,.35,0],bulk:.92}],["sign",{pose:[.3,-.5,0],bulk:.92}],["kit",{pose:[.3,-.4,0],bulk:.92}],["funnel",{pose:[.1,.35,0],bulk:.92}],["quad",{pose:[.15,-.35,0],bulk:.92}],["expand",{pose:[.2,.4,0],bulk:.9}],["checklist",{pose:[.08,-.35,.02],bulk:.92}],["thread",{pose:[.08,-.35,.02],bulk:.88}],["flood",{pose:[.15,.3,0],bulk:.92}],["router",{pose:[.1,-.3,0],bulk:.98}],["hub",{pose:[.5,.3,0],bulk:.95}],["verified",{pose:[.05,-.3,0],bulk:.9}],["split",{pose:[.25,-.35,0],bulk:.92}],["hourglass",{pose:[.12,.3,0],bulk:.88}],["folder",{pose:[.3,-.45,0],bulk:1.15}],["payback",{pose:[.2,.25,0],bulk:1.12}],["scales",{pose:[.1,-.3,0],bulk:.9}],["gallery",{pose:[.12,-.2,0],bulk:.85}],["stamp",{pose:[.3,-.45,0],bulk:1.05}],["signal",{pose:[.2,-.3,0],bulk:.9}],["plane",{pose:[.15,.3,0],bulk:.9}],["pin",{pose:[.45,-.4,0],bulk:.95}],["monolith",{pose:[.1,0,0],bulk:.9}],["roots",{pose:[.12,0,0],bulk:.9}],["radiate",{pose:[.4,0,0],bulk:.95}],["constellation",{pose:[.1,0,0],bulk:1.15}],["pillars",{pose:[.15,0,0],bulk:.95}],["keyhole",{pose:[.05,0,0],bulk:.95}],["doorway",{pose:[.25,0,0],bulk:.95}],["lifebuoy",{pose:[0,0,0],bulk:.95}],["lure",{pose:[.2,0,0],bulk:1.18}],["crack",{pose:[.05,0,0],bulk:.95}],["safe",{pose:[.1,0,0],bulk:.95}],["jar",{pose:[.15,0,0],bulk:.95}],["scroll",{pose:[.1,0,0],bulk:.95}],["linktree",{pose:[.1,0,0],bulk:1.05}],["stack",{pose:[.1,0,0],bulk:.95}],["editor",{pose:[.1,0,0],bulk:.68}],["brandmark",{pose:[.1,0,0],bulk:.95}],["refund",{pose:[.32,-.35,0],bulk:.95,warm:.5}],["paystreams",{pose:[.1,0,0],bulk:.84}],["plugs",{pose:[.1,0,0],bulk:.88}],["dash",{pose:[.1,-.2,0],bulk:1.12}],["route",{pose:[.1,0,0],bulk:.86}],["carriages",{pose:[.1,0,0],bulk:.82}],["homephone",{pose:[.1,0,0],bulk:1.3}],["weeks",{pose:[.1,0,0],bulk:1.05}],["listing",{pose:[.1,0,0],bulk:.9}],["buildstages",{pose:[.1,0,0],bulk:1.3}],["openday",{pose:[.1,0,0],bulk:.8,up:.05}],["untangle",{pose:[.1,0,0],bulk:.9}],["switches",{pose:[.1,0,0],bulk:.9}],["inboxtray",{pose:[.1,0,0],bulk:.9}],["parcel",{pose:[.1,0,0],bulk:.9}],["sync",{pose:[.1,0,0],bulk:1.08}],["directions",{pose:[.1,0,0],bulk:.95}],["filesdeck",{pose:[.1,0,0],bulk:.9}],["rebuild",{pose:[.1,0,0],bulk:1}],["askagain",{pose:[.1,0,0],bulk:1.1}],["move",{pose:[.1,0,0],bulk:.8,up:.055}],["teamboard",{pose:[.1,0,0],bulk:1.1,up:.055}],["switchtrack",{pose:[.1,0,0],bulk:1.2,up:.055}],["lockboard",{pose:[.1,0,0],bulk:1.05,up:.055}],["keyring",{pose:[.1,0,0],bulk:1.4,up:.055}],["quarantine",{pose:[.1,0,0],bulk:1.2,up:.055}],["planboard",{pose:[.1,0,0],bulk:1.35,up:.055}],["replydeck",{pose:[.1,0,0],bulk:1.35,up:.055}],["cardfan",{pose:[.08,-.3,.02],bulk:1}],["dominoes",{pose:[.15,.3,0],bulk:1}],["tagrail",{pose:[.1,-.3,0],bulk:.95}],["escalate",{pose:[.12,.3,0],bulk:1.25}],["grouppanel",{pose:[.1,-.3,0],bulk:1}],["datelist",{pose:[.1,0,0],bulk:1.2,up:.055}],["snapbill",{pose:[.08,-.3,.02],bulk:1.15}],["keypile",{pose:[.15,.3,0],bulk:1}],["docquartet",{pose:[.1,-.3,0],bulk:.95}],["relearn",{pose:[.12,.3,0],bulk:1.25}],["socket",{pose:[.1,-.3,0],bulk:1}],["twolane",{pose:[.1,0,0],bulk:1.2,up:.055}],["dunning",{pose:[.08,-.3,.02],bulk:1.15}],["putoff",{pose:[.15,.3,0],bulk:1}],["sequence",{pose:[.1,-.3,0],bulk:.95}],["tonedial",{pose:[.12,.3,0],bulk:1}],["ageshelf",{pose:[.1,-.3,0],bulk:1}],["paysteps",{pose:[.1,0,0],bulk:1.2,up:.055}],["masked",{pose:[.08,-.3,.02],bulk:1.1}],["handkey",{pose:[.15,.3,0],bulk:1.35}],["roundtable",{pose:[.1,-.3,0],bulk:1.35}],["pushback",{pose:[.15,.3,0],bulk:1.35}],["upline",{pose:[.1,-.3,0],bulk:1.35}],["twostep",{pose:[.15,.3,0],bulk:1.35}],["selfload",{pose:[.1,-.3,0],bulk:1.35}],["patchnote",{pose:[.15,.3,0],bulk:1.35}],["slotbox",{pose:[.1,-.3,0],bulk:1.35}],["focusring",{pose:[.15,.3,0],bulk:1.35}],["pagegate",{pose:[.1,-.3,0],bulk:1.2}],["fixblock",{pose:[.15,.3,0],bulk:1.35}],["lockedrows",{pose:[.15,.3,0],bulk:1.35}],["oddletter",{pose:[.1,-.3,0],bulk:1.2}],["haltcoin",{pose:[.15,.3,0],bulk:1.35}],["gridpin",{pose:[.15,.3,0],bulk:1.35}],["gentleprobe",{pose:[.1,-.3,0],bulk:1.2}],["threestages",{pose:[.15,.3,0],bulk:1.2}],["tubecapsule",{pose:[.1,-.3,0],bulk:1.2}],["fewfields",{pose:[.15,.3,0],bulk:1.35}],["onepath",{pose:[.1,-.3,0],bulk:1.35}],["spokes4",{pose:[.15,.3,0],bulk:1.35}],["expiry",{pose:[.1,-.3,0],bulk:1.2}],["rightsboard",{pose:[.15,.3,0],bulk:1.35}],["crumbs",{pose:[.15,.3,0],bulk:1.35}],["strikelist",{pose:[.1,-.3,0],bulk:1.35}],["sweepbar",{pose:[.15,.3,0],bulk:1.2}],["cornerseal",{pose:[.15,.3,0],bulk:1.35}],["spiritlevel",{pose:[.1,-.3,0],bulk:1.2}],["gavel",{pose:[.15,.3,0],bulk:1.35}],["newleaf",{pose:[.1,-.3,0],bulk:1.35}],["buildtrio",{pose:[.15,.3,0],bulk:1.35}],["runtrio",{pose:[.1,-.3,0],bulk:1.35}],["officeblock",{pose:[.15,.3,0],bulk:1.35}],["askbook",{pose:[.1,-.3,0],bulk:1.35}],["urgentflag",{pose:[.15,.3,0],bulk:1.35}],["ticketflow",{pose:[.1,-.3,0],bulk:1.3,up:.055}],["orbitcare",{pose:[.1,-.3,0],bulk:1.35}],["clipboardfill",{pose:[.15,.3,0],bulk:1.35}],["paperplane",{pose:[.08,-.3,.02],bulk:1.15}],["uaemap",{pose:[.15,.3,0],bulk:1.25}],["bahrainmap",{pose:[.1,-.3,0],bulk:1.45}],["longarc",{pose:[.1,-.3,0],bulk:1.35}],["meetup",{pose:[.15,.3,0],bulk:1.35}],["copyrow",{pose:[.1,-.3,0],bulk:1.35}],["callgrid",{pose:[.15,.3,0],bulk:1.35}],["treerings",{pose:[.1,-.3,0],bulk:1.3}],["neatstack",{pose:[.1,-.3,0],bulk:1.35}],["merge5",{pose:[.15,.3,0],bulk:1.35}],["nocoin",{pose:[.15,.3,0],bulk:1.35}],["finishbar",{pose:[.15,.3,0],bulk:1.35}],["quiet",{pose:[0,0,0],bulk:1}]].map(([M,y],a)=>[M,{...vt,...y,place:ne(Ht[a])}])),R=new Pe,Rt=new Pe,Bt=new Pe,lt=new Rn,Xt={p:new ct,q:new Pe,k:1,g:0,h:1,d:1},Yt={p:new ct,q:new Pe,k:1,g:0,h:1,d:1},de=new ct,xe=new Qt,se=new is(new Un(L0*.86,L0*.86,.05),new wi({color:"#ffffff",metalness:.9,roughness:.42}),Mr.length);se.frustumCulled=se.visible=!1;let De=new Qt("#143168"),we=new Qt("#ff9d2e").multiplyScalar(1.9);Mr.forEach((M,y)=>se.setColorAt(y,xe.copy(De).multiplyScalar(.55+M.luck*.6).lerp(we,M.light))),O.add(se);let We=-1,be=M=>{se.visible=M>.01,!(Math.abs(M-We)<5e-4)&&(We=M,Mr.forEach((y,a)=>{let _=q(F(M*2.6-y.far/5.6*1.3-y.luck*.3));Xt.q.setFromEuler(lt.set((y.luck-.5)*.3,(y.luck*7%1-.5)*.3,0)),se.setMatrixAt(a,gt.compose(Xt.p.set(y.x,y.y,(_-1)*.8),Xt.q,de.setScalar(Math.max(1e-4,_))))}),se.instanceMatrix.needsUpdate=!0)},Mn=[...document.querySelectorAll(".places li")],Re=document.querySelector(".plinth"),ln=(M,y)=>{M&&!G&&(M-=F(1-Re.getBoundingClientRect().top/Q-.3)*4),Mn.forEach((a,_)=>{let g=F(F(M)*4-3)*(_?F((y*5-(_-1)*.22-.5)*2):1);(g||a.style.opacity!=="0")&&(a.style.opacity=g),g&&(Xt.p.set(yi[_].x,yi[_].y,_?.2:.75).applyMatrix4(O.matrixWorld).project(o),a.style.transform=`translate(${(Xt.p.x+1)/2*qt}px,${(1-Xt.p.y)/2*Q}px)`)})},Xe=new ke(new On(26,20),new Le({transparent:!0,depthWrite:!1,blending:Ci,uniforms:{warm:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float warm;
        void main(){
          float l=pow(max(0.,1.-length(p)),2.);
          float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/255.;
          gl_FragColor=vec4(mix(vec3(.004,.022,.085),vec3(.03,.024,.05),warm)*l+grain,1.);
        }`}));Xe.position.z=-6,t.add(Xe);let en=innerWidth<700?350:900,ot=new Float32Array(en*3);for(let M=0;M<en;M++){let y=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*9;ot[M*3]=Math.cos(y)*a,ot[M*3+1]=(Math.random()-.5)*16,ot[M*3+2]=Math.sin(y)*a}let Ze=new Vs(new cn().setAttribute("position",new pn(ot,3)),new ss({color:"#8fb0ee",size:.018,transparent:!0,opacity:.55,depthWrite:!1}));t.add(Ze);let ve=new Ie(1,1,{type:Oe,samples:4}),ge=new mo(c,ve);ge.addPass(new go(t,o));let Dt=new _s(new Kt(1,1),.14,.5,1.1);ge.addPass(Dt),ge.addPass(new _o);let Ce=[1,1.25,1.5,1.5,2],$t=[!1,!1,!1,!0,!0],qt=1,Q=1,G=!0,ut=innerWidth*innerHeight>15e5?3:4,Et=()=>{qt=N0.clientWidth,Q=N0.clientHeight,G=qt>900;let M=F(devicePixelRatio,G?1.5:1,G?2:1.75),y=Math.max(1,Math.min(M,Ce[ut]));Dt.enabled=$t[ut],c.setPixelRatio(y),c.setSize(qt,Q,!1),ge.setPixelRatio(y),ge.setSize(qt,Q),o.aspect=qt/Q,o.updateProjectionMatrix()};addEventListener("resize",Et),Et();let xt,Ft,Lt=()=>{xt=[...document.querySelectorAll("main:not([hidden]) [data-scene], .foot")],Ft=xt.map(()=>0)};Lt();let _t=()=>{let M=scrollY,y=0;return xt.forEach((a,_)=>{let g=a.offsetTop,i=g+a.offsetHeight-innerHeight;M>=g&&(y=_),Ft[_]=F((M-g)/Math.max(1,i-g));let s=xt[_+1]?.offsetTop;s&&M>i&&M<s&&(y=_+q(F((M-i)/(s-i))))}),y},mt={x:0,y:0,tx:0,ty:0};matchMedia("(pointer: fine)").matches&&addEventListener("pointermove",M=>{mt.tx=M.clientX/innerWidth-.5,mt.ty=M.clientY/innerHeight-.5});let Pt=_t(),it=[...Ft],yt=0,pt=0,It=0,Ct=performance.now(),kt=Ct;addEventListener("pagechange",()=>{Lt(),Pt=_t(),it=[...Ft],_n=!0});let Wt=()=>({p:new ct,q:new Pe,k:0,g:0,h:1,d:1}),re=(M,y)=>{M.p.copy(y.p),M.q.copy(y.q),M.k=y.k,M.g=y.g,M.h=y.h,M.d=y.d},wt=Array.from({length:V},Wt),Zt=Array.from({length:V},Wt),Jt={x:0,y:0,z:0,size:1,slide:0,rise:0,core:0,land:0},Ot=document.querySelector(".view"),ue={...Jt},pe="",_n=!1,In=1,ri=0,yo=(M,y,a)=>{let _=document.documentElement.dataset.menu??"";(_!==pe||_n)&&(_!==pe&&(ri=xs?.9:0),pe=_,_n=!1,wt.forEach((st,rt)=>re(Zt[rt],st)),ue={...Jt},In=xs?1:0),In=Math.min(1,In+a/1.1),ri=Math.min(.9,ri+a/2.2);let g=xt.length-1,i=Math.min(g,Math.floor(Pt)),s=Math.min(g,i+1),e=pe?0:Pt-i,r=q(e),h=Ut[pe||xt[i].dataset.scene],l=Ut[pe||xt[s].dataset.scene],f=pe?ri:it[i],d=pe?0:it[s],p=(st,rt)=>rt.full?0:st.classList.contains("right")?-.22:.238,S=pe||G?0:Ne(+(xt[i].dataset.tight??0),+(xt[s].dataset.tight??0),r),A=st=>Ne(h[st],l[st],r),v=st=>q(F(Math.max(h[st]&&1-e*1.6,l[st]&&1-(1-e)*1.6)));for(let st=0;st<V;st++){Xt.h=Xt.d=Yt.h=Yt.d=1,h.place(st,It,Xt,f);let rt=q(F(e*1.5-et[st]*.5));if(rt>0){l.place(st,It,Yt,d),Xt.p.lerp(Yt.p,rt),Xt.q.slerp(Yt.q,rt),Xt.k=Ne(Xt.k,Yt.k,rt),Xt.g=Ne(Xt.g,Yt.g,rt),Xt.h=Ne(Xt.h,Yt.h,rt),Xt.d=Ne(Xt.d,Yt.d,rt);let dt=Math.sin(rt*Math.PI);Xt.p.multiplyScalar(1+dt*(.12+et[st*7%V]*.4)),Xt.q.multiply(R.setFromAxisAngle(z.set(.6,.8,0),dt*(et[st]-.5)*3))}if(In<1){let dt=q(F(In*1.5-et[st]*.5)),St=Zt[st],Nt=Math.sin(dt*Math.PI);Xt.p.lerpVectors(St.p,Xt.p,dt).multiplyScalar(1+Nt*(.1+et[st*7%V]*.35)),Xt.q.copy(Rt.copy(St.q).slerp(Xt.q,dt)).multiply(R.setFromAxisAngle(z.set(.6,.8,0),Nt*(et[st]-.5)*2.5));for(let jt of["k","g","h","d"])Xt[jt]=Ne(St[jt],Xt[jt],dt)}if(re(wt[st],Xt),y<1){let dt=1-q(F(y*1.5-et[st]*.5));Xt.p.multiplyScalar(1+dt*(1.5+et[st]*4)),Xt.k*=1-dt}K.setMatrixAt(st,gt.compose(Xt.p,Xt.q,de.set(Xt.k,Xt.k*Xt.h,Xt.k*Xt.d))),K.setColorAt(st,xe.copy(at).lerp(ht,Xt.g))}K.instanceMatrix.needsUpdate=K.instanceColor.needsUpdate=!0;let w=st=>Ne(h.pose[st],l.pose[st],r),N=A("spin")*It,B=pe&&!G?Ot.getBoundingClientRect():null,X={x:w(0),y:w(1)+N,z:w(2),size:B?h.bulk*Math.min(B.height*1.1,B.width*1.05)/Q:pe?h.bulk*Math.min(.74,.4*qt/Q):Ne(M,1,A("full"))*A("bulk")*(1-S*.3),slide:B?(B.left+B.width/2)/qt-.5:pe?.325:G?Ne(p(xt[i],h),p(xt[s],l),r):0,rise:B?.5-(B.top+B.height/2)/Q:G?0:Ne(.22,.12,A("full"))+A("up")+S*.065,core:v("core"),land:pe?0:Ne(+(h===Ut.gulf),+(l===Ut.gulf),r)};if(X.land>0){let st=F(1-Re.getBoundingClientRect().top/Q),rt=Q/6.54,dt=G?Math.min(1.06,qt/1340/(Q/810))*Math.min(1,(1-st)*1.4):.7*qt/390/(Q/844),St={size:dt,slide:.45-2.5*rt*dt/qt,rise:G?st/2-.02:st*.3-.12};for(let Nt in St)X[Nt]=Ne(X[Nt],St[Nt],X.land)}ue.y+=Math.round((X.y-ue.y)/W)*W;let tt=q(In);Xe.material.uniforms.warm.value=Ne(Xe.material.uniforms.warm.value,A("warm"),xs?1:.12);for(let st in X)Jt[st]=Ne(ue[st],X[st],tt);Z.visible=Jt.core>.01,Z.scale.setScalar(Math.max(.001,Jt.core)*(1+Math.sin(It*1.6)*.03)),O.rotation.set(Jt.x+mt.y*.22,Jt.y+mt.x*.45+Math.sin(It*.25)*.06,Jt.z),O.scale.setScalar(Jt.size),o.setViewOffset(qt,Q,-qt*Jt.slide,Q*Jt.rise,qt,Q),be(Jt.land)},ys=M=>{requestAnimationFrame(ys);let y=M-Ct,a=Math.min(.05,y/1e3);In<1?pt=yt=0:M-kt>900&&y<400&&(pt++,yt+=y,pt===20&&(ut>0&&yt/pt>21&&(ut=Math.max(0,ut-(yt/pt>34?2:1)),Et()),pt=yt=0)),Ct=M,xs||(It+=a);let _=_t(),g=xs?1:1-Math.exp(-a*7);Pt=Ne(Pt,_,g),Ft.forEach((e,r)=>{it[r]=Ne(it[r],e,g)}),mt.x=Ne(mt.x,mt.tx,g*.5),mt.y=Ne(mt.y,mt.ty,g*.5);let i=xs?1:1-Math.pow(1-F((M-kt)/2600),3),s=G?1:F(qt/430,.72,1.15)*.6;yo(s,i,a),Ze.rotation.y=It*.012+Pt*.2,Ze.position.y=Pt*.25,o.position.set(mt.x*.6,.25-mt.y*.5,Ne(12.5,11.4,i)),o.lookAt(0,0,0),se.visible&&(O.updateMatrixWorld(),o.updateMatrixWorld()),ln(Jt.land,it[xt.length-1]),ge.render(a)};requestAnimationFrame(ys)}try{b1()}catch(c){console.warn("3D is not available here; showing the plain page.",c),document.documentElement.classList.add("flat")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
