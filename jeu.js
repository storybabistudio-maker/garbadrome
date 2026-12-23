var nx=0,sp=1,ix=2;var wl=1,Xu=2,Ja=3,ur=0,Un=1,bt=2,Gr=0,Ka=1,Vr=2,rp=3,ap=4,sx=5;var Wr=100,rx=101,ax=102,ox=103,lx=104,cx=200,ux=201,hx=202,dx=203,op=204,lp=205,fx=206,px=207,mx=208,gx=209,xx=210,vx=211,yx=212,_x=213,bx=214,pu=0,mu=1,gu=2,Na=3,xu=4,vu=5,yu=6,_u=7,cp=0,Mx=1,Sx=2,_s=0,up=1,hp=2,dp=3,fp=4,pp=5,mp=6,gp=7,Yf="attached",Ex="detached",xp=300,Ws=301,hr=302,Al=303,Rl=304,Br=1e3,ms=1001,bu=1002,nn=1003,Yu=1004;var vp=1005;var Kn=1006,Tx=1007;var qr=1008;var li=1009,yp=1010,_p=1011,Qa=1012,ju=1013,es=1014,ci=1015,ts=1016,Zu=1017,Ju=1018,$r=1020,bp=35902,Mp=35899,Sp=1021,Ep=1022,Fi=1023,xs=1026,bs=1027,Ku=1028,Qu=1029,dr=1030,eh=1031;var th=1033,Cl=33776,Pl=33777,Il=33778,Ll=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,lh=37496,ch=37488,uh=37489,Dl=37490,hh=37491,dh=37808,fh=37809,ph=37810,mh=37811,gh=37812,xh=37813,vh=37814,yh=37815,_h=37816,bh=37817,Mh=37818,Sh=37819,Eh=37820,Th=37821,wh=36492,Ah=36494,Rh=36495,Ch=36283,Ph=36284,Nl=36285,Ih=36286;var nl=2300,Mu=2301,hu=2302,jf=2303,Zf=2400,Jf=2401,Kf=2402;var wx=3200;var Lh=0,Ax=1,qs="",Xt="srgb",il="srgb-linear",sl="linear",Nt="srgb";var du=7680;var Rx=519,Cx=512,Px=513,Ix=514,Tp=515,Lx=516,Dx=517,wp=518,Ap=519,Rp=35044;var Cp="300 es",Bi=2e3,Ua=2001;function $b(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Xb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xb.Float16Array=Float16Array);function Yb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nx(){let n=Ba("canvas");return n.style.display="block",n}var fg={},Oa=null;function rl(...n){let e="THREE."+n.shift();Oa?Oa("log",e,...n):console.log(e,...n)}function Ux(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=Ux(n);let e="THREE."+n.shift();if(Oa)Oa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Ux(n);let e="THREE."+n.shift();if(Oa)Oa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gs(...n){let e=n.join(" ");e in fg||(fg[e]=!0,Ve(...n))}function Bx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ox={[pu]:pu,[gu]:yu,[xu]:xu,[Na]:vu,[mu]:mu,[yu]:gu,[_u]:_u,[vu]:Na},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _f=Math.PI/180,Su=180/Math.PI;function fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function jb(n,e){return(n%e+e)%e}function bf(n,e,t){return(1-t)*n+t*e}function Dh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function zx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Np=class Np{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Np.prototype.isVector2=!0;var ke=Np,bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],u=i[s+1],h=i[s+2],p=i[s+3],d=r[a+0],x=r[a+1],f=r[a+2],y=r[a+3];if(p!==y||l!==d||u!==x||h!==f){let m=l*d+u*x+h*f+p*y;m<0&&(d=-d,x=-x,f=-f,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+d*o,u=u*g+x*o,h=h*g+f*o,p=p*g+y*o}else{l=l*g+d*o,u=u*g+x*o,h=h*g+f*o,p=p*g+y*o;let _=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=_,u*=_,h*=_,p*=_}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],h=i[s+3],p=r[a],d=r[a+1],x=r[a+2],f=r[a+3];return e[t]=o*f+h*p+l*x-u*d,e[t+1]=l*f+h*d+u*p-o*x,e[t+2]=u*f+h*x+o*d-l*p,e[t+3]=h*f-o*p-l*d-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(s/2),p=o(r/2),d=l(i/2),x=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*p+u*x*f,this._y=u*x*p-d*h*f,this._z=u*h*f+d*x*p,this._w=u*h*p-d*x*f;break;case"YXZ":this._x=d*h*p+u*x*f,this._y=u*x*p-d*h*f,this._z=u*h*f-d*x*p,this._w=u*h*p+d*x*f;break;case"ZXY":this._x=d*h*p-u*x*f,this._y=u*x*p+d*h*f,this._z=u*h*f+d*x*p,this._w=u*h*p-d*x*f;break;case"ZYX":this._x=d*h*p-u*x*f,this._y=u*x*p+d*h*f,this._z=u*h*f-d*x*p,this._w=u*h*p+d*x*f;break;case"YZX":this._x=d*h*p+u*x*f,this._y=u*x*p+d*h*f,this._z=u*h*f-d*x*p,this._w=u*h*p-d*x*f;break;case"XZY":this._x=d*h*p-u*x*f,this._y=u*x*p-d*h*f,this._z=u*h*f+d*x*p,this._w=u*h*p+d*x*f;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(i>o&&i>p){let x=2*Math.sqrt(1+i-o-p);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(o>p){let x=2*Math.sqrt(1+o-i-p);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+p-i-o);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-i*u,this._z=r*h+a*u+i*l-s*o,this._w=a*h-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Up=class Up{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*u+a*p-o*h,this.y=i+l*h+o*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mf.copy(this).projectOnVector(e),this.sub(Mf)}reflect(e){return this.sub(Mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Up.prototype.isVector3=!0;var D=Up,Mf=new D,pg=new bi,Bp=class Bp{constructor(e,t,i,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u)}set(e,t,i,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],h=i[4],p=i[7],d=i[2],x=i[5],f=i[8],y=s[0],m=s[3],g=s[6],_=s[1],w=s[4],T=s[7],R=s[2],S=s[5],v=s[8];return r[0]=a*y+o*_+l*R,r[3]=a*m+o*w+l*S,r[6]=a*g+o*T+l*v,r[1]=u*y+h*_+p*R,r[4]=u*m+h*w+p*S,r[7]=u*g+h*T+p*v,r[2]=d*y+x*_+f*R,r[5]=d*m+x*w+f*S,r[8]=d*g+x*T+f*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-i*r*h+i*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*l-h*r,x=u*r-a*l,f=t*p+i*d+s*x;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=p*y,e[1]=(s*u-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(i*l-u*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bp.prototype.isMatrix3=!0;var nt=Bp,Sf=new nt,mg=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gg=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zb(){let n={enabled:!0,workingColorSpace:il,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=Da(s.r),s.g=Da(s.g),s.b=Da(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?sl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[il]:{primaries:e,whitePoint:i,transfer:sl,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var yt=Zb();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pa,Eu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pa===void 0&&(pa=Ba("canvas")),pa.width=e.width,pa.height=e.height;let s=pa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=pa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ks(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jb=0,Fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ef(s[a].image)):r.push(Ef(s[a]))}else r=Ef(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Kb=0,Tf=new D,Gn=class n extends vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ms,s=ms,r=Kn,a=qr,o=Fi,l=li,u=n.DEFAULT_ANISOTROPY,h=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=fr(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case bu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case bu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=xp;Gn.DEFAULT_ANISOTROPY=1;var Op=class Op{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],d=l[1],x=l[5],f=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(f+m)<.1&&Math.abs(u+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(u+1)/2,T=(x+1)/2,R=(g+1)/2,S=(h+d)/4,v=(p+y)/4,E=(f+m)/4;return w>T&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=v/i):T>R?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=E/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-f)*(m-f)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(p-y)/_,this.z=(d-h)/_,this.w=Math.acos((u+x+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Op.prototype.isVector4=!0;var At=Op,Tu=class extends vs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},al=class extends Gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wu=class extends Gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $u=class $u{constructor(e,t,i,s,r,a,o,l,u,h,p,d,x,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u,h,p,d,x,f,y,m)}set(e,t,i,s,r,a,o,l,u,h,p,d,x,f,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=p,g[14]=d,g[3]=x,g[7]=f,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $u().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ma.setFromMatrixColumn(e,0).length(),r=1/ma.setFromMatrixColumn(e,1).length(),a=1/ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,x=a*p,f=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=x+f*u,t[5]=d-y*u,t[9]=-o*l,t[2]=y-d*u,t[6]=f+x*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,x=l*p,f=u*h,y=u*p;t[0]=d+y*o,t[4]=f*o-x,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=x*o-f,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,x=l*p,f=u*h,y=u*p;t[0]=d-y*o,t[4]=-a*p,t[8]=f+x*o,t[1]=x+f*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,x=a*p,f=o*h,y=o*p;t[0]=l*h,t[4]=f*u-x,t[8]=d*u+y,t[1]=l*p,t[5]=y*u+d,t[9]=x*u-f,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,x=a*u,f=o*l,y=o*u;t[0]=l*h,t[4]=y-d*p,t[8]=f*p+x,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=x*p+f,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*l,x=a*u,f=o*l,y=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=d*p+y,t[5]=a*h,t[9]=x*p-f,t[2]=f*p-x,t[6]=o*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qb,e,eM)}lookAt(e,t,i){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),nr.crossVectors(i,vi),nr.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),nr.crossVectors(i,vi)),nr.normalize(),Dc.crossVectors(vi,nr),s[0]=nr.x,s[4]=Dc.x,s[8]=vi.x,s[1]=nr.y,s[5]=Dc.y,s[9]=vi.y,s[2]=nr.z,s[6]=Dc.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],h=i[1],p=i[5],d=i[9],x=i[13],f=i[2],y=i[6],m=i[10],g=i[14],_=i[3],w=i[7],T=i[11],R=i[15],S=s[0],v=s[4],E=s[8],P=s[12],C=s[1],A=s[5],I=s[9],N=s[13],O=s[2],z=s[6],W=s[10],k=s[14],j=s[3],$=s[7],ee=s[11],Ee=s[15];return r[0]=a*S+o*C+l*O+u*j,r[4]=a*v+o*A+l*z+u*$,r[8]=a*E+o*I+l*W+u*ee,r[12]=a*P+o*N+l*k+u*Ee,r[1]=h*S+p*C+d*O+x*j,r[5]=h*v+p*A+d*z+x*$,r[9]=h*E+p*I+d*W+x*ee,r[13]=h*P+p*N+d*k+x*Ee,r[2]=f*S+y*C+m*O+g*j,r[6]=f*v+y*A+m*z+g*$,r[10]=f*E+y*I+m*W+g*ee,r[14]=f*P+y*N+m*k+g*Ee,r[3]=_*S+w*C+T*O+R*j,r[7]=_*v+w*A+T*z+R*$,r[11]=_*E+w*I+T*W+R*ee,r[15]=_*P+w*N+T*k+R*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],d=e[10],x=e[14],f=e[3],y=e[7],m=e[11],g=e[15],_=l*x-u*d,w=o*x-u*p,T=o*d-l*p,R=a*x-u*h,S=a*d-l*h,v=a*p-o*h;return t*(y*_-m*w+g*T)-i*(f*_-m*R+g*S)+s*(f*w-y*R+g*v)-r*(f*T-y*S+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-o*u)-i*(r*h-o*l)+s*(r*u-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],d=e[10],x=e[11],f=e[12],y=e[13],m=e[14],g=e[15],_=t*o-i*a,w=t*l-s*a,T=t*u-r*a,R=i*l-s*o,S=i*u-r*o,v=s*u-r*l,E=h*y-p*f,P=h*m-d*f,C=h*g-x*f,A=p*m-d*y,I=p*g-x*y,N=d*g-x*m,O=_*N-w*I+T*A+R*C-S*P+v*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*N-l*I+u*A)*z,e[1]=(s*I-i*N-r*A)*z,e[2]=(y*v-m*S+g*R)*z,e[3]=(d*S-p*v-x*R)*z,e[4]=(l*C-a*N-u*P)*z,e[5]=(t*N-s*C+r*P)*z,e[6]=(m*T-f*v-g*w)*z,e[7]=(h*v-d*T+x*w)*z,e[8]=(a*I-o*C+u*E)*z,e[9]=(i*C-t*I-r*E)*z,e[10]=(f*S-y*T+g*_)*z,e[11]=(p*T-h*S-x*_)*z,e[12]=(o*P-a*A-l*E)*z,e[13]=(t*A-i*P+s*E)*z,e[14]=(y*w-f*R-m*_)*z,e[15]=(h*R-p*w+d*_)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+i,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,p=o+o,d=r*u,x=r*h,f=r*p,y=a*h,m=a*p,g=o*p,_=l*u,w=l*h,T=l*p,R=i.x,S=i.y,v=i.z;return s[0]=(1-(y+g))*R,s[1]=(x+T)*R,s[2]=(f-w)*R,s[3]=0,s[4]=(x-T)*S,s[5]=(1-(d+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(f+w)*v,s[9]=(m-_)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ma.set(s[0],s[1],s[2]).length(),o=ma.set(s[4],s[5],s[6]).length(),l=ma.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yi.copy(this);let u=1/a,h=1/o,p=1/l;return Yi.elements[0]*=u,Yi.elements[1]*=u,Yi.elements[2]*=u,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=p,Yi.elements[9]*=p,Yi.elements[10]*=p,t.setFromRotationMatrix(Yi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Bi,l=!1){let u=this.elements,h=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),x=(i+s)/(i-s),f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===Bi)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ua)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=f,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bi,l=!1){let u=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),x=-(i+s)/(i-s),f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===Bi)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ua)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=f,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$u.prototype.isMatrix4=!0;var ht=$u,ma=new D,Yi=new ht,Qb=new D(0,0,0),eM=new D(1,1,1),nr=new D,Dc=new D,vi=new D,xg=new ht,vg=new bi,Ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],p=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vg.setFromEuler(this),this.setFromQuaternion(vg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tM=0,yg=new D,ga=new bi,Us=new ht,Nc=new D,Wo=new D,nM=new D,iM=new bi,_g=new D(1,0,0),bg=new D(0,1,0),Mg=new D(0,0,1),Sg={type:"added"},sM={type:"removed"},xa={type:"childadded",child:null},wf={type:"childremoved",child:null},Af=!0,Rf=!0,Lt=class n extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Ki,i=new bi,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new nt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Af,this.matrixWorldAutoUpdate=Rf,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(_g,e)}rotateY(e){return this.rotateOnAxis(bg,e)}rotateZ(e){return this.rotateOnAxis(Mg,e)}translateOnAxis(e,t){return yg.copy(e).applyQuaternion(this.quaternion),this.position.add(yg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_g,e)}translateY(e){return this.translateOnAxis(bg,e)}translateZ(e){return this.translateOnAxis(Mg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nc.copy(e):Nc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(Wo,Nc,this.up):Us.lookAt(Nc,Wo,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),ga.setFromRotationMatrix(Us),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sg),xa.child=e,this.dispatchEvent(xa),xa.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sM),wf.child=e,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Us.multiply(e.parent.matrixWorld)),e.applyMatrix4(Us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sg),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,nM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,iM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),x=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Af}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Af=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rf=e}};Lt.DEFAULT_UP=new D(0,1,0);var We=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rM={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(u,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),x=.02,f=.005;u.inputState.pinching&&d>x+f?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=x-f&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Cf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=jb(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Cf(a,r,e+1/3),this.g=Cf(a,r,e),this.b=Cf(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=kx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return yt.workingToColorSpace(Hn.copy(this),e),Math.round(_t(Hn.r*255,0,255))*65536+Math.round(_t(Hn.g*255,0,255))*256+Math.round(_t(Hn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Xt){yt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Ir),ji.s===0&&(ji.h=Ir.h),Ir.s===0&&(Ir.h=ji.h);let i=bf(ji.h,Ir.h,t),s=bf(ji.s,Ir.s,t),r=bf(ji.l,Ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Re;Re.NAMES=kx;var ol=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ha=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new D,Bs=new D,Pf=new D,Os=new D,va=new D,ya=new D,Eg=new D,If=new D,Lf=new D,Df=new D,Nf=new At,Uf=new At,Bf=new At,Ga=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zi.subVectors(s,t),Bs.subVectors(i,t),Pf.subVectors(e,t);let a=Zi.dot(Zi),o=Zi.dot(Bs),l=Zi.dot(Pf),u=Bs.dot(Bs),h=Bs.dot(Pf),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,x=(u*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-x-f,f,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Os.x),l.addScaledVector(a,Os.y),l.addScaledVector(o,Os.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Nf.setScalar(0),Uf.setScalar(0),Bf.setScalar(0),Nf.fromBufferAttribute(e,t),Uf.fromBufferAttribute(e,i),Bf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nf,r.x),a.addScaledVector(Uf,r.y),a.addScaledVector(Bf,r.z),a}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),Bs.subVectors(e,t),Zi.cross(Bs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),Zi.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;va.subVectors(s,i),ya.subVectors(r,i),If.subVectors(e,i);let l=va.dot(If),u=ya.dot(If);if(l<=0&&u<=0)return t.copy(i);Lf.subVectors(e,s);let h=va.dot(Lf),p=ya.dot(Lf);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*u;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(va,a);Df.subVectors(e,r);let x=va.dot(Df),f=ya.dot(Df);if(f>=0&&x<=f)return t.copy(r);let y=x*u-l*f;if(y<=0&&u>=0&&f<=0)return o=u/(u-f),t.copy(i).addScaledVector(ya,o);let m=h*f-x*p;if(m<=0&&p-h>=0&&x-f>=0)return Eg.subVectors(r,s),o=(p-h)/(p-h+(x-f)),t.copy(s).addScaledVector(Eg,o);let g=1/(m+y+d);return a=y*g,o=d*g,t.copy(i).addScaledVector(va,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uc.copy(i.boundingBox)),Uc.applyMatrix4(e.matrixWorld),this.union(Uc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qo),Bc.subVectors(this.max,qo),_a.subVectors(e.a,qo),ba.subVectors(e.b,qo),Ma.subVectors(e.c,qo),!Of(aM,_a,ba,Ma,Bc)))return!1;ir.subVectors(ba,_a),sr.subVectors(Ma,ba),Lr.subVectors(_a,Ma);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Lr.z,Lr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Lr.z,0,-Lr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Lr.y,Lr.x,0];return Of(t,_a,ba,Ma,Bc)?(Oc.crossVectors(ir,sr),t=[Oc.x,Oc.y,Oc.z],Of(t,_a,ba,Ma,Bc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fs=[new D,new D,new D,new D,new D,new D,new D,new D],Ji=new D,Uc=new Vn,_a=new D,ba=new D,Ma=new D,ir=new D,sr=new D,Lr=new D,qo=new D,Bc=new D,Oc=new D,Dr=new D,aM=[1,0,0,0,1,0,0,0,1];function Of(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Dr.fromArray(n,r);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=e.dot(Dr),u=t.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var pn=new D,Fc=new ke,oM=0,Yt=class extends vs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rp,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fc.fromBufferAttribute(this,t),Fc.applyMatrix3(e),this.setXY(t,Fc.x,Fc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zx(e,this.array)}};var ll=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},lM=new Vn,$o=new D,Ff=new D,ei=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Ff)),this.expandByPoint($o.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cM=0,Ui=new ht,zf=new Lt,Sa=new D,yi=new Vn,Xo=new Vn,fs=new D,zc=new D,kc=new D,sn=class n extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($b(e)?cl:ll)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(zc.addVectors(this.boundingBox.min,yi.min),kc.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(zc),this.boundingBox.expandByPoint(kc)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xo.setFromBufferAttribute(o),this.morphTargetsRelative?(zc.addVectors(yi.min,Xo.min),kc.addVectors(yi.max,Xo.max),yi.expandByPoint(zc),yi.expandByPoint(kc)):(yi.expandByPoint(Xo.min),yi.expandByPoint(Xo.max))}yi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)fs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)fs.fromBufferAttribute(o,u),l&&(Sa.fromBufferAttribute(e,u),fs.add(Sa)),s=Math.max(s,i.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;let h=new D,p=new D,d=new D,x=new ke,f=new ke,y=new ke,m=new D,g=new D;function _(P,C,A){u[P]=u[C]=u[A]=1,h.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),x.fromBufferAttribute(r,P),f.fromBufferAttribute(r,C),y.fromBufferAttribute(r,A),p.sub(h),d.sub(h),f.sub(x),y.sub(x);let I=1/(f.x*y.y-y.x*f.y);isFinite(I)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(p,-y.x).multiplyScalar(I),o[P].add(m),o[C].add(m),o[A].add(m),l[P].add(g),l[C].add(g),l[A].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,C=w.length;P<C;++P){let A=w[P],I=A.start,N=A.count;for(let O=I,z=Math.min(e.count,I+N);O<z;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new D,R=new D,S=new D,v=new D;function E(P){S.fromBufferAttribute(s,P),v.copy(S);let C=o[P];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),R.crossVectors(v,C);let I=R.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,I)}for(let P=0,C=i.count;P<C;++P)u[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,u=new D,h=new D,p=new D;if(e)for(let d=0,x=e.count;d<x;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),o.add(h),l.add(h),u.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(l.length*h),x=0,f=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*h;for(let g=0;g<h;g++)d[f++]=u[x++]}return new Yt(d,h,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],x=e(d,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,d=u.length;p<d;p++){let x=u[p];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,x=p.length;d<x;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rp,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Tg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Jn=new D,ul=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Nh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zx(e,this.data.array)}},kf=new D,uM=new D,hM=new nt,_i=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=kf.subVectors(i,t).cross(uM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(kf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hM.getNormalMatrix(e),s=this.coplanarPoint(kf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dM=0,ys=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Ka,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=op,this.blendDst=lp,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=du,this.stencilZFail=du,this.stencilZPass=du,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hs=class extends ys{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ea,Yo=new D,Ta=new D,wa=new D,Aa=new ke,jo=new ke,Hx=new ht,Hc=new D,Zo=new D,Gc=new D,wg=new ke,Hf=new ke,Ag=new ke,Gs=class extends Lt{constructor(e=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",Ea===void 0){Ea=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Au(t,5);Ea.setIndex([0,1,2,0,2,3]),Ea.setAttribute("position",new ul(i,3,0,!1)),Ea.setAttribute("uv",new ul(i,2,3,!1))}this.geometry=Ea,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),Hx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-wa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Vc(Hc.set(-.5,-.5,0),wa,a,Ta,s,r),Vc(Zo.set(.5,-.5,0),wa,a,Ta,s,r),Vc(Gc.set(.5,.5,0),wa,a,Ta,s,r),wg.set(0,0),Hf.set(1,0),Ag.set(1,1);let o=e.ray.intersectTriangle(Hc,Zo,Gc,!1,Yo);if(o===null&&(Vc(Zo.set(-.5,.5,0),wa,a,Ta,s,r),Hf.set(0,1),o=e.ray.intersectTriangle(Hc,Gc,Zo,!1,Yo),o===null))return;let l=e.ray.origin.distanceTo(Yo);l<e.near||l>e.far||t.push({distance:l,point:Yo.clone(),uv:Ga.getInterpolation(Yo,Hc,Zo,Gc,wg,Hf,Ag,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vc(n,e,t,i,s,r){Aa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(jo.x=r*Aa.x-s*Aa.y,jo.y=s*Aa.x+r*Aa.y):jo.copy(Aa),n.copy(e),n.x+=jo.x,n.y+=jo.y,n.applyMatrix4(Hx)}var zs=new D,Gf=new D,Wc=new D,qc=new D,Or=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gf.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),qc.copy(this.origin).sub(Gf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wc),o=qc.dot(this.direction),l=-qc.dot(Wc),u=qc.lengthSq(),h=Math.abs(1-a*a),p,d,x,f;if(h>0)if(p=a*l-o,d=a*o-l,f=r*h,p>=0)if(d>=-f)if(d<=f){let y=1/h;p*=y,d*=y,x=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;else d<=-f?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+u):d<=f?(p=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Gf).addScaledVector(Wc,d),x}intersectSphere(e,t){if(e.radius<0)return null;zs.subVectors(e.center,this.origin);let i=zs.dot(this.direction),s=zs.dot(zs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,x=e.z-a.z,f=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,T=Math.abs(l),R=Math.abs(u),S=Math.abs(h),v,E,P,C,A,I,N,O,z,W,k,j;if(T>=R&&T>=S?(P=l,I=p,z=f,j=g,l>=0?(v=u,E=h,C=d,A=x,N=y,O=m,W=_,k=w):(v=h,E=u,C=x,A=d,N=m,O=y,W=w,k=_)):R>=S?(P=u,I=d,z=y,j=_,u>=0?(v=h,E=l,C=x,A=p,N=m,O=f,W=w,k=g):(v=l,E=h,C=p,A=x,N=f,O=m,W=g,k=w)):(P=h,I=x,z=m,j=w,h>=0?(v=l,E=u,C=p,A=d,N=f,O=y,W=g,k=_):(v=u,E=l,C=d,A=p,N=y,O=f,W=_,k=g)),P===0)return null;let $=v/P,ee=E/P,Ee=1/P,Pe=C-$*I,Xe=A-ee*I,X=N-$*z,me=O-ee*z,Ie=W-$*j,He=k-ee*j,we=Ie*me-He*X,ot=Pe*He-Xe*Ie,dn=X*Xe-me*Pe;if(s){if(we<0||ot<0||dn<0)return null}else if((we<0||ot<0||dn<0)&&(we>0||ot>0||dn>0))return null;let Ye=we+ot+dn;if(Ye===0)return null;let Bt=Ee*(we*I+ot*z+dn*j);return(Ye>0?Bt<0:Bt>0)?null:this.at(Bt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rg=new ht,Nr=new Or,$c=new ei,Cg=new D,Xc=new D,Yc=new D,jc=new D,Pg=new D,Ig=new D,Lg=new D,Zc=new ke,Jc=new ke,Kc=new ke,Vf=new At,Qc=new At,Dg=new D,eu=new D,oe=class extends Lt{constructor(e=new sn,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Qc.setScalar(0);for(let u=0,h=a.length;u<h;u++){let p=l[u];p!==0&&(Vf.fromBufferAttribute(a[u],t),o?Qc.addScaledVector(Vf,p):Qc.addScaledVector(Vf.sub(i),p))}i.add(Qc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!($c.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere($c,Cg)===null||Nr.origin.distanceToSquared(Cg)>(e.far-e.near)**2))&&(Rg.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(Rg),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=a[m.materialIndex],_=Math.max(m.start,x.start),w=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let T=_,R=w;T<R;T+=3){let S=o.getX(T),v=o.getX(T+1),E=o.getX(T+2);s=tu(this,g,e,i,u,h,p,S,v,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let m=f,g=y;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),T=o.getX(m+2);s=tu(this,a,e,i,u,h,p,_,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=a[m.materialIndex],_=Math.max(m.start,x.start),w=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let T=_,R=w;T<R;T+=3){let S=T,v=T+1,E=T+2;s=tu(this,g,e,i,u,h,p,S,v,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let m=f,g=y;m<g;m+=3){let _=m,w=m+1,T=m+2;s=tu(this,a,e,i,u,h,p,_,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fM(n,e,t,i,s,r,a,o){let l;if(e.side===Un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ur,o),l===null)return null;eu.copy(o),eu.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(eu);return u<t.near||u>t.far?null:{distance:u,point:eu.clone(),object:n}}function tu(n,e,t,i,s,r,a,o,l,u){n.getVertexAttribute("position",o,Xc),n.getVertexAttribute("position",l,Yc),n.getVertexAttribute("position",u,jc);let h=fM(n,e,t,i,Xc,Yc,jc,Dg);if(h){let p=new D;Ga.getBarycoord(Dg,Xc,Yc,jc,p),s&&(n.getVertexAttribute("uv",o,Zc),n.getVertexAttribute("uv",l,Jc),n.getVertexAttribute("uv",u,Kc),h.uv=new ke().addScaledVector(Zc,p.x).addScaledVector(Jc,p.y).addScaledVector(Kc,p.z)),r&&(n.getVertexAttribute("uv1",o,Zc),n.getVertexAttribute("uv1",l,Jc),n.getVertexAttribute("uv1",u,Kc),h.uv1=new ke().addScaledVector(Zc,p.x).addScaledVector(Jc,p.y).addScaledVector(Kc,p.z)),a&&(n.getVertexAttribute("normal",o,Pg),n.getVertexAttribute("normal",l,Ig),n.getVertexAttribute("normal",u,Lg),h.normal=new D().addScaledVector(Pg,p.x).addScaledVector(Ig,p.y).addScaledVector(Lg,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new D,materialIndex:0};Ga.getNormal(Xc,Yc,jc,d.normal),h.face=d,h.barycoord=p}return h}var Jo=new At,Ng=new At,Ug=new At,Bg=new At,Ko=new At,nu=new D,Wf=new ei,Og=new ht,qf=new Or,hl=class extends oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yf,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nu),this.boundingBox.expandByPoint(nu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nu),this.boundingSphere.expandByPoint(nu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wf.copy(this.boundingSphere),Wf.applyMatrix4(s),e.ray.intersectsSphere(Wf)!==!1&&(Og.copy(s).invert(),qf.copy(e.ray).applyMatrix4(Og),!(this.boundingBox!==null&&qf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ko.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ko),i.x=Ko.x,i.y=Ko.y,i.z=Ko.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ex?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ng.fromBufferAttribute(s.attributes.skinIndex,e),Ug.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Jo.copy(t),t.set(0,0,0,0)):(Jo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ug.getComponent(r);if(a!==0){let o=Ng.getComponent(r);Bg.copy(Jo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Bg,a)}}return t.isVector4&&(t.w=Jo.w),t.applyMatrix4(this.bindMatrixInverse)}},Va=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wa=class extends Gn{constructor(e=null,t=1,i=1,s,r,a,o,l,u=nn,h=nn,p,d){super(null,a,o,l,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fg=new ht,pM=new ht,dl=class n{constructor(e=[],t=[]){this.uuid=fr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ht;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pM;Fg.multiplyMatrices(o,t[r]),Fg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wa(t,e,e,Fi,ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Va),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},fl=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new ht,zg=new ht,iu=[],kg=new Vn,mM=new ht,Qo=new oe,el=new ei,Si=class extends oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ra),kg.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(kg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ra),el.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(i),e.ray.intersectsSphere(el)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),zg.multiplyMatrices(i,Ra),Qo.matrixWorld=zg,Qo.raycast(e,iu);for(let a=0,o=iu.length;a<o;a++){let l=iu[a];l.instanceId=r,l.object=this,t.push(l)}iu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,Ku,ci));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new ei,gM=new ke(.5,.5),su=new D,ar=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],u=r[3],h=r[4],p=r[5],d=r[6],x=r[7],f=r[8],y=r[9],m=r[10],g=r[11],_=r[12],w=r[13],T=r[14],R=r[15];if(s[0].setComponents(u-a,x-h,g-f,R-_).normalize(),s[1].setComponents(u+a,x+h,g+f,R+_).normalize(),s[2].setComponents(u+o,x+p,g+y,R+w).normalize(),s[3].setComponents(u-o,x-p,g-y,R-w).normalize(),i)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(u-l,x-d,g-m,R-T).normalize();else if(s[4].setComponents(u-l,x-d,g-m,R-T).normalize(),t===Bi)s[5].setComponents(u+l,x+d,g+m,R+T).normalize();else if(t===Ua)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=gM.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(su.x=s.normal.x>0?e.max.x:e.min.x,su.y=s.normal.y>0?e.max.y:e.min.y,su.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(su)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hg=new ht,Ru=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ar),i[s].setFromProjectionMatrix(Hg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ar),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Fr=class extends ys{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cu=new D,Pu=new D,Gg=new ht,tl=new Or,ru=new ei,$f=new D,Vg=new D,qa=class extends Lt{constructor(e=new sn,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cu.fromBufferAttribute(t,s-1),Pu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cu.distanceTo(Pu);e.setAttribute("lineDistance",new wt(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(s),ru.radius+=r,e.ray.intersectsSphere(ru)===!1)return;Gg.copy(s).invert(),tl.copy(e.ray).applyMatrix4(Gg);let o=r/s.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let x=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let y=x,m=f-1;y<m;y+=u){let g=h.getX(y),_=h.getX(y+1),w=au(this,e,tl,l,g,_,y);w&&t.push(w)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(x),g=au(this,e,tl,l,y,m,f-1);g&&t.push(g)}}else{let x=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let y=x,m=f-1;y<m;y+=u){let g=au(this,e,tl,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=au(this,e,tl,l,f-1,x,f-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Cu.fromBufferAttribute(o,s),Pu.fromBufferAttribute(o,r),t.distanceSqToSegment(Cu,Pu,$f,Vg)>i)return;$f.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo($f);if(!(u<e.near||u>e.far))return{distance:u,point:Vg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Wg=new D,qg=new D,pl=class extends qa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Wg.fromBufferAttribute(t,s),qg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wg.distanceTo(qg);e.setAttribute("lineDistance",new wt(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ml=class extends Gn{constructor(e=[],t=Ws,i,s,r,a,o,l,u,h){super(e,t,i,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ti=class extends Gn{constructor(e,t,i,s,r,a,o,l,u){super(e,t,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vs=class extends Gn{constructor(e,t,i=es,s,r,a,o=nn,l=nn,u,h=xs,p=1){if(h!==xs&&h!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends Vs{constructor(e,t=es,i=Ws,s,r,a=nn,o=nn,l,u=xs){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xl=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dt=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],d=0,x=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(p,2));function f(y,m,g,_,w,T,R,S,v,E,P){let C=T/v,A=R/E,I=T/2,N=R/2,O=S/2,z=v+1,W=E+1,k=0,j=0,$=new D;for(let ee=0;ee<W;ee++){let Ee=ee*A-N;for(let Pe=0;Pe<z;Pe++){let Xe=Pe*C-I;$[y]=Xe*_,$[m]=Ee*w,$[g]=O,u.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[g]=S>0?1:-1,h.push($.x,$.y,$.z),p.push(Pe/v),p.push(1-ee/E),k+=1}}for(let ee=0;ee<E;ee++)for(let Ee=0;Ee<v;Ee++){let Pe=d+Ee+z*ee,Xe=d+Ee+z*(ee+1),X=d+(Ee+1)+z*(ee+1),me=d+(Ee+1)+z*ee;l.push(Pe,Xe,me),l.push(Xe,X,me),j+=6}o.addGroup(x,j,P),x+=j,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ei=class n extends sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new D,h=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let x=i+p/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},un=class n extends sn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],x=[],f=0,y=[],m=i/2,g=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(x,2));function _(){let T=new D,R=new D,S=0,v=(t-e)/i;for(let E=0;E<=r;E++){let P=[],C=E/r,A=C*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,O=N*l+o,z=Math.sin(O),W=Math.cos(O);R.x=A*z,R.y=-C*i+m,R.z=A*W,p.push(R.x,R.y,R.z),T.set(z,v,W).normalize(),d.push(T.x,T.y,T.z),x.push(N,1-C),P.push(f++)}y.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let C=y[P][E],A=y[P+1][E],I=y[P+1][E+1],N=y[P][E+1];(e>0||P!==0)&&(h.push(C,A,N),S+=3),(t>0||P!==r-1)&&(h.push(A,I,N),S+=3)}u.addGroup(g,S,0),g+=S}function w(T){let R=f,S=new ke,v=new D,E=0,P=T===!0?e:t,C=T===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,m*C,0),d.push(0,C,0),x.push(.5,.5),f++;let A=f;for(let I=0;I<=s;I++){let O=I/s*l+o,z=Math.cos(O),W=Math.sin(O);v.x=P*W,v.y=m*C,v.z=P*z,p.push(v.x,v.y,v.z),d.push(0,C,0),S.x=z*.5+.5,S.y=W*.5*C+.5,x.push(S.x,S.y),f++}for(let I=0;I<s;I++){let N=R+I,O=A+I;T===!0?h.push(O,O+1,N):h.push(O+1,O,N),E+=3}u.addGroup(g,E,T===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Iu=class n extends sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new D,T=new D,R=new D;for(let S=0;S<t.length;S+=3)x(t[S+0],w),x(t[S+1],T),x(t[S+2],R),l(w,T,R,_)}function l(_,w,T,R){let S=R+1,v=[];for(let E=0;E<=S;E++){v[E]=[];let P=_.clone().lerp(T,E/S),C=w.clone().lerp(T,E/S),A=S-E;for(let I=0;I<=A;I++)I===0&&E===S?v[E][I]=P:v[E][I]=P.clone().lerp(C,I/A)}for(let E=0;E<S;E++)for(let P=0;P<2*(S-E)-1;P++){let C=Math.floor(P/2);P%2===0?(d(v[E][C+1]),d(v[E+1][C]),d(v[E][C])):(d(v[E][C+1]),d(v[E+1][C+1]),d(v[E+1][C]))}}function u(_){let w=new D;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(_),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function h(){let _=new D;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let T=m(_)/2/Math.PI+.5,R=g(_)/Math.PI+.5;a.push(T,1-R)}f(),p()}function p(){for(let _=0;_<a.length;_+=6){let w=a[_+0],T=a[_+2],R=a[_+4],S=Math.max(w,T,R),v=Math.min(w,T,R);S>.9&&v<.1&&(w<.2&&(a[_+0]+=1),T<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function x(_,w){let T=_*3;w.x=e[T+0],w.y=e[T+1],w.z=e[T+2]}function f(){let _=new D,w=new D,T=new D,R=new D,S=new ke,v=new ke,E=new ke;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),T.set(r[P+6],r[P+7],r[P+8]),S.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),R.copy(_).add(w).add(T).divideScalar(3);let A=m(R);y(S,C+0,_,A),y(v,C+2,w,A),y(E,C+4,T,A)}}function y(_,w,T,R){R<0&&_.x===1&&(a[w]=_.x-1),T.x===0&&T.z===0&&(a[w]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var zr=class n extends Iu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Wn=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,h=l+1,p=e/o,d=t/l,x=[],f=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let w=0;w<u;w++){let T=w*p-r;f.push(T,-_,0),y.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+u*g,T=_+u*(g+1),R=_+1+u*(g+1),S=_+1+u*g;x.push(w,T,S),x.push(T,R,S)}this.setIndex(x),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vl=class n extends sn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],u=[],h=[],p=e,d=(t-e)/s,x=new D,f=new ke;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;x.x=p*Math.cos(g),x.y=p*Math.sin(g),l.push(x.x,x.y,x.z),u.push(0,0,1),f.x=(x.x/t+1)/2,f.y=(x.y/t+1)/2,h.push(f.x,f.y)}p+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let _=g+m,w=_,T=_+i+1,R=_+i+2,S=_+1;o.push(w,T,S),o.push(T,R,S)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qi=class n extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,h=[],p=new D,d=new D,x=[],f=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,T=a+w*o,R=e*Math.cos(T),S=Math.sqrt(e*e-R*R),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let P=E/t,C=s+P*r;p.x=-S*Math.cos(C),p.y=R,p.z=S*Math.sin(C),f.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),m.push(P+v,1-w),_.push(u++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let w=h[g][_+1],T=h[g][_],R=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&x.push(w,T,S),(g!==i-1||l<Math.PI)&&x.push(T,R,S)}this.setIndex(x),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yl=class n extends sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],u=[],h=[],p=[],d=new D,x=new D,f=new D;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;x.x=(e+t*Math.cos(m))*Math.cos(_),x.y=(e+t*Math.cos(m))*Math.sin(_),x.z=t*Math.sin(m),u.push(x.x,x.y,x.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(x,d).normalize(),h.push(f.x,f.y,f.z),p.push(g/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,T=(s+1)*y+m;l.push(g,_,T),l.push(_,w,T)}this.setIndex(l),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if($g(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if($g(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=Xr(n[t]);for(let s in i)e[s]=i[s]}return e}function $g(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Gx={clone:Xr,merge:qn},vM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vM,this.fragmentShader=yM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=xM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lu=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Du=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ou(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var or=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uu=class extends or{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jf:r=e,o=2*t-i;break;case Kf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jf:a=e,l=2*i-t;break;case Kf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,x=this._weightNext,f=(i-t)/(s-t),y=f*f,m=y*f,g=-d*m+2*d*y-d*f,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,w=(-1-x)*m+(1.5+x)*y+.5*f,T=x*m-x*y;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+_*a[u+R]+w*a[l+R]+T*a[p+R];return r}},Bu=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*h;return r}},Ou=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fu=class extends or{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(i-t)/(s-t),y=1-f;for(let m=0;m!==o;++m)r[m]=a[u+m]*y+a[l+m]*f;return r}let d=o*2,x=e-1;for(let f=0;f!==o;++f){let y=a[u+f],m=a[l+f],g=x*d+f*2,_=p[g],w=p[g+1],T=e*d+f*2,R=h[T],S=h[T+1],v=bM(i,t,_,R,s);r[f]=Vx(v,y,w,S,m)}return r}};function Vx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _M(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function bM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Vx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=_M(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ou(e.settings)&&(i.settings={inTangents:Ca(e.settings.inTangents,Array),outTangents:Ca(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nl:t=this.InterpolantFactoryMethodDiscrete;break;case Mu:t=this.InterpolantFactoryMethodLinear;break;case hu:t=this.InterpolantFactoryMethodSmooth;break;case jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return Mu;case this.InterpolantFactoryMethodSmooth:return hu;case this.InterpolantFactoryMethodBezier:return jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ou(this.settings)&&(Xg(this.settings.inTangents,e),Xg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ou(this.settings)&&(Yg(this.settings.inTangents,e),Yg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Yb(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){qe("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,x=p+i;for(let f=0;f!==i;++f){let y=t[p+f];if(y!==t[d+f]||y!==t[x+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let x=0;x!==i;++x)t[d+x]=t[p+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ou(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Yg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Mu;var lr=class extends Ti{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=nl;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};zu.prototype.ValueTypeName="color";var ku=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};ku.prototype.ValueTypeName="number";var Hu=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)bi.slerpFlat(r,0,a,u-o,a,u,l);return r}},_l=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Ti{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=nl;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gu=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Gu.prototype.ValueTypeName="vector";var fu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(jg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!jg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function jg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let x=u[p],f=u[p+1];if(x.global&&(x.lastIndex=0),x.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eo=new Vu,$a=class{constructor(e){this.manager=e!==void 0?e:eo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new WeakMap,Wu=class extends $a{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Pa.get(a);p===void 0&&(p=[],Pa.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=Ba("img");function l(){h(),t&&t(this);let p=Pa.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onLoad&&x.onLoad(this)}Pa.delete(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),fu.remove(`image:${e}`);let d=Pa.get(this)||[];for(let x=0;x<d.length;x++){let f=d[x];f.onError&&f.onError(p)}Pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fu.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var bl=class extends $a{constructor(e){super(e)}load(e,t,i,s){let r=new Gn,a=new Wu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Xa=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ya=class extends Xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xf=new ht,Zg=new D,Jg=new D,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zg),Jg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Ua||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lu=new D,cu=new bi,ps=new D,Sl=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lu,cu,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lu,cu,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(lu,cu,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lu,cu,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rr=new D,Kg=new ke,Qg=new ke,Nn=class extends Sl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Su*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_f*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Su*2*Math.atan(Math.tan(_f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Kg,Qg),t.subVectors(Qg,Kg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_f*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qf=class extends Ml{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Xa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},El=class extends Sl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ep=class extends Ml{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ia=-90,La=1,Za=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Ia,La,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Ia,La,e,t);r.layers=this.layers,this.add(r);let a=new Nn(Ia,La,e,t);a.layers=this.layers,this.add(a);let o=new Nn(Ia,La,e,t);o.layers=this.layers,this.add(o);let l=new Nn(Ia,La,e,t);l.layers=this.layers,this.add(l);let u=new Nn(Ia,La,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,x),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},qu=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ip="\\[\\]\\.:\\/",MM=new RegExp("["+Ip+"]","g"),Lp="[^"+Ip+"]",SM="[^"+Ip.replace("\\.","")+"]",EM=/((?:WC+[\/:])*)/.source.replace("WC",Lp),TM=/(WCOD+)?/.source.replace("WCOD",SM),wM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lp),AM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lp),RM=new RegExp("^"+EM+TM+wM+AM+"$"),CM=["material","materials","bones","map"],uu=["__proto__","constructor","prototype"],tp=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(MM,"")}static parseTrackName(e){let t=RM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);CM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(uu.includes(i)||uu.includes(t.objectIndex)||uu.includes(s)||uu.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=tp;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O3=new Float32Array(1);var ex=new ht,Hr=class{constructor(e,t,i=0,s=1/0){this.ray=new Or(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ex.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ex),this}intersectObject(e,t=!0,i=[]){return np(e,this,i,t),i.sort(tx),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)np(e[s],this,i,t);return i.sort(tx),i}};function tx(n,e){return n.distance-e.distance}function np(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)np(r[a],e,t,!0)}}var Tl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ve("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Fp=class Fp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Fp.prototype.isMatrix2=!0;var ip=Fp;function Dp(n,e,t,i){let s=PM(i);switch(t){case Sp:return n*e;case Ku:return n*e/s.components*s.byteLength;case Qu:return n*e/s.components*s.byteLength;case dr:return n*e*2/s.components*s.byteLength;case eh:return n*e*2/s.components*s.byteLength;case Ep:return n*e*3/s.components*s.byteLength;case Fi:return n*e*4/s.components*s.byteLength;case th:return n*e*4/s.components*s.byteLength;case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:case rh:return Math.max(n,16)*Math.max(e,8)/4;case nh:case sh:return Math.max(n,8)*Math.max(e,8)/2;case ah:case oh:case ch:case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lh:case Dl:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wh:case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ch:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PM(n){switch(n){case li:case yp:return{byteLength:1,components:1};case Qa:case _p:case ts:return{byteLength:2,components:1};case Zu:case Ju:return{byteLength:2,components:4};case es:case ju:case ci:return{byteLength:4,components:1};case bp:case Mp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hv(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function LM(n){let e=new WeakMap;function t(l,u){let h=l.array,p=l.usage,d=h.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,h,p),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,u,h){let p=u.array,d=u.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,p);else{d.sort(s);let x=0;for(let f=1;f<d.length;f++){let y=d[x],m=d[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++x,d[x]=m)}d.length=x+1;for(let f=0,y=d.length;f<y;f++){let m=d[f];n.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:o}}var DM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NM=`#ifdef USE_ALPHAHASH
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
#endif`,UM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,kM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HM=`#ifdef USE_BATCHING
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
#endif`,GM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$M=`#ifdef USE_IRIDESCENCE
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
#endif`,XM=`#ifdef USE_BUMPMAP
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
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,E1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,T1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C1=`PhysicalMaterial material;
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
#endif`,P1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,I1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$1=`#if defined( USE_MORPHCOLORS )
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
#endif`,X1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tS=`#ifdef USE_NORMALMAP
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
#endif`,nS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xS=`float getShadowMask() {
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
}`,vS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,_S=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bS=`#ifdef USE_SKINNING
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
#endif`,MS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ES=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DS=`uniform sampler2D t2D;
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
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`#include <common>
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
}`,zS=`#if DEPTH_PACKING == 3200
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
}`,kS=`#define DISTANCE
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
}`,HS=`#define DISTANCE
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WS=`uniform float scale;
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
}`,qS=`uniform vec3 diffuse;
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
}`,$S=`#include <common>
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
}`,XS=`uniform vec3 diffuse;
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
}`,YS=`#define LAMBERT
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
}`,jS=`#define LAMBERT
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
}`,ZS=`#define MATCAP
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
}`,JS=`#define MATCAP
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
}`,KS=`#define NORMAL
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
}`,QS=`#define NORMAL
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
}`,eE=`#define PHONG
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
}`,tE=`#define PHONG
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
}`,nE=`#define STANDARD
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
}`,iE=`#define STANDARD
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
}`,sE=`#define TOON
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
}`,rE=`#define TOON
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
}`,aE=`uniform float size;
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
}`,oE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,cE=`uniform vec3 color;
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
}`,uE=`uniform float rotation;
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
}`,hE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:DM,alphahash_pars_fragment:NM,alphamap_fragment:UM,alphamap_pars_fragment:BM,alphatest_fragment:OM,alphatest_pars_fragment:FM,aomap_fragment:zM,aomap_pars_fragment:kM,batching_pars_vertex:HM,batching_vertex:GM,begin_vertex:VM,beginnormal_vertex:WM,bsdfs:qM,iridescence_fragment:$M,bumpmap_pars_fragment:XM,clipping_planes_fragment:YM,clipping_planes_pars_fragment:jM,clipping_planes_pars_vertex:ZM,clipping_planes_vertex:JM,color_fragment:KM,color_pars_fragment:QM,color_pars_vertex:e1,color_vertex:t1,common:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:r1,emissivemap_fragment:a1,emissivemap_pars_fragment:o1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:u1,envmap_common_pars_fragment:h1,envmap_pars_fragment:d1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:E1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:v1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:_1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:M1,lights_pars_begin:S1,lights_toon_fragment:T1,lights_toon_pars_fragment:w1,lights_phong_fragment:A1,lights_phong_pars_fragment:R1,lights_physical_fragment:C1,lights_physical_pars_fragment:P1,lights_fragment_begin:I1,lights_fragment_maps:L1,lights_fragment_end:D1,lightprobes_pars_fragment:N1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:F1,map_fragment:z1,map_pars_fragment:k1,map_particle_fragment:H1,map_particle_pars_fragment:G1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:W1,morphinstance_vertex:q1,morphcolor_vertex:$1,morphnormal_vertex:X1,morphtarget_pars_vertex:Y1,morphtarget_vertex:j1,normal_fragment_begin:Z1,normal_fragment_maps:J1,normal_pars_fragment:K1,normal_pars_vertex:Q1,normal_vertex:eS,normalmap_pars_fragment:tS,clearcoat_normal_fragment_begin:nS,clearcoat_normal_fragment_maps:iS,clearcoat_pars_fragment:sS,iridescence_pars_fragment:rS,opaque_fragment:aS,packing:oS,premultiplied_alpha_fragment:lS,project_vertex:cS,dithering_fragment:uS,dithering_pars_fragment:hS,roughnessmap_fragment:dS,roughnessmap_pars_fragment:fS,shadowmap_pars_fragment:pS,shadowmap_pars_vertex:mS,shadowmap_vertex:gS,shadowmask_pars_fragment:xS,skinbase_vertex:vS,skinning_pars_vertex:yS,skinning_vertex:_S,skinnormal_vertex:bS,specularmap_fragment:MS,specularmap_pars_fragment:SS,tonemapping_fragment:ES,tonemapping_pars_fragment:TS,transmission_fragment:wS,transmission_pars_fragment:AS,uv_pars_fragment:RS,uv_pars_vertex:CS,uv_vertex:PS,worldpos_vertex:IS,background_vert:LS,background_frag:DS,backgroundCube_vert:NS,backgroundCube_frag:US,cube_vert:BS,cube_frag:OS,depth_vert:FS,depth_frag:zS,distance_vert:kS,distance_frag:HS,equirect_vert:GS,equirect_frag:VS,linedashed_vert:WS,linedashed_frag:qS,meshbasic_vert:$S,meshbasic_frag:XS,meshlambert_vert:YS,meshlambert_frag:jS,meshmatcap_vert:ZS,meshmatcap_frag:JS,meshnormal_vert:KS,meshnormal_frag:QS,meshphong_vert:eE,meshphong_frag:tE,meshphysical_vert:nE,meshphysical_frag:iE,meshtoon_vert:sE,meshtoon_frag:rE,points_vert:aE,points_frag:oE,shadow_vert:lE,shadow_frag:cE,sprite_vert:uE,sprite_frag:hE},Ol=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ml(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new Oi({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Gr});r.uniforms.tEquirect.value=t;let a=new oe(s,r),o=t.minFilter;return t.minFilter===qr&&(t.minFilter=Kn),new Za(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Oh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Za(1,10,null),this._boxMesh=new oe(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ws||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fh(n,e,t){return new Ol(n,{minFilter:qr,generateMipmaps:e,type:ts,colorSpace:il,depthBuffer:t})}function no(n,e,t){return new Oi({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Un,blending:Gr,depthTest:!1,depthWrite:!1})}function Wx(n){return no(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qx(n){return no(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dE=256,$x=256,fE=512,Hp=class{constructor(e){this._cubeMapGenerator=new Oh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dh(6/r),16),dE),o=Math.min(2*a,$x),l=2/o,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fh(a,!1,!1),i.texture.minFilter=Kn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pE());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ws||e.mapping===hr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Dh(s),$x),fE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pE(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Te={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ss={basic:{uniforms:qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:qn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:qn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Re(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:qn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:qn([Te.points,Te.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:qn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:qn([Te.common,Te.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:qn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:qn([Te.sprite,Te.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:qn([Te.common,Te.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:qn([Te.lights,Te.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ss.physical={uniforms:qn([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Uh={r:0,b:0,g:0},mE=new ht,dv=new nt;dv.set(-1,0,0,0,1,0,0,0,1);function gE(n,e,t,i,s,r){let a=new Re(0),o=s===!0?0:1,l,u,h=null,p=0,d=null,x=new WeakMap,f=null;function y(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Ws||v===hr||v===Al||v===Rl)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(R):S=e.get(S)}return S}function m(R){let S=R.background,v=x.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},x.set(R,v));let E=R.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==E){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new Hp(n)),v.renderTarget=f.fromTexture(S,E,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function g(R){let S=!1,v=y(R);v===null?w(a,o):v&&v.isColor&&(w(v,1),S=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(R,S){let v=y(S);v&&v.isCubeTexture?(u===void 0&&(u=new oe(new dt(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Xr(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mE.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(dv),u.material.toneMapped=yt.getTransfer(v.colorSpace)!==Nt,(h!==v||p!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new oe(new Wn(2,2),new Oi({name:"BackgroundMaterial",uniforms:Xr(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,S){R.getRGB(Uh,Pp(n)),t.buffers.color.setClear(Uh.r,Uh.g,Uh.b,S,r)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:g,addToRenderList:_,dispose:T}}function xE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(A,I,N,O,z){let W=!1,k=p(A,O,N,I);r!==k&&(r=k,u(r.object)),W=x(A,O,N,z),W&&f(A,O,N,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(A,I,N,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function u(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function p(A,I,N,O){let z=O.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let k=A.isInstancedMesh===!0?A.id:0,j=W[k];j===void 0&&(j={},W[k]=j);let $=j[N.id];$===void 0&&($={},j[N.id]=$);let ee=$[z];return ee===void 0&&(ee=d(l()),$[z]=ee),ee}function d(A){let I=[],N=[],O=[];for(let z=0;z<t;z++)I[z]=0,N[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:A,attributes:{},index:null}}function x(A,I,N,O){let z=r.attributes,W=I.attributes,k=0,j=N.getAttributes();for(let $ in j)if(j[$].location>=0){let Ee=z[$],Pe=W[$];if(Pe===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(Pe=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(Pe=A.instanceColor)),Ee===void 0||Ee.attribute!==Pe||Pe&&Ee.data!==Pe.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function f(A,I,N,O){let z={},W=I.attributes,k=0,j=N.getAttributes();for(let $ in j)if(j[$].location>=0){let Ee=W[$];Ee===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(Ee=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(Ee=A.instanceColor));let Pe={};Pe.attribute=Ee,Ee&&Ee.data&&(Pe.data=Ee.data),z[$]=Pe,k++}r.attributes=z,r.attributesNum=k,r.index=O}function y(){let A=r.newAttributes;for(let I=0,N=A.length;I<N;I++)A[I]=0}function m(A){g(A,0)}function g(A,I){let N=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;N[A]=1,O[A]===0&&(n.enableVertexAttribArray(A),O[A]=1),z[A]!==I&&(n.vertexAttribDivisor(A,I),z[A]=I)}function _(){let A=r.newAttributes,I=r.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==A[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function w(A,I,N,O,z,W,k){k===!0?n.vertexAttribIPointer(A,I,N,z,W):n.vertexAttribPointer(A,I,N,O,z,W)}function T(A,I,N,O){y();let z=O.attributes,W=N.getAttributes(),k=I.defaultAttributeValues;for(let j in W){let $=W[j];if($.location>=0){let ee=z[j];if(ee===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor)),ee!==void 0){let Ee=ee.normalized,Pe=ee.itemSize,Xe=e.get(ee);if(Xe===void 0)continue;let X=Xe.buffer,me=Xe.type,Ie=Xe.bytesPerElement,He=me===n.INT||me===n.UNSIGNED_INT||ee.gpuType===ju;if(ee.isInterleavedBufferAttribute){let we=ee.data,ot=we.isInterleavedBuffer===!0?we.stride:we.itemSize,dn=ee.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ye=0;Ye<$.locationSize;Ye++)g($.location+Ye,we.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ye=0;Ye<$.locationSize;Ye++)m($.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Ye=0;Ye<$.locationSize;Ye++)w($.location+Ye,Pe/$.locationSize,me,Ee,ot*Ie,(dn+Pe/$.locationSize*Ye)*Ie,He)}else{if(ee.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)g($.location+we,ee.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let we=0;we<$.locationSize;we++)m($.location+we);n.bindBuffer(n.ARRAY_BUFFER,X);for(let we=0;we<$.locationSize;we++)w($.location+we,Pe/$.locationSize,me,Ee,Pe*Ie,Pe/$.locationSize*we*Ie,He)}}else if(k!==void 0){let Ee=k[j];if(Ee!==void 0)switch(Ee.length){case 2:n.vertexAttrib2fv($.location,Ee);break;case 3:n.vertexAttrib3fv($.location,Ee);break;case 4:n.vertexAttrib4fv($.location,Ee);break;default:n.vertexAttrib1fv($.location,Ee)}}}}_()}function R(){P();for(let A in i){let I=i[A];for(let N in I){let O=I[N];for(let z in O){let W=O[z];for(let k in W)h(W[k].object),delete W[k];delete O[z]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let N in I){let O=I[N];for(let z in O){let W=O[z];for(let k in W)h(W[k].object),delete W[k];delete O[z]}}delete i[A.id]}function v(A){for(let I in i){let N=i[I];for(let O in N){let z=N[O];if(z[A.id]===void 0)continue;let W=z[A.id];for(let k in W)h(W[k].object),delete W[k];delete z[A.id]}}}function E(A){for(let I in i){let N=i[I],O=A.isInstancedMesh===!0?A.id:0,z=N[O];if(z!==void 0){for(let W in z){let k=z[W];for(let j in k)h(k[j].object),delete k[j];delete z[W]}delete N[O],Object.keys(N).length===0&&delete i[I]}}}function P(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function vE(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==li&&v!==ci&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(Ve("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:T,maxSamples:R,samples:S}}function _E(n){let e=this,t=null,i=0,s=!1,r=!1,a=new _i,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let x=p.length!==0||d||i!==0||s;return s=d,i=p.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,x){let f=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||f===null||f.length===0||r&&!m)r?h(null):u();else{let _=r?0:i,w=_*4,T=g.clippingState||null;l.value=T,T=h(f,d,w,x);for(let R=0;R!==w;++R)T[R]=t[R];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,x,f){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let g=x+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,T=x;w!==y;++w,T+=4)a.copy(p[w]).applyMatrix4(_,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Xx=256,bE=3,ME=20,fv=256,pv=16,SE=3,EE=new D,TE=new Re,zh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=EE}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,f=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(TE));let m=new Za(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xx,Dh(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===hr?this._setSize(e.image.length===0?Xx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fh(e,!1,!1),i=Math.log2(e)-bE;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wE(),this._integrationMaterial=AE());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pv);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-SE)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(fv*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function wE(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fv}u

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
	`)}function AE(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pv}},`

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
	`)}function RE(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ME}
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
	`)}function CE(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===Al||x===Rl)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new Ol(f.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",u),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,f=x===Al||x===Rl,y=x===Ws||x===hr;if(f||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new zh(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new zh(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,x){return x===Al?d.mapping=Ws:x===Rl&&(d.mapping=hr),d}function l(d){let x=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&x++;return x===f}function u(d){let x=d.target;x.removeEventListener("dispose",u);let f=e.get(x);f!==void 0&&(e.delete(x),f.dispose())}function h(d){let x=d.target;x.removeEventListener("dispose",h);let f=t.get(x);f!==void 0&&(t.delete(x),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function PE(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function IE(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let y=r.get(f);y&&(e.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function u(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function p(f){let y=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,w=m.count>=65535?cl:ll,T=new w(Math.ceil(_/3)*6,1),R=T.array;if(y!==null){let v=y.array;g=y.version;for(let E=0,P=0;E<_;E+=3){let C=v[E+0],A=v[E+1],I=v[E+2];R[P++]=C,R[P++]=A,R[P++]=A,R[P++]=I,R[P++]=I,R[P++]=C}}else{g=m.version;for(let v=0,E=0;v<_;v+=3){let P=v+0,C=v+1,A=v+2;R[E++]=P,R[E++]=C,R[E++]=C,R[E++]=A,R[E++]=A,R[E++]=P}}T.version=g;let S=r.get(f);S&&e.remove(S),r.set(f,T)}function d(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&p(f)}else p(f);return r.get(f)}function x(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:u,update:h,getWireframeAttribute:d,dispose:x}}function LE(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function u(p,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,p*a,x),t.update(d,i,x))}function h(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,x);let y=0;for(let m=0;m<x;m++)y+=d[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function DE(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function NE(n,e,t){let i=new WeakMap,s=new At;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;x===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let T=o.attributes.position.count*w,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*R*4*p),v=new al(S,T,R,p);v.type=ci,v.needsUpdate=!0;let E=w*4;for(let C=0;C<p;C++){let A=m[C],I=g[C],N=_[C],O=T*R*4*C;for(let z=0;z<A.count;z++){let W=z*E;x===!0&&(s.fromBufferAttribute(A,z),S[O+W+0]=s.x,S[O+W+1]=s.y,S[O+W+2]=s.z,S[O+W+3]=0),f===!0&&(s.fromBufferAttribute(I,z),S[O+W+4]=s.x,S[O+W+5]=s.y,S[O+W+6]=s.z,S[O+W+7]=0),y===!0&&(s.fromBufferAttribute(N,z),S[O+W+8]=s.x,S[O+W+9]=s.y,S[O+W+10]=s.z,S[O+W+11]=N.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new ke(T,R)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let y=0;y<u.length;y++)x+=u[y];let f=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function UE(n,e,t,i,s){let r=new WeakMap;function a(u){let h=s.render.frame,p=u.geometry,d=e.get(u,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return d}function o(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var BE={[up]:"LINEAR_TONE_MAPPING",[hp]:"REINHARD_TONE_MAPPING",[dp]:"CINEON_TONE_MAPPING",[fp]:"ACES_FILMIC_TONE_MAPPING",[mp]:"AGX_TONE_MAPPING",[gp]:"NEUTRAL_TONE_MAPPING",[pp]:"CUSTOM_TONE_MAPPING"};function OE(n,e,t,i,s,r){let a=new Qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new sn;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let p=new Lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,p),x=new El(-1,1,1,-1,0,1),f=null,y=null,m=!1,g,_=null,w=[],T=!1,R=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){w=S,T=w.length>0&&w[0].isRenderPass===!0;let v=a.width,E=a.height;w.length>0&&o===null&&(o=new Qn(v,E,{type:ts,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(v,E,{type:ts,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&u===null&&(u=new Vs(v,E),r===!0&&(u.format=bs,u.type=$r)),a.dispose(),a.depthTexture=P?u:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<w.length;C++){let A=w[C];A.setSize&&A.setSize(v,E),P&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(S,v){if(m||S.toneMapping===_s&&w.length===0)return!1;if(_=v,v!==null){let E=v.width,P=v.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return T===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=_s,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=g,m=!0;let v=performance.now(),E=(v-R)/1e3;R=v;let P=a,C=o;for(let A=0;A<w.length;A++){let I=w[A];I.enabled!==!1&&(I.render(S,C,P,E),I.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(f!==S.outputColorSpace||y!==S.toneMapping){f=S.outputColorSpace,y=S.toneMapping,p.defines={},yt.getTransfer(f)===Nt&&(p.defines.SRGB_TRANSFER="");let A=BE[y];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(d,x),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),p.dispose()}}var mv=new Gn,gv=new Vs(1,1),xv=new gl(1),vv=new al,yv=new wu,_v=new ml,Yx=[],jx=[],Zx=new Float32Array(16),Jx=new Float32Array(9),Kx=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yx[s];if(r===void 0&&(r=new Float32Array(s),Yx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hh(n,e){let t=jx[e];t===void 0&&(t=new Int32Array(e),jx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function kE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function HE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function GE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,i))return;Kx.set(i),n.uniformMatrix2fv(this.addr,!1,Kx),_n(t,i)}}function VE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,i))return;Jx.set(i),n.uniformMatrix3fv(this.addr,!1,Jx),_n(t,i)}}function WE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,i))return;Zx.set(i),n.uniformMatrix4fv(this.addr,!1,Zx),_n(t,i)}}function qE(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $E(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function XE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function YE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function jE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function JE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function KE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function Gh(n){return n.version===0&&(n.compareFunction=Ap,n.needsUpdate=!0),n}function QE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Gh(gv):r=mv,t.setTexture2D(e||r,s)}function eT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||yv,s)}function tT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Gh(xv):r=_v,t.setTextureCube(e||r,s)}function nT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vv,s)}function iT(n){switch(n){case 5126:return FE;case 35664:return zE;case 35665:return kE;case 35666:return HE;case 35674:return GE;case 35675:return VE;case 35676:return WE;case 5124:case 35670:return qE;case 35667:case 35671:return $E;case 35668:case 35672:return XE;case 35669:case 35673:return YE;case 5125:return jE;case 36294:return ZE;case 36295:return JE;case 36296:return KE;case 35678:case 36198:case 36298:case 36306:case 35682:return QE;case 35679:case 36299:case 36307:return eT;case 35680:case 36300:case 36308:case 36293:return tT;case 36289:case 36303:case 36311:case 36292:return nT}}function sT(n,e){n.uniform1fv(this.addr,e)}function rT(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function aT(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function oT(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function lT(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cT(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uT(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hT(n,e){n.uniform1iv(this.addr,e)}function dT(n,e){n.uniform2iv(this.addr,e)}function fT(n,e){n.uniform3iv(this.addr,e)}function pT(n,e){n.uniform4iv(this.addr,e)}function mT(n,e){n.uniform1uiv(this.addr,e)}function gT(n,e){n.uniform2uiv(this.addr,e)}function xT(n,e){n.uniform3uiv(this.addr,e)}function vT(n,e){n.uniform4uiv(this.addr,e)}function yT(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Gh(gv):a=mv;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _T(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yv,r[a])}function bT(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Gh(xv):a=_v;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function MT(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vv,r[a])}function ST(n){switch(n){case 5126:return sT;case 35664:return rT;case 35665:return aT;case 35666:return oT;case 35674:return lT;case 35675:return cT;case 35676:return uT;case 5124:case 35670:return hT;case 35667:case 35671:return dT;case 35668:case 35672:return fT;case 35669:case 35673:return pT;case 5125:return mT;case 36294:return gT;case 36295:return xT;case 36296:return vT;case 35678:case 36198:case 36298:case 36306:case 35682:return yT;case 35679:case 36299:case 36307:return _T;case 35680:case 36300:case 36308:case 36293:return bT;case 36289:case 36303:case 36311:case 36292:return MT}}var Gp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iT(t.type)}},Vp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ST(t.type)}},Wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},zp=/(\w+)(\])?(\[|\.)?/g;function Qx(n,e){n.seq.push(e),n.map[e.id]=e}function ET(n,e,t){let i=n.name,s=i.length;for(zp.lastIndex=0;;){let r=zp.exec(i),a=zp.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Qx(t,u===void 0?new Gp(o,n,e):new Vp(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Wp(o),Qx(t,p)),t=p}}}var to=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ET(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ev(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var TT=37297,wT=0;function AT(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var tv=new nt;function RT(n){yt._getMatrix(tv,yt.workingColorSpace,n);let e=`mat3( ${tv.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case sl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+AT(n.getShaderSource(e),o)}else return r}function CT(n,e){let t=RT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PT={[up]:"Linear",[hp]:"Reinhard",[dp]:"Cineon",[fp]:"ACESFilmic",[mp]:"AgX",[gp]:"Neutral",[pp]:"Custom"};function IT(n,e){let t=PT[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bh=new D;function LT(){yt.getLuminanceCoefficients(Bh);let n=Bh.x.toFixed(4),e=Bh.y.toFixed(4),t=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bl).join(`
`)}function NT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function UT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Bl(n){return n!==""}function iv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BT=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(n){return n.replace(BT,OT)}function OT(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qp(t)}var FT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(n){return n.replace(FT,zT)}function zT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function av(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var kT={[wl]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function HT(n){return kT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GT={[hr]:"ENVMAP_MODE_REFRACTION"};function VT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":GT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WT={[cp]:"ENVMAP_BLENDING_MULTIPLY",[Mx]:"ENVMAP_BLENDING_MIX",[Sx]:"ENVMAP_BLENDING_ADD"};function qT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":WT[n.combine]||"ENVMAP_BLENDING_NONE"}function $T(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=HT(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=VT(t),p=qT(t),d=DT(t),x=NT(r),f=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bl).join(`
`),m.length>0&&(m+=`
`)):(y=[av(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bl).join(`
`),m=[av(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?pt.tonemapping_pars_fragment:"",t.toneMapping!==_s?IT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,CT("linearToOutputTexel",t.outputColorSpace),LT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bl).join(`
`)),a=qp(a),a=iv(a,t),a=sv(a,t),o=qp(o),o=iv(o,t),o=sv(o,t),a=rv(a),o=rv(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,w=g+m+o,T=ev(s,s.VERTEX_SHADER,_),R=ev(s,s.FRAGMENT_SHADER,w);s.attachShader(f,T),s.attachShader(f,R),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function S(C){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(f)||"",I=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(R)||"",O=A.trim(),z=I.trim(),W=N.trim(),k=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,T,R);else{let $=nv(s,T,"vertex"),ee=nv(s,R,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+$+`
`+ee)}else O!==""?Ve("WebGLProgram: Program Info Log:",O):(z===""||W==="")&&(j=!1);j&&(C.diagnostics={runnable:k,programLog:O,vertexShader:{log:z,prefix:y},fragmentShader:{log:W,prefix:m}})}s.deleteShader(T),s.deleteShader(R),v=new to(s,f),E=UT(s,f)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(f,TT)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wT++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=R,this}var XT=0,$p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xp(e),t.set(e,i)),i}},Xp=class{constructor(e){this.id=XT++,this.code=e,this.usedTimes=0}};function YT(n){return n===dr||n===Dl||n===Nl}function jT(n,e,t,i,s,r){let a=new za,o=new $p,l=new Set,u=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,E,P,C,A,I){let N=C.fog,O=A.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||z,W),j=d[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ee=ee!==void 0?ee.length:0,Pe=0;O.morphAttributes.position!==void 0&&(Pe=1),O.morphAttributes.normal!==void 0&&(Pe=2),O.morphAttributes.color!==void 0&&(Pe=3);let Xe,X,me,Ie;if(j){let Se=Ss[j];Xe=Se.vertexShader,X=Se.fragmentShader}else{Xe=v.vertexShader,X=v.fragmentShader;let Se=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,Se,ft),me=Se.id,Ie=ft.id}let He=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),ot=A.isInstancedMesh===!0,dn=A.isBatchedMesh===!0,Ye=!!v.map,Bt=!!v.matcap,Zt=!!k,xt=Zt&&k.isPMREMTexture===!0,Ln=!!v.aoMap,ln=!!v.lightMap,Ii=!!v.bumpMap&&v.wireframe===!1,Jt=!!v.normalMap,qi=!!v.displacementMap,Dn=!!v.emissiveMap,xi=!!v.metalnessMap,Li=!!v.roughnessMap,Di=v.anisotropy>0,F=v.clearcoat>0,Ni=v.diffuseRoughness>0,Kt=v.dispersion>0,Qt=v.retroreflectivity>0,ge=v.iridescence>0,xn=v.sheen>0,je=v.transmission>0,st=Di&&!!v.anisotropyMap,L=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,H=F&&!!v.clearcoatRoughnessMap,ne=Ni&&!!v.diffuseRoughnessMap,Q=ge&&!!v.iridescenceMap,fe=ge&&!!v.iridescenceThicknessMap,xe=xn&&!!v.sheenColorMap,J=xn&&!!v.sheenRoughnessMap,K=!!v.specularMap,pe=!!v.specularColorMap,Le=!!v.specularIntensityMap,U=je&&!!v.transmissionMap,Z=je&&!!v.thicknessMap,ie=!!v.gradientMap,ce=!!v.alphaMap,_e=v.alphaTest>0,Me=!!v.alphaHash,Ze=!!v.extensions,se=_s;v.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(se=n.toneMapping);let ut=xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Oe={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Xe,fragmentShader:X,defines:v.defines,customVertexShaderID:me,customFragmentShaderID:Ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:dn,batchingColor:dn&&A._colorsTexture!==null,instancing:ot,instancingColor:ot&&A.instanceColor!==null,instancingMorph:ot&&A.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ye,matcap:Bt,envMap:Zt,envMapMode:Zt&&k.mapping,envMapPMREM:xt,envMapMaxLod:xt?ut.length-1:null,envMapSize:xt?ut[0].width:null,aoMap:Ln,lightMap:ln,bumpMap:Ii,normalMap:Jt,displacementMap:qi,emissiveMap:Dn,normalMapObjectSpace:Jt&&v.normalMapType===Ax,normalMapTangentSpace:Jt&&v.normalMapType===Lh,packedNormalMap:Jt&&v.normalMapType===Lh&&YT(v.normalMap.format),metalnessMap:xi,roughnessMap:Li,anisotropy:Di,anisotropyMap:st,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:Ni,diffuseRoughnessMap:ne,dispersion:Kt,retroreflection:Qt,iridescence:ge,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:xn,sheenColorMap:xe,sheenRoughnessMap:J,specularMap:K,specularColorMap:pe,specularIntensityMap:Le,transmission:je,transmissionMap:U,thicknessMap:Z,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Ka&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:Me,combine:v.combine,mapUv:Ye&&x(v.map.channel),aoMapUv:Ln&&x(v.aoMap.channel),lightMapUv:ln&&x(v.lightMap.channel),bumpMapUv:Ii&&x(v.bumpMap.channel),normalMapUv:Jt&&x(v.normalMap.channel),displacementMapUv:qi&&x(v.displacementMap.channel),emissiveMapUv:Dn&&x(v.emissiveMap.channel),metalnessMapUv:xi&&x(v.metalnessMap.channel),roughnessMapUv:Li&&x(v.roughnessMap.channel),anisotropyMapUv:st&&x(v.anisotropyMap.channel),clearcoatMapUv:L&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&x(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&x(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&x(v.sheenRoughnessMap.channel),specularMapUv:K&&x(v.specularMap.channel),specularColorMapUv:pe&&x(v.specularColorMap.channel),specularIntensityMapUv:Le&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:Z&&x(v.thicknessMap.channel),alphaMapUv:ce&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Jt||Di),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(Ye||ce),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Jt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:we,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Pe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ye&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:Dn&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bt,flipSided:v.side===Un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||dn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let E=d[v.type],P;if(E){let C=Ss[E];P=Gx.clone(C.uniforms)}else P=v.uniforms;return P}function w(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new $T(n,E,v,s),u.push(P),h.set(E,P)),P}function T(v){if(--v.usedTimes===0){let E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:S}}function ZT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function JT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ov(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lv(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function o(d,x,f,y,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:x,material:f,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=x,_.material=f,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,x,f,y,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(d,x,f,y,m,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function u(d,x,f,y,m,g){let _=o(d,x,f,y,m,g);f.transmission>0?i.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,x){t.length>1&&t.sort(d||JT),i.length>1&&i.sort(x||ov),s.length>1&&s.sort(x||ov)}function p(){for(let d=e,x=n.length;d<x;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:p,sort:h}}function KT(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new lv,n.set(i,[a])):s>=r.length?(a=new lv,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function QT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Re};break;case"SpotLight":t={position:new D,direction:new D,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function e2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var t2=0;function n2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function i2(n){let e=new QT,t=e2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ht,a=new ht;function o(u){let h=0,p=0,d=0,x=0,f=0,y=0,m=0,g=0,_=0,w=0,T=0,R=0,S=0,v=0,E=0,P=0;u.sort(n2);for(let A=0,I=u.length;A<I;A++){let N=u[A],O=N.color,z=N.intensity,W=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===dr?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*z,p+=O.g*z,d+=O.b*z;else if(N.isSunLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ee=t.get(N);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[f]=ee,i.sunShadowMap[f]=k;let Ee=$.getViewportCount();for(let Pe=0;Pe<Ee;Pe++)i.sunShadowMatrix[y+Pe]=$.getMatrix(Pe),i.sunShadowCascade[y+Pe]=$._cascadeData[Pe];y+=Ee,f++}i.sun[x]=j,x++}else if(N.isDirectionalLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ee=t.get(N);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=N.shadow.matrix,R++}i.directional[m]=j,m++}else if(N.isSpotLight){let j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(O).multiplyScalar(z),j.distance=W,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[_]=j;let $=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,$.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[_]=$.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=k,v++}_++}else if(N.isRectAreaLight){let j=e.get(N);j.color.copy(O).multiplyScalar(z),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=j,w++}else if(N.isPointLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let $=N.shadow,ee=t.get(N);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=N.shadow.matrix,S++}i.point[g]=j,g++}else if(N.isHemisphereLight){let j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(z),j.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[T]=j,T++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let C=i.hash;(C.sunLength!==x||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==T||C.numSunShadows!==f||C.numDirectionalShadows!==R||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==E)&&(i.sun.length=x,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=T,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,C.sunLength=x,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=T,C.numSunShadows=f,C.numDirectionalShadows=R,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=E,i.version=t2++)}function l(u,h){let p=0,d=0,x=0,f=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=u.length;_<w;_++){let T=u[_];if(T.isSunLight){let R=i.sun[p];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(g),p++}else if(T.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(T.isSpotLight){let R=i.spot[f];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(T.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let R=i.point[x];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(g),x++}else if(T.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function cv(n){let e=new i2(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function s2(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cv(n),e.set(s,[o])):r>=a.length?(o=new cv(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var r2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],l2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],uv=new ht,Ul=new D,kp=new D;function c2(n,e,t){let i=new ar,s=new ke,r=new ke,a=new At,o=new Du,l=new Nu,u={},h=t.maxTextureSize,p={[ur]:Un,[Un]:ur,[bt]:bt},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:r2,fragmentShader:a2}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let f=new sn;f.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let g=this.type;this.render=function(S,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Xu&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wl);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Gr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=S.length;O<z;O++){let W=S[O],k=W.shadow;if(k===void 0){Ve("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ja){if(W.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Qn(s.x,s.y,{format:dr,type:ts,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Vs(s.x,s.y,ci),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=xs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn}else W.isPointLight?(k.map=new Ol(s.x),k.map.depthTexture=new gl(s.x,es)):(k.map=new Qn(s.x,s.y),k.map.depthTexture=new Vs(s.x,s.y,es)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=xs,this.type===wl?(k.map.depthTexture.compareFunction=$?wp:Tp,k.map.depthTexture.minFilter=Kn,k.map.depthTexture.magFilter=Kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ee=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,E);let Ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let Pe=0;Pe<ee;Pe++){let Xe=k.getCamera(Pe);if(W.isPointLight){let X=k.camera,me=k.matrix,Ie=W.distance||X.far;Ie!==X.far&&(X.far=Ie,X.updateProjectionMatrix()),Ul.setFromMatrixPosition(W.matrixWorld),X.position.copy(Ul),kp.copy(X.position),kp.add(o2[Pe]),X.up.copy(l2[Pe]),X.lookAt(kp),X.updateMatrixWorld(),me.makeTranslation(-Ul.x,-Ul.y,-Ul.z),uv.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(uv,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(k.map),n.clear());let X=k.getViewport(Pe);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),I.viewport(a)}i=k.getFrustum(Pe),T(v,E,Xe,W,Ee,this.type)}k.isPointLightShadow!==!0&&this.type===Ja&&_(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,A)};function _(S,v){let E=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new Qn(s.x,s.y,{format:dr,type:ts}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,E,d,y,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,E,x,y,null)}function w(S,v,E,P){let C=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)C=A;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=C.uuid,N=v.uuid,O=u[I];O===void 0&&(O={},u[I]=O);let z=O[N];z===void 0&&(z=C.clone(),O[N]=z,v.addEventListener("dispose",R)),C=z}if(C.visible=v.visible,C.wireframe=v.wireframe,P===Ja?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=n.properties.get(C);I.light=E}return C}function T(S,v,E,P,C,A){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Ja)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let O=e.update(S),z=S.material;if(Array.isArray(z)){let W=O.groups;for(let k=0,j=W.length;k<j;k++){let $=W[k],ee=z[$.materialIndex];if(ee&&ee.visible){let Ee=w(S,ee,P,A);S.onBeforeShadow(n,S,v,E,O,Ee,$),n.renderBufferDirect(E,null,O,Ee,S,$),S.onAfterShadow(n,S,v,E,O,Ee,$)}}}else if(z.visible){let W=w(S,z,P,A);S.onBeforeShadow(n,S,v,E,O,W,null),n.renderBufferDirect(E,null,O,W,S,null),S.onAfterShadow(n,S,v,E,O,W,null)}}let N=S.children;for(let O=0,z=N.length;O<z;O++)T(N[O],v,E,P,C,A)}function R(S){S.target.removeEventListener("dispose",R);for(let E in u){let P=u[E],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function u2(n,e){function t(){let U=!1,Z=new At,ie=null,ce=new At(0,0,0,0);return{setMask:function(_e){ie!==_e&&!U&&(n.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){U=_e},setClear:function(_e,Me,Ze,se,ut){ut===!0&&(_e*=se,Me*=se,Ze*=se),Z.set(_e,Me,Ze,se),ce.equals(Z)===!1&&(n.clearColor(_e,Me,Ze,se),ce.copy(Z))},reset:function(){U=!1,ie=null,ce.set(-1,0,0,0)}}}function i(){let U=!1,Z=!1,ie=null,ce=null,_e=null;return{setReversed:function(Me){if(Z!==Me){let Ze=e.get("EXT_clip_control");Me?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Z=Me;let se=_e;_e=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(Me){Me?we(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!U&&(n.depthMask(Me),ie=Me)},setFunc:function(Me){if(Z&&(Me=Ox[Me]),ce!==Me){switch(Me){case pu:n.depthFunc(n.NEVER);break;case mu:n.depthFunc(n.ALWAYS);break;case gu:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case xu:n.depthFunc(n.EQUAL);break;case vu:n.depthFunc(n.GEQUAL);break;case yu:n.depthFunc(n.GREATER);break;case _u:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Me}},setLocked:function(Me){U=Me},setClear:function(Me){_e!==Me&&(_e=Me,Z&&(Me=1-Me),n.clearDepth(Me))},reset:function(){U=!1,ie=null,ce=null,_e=null,Z=!1}}}function s(){let U=!1,Z=null,ie=null,ce=null,_e=null,Me=null,Ze=null,se=null,ut=null;return{setTest:function(Oe){U||(Oe?we(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!U&&(n.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,Se,ft){(ie!==Oe||ce!==Se||_e!==ft)&&(n.stencilFunc(Oe,Se,ft),ie=Oe,ce=Se,_e=ft)},setOp:function(Oe,Se,ft){(Me!==Oe||Ze!==Se||se!==ft)&&(n.stencilOp(Oe,Se,ft),Me=Oe,Ze=Se,se=ft)},setLocked:function(Oe){U=Oe},setClear:function(Oe){ut!==Oe&&(n.clearStencil(Oe),ut=Oe)},reset:function(){U=!1,Z=null,ie=null,ce=null,_e=null,Me=null,Ze=null,se=null,ut=null}}}let r=new t,a=new i,o=new s,l={},u=new WeakMap,h={},p={},d={},x=new WeakMap,f=[],y=null,m=!1,g=null,_=null,w=null,T=null,R=null,S=null,v=null,E=new Re(0,0,0),P=0,C=!1,A=null,I=null,N=null,O=null,z=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),k=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=j>=2);let ee=null,Ee={},Pe=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),X=new At().fromArray(Pe),me=new At().fromArray(Xe);function Ie(U,Z,ie,ce){let _e=new Uint8Array(4),Me=n.createTexture();n.bindTexture(U,Me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ie;Ze++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Z+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Me}let He={};He[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(Na),Jt(!1),qi(sp),we(n.CULL_FACE),ln(Gr);function we(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ot(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function dn(U,Z){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Z&&d[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),d[n.DRAW_FRAMEBUFFER]=Z,d[n.READ_FRAMEBUFFER]=Z,!0):d[U]===Z?!1:(n.bindFramebuffer(U,Z),d[U]=Z,!0)}function Ye(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Bt(U,Z){let ie=f,ce=!1;if(U){ie=x.get(Z),ie===void 0&&(ie=[],x.set(Z,ie));let _e=U.textures;if(ie.length!==_e.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ze=_e.length;Me<Ze;Me++)ie[Me]=n.COLOR_ATTACHMENT0+Me;ie.length=_e.length,ce=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ie)}function Zt(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let xt={[Wr]:n.FUNC_ADD,[rx]:n.FUNC_SUBTRACT,[ax]:n.FUNC_REVERSE_SUBTRACT};xt[ox]=n.MIN,xt[lx]=n.MAX;let Ln={[cx]:n.ZERO,[ux]:n.ONE,[hx]:n.SRC_COLOR,[op]:n.SRC_ALPHA,[xx]:n.SRC_ALPHA_SATURATE,[mx]:n.DST_COLOR,[fx]:n.DST_ALPHA,[dx]:n.ONE_MINUS_SRC_COLOR,[lp]:n.ONE_MINUS_SRC_ALPHA,[gx]:n.ONE_MINUS_DST_COLOR,[px]:n.ONE_MINUS_DST_ALPHA,[vx]:n.CONSTANT_COLOR,[yx]:n.ONE_MINUS_CONSTANT_COLOR,[_x]:n.CONSTANT_ALPHA,[bx]:n.ONE_MINUS_CONSTANT_ALPHA};function ln(U,Z,ie,ce,_e,Me,Ze,se,ut,Oe){if(U===Gr){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(we(n.BLEND),m=!0),U!==sx){if(U!==g||Oe!==C){if((_!==Wr||R!==Wr)&&(n.blendEquation(n.FUNC_ADD),_=Wr,R=Wr),Oe)switch(U){case Ka:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case rp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",U);break}else switch(U){case Ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rp:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",U);break}w=null,T=null,S=null,v=null,E.set(0,0,0),P=0,g=U,C=Oe}return}_e=_e||Z,Me=Me||ie,Ze=Ze||ce,(Z!==_||_e!==R)&&(n.blendEquationSeparate(xt[Z],xt[_e]),_=Z,R=_e),(ie!==w||ce!==T||Me!==S||Ze!==v)&&(n.blendFuncSeparate(Ln[ie],Ln[ce],Ln[Me],Ln[Ze]),w=ie,T=ce,S=Me,v=Ze),(se.equals(E)===!1||ut!==P)&&(n.blendColor(se.r,se.g,se.b,ut),E.copy(se),P=ut),g=U,C=!1}function Ii(U,Z){U.side===bt?ot(n.CULL_FACE):we(n.CULL_FACE);let ie=U.side===Un;Z&&(ie=!ie),Jt(ie),U.blending===Ka&&U.transparent===!1?ln(Gr):ln(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ce=U.stencilWrite;o.setTest(ce),ce&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xi(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(U){A!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),A=U)}function qi(U){U!==nx?(we(n.CULL_FACE),U!==I&&(U===sp?n.cullFace(n.BACK):U===ix?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),I=U}function Dn(U){U!==N&&(k&&n.lineWidth(U),N=U)}function xi(U,Z,ie){U?(we(n.POLYGON_OFFSET_FILL),(O!==Z||z!==ie)&&(O=Z,z=ie,a.getReversed()&&(Z=-Z,ie=-ie),n.polygonOffset(Z,ie))):ot(n.POLYGON_OFFSET_FILL)}function Li(U){U?we(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function Di(U){U===void 0&&(U=n.TEXTURE0+W-1),ee!==U&&(n.activeTexture(U),ee=U)}function F(U,Z,ie){ie===void 0&&(ee===null?ie=n.TEXTURE0+W-1:ie=ee);let ce=Ee[ie];ce===void 0&&(ce={type:void 0,texture:void 0},Ee[ie]=ce),(ce.type!==U||ce.texture!==Z)&&(ee!==ie&&(n.activeTexture(ie),ee=ie),n.bindTexture(U,Z||He[U]),ce.type=U,ce.texture=Z)}function Ni(){let U=Ee[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function Qt(){try{n.compressedTexImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function ge(){try{n.texSubImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function xn(){try{n.texSubImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function b(){try{n.texStorage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function H(){try{n.texImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function ne(){try{n.texImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function Q(U){return p[U]!==void 0?p[U]:n.getParameter(U)}function fe(U,Z){p[U]!==Z&&(n.pixelStorei(U,Z),p[U]=Z)}function xe(U){X.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function J(U){me.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function K(U,Z){let ie=u.get(Z);ie===void 0&&(ie=new WeakMap,u.set(Z,ie));let ce=ie.get(U);ce===void 0&&(ce=n.getUniformBlockIndex(Z,U.name),n.uniformBlockBinding(Z,ce,ce),ie.set(U,ce))}function pe(U,Z,ie){let _e=u.get(Z).get(U);l[_e]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ie),l[_e]=ie)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},ee=null,Ee={},d={},l={},x=new WeakMap,f=[],y=null,m=!1,g=null,_=null,w=null,T=null,R=null,S=null,v=null,E=new Re(0,0,0),P=0,C=!1,A=null,I=null,N=null,O=null,z=null,X.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ot,bindFramebuffer:dn,getBoundFramebuffer:Ye,drawBuffers:Bt,useProgram:Zt,setBlending:ln,setMaterial:Ii,setFlipSided:Jt,setCullFace:qi,setLineWidth:Dn,setPolygonOffset:xi,setScissorTest:Li,activeTexture:Di,bindTexture:F,unbindTexture:Ni,compressedTexImage2D:Kt,compressedTexImage3D:Qt,texImage2D:H,texImage3D:ne,pixelStorei:fe,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:pe,texStorage2D:L,texStorage3D:b,texSubImage2D:ge,texSubImage3D:xn,compressedTexSubImage2D:je,compressedTexSubImage3D:st,scissor:xe,viewport:J,reset:Le}}function h2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ke,h=new WeakMap,p=new Set,d,x=new WeakMap,f=new Set,y=new FinalizationRegistry(L=>f.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return m?new OffscreenCanvas(L,b):Ba("canvas")}function _(L,b,H){let ne=1,Q=st(L);if((Q.width>H||Q.height>H)&&(ne=H/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(ne*Q.width),xe=Math.floor(ne*Q.height);d===void 0&&(d=g(fe,xe));let J=b?g(fe,xe):d;return J.width=fe,J.height=xe,J.getContext("2d").drawImage(L,0,0,fe,xe),Ve("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+xe+")."),J}else return"data"in L&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function w(L){return L.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function T(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,b,H,ne,Q,fe=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe;ne&&(xe=e.get("EXT_texture_norm16"),xe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&xe&&(J=xe.R16_EXT),H===n.SHORT&&xe&&(J=xe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),b===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&xe&&(J=xe.RG16_EXT),H===n.SHORT&&xe&&(J=xe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&xe&&(J=xe.RGB16_EXT),H===n.SHORT&&xe&&(J=xe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){let K=fe?sl:yt.getTransfer(Q);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=K===Nt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&xe&&(J=xe.RGBA16_EXT),H===n.SHORT&&xe&&(J=xe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(L,b){let H;return L?b===null||b===es||b===$r?H=n.DEPTH24_STENCIL8:b===ci?H=n.DEPTH32F_STENCIL8:b===Qa&&(H=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===es||b===$r?H=n.DEPTH_COMPONENT24:b===ci?H=n.DEPTH_COMPONENT32F:b===Qa&&(H=n.DEPTH_COMPONENT16),H}function E(L,b){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function P(L){let b=new WeakRef(L);i.get(L).__ref=b,f.add(b),y.register(L,b,b)}function C(L){let b=i.get(L).__ref;b!==void 0&&(f.delete(b),y.unregister(b))}function A(L){N(L.target)}function I(L){O(L.target)}function N(L){L.removeEventListener("dispose",A),C(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&p.delete(L)}function O(L){L.removeEventListener("dispose",I),C(L),j(L)}function z(){for(let L of f){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):N(b))}f.clear(),p.clear()}function W(L){let b=i.get(L);if(b.__webglInit===void 0)return;let H=L.source,ne=x.get(H);if(ne){let Q=ne[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(L),Object.keys(ne).length===0&&x.delete(H)}i.remove(L)}function k(L){let b=i.get(L);n.deleteTexture(b.__webglTexture);let H=L.source,ne=x.get(H);delete ne[b.__cacheKey],a.memory.textures--}function j(L){let b=i.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&N(H),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let fe=0;fe<b.__webglFramebuffer[Q].length;fe++)n.deleteFramebuffer(b.__webglFramebuffer[Q][fe]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ne=L.textures;for(let Q=0,fe=ne.length;Q<fe;Q++){let xe=i.get(ne[Q]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(L)}let $=0;function ee(){$=0}function Ee(){return $}function Pe(L){$=L}function Xe(){let L=$;return L>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,L}function X(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function me(L,b){let H=i.get(L);if(L.isVideoTexture&&xn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let ne=L.image;if(ne===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ln(H,L,b);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function Ie(L,b){let H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ln(H,L,b);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function He(L,b){let H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ln(H,L,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function we(L,b){let H=i.get(L);if(L.version>0&&H.__version!==L.version){Ii(H,L,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let ot={[Br]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[bu]:n.MIRRORED_REPEAT},dn={[nn]:n.NEAREST,[Yu]:n.NEAREST_MIPMAP_NEAREST,[vp]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Tx]:n.LINEAR_MIPMAP_NEAREST,[qr]:n.LINEAR_MIPMAP_LINEAR},Ye={[Cx]:n.NEVER,[Ap]:n.ALWAYS,[Px]:n.LESS,[Tp]:n.LEQUAL,[Ix]:n.EQUAL,[wp]:n.GEQUAL,[Lx]:n.GREATER,[Dx]:n.NOTEQUAL};function Bt(L,b){let H=b.magFilter,ne=b.minFilter;if(b.type===ci&&b.format!==xs&&b.format!==bs&&e.has("OES_texture_float_linear")===!1&&((H!==nn||ne!==nn&&ne!==Yu)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=nn,ne=ne!==nn&&ne!==Kn&&b.mipmaps.length>0?Yu:nn),n.texParameteri(L,n.TEXTURE_WRAP_S,ot[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ot[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ot[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,dn[H]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,dn[ne]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==vp&&b.minFilter!==qr||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Zt(L,b){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A),P(b));let ne=b.source,Q=x.get(ne);Q===void 0&&(Q={},x.set(ne,Q));let fe=X(b);if(fe!==L.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[fe].usedTimes++;let xe=Q[L.__cacheKey];xe!==void 0&&(Q[L.__cacheKey].usedTimes--,xe.usedTimes===0&&k(b)),L.__cacheKey=fe,L.__webglTexture=Q[fe].texture}return H}function xt(L,b,H){return Math.floor(Math.floor(L/H)/b)}function Ln(L,b,H,ne){let fe=L.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,ne,b.data);else{fe.sort((Le,U)=>Le.start-U.start);let xe=0;for(let Le=1;Le<fe.length;Le++){let U=fe[xe],Z=fe[Le],ie=U.start+U.count,ce=xt(Z.start,b.width,4),_e=xt(U.start,b.width,4);Z.start<=ie+1&&ce===_e&&xt(Z.start+Z.count-1,b.width,4)===ce?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++xe,fe[xe]=Z)}fe.length=xe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Le=0,U=fe.length;Le<U;Le++){let Z=fe[Le],ie=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),_e=ie%b.width,Me=Math.floor(ie/b.width),Ze=ce,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,_e,Me,Ze,se,H,ne,b.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function ln(L,b,H){let ne=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=n.TEXTURE_3D);let Q=Zt(L,b),fe=b.source;t.bindTexture(ne,L.__webglTexture,n.TEXTURE0+H);let xe=i.get(fe);if(fe.version!==xe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let se=yt.getPrimaries(yt.workingColorSpace),ut=b.colorSpace===qs?null:yt.getPrimaries(b.colorSpace),Oe=b.colorSpace===qs||se===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=_(b.image,!1,s.maxTextureSize);K=je(b,K);let pe=r.convert(b.format,b.colorSpace),Le=r.convert(b.type),U=S(b.internalFormat,pe,Le,b.normalized,b.colorSpace,b.isVideoTexture);Bt(ne,b);let Z,ie=b.mipmaps,ce=b.isVideoTexture!==!0,_e=xe.__version===void 0||Q===!0,Me=fe.dataReady,Ze=E(b,K);if(b.isDepthTexture)U=v(b.format===bs,b.type),_e&&(ce?t.texStorage2D(n.TEXTURE_2D,1,U,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,U,K.width,K.height,0,pe,Le,null));else if(b.isDataTexture)if(ie.length>0){ce&&_e&&t.texStorage2D(n.TEXTURE_2D,Ze,U,ie[0].width,ie[0].height);for(let se=0,ut=ie.length;se<ut;se++)Z=ie[se],ce?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Le,Z.data):t.texImage2D(n.TEXTURE_2D,se,U,Z.width,Z.height,0,pe,Le,Z.data);b.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(n.TEXTURE_2D,Ze,U,K.width,K.height),Me&&Ln(b,K,pe,Le)):t.texImage2D(n.TEXTURE_2D,0,U,K.width,K.height,0,pe,Le,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,U,ie[0].width,ie[0].height,K.depth);for(let se=0,ut=ie.length;se<ut;se++)if(Z=ie[se],b.format!==Fi)if(pe!==null)if(ce){if(Me)if(b.layerUpdates.size>0){let Oe=Dp(Z.width,Z.height,b.format,b.type);for(let Se of b.layerUpdates){let ft=Z.data.subarray(Se*Oe/Z.data.BYTES_PER_ELEMENT,(Se+1)*Oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Se,Z.width,Z.height,1,pe,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,K.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,U,Z.width,Z.height,K.depth,0,Z.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,K.depth,pe,Le,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,U,Z.width,Z.height,K.depth,0,pe,Le,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(n.TEXTURE_2D,Ze,U,ie[0].width,ie[0].height);for(let se=0,ut=ie.length;se<ut;se++)Z=ie[se],b.format!==Fi?pe!==null?ce?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,U,Z.width,Z.height,0,Z.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Le,Z.data):t.texImage2D(n.TEXTURE_2D,se,U,Z.width,Z.height,0,pe,Le,Z.data)}else if(b.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,U,K.width,K.height,K.depth),Me)if(b.layerUpdates.size>0){let se=Dp(K.width,K.height,b.format,b.type);for(let ut of b.layerUpdates){let Oe=K.data.subarray(ut*se/K.data.BYTES_PER_ELEMENT,(ut+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,K.width,K.height,1,pe,Le,Oe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pe,Le,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,pe,Le,K.data);else if(b.isData3DTexture)ce?(_e&&t.texStorage3D(n.TEXTURE_3D,Ze,U,K.width,K.height,K.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pe,Le,K.data)):t.texImage3D(n.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,pe,Le,K.data);else if(b.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(n.TEXTURE_2D,Ze,U,K.width,K.height);else{let se=K.width,ut=K.height;for(let Oe=0;Oe<Ze;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,U,se,ut,0,pe,Le,null),se>>=1,ut>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==se){se.appendChild(K),p.add(b),se.onpaint=ft=>{let fn=ft.changedElements;for(let $i of p)fn.includes($i.image)&&($i.needsUpdate=!0)},se.requestPaint();return}let ut;try{ut=se.getElementImageDefaultSize(K)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;se.requestPaint();return}let Oe=Math.ceil(ut.width),Se=Math.ceil(ut.height);if(Oe===0||Se===0)return;(_e||L.__width!==Oe||L.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Oe,L.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Oe,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&_e){let se=st(ie[0]);t.texStorage2D(n.TEXTURE_2D,Ze,U,se.width,se.height)}for(let se=0,ut=ie.length;se<ut;se++)Z=ie[se],ce?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,pe,Le,Z):t.texImage2D(n.TEXTURE_2D,se,U,pe,Le,Z);b.generateMipmaps=!1}else if(ce){if(_e){let se=st(K);t.texStorage2D(n.TEXTURE_2D,Ze,U,se.width,se.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Le,K)}else t.texImage2D(n.TEXTURE_2D,0,U,pe,Le,K);w(b)&&b.mipmapsAutoUpdate===!0&&T(ne),xe.__version=fe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ii(L,b,H){if(b.image.length!==6)return;let ne=Zt(L,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);let fe=i.get(Q);if(Q.version!==fe.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let xe=yt.getPrimaries(yt.workingColorSpace),J=b.colorSpace===qs?null:yt.getPrimaries(b.colorSpace),K=b.colorSpace===qs||xe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,Le=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Se=0;Se<6;Se++)!pe&&!Le?U[Se]=_(b.image[Se],!0,s.maxCubemapSize):U[Se]=Le?b.image[Se].image:b.image[Se],U[Se]=je(b,U[Se]);let Z=U[0],ie=r.convert(b.format,b.colorSpace),ce=r.convert(b.type),_e=S(b.internalFormat,ie,ce,b.normalized,b.colorSpace),Me=b.isVideoTexture!==!0,Ze=fe.__version===void 0||ne===!0,se=Q.dataReady,ut=E(b,Z);Bt(n.TEXTURE_CUBE_MAP,b);let Oe;if(b.isDepthTexture){if(_e=v(b.format===bs,b.type),Ze)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,Z.width,Z.height,0,ie,ce,null)}else if(pe){Me&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,_e,Z.width,Z.height);for(let Se=0;Se<6;Se++){Oe=U[Se].mipmaps;for(let ft=0;ft<Oe.length;ft++){let fn=Oe[ft];b.format!==Fi?ie!==null?Me?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,fn.width,fn.height,ie,fn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,_e,fn.width,fn.height,0,fn.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,fn.width,fn.height,ie,ce,fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,_e,fn.width,fn.height,0,ie,ce,fn.data)}}}else{if(Oe=b.mipmaps,Me&&Ze){Oe.length>0&&ut++;let Se=st(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Le){Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U[Se].width,U[Se].height,ie,ce,U[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,U[Se].width,U[Se].height,0,ie,ce,U[Se].data);for(let ft=0;ft<Oe.length;ft++){let $i=Oe[ft].image[Se].image;Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,$i.width,$i.height,ie,ce,$i.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,_e,$i.width,$i.height,0,ie,ce,$i.data)}}else{Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ie,ce,U[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ie,ce,U[Se]);for(let ft=0;ft<Oe.length;ft++){let fn=Oe[ft];Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,ie,ce,fn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,_e,ie,ce,fn.image[Se])}}}w(b)&&b.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),fe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Jt(L,b,H,ne,Q,fe){let xe=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=S(H.internalFormat,xe,J,H.normalized,H.colorSpace),pe=i.get(b),Le=i.get(H);if(Le.__renderTarget=b,!pe.__hasExternalTextures){let U=Math.max(1,b.width>>fe),Z=Math.max(1,b.height>>fe);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,fe,K,U,Z,b.depth,0,xe,J,null):t.texImage2D(Q,fe,K,U,Z,0,xe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,Le.__webglTexture,0,Qt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,Le.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qi(L,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){let ne=b.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,fe=v(b.stencilBuffer,Q),xe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(b),fe,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(b),fe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,fe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{let ne=b.textures;for(let Q=0;Q<ne.length;Q++){let fe=ne[Q],xe=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),K=S(fe.internalFormat,xe,J,fe.normalized,fe.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(b),K,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dn(L,b,H){let ne=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let fe=ne?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||fe.width!==b.width||fe.height!==b.height)&&(fe.width=b.width,fe.height=b.height,b.depthTexture.needsUpdate=!0),ne?we(b.depthTexture,0):me(b.depthTexture,0);let xe=Q.__webglTexture,J=Qt(b),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,pe=b.depthTexture.format===bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===xs)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,K,xe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pe,K,xe,0);else if(b.depthTexture.format===bs)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,K,xe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pe,K,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xi(L){let b=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=ne}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)Dn(b.__webglFramebuffer[ne],L,ne);else L.texture.mipmaps.length>0?Dn(b.__webglFramebuffer[0],L,0):Dn(b.__webglFramebuffer,L,0);else if(H){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=n.createRenderbuffer(),qi(b.__webglDepthbuffer[ne],L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),qi(b.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(L,b,H){let ne=i.get(L);b!==void 0&&Jt(ne.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&xi(L)}function Di(L){let b=L.texture,H=i.get(L),ne=i.get(b);L.addEventListener("dispose",I),P(L);let Q=L.textures,fe=L.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=b.version,a.memory.textures++),fe){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[J][K]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(xe)for(let J=0,K=Q.length;J<K;J++){let pe=i.get(Q[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ge(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let pe=r.convert(K.format,K.colorSpace),Le=r.convert(K.type),U=S(K.internalFormat,pe,Le,K.normalized,K.colorSpace,L.isXRRenderTarget===!0),Z=Qt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),qi(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Jt(H.__webglFramebuffer[J][K],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Jt(H.__webglFramebuffer[J],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(b)?T(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let J=0,K=Q.length;J<K;J++){let pe=Q[J],Le=i.get(pe),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Le.__webglTexture),Bt(U,pe),Jt(H.__webglFramebuffer,L,pe,n.COLOR_ATTACHMENT0+J,U,0),w(pe)&&T(U)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),Bt(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Jt(H.__webglFramebuffer[K],L,b,n.COLOR_ATTACHMENT0,J,K);else Jt(H.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,J,0);w(b)?T(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&xi(L)}function F(L){let b=L.textures;for(let H=0,ne=b.length;H<ne;H++){let Q=b[H];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let fe=R(L),xe=i.get(Q).__webglTexture;t.bindTexture(fe,xe),T(fe),t.unbindTexture()}}}let Ni=[];function Kt(L){if(L.samples>0){if(ge(L)===!1){let b=L.textures,H=L.width,ne=L.height,Q=n.COLOR_BUFFER_BIT,fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),J=b.length>1;if(J)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let Le=i.get(b[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,H,ne,0,0,H,ne,Q,n.NEAREST),l===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ni.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let Le=i.get(b[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Qt(L){return Math.min(s.maxSamples,L.samples)}function ge(L){let b=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xn(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function je(L,b){let H=L.colorSpace,ne=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==il&&H!==qs&&(yt.getTransfer(H)===Nt?(ne!==Fi||Q!==li)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",H)),b}function st(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Xe,this.resetTextureUnits=ee,this.getTextureUnits=Ee,this.setTextureUnits=Pe,this.setTexture2D=me,this.setTexture2DArray=Ie,this.setTexture3D=He,this.setTextureCube=we,this.rebindTextures=Li,this.setupRenderTarget=Di,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=xi,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=ge,this.dispose=z}function d2(n,e){function t(i,s=qs){let r,a=yt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Zu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yp)return n.BYTE;if(i===_p)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===ju)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===ts)return n.HALF_FLOAT;if(i===Sp)return n.ALPHA;if(i===Ep)return n.RGB;if(i===Fi)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===Ku)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===eh)return n.RG_INTEGER;if(i===th)return n.RGBA_INTEGER;if(i===Cl||i===Pl||i===Il||i===Ll)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===sh||i===rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===oh||i===lh||i===ch||i===uh||i===Dl||i===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===oh)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ch)return r.COMPRESSED_R11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dl)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===bh||i===Mh||i===Sh||i===Eh||i===Th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Ah||i===Rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Ph||i===Nl||i===Ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`,Yp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:f2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jp=class extends vs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,d=null,x=null,f=null,y=typeof XRWebGLBinding<"u",m=new Yp,g={},_=t.getContextAttributes(),w=null,T=null,R=[],S=[],v=new ke,E=null,P=null,C=new Nn;C.viewport=new At;let A=new Nn;A.viewport=new At;let I=[C,A],N=new qu,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let me=R[X];return me===void 0&&(me=new ka,R[X]=me),me.getTargetRaySpace()},this.getControllerGrip=function(X){let me=R[X];return me===void 0&&(me=new ka,R[X]=me),me.getGripSpace()},this.getHand=function(X){let me=R[X];return me===void 0&&(me=new ka,R[X]=me),me.getHandSpace()};function W(X){let me=S.indexOf(X.inputSource);if(me===-1)return;let Ie=R[me];Ie!==void 0&&(Ie.update(X.inputSource,X.frame,u||a),Ie.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let X=0;X<R.length;X++){let me=S[X];me!==null&&(S[X]=null,R[X].disconnect(me))}O=null,z=null,m.reset();for(let X in g)delete g[X];if(e.setRenderTarget(w),x=null,d=null,p=null,s=null,T=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,He=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=_.stencil?bs:xs,He=_.stencil?$r:es);let ot={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Qn(d.textureWidth,d.textureHeight,{format:Fi,type:li,depthTexture:new Vs(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new Qn(x.framebufferWidth,x.framebufferHeight,{format:Fi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(X){for(let me=0;me<X.removed.length;me++){let Ie=X.removed[me],He=S.indexOf(Ie);He>=0&&(S[He]=null,R[He].disconnect(Ie))}for(let me=0;me<X.added.length;me++){let Ie=X.added[me],He=S.indexOf(Ie);if(He===-1){for(let ot=0;ot<R.length;ot++)if(ot>=S.length){S.push(Ie),He=ot;break}else if(S[ot]===null){S[ot]=Ie,He=ot;break}if(He===-1)break}let we=R[He];we&&we.connect(Ie)}}function $(X,me){me===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(me.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let me=X.near,Ie=X.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),N.near=A.near=C.near=me,N.far=A.far=C.far=Ie,(O!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,z=N.far),N.layers.mask=X.layers.mask|6,C.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let He=X.parent,we=N.cameras;$(N,He);for(let ot=0;ot<we.length;ot++)$(we[ot],He);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),ee(X,N,He)};function ee(X,me,Ie){Ie===null?X.matrix.copy(me.matrixWorld):(X.matrix.copy(Ie.matrixWorld),X.matrix.invert(),X.matrix.multiply(me.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(me.projectionMatrix),X.projectionMatrixInverse.copy(me.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Su*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return g[X]};let Ee=null;function Pe(X,me){if(h=me.getViewerPose(u||a),f=me,h!==null){let Ie=h.views;x!==null&&(e.setRenderTargetFramebuffer(T,x.framebuffer),e.setRenderTarget(T));let He=!1;Ie.length!==N.cameras.length&&(N.cameras.length=0,He=!0);for(let Ye=0;Ye<Ie.length;Ye++){let Bt=Ie[Ye],Zt=null;if(x!==null)Zt=x.getViewport(Bt);else{let Ln=p.getViewSubImage(d,Bt);Zt=Ln.viewport,Ye===0&&(e.setRenderTargetTextures(T,Ln.colorTexture,Ln.depthStencilTexture),e.setRenderTarget(T))}let xt=I[Ye];xt===void 0&&(xt=new Nn,xt.layers.enable(Ye),xt.viewport=new At,I[Ye]=xt),xt.matrix.fromArray(Bt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Bt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ye===0&&(N.matrix.copy(xt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),He===!0&&N.cameras.push(xt)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Ye=p.getDepthInformation(Ie[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Ye=0;Ye<Ie.length;Ye++){let Bt=Ie[Ye].camera;if(Bt){let Zt=g[Bt];Zt||(Zt=new xl,g[Bt]=Zt);let xt=p.getCameraImage(Bt);Zt.sourceTexture=xt}}}}for(let Ie=0;Ie<R.length;Ie++){let He=S[Ie],we=R[Ie];He!==null&&we!==void 0&&we.update(He,me,u||a)}Ee&&Ee(X,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),f=null}let Xe=new hv;Xe.setAnimationLoop(Pe),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}},m2=new ht,bv=new nt;bv.set(-1,0,0,0,1,0,0,0,1);function g2(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Pp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&x(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?u(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,T=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function x(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x2(n,e,t,i){let s={},r={};function a(_,w){let T=w.program;i.uniformBlockBinding(_,T,s[_.id])}function o(_,w){let T=s[_.id];T===void 0&&(f(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",m));let R=w.program;i.updateUBOMapping(_,R);let S=e.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function l(_){let w=n.createBuffer(),T=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function u(_){let w=s[_.id],T=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,v=T.length;S<v;S++){let E=T[S];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)h(E[P],S,P,R);else h(E,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,T,R){if(d(_,w,T,R)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let C=v[P],A=y(C,!0);p(C,_.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function p(_,w,T){typeof _=="number"||typeof _=="boolean"?w[T]=_:_.isMatrix3?(w[T]=_.elements[0],w[T+1]=_.elements[1],w[T+2]=_.elements[2],w[T+3]=0,w[T+4]=_.elements[3],w[T+5]=_.elements[4],w[T+6]=_.elements[5],w[T+7]=0,w[T+8]=_.elements[6],w[T+9]=_.elements[7],w[T+10]=_.elements[8],w[T+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-T),T):_.toArray(w,T)}function d(_,w,T,R){let S=_.value,v=w+"_"+T;if(Array.isArray(S)){R[v]===void 0&&(R[v]=[]);let E=R[v],P=!1;for(let C=0;C<S.length;C++)x(S[C],E,C)===!0&&(P=!0);return P}return x(S,R,v)}function x(_,w,T){if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{let R=w[T];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function f(_){let w=_.uniforms,T=0,R=16;for(let v=0,E=w.length;v<E;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let C=0,A=P.length;C<A;C++){let I=P[C],N=Array.isArray(I.value)?I.value:[I.value],O=Array.isArray(w[v])||Array.isArray(I.value),z=T;for(let k=0,j=N.length;k<j;k++){let $=N[k],ee=y($,O),Ee=T%R,Pe=Ee%ee.boundary,Xe=Ee+Pe;T+=Pe,Xe!==0&&R-Xe<ee.storage&&(T+=R-Xe),k===0&&(z=T),T+=ee.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((T-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let S=T%R;return S>0&&(T+=R-S),_.__size=T,_.__cache={},this}function y(_,w){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var v2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function y2(){return Ms===null&&(Ms=new Wa(v2,16,16,dr,ts),Ms.name="DFG_LUT",Ms.minFilter=Kn,Ms.magFilter=Kn,Ms.wrapS=ms,Ms.wrapT=ms,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var kh=class{constructor(e={}){let{canvas:t=Nx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:x=li}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let y=x,m=new Set([th,eh,Qu]),g=new Set([li,es,Qa,$r,Zu,Ju]),_=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,v=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,I=null,N=null,O=null,z=null;this._outputColorSpace=Xt;let W=0,k=0,j=null,$=-1,ee=null,Ee=new At,Pe=new At,Xe=null,X=new Re(0),me=0,Ie=t.width,He=t.height,we=1,ot=null,dn=null,Ye=new At(0,0,Ie,He),Bt=new At(0,0,Ie,He),Zt=!1,xt=new ar,Ln=new Ru,ln=!1,Ii=!1,Jt=new ht,qi=new D,Dn=new At,xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Li=!1;function Di(){return j===null?we:1}let F=i;function Ni(M,B){return t.getContext(M,B)}let Kt,Qt,ge,xn,je,st,L,b,H,ne,Q,fe,xe,J,K,pe,Le,U,Z,ie,ce,_e,Me;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),F===null){let B="webgl2";if(F=Ni(B,M),F===null)throw Ni(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),qe("WebGLRenderer: "+M.message),M}function Ze(){Kt=new PE(F),Kt.init(),ce=new d2(F,Kt),Qt=new yE(F,Kt,e,ce),ge=new u2(F,Kt),Qt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),N=F.createFramebuffer(),O=F.createFramebuffer(),z=F.createFramebuffer(),xn=new DE(F),je=new ZT,st=new h2(F,Kt,ge,je,Qt,ce,xn),L=new CE(C),b=new LM(F),_e=new xE(F,b),H=new IE(F,b,xn,_e),ne=new UE(F,H,b,_e,xn),U=new NE(F,Qt,st),K=new _E(je),Q=new jT(C,L,Kt,Qt,_e,K),fe=new g2(C,je),xe=new KT,J=new s2(Kt),Le=new gE(C,L,ge,ne,f,l),pe=new c2(C,ne,Qt),Me=new x2(F,xn,Qt,ge),Z=new vE(F,Kt,xn),ie=new LE(F,Kt,xn),xn.programs=Q.programs,C.capabilities=Qt,C.extensions=Kt,C.properties=je,C.renderLists=xe,C.shadowMap=pe,C.state=ge,C.info=xn}y!==li&&(P=new OE(y,t.width,t.height,o,s,r));let se=new jp(C,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Kt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Kt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(M){M===void 0||M===we||(we=M,this.setSize(Ie,He,!1))},this.getSize=function(M){return M.set(Ie,He)},this.setSize=function(M,B,q=!0){if(se.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=M,He=B,t.width=Math.floor(M*we),t.height=Math.floor(B*we),q===!0&&(t.style.width=M+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(Ie*we,He*we).floor()},this.setDrawingBufferSize=function(M,B,q){Ie=M,He=B,we=q,t.width=Math.floor(M*q),t.height=Math.floor(B*q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(y===li){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Ee)},this.getViewport=function(M){return M.copy(Ye)},this.setViewport=function(M,B,q,G){M.isVector4?Ye.set(M.x,M.y,M.z,M.w):Ye.set(M,B,q,G),ge.viewport(Ee.copy(Ye).multiplyScalar(Di()).round())},this.getScissor=function(M){return M.copy(Bt)},this.setScissor=function(M,B,q,G){M.isVector4?Bt.set(M.x,M.y,M.z,M.w):Bt.set(M,B,q,G),ge.scissor(Pe.copy(Bt).multiplyScalar(Di()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(M){ge.setScissorTest(Zt=M)},this.setOpaqueSort=function(M){ot=M},this.setTransparentSort=function(M){dn=M},this.getClearColor=function(M){return M.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,q=!0){let G=0;if(M){let V=!1;if(j!==null){let ve=j.texture.format;V=m.has(ve)}if(V){let ve=j.texture.type,De=g.has(ve),ye=Le.getClearColor(),Ae=Le.getClearAlpha(),Ge=ye.r,Ke=ye.g,vt=ye.b;De?(_[0]=Ge,_[1]=Ke,_[2]=vt,_[3]=Ae,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Ge,w[1]=Ke,w[2]=vt,w[3]=Ae,F.clearBufferiv(F.COLOR,0,w))}else G|=F.COLOR_BUFFER_BIT}B&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),I=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),P!==null&&P.dispose(),Le.dispose(),xe.dispose(),J.dispose(),st.dispose(),je.dispose(),L.dispose(),ne.dispose(),H.dispose(),_e.dispose(),Me.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",ig),se.removeEventListener("sessionend",sg),Rr.stop()};function ut(M){M.preventDefault(),rl("WebGLRenderer: Context Lost."),A=!0}function Oe(){rl("WebGLRenderer: Context Restored."),A=!1;let M=xn.autoReset,B=pe.enabled,q=pe.autoUpdate,G=pe.needsUpdate,V=pe.type;Ze(),xn.autoReset=M,pe.enabled=B,pe.autoUpdate=q,pe.needsUpdate=G,pe.type=V}function Se(M){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ft(M){let B=M.target;B.removeEventListener("dispose",ft),fn(B)}function fn(M){$i(M),je.remove(M)}function $i(M){let B=je.get(M).programs;B!==void 0&&(B.forEach(function(q){Q.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,q,G,V,ve){B===null&&(B=xi);let De=V.isMesh&&V.matrixWorld.determinantAffine()<0,ye=Vb(M,B,q,G,V);ge.setMaterial(G,De);let Ae=q.index,Ge=1;if(G.wireframe===!0){if(Ae=H.getWireframeAttribute(q),Ae===void 0)return;Ge=2}let Ke=q.drawRange,vt=q.attributes.position,Be=Ke.start*Ge,mt=(Ke.start+Ke.count)*Ge;ve!==null&&(Be=Math.max(Be,ve.start*Ge),mt=Math.min(mt,(ve.start+ve.count)*Ge)),Ae!==null?(Be=Math.max(Be,0),mt=Math.min(mt,Ae.count)):vt!=null&&(Be=Math.max(Be,0),mt=Math.min(mt,vt.count));let cn=mt-Be;if(cn<0||cn===1/0)return;_e.setup(V,G,ye,q,Ae);let Gt,kt=Z;if(Ae!==null&&(Gt=b.get(Ae),kt=ie,kt.setIndex(Gt)),V.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Di()),kt.setMode(F.LINES)):kt.setMode(F.TRIANGLES);else if(V.isLine){let Fn=G.linewidth;Fn===void 0&&(Fn=1),ge.setLineWidth(Fn*Di()),V.isLineSegments?kt.setMode(F.LINES):V.isLineLoop?kt.setMode(F.LINE_LOOP):kt.setMode(F.LINE_STRIP)}else V.isPoints?kt.setMode(F.POINTS):V.isSprite&&kt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))kt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Fn=V._multiDrawStarts,Ne=V._multiDrawCounts,Zn=V._multiDrawCount,It=Ae?b.get(Ae).bytesPerElement:1,Cr=je.get(G).currentProgram.getUniforms();for(let zn=0;zn<Zn;zn++)Cr.setValue(F,"_gl_DrawID",zn),kt.render(Fn[zn]/It,Ne[zn])}else if(V.isInstancedMesh)kt.renderInstances(Be,cn,V.count);else if(q.isInstancedBufferGeometry){let Fn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Fn);kt.renderInstances(Be,cn,Ne)}else kt.render(Be,cn)};function ng(M,B,q,G){I!==null&&M.isNodeMaterial&&I.setObject(G,M),ln===!0&&K.setState(M,q,!1),M.transparent===!0&&M.side===bt&&M.forceSinglePass===!1?(M.side=Un,M.needsUpdate=!0,Vo(M,B,G),M.side=ur,M.needsUpdate=!0,Vo(M,B,G),M.side=bt):Vo(M,B,G)}this.compile=function(M,B,q=null){q===null&&(q=M),I!==null&&I.renderStart(M,B,q),S=J.get(q),S.init(B),E.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),M!==q&&M.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Ii=this.localClippingEnabled,ln=K.init(this.clippingPlanes,Ii),ln===!0&&K.setGlobalState(this.clippingPlanes,B),I!==null&&pe.render(S.state.shadowsArray,q,B);let G=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ve=V.material;if(ve)if(Array.isArray(ve))for(let De=0;De<ve.length;De++){let ye=ve[De];ng(ye,q,B,V),G.add(ye)}else ng(ve,q,B,V),G.add(ve)}),S=E.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(M,B,q=null){let G=this.compile(M,B,q);return new Promise(V=>{function ve(){if(G.forEach(function(De){let Ae=je.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(De)}),G.size===0){V(M);return}setTimeout(ve,10)}Kt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vf=null;function Hb(M){vf&&vf(M)}function ig(){Rr.stop()}function sg(){Rr.start()}let Rr=new hv;Rr.setAnimationLoop(Hb),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(M){vf=M,se.setAnimationLoop(M),M===null?Rr.stop():Rr.start()},se.addEventListener("sessionstart",ig),se.addEventListener("sessionend",sg),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(M,B);let q=se.enabled===!0&&se.isPresenting===!0,G=P!==null&&(j===null||q)&&P.begin(C,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,B,j),S=J.get(M,E.length),S.init(B),S.state.textureUnits=st.getTextureUnits(),E.push(S),Jt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ln.setFromArrayCamera(B):xt.setFromProjectionMatrix(Jt,Bi,B.reversedDepth),Ii=this.localClippingEnabled,ln=K.init(this.clippingPlanes,Ii),R=xe.get(M,v.length),R.init(),v.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&yf(De,B,-1/0,C.sortObjects)}yf(M,B,0,C.sortObjects),R.finish(),I!==null&&I.updateLights(S.state.lightsArray),C.sortObjects===!0&&R.sort(ot,dn),Li=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Li&&Le.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),ln===!0&&K.beginShadows();let V=S.state.shadowsArray;if(pe.render(V,M,B),ln===!0&&K.endShadows(),(G&&P.hasRenderPass())===!1){let De=R.opaque,ye=R.transmissive;if(S.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(ye.length>0)for(let Ge=0,Ke=Ae.length;Ge<Ke;Ge++){let vt=Ae[Ge];ag(De,ye,M,vt)}Li&&Le.render(M);for(let Ge=0,Ke=Ae.length;Ge<Ke;Ge++){let vt=Ae[Ge];rg(R,M,vt,vt.viewport)}}else ye.length>0&&ag(De,ye,M,B),Li&&Le.render(M),rg(R,M,B)}j!==null&&k===0&&(st.updateMultisampleRenderTarget(j),st.updateRenderTargetMipmap(j)),G&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,B),_e.resetDefaultState(),$=-1,ee=null,E.pop(),E.length>0?(S=E[E.length-1],st.setTextureUnits(S.state.textureUnits),ln===!0&&K.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,I!==null&&I.renderEnd()};function yf(M,B,q,G){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let De=B.isArrayCamera?Ln:xt;if(!M.frustumCulled||M.intersectsFrustum(De)){G&&Dn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Jt);let ye=ne.update(M),Ae=M.material;Ae.visible&&R.push(M,ye,Ae,q,Dn.z,null,B)}}else if(M.isMesh||M.isLine||M.isPoints){let De=B.isArrayCamera?Ln:xt;if(!M.frustumCulled||M.intersectsFrustum(De)){let ye=ne.update(M),Ae=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Dn.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Dn.copy(ye.boundingSphere.center)),Dn.applyMatrix4(M.matrixWorld).applyMatrix4(Jt)),Array.isArray(Ae)){let Ge=ye.groups;for(let Ke=0,vt=Ge.length;Ke<vt;Ke++){let Be=Ge[Ke],mt=Ae[Be.materialIndex];mt&&mt.visible&&R.push(M,ye,mt,q,Dn.z,Be,B)}}else Ae.visible&&R.push(M,ye,Ae,q,Dn.z,null,B)}}}let ve=M.children;for(let De=0,ye=ve.length;De<ye;De++)yf(ve[De],B,q,G)}function rg(M,B,q,G){let{opaque:V,transmissive:ve,transparent:De}=M;S.setupLightsView(q),ln===!0&&K.setGlobalState(C.clippingPlanes,q),G&&ge.viewport(Ee.copy(G)),V.length>0&&Ic(V,B,q),ve.length>0&&Ic(ve,B,q),De.length>0&&Ic(De,B,q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ag(M,B,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Be=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Qn(1,1,{generateMipmaps:!0,type:Be?ts:li,minFilter:qr,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ve=S.state.transmissionRenderTarget[G.id],De=G.viewport||Ee;ve.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ae=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(X),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),Li&&Le.render(q);let Ke=C.toneMapping;C.toneMapping=_s;let vt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ln===!0&&K.setGlobalState(C.clippingPlanes,G),Ic(M,q,G),st.updateMultisampleRenderTarget(ve),st.updateRenderTargetMipmap(ve),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let mt=0,cn=B.length;mt<cn;mt++){let Gt=B[mt],{object:kt,geometry:Fn,material:Ne,group:Zn}=Gt;if(Ne.side===bt&&kt.layers.test(G.layers)){let It=Ne.side;Ne.side=Un,Ne.needsUpdate=!0,og(kt,q,G,Fn,Ne,Zn),Ne.side=It,Ne.needsUpdate=!0,Be=!0}}Be===!0&&(st.updateMultisampleRenderTarget(ve),st.updateRenderTargetMipmap(ve))}C.setRenderTarget(ye,Ae,Ge),C.setClearColor(X,me),vt!==void 0&&(G.viewport=vt),C.toneMapping=Ke}function Ic(M,B,q){let G=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ve=M.length;V<ve;V++){let De=M[V],{object:ye,geometry:Ae,group:Ge}=De,Ke=De.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),ye.layers.test(q.layers)&&og(ye,B,q,Ae,Ke,Ge)}}function og(M,B,q,G,V,ve){I!==null&&V.isNodeMaterial&&I.setObject(M,V),M.onBeforeRender(C,B,q,G,V,ve),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(C,B,q,G,M,ve),V.transparent===!0&&V.side===bt&&V.forceSinglePass===!1?(V.side=Un,V.needsUpdate=!0,C.renderBufferDirect(q,B,G,V,M,ve),V.side=ur,V.needsUpdate=!0,C.renderBufferDirect(q,B,G,V,M,ve),V.side=bt):C.renderBufferDirect(q,B,G,V,M,ve),M.onAfterRender(C,B,q,G,V,ve)}function lg(M){let B=0;for(let q of M)q.texture!==null&&B++;return B}function Vo(M,B,q){B.isScene!==!0&&(B=xi);let G=je.get(M),V=S.state.lights,ve=S.state.shadowsArray,De=V.state.version,ye=Q.getParameters(M,V.state,ve,B,q,S.state.lightProbeGridArray),Ae=Q.getProgramCacheKey(ye),Ge=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;let Ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=L.get(M.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,Ge===void 0&&(M.addEventListener("dispose",ft),Ge=new Map,G.programs=Ge,G.programVariants=new Map);let vt=Ge.get(Ae);if(vt!==void 0){if(G.currentProgram===vt&&G.lightsStateVersion===De)return ug(M,ye),vt}else ye.uniforms=Q.getUniforms(M),I!==null&&M.isNodeMaterial&&I.build(M,q,ye),M.onBeforeCompile(ye,C),vt=Q.acquireProgram(ye,Ae),Ge.set(Ae,vt),G.uniforms=ye.uniforms;let Be=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=K.uniform),ug(M,ye),G.needsLights=qb(M),G.lightsStateVersion=De,G.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.sunLights.value=V.state.sun,Be.sunLightShadows.value=V.state.sunShadow,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.sunShadowMatrix.value=V.state.sunShadowMatrix,Be.sunShadowCascade.value=V.state.sunShadowCascade,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=lg(S.state.lightProbeGridArray),G.currentProgram=vt,G.uniformsList=null,vt}function Gb(M,B,q,G,V){let ve=je.get(M),De=ve.currentProgram.id+","+G+","+V,ye=ve.programVariants.get(De);return ye===void 0?(ye=Vo(M,B,q),ve.programVariants.set(De,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=V),ye}function cg(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=to.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function ug(M,B){let q=je.get(M);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Vb(M,B,q,G,V){B.isScene!==!0&&(B=xi),st.resetTextureUnits();let ve=B.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,ye=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yt.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ge=L.get(G.envMap||De,Ae),Ke=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!q.morphAttributes.position,mt=!!q.morphAttributes.normal,cn=!!q.morphAttributes.color,Gt=_s;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Gt=C.toneMapping);let kt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Fn=kt!==void 0?kt.length:0,Ne=je.get(G),Zn=S.state.lights;if(ln===!0&&(Ii===!0||M!==ee)){let qt=M===ee&&G.id===$;K.setState(G,M,qt)}let It=!1,Cr=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Zn.state.version||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==Ge||G.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==vt||Ne.morphTargets!==Be||Ne.morphNormals!==mt||Ne.morphColors!==cn||Ne.morphTargetsCount!==Fn||Ne.numLightProbeGrids!==lg(S.state.lightProbeGridArray)?It=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==Gt)&&(Cr=!0):(It=!0,Ne.__version=G.version);let zn=Ne.currentProgram;(It===!0||Cr===!0)&&(zn=Cr===!0?Gb(G,B,V,ye,Gt):Vo(G,B,V),I&&G.isNodeMaterial&&I.onUpdateProgram(G,zn,Ne));let Lc=!1,tr=!1,Pr=!1,Tt=zn.getUniforms(),Pn=Ne.uniforms;if(ge.useProgram(zn.program)&&(Lc=!0,tr=!0,Pr=!0),G.id!==$&&($=G.id,tr=!0),Lc||ee!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Tt.setValue(F,"projectionMatrix",M.projectionMatrix),Tt.setValue(F,"viewMatrix",M.matrixWorldInverse);let vn=Tt.map.cameraPosition;vn!==void 0&&vn.setValue(F,qi.setFromMatrixPosition(M.matrixWorld)),Qt.logarithmicDepthBuffer&&Tt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Tt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),ee!==M&&(ee=M,tr=!0,Pr=!0)}if(Ne.needsLights&&(Zn.state.sunShadowMap.length>0&&Tt.setValue(F,"sunShadowMap",Zn.state.sunShadowMap,st),Zn.state.directionalShadowMap.length>0&&Tt.setValue(F,"directionalShadowMap",Zn.state.directionalShadowMap,st),Zn.state.spotShadowMap.length>0&&Tt.setValue(F,"spotShadowMap",Zn.state.spotShadowMap,st),Zn.state.pointShadowMap.length>0&&Tt.setValue(F,"pointShadowMap",Zn.state.pointShadowMap,st)),V.isSkinnedMesh){Tt.setOptional(F,V,"bindMatrix"),Tt.setOptional(F,V,"bindMatrixInverse");let qt=V.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Tt.setValue(F,"boneTexture",qt.boneTexture,st))}V.isBatchedMesh&&(Tt.setOptional(F,V,"batchingTexture"),Tt.setValue(F,"batchingTexture",V._matricesTexture,st),Tt.setOptional(F,V,"batchingIdTexture"),Tt.setValue(F,"batchingIdTexture",V._indirectTexture,st),Tt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Tt.setValue(F,"batchingColorTexture",V._colorsTexture,st));let Xi=q.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&U.update(V,q,zn),(tr||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Tt.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=y2()),tr){if(Tt.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&Wb(Pn,Pr),ve&&G.fog===!0&&fe.refreshFogUniforms(Pn,ve),fe.refreshMaterialUniforms(Pn,G,we,He,S.state.transmissionRenderTarget[M.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let qt=T,vn=0;for(let ds of S.state.lightProbeGridArray)ds.texture!==null&&(qt.textures[vn]=ds.texture,qt.min[vn]=ds.boundingBox.min,qt.max[vn]=ds.boundingBox.max,qt.resolution[vn]=ds.resolution,qt.intensity[vn]=ds.intensity,vn++);for(let ds in qt)qt[ds].length=vn;Pn.probesSH.value=qt.textures,Pn.probesMin.value=qt.min,Pn.probesMax.value=qt.max,Pn.probesResolution.value=qt.resolution,Pn.probesIntensity.value=qt.intensity}to.upload(F,cg(Ne),Pn,st)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(to.upload(F,cg(Ne),Pn,st),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Tt.setValue(F,"center",V.center),Tt.setValue(F,"modelViewMatrix",V.modelViewMatrix),Tt.setValue(F,"normalMatrix",V.normalMatrix),Tt.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let qt=G.uniformsGroups;for(let vn=0,ds=qt.length;vn<ds;vn++){let dg=qt[vn];Me.update(dg,zn),Me.bind(dg,zn)}}return zn}function Wb(M,B){M.ambientLightColor.needsUpdate=B,M.sunLights.needsUpdate=B,M.sunLightShadows.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function qb(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,B,q){let G=je.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),je.get(M.texture).__webglTexture=B,je.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let q=je.get(M);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,q=0){j=M,W=B,k=q;let G=null,V=!1,ve=!1;if(M){let ye=je.get(M);if(ye.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,ye.__webglFramebuffer),Ee.copy(M.viewport),Pe.copy(M.scissor),Xe=M.scissorTest,ge.viewport(Ee),ge.scissor(Pe),ge.setScissorTest(Xe),$=-1;return}else if(ye.__webglFramebuffer===void 0)st.setupRenderTarget(M);else if(ye.__hasExternalTextures)st.rebindTextures(M,je.get(M.texture).__webglTexture,je.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ke=M.depthTexture;if(ye.__boundDepthTexture!==Ke){if(Ke!==null&&je.has(Ke)&&(M.width!==Ke.image.width||M.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(M)}}let Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let Ge=je.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?G=Ge[B][q]:G=Ge[B],V=!0):M.samples>0&&st.useMultisampledRTT(M)===!1?G=je.get(M).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[q]:G=Ge,Ee.copy(M.viewport),Pe.copy(M.scissor),Xe=M.scissorTest}else Ee.copy(Ye).multiplyScalar(we).round(),Pe.copy(Bt).multiplyScalar(we).round(),Xe=Zt;if(q!==0&&(G=N),ge.bindFramebuffer(F.FRAMEBUFFER,G)&&ge.drawBuffers(M,G),ge.viewport(Ee),ge.scissor(Pe),ge.setScissorTest(Xe),V){let ye=je.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,q)}else if(ve){let ye=B;for(let Ae=0;Ae<M.textures.length;Ae++){let Ge=je.get(M.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Ge.__webglTexture,q,ye)}}else if(M!==null&&q!==0){let ye=je.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,q)}$=-1};function hg(M){let B=je.get(M);return(B.__readFormat!==M.format||B.__readType!==M.type)&&(B.__readFormat=M.format,B.__readType=M.type,B.__formatReadable=Qt.textureFormatReadable(M.format),B.__typeReadable=Qt.textureTypeReadable(M.type)),B}this.readRenderTargetPixels=function(M,B,q,G,V,ve,De,ye=0){if(!(M&&M.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=je.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ge=ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{let Ke=M.textures[ye],vt=Ke.format,Be=Ke.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let mt=hg(Ke);if(mt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-G&&q>=0&&q<=M.height-V&&F.readPixels(B,q,G,V,ce.convert(vt),ce.convert(Be),ve)}finally{ge.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(M,B,q,G,V,ve,De,ye=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=je.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=M.width-G&&q>=0&&q<=M.height-V){let Ge=ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);let Ke=M.textures[ye],vt=Ke.format,Be=Ke.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let mt=hg(Ke);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,cn),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(B,q,G,V,ce.convert(vt),ce.convert(Be),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let Gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bx(F,Gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,cn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(cn),F.deleteSync(Gt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,q=0){let G=Math.pow(2,-q),V=Math.floor(M.image.width*G),ve=Math.floor(M.image.height*G),De=B!==null?B.x:0,ye=B!==null?B.y:0;st.setTexture2D(M,0),ge.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,De,ye,V,ve),ge.unbindTexture()},this.copyTextureToTexture=function(M,B,q=null,G=null,V=0,ve=0){let De,ye,Ae,Ge,Ke,vt,Be,mt,cn,Gt=M.isCompressedTexture?M.mipmaps[ve]:M.image;if(q!==null)De=q.max.x-q.min.x,ye=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,Ke=q.min.y,vt=q.isBox3?q.min.z:0;else{let Tt=Math.pow(2,-V);De=Math.floor(M.width*Tt),ye=Math.floor(M.height*Tt),M.isDataArrayTexture?Ae=Gt.depth:M.isData3DTexture?Ae=Math.floor(Gt.depth*Tt):Ae=1,Ge=0,Ke=0,vt=0}G!==null?(Be=G.x,mt=G.y,cn=G.z):(Be=0,mt=0,cn=0);let kt=ce.convert(B.format),Fn=ce.convert(B.type),Ne;B.isData3DTexture?(st.setTexture3D(B,0),Ne=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(st.setTexture2DArray(B,0),Ne=F.TEXTURE_2D_ARRAY):(st.setTexture2D(B,0),Ne=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Zn=ge.getParameter(F.UNPACK_ROW_LENGTH),It=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),Cr=ge.getParameter(F.UNPACK_SKIP_PIXELS),zn=ge.getParameter(F.UNPACK_SKIP_ROWS),Lc=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Gt.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Gt.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,vt);let tr=M.isDataArrayTexture||M.isData3DTexture,Pr=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let Tt=je.get(M),Pn=je.get(B),Xi=je.get(Tt.__renderTarget),qt=je.get(Pn.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Xi.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let vn=0;vn<Ae;vn++)tr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(M).__webglTexture,V,vt+vn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(B).__webglTexture,ve,cn+vn)),F.blitFramebuffer(Ge,Ke,Ge+De,Ke+ye,Be,mt,Be+De,mt+ye,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||je.has(M)){let Tt=je.get(M),Pn=je.get(B);ge.bindFramebuffer(F.READ_FRAMEBUFFER,O),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Xi=0;Xi<Ae;Xi++)tr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.__webglTexture,V,vt+Xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,V),Pr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pn.__webglTexture,ve,cn+Xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pn.__webglTexture,ve),V!==0?F.blitFramebuffer(Ge,Ke,Ge+De,Ke+ye,Be,mt,Be+De,mt+ye,F.COLOR_BUFFER_BIT,F.NEAREST):Pr?F.copyTexSubImage3D(Ne,ve,Be,mt,cn+Xi,Ge,Ke,De,ye):F.copyTexSubImage2D(Ne,ve,Be,mt,Ge,Ke,De,ye);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pr?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Ne,ve,Be,mt,cn,De,ye,Ae,kt,Fn,Gt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,ve,Be,mt,cn,Gt.width,Gt.height,Ae,kt,Gt.data):F.texSubImage3D(Ne,ve,Be,mt,cn,De,ye,Ae,kt,Fn,Gt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ve,Be,mt,De,ye,kt,Fn,Gt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ve,Be,mt,Gt.width,Gt.height,kt,Gt.data):F.texSubImage2D(F.TEXTURE_2D,ve,Be,mt,De,ye,kt,Fn,Gt);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Zn),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Cr),ge.pixelStorei(F.UNPACK_SKIP_ROWS,zn),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,Lc),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(M){je.get(M).__webglFramebuffer===void 0&&st.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?st.setTextureCube(M,0):M.isData3DTexture?st.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?st.setTexture2DArray(M,0):st.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){W=0,k=0,j=null,ge.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Fl=matchMedia("(pointer: coarse)").matches,Kp=navigator.userAgent,Sv=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone,Zp=/iPhone|iPod/.test(Kp),Ev=/Android/.test(Kp),_2=window!==window.top,$s={panne:!1,ram:{},getItem(n){try{return localStorage.getItem(n)??this.ram[n]??null}catch{return this.ram[n]??null}},setItem(n,e){try{return localStorage.setItem(n,e),delete this.ram[n],this.panne=!1,!0}catch{return this.ram[n]=String(e),this.panne=!0,!1}},removeItem(n){delete this.ram[n];try{localStorage.removeItem(n)}catch{}},json(n){try{return JSON.parse(this.getItem(n))||null}catch{return null}}};async function ro(n,e){for(let t=0;;t++)try{let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} ${n}`);return await i[e]()}catch(i){if(t>=3)throw i;await new Promise(s=>setTimeout(s,700*2**t))}}if(Fl){let n=()=>{var s;return(((s=window.visualViewport)==null?void 0:s.scale)||1)>1.02},e={passive:!1,capture:!0},t=0,i=null;addEventListener("touchstart",s=>{let r=s.changedTouches[0];i={x:r.clientX,y:r.clientY}},{passive:!0,capture:!0}),addEventListener("touchmove",s=>{s.touches.length>1&&s.cancelable&&!n()&&s.preventDefault()},e);for(let s of["gesturestart","gesturechange"])addEventListener(s,r=>{n()||r.preventDefault()},e);if(addEventListener("touchend",s=>{var l;let r=performance.now()-t<500,a=s.changedTouches[0],o=s.target;t=performance.now(),!(!r||!s.cancelable||n()||(l=o.closest)!=null&&l.call(o,"input, textarea"))&&(s.preventDefault(),i&&Math.hypot(a.clientX-i.x,a.clientY-i.y)<12&&document.elementFromPoint(a.clientX,a.clientY)===o&&o.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,clientX:a.clientX,clientY:a.clientY})))},e),!Ev&&window.visualViewport){let s=document.querySelector("meta[name=viewport]"),r=s==null?void 0:s.content,a=0;visualViewport.addEventListener("resize",()=>{!s||!n()||performance.now()-a<1500||(a=performance.now(),setTimeout(()=>{s.content="width=device-width, initial-scale=1, maximum-scale=1.01",setTimeout(()=>{s.content=r},80)},350))})}}Fl&&addEventListener("touchstart",n=>{var t,i,s,r;let e=(t=n.touches[0])==null?void 0:t.clientX;n.cancelable&&(e<26||e>innerWidth-26)&&!((s=(i=n.target).closest)!=null&&s.call(i,"button, input, a, .tk"))&&((r=document.getElementById("start"))==null?void 0:r.style.display)==="none"&&n.preventDefault()},{passive:!1,capture:!0});function Tv(n){if(!Fl)return;let e=()=>{try{history.pushState({jeu:1},"")}catch{}},t=!1;addEventListener("pointerup",()=>{t||(t=!0,e())},!0),addEventListener("popstate",()=>{t&&(n(),setTimeout(e,2500))})}var Es=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);e===null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}return null},jr=(Es("garbadrome-affiche")&&(Es("garbadrome-leger","1"),Es("garbadrome-affiche",null)),Es("garbadrome-leger")==="1"),wv=()=>Es("garbadrome-affiche","1"),Av=()=>setTimeout(()=>Es("garbadrome-affiche",null),2500);addEventListener("pagehide",()=>Es("garbadrome-affiche",null));function Rv(n){let e=0,t=null;n.addEventListener("webglcontextlost",i=>{if(i.preventDefault(),Es("garbadrome-leger","1"),Ts("image-coupee","Image coup\xE9e"),document.getElementById("charge")&&!jr&&(Es("garbadrome-affiche",null),Es("garbadrome-leger")==="1")){location.reload();return}e=setTimeout(()=>{t=document.createElement("div"),t.id="coupee",t.innerHTML=`<b>Ton t\xE9l\xE9phone a coup\xE9 l'image.</b><span>Ferme les autres applis, puis relance le jeu.</span><button class="mb hi">Relancer</button>`,t.querySelector("button").onclick=()=>location.reload(),document.body.append(t)},2500)}),n.addEventListener("webglcontextrestored",()=>{clearTimeout(e),t==null||t.remove(),t=null})}var Mv=/FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat/i.test(Kp),bn={w:innerWidth||1,h:innerHeight||1};function Cv(n,e){var s;let t=()=>{(scrollX||scrollY)&&scrollTo(0,0);let r=n.clientWidth||innerWidth,a=n.clientHeight||innerHeight;!r||!a||r===bn.w&&a===bn.h||(bn.w=r,bn.h=a,e())},i=()=>{t();for(let r of[80,300,800,1600])setTimeout(t,r)};try{new ResizeObserver(t).observe(n)}catch{}for(let r of["resize","orientationchange","pageshow"])addEventListener(r,i);(s=window.visualViewport)==null||s.addEventListener("resize",i),i()}var Vh=n=>{var e;return(e=window.__charge)==null?void 0:e.avance(n)},Pv=()=>{var n;return(n=window.__charge)==null?void 0:n.fini()},Iv=n=>{var e;throw(e=window.__charge)==null||e.rate(),n},Qp=()=>Fl&&!Sv&&!_2&&!!document.documentElement.requestFullscreen,Wh=()=>!!document.fullscreenElement;async function e0(){var n,e;if(!(!Qp()||Wh()))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await((e=(n=screen.orientation)==null?void 0:n.lock)==null?void 0:e.call(n,"landscape"))}catch{}}var Lv=()=>{var n;return(n=document.exitFullscreen)==null?void 0:n.call(document).catch(()=>{})},Jp=null,qh=n=>{Jp=n};addEventListener("pointerup",()=>{let n=Jp;Jp=null,n==null||n()},!0);var so=null,$h=[];addEventListener("beforeinstallprompt",n=>{n.preventDefault(),so=n,$h.forEach(e=>e())});addEventListener("appinstalled",()=>{so=null,Ts("installe","Jeu install\xE9"),$h.forEach(n=>n())});var Dv=()=>!!so,Nv=n=>$h.push(n);async function Uv(){if(!so)return;let n=so;so=null,n.prompt(),await n.userChoice.catch(()=>{}),$h.forEach(e=>e())}function Bv(){return Zp&&!Sv&&!Mv?`<p class="aide">Pour jouer en plein \xE9cran : touche Partager, puis \xAB Sur l'\xE9cran d'accueil \xBB.</p>`:Mv?Ev?`<a class="mb lien" target="_top" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome<small>Pour jouer en plein \xE9cran et garder ta partie</small></a>`:`<button class="mb" data-copier>Copier le lien<small>Puis colle-le tout en haut de ${Zp?"Safari":"ton navigateur"}</small></button>`:""}document.addEventListener("click",async n=>{var s,r;let e=(r=(s=n.target).closest)==null?void 0:r.call(s,"[data-copier]");if(!e)return;let t=new URL("./",location.href).href,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{let a=document.createElement("textarea");a.value=t,a.style.cssText="position:fixed;opacity:0",document.body.append(a),a.select();try{i=document.execCommand("copy")}catch{}a.remove()}e.innerHTML=i?`Lien copi\xE9<small>Ouvre ${Zp?"Safari":"ton navigateur"} et colle-le tout en haut</small>`:`<small>${t.replace("https://","")}</small>`});if(Fl){let n=document.createElement("div");n.id="tourne",n.innerHTML='<svg viewBox="0 0 100 100"><rect x="33" y="19" width="34" height="62" rx="6"/><path d="M46 73h8"/></svg><b>Tourne ton t\xE9l\xE9phone</b><button class="mb hi" data-couche>Mon \xE9cran ne tourne pas</button><button data-debout>Jouer debout</button>',document.body.append(n),n.querySelector("[data-debout]").onclick=()=>document.body.classList.add("debout"),n.querySelector("[data-couche]").onclick=()=>{if(document.getElementById("start").style.display==="none"){document.body.classList.add("debout");return}Ts("couche","\xC9cran couch\xE9 par le jeu"),location.href="couche.html"}}function Ts(n,e){var t,i;try{(i=(t=window.goatcounter)==null?void 0:t.count)==null||i.call(t,{path:`garbadrome/${n}`,title:`Garbadrome : ${e}`,event:!0})}catch{}}function Ov(n){if(!document.documentElement.dataset.version||!("serviceWorker"in navigator))return;let e=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{e&&n()&&location.reload()}),navigator.serviceWorker.register("service-worker.js").catch(()=>{})}var jh={};async function Fv(n){try{let[e,t]=await Promise.all([ro(`assets/models/${n}.json`,"json"),ro(`assets/models/${n}.bin`,"arrayBuffer")]),i=e.verts,s=0,r=(d,x)=>{let f=new d(t,s,x);return s+=x*d.BYTES_PER_ELEMENT,f},a=r(Float32Array,i*3),o=r(Float32Array,i*3),l=r(Uint8Array,i*4),u=r(Uint8Array,i*4),h=r(Uint8Array,i*4),p=r(Uint16Array,e.tris*3);jh[n]={info:e,col:l,n:i,position:new Yt(a,3),normal:new Yt(o,3),skinIndex:new Yt(u,4),skinWeight:new Yt(h,4,!0),index:new Yt(p,1)}}catch{}}var zl=n=>!!jh[n],zv=new Fe({vertexColors:!0,roughness:.78});zv.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float pat; attribute vec3 col2; varying float vPat; varying vec3 vCol2; varying vec3 vBase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPat = pat; vCol2 = col2; vBase = position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vPat; varying vec3 vCol2; varying vec3 vBase;`).replace("#include <color_fragment>",`#include <color_fragment>
    { int m = int(vPat + 0.5); float k = 0.0; vec3 q = vBase;
      if (m == 1) k = step(0.5, fract(q.y * 14.0));
      else if (m == 2) { k = max(step(0.135, abs(q.x)) * step(q.y, 1.25), step(1.2, q.y) * step(0.19, abs(q.x))); }
      else if (m == 3) { vec2 c = vec2(atan(q.x, q.z) * 3.2, q.y * 11.0); c.x += 0.5 * mod(floor(c.y), 2.0); vec2 f = fract(c) - 0.5; float r = length(f); k = step(r, 0.36) - step(r, 0.24) + step(r, 0.11); }
      else if (m == 4) k = step(abs(q.y - 1.17), 0.045) * step(abs(q.x), 0.12) * step(0.0, q.z);
      else if (m == 5) { diffuseColor.rgb *= 0.9 + 0.1 * sin((q.x + q.y) * 900.0); diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, 0.35 * smoothstep(0.09, 0.0, abs(abs(q.x) - 0.09)) * smoothstep(0.25, 0.0, abs(q.y - 0.62)) * step(0.0, q.z)); }
      else if (m == 6) k = 0.55 * step(0.8, fract(q.x * 45.0));
      else if (m == 7) k = step(q.y, 0.026);
      else if (m == 8) { float s = sin(q.x*31.0 + sin(q.y*17.0)*2.0) * sin(q.y*23.0 + q.x*11.0); k = 0.75 * smoothstep(0.45, 0.95, s) * smoothstep(1.25, 0.8, q.y); vec2 c = vec2(abs(q.x)-0.10, abs(q.y-0.86)-0.07); float d = max(c.x, c.y); if (q.z > 0.0 && abs(d) < 0.0035) k = 0.8; diffuseColor.rgb *= 0.93 + 0.07*sin(q.x*95.0+sin(q.y*9.0)); }
      if (m != 5) diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, k); }`)};var b2=new un(.24,.24,1.75,8).translate(0,.88,0),M2=new Mi({visible:!1}),Yh=new Set,Xh=new Re,et=(n,e,t,i,s,r,a,o,l,u=[1,1],h={})=>({nom:n,sexe:e,profil:t,peau:i,hair:s,cheveux:r,haut:a,bas:o,pieds:l,taille:u,...h}),S2=[et("M. Kouadio","homme","boss",5912353,"ras",1709588,["chemise",15921902,6,10335448],["jean",2303535,0],[2759186,0],[1.16,1]),et("M. Traor\xE9","homme","boss",4532762,"ras",7170662,["chemise",9418720,0],["jean",3817290,0],[1380623,0],[1.12,1.03]),et("Mme K\xE9\xEFta","femme","boss",7226665,"chignon",1183244,["tshirt",16051680,0],["jean",1908518,0],[11741754,0],[1.08,1.04]),et("Junior","homme","late",8213299,"locks",1774352,["tshirt",1052692,4,15319114],["jean",2765895,5,9347780],[16053492,7,16777215]),et("Steph","homme","late",7226665,"casquette",12001067,["tshirt",16185078,4,12001067],["jean",1513501,0],[12001067,7,16777215],[.97,1.03]),et("Oc\xE9ane","femme","late",8804666,"lisse",1380366,["tshirt",15968192,4,16777215],["jean",8363206,5,13228271],[16777215,7,15968192]),et("Fabrice","homme","coule",4860954,"afro",1380366,["tshirt",9209207,0],["bermuda",6117962,0],[5917244,0],[.92,1.01]),et("Zoumana","homme","coule",4138518,"ras",1051658,["tshirt",8011832,1,11049354],["jean",7042182,5,11121344],[3814703,0],[.93,.98]),et("Yann","homme","normal",5978146,"degrade",1182987,["tshirt",15759898,2,1284693],["bermuda",16119285,0],[2039588,7,16777215]),et("Ars\xE8ne","homme","normal",6963752,"degrade",1182987,["tshirt",2050698,1,15921906],["jean",3428476,5,8363206],[15263976,7,16777215]),et("Ladji","homme","normal",4532762,"casquette",1447967,["tshirt",3116899,0],["bermuda",2764086,0],[2050698,7,16777215],[1.03,.97]),et("Aya","femme","normal",5978146,"nattes",1839631,["tshirt",15910205,0],["jean",3824268,5,9416924],[16777215,7,16777215]),et("Fatim","femme","normal",8015922,"foulard",2060152,["tshirt",15328474,0],["jean",2303535,0],[2060152,7,16777215]),et("Mariam","femme","normal",4860954,"afro",1708302,["tshirt",8142752,1,15787766],["jean",6061488,5,11847910],[16110140,7,16777215]),et("Gr\xE2ce","femme","coule",5978146,"chignon",1380366,["tshirt",10134394,0],["jean",7042182,5,11121344],[6969932,0],[.95,.98]),et("Tantie Akissi","femme","normal",4860954,"foulard",13789470,["tshirt",13789470,3,1716078],["pagne",13789470,3,1716078],[3810328,0],[1.14,1]),et("Isma\xEBl","homme","normal",15318946,"degrade",14267756,["tshirt",3108784,4,16777215],["jean",2765895,5,9347780],[16777215,7,16777215]),et("Salom\xE9","femme","late",15582890,"nattes",14728564,["tshirt",2062954,0],["jean",15789282,0],[15319114,7,16777215]),et("In\xE8s","femme","late",12090706,"lisse",3809042,["tshirt",1118484,0],["jean",6061488,5,12899564],[16777215,7,14707338],[.97,1.03]),et("Nadia","femme","normal",12618336,"chignon",2364429,["tshirt",15261940,0],["pagne",8007562,3,15910205],[12092939,0],[.98,1.02]),et("Kadi","femme","boss",6962982,"lisse",920330,["tshirt",13111342,0],["pagne",13111342,3,16175978],[13938487,0],[.98,1.05]),et("Tantie Rose","femme","normal",5978146,"chignon",1380366,["tshirt",2062938,3,16116160],["pagne",2062938,3,16116160],[3810328,0],[1.08,1],{rond:1.32}),et("Mama Bintou","femme","boss",8015152,"foulard",14263584,["tshirt",2768778,3,15910205],["pagne",2768778,3,15910205],[2759186,0],[1.1,.98],{rond:1.42}),et("Bijou","femme","normal",11039050,"afro",2758160,["tshirt",15895216,0],["jean",2042436,5,7310008],[16777215,7,16777215],[1.05,1],{rond:1.26}),et("Tonton Bl\xE9","homme","normal",4860954,"ras",5591114,["chemise",15910205,6,11879722],["jean",2764086,0],[2759186,0],[1.08,.98],{rond:1.34}),et("Kelly","femme","late",9066038,"lisse",1182987,["tshirt",16184300,0],["pagne",1006154,0],[13938487,0],[.96,1.05],{allure:"mannequin"}),et("Assetou","femme","normal",4006933,"nattes",985866,["tshirt",15229482,0],["pagne",15918792,3,11876127],[8014364,0],[.96,1.04],{allure:"mannequin"}),et("Ma\xEBva","femme","late",11104575,"afro",2889488,["tshirt",1711138,0],["jean",14275784,0],[12726074,0],[.97,1.04],{allure:"mannequin"}),et("C\xE9dric","homme","late",4860954,"degrade",920330,["chemise",1316637,0],["jean",13616818,0],[5911580,0],[1.04,1.04]),et("Didier","homme","normal",4138518,"ras",920330,["chemise",16052714,0],["jean",2568778,5,7308974],[9067058,0],[1.05,1.05],{allure:"late"}),et("Lo\xEFc","homme","late",10118208,"locks",2758416,["chemise",8362630,0],["bermuda",15130574,0],[16053492,7,16777215],[1,1.05]),et("Prisca","femme","normal",7226665,"chignon",1183244,["tshirt",14542574,0],["jean",1844272,0],[1380623,0],[.97,1.02],{allure:"presse"}),et("Hamed","homme","normal",5912353,"degrade",1182987,["chemise",13096934,6,6258598],["jean",2040876,0],[1380623,0],[.98,1],{allure:"presse"}),et("Le Vieux Sory","homme","normal",4138518,"ras",12170411,["chemise",15327951,0],["jean",9141602,0],[5917242,0],[.98,.95],{allure:"vieux"}),et("Wilfried","homme","normal",6963752,"degrade",1182987,["tshirt",4869975,0],["jean",3820131,5,9414344],[16053492,7,16777215],[.96,1],{allure:"tel"})],kv=et("Gina la Gourmande","femme","late",10118208,"lisse",3806992,["tshirt",14892634,0],["jean",15921126,0],[16777215,7,14892634],[.97,1.05],{allure:"mannequin"}),ni={apprenti:et("Apprenti","homme","",4860954,"degrade",1182987,["tshirt",14168874,0],["bermuda",2764086,0],[2039588,7,16777215],[.94,.97],{tablier:[15327954,8,8014364]}),salle:et("Aide","homme","",5978146,"degrade",1182987,["tshirt",2062922,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{tablier:[2109518,0]}),plonge:et("Plongeuse","femme","",4860954,"foulard",2781120,["tshirt",15910205,0],["pagne",2781120,3,16777215],[3810328,0],[1.06,1]),chercheur:et("Chercheur","homme","",5978146,"ras",1051658,["tshirt",2779786,0],["jean",3820131,5,9414344],[3814703,0]),pousseur:et("Pousseur","homme","",4138518,"casquette",2775706,["tshirt",14715434,0],["bermuda",4868674,0],[3814703,0],[1.05,1]),motard:et("Motard","homme","",5978146,"casquette",1579036,["tshirt",15921906,0],["jean",2303535,0],[2763306,7,16777215]),livreur:et("Livreur","homme","",4860954,"casquette",3112262,["tshirt",3112262,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{allure:"presse"}),ambulante:et("Ambulante","femme","",4532762,"foulard",14721072,["tshirt",3832496,0],["pagne",14721072,3,6955032],[3810328,0],[.98,1.02],{allure:"tete"}),chauffeur:et("Chauffeur","homme","",4138518,"casquette",1447967,["chemise",15330543,0],["jean",1447967,0],[1052688,0],[1.02,1]),coach:et("Le Vieux Issa","homme","",4860954,"ras",13223098,["chemise",4157272,0],["jean",3817286,0],[3810328,0],[1.04,1],{allure:"vieux"}),vendeuse:et("Vendeuse","femme","",5978146,"foulard",12726106,["tshirt",16117730,0],["pagne",2062938,3,15910205],[3810328,0],[1.08,1])},n0={normal:{v:1.25,pas:.45,cad:8,han:.05,ep:.05,bras:.55,pli:.02,saut:.018},boss:{v:1,pas:.4,cad:6.4,han:.03,ep:.1,bras:.42,pli:-.09,saut:.012,tete:-.1,ecart:.05},late:{v:1.12,pas:.44,cad:6.8,han:.06,ep:.16,bras:.75,pli:-.03,saut:.045,boite:.09,tete:-.06},mannequin:{v:1.18,pas:.47,cad:7.2,han:.15,ep:.09,bras:.48,pli:-.06,saut:.015,tete:-.08,croise:.07},coule:{v:.95,pas:.27,cad:6.6,han:.03,ep:.04,bras:.25,pli:.17,saut:.006,tete:.17},ronde:{v:.98,pas:.3,cad:6.8,han:.13,ep:.12,bras:.4,pli:-.02,saut:.012,ecart:.09,bras2:.16},presse:{v:1.75,pas:.55,cad:10.5,han:.05,ep:.07,bras:.95,pli:.09,saut:.026},vieux:{v:.8,pas:.25,cad:5.8,han:.03,ep:.03,bras:.18,pli:.24,saut:.006,tete:.1},tel:{v:1,pas:.36,cad:7,han:.05,ep:.04,bras:.5,pli:.05,saut:.014,tete:.32,main:"tel"},tete:{v:.92,pas:.33,cad:6.8,han:.14,ep:.02,bras:.35,pli:-.05,saut:.004,tete:-.02,main:"bassine"}},E2=n=>n0[(n==null?void 0:n.allure)||(n!=null&&n.rond?"ronde":{boss:"boss",late:(n==null?void 0:n.sexe)==="femme"?"mannequin":"late",coule:"coule"}[n==null?void 0:n.profil])||"normal"],T2=n=>{for(let e of Yh)if(e.who===n&&e.off===0)return!0;return!1};function pr(n=()=>!0){let e=S2.filter(s=>zl(s.sexe)&&n(s)),t=e.filter(s=>!T2(s)),i=t.length?t:e;return i[Math.floor(Math.random()*i.length)]}var t0=new Map;function w2(n){var T,R,S;if(t0.has(n))return t0.get(n);let e=jh[n.sexe],t=new Set(["corps",n.haut[0],n.bas[0],"baskets",n.hair]);n.bas[0]==="bermuda"&&t.add("mollets"),n.tablier&&t.add("tablier");let i=new Int32Array(e.n).fill(-1),s=[],r=[];for(let v of e.info.parts)if(t.has(v.name))for(let E=v.start;E<v.start+v.count;E++){let P=e.index.array[E];i[P]<0&&(i[P]=s.length,s.push(P)),r.push(i[P])}let a=v=>(Xh.set(v),[Xh.r,Xh.g,Xh.b]),o=[n.peau,n.haut[1],n.bas[1],n.pieds[0],n.cheveux,15723236,n.cheveux,((T=n.tablier)==null?void 0:T[0])||0].map(a),l=[0,n.haut[2]||0,n.bas[2]||0,n.pieds[1]||0,0,0,0,((R=n.tablier)==null?void 0:R[1])||0],u=[0,n.haut[3]||0,n.bas[3]||0,n.pieds[2]||0,0,0,0,((S=n.tablier)==null?void 0:S[2])||0].map(a),h=s.length,p=new Float32Array(h*3),d=new Float32Array(h*3),x=new Uint16Array(h*3),f=new Uint16Array(h*3),y=new Float32Array(h),m=new Uint8Array(h*4),g=new Uint8Array(h*4);s.forEach((v,E)=>{let P=e.col[v*4+3];y[E]=l[P];let C=e.position.array[v*3+1],A=P===0&&Math.abs(e.position.array[v*3])<.21&&C>.6&&C<(n.sexe==="homme"?1.36:1.2)?.02:P===2&&C>(n.sexe==="homme"?.9:.86)?.022:0;for(let I=0;I<3;I++)p[E*3+I]=e.position.array[v*3+I]-e.normal.array[v*3+I]*A,d[E*3+I]=e.normal.array[v*3+I],x[E*3+I]=o[P][I]*(e.col[v*4+I]/255)*65535,f[E*3+I]=u[P][I]*65535;for(let I=0;I<4;I++)m[E*4+I]=e.skinIndex.array[v*4+I],g[E*4+I]=e.skinWeight.array[v*4+I]});let _=new sn,w=(v,E,P,C)=>_.setAttribute(v,new Yt(E,P,C));return w("position",p,3),w("normal",d,3),w("color",x,3,!0),w("col2",f,3,!0),w("pat",y,1),w("skinIndex",m,4),w("skinWeight",g,4,!0),_.setIndex(r),t0.set(n,_),_}function Hv(n){let e=jh[n.sexe],t=new We,i=new hl(w2(n),zv),s={},r=e.info.bones.map(y=>{let m=new Va;return m.name=y.name,s[y.name]=m,m});e.info.bones.forEach((y,m)=>{let g=y.parent>=0?e.info.bones[y.parent].pos:[0,0,0];r[m].position.set(y.pos[0]-g[0],y.pos[1]-g[1],y.pos[2]-g[2]),(y.parent>=0?r[y.parent]:i).add(r[m])}),i.updateMatrixWorld(!0),i.bind(new dl(r)),i.castShadow=!0,i.raycast=()=>{},i.boundingSphere=new ei(new D(0,.9,0),1.3);let a=new Lt,o=new Lt,l=new Lt,u=new Lt;t.add(a,o,i,l,u,new oe(b2,M2));let[h,p]=n.taille;i.scale.set(h,p*(n.sexe==="femme"?1.05:1),h);let d=n.rond||1,x=(n.sexe==="femme"?.88:.95)/Math.sqrt(h);if(d>1){let y=1+(d-1)*1;s.pelvis.scale.set(y,1,y*1.03);for(let m of["L","R"])s["arm."+m].scale.set(1.12/y,1,1.12/y),s["thigh."+m].scale.set((1+(d-1)*.75)/y,1,(1+(d-1)*.75)/y)}s.head.scale.set(x*Math.min(1.08,d)/d,x,x*Math.min(1.08,d)/(d*1.03)),t.userData.legs=[a,o];let f={g:t,mesh:i,B:s,who:n,legR:a,legL:o,armR:l,armL:u,A:E2(n),t:Math.random()*10,sit:0,off:0};return t.userData.char=f,t.userData.who=n,Yh.add(f),Gv(f,0),t}var ns=(n,e,t)=>n+(e-n)*t,A2=new Fe({color:1316378,roughness:.2,emissive:10470632,emissiveIntensity:0});function R2(n){if(n.tel)return n.tel;let e=new oe(new dt(.072,.145,.01),A2);return e.position.set(-.03,-.3,.06),e.rotation.x=.5,n.B["fore.R"].add(e),n.tel=e}function Gv(n,e){let{B:t}=n,i=n.A,s=n.g.userData;n.t+=e,n.sit=ns(n.sit,n.g.position.y<-.2||s.sit?1:0,e?Math.min(1,e*8):1);let r=n.legR.rotation.x,a=n.marche=ns(n.marche||0,Math.min(1,(Math.abs(r)+Math.abs(n.legL.rotation.x))/.25),e?Math.min(1,e*7):1)*(1-n.sit),o=i.pas?Math.max(-1,Math.min(1,r/i.pas)):0,l=n.han=ns(n.han||0,o,e?Math.min(1,e*14):1);n.idle=(n.idle||Math.random()*6)+e;let u=(1-a)*(1-n.sit),h=Math.sin(n.idle*.45+n.g.id)*u;(n.geste||0)<=0&&e&&u>.8&&!n.armR.rotation.x&&Math.random()<e*.09&&(n.geste=2.6+Math.random()*3,n.type=i.main==="tel"?"tel":["tel","hanche","nuque","hanche"][Math.floor(Math.random()*4)]),n.geste>0&&(n.geste-=e),a>.3&&i.main!=="tel"&&(n.geste=0);let p=n.tenir=ns(n.tenir||0,n.geste>.3&&!n.armR.rotation.x?1:0,e?Math.min(1,e*5):1),d=n.type==="tel"&&p>.4||i.main==="tel"&&!n.armR.rotation.x&&n.sit<.5;d?R2(n).visible=!0:n.tel&&(n.tel.visible=!1);for(let[_,w,T,R]of[["R",n.legR,n.armR,1],["L",n.legL,n.armL,-1]]){let S=w.rotation.x*(1-n.sit);t["thigh."+_].rotation.x=ns(S,-1.45,n.sit),t["thigh."+_].rotation.z=((i.ecart||0)*-R+(i.croise||0)*R*a)*(1-n.sit)-h*.05,t["shin."+_].rotation.x=ns(Math.max(0,S)*.9+Math.abs(S)*.25+Math.max(0,h*-R)*.22,1.45,n.sit);let v=T.rotation.x,E=-.18,P=0,C=.27+(i.bras2||0);if(Math.abs(v)>2)v=v-Math.PI-2.75,E=-.25,C=.12;else if(v!==0)E=s.coude??-1.35-v*.4;else if(v=-S*i.bras,E=-.18-a*.16,n.sit>.5&&(v=-.45,E=-.9),i.main==="bassine"&&_==="L")v=-2.75,E=-.55,C=.1;else if(_==="R"&&i.main==="tel"&&n.sit<.5)v=-.62,E=-1.45;else if(_==="R"&&p>.01){let A=n.type==="tel"?[-.62,-1.45,.22]:n.type==="nuque"?[-2.5,-1.5,.05]:[.28,-1.15,.62];v=ns(v,A[0],p),E=ns(E,A[1],p),C=ns(C,A[2],p)}t["arm."+_].rotation.set(v,P,R*C),t["fore."+_].rotation.x=E}let x=n.rit=Math.max(0,(n.rit||0)-e),f=s.parle>0?(s.parle-=e,1):0;t.pelvis&&(n.py??=t.pelvis.position.y,t.pelvis.position.y=n.py+(Math.abs(l)*-i.saut+i.saut*.5)*a,t.pelvis.rotation.set(0,-l*.12*a,l*i.han*a+h*.05+(i.boite||0)*Math.max(0,l)*a)),t.spine.rotation.set(.02+i.pli*(1-n.sit)+Math.sin(n.t*1.6)*.012+n.sit*.12+(x>0?Math.abs(Math.sin(n.t*13))*.09:0)+(n.pli=ns(n.pli||0,n.armR.rotation.x&&s.penche||0,e?Math.min(1,e*6):1)),l*i.ep*a*1.4,-l*i.han*a*1.25-h*.04);let y=d?.34:0,m=s.regarde,g=Math.sin(n.t*.43)*.22*(1-y*2);if(m){let _=Math.atan2(m.x-n.g.position.x,m.z-n.g.position.z)-n.g.rotation.y;_=Math.atan2(Math.sin(_),Math.cos(_)),g=Math.max(-.95,Math.min(.95,_))}n.ry=ns(n.ry||0,g,e?Math.min(1,e*5):1),t.head.rotation.set((i.tete||0)*(1-n.sit)-i.pli*.6+Math.sin(n.t*.7)*.05+y+(f?Math.sin(n.t*9)*.05:0)-(x>0?.18:0),n.ry,f?Math.sin(n.t*5)*.05:0)}var Zh=(n,e=1.8)=>{let t=n==null?void 0:n.userData.char;t&&(t.rit=e)};function Vv(n,e){for(let t of Yh){let i=t.g;for(;i.parent;)i=i.parent;if(i!==e){t.off+=n,t.off>5&&(t.mesh.skeleton.dispose(),Yh.delete(t));continue}t.off=0,Gv(t,n)}}var kl={},Wv=new Set;async function r0(n,e=!1){try{let[t,i]=await Promise.all([ro(`assets/models/${n}.json`,"json"),ro(`assets/models/${n}.bin`,"arrayBuffer")]),s=new Float32Array(i,0,t.verts*3),r=new Int8Array(i,t.verts*12,t.verts*4),a=new Uint16Array(i,t.verts*16,t.idx);if(e)for(let o of t.parts)Wv.add(o.model),kl[o.model]=[];for(let o of t.parts){if(!e&&Wv.has(o.model))continue;let l=new sn;l.setAttribute("position",new Yt(s.slice(o.v0*3,(o.v0+o.vn)*3),3)),l.setAttribute("normal",new Yt(r.slice(o.v0*4,(o.v0+o.vn)*4),4,!0)),l.setIndex(new Yt(a.slice(o.start,o.start+o.count),1)),(kl[o.model]||=[]).push({piece:o.piece,geo:l})}}catch{}}var Rt=n=>!!kl[n],ws=(n,e)=>{var t,i;return(i=(t=kl[n])==null?void 0:t.find(s=>!e||s.piece===e))==null?void 0:i.geo};function ao(n,e,t=!0){let i=new We;for(let s of kl[n]){let r=new oe(s.geo,e[s.piece]||e.default);r.castShadow=t,r.receiveShadow=t,i.add(r)}return i}var C2=`float hh(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float nn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function Ce(n,e,t){let i=new Fe(n);return i.onBeforeCompile=s=>{t&&Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; float rugo = 1.0;
${t?Object.keys(t).map(r=>`uniform float ${r};`).join(" "):""}
${C2}`).replace("#include <color_fragment>",`#include <color_fragment>
{ ${e} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rugo, 0.05, 1.0);`)},i.customProgramCacheKey=()=>e,i}var Hl=n=>Ce({color:n,roughness:.9,side:bt},`
  float a = nn(vB*7.0), b = nn(vB*19.0); diffuseColor.rgb *= 0.55 + 0.55*a + 0.35*step(0.55,b);
  float bord = abs(dot(normalize(vNormal), normalize(vViewPosition))); if (bord < 0.42 && nn(vB*11.0) > 0.25 + bord*1.6) discard;`),qv=Ce({color:7033144,roughness:1},"diffuseColor.rgb *= 0.65 + 0.6*nn(vB*vec3(22.0,5.0,22.0));"),Jh=Ce({color:16777215,roughness:.6},"float r = length(vB.xy); diffuseColor.rgb = r > 0.21 ? vec3(0.018) : mix(vec3(0.05), vec3(0.62), step(0.055, abs(vB.z)));"),P2=new Fe({color:1054749,roughness:.08,metalness:.4}),a0={value:0},I2=Ce({color:16777215,roughness:.2},"diffuseColor.rgb = vB.x > 0.0 ? vec3(0.95,0.95,0.88) : vec3(0.55,0.02,0.02); totalEmissiveRadiance += diffuseColor.rgb * uNuit * 2.2;",{uNuit:a0}),i0=new Map;function L2(n,e){let t=`${n}-${e}`;if(!i0.has(t)){let i=new Re(e||0);i0.set(t,Ce({color:n,roughness:.32,metalness:.15},`if (vB.y < 0.36) diffuseColor.rgb = vec3(0.03);${e?` else if (abs(vB.y-1.06) < 0.13) diffuseColor.rgb = vec3(${i.r.toFixed(3)},${i.g.toFixed(3)},${i.b.toFixed(3)});`:""}`))}return i0.get(t)}var D2={Citadine:[-1.18,1.2,.72,.32],SUV:[-1.42,1.45,.81,.39],Gbaka:[-1.65,1.75,.78,.36]};function Gl(n,e,t){let i=ao(n,{caisse:L2(e,t),verre:P2,phares:I2}),[s,r,a,o]=D2[n],l=ws("Roue");i.userData.roues=[];for(let u of[s,r])for(let h of[1,-1]){let p=new oe(l,Jh);p.scale.setScalar(o/.32),p.position.set(u,o,a*h),i.add(p),i.userData.roues.push(p)}return i}function $v(n){let e=ao("Moto",{caisse:Ce({color:n,roughness:.4,metalness:.2},"if (vB.x < 0.02 && vB.y > 0.76) diffuseColor.rgb = vec3(0.02); else if (vB.y < 0.55 || vB.x > 0.42) diffuseColor.rgb = vec3(0.07);")});e.userData.roues=[];for(let t of[-.62,.68]){let i=new oe(ws("Roue"),Jh);i.scale.set(.95,.95,.42),i.position.set(t,.3,0),i.castShadow=!0,e.add(i),e.userData.roues.push(i)}return e}var s0=new Map;function Qe(n,e,t,i){let s=ws(e);if(!s)return n;if(!t){n.geometry.computeBoundingBox();let a=n.geometry.boundingBox;t=[a.max.x-a.min.x,a.max.y-a.min.y,a.max.z-a.min.z,a.min.y]}let r=e+t.map(a=>a.toFixed(3)).join();if(!s0.has(r)){s.computeBoundingBox();let a=s.boundingBox,o=s.clone(),l=a.getSize(new D),u=a.getCenter(new D);o.translate(-u.x,-a.min.y,-u.z).scale(t[0]/l.x,t[1]/l.y,t[2]/l.z).translate(0,t[3],0),s0.set(r,o)}return n.geometry=s0.get(r),i&&(n.material=i),n}var ui=Ce({color:10119738,roughness:.85},"float g = nn(vec3(vB.x*3.0, vB.y*30.0, vB.z*45.0)); diffuseColor.rgb *= 0.62 + 0.55*g; diffuseColor.rgb *= 0.85 + 0.3*nn(vec3(1.0, floor(vB.z*7.15), 3.0));"),JP=Ce({color:16777215,roughness:.55},"float a = nn(vB*55.0), b = nn(vB*160.0); diffuseColor.rgb = mix(vec3(0.20,0.07,0.02), vec3(0.56,0.25,0.06), smoothstep(0.25,0.75,a*0.7+b*0.4)); if (vB.z < -0.030) diffuseColor.rgb *= 0.35;"),Xv=Ce({color:9277588,roughness:.35,metalness:.75},"diffuseColor.rgb *= mix(0.12, 1.0, smoothstep(-0.10, 0.06, vB.y + 0.05*nn(vB*14.0)));"),Vl=Ce({color:15852472,roughness:1},"float a = nn(vB*150.0); diffuseColor.rgb *= 0.78 + 0.32*a;"),o0=Ce({color:15776030,roughness:.45},"if (vB.y > 0.165 && vB.x > 0.03) diffuseColor.rgb = vec3(0.6,0.04,0.03);");var l0={value:0},Zv=n=>new Fe({color:16777215,transparent:!0,opacity:.24,roughness:.1,depthWrite:!1,...n}),N2=Zv(),c0=Ce({color:16777215,roughness:.5},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.028,0.016,0.010), vec3(0.17,0.065,0.022), smoothstep(0.45,0.85,a*0.7+b*0.4));
  vec3 chair = mix(vec3(0.24,0.085,0.022), vec3(0.62,0.30,0.095), smoothstep(0.2,0.8,a*0.55+b*0.5)); chair *= 0.75 + 0.25*sin(r*420.0);
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r));`),oo=Ce({color:16777215,roughness:.25,metalness:.1},`float a = nn(vB*40.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.62,0.67,0.70), vec3(0.055,0.09,0.15), smoothstep(-0.02,0.02,vB.y+0.01*a));
  vec3 chair = mix(vec3(0.30,0.035,0.035), vec3(0.55,0.12,0.10), a); 
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.050,0.057,abs(vB.x)) * smoothstep(0.050,0.044,r));`),U2=Ce({color:16777215,roughness:.24,metalness:.18},`float a = nn(vB*55.0), b = nn(vB*vec3(12.0,70.0,70.0)), t = clamp((vB.x+0.2)/0.36, 0.0, 1.0), h = 0.049*pow(sin(3.14159*pow(t,0.62)),0.72)+0.004;
  float y = vB.y/h, dos = smoothstep(0.10, 0.46, y + 0.16*(b-0.5) + 0.10*sin(vB.x*34.0));
  vec3 c = mix(vec3(0.66,0.70,0.73)*(0.86+0.26*b), vec3(0.030,0.052,0.105)*(0.8+0.6*a), dos);
  float raie = smoothstep(0.30,0.12,abs(fract(y*3.4+0.15)-0.5)) * smoothstep(-0.92,-0.80,y) * smoothstep(0.10,-0.02,y) * smoothstep(-0.085,-0.045,vB.x) * smoothstep(0.150,0.115,vB.x);
  c = mix(c, vec3(0.06,0.085,0.13), 0.78*raie);
  float ouie = abs(vB.x - (-0.1010 - 15.0*(vB.y+0.005)*(vB.y+0.005))); c *= 1.0 - 0.55*smoothstep(0.0032,0.0008,ouie)*step(abs(vB.y+0.002),0.036);
  float o = length(vB.xy - vec2(-0.1665,0.0085)); c = mix(c, vec3(0.80,0.78,0.66), smoothstep(0.0098,0.0086,o)); c = mix(c, vec3(0.012), smoothstep(0.0062,0.0052,o));
  float nag = max(smoothstep(0.163,0.170,vB.x), step(0.030,abs(vB.z))*step(vB.x,-0.045)*step(-0.105,vB.x)*step(abs(vB.y+0.010),0.012)); nag = max(nag, smoothstep(1.06,1.16,abs(y))*smoothstep(-0.11,-0.09,vB.x)); c = mix(c, vec3(0.075,0.085,0.10)*(0.8+0.5*a), nag);
  diffuseColor.rgb = c;`),Jv=(n,e)=>Ce({color:16777215,roughness:.6},`float an = atan(vB.z, vB.x)*0.16; vec2 q = vec2(an + vB.y, an - vB.y) * 62.0; vec2 l = abs(fract(q)-0.5);
  ${n} float haut = smoothstep(0.30, 0.36, vB.y + 0.2);
  diffuseColor.rgb = mix(c, vec3(0.045,0.012,0.008), haut*0.75);
  if (max(l.x,l.y) > 0.38) diffuseColor.rgb = ${e};`),B2=Jv("float a = nn(vB*26.0), b = nn(vec3(vB.x*90.0,vB.y*22.0,vB.z*90.0)); vec3 c = mix(vec3(0.30,0.085,0.018), vec3(0.78,0.36,0.085), a*0.75+b*0.3);","vec3(0.80,0.075,0.02)"),O2=Jv("float a = nn(vB*vec3(60.0,40.0,60.0)), b = nn(vB*30.0+7.0); vec3 c = b > 0.62 ? vec3(0.09,0.30,0.03) : mix(vec3(0.40,0.012,0.008), vec3(0.85,0.07,0.015), a);","vec3(0.06,0.32,0.09)"),u0=Ce({color:16777215,roughness:.4},"float a = nn(vec3(vB.x*120.0,vB.y*14.0,vB.z*120.0)); diffuseColor.rgb = mix(vec3(0.42,0.14,0.03), vec3(0.85,0.45,0.13), a); if (vB.y > 0.04) diffuseColor.rgb = vec3(0.50,0.33,0.14);"),h0=Ce({color:16777215,roughness:.22},"float a = nn(vB*30.0); diffuseColor.rgb = mix(vec3(0.62,0.018,0.008), vec3(0.86,0.10,0.015), a); float r = length(vB.xz), t = atan(vB.z,vB.x); if (vB.y > 0.02 && r < 0.012+0.013*abs(sin(t*2.5))) diffuseColor.rgb = vec3(0.07,0.24,0.03);"),d0=Ce({color:16777215,roughness:.25},"diffuseColor.rgb = vB.x < -0.036 ? vec3(0.09,0.28,0.03) : vec3(0.76,0.03,0.01);"),F2=Ce({color:16777215,roughness:.95},`float a = nn(vB*9.0), b = nn(vB*70.0); vec3 c = vec3(0.50,0.31,0.155) * (0.8 + 0.25*b); c *= 0.94 + 0.06*step(0.5, fract(vB.y*95.0));
  float eau = smoothstep(0.02, -0.05, vB.y - 0.13*a + 0.045); diffuseColor.rgb = mix(c, c*vec3(0.36,0.33,0.32), eau);
  if (vB.z > 0.12 && abs(vB.x) < 0.10 && abs(vB.y-0.035) < 0.020) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.14,0.32), 0.7*step(0.35, nn(vB*vec3(110.0,30.0,1.0))));`),Kv=Ce({color:16777215,roughness:.3,metalness:.62,side:bt},`
  vec2 q = vB.xz - vec2(-0.196, 0.0); float r = length(q), i = floor(r/0.0155), rr = max(0.0001,(i+0.5)*0.0155), n = max(1.0, floor(6.2832*rr/0.0165)), c = fract(atan(q.y,q.x)/6.2832*n + 0.5*mod(i,2.0)) - 0.5;
  float d = length(vec2(c*6.2832*rr/n, r-rr)), z = step(r,0.076)*step(0.004,r); if (z > 0.5 && d < 0.0043) discard;
  float br = nn(vec3(vB.x*30.0,vB.z*900.0,vB.y*300.0)); vec3 col = vec3(0.66,0.67,0.69)*(0.82+0.26*br)*(1.0-0.35*z*(1.0-smoothstep(0.0043,0.0060,d)));
  col = mix(col, vec3(0.52,0.30,0.07), 0.55*step(r,0.09)*smoothstep(0.35,0.75,nn(vB*60.0))); col *= 1.0 - 0.35*smoothstep(-0.12,-0.06,vB.x)*smoothstep(0.06,-0.02,vB.x); diffuseColor.rgb = col;`),is=n=>new Fe({color:n,roughness:.38,side:bt}),z2=Ce({color:16777215,roughness:1},"float a = nn(vB*170.0); diffuseColor.rgb = (vB.y > 0.006 ? vec3(0.06,0.32,0.08) : vec3(0.95,0.68,0.06)) * (0.62 + 0.5*a);"),k2=Ce({color:16777215,roughness:1},"float a = nn(vB*30.0); vec2 q = fract(vB.xz*26.0); diffuseColor.rgb = mix(vec3(0.74,0.72,0.66), vec3(0.62,0.07,0.06), 0.8*step(0.80, max(q.x,q.y))) * (0.72 + 0.4*a);"),H2=Ce({color:16777215,roughness:1},"float a = nn(vec3(vB.x*150.0,vB.y*9.0,vB.z*150.0)); diffuseColor.rgb = mix(vec3(0.30,0.17,0.05), vec3(0.78,0.56,0.22), a); if (vB.y > 0.06 && vB.y < 0.11) diffuseColor.rgb = vec3(0.55,0.03,0.03);"),Qv=Ce({color:16777215,roughness:.9},"float r = length(vB.xz), a = nn(vB*30.0); vec3 c = mix(vec3(0.40,0.21,0.085), vec3(0.66,0.42,0.20), 0.5+0.5*sin(r*190.0+a*3.0)); diffuseColor.rgb = vB.y > 0.05 ? mix(c, vec3(0.33,0.045,0.03), 0.6*smoothstep(0.55,0.8,nn(vB*17.0))) : c*0.55;"),G2=Ce({color:16777215,roughness:.25,metalness:.55},"diffuseColor.rgb = vB.x < -0.075 ? vec3(0.05,0.03,0.02) : vec3(0.72,0.74,0.76) * (0.85+0.2*nn(vB*60.0));"),ed=Ce({color:16183522,roughness:1},"diffuseColor.rgb *= 0.86 + 0.16*nn(vB*90.0);"),ii=(n,e,t)=>{let i=Qe(new oe(new dt(.1,.1,.1),t),n,e,t);return i.castShadow=i.receiveShadow=!0,i};function f0(n,e,t,i=1){let s=new We;if(!Rt(n))return s;let r=new Si(ws(n),e,t.length),a=new Lt;return t.forEach(([o,l,u],h)=>{a.position.set(o,l,u),a.rotation.set(Math.sin(h*7)*.9,h*2.4,Math.cos(h*5)*.9),a.scale.setScalar(i*(.9+.2*Math.abs(Math.sin(h*3)))),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!0,r.frustumCulled=!1,s.add(r),s}function ey(){let n=new We;return n.add(ii("Boudin",[.6,.255,.255,-.13],Vl),ii("Boudin",[.64,.275,.275,-.14],N2)),n}function ty(){let n=new We;return n.add(ii("Filet",[.36,.38,.29,-.19],B2),f0("Oignon",u0,[[-.06,.17,.02],[.03,.185,-.03],[.09,.17,.03],[0,.18,.05]],.85)),n}function ny(){let n=new We;return n.add(ii("Filet",[.26,.29,.21,-.145],O2),f0("Piment",d0,[[-.04,.14,.01],[.03,.145,-.02],[.06,.14,.03],[0,.15,.03],[-.02,.145,-.03]],.8)),n}function iy(){let n=new We,e=[];for(let t=0;t<16;t++){let i=Math.floor(t/6),s=t*1.05+i*.5,r=[.085,.105,.075][i];e.push(t%6===5?[0,-.1+i*.065,0]:[Math.cos(s)*r,-.105+i*.065,Math.sin(s)*r*.85])}return n.add(f0("Tomate",h0,e),ii("Sachet",[.38,.32,.34,-.16],Zv({side:bt,opacity:.26}))),n}function sy(){let n=new We;return n.add(ii("Carton",[.46,.21,.34,-.105],F2)),[[-.006,.026,-.084,0,1.12],[.006,.036,-.028,Math.PI,1],[-.004,.03,.034,.03,1.08],[.008,.036,.086,Math.PI+.03,1.05]].forEach(([e,t,i,s,r])=>{let a=p0();a.position.set(e,t,i),a.rotation.set(r,s,0,"YXZ"),a.scale.setScalar(.95),n.add(a)}),n}var p0=()=>{let n=ii("Thon_Entier",[.405,.135,.08,-.0675],U2);return n.name="thon",n},td=(n,e)=>n.children.filter(t=>t.name==="thon").forEach((t,i)=>{t.visible=i<e});function m0(){let n=new We,e=ii("Balai_Manche",[.03,1.15,.03,.24],ui),t=ii("Balai_Tete",[.34,.3,.1,0],H2);return n.add(e,t),n}var ql=()=>ii("Eponge",[.13,.045,.085,-.022],z2),g0=()=>ii("Torchon",[.26,.055,.2,0],k2),nd=()=>ii("Couteau",[.36,.05,.022,-.025],G2);function ry(){let n={uCuit:{value:0}},e=Ce({color:16777215,roughness:.42},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
    float chair = smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r);
    vec3 cru = mix(vec3(0.60,0.60,0.58), vec3(0.62,0.26,0.20), chair) ; cru = mix(cru, vec3(0.86,0.82,0.74), 0.55*a);
    vec3 dore = mix(vec3(0.42,0.20,0.05), vec3(0.86,0.52,0.16), a*0.6+b*0.4);
    vec3 noir = mix(mix(vec3(0.03,0.016,0.010), vec3(0.17,0.065,0.022), a), mix(vec3(0.24,0.085,0.022), vec3(0.58,0.27,0.08), a), chair);
    float k = uCuit + (a-0.5)*0.25; diffuseColor.rgb = mix(mix(cru, dore, smoothstep(0.05,0.6,k)), noir, smoothstep(0.65,1.15,k));`,n);return e.customProgramCacheKey=()=>"cuisson",e.userData.cuit=n.uCuit,e}var Yv=[15984367,14168090,15323106,14827551,16248806,13182991,12063764,4165418];function id(n,e,t,i=1,s=1){let r=new We;if(!Rt("De"))return r;let a=new Si(ws("De"),new Fe({roughness:.32}),n),o=new Lt,l=new Re;for(let u=0;u<n;u++){let h=Math.sin((u+i)*12.9898)*43758.5453,p=h-Math.floor(h),d=u*2.4+i,x=e*Math.sqrt((u+.5)/n);o.position.set(Math.cos(d)*x,t*(1-(x/e)**2)*(.55+.45*p),Math.sin(d)*x),o.rotation.set(p*6,u*1.7,p*3),o.scale.setScalar(s*(.75+p*.5)),o.updateMatrix(),a.setMatrixAt(u,o.matrix),a.setColorAt(u,l.set(Yv[u%Yv.length]))}return a.castShadow=!0,a.frustumCulled=!1,r.add(a),r.userData.des=a,r}var ay=Ce({color:16777215,roughness:.3},"float r = length(vB.xz); vec3 c = mix(vec3(0.95,0.90,0.93), vec3(0.62,0.30,0.52), smoothstep(0.55,0.95,0.5+0.5*sin(r*620.0))); diffuseColor.rgb = vB.y > 0.030 ? c : mix(vec3(0.42,0.10,0.20), vec3(0.62,0.22,0.34), nn(vB*vec3(90.0,12.0,90.0)));"),oy=Ce({color:16777215,roughness:.2},"float r = length(vB.xz), t = atan(vB.z,vB.x); vec3 c = vec3(0.86,0.16,0.07); if (r > 0.010 && r < 0.028 && abs(sin(t*2.5)) > 0.35) c = mix(vec3(0.80,0.30,0.06), vec3(0.95,0.80,0.45), step(0.66, nn(vB*300.0))); diffuseColor.rgb = vB.y > 0.030 ? c : vec3(0.78,0.05,0.015);"),$l=new Fe({color:13626101,transparent:!0,opacity:.42,roughness:.08,side:bt,depthWrite:!1});var ct=ii,V2=new Fe({color:11843771,roughness:.38,metalness:.6});function ly(n,e,t,i){let s={uL:{value:n},uH:{value:e},uP:{value:t},uY:{value:i},gras:{value:.35}},r=Ce({color:16777215,roughness:.34,metalness:.62,side:bt},`
    vec2 q = vec2(vB.x/uL, vB.z/uP)*0.547; float y = (vB.y-uY)/uH*0.144, r = length(q), a = atan(q.y,q.x);
    float t = r + 0.53*max(0.0,y-0.004), i = floor(t/0.0170), tc = (i+0.5)*0.0170, rr = tc < 0.16 ? tc : 0.16+(tc-0.16)*0.60, n = max(1.0, floor(6.2832*rr/0.0190));
    float c = fract(a/6.2832*n + 0.5*mod(i,2.0)) - 0.5, d = length(vec2(c*6.2832*rr/n, t-tc)), w = fwidth(t)*0.9;
    float zone = step(t,0.272)*(1.0-step(0.144,t)*step(t,0.166)), trou = zone*(1.0-smoothstep(0.0054-w*0.5,0.0054+w*0.5,d)), bord = zone*(1.0-smoothstep(0.0054,0.0074,d));
    if (w < 0.0045 && zone > 0.5 && d < 0.0054) discard;
    float tour = nn(vec3(t*620.0,a*2.0,1.0)), ray = smoothstep(0.80,0.95,nn(vec3(q.x*30.0+q.y*160.0,q.y*26.0,3.0))), tache = nn(vec3(q*26.0,2.0)), fond = smoothstep(0.075,0.0,y);
    vec3 col = vec3(0.66,0.67,0.68)*(0.86+0.20*tour) + 0.10*ray; col *= 1.0 - 0.42*bord;
    float huile = gras*clamp(fond*1.15 + 0.55*smoothstep(0.52,0.75,tache) - 0.12, 0.0, 1.0); col = mix(col, vec3(0.50,0.27,0.055)*(0.75+0.5*tache), huile*0.78); rugo = mix(1.0+0.5*ray, 0.32, huile);
    float miette = smoothstep(0.735,0.80,nn(vec3(q*150.0,5.0)))*fond*gras; col = mix(col, vec3(0.42,0.20,0.05), miette);
    diffuseColor.rgb = mix(col, vec3(0.045,0.035,0.025), trou*step(0.0045,w)*0.75);`,s),a=ii("Passoire",[n,e,t,i],r);a.userData.gras=s.gras;for(let o of[-1,1])if(Rt("Anse_Passoire")){let l=new We,u=ii("Anse_Passoire",[.135,.068,.017,-.012],V2);u.rotation.x=1.02,l.add(u),l.position.set(o*(n/2-.02),i+e*.8,0),l.rotation.y=o*Math.PI/2,a.add(l)}return a}var cy=(n,e)=>{let t=new oe(new Ei(.5,28).rotateX(-Math.PI/2),new Fe({color:10116882,roughness:.06,metalness:.15}));return t.scale.set(n,1,e),t};function sd(n,e,t){let i={sale:{value:0},mousse:{value:t},onde:{value:0}},s=new Fe({color:e,roughness:.06,metalness:.12,transparent:!0,opacity:.86});s.onBeforeCompile=a=>{Object.assign(a.uniforms,{uT:l0,uSale:i.sale,uMousse:i.mousse,uOnde:i.onde}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE = position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vE; uniform float uT, uSale, uMousse, uOnde;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
      float bulle(vec2 p){ vec2 i=floor(p), f=fract(p); float d=1.0; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 g=vec2(x,y); vec2 o=vec2(h2(i+g),h2(i+g+9.1)); d=min(d,length(g+o-f)); } return d; }`).replace("#include <color_fragment>",`#include <color_fragment>
      { vec2 p = vE.xz; float t = uT, r = length(p);
        float w = n2(p*16.0 + vec2(t*0.5, -t*0.35)) + 0.5*n2(p*34.0 - vec2(t*0.7, t*0.5));
        w += uOnde * sin(r*70.0 - t*11.0) * 0.5;
        vec3 c = mix(diffuseColor.rgb, vec3(0.20,0.145,0.07), uSale*0.85);
        c *= 0.72 + 0.32*w; c += smoothstep(1.02,1.22,w)*0.32*(1.0-uSale*0.6);
        c = mix(c, vec3(0.55,0.32,0.08), uSale * smoothstep(0.70,0.78,n2(p*26.0+3.0+t*0.08)) * 0.75);           // ronds d'huile
        float bord = smoothstep(${(n*.25).toFixed(3)}, ${(n*.95).toFixed(3)}, r);
        float f = smoothstep(1.02 - uMousse*0.75, 1.10 - uMousse*0.55, n2(p*9.0 + t*0.05)*0.8 + bord*0.45);
        float b = bulle(p*60.0 + t*0.06), b2 = bulle(p*130.0);
        vec3 m = mix(vec3(0.93,0.96,0.97), vec3(0.55,0.68,0.74), smoothstep(0.34,0.62,b)*0.6 + smoothstep(0.4,0.7,b2)*0.25); m = mix(m, vec3(0.62,0.52,0.38), uSale*0.45);
        c = mix(c, m, f * step(0.01, uMousse)); diffuseColor.rgb = c; diffuseColor.a = mix(0.82 + 0.15*uSale, 1.0, f*step(0.01,uMousse)); }`)};let r=new oe(new Ei(n,40).rotateX(-Math.PI/2),s);return r.userData.eau=i,r}var Wl=140,Zr=new Lt,jv=new Re,Kh=class{constructor(e){this.m=new Si(new zr(1,1),new Fe({roughness:.3,transparent:!0,opacity:.85}),Wl),this.m.frustumCulled=!1,this.p=Array.from({length:Wl},()=>({v:0})),this.i=0,e.add(this.m);for(let t=0;t<Wl;t++)Zr.scale.setScalar(0),Zr.updateMatrix(),this.m.setMatrixAt(t,Zr.matrix),this.m.setColorAt(t,jv)}jet(e,t,i,s,r=8,{force:a=1,taille:o=.008,monte:l=1.1,chute:u=4}={}){for(let h=0;h<r;h++){let p=this.p[this.i],d=Math.random()*6.28,x=Math.random()*.6*a;Object.assign(p,{x:e,y:t,z:i,vx:Math.cos(d)*x,vz:Math.sin(d)*x,vy:l*(.4+Math.random()*.8),v:.5+Math.random()*.5,t:o*(.5+Math.random()),g:u}),this.m.setColorAt(this.i,jv.set(s)),this.i=(this.i+1)%Wl}this.m.instanceColor.needsUpdate=!0}update(e){let t=!1;for(let i=0;i<Wl;i++){let s=this.p[i];s.v<=0||(t=!0,s.v-=e,s.vy-=s.g*e,s.x+=s.vx*e,s.y=Math.max(.01,s.y+s.vy*e),s.z+=s.vz*e,Zr.position.set(s.x,s.y,s.z),Zr.scale.setScalar(s.v>0?s.t*Math.min(1,s.v*4):0),Zr.updateMatrix(),this.m.setMatrixAt(i,Zr.matrix))}t&&(this.m.instanceMatrix.needsUpdate=!0)}};function uy(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,32);return n.forEach(([s,r])=>i.addColorStop(s,r)),t.fillStyle=i,t.fillRect(0,0,64,64),new ti(e)}var Qh=class{constructor(e,t=26){let i=uy([[0,"rgba(255,255,255,.55)"],[.5,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]);this.p=Array.from({length:t},()=>{let s=new Gs(new Hs({map:i,transparent:!0,depthWrite:!1,opacity:0}));return s.visible=!1,e.add(s),{s,v:0}}),this.i=0}souffle(e,t,i,{taille:s=.16,vie:r=1.8,monte:a=.35,force:o=.4,couleur:l=16777215}={}){let u=this.p[this.i];this.i=(this.i+1)%this.p.length,Object.assign(u,{v:r,vie:r,taille:s,monte:a,force:o,dx:(Math.random()-.5)*.12}),u.s.position.set(e,t,i),u.s.material.color.set(l),u.s.material.rotation=Math.random()*6,u.s.visible=!0}update(e){for(let t of this.p){if(t.v<=0)continue;if(t.v-=e,t.v<=0){t.s.visible=!1;continue}let i=1-t.v/t.vie;t.s.position.y+=t.monte*e,t.s.position.x+=t.dx*e,t.s.scale.setScalar(t.taille*(.5+i*1.6)),t.s.material.opacity=t.force*Math.min(1,i*5)*(1-i)}}};function hy(n,e,t=[5213439,10274047]){let i=uy([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.7)"],[1,"rgba(255,255,255,0)"]]),s=new We;for(let r=0;r<n;r++){let a=new Gs(new Hs({map:i,color:t[r%t.length],transparent:!0,depthWrite:!1,blending:Vr}));a.position.set(Math.cos(r/n*6.283)*e,0,Math.sin(r/n*6.283)*e),s.add(a)}return s.userData.vif=(r,a=1)=>s.children.forEach((o,l)=>{let u=.75+.25*Math.sin(r*19+l*2.1)+.15*Math.sin(r*31+l);o.scale.set(.055*a,.1*u*a,1),o.position.y=.03*u*a,o.material.opacity=.85*u}),s}var rn=ct,W2=(n,e,t)=>new D(n,e,t),mn=(n,e=.32)=>new Fe({color:n,roughness:e}),ad=Ce({color:12830923,roughness:.26,metalness:.62,side:bt},"diffuseColor.rgb *= 0.82 + 0.22*nn(vec3(vB.x*6.0, vB.y*120.0, vB.z*6.0));"),dy=Ce({color:16777215,roughness:.34},`vec2 q = vB.xz*9.0; q.x += 0.5*mod(floor(q.y),2.0); vec2 f = fract(q)-0.5; float r = length(f), t = atan(f.y,f.x);
  vec3 c = vec3(0.80,0.78,0.72); vec2 g = abs(fract(vB.xz*4.5)-0.5); if (max(g.x,g.y) > 0.47) c = vec3(0.10,0.30,0.42); if (r < 0.24+0.09*cos(t*5.0)) c = vec3(0.62,0.05,0.05); if (r < 0.09) c = vec3(0.85,0.62,0.12); if (abs(t-0.9) < 0.22 && r > 0.30 && r < 0.46) c = vec3(0.06,0.28,0.10); diffuseColor.rgb = c;`),q2=Ce({color:16777215,roughness:.14},"vec2 q = vec2(vB.x + vB.z, vB.y) / 0.115; vec2 i = floor(q), f = abs(fract(q)-0.5); float m = mod(i.x + i.y, 2.0); vec3 c = mix(vec3(0.84,0.86,0.82), vec3(0.035,0.24,0.15), m*step(1.0, mod(i.y,3.0))*step(mod(i.y,3.0),1.5)); c *= 0.95 + 0.06*nn(vB*8.0); if (max(f.x,f.y) > 0.475) c = vec3(0.45,0.44,0.40); diffuseColor.rgb = c;"),$2=Ce({color:16777215,roughness:.16},"float a = nn(vB*7.0), b = nn(vB*23.0 + a*3.0); diffuseColor.rgb = mix(vec3(0.70,0.69,0.66), vec3(0.42,0.40,0.38), smoothstep(0.55,0.62,b)*0.6) * (0.92+0.1*a);"),X2=Ce({color:16777215,roughness:.35},"float l = floor(vB.x*11.0), g = nn(vec3(vB.x*70.0, 1.0, vB.z*3.0 + l*5.0)); diffuseColor.rgb = mix(vec3(0.30,0.135,0.045), vec3(0.56,0.31,0.12), g) * (0.86 + 0.22*fract(sin(l*7.7)*43.0));"),Y2=Ce({color:16777215,roughness:.55,side:bt},"vec2 q = fract(vB.xz*55.0); float a = nn(vB*3.0); diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.35*a) * (0.9 + 0.12*step(0.5,q.x)*step(0.5,q.y));"),j2=(n,e)=>Ce({color:16777215,roughness:.8,side:bt},`float t = atan(vB.z, vB.x) / 6.2832 * 8.0; diffuseColor.rgb = mix(vec3(${n}), vec3(${e}), step(0.5, fract(t*0.5))) * (0.85+0.2*nn(vB*9.0));`),Z2=Ce({color:16777215,roughness:.9,side:bt},"diffuseColor.rgb = vec3(0.42,0.16,0.075) * (0.75+0.45*nn(vB*16.0));"),rd=Ce({color:6963232,roughness:.7},"float g = nn(vec3(vB.x*4.0, vB.y*50.0, vB.z*50.0)); diffuseColor.rgb *= 0.6 + 0.6*g;"),fy={value:0},co=Ce({color:16777215,roughness:.24},"float r = length(vB.xz); vec3 bleu = vec3(0.028,0.21,0.63), por = vec3(0.86,0.86,0.84); if (r > 0.098 && r < 0.112) por = vec3(0.03,0.10,0.38); if (r > 0.117) por = vec3(0.05,0.16,0.48); diffuseColor.rgb = mix(bleu, por, uPorc);",{uPorc:fy});co.customProgramCacheKey=()=>"assiette";function Xl(n,e,t,i,s,r=2.35){let a=new We;a.position.set(e,0,t),a.add(rn("Balai_Manche",[.045,r,.045,0],mn(14211284,.5)));let o=rn("Parasol",[2.34,.465,2.39,0],j2(i,s));return o.position.y=r-.42,a.add(o),n.add(a),a}function v0(n,e,t,i=1,s="Badamier"){let r=new We;r.position.set(e,0,t),r.add(rn("Pot",[.34*i,.284*i,.34*i,0],Z2));let a=rn("Attieke",[.27*i,.05,.27*i,0],mn(2759184,1));if(a.position.y=.21*i,r.add(a),Rt(s)){let o=ao(s,{feuilles:Hl(s==="Badamier"?4164154:3108661),tronc:rd}),l=new Vn().setFromObject(o),u=l.max.y-l.min.y;o.scale.set(1*i/u,1.05*i/u,1*i/u),o.position.y=.2*i,r.add(o)}return n.add(r),r}function y0(n,e,t,i=384){let s=document.createElement("canvas");s.width=i,s.height=Math.round(i*e/n),t(s.getContext("2d"),s.width,s.height);let r=new ti(s);return r.colorSpace=Xt,r.anisotropy=4,new oe(new Wn(n,e,6,6),new Fe({map:r,roughness:.75}))}var lo=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.textAlign="center",n.fillText(e,t,i)};function py(n,e){let{scene:t,box:i,cyl:s,label:r,mat:a,solids:o,CT:l,TOP:u,W:h,D:p,COV:d,WALL_H:x,tables:f,carafes:y}=e;if(n==="lampes"&&e.lumieres.poserLampes(),n==="toile"){e.toileCiree.material=dy;for(let m of f){let g=rn("Bache",[1.27,.022,.77,0],dy);g.position.set(m.x,.708,-2.8),g.visible=m.enabled,t.add(g),m.parts.push(g)}}if(n==="affiches"){let m=y0(.52,.72,(w,T,R)=>{w.fillStyle="#efe6cf",w.fillRect(0,0,T,R),w.fillStyle="#8f1f17",w.fillRect(0,0,T,R*.17),lo(w,"CR\xC9DIT EST MORT",T/2,R*.115,"bold 38px sans-serif","#fff"),["Mauvais payeur","l'a tu\xE9.","Paie cash ou Wave,","on reste amis."].forEach((S,v)=>lo(w,S,T/2,R*(.36+v*.13),`${v%2?"italic":"bold"} 36px sans-serif`,"#2b2320"))}),g=y0(.62,.44,(w,T,R)=>{w.fillStyle="#2d6e3a",w.fillRect(0,0,T,R);for(let S=0;S<8;S++)w.fillStyle=S%2?"#2d6e3a":"#347a42",w.fillRect(S*T/8,0,T/8,R);w.fillStyle="#e8801f",w.beginPath(),w.arc(T*.3,R*.42,34,0,7),w.fill(),w.fillRect(T*.22,R*.52,T*.16,R*.32),w.fillStyle="#fff",w.beginPath(),w.arc(T*.56,R*.8,17,0,7),w.fill(),lo(w,"ALLEZ",T*.7,R*.34,"bold 48px sans-serif","#fff"),lo(w,"LES \xC9L\xC9PHANTS",T*.7,R*.52,"bold 27px sans-serif","#fff")}),_=y0(.4,.58,(w,T,R)=>{w.fillStyle="#fbfaf5",w.fillRect(0,0,T,R);let S=w.createLinearGradient(0,0,0,R*.45);S.addColorStop(0,"#5f94b4"),S.addColorStop(1,"#c9b98d"),w.fillStyle=S,w.fillRect(0,0,T,R*.45),w.fillStyle="#3c5a35",w.fillRect(0,R*.36,T,R*.09),lo(w,"2026",T/2,R*.24,"bold 84px sans-serif","#fff");for(let v=0;v<35;v++)lo(w,`${v%31+1}`,T*(.1+v%7*.133),R*(.56+Math.floor(v/7)*.09),"bold 22px sans-serif",v%7===6?"#b3261e":"#333")});[[m,2.75,1.72],[g,.95,1.92],[_,-2.05,1.72]].forEach(([w,T,R],S)=>{w.position.set(T,R,-p/2+.115),w.rotation.z=[.02,-.025,.015][S],t.add(w)})}if(n==="bassines"){e.washBasin.material=mn(2067082,.25),e.rinseBasin.material=mn(15265006,.22);for(let m of[e.washBasin,e.rinseBasin])m.material.side=bt}if(n==="savon"){let m=new We;m.position.set(2.6,.6,3.1),m.add(rn("Bouteille",[.075,.17,.075,0],new Fe({color:5221957,transparent:!0,opacity:.82,roughness:.1})));let g=rn("Robinet",[.05,.075,.018,0],mn(16053492,.3));g.position.y=.155,m.add(g),t.add(m),e.savon.visible=!1,e.savonLiquide=m}if(n==="etagere"){let m=new We;m.position.set(h/2-.19,1.18,-.55),m.rotation.y=-Math.PI/2,m.add(rn("Etagere",[1.2,.62,.24,0],rd));let g=[12088348,9051924,14205850,4157226,13214247],_=new Fe({color:14675696,transparent:!0,opacity:.32,roughness:.05,depthWrite:!1});for(let w=0;w<9;w++){let T=new We,R=w<5?.045:.36,S=w<5?-.44+w*.17:-.42+(w-5)*.19;T.add(rn("Bocal",[.095,.1,.095,.008],mn(g[w%5],.8)),rn("Bocal",[.112,.15,.112,0],_)),T.position.set(S,R,.01),T.rotation.y=w,m.add(T)}for(let[w,T]of[[.42,.36],[.44,.045]]){let R=rn("Carton",[.24,.17,.17,0],mn(10119996,.95));R.position.set(w,T,0),m.add(R)}t.add(m)}if(n==="bache"){let m=new We;for(let g of[-1,1]){let _=rn("Bache",[3.66,.24,2.35,0],Y2);_.position.set(g*1.76,0,0),g>0&&(_.rotation.y=Math.PI),m.add(_)}m.position.set(0,2.42,d+1.12),m.rotation.x=.17,t.add(m),m.userData.poteaux=[-1,1].map(g=>{let _=rn("Poteau",[.09,2.36,.09,0],rd);return _.position.set(g*3.28,0,p/2-.12),t.add(_),_}),e.bacheDevant=m,e.state.up.vitres&&_0(e)}if(n==="plantes"&&(v0(t,3.08,-3.55,1.15),v0(t,-3.08,-1.35,.95,"Manguier"),v0(t,3.12,3.72,.85)),n==="sono"){let m=rn("Enceinte",[.34,.56,.305,0],Ce({color:16777215,roughness:.6},"float r = min(length(vB.xy-vec2(0.0,0.17)), length(vB.xy-vec2(0.0,0.40))*1.5); vec3 c = vec3(0.022); if (vB.z > 0.10 && r < 0.115) c = mix(vec3(0.05), vec3(0.16), step(0.5, fract(r*42.0))); diffuseColor.rgb = c;"));m.position.set(-3.18,1.66,-3.62),m.rotation.y=.75,t.add(m);let g=rn("Etagere",[.46,.1,.34,0],rd);g.position.set(-3.18,1.57,-3.66),g.rotation.y=.75,t.add(g),e.enceinte=m}if(n==="lambris"){let g=(h+.05)/4,_=(d+p/2)/4,w=new Si(ws("Lambris")||new dt(1.8,.05,1.6),X2,16),T=new Lt;w.geometry.computeBoundingBox();let R=w.geometry.boundingBox.getSize(W2(0,0,0));for(let S=0;S<4;S++)for(let v=0;v<4;v++)T.position.set((S+.5-4/2)*g,0,(v+.5-4/2)*_),T.scale.set(g/R.x,1,_/R.z),T.updateMatrix(),w.setMatrixAt(S*4+v,T.matrix);w.position.set(0,x-.07,(d-p/2)/2),w.receiveShadow=!0,w.frustumCulled=!1,t.add(w)}if(n==="facade"){let m=Ce({color:16777215,roughness:.6},"vec3 c = vB.y < 0.17 ? vec3(0.035,0.23,0.14) : vec3(0.80,0.76,0.64); diffuseColor.rgb = c * (0.88 + 0.18*nn(vB*12.0));"),g=Ce({color:16777215,roughness:.5},"diffuseColor.rgb = (vB.y < -0.55 ? vec3(0.035,0.23,0.14) : vec3(0.82,0.78,0.67)) * (0.9 + 0.14*nn(vB*14.0));");e.murets.forEach(w=>{w.material=m}),e.poteaux.forEach(w=>{w.material=g});let _=rn("Bache",[h+.5,.05,.62,0],Ce({color:16777215,roughness:.75,side:bt},"diffuseColor.rgb = mix(vec3(0.80,0.77,0.68), vec3(0.035,0.23,0.14), step(0.5, fract(vB.x*1.9))) * (0.88+0.16*nn(vB*8.0));"));_.position.set(0,x-.34,d+.42),_.rotation.x=.42,t.add(_)}if(n==="evier"){e.tableEau.visible=!1,e.washBasin.visible=e.rinseBasin.visible=!1;let m=rn("Evier",[1.52,.86,.62,0],ad);m.position.set(2.6,-.02,3),t.add(m),e.evier=m;let g=rn("Robinet",[.24,.42,.06,0],mn(13685975,.2));g.material.metalness=.7,g.rotation.y=-Math.PI/2,g.position.set(2.6,.8,3.22),g.rotation.y=Math.PI/2,t.add(g)}if(n==="bacs"&&e.bins.forEach(m=>{m.material=ad}),n==="porcelaine"&&(fy.value=1),n==="comptoir"&&(e.devantComptoir.material=q2,e.toileCiree.material=$2,e.toileCiree.scale.set(1.015,1.4,1.03)),n==="terrasse"){Xl(t,-2.55,5.05,"0.80,0.77,0.68","0.55,0.07,0.05");let m=rn("Banc",[1.35,.44,.32,0],ui);m.position.set(-2.55,0,5.32),t.add(m),o.push({x0:-3.25,x1:-1.85,z0:5.15,z1:5.5}),e.terrasse=!0}}function _0(n){n.bacheDevant&&(n.scene.remove(n.bacheDevant),n.bacheDevant.userData.poteaux.forEach(e=>n.scene.remove(e)),n.bacheDevant=null)}var od=class{constructor(e,t){this.scene=e,this.h=t,this.niveau=1,this.bulbes=[],this.verre=new Fe({color:16774104,emissive:16763258,emissiveIntensity:0,roughness:.2}),this.halo=new Hs({map:this.rond(),color:16767392,transparent:!0,opacity:0,depthWrite:!1,blending:Vr}),this.salle=new kr(16765600,0,9,1.4),this.salle.position.set(.1,2.15,-2.3),this.devant=new kr(16765600,0,9,1.4),this.devant.position.set(-.4,2.2,.9),this.rue=new kr(16757610,0,20,1.3),this.rue.position.set(1.5,5,7.4),e.add(this.salle,this.devant,this.rue),this.ampoule(-.4,.75)}rond(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,1,32,32,32);return i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.25,"rgba(255,255,255,.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new ti(e)}ampoule(e,t,i=this.h-.52,s=1){let r=rn("Ampoule",[.085*s,.15*s,.085*s,-.15*s],this.verre),a=rn("Balai_Manche",[.012,this.h+.1-i,.012,0],mn(1710618,.8)),o=rn("Gobelet",[.045,.05,.045,-.015],mn(1513498,.4)),l=new Gs(this.halo);r.castShadow=!1,r.position.set(e,i,t),a.position.set(e,i,t),o.position.set(e,i,t),l.position.set(e,i-.09,t),l.scale.setScalar(.75),this.scene.add(r,a,o,l),this.bulbes.push(r)}poserLampes(){this.niveau=2.1,[[-1.75,-2.2],[1.75,-2.2],[1.7,.75]].forEach(([e,t])=>this.ampoule(e,t,this.h-.55,1.25))}lampadaire(e,t){let i=rn("Bouteille",[.16,.42,.13,-.21],mn(5922659,.5)),s=new oe(i.geometry,this.verreRue||=new Fe({color:16773328,emissive:16756816,emissiveIntensity:0})),r=new Gs(this.haloRue||=this.halo.clone());i.rotation.z=Math.PI/2-.15,i.position.set(e,5.55,t+.55),i.rotation.y=Math.PI/2,s.scale.set(.8,.8,.8),s.rotation.copy(i.rotation),s.position.set(e,5.5,t+.55),r.position.copy(s.position),r.scale.setScalar(2.4),this.scene.add(i,s,r)}regler(e,t,i){let s=Math.max(e,t*.55),r=this.niveau;this.salle.intensity=s*(r>1.5?8.5:2.6),this.devant.intensity=s*(r>1.5?9:5.2),this.verre.emissiveIntensity=s*2.2,this.halo.opacity=s*.8,this.rue.intensity=e*34,this.verreRue&&(this.verreRue.emissiveIntensity=e*2.4,this.haloRue.opacity=e*.85)}};var mr=(n,e)=>new D(n,0,e),ld=n=>n[Math.floor(Math.random()*n.length)];function my(n){let{scene:e,state:t}=n,i={gares:[],passants:[],gensT:4,ambT:25,vendT:7},s={auto:{x:5.7,z:8.05,sortie:[mr(4.6,6.85),mr(2.7,5.3)],libre:!0},moto:{x:-5,z:7.55,sortie:[mr(-4.6,6.7),mr(-3.6,4.62)],libre:!0}};i.place=P=>s[P].libre,i.garer=(P,C,A)=>{let I=s[P];I.libre=!1;let N=n.makeVehicle(C);N.position.set(60,0,I.z),N.rotation.y=Math.PI,C==="moto"&&N.traverse(z=>{z.userData.who&&(z.visible=!1)});let O={g:N,p:I,k:P,mode:"vient",v:9,quand:A,solide:null};return i.gares.push(O),O},i.repartir=P=>{if(!(!P||P.mode==="part")&&(P.mode="part",P.v=.2,n.sfx("porte"),P.solide)){let C=n.solids.indexOf(P.solide);C>=0&&n.solids.splice(C,1)}};let r=(P,C)=>{var A;P.g.position.x-=P.v*C,(A=P.g.userData.roues)==null||A.forEach(I=>{I.rotation.z-=P.v*C/.34})};function a(P){var C;for(let A of[...i.gares])if(A.mode==="vient"){let I=A.g.position.x-A.p.x;A.v=Math.max(.5,Math.min(9,I*.75)),A.g.position.z=A.p.z+Math.min(1.15,Math.max(0,(I-2)*.12)),A.g.rotation.y=Math.PI+(I>2&&I<11?.09:0),r(A,P),A.g.position.x<=A.p.x+.02&&(A.mode="gare",A.g.rotation.y=Math.PI,A.attente=.9,A.k==="auto"&&(A.solide={x0:A.p.x-2.1,x1:A.p.x+2.1,z0:A.p.z-.9,z1:A.p.z+.9},n.solids.push(A.solide)))}else A.mode==="gare"&&A.attente>0?(A.attente-=P,A.attente<=0&&(n.sfx("porte"),(C=A.quand)==null||C.call(A,A))):A.mode==="part"&&(A.v=Math.min(9,A.v+P*2.6),A.g.position.x<A.p.x-2&&(A.p.libre=!0,A.g.position.z=Math.min(9.2,A.g.position.z+P*.8)),r(A,P),A.g.position.x<-85&&(e.remove(A.g),i.gares.splice(i.gares.indexOf(A),1)))}i.decale=P=>i.gares.some(C=>C.k==="auto"&&C.g.position.x<30&&P>C.g.position.x-5.5&&P<C.g.position.x+8)?.75:0;let o=Ce({color:16777215,roughness:.55},"float t = atan(vB.y, vB.z)*9.0, r = vB.x*170.0; float g = 0.5+0.5*sin(r)*sin(t); vec3 c = mix(vec3(0.52,0.29,0.04), vec3(0.86,0.60,0.14), g); c = mix(c, vec3(0.05,0.03,0.02), smoothstep(0.50,0.68,nn(vB*42.0))*0.85); diffuseColor.rgb = c;"),l=Ce({color:1380624,roughness:1},"float a = nn(vB*36.0), b = nn(vB*90.0); diffuseColor.rgb = mix(vec3(0.03), vec3(0.22,0.20,0.19), b); totalEmissiveRadiance += vec3(1.6,0.28,0.03) * smoothstep(0.52,0.70,a) * uFeu;",i.uFeu={uFeu:{value:.6}}),u=-5.35,h=5.55,p=new We;p.position.set(u,0,h),p.rotation.y=.3,e.add(p);let d=(P,C,A,I,N=0)=>(P.position.set(C,A,I),P.rotation.y=N,p.add(P),P);d(ct("Fourneau",[.46,.36,.46,0],Ce({color:16777215,roughness:.9},"diffuseColor.rgb = mix(vec3(0.30,0.12,0.06), vec3(0.10,0.07,0.06), smoothstep(0.18,0.34,vB.y + 0.05*nn(vB*20.0)));")),.05,0,0);let x=d(new oe(new Ei(.17,24).rotateX(-Math.PI/2),l),.05,.325,0);x.castShadow=!1;let f=[0,1,2,3].map(P=>d(ct("Mais",[.25,.048,.048,-.024],o),.05+P%2*.02,.385,-.095+P*.063,P%2?.05:-.06));d(ct("Billot",[.34,.36,.34,0],ui),.05,0,.62);let y=d(ct("Bac",[.52,.24,.36,0],is(3108768)),.72,0,.18,.2);for(let P=0;P<7;P++){let C=ct("Mais",[.25,.05,.05,-.025],mn(P%3?8363082:14200906,.8));C.position.set(-.12+P%3*.12,.2+Math.floor(P/3)*.045,.02*(P%2)),C.rotation.y=Math.PI/2+P*.1,y.add(C)}Xl(e,u+.55,h+.35,"0.78,0.52,0.08","0.08,0.24,0.38",2.3);let m=n.makeBody(ni.vendeuse);m.position.set(.05,-.16,.62),m.userData.sit=!0,m.rotation.y=Math.PI,p.add(m);let g=new We;{let P=ct("Planche",[.26,.008,.2,0],mn(12159562,.9));g.add(P)}g.rotation.set(.5,0,.2),n.mainDe(m,g),m.userData.coude=-1.05,n.solids.push({x0:u-.75,x1:u+1.15,z0:h-.45,z1:h+1});let _=0,w=9;function T(P,C){let A=n.pluie()<.4;if(m.children[3].rotation.x=A?-.55+Math.sin(C*9)*.16:0,i.uFeu.uFeu.value=A?.75+.35*Math.sin(C*9):.12,_-=P,_<=0&&A&&(_=3.5+Math.random()*2,i.epi={m:ld(f),t:0}),i.epi){let I=i.epi;I.t+=P/.6,I.m.rotation.x=I.t*Math.PI,I.m.position.y=.385+Math.sin(Math.min(1,I.t)*Math.PI)*.03,I.t>=1&&(i.epi=null)}i.fum=(i.fum||0)-P,i.fum<=0&&A&&(i.fum=.55,n.vapeur.souffle(u+.05,.45,h,{taille:.22,vie:2.4,monte:.45,force:.22,couleur:12170414})),m.userData.regarde=n.pres(u,h,5)?n.player:null,w-=P,w<=0&&(w=22+Math.random()*22,A&&n.pres(u,h,9)&&n.papoter(m,n.line("VENDEUSE_MAIS"),3.2))}let R=[mr(0,7.05),mr(0,7.25),mr(0,13.6),mr(0,13.95)];function S(){var N;let P=pr(O=>!O.rond||Math.random()<.5);if(!P)return;let C=n.makeBody(P),A=Math.random()<.5?1:-1,I=ld(R).z;C.position.set(-A*24,0,I),e.add(C),i.passants.push({g:C,dir:A,z:I,t:0,salue:!1,v:((N=C.userData.char)==null?void 0:N.A.v)||1.2})}function v(){let P=n.makeBody(ni.ambulante),C=Math.random()<.5?1:-1,A=P.userData.char;if(P.position.set(-C*24,0,7),e.add(P),A){let I=new We,N=ld(["eau","banane","arachide"]);I.add(ct("Bassine",[.44,.13,.44,0],is(ld([14205498,4165466,13159632]))));for(let O=0;O<(N==="eau"?9:11);O++){let z=O*2.4,W=.155*Math.sqrt((O+.4)/11),k=N==="eau"?ct("Bouteille",[.065,.2,.065,0],$l):N==="banane"?ct("Mais",[.17,.042,.042,0],mn(15121710,.55)):ct("Sachet",[.08,.12,.05,0],mn(11104570,.7));k.position.set(Math.cos(z)*W,N==="banane"?.1+O%3*.025:.06,Math.sin(z)*W),k.rotation.set(0,z,N==="banane"?.35:Math.sin(O)*.1),I.add(k)}I.position.set(0,.265,0),I.scale.setScalar(1/A.B.head.scale.x),A.B.head.add(I)}i.passants.push({g:P,dir:C,z:7,t:0,v:.92,amb:!0,stop:0})}function E(P){i.gensT-=P,i.gensT<=0&&(i.gensT=(6+Math.random()*8)/n.affluence(),i.passants.length<3&&S()),i.ambT-=P,i.ambT<=0&&(i.ambT=55+Math.random()*50,n.pluie()<.2&&!i.passants.some(A=>A.amb)&&v());let C=n.pluie()>.4;for(let A of[...i.passants]){let I=A.g,N=I.userData.char,O=(N==null?void 0:N.A)||{pas:.45,cad:8};if(A.amb&&!A.fait&&Math.abs(I.position.x)<1.6&&!C&&(A.fait=!0,A.stop=5,n.papoter(I,n.line("VENDEUSE_RUE"),3.6)),A.stop>0){A.stop-=P,I.userData.legs.forEach(W=>{W.rotation.x*=.8}),I.rotation.y+=(Math.PI-I.rotation.y)*Math.min(1,P*4);continue}let z=A.v*(C?1.9:1);I.position.x+=A.dir*z*P,I.position.z=A.z,A.t+=P*O.cad*(C?1.6:1),I.rotation.y=A.dir*Math.PI/2,I.userData.legs.forEach((W,k)=>{W.rotation.x=Math.sin(A.t+k*Math.PI)*O.pas*(C?1.25:1)}),!A.salue&&!A.amb&&t.level>=3&&A.z<8&&Math.abs(I.position.x)<3&&n.pres(I.position.x,A.z,8)&&(A.salue=!0,Math.random()<.55&&(n.papoter(I,n.line("SALUT_PASSANT"),2.8),A.bras=2)),I.userData.regarde=A.salue&&Math.abs(I.position.x)<5?n.player:null,A.bras>0&&(A.bras-=P,I.children[3].rotation.x=A.bras>0?Math.PI+Math.sin(A.bras*12)*.3:0),Math.abs(I.position.x)>25&&(e.remove(I),i.passants.splice(i.passants.indexOf(A),1))}}return i.update=(P,C)=>{a(P),T(P,C),E(P)},i}var cd=512,ss=.2;function gy(n){let e=new We;e.visible=!1,n.scene.add(e);let t=Qe(new oe(new un(ss,ss*.8,.03,40),co),"Assiette",[ss*2,.045,ss*2,-.02]),i=document.createElement("canvas");i.width=i.height=cd;let s=i.getContext("2d"),r=new ti(i);r.colorSpace=Xt;let a=new oe(new Ei(ss*.97,48).rotateX(-Math.PI/2),new Fe({map:r,transparent:!0,roughness:.4,depthWrite:!1}));a.position.y=.027,a.renderOrder=3;let o=ql();o.renderOrder=4,o.scale.setScalar(1.05),e.add(t,a,o);let l={on:!1,phase:"frotte",taches:[],mousse:[],doigt:null,t:0,faites:0,slide:0},u=new _i(new D(0,1,0),0),h=new Hr,p=new ke,d=new D,x=new D,f=new D,y=(A,I)=>A+Math.random()*(I-A);function m(){l.taches=[],l.mousse=[];let A=(I,N,O,z)=>{for(let W=0;W<N;W++){let k=y(0,6.28),j=Math.sqrt(Math.random())*.8;l.taches.push({sorte:I,x:Math.cos(k)*j,y:Math.sin(k)*j,r:y(O,z),pv:1,a:y(0,6.28),f:y(0,99)})}};A("huile",6,.26,.44),A("sauce",5,.14,.26),A("noir",4,.08,.14),A("grain",11,.05,.08)}let g=()=>l.phase==="frotte"?l.taches.reduce((A,I)=>A+Math.max(0,I.pv),0)/26:l.mousse.length/Math.max(1,l.mousse0);function _(){s.clearRect(0,0,cd,cd);let A=cd/2;for(let I of l.taches){if(I.pv<=0)continue;let N=A+I.x*A,O=A+I.y*A,z=I.r*A;if(s.globalAlpha=Math.min(1,I.pv*1.1),I.sorte==="grain"){s.fillStyle="#f3e6bd";for(let j=0;j<7;j++){let $=I.f+j*2.1;s.beginPath(),s.arc(N+Math.cos($)*z*.7*(j%3)/2,O+Math.sin($)*z*.7*(j%3)/2,4.2,0,7),s.fill()}continue}let W={huile:["rgba(224,150,30,.75)","rgba(190,110,20,.25)"],sauce:["rgba(190,40,18,.95)","rgba(150,40,20,.45)"],noir:["rgba(50,26,14,.95)","rgba(60,30,16,.5)"]}[I.sorte],k=s.createRadialGradient(N,O,z*.1,N,O,z);k.addColorStop(0,W[0]),k.addColorStop(.75,W[1]),k.addColorStop(1,"rgba(120,60,20,0)"),s.fillStyle=k,s.beginPath();for(let j=0;j<=14;j++){let $=j/14*6.283,ee=z*(.8+.2*Math.sin($*3+I.f)+.1*Math.sin($*5+I.f*2));s.lineTo(N+Math.cos($)*ee,O+Math.sin($)*ee)}s.fill()}s.globalAlpha=1;for(let I of l.mousse){let N=A+I.x*A,O=A+I.y*A,z=I.r*A,W=s.createRadialGradient(N-z*.3,O-z*.35,z*.1,N,O,z);W.addColorStop(0,"rgba(255,255,255,.98)"),W.addColorStop(.6,"rgba(240,248,252,.78)"),W.addColorStop(.92,"rgba(190,215,228,.75)"),W.addColorStop(1,"rgba(160,195,212,.0)"),s.fillStyle=W,s.beginPath(),s.arc(N,O,z,0,7),s.fill()}r.needsUpdate=!0}let w=()=>l.phase==="frotte"?n.bassins.savon:n.bassins.clair;function T(){let A=Math.round((1-g())*100);n.el.innerHTML=`<div class="lt"><b>${l.phase==="frotte"?'<img src="assets/market/savon.webp" alt="">Frotte avec le doigt':'<img src="assets/market/eau.webp" alt="">Rince avec le doigt'}</b><span>${n.reste()+1} \xE0 laver</span></div><div class="lb"><i style="width:${A}%"></i></div><button data-stop>Arr\xEAter</button>`,n.el.querySelector("[data-stop]").onpointerdown=I=>{I.stopPropagation(),l.stop()}}function R(){if(!n.prendre())return l.stop(!0);l.phase="frotte",l.slide=1,m(),_(),T()}l.start=()=>{l.on||(l.on=!0,l.faites=0,e.visible=!0,n.el.style.display="block",document.body.classList.add("lave"),R())},l.stop=A=>{l.on&&(l.on=!1,l.doigt=null,e.visible=!1,n.el.style.display="none",document.body.classList.remove("lave"),A||n.rendre(),n.fermer(l.faites))};function S(A,I,N,O){var Ee,Pe;let z=Math.hypot(N,O);if(z<.004)return;let W=w().eau,k=Math.min(.5,z)*(1.25-.55*W.sale.value)*(((Ee=n.force)==null?void 0:Ee.call(n))||1),j=((Pe=n.salit)==null?void 0:Pe.call(n))??1,$=!1;if(l.phase==="frotte"){for(let Xe of l.taches)Xe.pv>0&&Math.hypot(Xe.x-A,Xe.y-I)<.3+Xe.r*.5&&(Xe.pv-=k*{huile:1.5,sauce:1.7,noir:1,grain:3}[Xe.sorte],$=!0);if(Math.hypot(A,I)<.95&&l.mousse.length<190)for(let Xe=0;Xe<2;Xe++){let X=y(0,6.28),me=y(0,.24),Ie=A+Math.cos(X)*me,He=I+Math.sin(X)*me;Math.hypot(Ie,He)<.9&&l.mousse.push({x:Ie,y:He,r:y(.04,.12)})}}else{let Xe=l.mousse.length;l.mousse=l.mousse.filter(X=>{if(Math.hypot(X.x-A,X.y-I)>.27)return!0;X.y+=z*.3;let me=Math.hypot(X.x,X.y);return me>.86&&(X.x*=.86/me,X.y*=.86/me),Math.random()>k*4}),$=l.mousse.length<Xe}let ee=f;Math.random()<.35&&n.eclats.jet(ee.x+A*ss,ee.y+.05,ee.z+I*ss,l.phase==="frotte"?16055295:11066608,2,{force:.5,taille:l.phase==="frotte"?.007:.005,monte:.6,chute:l.phase==="frotte"?1.2:4}),l.bruit=(l.bruit||0)-z,l.bruit<0&&(l.bruit=.35,n.sfx(l.phase==="frotte"?"frotte":"eau")),W.onde.value=1,$&&(_(),T()),g()<.04&&(l.phase==="frotte"?(l.taches=[],W.sale.value=Math.min(1,W.sale.value+.09*j),l.phase="rince",l.mousse0=Math.max(1,l.mousse.length),l.slide=1,_(),T(),n.sfx("pop")):(l.mousse=[],_(),W.sale.value=Math.min(1,W.sale.value+.05*j),l.faites++,n.propre(),n.eclats.jet(ee.x,ee.y+.08,ee.z,16777215,16,{force:1,taille:.006,monte:1.6}),n.sfx("coin"),R()))}let v=A=>{let I=n.toile.getBoundingClientRect();if(p.set((A.clientX-I.left)/(I.width||1)*2-1,1-(A.clientY-I.top)/(I.height||1)*2),h.setFromCamera(p,n.camera),u.constant=-(f.y+.05),!h.ray.intersectPlane(u,d))return null;let N=(d.x-f.x)/ss,O=(d.z-f.z)/ss,z=Math.min(1,.95/Math.max(.01,Math.hypot(N,O)));return[N*z,O*z]},E=A=>{var I,N;if(!(!l.on||l.doigt||(N=(I=A.target).closest)!=null&&N.call(I,"button"))&&(l.doigt=v(A),l.doigt)){let[O,z]=l.doigt;for(let W=0;W<2&&l.on;W++)S(O,z,.16,0)}};addEventListener("pointerdown",E,!0);let P=A=>{if(!l.on||!l.doigt)return;let I=v(A);if(!I)return;let[N,O]=I,[z,W]=l.doigt;if(Math.hypot(N-z,O-W)<.01)return;let k=Math.max(1,Math.ceil(Math.hypot(N-z,O-W)/.15));for(let j=1;j<=k&&l.on;j++)S(z+(N-z)*j/k,W+(O-W)*j/k,(N-z)/k,(O-W)/k);l.on&&(l.doigt=I)};addEventListener("pointermove",P,!0),addEventListener("pointerup",()=>{l.doigt=null},!0),addEventListener("pointercancel",()=>{l.doigt=null},!0);let C=A=>I=>{var O,z;if(!l.on||(z=(O=I.target).closest)!=null&&z.call(O,"button"))return;I.cancelable&&I.preventDefault();let N=I.touches[0];N&&A({clientX:N.clientX,clientY:N.clientY,target:I.target})};addEventListener("touchstart",C(E),{passive:!1,capture:!0}),addEventListener("touchmove",C(A=>{l.doigt?P(A):E(A)}),{passive:!1,capture:!0});for(let A of["touchend","touchcancel"])addEventListener(A,()=>{l.doigt=null},!0);return l.update=A=>{for(let z of Object.values(n.bassins))z.eau.onde.value=Math.max(0,z.eau.onde.value-A*.8);if(!l.on)return;l.t+=A,l.slide=Math.max(0,l.slide-A*2.2);let I=w().pos;f.set(I.x,I.y+.045-l.slide*.09+Math.sin(l.t*2.1)*.004,I.z),e.position.copy(f),t.rotation.z=Math.sin(l.t*1.7)*.02;let[N,O]=l.doigt||[.95,.35];o.visible=l.phase==="frotte",o.position.x+=(N*ss-o.position.x)*Math.min(1,A*22),o.position.z+=(O*ss-o.position.z)*Math.min(1,A*22),o.position.y=l.doigt?.052:.075,o.rotation.y=.5+(l.doigt?Math.sin(l.t*9)*.25:0),x.set(I.x,I.y+.47,I.z-.25),n.camera.position.lerp(x,Math.min(1,A*7)),n.camera.rotation.set(-1.1,Math.PI,0,"YXZ")},l._frotter=S,l}var Xs={CLIENT_PAS_POISSON:["Issa, tu as oubli\xE9 mon poisson ?","Atti\xE9k\xE9 seul c'est pour qui ?","Patron, le thon est parti o\xF9 ?"],CLIENT_MAUVAIS_BAC:["J'ai demand\xE9 {prix}, pas \xE7a !","C'est pas le bac de {prix} \xE7a.","Eh, {prix} c'est l\xE0-bas, pas ici."],CLIENT_TROP_PETIT_REFUS:["{prix} pour \xE7a ? Je prends pas !","Trop petit pour {prix}, garde \xE7a.","Je vais pas payer {prix} pour \xE7a."],CLIENT_PETIT_RALE:["Petit hein, mais bon je paie.","Tu as serr\xE9, mais je prends.","\xC7a a r\xE9tr\xE9ci, mais c'est bon."],CLIENT_MANQUE_ATTIEKE:["J'ai demand\xE9 {att} d'atti\xE9k\xE9, compl\xE8te !","C'est pas assez pour {att}, patron.","Ajoute un peu sur mon {att}."],CLIENT_MANQUE_GARNITURE:["Oignon-tomate est o\xF9, chef ?","Mets un peu oignon-tomate dessus.","Garba sans oignon-tomate, \xE7a manque."],CLIENT_MANQUE_CUBE:["J'ai pay\xE9 cube, mets dedans !","Mon cube est rest\xE9 o\xF9 ?","N'oublie pas mon cube, patron."],CLIENT_MANQUE_MAYO:["Et ma mayo alors ?","Mets un sachet de mayo.","J'ai besoin de mayo dessus."],CLIENT_MANQUE_HUILE:["Arrose avec l'huile du poisson.","Un peu d'huile dessus, stp.","C'est sec, mets l'huile."],CLIENT_VEUT_ASSIETTE:["Je mange ici, donne assiette.","Pas sachet, mets sur assiette.","Je vais m'asseoir, donne assiette."],CLIENT_VEUT_SACHET:["C'est pour emporter, mets en sachet.","Donne sachet, je mange \xE0 la maison.","Pas assiette, je pars avec."],CLIENT_ATTACHER:["Attache \xE7a dans sachet noir, patron.","Mets dans le sachet noir et noue.","Emballe-moi \xE7a bien, chef."],CLIENT_MERCI:["Merci Issa, c'est carr\xE9 !","Dieu te b\xE9nisse, \xE0 demain.","Propre, je vais me r\xE9galer."],CLIENT_GROS_MORCEAU:["Ah, tu as gros c\u0153ur !","\xC7a c'est du garba de lat\xE9 !","Merci patron, \xE7a d\xE9passe m\xEAme."],CLIENT_FACHE_PART:["Trop long, je vais ailleurs !","J'ai attendu pour rien, bye.","C'est bon, je mange plus."],CLIENT_PAS_EAU:["La carafe est vide, chef.","Y a plus d'eau ici.","Remplis la carafe, on a soif."],CLIENT_PAS_CARAFE:["Y a m\xEAme pas carafe ici.","Pose une carafe sur la table.","L'eau est o\xF9, patron ?"],APPRENTI_PLUS_THON:["Patron, y a plus de thon.","Stock fini, faut ravitailler.","Plus rien \xE0 couper ici."],APPRENTI_PLATEAU_PLEIN:["Passoire pleine, faut ranger dans bacs.","\xC7a d\xE9borde, viens vider \xE7a.","Range les poissons, patron."],APPRENTI_VIRE:["D'accord patron, je vais me chercher.","C'est comme \xE7a ? Bonne chance.","Ok, merci pour tout."],APPRENTI_FORME:["Maintenant je vais vite, chef !","J'ai compris le coup, patron.","Regarde comment je g\xE8re \xE7a."],CHERCHEUR_TRAVAIL:["Patron, y a pas petite place ?","Je peux couper poisson pour toi.","Donne-moi travail, je vais pas mentir."],EMBAUCHE:["Merci patron, je te d\xE9\xE7ois pas !","C'est valid\xE9, je commence tout de suite.","On est ensemble, chef."],PLUS_ASSIETTES:["Y a plus d'assiette propre ici !","Cuvette vide, faut laver vite.","Assiettes finies, on sert sur quoi ?","Patron, z\xE9ro assiette propre l\xE0."],EAU_SALE:["Eau de vaisselle est trop noire.","Change l'eau, \xE7a lave plus.","Trop de gras, faut vider \xE7a.","Eau l\xE0 d\xE9go\xFBte, mets propre."],POUBELLE_PLEINE:["Poubelle d\xE9borde, faut aller vider !","\xC7a tombe d\xE9j\xE0, sortez \xE7a.","Ordures montent, \xE7a pue ici.","Poubelle pleine, faut attacher sac."],TABLE_PROPRE:["Table brille, pr\xEAt pour client.","Essuy\xE9e nickel, z\xE9ro miette.","Propre comme miroir, au suivant.","Voil\xE0, table est bien nette."],PLONGEUSE_EMBAUCHE:["Merci patron, vaisselle va briller !","Je g\xE8re la cuvette, chef.","Pr\xEAte \xE0 frotter, on commence.","C'est valid\xE9, z\xE9ro assiette sale."],SALLE_EMBAUCHE:["Merci chef, je range les tables !","Je veille sur les bancs.","Salle propre, clients vont kiffer."],CLIENT_VITRES:["Oh, clim et vitres ? Classe !","Garbadrome a chang\xE9, c'est chic.","Frais ici, on reste longtemps."],VIDER_ASSIETTE:["Perte s\xE8che, on jette \xE7a.","Tant pis, \xE7a part \xE0 poubelle.","Dommage, on recommence propre."],CLIENT_MANQUE_OEUF:["J'ai pay\xE9 \u0153uf bouilli, il est o\xF9 ?","Et mon \u0153uf alors, patron ?","Tu as oubli\xE9 mon \u0153uf dessus."],CLIENT_MANQUE_EAU:["Mon sachet d'eau de 50 F !","Et mon eau fra\xEEche, chef ?","Tu as oubli\xE9 mon sachet d'eau."],CLIENT_MANQUE_BIDON:["J'ai demand\xE9 bidon de 100 F.","Mon bidon d'eau est rest\xE9 o\xF9 ?","Donne mon bidon d'eau, patron."],WAVE_ENVOIE:["Je fais Wave de {prix}.","Patron, je t'envoie {prix} par Wave.","Attends, je balance {prix} sur Wave."],WAVE_RESEAU_LENT:["Calme-toi, r\xE9seau est lent mais j'ai pay\xE9 !","C'est d\xE9j\xE0 parti, regarde bien.","Minute, notification va tomber bient\xF4t."],WAVE_PRIS_LA_MAIN:["Pardon chef, voil\xE0 ton cash !","Eh, j'avais oubli\xE9 d'appuyer, tiens.","C'\xE9tait blague hein, prends esp\xE8ces."],WAVE_FUIT:["Il a pris la fuite avec le garba !","Le malin a couru sans payer !","Disparu ! Il a mang\xE9 \xE0 l'\u0153il !"],POURBOIRE:["Tiens, garde {prix} pour le courage.","Prends {prix} dessus, c'est propre.","Voil\xE0 {prix}, tu g\xE8res trop."],AMELIORATION:["Nouveau mat\xE9riel pos\xE9, le garbadrome monte !","C'est carr\xE9 maintenant, au travail !"],CLIENT_SE_SERT:["Je me sers moi-m\xEAme, c'est {prix} hein !","Regarde, j'ai pris dans {prix} direct.","Patron, j'ai choisi dans {prix}, \xE7a va."],TRICHEUR_DEMASQUE:["Pardon Issa, j'ai pris dans {prix} sans faire expr\xE8s.","Ok, tu m'as vu, je paie {prix} alors.","Pardon chef, mon \u0153il a gliss\xE9 sur {prix}."],FAUSSE_ACCUSATION:["Moi tricheur ? Tu m'insultes, je pars !","Regarde bien avant de parler, c'est fini.","Je suis pas voleur, garde ton garba !"],VOLEUR_CUBE_ATTRAPE:["Eh, pose ce cube l\xE0 tout de suite !","Mon cube est pas gratuit, l\xE2che \xE7a !","Tu crois je te vois pas prendre cube ?"],VOLEUR_CUBE_REUSSI:["Un cube a disparu pendant le rush.","Le comptoir a perdu un cube sans bruit.","Un malin a fil\xE9 avec un cube."],GROUPE_COMMANDE:["On a 700 F, fais un seul garba.","Cinq personnes, 700 F, on va partager \xE7a.","Garba de 700 F avec deux fourchettes, stp."],GROUPE_MERCI:["Merci chef, on va partager \xE7a bien !","C'est carr\xE9, chacun va go\xFBter son coin.","Dieu te b\xE9nisse, on revient avec monnaie."],RAJOUT_DEMANDE:["Patron, rajoute un peu de {quoi} stp !","Garbatigui, j'ai besoin de {quoi} encore.","Chef, envoie un petit {quoi} l\xE0-bas."],RAJOUT_MERCI:["Voil\xE0 ! Maintenant le garba est complet.","Merci patron, \xE7a va caler le ventre.","Tu as gros c\u0153ur, merci pour le {quoi}."],POISSON_CADEAU:["Oh, cadeau ? Je vais jamais t'oublier !","Merci Issa, demain je ram\xE8ne mes amis.","Trop gentil, c'est toi mon garbatigui officiel."],NIVEAU_SUPERIEUR:["Niveau valid\xE9 ! Le carrefour parle de toi !","Nouveau niveau, la marmite chauffe encore plus !","Bravo Issa, le garbadrome passe au sup\xE9rieur !"],OBJECTIF_RATE:["Objectif rat\xE9, mais demain on fait casser !","Caisse serr\xE9e aujourd'hui, garde courage pour demain.","Pas grave, m\xEAme le thon a mauvais jours."],CLIENT_MOI_DABORD:["Issa, c'est moi d'abord !","Patron, l\xE8ve les yeux sur moi !","Garbatigui, sers-moi vite, je pars !","Eh chef, je suis press\xE9 l\xE0 !","C'est moi j'ai lev\xE9 main !"],CLIENT_ARRIVE_AVANT:["Eh, je suis l\xE0 avant lui !","Pourquoi il passe avant moi ?","Tu vois pas mon visage ici ?","C'est quel d\xE9sordre \xE7a, Issa ?","Moi j'ai attendu pour rien ?"],CLIENT_POUSSE:["Pardon, laissez-moi toucher comptoir !","Petit passage, je paie cash !","D\xE9calez un peu, on est ensemble !","Je glisse devant, c'est bon !","Poussez pas, je commande vite !"],APPRENTI_PLUS_GAZ:["Patron, bouteille gaz a fini !","Feu coup\xE9, y a plus gaz !","R\xE9chaud froid, gaz est sec !","Chef, faut changer le gaz !"],BOSS_COMMANDE:["Gros thon direct, je paie cash !","Je suis press\xE9, envoie le lourd !"],LATE_COMMANDE:["Garba chic, mets gros thon svp.","Je go\xFBte ton spot, fais propre.","Donne le meilleur bac, chef."],COULE_COMMANDE:["Atti\xE9k\xE9 plus, poisson timide svp.","Y a pas cr\xE9dit aujourd'hui ?","Je partage avec mon gars."],PLUIE:["La pluie tombe, serre sous b\xE2che !","Ciel a perc\xE9, acc\xE9l\xE8re Issa !","Vite, mon garba va prendre eau !","Pluie l\xE0, \xE7a rafra\xEEchit le ventre."],PLUIE_VENDEUR:["Attention, la boue va g\xE2ter sol !","Essuyez les pieds, \xE7a glisse !","Boue monte, levez les bancs !","Gardez vos chaussures, \xE7a va salir."],APPRENTI_PLUS_HUILE:["Plus d'huile pour frire, chef !","Marmite s\xE8che, huile a fini !"],BLAGUE_ATTENTE:["Mon ventre gronde plus fort que les travaux du m\xE9tro.","En 2026, le garba reste la seule valeur s\xFBre ici.","M\xEAme avec la 5G, ton atti\xE9k\xE9 met trop longtemps !","Tu attends ton thon ou tu attends le pont ?","Petit piment seulement, sinon mon estomac va crier.","On dirait tu vas \xE9pouser ce morceau de thon.","\xC0 Abidjan, midi sans garba c'est une journ\xE9e perdue.","J'ai faim depuis la saison des pluies pass\xE9e !"],BLAGUE_TABLE:["Ce thon est tellement frais qu'il va nager encore.","Ajoute l'huile, mon moral est d\xE9j\xE0 bas aujourd'hui.","L'oignon cru l\xE0, c'est mon bouclier contre le stress.","Manger avec les mains, c'est \xE7a le vrai luxe.","Attention, ne regarde pas mon dernier morceau de poisson.","Le piment l\xE0 pique comme un message sans r\xE9ponse.","Mon docteur interdit, mais mon c\u0153ur r\xE9clame ce garba.","C'est plus bon que le buffet d'un grand mariage !"],BLAGUE_REPONSE:["Haha, toi tu connais trop bien le quartier !","Arr\xEAte \xE7a, tu vas me faire \xE9touffer de rire.","Ah oui, l\xE0 tu as frapp\xE9 fort vraiment !","Mon ami, tu m\xE9rites une m\xE9daille de la blague.","Vraiment, Abidjan a ses propres com\xE9diens gratuits !","Haha, dis \xE7a encore quand le chef aura le dos tourn\xE9."],BLAGUE_BAKARY:["Je grille le thon, je grille pas les c\u0153urs !","Si \xE7a br\xFBle, c'est que tu as parl\xE9 trop.","Mon poignet est rapide comme le r\xE9seau fibre optique.","L'huile est chaude, recule ton joli bazin un peu !","Ici, je tourne le poisson mieux qu'un DJ.","Doucement, chef, je suis en plein mode turbo !"],STATUTS:["Apprenti coupeur d'oignons","Plongeur de bassines","Ma\xEEtre du petit piment","As de la spatule","Souffleur de braise","Doseur d'atti\xE9k\xE9","Ma\xEEtre friteur","Chef de l'huile chaude","Patron de la table","Boss du carrefour","Roi du garbadrome","L\xE9gende d'Abidjan 2026"],NIVEAU_GAGNE:["Bravo chef, tout le quartier parle de ton thon !","Tu g\xE8res le carrefour mieux que le maire !","F\xE9licitations patron, ta table ne d\xE9semplit jamais !","Respect, m\xEAme en 2026 personne ne te bat ici.","Tu es pass\xE9 grand ma\xEEtre du sachet noir !","Longue vie au meilleur garbadrome de toute la commune !"],CLIENT_CHIC:["Faites-moi un garba propre, sans tacher ma chemise.","Je veux le meilleur poisson, le prix importe peu.","Un peu de piment, j'ai une r\xE9union apr\xE8s midi.","Vos serviettes sont o\xF9 ? Ma tenue est toute neuve.","M\xEAme \xE0 Abidjan 2026, rien ne vaut ce plat.","Emballez bien le tout pour le bureau, s'il vous pla\xEEt."],BOSS_VOITURE:["Garde la voiture, je prends mon thon bien chaud.","Chef, mets-moi le gros thon pour la route.","M\xEAme dans mon gros 4x4, je pense au garba.","Mon chauffeur m'a dit que ton garba est propre.","Fais vite, le chauffeur attend moteur tournant dehors."],VENDEUSE_RUE:["Eau glac\xE9e, fra\xEEche comme la clim !","Bananes douces, venez prendre !","Arachides grill\xE9es toutes chaudes !","Glace, eau pure, rafra\xEEchis-toi !","Prends tes arachides pour la route !","Belles bananes m\xFBres, pas cher !"],VENDEUSE_MAIS:["Ma\xEFs brais\xE9 tout chaud, viens go\xFBter !","Bon ma\xEFs grill\xE9 au charbon !","Ma\xEFs doux et bien craquant ici !","Qui veut du ma\xEFs bien chaud ?"],PLUIE_SACS:["Vite, rentrez les sacs, la pluie arrive !","Attention, le ciel noircit, sauvez les sacs !","L'orage gronde, les sacs sont dehors !","Rentre les marchandises avant les premi\xE8res gouttes !"],SAC_MOUILLE:["A\xEFe, le sac est tout mouill\xE9 !","L'eau a touch\xE9 le sac, vite !","Oh non, la pluie a tremp\xE9 \xE7a !"],SAC_GATE:["C'est g\xE2t\xE9, le sac est perdu.","Trop tard, ce sac est bon pour la poubelle.","Dommage, l'eau a tout d\xE9truit ici."],HEURE_MIDI:["Midi sonne, la foule arrive !","Pr\xE9parez les bacs, c'est le grand rush !","Tout le quartier a faim maintenant !"],HEURE_SOIR:["La nuit tombe, allumez les lampes !","Le soleil se couche, l'ambiance monte !","Soir\xE9e \xE0 Abidjan, les clients reviennent !"],HEURE_FERME:["Il est 22 heures, on ferme !","Rideau baiss\xE9, merci \xE0 demain !","Fin de service, rangez la table !"],ASSIETTES_POSEES:["Pose ici, on lavera tout apr\xE8s.","Empile l\xE0, pas le temps maintenant.","Laisse dans le coin, priorit\xE9 aux clients !"],ASSIETTES_TROP:["Attention, la pile va tomber !","Trop d'assiettes sales, il faut laver !","\xC7a d\xE9passe la table, au lavage vite !"],OIGNON_COUPE:["A\xEFe, cet oignon me pique les yeux !","Je pleure, mais c'est pas le chagrin !","Ces oignons d'Abidjan sont trop forts !","Vite un mouchoir, mes yeux br\xFBlent !"],LIVREUR:["Vite chef, le client m'attend en haut !","Emballe rapide, mon moteur tourne !","Priorit\xE9 livraison, le trafic va bloquer !","C'est pr\xEAt ? Je dois tracer !"],CRITIQUE:["Attends, je filme d'abord pour mes abonn\xE9s !","Trop styl\xE9 ce thon, regardez ce croustillant !","Faites un joli plat bien photog\xE9nique !","Abidjan 2026 valide fort ce garbadrome !"],MATCH:["Allez les \xC9l\xE9phants, tirez au but !","Oh non, comment il a rat\xE9 \xE7a !","Goooal ! Le quartier va trembler ce soir !","Silence, c'est le penalty d\xE9cisif !"],SALUT_PASSANT:["Bon courage chef, bonne journ\xE9e !","On dit quoi le patron ?","\xC0 tout \xE0 l'heure, garde ma part !","Que la journ\xE9e soit bonne, chef !","Salut le boss, \xE7a chauffe bien !"],COACH:["Bienvenue petit, ici commence ta vraie vie.","Va vite chercher les sacs dehors.","Range bien le thon, chaque pi\xE8ce compte.","Coupe l'oignon et la tomate bien fin.","Balaie \xE7a bien, le garba aime la propret\xE9.","Vide la pelle, sors \xE7a au grand bac.","Remplis la carafe, le client a d\xE9j\xE0 soif.","Cherche l'eau au robinet, la barrique crie famine.","Classe le poisson proprement dans les bacs.","Regarde ton t\xE9l\xE9phone, v\xE9rifie ce qui reste l\xE0.","Ouvre la boutique, le quartier attend.","Sers le client avec un grand sourire.","Lave les assiettes, la propret\xE9 attire.","Essuie la table, autre client va s'asseoir.","Ferme tout et compte ton argent."],LECON:["","","","","","","Mets huile dedans, le poisson va coller.","Change cette eau, c'est devenu bouillon de vaisselle.","Commande au march\xE9 maintenant, sinon rupture assur\xE9e.","Gaz va finir, pr\xE9vois bouteille de secours.","V\xE9rifie ton t\xE9l\xE9phone, on ne devine jamais.","Coupe oignon et tomate, piment attend pas."],FIN_JOURNEE:["Bilan du jour \xB7 Les comptes","Fin de journ\xE9e \xB7 Caisse d'Issa","Cl\xF4ture \xB7 Recette et pertes"]};function be(n,e={}){let t=Xs[n];return t[Math.floor(Math.random()*t.length)].replace(/\{(\w+)\}/g,(s,r)=>e[r]===void 0?"":typeof e[r]=="number"?`${e[r]} F`:e[r])}var xy={2:[{img:"ui/mobilemoney",t:"Paiements Wave",d:"V\xE9rifie sur ton t\xE9l\xE9phone que l'argent est arriv\xE9"},{img:"shop/bache",t:"B\xE2che, bassines, \xE9tag\xE8re\u2026",d:"De nouveaux articles \xE0 la Boutique"},{img:"market/attieke",t:"Rajouts",d:"Les clients redemandent pendant le repas"}],3:[{img:"ui/fish",t:"Ils se servent seuls",d:"Regarde bien dans quel bac ils prennent"},{img:"shop/table3",t:"Une 3e table",d:"Et les plantes, la sono, le cong\xE9lateur"},{img:"shop/plateau",t:"Grand plateau",d:"Quatre assiettes d'un coup"}],4:[{img:"ui/cube_box",t:"Voleurs de cubes",d:"Garde un \u0153il sur la bo\xEEte"},{img:"shop/lambris",t:"Lambris et carrelage",d:"Le lieu devient propre"},{img:"ui/shop",t:"Les boss viennent en voiture",d:"Ils sont press\xE9s mais paient bien"}],5:[{img:"ui/staff",t:"Aides \xE0 engager",d:"Salle et vaisselle"},{img:"market/billets",t:"Bandes de cinq",d:"700 F pour tout le monde"},{img:"shop/tele",t:"T\xE9l\xE9 et \xE9vier",d:"Les soirs de match, \xE7a d\xE9borde"}],6:[{img:"ui/market",t:"Livreurs \xE0 moto",d:"Commandes \xE0 emporter, pay\xE9es 40 % de plus"},{img:"shop/comptoir",t:"Comptoir carrel\xE9",d:"Et la porcelaine, la terrasse"}],7:[{img:"ui/goal",t:"Soirs de match",d:"Double affluence quand la t\xE9l\xE9 marche"},{img:"shop/facade",t:"Le quartier te conna\xEEt",d:"Les passants te saluent"}],8:[{img:"shop/vitres",t:"Vitrer le garbadrome",d:"La pluie et la poussi\xE8re restent dehors"}],9:[{img:"ui/goal",t:"La critique du garba",d:"Elle filme tout : sers-la vite et bien"}],10:[{img:"shop/clim",t:"Le climatiseur",d:"Une fois le lieu vitr\xE9"}],11:[{img:"market/billets",t:"Client\xE8le de bureau",d:"Plus de boss, plus de pourboires"}],12:[{img:"ui/level",t:"Grand patron",d:"Tout Abidjan conna\xEEt ton nom"}]},Et=(n,e,t,i,s,r)=>({id:n,lvl:e,price:t,name:i,desc:s,needs:r}),uo=[Et("affiches",1,4e3,"Affiches et calendrier","\xC7a habille les murs et \xE7a fait rire (+3 % patience)"),Et("toile",1,6e3,"Toile cir\xE9e neuve","Sur le comptoir et les tables (+3 % patience)"),Et("assiettes",1,8e3,"4 assiettes en plus","Tu tiens plus longtemps avant la vaisselle"),Et("lampes",1,1e4,"Trois ampoules","Le soir, on y voit et les clients restent"),Et("glaciere",1,12e3,"Glaci\xE8re et eau en sachet","Sachets d'eau fra\xEEche \xE0 50 F"),Et("savon",2,9e3,"Savon liquide","La graisse part deux fois plus vite"),Et("bassines",2,14e3,"Bassines neuves","L'eau se salit deux fois moins vite"),Et("etagere",2,15e3,"\xC9tag\xE8re murale","Cubes et mayo rang\xE9s : moins de vols"),Et("oeufs",2,15e3,"\u0152ufs bouillis","Des clients ajoutent un \u0153uf (100 F)"),Et("bidons",2,18e3,"Bidons d'eau","Petites bouteilles \xE0 100 F","glaciere"),Et("ventilo",2,25e3,"Ventilateur","Les clients patientent plus (+15 %)"),Et("bache",2,28e3,"B\xE2che de devant","La pluie ne g\xE2te plus les sacs ni la cour"),Et("plantes",3,12e3,"Plantes vertes","Un peu de fra\xEEcheur (+4 % patience)"),Et("plateau",3,28e3,"Grand plateau","Tu portes 4 assiettes au lieu de 2"),Et("peinture",3,35e3,"Peinture neuve","Murs propres (+10 % patience)"),Et("table3",3,4e4,"3e table et bancs","Deux places assises en plus"),Et("sono",3,42e3,"Sono","Musique : \xE7a danse et \xE7a attire du monde"),Et("enseigne",3,45e3,"Enseigne lumineuse","On te voit de loin, surtout le soir"),Et("congel",3,11e4,"Cong\xE9lateur","Eau glac\xE9e, et le thon ne se g\xE2te plus la nuit"),Et("tables",4,48e3,"Belles tables","Des clients laissent un pourboire"),Et("facade",4,55e3,"Fa\xE7ade repeinte","Muret, poteaux et devanture (+ de clients)","peinture"),Et("lavabo",4,6e4,"Lavabo","Les clients se lavent les mains (+10 % patience)"),Et("lambris",4,7e4,"Plafond en lambris","Fini la t\xF4le au-dessus de la t\xEAte (+5 % patience)","peinture"),Et("distrib",4,75e3,"Distributeur d'eau","Carafes remplies sans aller au robinet","bidons"),Et("carreaux",4,9e4,"Carrelage neuf","Le sol se salit moins (+5 % patience)"),Et("evier",5,95e3,"\xC9vier inox","Eau courante : plus de seau pour la vaisselle","bassines"),Et("tele",5,11e4,"T\xE9l\xE9vision","Le foot passe : on patiente (+20 %) et on revient"),Et("machine",5,12e4,"Machine \xE0 d\xE9couper","Bakary d\xE9coupe deux fois plus vite"),Et("porcelaine",6,65e3,"Assiettes en porcelaine","4 assiettes de plus, et \xE7a donne du pourboire","assiettes"),Et("bacs",6,85e3,"Bacs inox","Le poisson reste chaud (+5 % patience)"),Et("terrasse",6,9e4,"Terrasse","Banc et parasol : on attend dehors \xE0 l'ombre"),Et("comptoir",6,13e4,"Comptoir carrel\xE9","Un vrai comptoir de restaurant (+8 % patience)","bacs"),Et("vitres",8,35e4,"Vitrer le garbadrome","Fa\xE7ade vitr\xE9e et devanture couverte (+10 % patience)","carreaux"),Et("clim",10,6e5,"Climatiseur","Le grand luxe (+25 % patience)","vitres")],vy={affiches:.03,toile:.03,lampes:.02,plantes:.04,ventilo:.15,peinture:.1,sono:.06,lavabo:.1,lambris:.05,carreaux:.05,congel:.05,tele:.2,bacs:.05,terrasse:.08,comptoir:.08,vitres:.1,clim:.25},b0=n=>4e3*n,J2={8:.85,9:.75,10:.85,11:1.15,12:1.7,13:1.6,14:1,15:.75,16:.8,17:1,18:1.25,19:1.6,20:1.4,21:.8},K2={1:{n:2,lent:2.8,pat:1.6,mot:"Premier jour : peu de monde, le quartier ne te conna\xEEt pas encore."},2:{n:3,lent:2.1,pat:1.35,mot:"Le bouche-\xE0-oreille commence, un peu plus de monde aujourd'hui."},3:{n:3,lent:1.7,pat:1.25,mot:"Ton nom commence \xE0 tourner dans le quartier."},4:{n:4,lent:1.4,pat:1.15},5:{n:4,lent:1.2,pat:1.1}},hd=(n,e)=>K2[n]??{n:Math.min(8,4+Math.floor(e/2.5)),lent:1,pat:1},M0=n=>J2[Math.floor(n/60)]??.6,Ys=n=>`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,zi=480,Yl=1320,ud=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},dd=n=>ud(1080,1160,n)+(1-ud(350,410,n)),yy=n=>ud(1e3,1090,n)*(1-ud(1105,1155,n));Vh(45);{let n=0,e=t=>t.then(()=>Vh(45+6*++n));await Promise.all([...["homme","femme"].map(t=>e(Fv(t))),...["rue","articles","atelier","resto","thon"].map(t=>e(r0(t))),e(r0("details",!0))]),(!zl("homme")||!zl("femme")||!Rt("Passoire"))&&Iv(new Error("mod\xE8les non charg\xE9s"))}wv();var en=new kh({antialias:!jr,powerPreference:"high-performance"});en.setPixelRatio(Math.min(window.devicePixelRatio,jr?1:1.6));en.setSize(bn.w,bn.h,!1);en.shadowMap.enabled=!jr;en.shadowMap.type=Xu;en.shadowMap.autoUpdate=!1;en.outputColorSpace=Xt;document.body.prepend(en.domElement);Rv(en.domElement);var Y=new Ha;Y.background=new Re(11127776);Y.fog=new ol(13162204,26,78);var Je=new Nn(70,bn.w/bn.h,.05,160),r_=()=>{Je.aspect=bn.w/bn.h,Je.fov=Je.aspect<1?88:70,Je.updateProjectionMatrix()};r_();Y.add(Je);var Pd=new Ya(16774368,7033920,1.1);Y.add(Pd);var Cs=new ja(16773072,2.2);Cs.position.set(6,10,8);Cs.castShadow=!0;Cs.shadow.mapSize.set(1024,1024);Object.assign(Cs.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});Y.add(Cs);var jn=[],le=[];function rt(n,e=.85){return new Fe({color:n,roughness:e})}function ze(n,e,t,i,s,r,a,{solid:o=!1,parent:l=Y}={}){let u=new oe(new dt(n,e,t),typeof i=="number"?rt(i):i);return u.position.set(s,r+e/2,a),u.castShadow=u.receiveShadow=!0,l.add(u),o&&jn.push({x0:s-n/2,x1:s+n/2,z0:a-t/2,z1:a+t/2}),u}function on(n,e,t,i,s,r,a,{solid:o=!1,seg:l=24,parent:u=Y}={}){let h=new oe(new un(n,e,t,l),typeof i=="number"?rt(i):i);return h.position.set(s,r+t/2,a),h.castShadow=h.receiveShadow=!0,u.add(h),o&&jn.push({x0:s-e,x1:s+e,z0:a-e,z1:a+e}),h}function lc(n,{w:e=512,h:t=256,bg:i="#fff7e0",fg:s="#3a210b",font:r="bold 64px sans-serif",border:a=null}={}){let o=document.createElement("canvas");o.width=e,o.height=t;let l=o.getContext("2d");l.fillStyle=i,l.fillRect(0,0,e,t),a&&(l.strokeStyle=a,l.lineWidth=14,l.strokeRect(7,7,e-14,t-14)),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";let u=Array.isArray(n)?n:[n];u.forEach((p,d)=>{l.font=typeof r=="string"?r:r[d],l.fillText(p,e/2,t*(d+1)/(u.length+1))});let h=new ti(o);return h.colorSpace=Xt,h.anisotropy=4,h}function cc(n,e,t,i,s,r,a=0,o={}){let l=new oe(new Wn(e,t),new Fe({map:lc(n,o),roughness:.9}));return l.position.set(i,s,r),l.rotation.y=a,Y.add(l),l}var zt=7,lt=8,Ci=2.7,q0=1.75;function Q2(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#6e5a44",t.fillRect(0,0,256,256);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*64,o=r*64;n&&(s*7+r*3)%5===0||(t.fillStyle=n?(s+r)%2?"#bcae92":"#a8977a":(s+r)%2?"#d9c9a8":"#bfa985",t.beginPath(),n&&(s+r*2)%3===0?(t.moveTo(a+2,o+2),t.lineTo(a+62,o+2),t.lineTo(a+62,o+40),t.lineTo(a+38,o+62),t.lineTo(a+2,o+62)):t.rect(a+2,o+2,60,60),t.fill(),n&&(t.strokeStyle="rgba(60,45,30,.8)",t.lineWidth=1.5,t.beginPath(),t.moveTo(a+10+s*13%40,o+4),t.lineTo(a+30,o+30),t.lineTo(a+50-r*11%30,o+60),t.stroke()))}let i=new ti(e);return i.wrapS=i.wrapT=Br,i.colorSpace=Xt,i}function _y(n,e,t){let i=Q2(t);i.repeat.set(zt/1.2,(e-n)/1.2);let s=new oe(new Wn(zt,e-n),new Fe({map:i,roughness:t?.95:.7}));return s.rotation.x=-Math.PI/2,s.position.set(0,0,(n+e)/2),s.receiveShadow=!0,Y.add(s),s}var ew=[_y(-lt/2,q0,!1),_y(q0,lt/2,!0)],hn=q0+.15,$d=hn+lt/2,Xd=(hn-lt/2)/2,tw=Ce({color:14256730,roughness:.95},`float a = nn(vB*3.2), b = nn(vB*17.0), y = vB.y; diffuseColor.rgb *= 0.74 + 0.30*a + 0.12*b;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20,0.125,0.08), 0.60*smoothstep(0.42,0.0,y + 0.22*a));
  diffuseColor.rgb *= 1.0 - 0.28*smoothstep(2.1,2.7,y)*smoothstep(0.45,0.7,nn(vec3(vB.x*9.0,y*0.8,vB.z*9.0)));
  float xx = vB.z > 0.0 ? -vB.x : vB.x; float w = 0.07*nn(vB*13.0);
  if (y < 0.64+w && xx > 0.98-w && xx < 1.74-0.78*(y-0.1)+w) { vec2 q = vec2((xx + (mod(floor(y*10.0),2.0))*0.06)/0.12, y*10.0); vec2 f = abs(fract(q)-0.5); diffuseColor.rgb = max(f.x*1.0, f.y) > 0.42 ? vec3(0.30,0.27,0.23) : vec3(0.36,0.115,0.055)*(0.7+0.6*nn(vec3(floor(q),2.0)*3.1)); }`),nw=Ce({color:16777215,roughness:.6},"float a = nn(vB*4.0); vec3 c = vB.y < 1.05 ? vec3(0.05,0.30,0.19) : vB.y < 1.10 ? vec3(0.80,0.52,0.08) : vec3(0.90,0.80,0.58); diffuseColor.rgb = c * (0.93 + 0.09*a);"),a_=[],o_=[],l_=[];function ym(n,e,t,i){for(let s of[-.25,.25]){let r=new oe(new dt(t/2,Ci,.12).translate(0,Ci/2,0),tw);Qe(r,"Mur",[t/2,Ci,.125,0]),r.rotation.y=i,r.position.set(n+Math.cos(i)*t*s,0,e-Math.sin(i)*t*s),r.castShadow=r.receiveShadow=!0,Y.add(r),a_.push(r)}}ym(0,-lt/2,zt,0);ym(-zt/2,Xd,$d,Math.PI/2);ym(zt/2,Xd,$d,-Math.PI/2);jn.push({x0:-zt/2,x1:zt/2,z0:-lt/2-.06,z1:-lt/2+.06},{x0:-zt/2-.06,x1:-zt/2+.06,z0:-lt/2,z1:hn},{x0:zt/2-.06,x1:zt/2+.06,z0:-lt/2,z1:hn});var iw=Ce({color:16777215,roughness:1},"float a = nn(vB*12.0), b = nn(vB*50.0); diffuseColor.rgb = mix(vec3(0.42,0.37,0.31), vec3(0.62,0.55,0.46), a) * (0.8+0.3*b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24,0.11,0.06), 0.6*smoothstep(0.16,0.0,vB.y+0.05*a));");for(let n of[-1,1]){let e=lt/2-hn,t=Qe(new oe(new dt(e,.38,.13).translate(0,.19,0),rt(10127992)),"Muret",null,Rt("Muret")&&iw);t.rotation.y=Math.PI/2,t.position.set(n*zt/2,0,(hn+lt/2)/2),t.castShadow=t.receiveShadow=!0,Y.add(t),o_.push(t),jn.push({x0:n*zt/2-.06,x1:n*zt/2+.06,z0:hn,z1:lt/2})}var Yd=Ce({color:8015402,roughness:1},"float g = nn(vec3(vB.x*45.0, vB.y*3.0, vB.z*45.0)); diffuseColor.rgb *= 0.55 + 0.75*g; diffuseColor.rgb *= 0.6 + 0.4*smoothstep(0.0,0.35,vB.y);");for(let n of[-zt/2+.1,zt/2-.1])l_.push(Qe(ze(.13,Ci+.3,.13,8014374,n,0,hn),"Poteau",[.13,Ci+.3,.13,-(Ci+.3)/2],Rt("Poteau")&&Yd));{let n=new We,e=$d+.5,t=zt+.6,i=4,s=4,r=Ce({color:16777215,roughness:.55,metalness:.45},"float a = nn(vec3(vB.x*2.0,1.0,vB.z*1.3)), b = nn(vB*vec3(9.0,9.0,3.0)); vec3 c = vec3(0.50,0.52,0.53)*(0.75+0.35*b); diffuseColor.rgb = mix(c, vec3(0.30,0.105,0.035)*(0.6+0.7*b), smoothstep(0.40,0.72,a*0.7+b*0.35));");if(Rt("Tole")){let a=Qe(new oe(new dt(1,1,1)),"Tole",[t/i+.06,.06,e/s+.12,0]),o=new Si(a.geometry,r,i*s),l=new Lt;for(let u=0;u<i;u++)for(let h=0;h<s;h++)l.position.set((u+.5-i/2)*t/i,(u+h)%2*.012,(h+.5-s/2)*e/s),l.updateMatrix(),o.setMatrixAt(u*s+h,l.matrix);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,n.add(o)}else{let a=new oe(new Wn(t,e).rotateX(-Math.PI/2),new Fe({color:10132122,side:bt}));a.castShadow=!0,n.add(a)}for(let a of[-2.6,-.9,.8]){let o=new oe(new dt(t,.09,.07),Yd);o.position.set(0,-.05,a),n.add(o)}n.rotation.x=.03,n.position.set(0,Ci+.17,Xd+.25),Y.add(n)}var c_={w:1024,h:288,bg:"#eeece4",fg:"#b0221b",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#1f6b3a"},u_={w:1024,h:288,bg:"#fbfbf7",fg:"#c8201a",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#c9cdcf"},Ps="Garba chez ISSA",ea=null;function Id(n){let e=n.trim().split(/\s+/);return e.length>1?[e[0].toUpperCase(),e.slice(1).join(" ")]:[n.toUpperCase(),""]}var Sc=hn+.46,Ec=Ci+.6,sw=ze(3.28,.96,.05,Yd,0,Ec-.48,Sc-.035);for(let n of[-1.2,1.2])ze(.06,.9,.05,Yd,n,Ec-.55,Sc-.08);var $0=cc(Id(Ps),3.2,.9,0,Ec,Sc,0,c_);function h_(){let n=!!c.up.vitres,e=n?3.36:Ec,t=n?lt/2+.12:Sc;sw.position.set(0,e,t-.035),$0.position.set(0,e,t),ea&&ea.position.set(0,e,t+.015)}function _m(n){if(Ps=(n||"").trim().slice(0,24)||"Garba chez ISSA",$0.material.map=lc(Id(Ps),c_),$0.material.needsUpdate=!0,ea){let e=lc(Id(Ps),u_);ea.material.map=e,ea.material.emissiveMap=e,ea.material.needsUpdate=!0}}var Tn=[150,200,250,300,500],ue={x:.15,z:1.2,w:3.5,d:.9,h:.88};if(Rt("Comptoir"))Qe(ze(ue.w,ue.h,ue.d,8018490,ue.x,0,ue.z),"Comptoir",null,ui);else{ze(ue.w,.05,ue.d,8018490,ue.x,ue.h-.05,ue.z);for(let n of[-1,1])for(let e of[-1,1])ze(.06,ue.h-.05,.06,5913120,ue.x+n*(ue.w/2-.05),0,ue.z+e*(ue.d/2-.05))}var rw=ze(ue.w+.04,.03,ue.d+.04,Ce({color:16777215,roughness:.5},"vec2 q = fract(vB.xz*vec2(7.0,7.0)) - 0.5; float r = length(q), t = atan(q.y,q.x); vec3 c = vec3(0.36,0.52,0.045); if (r < 0.20+0.07*cos(t*5.0)) c = vec3(0.86,0.80,0.20); if (r < 0.08) c = vec3(0.62,0.08,0.03); diffuseColor.rgb = c;"),ue.x,ue.h,ue.z),aw=ze(ue.w,ue.h-.12,.02,3095082,ue.x,.05,ue.z+ue.d/2);jn.push({x0:ue.x-ue.w/2,x1:ue.x+ue.w/2,z0:ue.z-ue.d/2,z1:ue.z+ue.d/2});var Ot=ue.h+.03,ow=[2068302,2781120,14172202,14721056,8007562];function jd(n,e,t,i,s,r,a,o=!0){let l=ze(n,e,t,is(i),s,r,a);if(Qe(l,"Bac",[n,e,t,-e/2]),o){let u=ly(n*.93,e*.86,t*.93,-e/2+.03),h=cy(n*.58,t*.58);h.position.y=-e/2+.018,l.add(u,h),l.userData.passoire=u,l.userData.flaque=h}return l}var ri=Tn.map((n,e)=>{let t=ue.x-ue.w/2+.42+e*.66,i=jd(.6,.17,.46,ow[e],t,Ot,ue.z+.19);return cc(`${n} F`,.3,.12,t,Ot+.07,ue.z+.455,0,{w:256,h:96,font:"bold 66px sans-serif",bg:"#fff3c4",fg:"#7a1a0a",border:"#7a1a0a"}),cc(`${n}`,.16,.07,t,Ot+.07,ue.z-.035,Math.PI,{w:192,h:84,font:"bold 62px sans-serif",bg:"#fff3c4",fg:"#7a1a0a"}),i}),ha=on(.36,.28,.2,is(8007454),ue.x-1.1,Ot,ue.z-.22);Qe(ha,"Bassine");Qe(on(.33,.33,.04,15985362,ue.x-1.1,Ot+.17,ue.z-.22),"Attieke",[.64,.15,.64,-.03],Rt("Attieke")&&Vl);var uc=ue.x-.585,Sn=new D(ue.x-.225,Ot,ue.z-.27),Tc=on(.13,.1,.085,2071130,uc,Ot,ue.z-.27);Qe(Tc,"Bol");var Qr=id(70,.1,.045,3);Qr.position.set(uc,Ot+.045,ue.z-.27);Y.add(Qr);var Zd=ct("Planche",[.36,.022,.23,0],ui);Zd.position.copy(Sn);Y.add(Zd);var Kr={oignon:ct("Rondelle",[.082,.045,.082,0],ay),tomate:ct("Rondelle",[.08,.043,.08,0],oy),piment:ct("Piment",[.09,.022,.024,0],d0),entier:ct("Oignon",null,u0),entiere:ct("Tomate",null,h0)};{let n={oignon:[-.05,.022,.03],tomate:[.06,.022,.05],piment:[0,.024,-.075],entier:[.225,0,.08],entiere:[.225,0,-.02]};for(let[e,t]of Object.entries(Kr))t.position.copy(Sn).add(new D(...n[e])),t.rotation.y=n[e][0]*9,Y.add(t);for(let e of["entier","entiere"]){Kr[e].geometry.computeBoundingBox();let t=Kr[e].geometry.boundingBox;Kr[e].scale.setScalar(.075/(t.max.x-t.min.x)),Kr[e].position.y=Ot-t.min.y*Kr[e].scale.x}}var As=nd();As.scale.setScalar(.72);As.rotation.set(Math.PI/2,0,.12);As.position.set(Sn.x+.02,Ot+.034,Sn.z-.035);Y.add(As);var da=new We;Y.add(da);var X0=14,Y0=()=>6+(c.up.assiettes?4:0)+(c.up.porcelaine?4:0);for(let n=0;n<X0;n++)Qe(on(.12,.1,.022,co,ue.x+.5,Ot+n*.022,ue.z-.25,{parent:da}),"Assiette",[.25,.024,.25,-.011]);var Jd=ze(.18,.04,.14,new Fe({color:16777215,transparent:!0,opacity:.55,roughness:.2}),ue.x+.2,Ot,ue.z-.25),_o=ze(.2,.05,.14,1118481,ue.x+.8,Ot,ue.z-.25),Rs=ze(.45,.42,.34,3108816,ue.x+2.05,0,ue.z+.15),bm=ze(.47,.05,.36,16119285,ue.x+2.05,.42,ue.z+.15);Qe(Rs,"Glaciere",[.46,.46,.35,-.21],Rt("Glaciere")&&Ce({color:16777215,roughness:.45},"diffuseColor.rgb = vB.y > 0.165 ? vec3(0.88,0.89,0.88) : vec3(0.03,0.15,0.55);"));Rt("Glaciere")&&Y.remove(bm);Rs.visible=bm.visible=!1;var d_=new bl;function Mm(n,e){let t=new Fe({color:e,roughness:.6});return d_.load(n,i=>{i.colorSpace=Xt,t.map=i,t.color.set(16777215),t.needsUpdate=!0}),t}var lw=Mm("assets/ui/cube_wrap.webp",14694699),cw=Mm("assets/ui/mayo_sachet.webp",16117712);for(let[n,e,t]of[[Jd,$l,7],[_o,new Fe({color:855312,roughness:.32}),8]])if(Rt("Sachet")){n.material=new Mi({visible:!1}),n.castShadow=!1;for(let i=0;i<t;i++){let s=ct("Torchon",[.175+i%3*.008,.012,.135,0],e);s.position.set(n.position.x+Math.sin(i*3)*.008,Ot+.002+i*.0065,n.position.z+Math.cos(i*5)*.007),s.rotation.y=Math.sin(i*7)*.16,s.castShadow=!1,Y.add(s)}}var Kd=ze(.24,.02,.18,14211288,ue.x+1.1,Ot,ue.z-.25),f_=[];for(let n=0;n<14;n++){let e=new oe(new dt(.035,.006,.065),cw);e.position.set(ue.x+1.02+n%4*.05+Math.sin(n*7)*.01,Ot+.025+Math.floor(n/4)*.007,ue.z-.31+Math.floor(n/4%2)*.06+Math.cos(n*3)*.02),e.rotation.y=Math.sin(n*5)*.8,Y.add(e),f_.push(e)}var Uo=ze(.16,.07,.12,0,ue.x+1.45,Ot,ue.z-.25);Uo.material=Mm("assets/ui/cube_wrap.webp",15909424);var j0=[];for(let n=0;n<12;n++){let e=new oe(new dt(.03,.03,.03),lw);e.position.set(ue.x+1.395+n%4*.035,Ot+.085+Math.floor(n/8)*.03,ue.z-.285+Math.floor(n/4%2)*.04),e.rotation.y=Math.sin(n*3)*.3,Y.add(e),j0.push(e)}Qe(ze(1.3,.85,.7,9067058,-2.55,0,2.9,{solid:!0}),"Poste",null,Rt("Poste")&&ui);Qe(ze(.42,.09,.42,14267002,-2.55,.85,2.85),"Billot",null,Rt("Billot")&&Qv);var Qd=nd();Qd.rotation.set(Math.PI/2,0,.5);Qd.position.set(-2.32,.952,2.73);Y.add(Qd);var os=ct("Thon_C",[.2,.09,.11,-.045],oo);os.position.set(-2.55,.985,2.86);os.rotation.y=.2;os.visible=!1;Y.add(os);var vr=p0();vr.position.set(-2.55,.985,2.84);vr.rotation.set(1.42,.25,0,"YXZ");vr.visible=!1;Y.add(vr);var p_=[];jd(.44,.15,.4,12597547,-3,.85,2.92,!1);for(let n=0;n<6;n++){let e=ct("Thon_"+"ABC"[n%3],[.15,.085,.095,-.04],oo);e.position.set(-3+[-.07,.07,0,-.05,.06,0][n],.915+(n>2?.055:0),2.92+[-.05,-.04,.06,.03,.02,-.03][n]),e.rotation.y=n*1.3,Y.add(e),p_.push(e)}{jd(.4,.13,.38,15921898,-2.09,.85,2.96,!1);let n=Qe(on(.15,.15,.06,ed,-2.09,.885,2.96),"Attieke",[.31,.075,.3,-.03]);n.castShadow=!1;let e=Qe(on(.07,.05,.05,4165466,-2.3,.85,3.13),"Bol"),t=Qe(on(.055,.055,.02,ed,-2.3,.88,3.13),"Attieke",[.11,.03,.11,-.01]);e.castShadow=t.castShadow=!1,Qe(ze(.27,.25,.27,is(1909808),-1.72,0,3.05),"Seau");for(let i=0;i<4;i++){let s=ct("Thon_A",[.09,.03,.06,0],oo);s.position.set(-1.72+Math.sin(i*2)*.05,.18+i*.012,3.05+Math.cos(i*2)*.05),s.rotation.set(i,i*2,0),Y.add(s)}}var m_=on(.17,.17,.55,15909424,-3.15,0,3.6,{solid:!0});Qe(m_,"Bidon",[.36,.55,.26,-.275],Rt("Bidon")&&o0);Qe(on(.16,.16,.45,3112912,-2.9,0,.6,{solid:!0}),"Gaz",[.34,.6,.34,-.225]);var Is=Qe(on(.32,.26,.32,3815994,-2.9,.45,.6),"Wok",[.72,.2,.72,-.03],Rt("Wok")&&Xv),uw=new Fe({color:12089628,roughness:.08,metalness:.2});on(.3,.3,.02,uw,-2.9,.74,.6);var ia=[0,1].map(n=>{let e=ct("Thon_"+"AB"[n],[.15,.085,.1,-.045],c0);return e.position.set(-2.98+n*.17,.62,.55+n*.1),e.visible=!1,Y.add(e),e}),pi=[],g_=[-1.6,1.4,-.1];for(let n of g_){let e=n!==-.1,t={x:n,enabled:e,mesh:ze(1.2,.72,.7,10119738,n,0,-2.8,{solid:e}),dirty:!1,seats:[n-.3,n+.3].map(i=>({x:i,taken:null})),parts:[]};t.parts.push(t.mesh,ze(1.2,.42,.28,8014374,n,0,-2.15,{solid:e}),ze(1.2,.42,.28,8014374,n,0,-3.5,{solid:e})),t.parts.slice(0,3).forEach((i,s)=>Qe(i,s?"Banc":"Table",null,Rt("Table")&&ui)),pi.push(t)}var x_=Qe(ze(1.5,.6,.6,9067058,2.6,0,3,{solid:!0}),"Table_Eau",null,Rt("Table_Eau")&&ui),v_=Qe(on(.35,.28,.21,is(8006172),2.24,.6,3),"Bassine"),y_=Qe(on(.35,.28,.21,is(2060213),2.96,.6,3),"Bassine"),wn=sd(.305,11128020,.5),ls=sd(.305,9425124,0);wn.position.set(2.24,.765,3);ls.position.set(2.96,.765,3);Y.add(wn,ls);var hw=Qe(ze(.4,.6,.4,9067058,1.62,0,3.02,{solid:!0}),"Table_Eau",null,Rt("Table_Eau")&&ui),__=Ce({color:16777215,roughness:.4},"float a = nn(vB*45.0), b = nn(vB*110.0), r = length(vB.xz); vec3 c = vec3(0.028,0.21,0.63); if (a > 0.52 && r < 0.10) c = mix(vec3(0.55,0.24,0.03), vec3(0.88,0.80,0.58), step(0.55,b)); diffuseColor.rgb = c;"),b_=[];for(let n=0;n<14;n++){let e=Qe(new oe(new un(.12,.1,.022,24),__),"Assiette",[.25,.028,.25,0]);e.position.set(1.62+Math.sin(n*2.7)*.014,.6+n*.026,3.02+Math.cos(n*1.9)*.014),e.rotation.set(Math.sin(n*3)*.04,n*1.3,Math.cos(n*2)*.04),e.castShadow=!0,e.visible=!1,Y.add(e),b_.push(e)}var M_=[];for(let n=0;n<5;n++){let e=Qe(new oe(new un(.12,.1,.022,24),__),"Assiette",[.25,.03,.25,-.011]);e.position.set(2.24+Math.sin(n*2.2)*.1,.755+n*.012,3+Math.cos(n*2.2)*.09),e.rotation.set(.5+Math.sin(n)*.25,n,.3),e.castShadow=!0,Y.add(e),M_.push(e)}var Bo=ql();Bo.position.set(2.6,.625,2.76);Bo.rotation.y=.4;Y.add(Bo);var ef=ct("Savon",[.085,.045,.055,0],Ce({color:16777215,roughness:.45},"diffuseColor.rgb = vec3(0.72,0.60,0.34) * (0.86 + 0.2*nn(vB*60.0));"));ef.position.set(2.6,.6,2.9);ef.rotation.y=.3;Y.add(ef);var tf=Qe(ze(.46,.6,.46,is(2831424),3.18,0,1.55,{solid:!0}),"Poubelle"),S0=Qe(on(.18,.18,.05,Ce({color:16777215,roughness:1},"float a = nn(vB*30.0), b = nn(vB*65.0); diffuseColor.rgb = b > 0.62 ? vec3(0.85,0.82,0.74) : mix(vec3(0.16,0.09,0.04), vec3(0.36,0.30,0.10), a);"),3.18,.2,1.55),"Attieke",[.36,.13,.36,-.04]),nf=Qe(ze(.8,1.05,.8,is(3112250),4.6,0,6.6,{solid:!0}),"Poubelle"),Co=[-3.05,-2.5].map(n=>{let e=on(.27,.27,.85,3104688,n,0,-3.6,{solid:!0});return e.userData.water=on(.25,.25,.02,8370392,n,.85,-3.6),Qe(e,"Barrique"),e.userData.level=.6,e}),wr=[];for(let n of g_){let e=pi.find(s=>s.x===n),t=on(.06,.075,.24,new Fe({color:16748464,transparent:!0,opacity:.55,roughness:.3}),n,.72,-2.8),i=new oe(new un(.05,.065,1,14),new Fe({color:10474464,transparent:!0,opacity:.8}));t.add(i),Qe(t,"Pichet",[.19,.24,.16,-.12]),t.userData={kind:"carafe",icon:"\u{1F4A7}",name:"Carafe",h:.24,level:1,water:i,home:t.position.clone(),table:n},wr.push(t),e.parts.push(t);for(let s of[-.3,.3])e.parts.push(Qe(on(.04,.032,.09,new Fe({color:s<0?3112888:14197532,roughness:.4,side:bt}),n+s,.72,-2.75),"Gobelet",[.084,.092,.083,-.045]));e.enabled||e.parts.forEach(s=>{s.visible=!1})}var hc={closed:new Fe({map:lc("FERM\xC9",{bg:"#c0392b",fg:"#fff",font:"bold 120px sans-serif"})}),open:new Fe({map:lc("OUVERT",{bg:"#27ae60",fg:"#fff",font:"bold 120px sans-serif"})})},Ns=new oe(new dt(.7,.35,.03),hc.closed);Ns.position.set(zt/2-.1,1.3,hn+.08);Ns.castShadow=!0;Y.add(Ns);var c={min:zi,garnis:3,second:[],trempe:0,pelle:0,ordures:0,emp:{},kg:{Atti\u00E9k\u00E9:.5,Oignons:.3,Tomates:.3,Huile:0,Piment:.25},cubes:14,mayoSachets:8,gas:3.2,potOil:1.2,hier:0,tut:{binned:0,washed:0},level:1,fidelity:0,stolenFish:0,stolenCubes:0,caught:0,up:{},waterSachets:0,bottles:0,day:1,cash:0,waveIn:0,lostWave:0,waveLog:[],dayStarted:!1,epargne:0,poche:0,complaints:0,money:5e3,recette:0,served:0,angry:0,open:!1,carrying:null,stock:{Atti\u00E9k\u00E9:0,Oignons:0,Tomates:0,Huile:0,Thon:0}},ae=n=>document.getElementById(n);function St(){if(ae("money").textContent=Z0(c.money),ae("state").textContent=c.open?"Ouvert":"Ferm\xE9",ae("stateAct").textContent=c.open?"Fermer":"Ouvrir",ae("stateBox").classList.toggle("on",c.open),ae("lvl").textContent=c.level,ae("titre").textContent=Sm(),ae("carry").style.display=c.carrying?"":"none",c.carrying&&["plate","sachet"].includes(c.carrying.userData.kind))ae("carry").className="ord plat",ae("carry").innerHTML=Uw(c.carrying.userData);else if(c.carrying){let t=c.carrying.userData;ae("carry").className="",ae("carry").textContent=`${t.name==="Thon"?`Carton de ${Oo("Thon",t.qty)}`:`${t.name}${t.unit?`, ${t.qty} ${t.unit}`:""}`}${t.gate?" : g\xE2t\xE9, \xE0 jeter dans la grande poubelle":""}`}let n=typeof Ry=="function"?Ry():6;ae("plates").textContent=`${n}`,ae("platesBox").classList.toggle("low",n===0),ae("pelleBox").style.display=c.pelle?"":"none",ae("pelle").textContent=`${c.pelle}/4`,ae("day").textContent=`Jour ${c.day}`,ae("heure").textContent=Ys(c.min);let e=sf();ae("goalA").textContent=`${c.served}/${e.served} servis`,ae("goalA").className=c.served>=e.served?"ok":"",ae("goalB").textContent=`${Math.round(c.recette).toLocaleString("fr-FR")}/${Z0(e.recette)}`,ae("goalB").className=c.recette>=e.recette?"ok":"",ae("goalC").textContent=c.angry?`${c.angry} f\xE2ch\xE9${c.angry>1?"s":""} sur ${e.angry}`:"",ae("goalC").className=c.angry>e.angry?"non":"",ae("goalBar").style.width=`${Math.min(100,(Math.min(1,c.served/e.served)+Math.min(1,c.recette/e.recette))*50)}%`}var sf=()=>({served:6+Math.round(1.6*(c.level-1)),recette:2e3+800*(c.level-1),angry:4+Math.floor(c.level/4)}),S_=()=>{let n=sf();return c.served>=n.served&&c.recette>=n.recette&&c.angry<=n.angry},Z0=n=>`${n.toLocaleString("fr-FR")} F`,by=Xs.STATUTS,Sm=(n=c.level)=>by[Math.min(by.length,n)-1],J0=0,ta=[],dw=new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"),fw=n=>n.replace(dw,"").replace(/\s+/g," ").trim(),pw={"\u{1F37D}":"shop/assiettes","\u{1F41F}":"ui/fish","\u{1F9FD}":"market/savon","\u{1FAA3}":"market/seau","\u{1F4F1}":"ui/phone","\u{1F4A7}":"market/eau","\u{1F9C2}":"ui/cube_wrap","\u{1F35A}":"market/attieke","\u{1F6E2}":"market/bidon","\u{1FAD7}":"market/huile","\u{1F525}":"market/gaz","\u2600":"ui/day","\u{1F4E6}":"ui/market","\u{1F6FA}":"ui/market","\u{1F9F9}":"market/balai","\u{1F9C5}":"market/oignon","\u{1F345}":"market/tomate","\u{1F336}":"market/piment","\u{1F95A}":"market/oeufs","\u{1F393}":"ui/goal","\u{1F389}":"ui/level","\u2B50":"ui/level","\u{1F4B0}":"ui/money","\u{1F4B5}":"market/billets","\u{1FAA7}":"ui/open","\u{1F6CD}":"ui/sachet_noir","\u{1F5D1}":"ui/poubelle","\u{1F327}":"ui/pluie","\u2614":"ui/pluie","\u{1F381}":"ui/cadeau","\u{1F49B}":"ui/pieces","\u{1F55B}":"ui/horloge","\u{1F306}":"ui/horloge","\u{1F4F2}":"ui/mobilemoney","\u{1F975}":"market/eau","\u{1F64B}":"shop/assiettes","\u{1F4A6}":"market/seau","\u2728":"market/savon","\u{1F440}":"ui/fish","\u{1F468}":"ui/staff","\u{1F6E0}":"ui/shop","\u{1F4CA}":"ui/accounts","\u2744":"market/eau","\u26BD":"ui/ballon","\u{1F3CD}":"ui/moto","\u{1F4AA}":"ui/staff","\u{1F922}":"ui/fish","\u{1F98A}":"ui/mobilemoney","\u{1F605}":"market/billets","\u{1F622}":"market/oignon","\u{1F4C8}":"ui/level","\u{1F964}":"market/eau","\u{1F3EA}":"ui/shop","\u{1F477}":"ui/staff","\u{1F64F}":"ui/staff","\u{1F9FE}":"ui/receipt","\u{1F319}":"ui/closed","\u{1F9CA}":"shop/congel","\u{1F4FA}":"shop/tele"};function te(n,e=2.2){let t=[...n.matchAll(new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"))].map(h=>h[0]),i=t.map(h=>pw[h.replace(/\uFE0F/g,"")]).find(Boolean)||(/[+]\s?\d.*F/.test(n)?"market/billets":""),s=n;t.forEach(h=>{s=s.replace(h,"")}),s=s.replace(/\s+/g," ").trim();let r=/[+]\s?\d/.test(s)?"gain":/😠|😤|🤢|🦊|🚨/.test(n)?"mal":s.includes("\xAB")?"dit":"",a=ta.find(h=>h.t===s);if(a){a.reste=Math.max(a.reste,e+.6);return}let o=document.createElement("div");o.className=`notif ${r}`;let l=document.createElement("i"),u=document.createElement("span");for(i&&(l.innerHTML=`<img src="assets/${i}.webp" alt="">`),u.textContent=s,i&&o.append(l),o.append(u),ae("toast").prepend(o),ta.unshift({el:o,t:s,reste:e+.6});ta.length>(_r.matches?document.body.classList.contains("cmd")?1:2:3);)ta.pop().el.remove();J0=e}function mw(n){J0>0&&(J0-=n);for(let e of[...ta])e.reste-=n,e.reste<.3&&e.el.classList.add("fin"),e.reste<=0&&(e.el.remove(),ta.splice(ta.indexOf(e),1))}var di=new D(.4,0,6.3),E_=-60,Ri=new We,K0=[];Ri.position.copy(di);Y.add(Ri);var Q0={x0:di.x-1.7,x1:di.x+.7,z0:di.z-.55,z1:di.z+.55};{let n=rt(6965802),e={parent:Ri};if(Rt("Charrette")){let t=Ce({color:16777215,roughness:.95},"float g = nn(vec3(vB.x*4.0, vB.y*40.0, vB.z*40.0)), a = nn(vB*5.0); vec3 c = mix(vec3(0.20,0.105,0.045), vec3(0.47,0.30,0.155), g); c = mix(c, vec3(0.05,0.17,0.30), 0.75*smoothstep(0.52,0.60,a)*step(0.06,vB.y)); diffuseColor.rgb = c * (0.75 + 0.35*nn(vB*70.0));"),i=ct("Charrette",[1.33,.41,.91,.44],t),s=ct("Brancard",[1.42,.05,.8,0],Ce({color:9211794,roughness:.5,metalness:.5},"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.10,0.04), smoothstep(0.45,0.7,nn(vB*26.0)));"));s.position.set(-1.25,.72,0),s.rotation.z=.03,Ri.add(i,s);for(let r of[-.52,.52]){let a=new oe(ws("Roue"),Jh);a.scale.set(.98,.98,.55),a.position.set(0,.31,r),a.castShadow=!0,a.userData.z=!0,Ri.add(a),K0.push(a)}ze(.06,.06,1,5593180,0,.29,0,e);for(let r of[-.36,.36])ze(.08,.14,.06,5593180,0,.33,r,e)}else{ze(1.3,.05,.85,n,0,.45,0,e),ze(1.3,.35,.04,n,0,.5,-.42,e),ze(1.3,.35,.04,n,0,.5,.42,e),ze(.04,.35,.85,n,.63,.5,0,e),ze(.04,.35,.85,n,-.63,.5,0,e);for(let t of[-.5,.5]){let i=new oe(new un(.3,.3,.1,20),rt(1710618));i.rotation.x=Math.PI/2,i.position.set(0,.3,t),i.castShadow=!0,Ri.add(i),K0.push(i),ze(1.1,.04,.04,9079434,-1.1,.75,t*.75,e)}}jn.push(Q0)}var aa={Atti\u00E9k\u00E9:{make:ey,h:.28,zone:"comptoir",ry:Math.PI/2},Oignons:{make:ty,h:.38,zone:"comptoir"},Tomates:{make:iy,h:.32,zone:"comptoir"},Piment:{make:ny,h:.29,zone:"comptoir"},Huile:{make:()=>gw(),h:.42,zone:"huile"},Thon:{make:sy,h:.21,zone:"poisson"}};function gw(){let n=new We;if(Rt("Bidon"))return n.add(Qe(new oe,"Bidon",[.28,.42,.2,-.2],o0)),n;let e=new oe(new dt(.28,.38,.18),rt(15909424,.5));n.add(e);let t=new oe(new un(.035,.035,.05,10),rt(12597547));t.position.set(.08,.21,0),n.add(t);let i=new oe(new yl(.05,.012,6,12,Math.PI),rt(15909424));return i.position.set(-.05,.19,0),n.add(i),n}var rf={Thon:"thons",Atti\u00E9k\u00E9:"kg",Oignons:"kg",Tomates:"kg",Piment:"kg",Huile:"L"},wc={Thon:4,Atti\u00E9k\u00E9:5,Oignons:1,Tomates:1,Piment:.25,Huile:1},Oo=(n,e)=>n==="Thon"?`${e} thon${e>1?"s":""}`:`${n} ${e} ${rf[n]}`;function em(n,e,t){let i=aa[n],s=i.make();s.traverse(o=>{o.castShadow=o.receiveShadow=!0});let r=t||wc[n],a=n==="Thon"?1:Math.min(1.25,Math.max(.72,Math.cbrt(r/({Atti\u00E9k\u00E9:5,Huile:3,Piment:.6}[n]||2.4))));return s.scale.setScalar(a),s.position.copy(e).add(new D(0,i.h*a/2,0)),n==="Thon"&&td(s,r),s.userData={name:n,sc:a,h:i.h*a,qty:r,unit:rf[n],mouille:0},Y.add(s),le.push({obj:s,label:()=>s.userData.gate?`Ramasser : ${n} g\xE2t\xE9`:`Prendre : ${Oo(n,s.userData.qty)}${s.userData.mouille>.3?" (mouill\xE9)":s.userData.nuits?" (\xE0 cuire aujourd'hui)":""}`,action:()=>vw(s),canUse:()=>!c.carrying&&!(Ut.has(s)&&Wi.state!=="here")}),Ut.add(s),s}var Cn={comptoir:{label:"Ranger sous le comptoir",box:[ue.x+.3,.3,ue.z+.1,ue.w-.6,.6,.7],slots:[-1.45,-1.04,-.63,-.22,.19,.6,1.01,1.42].map(n=>new D(ue.x+n,Rt("Comptoir")?.115:0,ue.z-.02))},huile:{label:"Ranger l'huile",box:[-3.1,.3,1.5,.5,.6,.6],slots:[-.18,.18].map(n=>new D(-3.1,0,1.5+n))},poisson:{label:"Poser le carton de thon",box:[-2.55,.62,2.9,1.3,.9,.72],slots:[new D(-2.26,.225,2.9),new D(-2.84,.225,2.9)]}},Mr=new Map;for(let[n,e]of Object.entries(Cn)){e.items=e.slots.map(()=>null);let[t,i,s,r,a,o]=e.box,l=new oe(new dt(r,a,o),new Mi({visible:!1}));l.position.set(t,i,s),Y.add(l),le.push({obj:l,label:()=>e.label,action:()=>Em(n),canUse:()=>{var u;return c.carrying&&!c.carrying.userData.gate&&((u=aa[c.carrying.userData.name])==null?void 0:u.zone)===n&&e.items.includes(null)}}),le.push({obj:l,label:()=>"Plus de place ici",action:()=>te(n==="huile"?"\u{1F6E2}\uFE0F C'est plein ici : verse le bidon dans le faitout.":"\u{1F4E6} C'est plein. Pose le sac au sec, il servira quand une place se lib\xE8re.",3),canUse:()=>{var u;return c.carrying&&((u=aa[c.carrying.userData.name])==null?void 0:u.zone)===n&&!e.items.includes(null)}})}var My=n=>new D(di.x-.42+n%3*.42,.48+Math.floor(n/6)*.42,di.z-.18+Math.floor(n%6/3)*.36),Ut=new Set,Ls=new Set;function af(n){let e=new Set([...Ut].map(i=>i.userData.place)),t=0;for(let i of n){for(;e.has(t);)t++;e.add(t);let s=typeof i=="string"?em(i,My(t)):em(i.name,My(t),i.qty);s.userData.place=t}}var Sy=["Thon","Tomates","Oignons","Piment","Atti\xE9k\xE9","Huile"],xw=n=>n.slice().sort((e,t)=>Sy.indexOf(e.name)-Sy.indexOf(t.name));af(["Tomates","Thon","Oignons","Atti\xE9k\xE9","Huile"]);function vw(n){c.carrying=n;let e=Mr.get(n);e&&(Cn[e.zone].items[e.i]=null,Mr.delete(n),c.stock[n.userData.name]--,n.userData.name in c.kg&&(c.kg[n.userData.name]=Math.max(0,c.kg[n.userData.name]-(n.userData.qty||0)))),Ut.delete(n),Ls.delete(n),Je.add(n),n.scale.setScalar(n.userData.sc*.5),n.position.set(.2,-.33,-.66),n.rotation.set(.15,n.userData.name==="Atti\xE9k\xE9"?.5:-.3,0),St()}function Em(n){let e=c.carrying,t=Cn[n],i=t.items.indexOf(null);if(Je.remove(e),Y.add(e),e.position.copy(t.slots[i]).add(new D(0,e.userData.h/2,0)),e.scale.setScalar(e.userData.sc),e.rotation.set(0,(aa[e.userData.name].ry||0)+Math.random()*.2-.1,0),t.items[i]=e,Mr.set(e,{zone:n,i}),e.userData.mouille){let s=+(e.userData.qty*Math.max(0,e.userData.mouille-vm)*.6).toFixed(e.userData.name==="Thon"?0:1);e.userData.qty=+(e.userData.qty-s).toFixed(2),e.userData.name==="Thon"&&td(e,e.userData.qty),e.userData.mouille=0,Wd(e),s>0&&te(`\u{1F4A7} ${be("SAC_MOUILLE")} \u2212${s} ${rf[e.userData.name]}`,3.5)}c.carrying=null,c.stock[e.userData.name]=(c.stock[e.userData.name]||0)+1,e.userData.name in c.kg&&(c.kg[e.userData.name]+=e.userData.qty||0),te(`Rang\xE9 : ${e.userData.name} \u2714`),St()}function T_(){let n=c.carrying;if(n.userData.kind){Bw(n);return}Je.remove(n),Y.add(n),n.scale.setScalar(n.userData.sc||1);let e=new D;Je.getWorldDirection(e),e.y=0,e.normalize(),n.position.set(re.x+e.x*.8,n.userData.h/2,re.z+e.z*.8),n.rotation.set(0,Math.atan2(e.x,e.z),0),Ls.add(n),c.carrying=null,St()}function Tm(n=!c.open){if(n&&c.dayStarted&&c.min>=Yl-5){te("\u{1F319} Il est tard. T\xE9l\xE9phone \u2192 Comptes, puis va dormir.",3);return}if(c.open=n,Ns.material=n?hc.open:hc.closed,po=1,$e(n?"level":"pop"),n){if(vo=3,!c.dayStarted){let e=hd(c.day,c.level).mot;e&&setTimeout(()=>te(`\u{1F4C8} ${e}`,5),1800)}c.dayStarted=!0,te(`\u{1FAA7} ${Ps} est ouvert !`)}else te(it.length?"\u{1FAA7} Ferm\xE9. Sers les derniers clients, puis fais les comptes.":"\u{1FAA7} Ferm\xE9.");St()}var po=0,wm=new oe(new dt(.75,.75,.4),new Mi({visible:!1}));wm.position.copy(Ns.position);Y.add(wm);for(let n of[Ns,wm])le.push({obj:n,label:()=>c.open?"Fermer la boutique":"Ouvrir la boutique",action:()=>Tm(),canUse:()=>!c.carrying||!c.open});ae("stateBox").addEventListener("pointerdown",n=>{n.stopPropagation(),$e("tap"),Tm()});le.push({obj:Is,label:()=>`Remplir le faitout (${Math.round(c.potOil/cs*100)} %) \xB7 r\xE9serve ${c.kg.Huile.toFixed(1)} L`,action:()=>{let n=Math.min(cs-c.potOil,c.kg.Huile);if(n<=0){te("Plus d'huile en r\xE9serve : commande au March\xE9 \u{1F4F1}");return}uf("Huile",n),c.potOil+=n,Fo(),te(`Faitout rempli \u{1F6E2}\uFE0F (+${n.toFixed(1)} L)`)},canUse:()=>!c.carrying&&c.potOil<cs*.85});le.push({obj:Is,label:()=>`Verser l'huile dans le faitout (${Math.round(c.potOil/cs*100)} %)`,action:()=>{let n=c.carrying,e=Math.min(cs-c.potOil,n.userData.qty);c.potOil+=e,n.userData.qty=+(n.userData.qty-e).toFixed(2),Fo(),n.userData.qty<.05&&(Je.remove(n),c.carrying=null,le.splice(le.findIndex(t=>t.obj===n),1)),te(`Faitout rempli \u{1F6E2}\uFE0F (+${e.toFixed(1)} L)${c.carrying?`, il reste ${n.userData.qty} L dans le bidon`:""}`),St()},canUse:()=>{var n;return((n=c.carrying)==null?void 0:n.userData.name)==="Huile"&&!c.carrying.userData.kind&&!c.carrying.userData.gate&&c.potOil<cs-.05}});le.push({obj:Is,label:()=>"Poste friture",action:()=>te(at?"C'est l'apprenti qui grille \u{1F525}":"Pas d'apprenti\u2026 personne pour griller !"),canUse:()=>!c.carrying});le.push({obj:m_,label:()=>`R\xE9serve d'huile : ${c.kg.Huile.toFixed(1)} L`,action:()=>te("Pour remplir le faitout, vise le faitout les mains vides \u{1F6E2}\uFE0F"),canUse:()=>!c.carrying});ri.forEach((n,e)=>le.push({obj:n,label:()=>`Bac \xE0 ${Tn[e]} F (${Pt[e].length} morceaux)`,action:()=>te(Pt[e].length?"Prends d'abord une assiette \u{1F37D}\uFE0F":"Bac vide : prends le poisson grill\xE9 dans la passoire"),canUse:()=>!c.carrying&&!Pt[e].length}));var re={x:.2,z:.2,yaw:Math.PI,pitch:-.35,r:.28,eye:1.62,speed:2.8},Po={x:0,y:0},ki={};function yw(){let n=zt/2-.2-re.r;re.dehors&&Math.abs(re.x)>n&&(re.z=Math.max(lt/2+re.r,re.z));let e=re.dehors?11:n;re.x=Math.max(-e,Math.min(e,re.x)),re.z=Math.max(-lt/2+.15+re.r,Math.min(gi-.3,re.z));for(let t of jn){let i=Math.max(t.x0,Math.min(t.x1,re.x)),s=Math.max(t.z0,Math.min(t.z1,re.z)),r=re.x-i,a=re.z-s,o=r*r+a*a;if(o<re.r*re.r){let l=Math.sqrt(o)||1e-4;re.x=i+r/l*re.r,re.z=s+a/l*re.r}}re.dehors=re.z>lt/2}var Ks=ae("joy"),_d=ae("joyBase"),Ld=ae("joyKnob"),Dd=null,Jl={x:0,y:0};Ks.addEventListener("pointerdown",n=>{Dd=n.pointerId,Ks.setPointerCapture(n.pointerId),Jl={x:n.clientX,y:n.clientY},_d.style.display=Ld.style.display="block",_d.style.left=`${n.clientX-60}px`,_d.style.top=`${n.clientY-60-Ks.getBoundingClientRect().top}px`,w_(n)});function w_(n){let e=n.clientX-Jl.x,t=n.clientY-Jl.y,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),Po.x=e/s,Po.y=t/s,Ld.style.left=`${Jl.x+e-27}px`,Ld.style.top=`${Jl.y+t-27-Ks.getBoundingClientRect().top}px`}Ks.addEventListener("pointermove",n=>{n.pointerId===Dd&&w_(n)});var A_=n=>{n.pointerId===Dd&&(Dd=null,Po.x=Po.y=0,_d.style.display=Ld.style.display="none")};Ks.addEventListener("pointerup",A_);Ks.addEventListener("pointercancel",A_);var tm=null,R_=n=>{tm={id:n.pointerId,x:n.clientX,y:n.clientY,t:performance.now()}},C_=n=>{let e=tm;tm=null,e&&e.id===n.pointerId&&performance.now()-e.t<300&&Math.hypot(n.clientX-e.x,n.clientY-e.y)<10&&Tw(n.clientX,n.clientY)};Ks.addEventListener("pointerdown",R_);Ks.addEventListener("pointerup",C_);var oa=ae("look");oa.addEventListener("pointerdown",R_);oa.addEventListener("pointerup",C_);var Nd=null,bd=null;oa.addEventListener("pointerdown",n=>{Nd=n.pointerId,oa.setPointerCapture(n.pointerId),bd={x:n.clientX,y:n.clientY}});oa.addEventListener("pointermove",n=>{if(n.pointerId!==Nd)return;let e=n.pointerType==="touch"?.007:.004;re.yaw-=(n.clientX-bd.x)*e,re.pitch=Math.max(-1.3,Math.min(1.2,re.pitch-(n.clientY-bd.y)*e)),bd={x:n.clientX,y:n.clientY}});var P_=n=>{n.pointerId===Nd&&(Nd=null)};oa.addEventListener("pointerup",P_);oa.addEventListener("pointercancel",P_);window.addEventListener("keydown",n=>{ki[n.key.toLowerCase()]=!0,n.key.toLowerCase()==="e"&&(!$n&&Sr(c.carrying)?N_():Am()),n.key.toLowerCase()==="r"&&Cm()});window.addEventListener("keyup",n=>{ki[n.key.toLowerCase()]=!1});var nm=new Hr;nm.far=2.6;var E0=new D,Ey=new D;function _w(){let n=null,e=.26;Je.getWorldDirection(Ey);for(let t of[...Ut,...Ls]){if(t.getWorldPosition(E0).sub(Je.position),E0.length()>2.9)continue;let i=Ey.angleTo(E0);i<e&&(e=i,n=t)}return n&&le.find(t=>t.obj===n&&t.canUse())}var bw=()=>!0,$n=null,ho=null,Ty=0,wy=0,Md="",Mw=new ke,Sw=[[-.05,0],[.05,0],[0,-.09],[0,.09]];function im(n,e){nm.setFromCamera(Mw.set(n,e),Je);let t="",i=le.filter(r=>bw(r)&&r.obj!==c.carrying&&r.obj.visible!==!1),s=[...new Set(i.map(r=>r.obj))];for(let r of nm.intersectObjects(s,!0)){let a=r.object;for(;a&&!s.includes(a);)a=a.parent;if(!a)continue;let o=i.find(l=>l.obj===a&&l.canUse());if(o)return{it:o};t||=Ew(a)}return{pourquoi:t}}function Ew(n){var s;let e=(s=c.carrying)==null?void 0:s.userData,t=I_();return ri.includes(n)||[ha,Tc,Uo,Kd,Is,_o].includes(n)?e?t?e.tied?"Sachet attach\xE9 : donne-le au client":ri.includes(n)?e.fish?"Il y a d\xE9j\xE0 un poisson":"Bac vide : range du poisson grill\xE9":n===_o&&e.kind==="plate"?"Le sachet noir, c'est pour emporter":(n===_o||n===Is)&&!e.fish?"Mets d'abord le poisson":n===Is?e.oil?"L'huile est d\xE9j\xE0 vers\xE9e":"Plus d'huile : remplis le faitout":"":"Pose d'abord ce que tu tiens":"Prends d'abord une assiette ou un sachet":(n===da||n===Jd)&&e?t?"Tes mains sont pleines : sers d'abord":"Pose d'abord ce que tu tiens":it.some(r=>r.body===n&&r.mode==="wait")?e?"":"Pr\xE9pare sa commande d'abord":e&&!t?"Pose d'abord ce que tu tiens":""}var I_=()=>{var n;return["plate","sachet"].includes((n=c.carrying)==null?void 0:n.userData.kind)};function Tw(n,e){if(gt||mi.on||Ue.open||ae("start").style.display!=="none")return;let t=im(n/bn.w*2-1,1-e/bn.h*2);t.it?($e("tap"),t.it.action()):t.pourquoi&&te(t.pourquoi)}function L_(){if(ww(!gt&&!mi.on&&Sr(c.carrying)),gt||mi.on){$n=null,ae("act").style.display="none";return}let n=im(0,0);if($n=n.it||null,Md=$n?"":n.pourquoi||"",$n)ho=null;else{if(++wy%3===0){let t=im(...Sw[wy/3%4]);t.it&&(ho=t.it,Ty=performance.now()+500)}ho&&performance.now()<Ty&&le.includes(ho)&&ho.canUse()&&($n=ho)}!$n&&!c.carrying&&($n=_w()||null);let e=ae("act");if(e.classList.toggle("non",!$n&&!!Md&&(!c.carrying||!!c.carrying.userData.kind)),e.classList.contains("non"))e.textContent=Md,e.classList.add("long"),e.style.display="block",ae("target").textContent="";else if($n)e.textContent=fw($n.label()),e.classList.toggle("long",e.textContent.length>30),e.style.display="block",ae("target").textContent="";else if(c.carrying){let t=c.carrying.userData.kind,i=c.carrying.userData.refillOf?null:{plate:null,sachet:null,carafe:"Remettre la carafe",seau:"Vider le seau",dirty:"Poser les assiettes ici",ordures:null,fish:"Remettre dans la passoire"}[t]||(t?null:"Poser");e.textContent=i||"",e.style.display=i?"block":"none",ae("target").textContent=""}else e.style.display="none",ae("target").textContent=""}function Am(){gt||mi.on||($e("tap"),$n?$n.action():ae("act").classList.contains("non")?te(Md):c.carrying&&T_())}var Ay="",Sd=0,D_=n=>["fish","att","garni","oil","cube","mayo","egg","water","bottle"].some(e=>n.userData[e]);function ww(n){let e=c.carrying,t=n?D_(e)?performance.now()<Sd?"sur":"vide":"pose":"";t!==Ay&&(Ay=t,ae("pose").className=t,ae("pose").setAttribute("aria-label",t==="pose"?"Reposer":"Vider"))}function N_(){if(!(gt||mi.on||!Sr(c.carrying))){if($e("tap"),D_(c.carrying)&&performance.now()>=Sd){Sd=performance.now()+2200;return}Sd=0,T_()}}ae("pose").addEventListener("pointerdown",n=>{n.stopPropagation(),N_()});ae("swap").addEventListener("pointerdown",n=>{n.stopPropagation(),Cm()});ae("act").addEventListener("pointerdown",n=>{n.stopPropagation(),Am()});var Aw=Rt("Thon_A")?c0:rt(11887914,.6),Rw=0,fa=()=>Qe(new oe(new dt(.13,.05,.08),Aw),"Thon_"+"ABC"[Rw++%3],[.125,.082,.094,-.036]),Ud=[.78,.98,1.18,1.38],la=n=>{let e=0;for(;e<Ud.length&&n>=Ud[e];)e++;return e},Cw=n=>["tout petit","petit","moyen","gros","tr\xE8s gros"][la(n)],Pw=[1,2,2,2,1],T0=[[.62,.77],[.79,.97],[.99,1.17],[1.19,1.37],[1.39,1.6]];function Iw(){let n=Tn.map((r,a)=>Pt[a].length+jt.filter(o=>la(o)===a).length),e=Tn.map(r=>it.filter(a=>{var o;return a.mode==="wait"&&((o=a.order)==null?void 0:o.fish)===r}).length),t=Pw.map((r,a)=>r*Math.max(n[a]>=Qs?.004:.12,4.5-n[a])+3*Math.max(0,e[a]-n[a])),i=Math.random()*t.reduce((r,a)=>r+a,0),s=0;for(;s<4&&(i-=t[s])>0;)s++;return T0[s][0]+Math.random()*(T0[s][1]-T0[s][0])}function Io(n,e){n.scale.setScalar(.72+e*.45)}var Qs=6,Pt=Tn.map((n,e)=>[0,1,2].map(()=>e===0?.7:e===4?1.45:(Ud[e-1]+Ud[e])/2)),Lw=ri.map((n,e)=>{let t=[];for(let i=0;i<Qs;i++){let s=fa();s.position.set(n.position.x+[-.1,.09,-.08,.1,0,.02][i],Ot+[.09,.09,.09,.09,.145,.15][i],ue.z+.19+[-.065,-.07,.07,.06,-.03,.06][i]),s.rotation.set(0,(i*1.7+e)%3-1.5,i%3===2?.2:1.05+.3*Math.sin(i*5+e),"YXZ"),s.castShadow=!0,Y.add(s),t.push(s)}return t}),Bd=8,jt=[];Qe(ze(.66,.8,.52,8014374,-2.2,0,-.25,{solid:!0}),"Poste",null,Rt("Poste")&&ui);var Zs=jd(.62,.19,.54,2068302,-2.2,.8,-.25),Ac=[];for(let n=0;n<Bd;n++){let e=fa();e.position.set(-2.2+[-.12,.08,-.05,.13,0,-.1,.1,.01][n],.8+(n<4?.095:n<7?.155:.205),-.25+[-.07,-.09,.08,.06,0,.03,-.02,.02][n]),e.rotation.set(0,n*1.9%3-1.5,n%3===2?.2:1.1+.3*Math.sin(n*5),"YXZ"),e.castShadow=!0,Y.add(e),Ac.push(e)}function Rm(n,e=0){let t=la(n[e]),i=n.filter(s=>la(s)===t).slice(0,Qs);i.forEach(s=>n.splice(n.indexOf(s),1)),U_(i)}function U_(n){let e=Dw(n[0]);e.userData.lot=n,e.userData.name=`${n.length} morceau${n.length>1?"x":""}`,n.slice(1,4).forEach((t,i)=>{let s=fa();s.position.set([-.1,.1,0][i],[0,0,.06][i],[.03,.02,0][i]),s.rotation.y=i+1,e.add(s)}),Dt(),er(e),e.position.set(.1,-.3,-.5)}function Dw(n){let e=fa();return Io(e,n),e.userData={kind:"fish",icon:"\u{1F41F}",name:`Morceau ${Cw(n)}`,h:.05,size:n},e}var An=6;function Ry(){return An}var Nw=()=>(1+.035*Object.keys(c.up).length+(c.up.enseigne?.12:0)+(c.up.sono?.08:0)+(c.up.facade?.1:0)+Math.min(.3,.03*c.fidelity)+.06*(c.level-1))*M0(c.min)*(fi.rain>.5?.8:1)*(O_()?1.5:1),B_=()=>1+Object.keys(c.up).reduce((n,e)=>n+(vy[e]||0),0)-(dd(c.min)>.5&&!c.up.lampes?.12:0),O_=()=>!!c.up.tele&&c.level>=7&&c.day%3===0&&c.min>1140;function Dt(){Lw.forEach((n,e)=>n.forEach((t,i)=>{t.visible=i<Pt[e].length,t.visible&&Io(t,Pt[e][i])})),Ac.forEach((n,e)=>{n.visible=e<jt.length,n.visible&&Io(n,jt[e])});{let n=Math.min(1,.25+c.served*.05+(c.min-zi)/900);for(let e of[...ri,Zs])if(e.userData.passoire){let t=e===Zs?Math.min(1,n+.35):n;e.userData.passoire.userData.gras.value=t,e.userData.flaque.scale.set(.36*(.55+.45*t),1,.27*(.55+.45*t))}}da.children.forEach((n,e)=>{n.visible=e<An}),M_.forEach((n,e)=>{n.visible=e<c.trempe&&!document.body.classList.contains("lave")}),b_.forEach((n,e)=>{n.visible=e+5<c.trempe}),Qr.visible=c.garnis>0,Qr.userData.des&&(Qr.userData.des.count=Math.min(70,Math.round(c.garnis*9))),Qr.scale.y=.5+Math.min(1,c.garnis/8)*.8,Qr.position.y=Ot+.018+Math.min(1,c.garnis/8)*.03,typeof j0<"u"&&(j0.forEach((n,e)=>{n.visible=e<Math.ceil(c.cubes/3)}),f_.forEach((n,e)=>{n.visible=e<Math.ceil(c.mayoSachets/2)}))}Dt();function Uw(n){let e=[Bn(n.kind==="sachet"?"ui/sachet_garba":"shop/assiettes")];return n.fish&&e.push(Bn("ui/fish",n.fish)),n.gift&&e.push(Bn("ui/cadeau")),n.att&&e.push(Bn("market/attieke",n.att)),n.garni&&e.push(Bn("market/oignon")+Bn("market/tomate")),n.cube&&e.push(Bn("ui/cube_wrap",`\xD7${n.cube}`)),n.mayo&&e.push(Bn("ui/mayo_sachet",`\xD7${n.mayo}`)),n.egg&&e.push(Bn("market/oeufs",`\xD7${n.egg}`)),n.water&&e.push(Bn("market/eau",`\xD7${n.water}`)),n.bottle&&e.push(Bn("market/bidon",`\xD7${n.bottle}`)),n.oil&&e.push(Bn("market/huile")),n.tied&&(e[0]=Bn("ui/sachet_noir")),e.length>1?e.join(""):`${e[0]}<b>vide</b>`}function F_(n){let e=[];n.fish&&e.push(`\u{1F41F} ${n.fish}`),n.gift&&e.push("\u{1F381}"),n.att&&e.push(`atti\xE9k\xE9 ${n.att}`),n.garni&&e.push("\u{1F9C5}\u{1F345}"),n.cube&&e.push(`cube\xD7${n.cube}`),n.mayo&&e.push(`mayo\xD7${n.mayo}`),n.egg&&e.push(`\u0153uf\xD7${n.egg}`),n.water&&e.push(`eau\xD7${n.water}`),n.bottle&&e.push(`bidon\xD7${n.bottle}`),n.oil&&e.push("huile");let t=n.tied?"Sachet noir \u{1F6CD}\uFE0F":n.kind==="sachet"?"Sachet":"Assiette";return n.tied?`${t} : ${e.join(" \xB7 ")}`:e.length?`${t} : ${e.join(" \xB7 ")}`:`${t} vide`}function z_(n="plate"){let e=new We,t=n==="plate"?new oe(new un(.13,.1,.025,24),co):new oe(new un(.15,.12,.2,16,1,!0),new Fe({color:16777215,transparent:!0,opacity:.35,roughness:.15,side:bt}));n==="plate"?Qe(t,"Assiette",[.27,.032,.27,-.0125]):t.position.y=.09,e.add(t);let i=new oe(new un(.1,.1,.004,16),new Fe({color:14195242,transparent:!0,opacity:.7,roughness:.1}));i.position.y=.1,i.visible=!1,e.add(i);let s=new oe(new Qi(.16,14,10),rt(1118481,.35));s.scale.set(1,.9,.8),s.position.y=.1,s.visible=!1,e.add(s);let r=new oe(new Qi(.1,16,10,0,Math.PI*2,0,Math.PI/2),rt(15985362,.9));Qe(r,"Attieke",[.2,.085,.2,0],Rt("Attieke")&&Vl),r.position.y=.012,r.visible=!1,e.add(r);let a=fa();a.position.set(.02,.06,0),a.visible=!1,e.add(a);let o=id(26,.062,.016,9,.75);return o.position.set(-.012,.082,.012),o.visible=!1,e.add(o),e.userData={kind:n,icon:n==="plate"?"\u{1F37D}\uFE0F":"\u{1F6CD}\uFE0F",name:"",h:.03,fish:0,att:0,garni:!1,cube:0,mayo:0,egg:0,water:0,bottle:0,oil:!1,tied:!1,parts:{mound:r,fish:a,garni:o,oil:i,bag:s,disc:t}},e.userData.name=F_(e.userData),e.traverse(l=>{l.castShadow=!0}),e}function Pi(n){let e=n.userData;e.parts.mound.visible=e.att>0,e.parts.mound.scale.setScalar(.7+e.att/300),e.parts.fish.visible=e.fish>0,e.fish&&Io(e.parts.fish,e.fishSize),e.parts.garni.visible=e.garni&&!e.tied,e.parts.oil.visible=e.oil&&!e.tied,e.parts.bag.visible=e.tied;for(let t of["mound","fish","disc"])e.tied&&(e.parts[t].visible=!1);e.parts.gift&&(e.parts.gift.visible=!e.tied),e.name=F_(e),St()}var sm=()=>2+(c.up.plateau?2:0);function of(){c.second.forEach((n,e)=>{n.position.set(-.27+e*.03,-.36+e*.09,-.62-e*.03),n.rotation.set(.3,.4,0)}),ae("swap").style.display=c.second.length?"flex":"none",ae("swapN").textContent=c.second.length}function er(n){c.carrying&&c.carrying!==n&&c.second.unshift(c.carrying),c.carrying=n,Je.add(n),n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),of(),St()}function k_(n){c.carrying=n,n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),of(),St()}function si(){let n=c.carrying;return n.userData.kind==="seau"&&(Js.visible=!0),Je.remove(n),c.carrying=null,c.second.length?k_(c.second.shift()):(of(),St()),n}function Cm(){if(!c.second.length)return;let n=c.carrying,e=c.second.pop();c.second.unshift(n),k_(e),$e("tap")}var Pm=()=>!c.carrying||["plate","sachet"].includes(c.carrying.userData.kind)&&1+c.second.length<sm();function dc(n){let e=n.userData;(e.pileMeshes||=[]).forEach(t=>n.remove(t)),e.pileMeshes=[];for(let t=1;t<e.pile;t++){let i=new oe(e.parts.disc.geometry,e.parts.disc.material);i.position.set(Math.sin(t*3)*.012,-.034*t,0),i.rotation.y=t,n.add(i),e.pileMeshes.push(i)}e.name=e.pile>1?`${e.pile} assiettes sales`:"Assiette sale",St()}function Im(n){let e=n.userData;delete e.refillOf,Object.assign(e,{kind:"dirty",pile:1,icon:"\u{1F37D}\uFE0F",name:"Assiette sale"}),e.parts.garni.visible=e.parts.oil.visible=!1,e.parts.gift&&(e.parts.gift.visible=!1),e.parts.fish.scale.set(.5,.4,.3),e.parts.mound.scale.setScalar(.35)}function Cy(n){if(!n.fish||!n.fishSize)return"";jt.push(n.fishSize);for(let[e,t]of[["cube","cubes"],["mayo","mayoSachets"],["egg","eggs"],["water","waterSachets"],["bottle","bottles"]])c[t]=(c[t]||0)+(n[e]||0);return n.fish=0,Dt(),"\u{1F41F} Poisson remis dans la passoire, rien n'est perdu."}function Bw(n){if(n.userData.refillOf){te("Rapporte son assiette au client qui attend \u{1F64B}");return}if(n.userData.kind==="fish"){si(),jt.push(...n.userData.lot),Dt();return}if(n.userData.kind==="carafe"){si(),pb(n);return}if(n.userData.kind==="seau"){si(),te("Seau vid\xE9 par terre\u2026 \u{1F4A6}");return}if(n.userData.kind==="sachet"){si(),te(Cy(n.userData)||be("VIDER_ASSIETTE"),3);return}if(n.userData.kind==="ordures"){te("Va jeter le sac dans le grand bac vert de la rue \u{1F5D1}\uFE0F");return}if(n.userData.kind==="dirty"){let t=new D;Je.getWorldDirection(t),t.y=0,t.normalize(),H_(re.x+t.x*.6,.012,re.z+t.z*.6);return}let e=n.userData;if(e.fish||e.att||e.garni||e.oil){let t=Cy(e);Im(n),e.parts.fish.visible=e.parts.mound.visible=!1,Nm(1),te(t||be("VIDER_ASSIETTE"),3),St();return}si(),An++,Dt()}var ai=()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet")&&!c.carrying.userData.tied;le.push({obj:Jd,label:()=>"Prendre un sachet (\xE0 emporter)",action:()=>er(z_("sachet")),canUse:Pm});le.push({obj:Is,label:()=>"Verser l'huile du poisson",action:()=>{c.carrying.userData.oil=!0,c.potOil=Math.max(0,c.potOil-dm),Fo(),Pi(c.carrying)},canUse:()=>ai()&&!c.carrying.userData.oil&&c.carrying.userData.fish>0&&c.potOil>=dm});le.push({obj:_o,label:()=>"Attacher + sachet noir",action:()=>{c.carrying.userData.tied=!0,c.carrying.userData.icon="\u{1F6CD}\uFE0F",Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.kind==="sachet"&&c.carrying.userData.fish>0});le.push({obj:da,label:()=>`${c.carrying?"Prendre une 2e assiette":"Prendre une assiette"} (${An})`,action:()=>{An--,Dt(),er(z_())},canUse:()=>Pm()&&An>0});le.push({obj:da,label:()=>"Plus d'assiette propre !",action:()=>te(`\u{1F37D}\uFE0F ${be("PLUS_ASSIETTES")} ${c.trempe?"Va \xE0 la bassine \u{1F9FD}":"D\xE9barrasse les tables"}`,3),canUse:()=>Pm()&&An<=0});ri.forEach((n,e)=>le.push({obj:n,label:()=>`Poisson de ${Tn[e]} F (${Pt[e].length})`,action:()=>{let t=Pt[e].shift();Dt(),c.carrying.userData.fish=Tn[e],c.carrying.userData.fishSize=t,Pi(c.carrying)},canUse:()=>ai()&&!c.carrying.userData.fish&&Pt[e].length>0}));le.push({obj:ri[0],label:()=>"\u{1F381} Ajouter un poisson cadeau",action:()=>{let n=Pt[0].shift();Dt();let e=c.carrying.userData;e.gift=1;let t=fa();Io(t,n),t.position.set(.07,.07,.04),t.rotation.y=.8,c.carrying.add(t),e.parts.gift=t,Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.fish>0&&!c.carrying.userData.gift&&!c.carrying.userData.refillOf&&Pt[0].length>0});le.push({obj:Zs,label:()=>`Prendre du poisson (${jt.length})`,action:()=>Rm(jt),canUse:()=>!c.carrying&&jt.length>0});Ac.forEach(n=>le.push({obj:n,label:()=>`Prendre du poisson (${jt.length})`,action:()=>Rm(jt),canUse:()=>!c.carrying&&jt.length>0}));ri.forEach((n,e)=>le.push({obj:n,label:()=>`Mettre au bac de ${Tn[e]} F${c.carrying.userData.lot.length>1?` (${c.carrying.userData.lot.length})`:""}`,action:()=>{let t=si().userData.lot;for(;t.length&&Pt[e].length<Qs;)Pt[e].push(t.shift()),c.tut.binned++;Dt(),t.length&&(U_(t),te("Ce bac est plein : mets le reste \xE0 c\xF4t\xE9 \u{1F41F}",3))},canUse:()=>c.carrying&&c.carrying.userData.kind==="fish"&&Pt[e].length<Qs}));ri.forEach((n,e)=>le.push({obj:n,label:()=>`Changer de bac (${Pt[e].length} \xE0 ${Tn[e]} F)`,action:()=>Rm(Pt[e]),canUse:()=>!c.carrying&&Pt[e].length>0}));ri.forEach((n,e)=>le.push({obj:n,label:()=>`Bac \xE0 ${Tn[e]} F plein`,action:()=>te("Ce bac est plein : mets-le dans le bac d'\xE0 c\xF4t\xE9 \u{1F41F}",3),canUse:()=>{var t;return((t=c.carrying)==null?void 0:t.userData.kind)==="fish"&&Pt[e].length>=Qs}}));le.push({obj:ha,label:()=>`Atti\xE9k\xE9 +50 F (${c.carrying.userData.att} F)`,action:()=>{c.carrying.userData.att+=50,uf("Atti\xE9k\xE9",mc),Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.att<300&&c.kg.Atti\u00E9k\u00E9>=mc});le.push({obj:ha,label:()=>c.carrying.userData.gate?"Atti\xE9k\xE9 g\xE2t\xE9 : jette-le au grand bac":`Verser l'atti\xE9k\xE9 (${c.carrying.userData.qty} kg)`,canUse:()=>{var n;return((n=c.carrying)==null?void 0:n.userData.name)==="Atti\xE9k\xE9"},action:()=>{let n=c.carrying,e=n.userData.qty;if(n.userData.gate){te("\u{1F5D1}\uFE0F Il est g\xE2t\xE9. Jette-le dans le grand bac vert de la rue.",3);return}if(Cn.comptoir.items.includes(null))Em("comptoir");else{Je.remove(n),c.carrying=null;let t=le.findIndex(i=>i.obj===n);t>=0&&le.splice(t,1),c.kg.Atti\u00E9k\u00E9+=e}$e("pop"),Dt(),St(),te(`\u{1F35A} Bassine remplie : ${c.kg.Atti\u00E9k\u00E9.toFixed(1).replace(".",",")} kg d'atti\xE9k\xE9`,3)}});le.push({obj:ha,label:()=>c.kg.Atti\u00E9k\u00E9<mc?"Plus d'atti\xE9k\xE9 !":`Atti\xE9k\xE9 : ${c.kg.Atti\u00E9k\u00E9.toFixed(1).replace(".",",")} kg`,canUse:()=>!c.carrying,action:()=>te("\u{1F35A} Pour remplir : prends un sac d'atti\xE9k\xE9 et verse-le ici. Plus de sac ? Commande au March\xE9 \u{1F4F1}",4)});le.push({obj:ha,label:()=>"\u{1F35A} Plus d'atti\xE9k\xE9 !",action:()=>te("\u{1F35A} La bassine est vide. Prends un sac d'atti\xE9k\xE9 et verse-le dedans, ou commande au March\xE9 \u{1F4F1}",4),canUse:()=>ai()&&c.kg.Atti\u00E9k\u00E9<mc});var Lm=4,Ow=12,Kl=()=>Object.keys(gc).filter(n=>c.kg[n]<gc[n]),Dm=new oe(new dt(.46,.12,.3),new Mi({visible:!1}));Dm.position.copy(Sn).add(new D(.05,.05,0));Y.add(Dm);le.push({obj:Tc,label:()=>`Oignon-tomate-piment (${c.garnis})`,action:()=>{let n=c.carrying.userData;n.garni=!0,n.tombe=.45,c.garnis--,Dt(),Pi(c.carrying),$e("frotte"),Rn.jet(uc+.05,Ot+.14,ue.z-.36,15323106,4,{force:.5,monte:.8,taille:.007}),Rn.jet(uc+.05,Ot+.14,ue.z-.36,14168090,4,{force:.5,monte:.8,taille:.007})},canUse:()=>ai()&&!c.carrying.userData.garni&&c.garnis>0});for(let n of[Dm,Tc])le.push({obj:n,label:()=>`Ranger ici : ${Oo(c.carrying.userData.name,c.carrying.userData.qty)}`,action:()=>{Cn.comptoir.items.includes(null)?Em("comptoir"):te("\u{1F4E6} C'est plein sous le comptoir. Pose le sac au sec, il servira quand une place se lib\xE8re.",3)},canUse:()=>{var e;return["Oignons","Tomates","Piment"].includes((e=c.carrying)==null?void 0:e.userData.name)&&!c.carrying.userData.gate}}),le.push({obj:n,label:()=>`Couper oignon et tomate (${c.garnis} au bol)`,action:()=>Fw(),canUse:()=>(!c.carrying||ai())&&c.garnis+Lm<=Ow&&!Kl().length}),le.push({obj:n,label:()=>Kl().length?`Plus assez : ${Kl().join(", ").toLowerCase()}`:`Bol plein (${c.garnis} parts)`,action:()=>te(Kl().length?"\u{1F9C5} Commande au March\xE9 et range les sacs sous le comptoir":"\u{1F9C5} Le bol est plein, sers d'abord"),canUse:()=>!c.carrying||ai()});le.push({obj:Uo,label:()=>`Cube +1 (${c.carrying.userData.cube})`,action:()=>{c.carrying.userData.cube++,c.cubes--,Dt(),Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.cube<3&&c.cubes>0});le.push({obj:Rs,label:()=>`Sachet d'eau +1 (${c.waterSachets} dans la glaci\xE8re)`,action:()=>{c.waterSachets--,c.carrying.userData.water=(c.carrying.userData.water||0)+1,Pi(c.carrying)},canUse:()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet")&&c.waterSachets>0&&(c.carrying.userData.water||0)<3});le.push({obj:Rs,label:()=>`Glaci\xE8re : ${c.waterSachets} sachets d'eau`,action:()=>te(c.waterSachets?"Prends une assiette ou un sachet d'abord":"Plus d'eau ! Commande des sachets au March\xE9 \u{1F4F1}"),canUse:()=>!c.carrying});le.push({obj:Kd,label:()=>`Mayo +1 (${c.carrying.userData.mayo})`,action:()=>{c.carrying.userData.mayo++,c.mayoSachets--,Dt(),Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.mayo<2&&c.mayoSachets>0});le.push({obj:Uo,label:()=>"Plus de cubes !",action:()=>te("Commande une bo\xEEte de cubes au March\xE9 \u{1F4F1}"),canUse:()=>ai()&&c.cubes<=0});le.push({obj:Kd,label:()=>"Plus de mayo !",action:()=>te("Commande un paquet de sachets de mayo au March\xE9 \u{1F4F1}"),canUse:()=>ai()&&c.mayoSachets<=0});var Ed=[];function H_(n,e,t){let i=si(),s=i.userData;Y.add(i),i.position.set(n,e+.034*(s.pile-1),t),i.rotation.set(0,Math.random()*3,0),i.scale.setScalar(1),Ed.push(i),$e("pop"),Math.random()<.5&&te(`\u{1F37D}\uFE0F ${be("ASSIETTES_POSEES")}`);let r={obj:i,label:()=>`Reprendre la vaisselle (${s.pile})`,canUse:()=>!c.carrying||c.carrying.userData.kind==="dirty"&&c.carrying.userData.pile+s.pile<=6,action:()=>{le.splice(le.indexOf(r),1),Ed.splice(Ed.indexOf(i),1),Y.remove(i),c.carrying?(c.carrying.userData.pile+=s.pile,dc(c.carrying)):(er(i),dc(i))}};return le.push(r),i}function lf(n){c.trempe+=n,c.trempe>=9&&te(`\u{1F37D}\uFE0F ${be("ASSIETTES_TROP")}`,3),Dt(),wn.userData.eau.onde.value=1,$e("eau"),Rn.jet(2.24,.8,3,15398651,12,{force:1,monte:1.4})}var Rn=new Kh(Y),cf=new Qh(Y),mi=gy({camera:Je,scene:Y,eclats:Rn,sfx:$e,el:ae("lave"),force:()=>c.up.savon?1.8:1,salit:()=>c.up.evier?0:c.up.bassines?.5:1,bassins:{savon:{pos:new D(2.24,.765,3),eau:wn.userData.eau},clair:{pos:new D(2.96,.765,3),eau:ls.userData.eau}},reste:()=>c.trempe,prendre:()=>c.trempe<=0?!1:(c.trempe--,Dt(),!0),propre:()=>{An++,c.tut.washed++,Dt(),St()},rendre:()=>{c.trempe++,Dt()},toile:en.domElement,fermer:n=>{W_(),Bo.visible=!0,Dt(),n&&te(`\u2728 ${n} assiette${n>1?"s":""} propre${n>1?"s":""}`),wn.userData.eau.sale.value>.75&&te(`\u{1FAA3} ${be("EAU_SALE")} Prends le seau`,3)}}),ic=()=>wn.userData.eau.sale.value>=.95;for(let n of[v_,wn,y_,ls,x_,hw])le.push({obj:n,label:()=>`Poser \xE0 tremper (${c.carrying.userData.pile})`,action:()=>{let e=si();lf(e.userData.pile),c.trempe<9&&Math.random()<.6&&te(`\u{1F37D}\uFE0F ${be("ASSIETTES_POSEES")}`)},canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="dirty"}}),le.push({obj:n,label:()=>ic()?"\u{1FAA3} Eau trop sale !":`Laver la vaisselle (${c.trempe})`,action:()=>{ic()?te(`\u{1FAA3} ${be("EAU_SALE")} Remplis le seau au robinet`,3):(Bo.visible=!1,mi.start())},canUse:()=>!c.carrying&&(c.trempe>0||ic())}),le.push({obj:n,label:()=>"Changer l'eau des bassines",action:()=>{si(),wn.userData.eau.sale.value=ls.userData.eau.sale.value=0,wn.userData.eau.onde.value=ls.userData.eau.onde.value=1,Rn.jet(2.6,.85,3,11066608,26,{force:1.6,monte:1.8,taille:.012}),$e("eau"),te("\u{1F4A7} Eau propre dans les bassines")},canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="seau"&&wn.userData.eau.sale.value>.1}});pi.forEach(n=>le.push({obj:n.mesh,label:()=>`Poser la pile ici (${c.carrying.userData.pile})`,action:()=>H_(n.x+(Math.random()-.5)*.5,.735,-2.72),canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="dirty"&&n.enabled}}));var bo=10,rm=4;function Rc(){let n=c.ordures/bo;S0.visible=n>.02,S0.position.y=.08+n*.5,S0.scale.setScalar(.82+n*.25)}function Nm(n){let e=c.ordures;c.ordures=Math.min(bo,c.ordures+n),Rc(),c.ordures>=bo&&e<bo&&te(`\u{1F5D1}\uFE0F ${be("POUBELLE_PLEINE")}`,3)}Rc();le.push({obj:tf,label:()=>"Vider la pelle",action:()=>{Nm(c.pelle),c.pelle=0,Rn.jet(3.18,.65,1.55,6967344,14,{force:.5,monte:.8}),$e("balai"),St()},canUse:()=>!c.carrying&&c.pelle>0&&c.ordures<bo});le.push({obj:tf,label:()=>c.ordures>=bo?"Pleine ! Sortir le sac":`Sortir le sac (${c.ordures*10} %)`,action:()=>{let n=new We,e=ct("Sac_Legumes",[.34,.42,.32,-.2],new Fe({color:789518,roughness:.28}));n.add(e),n.userData={kind:"ordures",icon:"\u{1F5D1}\uFE0F",name:"Sac d'ordures",h:.4},c.ordures=0,Rc(),er(n),n.scale.setScalar(.55),n.position.set(.22,-.34,-.62)},canUse:()=>!c.carrying&&c.ordures>=5});le.push({obj:tf,label:()=>`Poubelle ${c.ordures*10} %`,action:()=>te("\u{1F5D1}\uFE0F On y vide la pelle. \xC0 moiti\xE9 pleine, tu peux sortir le sac."),canUse:()=>!c.carrying&&c.ordures<5&&!c.pelle});le.push({obj:nf,label:()=>"Jeter le sac g\xE2t\xE9",action:()=>{let n=c.carrying;Je.remove(n),c.carrying=null;let e=le.findIndex(t=>t.obj===n);e>=0&&le.splice(e,1),$e("pop"),St(),te("\u{1F5D1}\uFE0F Jet\xE9. La prochaine fois, rentre les sacs avant la pluie.",3)},canUse:()=>{var n;return(n=c.carrying)==null?void 0:n.userData.gate}});le.push({obj:nf,label:()=>"Jeter le sac d'ordures",action:()=>{si(),c.tut.sac=1,$e("pop"),te("\u{1F5D1}\uFE0F Ordures jet\xE9es, c'est propre !")},canUse:()=>{var n;return((n=c.carrying)==null?void 0:n.userData.kind)==="ordures"}});var gt=null,Mo=m0(),So=g0();Mo.visible=So.visible=!1;Y.add(Mo,So);var w0=12,Ai=id(44,.07,.022,21,.9);Ai.visible=!1;Y.add(Ai);var G_=new D,V_=new bi,Py=new D,Iy=new bi,Ly=new Ki(0,0,0,"YXZ"),Td=0;function W_(){G_.copy(Je.position),V_.copy(Je.quaternion),Td=.35}function Fw(){c.carrying&&(c.carrying.visible=!1),c.second.forEach(n=>{n.visible=!1});for(let n in gc)uf(n,gc[n]*Lm);gt={type:"coupe",t:0,duree:99,coups:0,lame:0,auto:.5,verse:0},document.body.classList.add("coupe"),Ai.visible=!0,Ai.position.copy(Sn).add(new D(-.02,.022,.02)),Ai.userData.des&&(Ai.userData.des.count=0)}addEventListener("pointerdown",()=>{(gt==null?void 0:gt.type)==="coupe"&&gt.t>.25&&(gt.tape=!0)},!0);function zw(n,e){let t=Kr,i=n.coups<5?0:n.coups<10?1:2,s=[t.oignon,t.tomate,t.piment][i],r=[[-.05,.03],[.06,.05],[0,-.075]][i],a=(n.coups-i*5)/(i<2?5:2);n.auto-=e,n.lame<=0&&n.coups<w0&&(n.tape||n.auto<=0)&&(n.lame=.16,n.auto=.42,n.frappe=!1),n.tape=!1;let o=Sn.x+r[0]-.038+a*.07,l=Sn.z+r[1]-.075;if(n.coups<w0){let h=.075;if(n.lame>0){n.lame-=e;let p=1-n.lame/.16;if(h=p<.45?.075*(1-p/.45):.075*((p-.45)/.55),p>=.45&&!n.frappe){n.frappe=!0,n.coups++,$e("coupe");let d=i===1?14697770:i?12063764:15785194;Rn.jet(o,Ot+.05,Sn.z+r[1],d,5,{force:.55,monte:.7,taille:.006});let x=Math.max(.06,1-(n.coups-i*5)/(i<2?5:2));s.scale.x=x,s.position.x=Sn.x+r[0]+(1-x)*.04,Ai.userData.des&&(Ai.userData.des.count=Math.round(n.coups/w0*44)),x<.1&&(s.visible=!1),n.coups===5&&Math.random()<.45&&te(`\u{1F622} ${be("OIGNON_COUPE")}`,2.6)}}As.position.set(o,Ot+.045+h,l),As.rotation.set(0,-Math.PI/2,h*1.6)}else{n.verse+=e/.7;let h=Math.min(1,n.verse),p=h*h*(3-2*h);if(Ai.position.set(Sn.x-.02+(uc-Sn.x+.02)*p,Ot+.022+Math.sin(p*Math.PI)*.09+p*.03,Sn.z+.02*(1-p)),Ai.scale.setScalar(1-p*.2),As.position.set(Ai.position.x+.09,Ot+.05+Math.sin(p*Math.PI)*.08,Sn.z-.05),As.rotation.set(0,-Math.PI/2,0),h>=1){gt=null,document.body.classList.remove("coupe"),W_(),Ai.visible=!1,Ai.scale.setScalar(1),c.garnis+=Lm,c.tut.coupe=(c.tut.coupe||0)+1,Dt(),$e("pop"),[t.oignon,t.tomate,t.piment].forEach((d,x)=>{d.visible=!0,d.scale.x=1,d.position.x=Sn.x+[-.05,.06,0][x]}),As.rotation.set(Math.PI/2,0,.12),As.position.set(Sn.x+.02,Ot+.034,Sn.z-.035),c.carrying&&(c.carrying.visible=!0),c.second.forEach(d=>{d.visible=!0});return}}Py.set(Sn.x+.02,Ot+.44,Sn.z-.27),Ly.set(-1.02,Math.PI,0),Iy.setFromEuler(Ly);let u=Math.min(1,e*8);Je.position.lerp(Py,u),Je.quaternion.slerp(Iy,u)}function q_(n){l0.value+=n,Rn.update(n),cf.update(n),mi.update(n);for(let i of[c.carrying,...c.second])if((i==null?void 0:i.userData.tombe)>0){let s=i.userData;s.tombe=Math.max(0,s.tombe-n),s.parts.garni.position.y=.082+(s.tombe/.45)**2*.16}if(po>0&&(po=Math.max(0,po-n*1.6),Ns.rotation.y=po*po*Math.PI*2),!gt)return;if(gt.type==="coupe"){gt.t+=n,zw(gt,n);return}let e=gt;e.t+=n;let t=Math.min(1,e.t/e.duree);if(e.type==="robinet")ra.visible=!0,ra.scale.set(1+Math.sin(e.t*30)*.12,.62-t*.12,1),Js.userData.niveau(t),Js.userData.eau.userData.eau.onde.value=1,Math.floor(e.t*7)!==e.coup&&(e.coup=Math.floor(e.t*7),Rn.jet(ra.position.x,.08+t*.16,ua.z,13627130,3,{force:.5,monte:.8,taille:.006}),e.coup%2&&$e("eau"));else if(e.type==="balai"){let i=Math.sin(e.t*9),s=re.yaw;Mo.position.set(e.x+Math.cos(s)*i*.2,.005+Math.max(0,Math.cos(e.t*9))*.03,e.z-Math.sin(s)*i*.2),Mo.rotation.set(.42,s,-i*.24,"YXZ"),e.m.scale.setScalar(1-t*.92),e.m.position.x=e.x+Math.cos(s)*i*.05,Math.floor(e.t*2.86)!==e.coup&&(e.coup=Math.floor(e.t*2.86),$e("balai"),Rn.jet(e.x,.03,e.z,e.mud?8010782:10521192,7,{force:.9,monte:.5,taille:.007,chute:2}))}else{let i=e.table,s=t*6,r=i.x-.5+(s%2<1?s%1:1-s%1),a=-3.06+t*.5;So.position.set(r,.725,a),So.rotation.y=Math.sin(e.t*8)*.5,i.crumbs.children.forEach(o=>{o.visible&&Math.hypot(o.position.x-r,o.position.z-a)<.18&&(o.visible=!1,Rn.jet(o.position.x,.74,o.position.z,15259816,2,{force:.7,monte:.5,taille:.006}))}),Math.floor(e.t*3)!==e.coup&&(e.coup=Math.floor(e.t*3),$e("frotte"))}t>=1&&(gt=null,Mo.visible=So.visible=!1,e.fin())}function $_(n,e,t){gt={type:"balai",m:n,x:n.position.x,z:n.position.z,t:0,duree:1.4,mud:t,coup:-1,fin:()=>{X_(n,e),c.pelle++,c.tut.balaye=1,St(),c.pelle>=rm&&te("\u{1F9F9} Pelle pleine : vide-la dans la poubelle \u{1F5D1}\uFE0F",3)}},Mo.visible=!0}function X_(n,e){Vi.includes(n)&&(Y.remove(n),Vi.splice(Vi.indexOf(n),1),le.splice(le.indexOf(e),1))}var kw=rt(14272928);pi.forEach(n=>{n.crumbs=new We;for(let e=0;e<10;e++){let t=new oe(new dt(.03,.008,.03),kw);t.position.set(n.x-.45+Math.random()*.9,.724,-2.8+Math.random()*.5-.25),n.crumbs.add(t)}n.crumbs.visible=!1,Y.add(n.crumbs),n.dirtyPlates=[],le.push({obj:n.mesh,label:()=>"Essuyer la table (chiffon)",action:()=>{So.visible=!0,gt={type:"chiffon",table:n,t:0,duree:1.9,coup:-1,fin:()=>{Y_(n),c.tut.essuye=1,Nm(1),te(`\u2728 ${be("TABLE_PROPRE")}`)}}},canUse:()=>!c.carrying&&n.dirty&&n.dirtyPlates.length===0})});function Y_(n){n.dirty=!1,n.crumbs.visible=!1,n.crumbs.children.forEach(e=>{e.visible=!0})}function j_(n,e,t){Y.add(e),e.position.set(t,.735,-2.62),e.rotation.set(0,0,0),Im(e),n.dirty=!0,n.crumbs.visible=!0,n.dirtyPlates.push(e);let i=()=>{n.dirtyPlates.splice(n.dirtyPlates.indexOf(e),1),le.splice(le.indexOf(s),1),Y.remove(e)},s={obj:e,label:()=>c.carrying?`Empiler (${c.carrying.userData.pile+1}/${Math.max(4,sm())})`:"D\xE9barrasser l'assiette",action:()=>{i(),c.carrying?(c.carrying.userData.pile++,dc(c.carrying)):(er(e),dc(e))},canUse:()=>!c.carrying||c.carrying.userData.kind==="dirty"&&c.carrying.userData.pile<Math.max(4,sm())};e.userData.oter=i,le.push(s)}var Hw=[5913122,7029800,4861466,8015920],Gw=[14694699,3116890,15909424,3829712,16777215,9058992,15895087],Vw=[2763322,3820138,5917242,1710618],tn=n=>n[Math.floor(Math.random()*n.length)],Z_=ue.z+ue.d/2+.45,Um=[[-1.35,0],[-.6,.05],[.2,-.03],[.95,.06],[1.65,0],[-1,.6],[-.2,.68],[.6,.58],[1.35,.7]].map(([n,e],t)=>({x:ue.x+n,z:Z_+e,row:t<5?0:1,taken:null})),Od=0,A0=6,it=[],vo=0,Hi=[],_r=matchMedia("(max-height: 430px)"),Dy=0,J_=()=>!Sr(c.carrying)&&!gt&&!ae("tuto").offsetParent;function Gi(n,e,t=3){return Hi.length||performance.now()<Dy||!J_()?!1:(oi(n,e,t),Dy=performance.now()+(t+(_r.matches?9:5))*1e3,!0)}function oi(n,e,t=3){let i=e.replace(/[«»]/g,"").replace(new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"),"").trim();if(!n||!i)return;let s=Hi.find(a=>a.g===n);for(s&&(s.el.remove(),Hi.splice(Hi.indexOf(s),1));Hi.length>(_r.matches?0:1);)Hi.shift().el.remove();let r=document.createElement("div");r.className="bubble parle",r.textContent=i,ae("hud").prepend(r),Hi.push({g:n,el:r,reste:t+i.length*.02}),n.userData.parle=Math.min(t,2.2)}function Fd(n,e,t="R"){let i=n.userData.char;if(!i){n.children[4].add(e);return}let s=i.B["fore."+t];e.position.set(t==="R"?-.035:.035,-.27,.045),s.add(e)}function hs(n){if(n||(n=pr()),n&&zl(n.sexe))return Hv(n);let e=new We,t=rt(tn(Vw)),i=rt(tn(Gw)),s=rt(tn(Hw),.6),r=[];for(let l of[-.08,.08]){let u=new oe(new dt(.11,.8,.13),t);u.geometry.translate(0,-.4,0),u.position.set(l,.82,0),e.add(u),r.push(u)}let a=new oe(new un(.19,.17,.6,14),i);a.position.y=1.12,e.add(a);for(let l of[-.24,.24]){let u=new oe(new dt(.08,.55,.09),i);u.position.set(l,1.12,0),e.add(u)}let o=new oe(new Qi(.13,16,12),s);return o.position.y=1.56,e.add(o),e.traverse(l=>{l.castShadow=!0}),e.userData.legs=r,e}function Ww(n="normal",e="normal"){if(n==="group")return{fish:300,fishBase:300,att:300,garni:!0,cube:2,mayo:1,eatIn:!1,wave:!1,egg:0,water:0,bottle:0,total:700};let t=e==="boss",i=e==="late",s=e==="coule",r=tn(t?[300,500,500]:i?[250,300,500]:s?[150,150,200]:[150,200,200,250,250,300,300,500]),a=tn(t?[150,200,200]:i?[100,150,200]:s?[50,100,100]:[50,100,100,150,200]),o=Math.random()<.75,l=Math.random()<(s?.1:t?.6:.35)?tn([1,1,2]):0,u=Math.random()<(i?.6:s?0:.25)?1:0,h=!s&&c.up.glaciere&&Math.random()<(c.up.congel?.55:.35)?tn([1,1,2]):0,p=c.up.bidons&&Math.random()<.25?1:0,d=c.up.oeufs&&Math.random()<.3?1:0,x=Math.random()<.5,f=c.level>=2&&Math.random()<(i?.85:t?.5:s?.1:.35);return{fish:r,fishBase:r,att:a,garni:o,cube:l,mayo:u,eatIn:x,wave:f,egg:d,water:h,bottle:p,total:r+a+l*25+u*50+d*100+h*50+p*100}}function qw(n){let e=it.filter(t=>t.mode==="wait"&&!t.followers);for(let t of e)t.sway=(t.sway||Math.random()*6)+n,t.body.position.x=t.slot.x+Math.sin(t.sway*.9)*.05;if(A0-=n,A0<=0&&e.length>=2){A0=9+Math.random()*9;let t=e.slice().sort((s,r)=>s.patience/s.maxPatience-r.patience/r.maxPatience)[0],i=Um.find(s=>!s.taken&&s.row===0);t.slot.row===1&&i&&Math.random()<.6?(t.slot.taken=null,i.taken=t,t.slot=i,t.mode="toSlot",t.path=[new D(i.x,0,i.z)],Gi(t.body,be("CLIENT_POUSSE"),2.2)):(t.handUp=1.4,Gi(t.body,be("CLIENT_MOI_DABORD"),2.2))}}function K_(n){let e=!1;for(let t of it)t===n||t.mode!=="wait"||t.arrivedAt>=n.arrivedAt||Od-t.arrivedAt<20||Math.random()<.6||(t.patience-=t.maxPatience*.08,t.handUp=1.2,e||(e=!0,setTimeout(()=>Gi(t.body,be("CLIENT_ARRIVE_AVANT"),2.6),1300)))}function $w(){let n=c.level,e=Math.random();return n>=9&&!c.critiqueVue&&c.min>660&&e<.12?(c.critiqueVue=!0,"critique"):n>=6&&e>.88&&br.place("moto")?"livreur":n>=5&&e<.1?"group":n>=4&&e<.18?"thief":n>=3&&e<.28?"cheat":n>=3&&e<.38?"self":"normal"}var Xw=()=>Math.max(.78,1-.035*(c.level-1));function Q_(n=$w()){let e=Um.filter(g=>!g.taken);if(!e.length)return null;let t=tn(e),i=-1,s=0;if(n==="cheat")i=[4,3].find(g=>Pt[g].length)??-1,i<0?n="normal":s=tn(Tn.slice(0,i).slice(-3));else if(n==="self"){let g=Tn.map((_,w)=>w).filter(_=>Pt[_].length);g.length?(i=tn(g),s=Tn[i]):n="normal"}let r=n==="livreur"?ni.livreur:n==="critique"?kv:n==="group"?pr(g=>g.profil==="coule"||g.nom==="Yann"):n==="cheat"||n==="thief"?pr(g=>g.profil!=="boss"&&g.nom!=="Tantie Akissi"):Math.random()<Math.min(.3,.05*(c.level-3))?pr(g=>g.profil==="boss"):pr(),a=(r==null?void 0:r.profil)||"normal",o=hs(r),l=n==="livreur"?"moto":a==="boss"&&c.level>=4&&br.place("auto")&&Math.random()<.75||a==="late"&&c.level>=6&&br.place("auto")&&Math.random()<.3?"auto":"",u=Math.random()<.5?-1:1,h=6.9+Math.random()*.3,p=l?new D(l==="moto"?-4.6:5.3,0,6.95):new D(u*13,0,h);o.position.copy(p),Y.add(o);let d=110*B_()*Xw()*hd(c.day,c.level).pat*(n==="group"?.9:1)*({boss:.85,late:.95,coule:1.25}[a]||1)*({livreur:.85,critique:.85}[n]||1),x=Ww(n,a);if(!he.done&&he.el&&c.day===1&&c.tut.washed<1&&n==="normal"&&(x.eatIn=!0,x.wave=!1),n==="livreur"&&(x.eatIn=!1,x.wave=!0,x.total=Math.round(x.total*1.4/25)*25),n==="critique"){let g=x.fish;x.fish=x.fishBase=500,x.garni=!0,x.eatIn=!0,x.wave=!1,x.total+=500-g}i>=0&&(x.fish=s,x.selfFish=!0,x.realFish=Tn[i],x.total=x.total-x.fishBase+s);let f={body:o,who:r,profil:a,kind:n,order:x,slot:t,mode:"arrive",patience:d,maxPatience:d,t:0,its:[],grabBin:i,moyen:l,sortie:l?[new D(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3),p.clone()]:[new D(2.4,0,5.4),new D(Math.random()<.5?-13:13,0,h)],path:[...l?[new D(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3)]:[new D(u*4.2,0,h),new D(2.3,0,5.4)],new D(1.6,0,4.4),new D(i>=0?ri[i].position.x:t.x,0,i>=0?Z_:t.z)]};f.arrivedAt=Od,n==="thief"&&(f.stealIn=5+Math.random()*8),n==="group"&&(f.followers=[[-.45,.5],[.45,.5],[-.3,1],[.3,1]].map(([g,_])=>{let w=hs();return w.userData.off=new D(g,0,_),w.position.copy(p).add(w.userData.off),Y.add(w),w})),t.taken=f;let y=document.createElement("div");y.className="bubble",ae("hud").prepend(y),f.bubble=y,Bm(f);let m=()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet");return f.its.push({obj:o,label:()=>"Tu as pris plus cher que \xE7a !",action:()=>Kw(f),canUse:()=>f.order.selfFish&&!f.accused&&f.mode==="wait"&&!c.carrying}),f.its.push({obj:o,label:()=>"Rends le cube !",action:()=>Qw(f),canUse:()=>(f.mode==="steal"||f.stoleT>0)&&!f.caught}),f.its.push({obj:o,label:()=>`Mettre son poisson (\xAB ${f.order.fish} F \xBB) sur l'assiette`,action:()=>Jw(f),canUse:()=>f.mode==="wait"&&f.handFish&&ai()&&!c.carrying.userData.fish}),f.its.push({obj:o,label:()=>{var g;return f.mode==="wavePay"?(g=O0(f))!=null&&g.arrived?"Wave re\xE7u : laisser partir":Er(O0(f))?"Wave pas re\xE7u : le chasser":"V\xE9rifier le Wave":`Servir le n\xB0\xA0${f.n||""} (${f.order.total}\xA0F)`},action:()=>{if(f.mode!=="wavePay")return sA(f);let g=O0(f),_=an.indexOf(g);g!=null&&g.arrived?Gm(_):Er(g)?yb(_):ko("wave")},canUse:()=>f.mode==="wait"&&!f.handFish&&m()||f.mode==="wavePay"}),f.its.push({obj:o,label:()=>{var g;return`Prendre son assiette (rajout : ${(g=Om[f.need])==null?void 0:g.name})`},action:()=>eA(f),canUse:()=>f.mode==="refill"&&!c.carrying}),f.its.push({obj:o,label:()=>`Rendre l'assiette${cm(f)?` (+${cm(f)} F)`:""}`,action:()=>nA(f),canUse:()=>f.mode==="waitRefill"&&c.carrying===f.plate}),f.it=f.its[3],l&&(o.visible=!1,f.mode="route",f.engin=br.garer(l,l==="moto"?"moto":a==="boss"?"suv":"auto",()=>{o.visible=!0,f.mode="arrive",Gi(o,be(n==="livreur"?"LIVREUR":"BOSS_VOITURE"),3)})),le.push(...f.its),it.push(f),f}var Bn=(n,e)=>`<img src="assets/${n}.webp" alt="">${e?`<b>${e}</b>`:""}`;function Bm(n){n.bubble.innerHTML=`<b class="nb">${n.n||""}</b><div class="pat"><i></i></div>`}var Sr=n=>!!n&&["plate","sachet"].includes(n.userData.kind)&&!n.userData.refillOf,Yn=n=>!!n&&!!n.bubble&&!!n.n&&["wait","steal","toSlot"].includes(n.mode)&&it.includes(n),eb=(n,e)=>n.order.eatIn===(e.kind==="plate");function tb(n,e){let t=(i,s,r)=>{let a=n[s]||0,o=(e==null?void 0:e[s])||0;return a||o?{img:[i],t:r?o&&o<a?`${o}/${a}`:a:a>1?o&&o<a?`${o}/${a}`:`\xD7${a}`:"",ok:a>0&&o===a,mal:o>a}:null};return[{img:[n.eatIn?"shop/assiettes":"ui/sachet_garba"],ok:!!e},{img:["ui/fish"],t:n.fish,ok:(e==null?void 0:e.fish)===n.fish,mal:!!(e!=null&&e.fish)&&e.fish!==n.fish},t("market/attieke","att",!0),n.garni||e!=null&&e.garni?{img:["market/oignon","market/tomate"],ok:!!(e!=null&&e.garni)&&!!n.garni}:null,t("ui/cube_wrap","cube"),t("ui/mayo_sachet","mayo"),t("market/oeufs","egg"),t("market/eau","water"),t("market/bidon","bottle"),{img:["market/huile"],ok:!!(e!=null&&e.oil)},n.eatIn?null:{img:["ui/sachet_noir"],ok:!!(e!=null&&e.tied)}].filter(Boolean)}var En=null,am=0,Ny="",om=0,Uy=null,By=0;function Yw(n){n!==Uy&&(Uy=n,By=performance.now()),Yn(En)&&n&&n!==En&&performance.now()-By<900&&(n=null);let e=o=>o.slice().sort((l,u)=>l.patience/l.maxPatience-u.patience/u.maxPatience)[0]||null,t=it.filter(Yn);if(!Sr(c.carrying))return performance.now()<am&&Yn(En)?En:n||(Yn(En)?En:e(t));let i=c.carrying.userData,s=c.second.filter(Sr).map(o=>o.userData.pour),r=t.filter(o=>eb(o,i)&&!s.includes(o)),a=i.fish||i.att||i.garni||i.cube||i.mayo;return Yn(i.pour)||(i.pour=null),i.pour&&!a&&performance.now()>=am&&r.includes(n)&&(i.pour=n),i.pour||(i.pour=[En,n].find(o=>r.includes(o))||e(r.filter(o=>!tb(o.order,i).some(l=>l.mal)))||e(r)),i.pour}function jw(n){for(let o of it)o.mode==="wait"&&!o.n&&o.bubble&&(o.n=c.ticket=(c.ticket||0)+1,Bm(o));if(En=Yw(n),performance.now()<om)return;om=performance.now()+120;let e=ae("tickets"),t=it.filter(Yn).sort((o,l)=>o.n-l.n),i=Sr(c.carrying)?c.carrying.userData:null;Yn(En)&&t.unshift(t.splice(t.indexOf(En),1)[0]);let s=o=>t.map(l=>{let u=l.order,h=l===En,p=h?tb(u,i):null,d=p==null?void 0:p.every(x=>x.ok);return`<button class="tk${h?" moi":""}${d?" pret":""}" data-tk="${l.n}"><b class="nb">${l.n}</b>${h?(d&&_r.matches?"<strong>Pr\xEAt</strong>":"")+p.filter(x=>!(x.ok&&_r.matches)).map(x=>`<span class="${x.mal?"mal":x.ok?"ok":""}">${x.img.map(f=>Bn(f)).join("")}${x.t?`<b>${x.t}</b>`:""}</span>`).join("")+(u.wave?"<em>Wave</em>":""):o>1?"":`<span>${Bn("ui/fish")}<b>${u.fish}</b></span>${o?"":`<span>${Bn(u.eatIn?"shop/assiettes":"ui/sachet_noir")}</span>`}`}<u><i></i></u></button>`}).join(""),r=_r.matches?t.length<=3?1:2:0,a=s(r);if(a!==Ny){Ny=a,document.body.classList.toggle("cmd",t.length>0);for(let o=r;o<4&&(e.innerHTML=o>r?s(o):a,e.classList.toggle("dense",o===3),!(e.scrollWidth<=e.clientWidth+1));o++);}t.forEach((o,l)=>{var p;let u=Math.max(0,o.patience/o.maxPatience),h=(p=e.children[l])==null?void 0:p.querySelector("u i");h&&(h.style.width=`${u*100}%`,h.style.background=lm(u))})}var lm=n=>n>.5?"#6fbf73":n>.25?"#e0b13a":"#d5483c";ae("tickets").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-tk]"),t=e&&it.find(s=>s.n===+e.dataset.tk&&Yn(s));if(!t)return;n.stopPropagation(),$e("tap");let i=Sr(c.carrying)?c.carrying.userData:null;if(i&&!eb(t,i)){te(t.order.eatIn?`\u{1F37D}\uFE0F Le n\xB0 ${t.n} mange ici : il lui faut une assiette`:`\u{1F6CD}\uFE0F Le n\xB0 ${t.n} emporte : il lui faut un sachet`);return}i&&([c.carrying,...c.second].forEach(s=>{s.userData.pour===t&&(s.userData.pour=null)}),i.pour=t),En=t,am=performance.now()+25e3,om=0});function Zw(n){var t;if(!n.handFish)return;let e=n.grabBin;Pt[e].length<Qs?Pt[e].push(n.handFish.size):jt.push(n.handFish.size),(t=n.handFish.mesh.parent)==null||t.remove(n.handFish.mesh),n.handFish=null,Dt()}function Jw(n){var t;let e=c.carrying.userData;e.fish=n.order.fish,e.fishSize=n.handFish.size,(t=n.handFish.mesh.parent)==null||t.remove(n.handFish.mesh),n.handFish=null,Pi(c.carrying)}function Kw(n){if(n.accused=!0,n.order.realFish>n.order.fish){let e=n.order.realFish-n.order.fish;n.order.fish=n.order.realFish,n.order.total+=e,c.caught++,Bm(n),oi(n.body,be("TRICHEUR_DEMASQUE",{prix:n.order.fish}),3),te(`\u{1F440} Bien vu : +${e} F`,2.4)}else n.patience-=n.maxPatience*.2,oi(n.body,`Regarde bien, j'ai pris dans ${n.order.fish} !`,3),$e("bad")}function Qw(n){var e,t;n.caught=!0,n.stoleT=0,n.mode==="steal"?(n.mode="wait",n.body.rotation.y=Math.PI):(c.stolenCubes-=25,c.cubes++,Dt()),n.body.children[4].rotation.set(0,0,0),(t=(e=n.cubeMesh)==null?void 0:e.parent)==null||t.remove(n.cubeMesh),c.money+=25,c.cash+=25,c.recette+=25,c.caught++,te(`\u{1F9C2} ${be("VOLEUR_CUBE_ATTRAPE")} +25 F`,3),St()}var Om={att:{name:"atti\xE9k\xE9 +50",img:["market/attieke","+50"],price:50},oil:{name:"huile",img:["market/huile"],price:0},fish:{name:"poisson 150",img:["ui/fish","150"],price:150}},cm=n=>{var e;return((e=Om[n.need])==null?void 0:e.price)||0},um=n=>({att:"atti\xE9k\xE9",oil:"huile",fish:"poisson"})[n.need];function nb(n){n.mode="refill",n.need=tn(["att","att","oil","fish"]),n.patience=n.maxPatience=45*B_(),n.body.children[4].rotation.x=Math.PI;let e=document.createElement("div");e.className="bubble",ae("hud").prepend(e),n.bubble=e,e.innerHTML=`<div class="ord">${Bn(...Om[n.need].img)}</div><div class="pat"><i></i></div>`,oi(n.body,be("RAJOUT_DEMANDE",{quoi:um(n)}),3.4)}function eA(n){let e=n.plate.userData;Y.remove(n.plate),n.need==="att"&&(e.att=0),n.need==="oil"&&(e.oil=!1),n.need==="fish"&&(e.fish=0),e.refillOf=n,er(n.plate),Pi(n.plate),n.mode="waitRefill"}function tA(n){let e=n.plate.userData;return n.need==="att"?e.att>=50:n.need==="oil"?e.oil:e.fish===150}function nA(n){if(!tA(n)){oi(n.body,be("RAJOUT_DEMANDE",{quoi:um(n)}));return}si(),delete n.plate.userData.refillOf,Y.add(n.plate),n.plate.position.set(n.seat.x,.735,-2.62),n.plate.rotation.set(0,0,0);let e=cm(n);c.money+=e,c.recette+=e,c.cash+=e,oi(n.body,be("RAJOUT_MERCI",{quoi:um(n)})),e&&(te(`+${e} F`),$e("coin")),n.body.children[4].rotation.x=0,n.bubble.remove(),n.bubble=null,n.mode="eat",n.eat=10+Math.random()*6,St()}function iA(n){c.angry++,oi(n.body,be("CLIENT_FACHE_PART"),3),$e("bad"),n.body.children[4].rotation.x=0,n.body.position.y=0,n.bubble&&(n.bubble.remove(),n.bubble=null),c.carrying===n.plate||c.second.includes(n.plate)?(Im(n.plate),dc(n.plate)):(Y.remove(n.plate),j_(n.table,n.plate,n.seat.x)),n.seat.taken=null,Lo(n)}var Jr=new D;function hm(n){return Jr.copy(n.body.position),Jr.y=1.2,Jr.distanceTo(Je.position)>7?!1:(Jr.project(Je),Jr.z<1&&Math.abs(Jr.x)<.75&&Math.abs(Jr.y)<.95)}function hi(n,e){oi(n.body,e,3),$e("bad"),n.body.userData.regarde=re}function sA(n){let e=c.carrying.userData,t=n.order;if(!e.fish)return hi(n,`\xAB ${be("CLIENT_PAS_POISSON")} \xBB`);if(e.fish!==t.fish)return hi(n,`\xAB ${be("CLIENT_MAUVAIS_BAC",{prix:t.fish})} \xBB`);let i=Tn.indexOf(t.fish)-la(e.fishSize);if(i>=2)return c.complaints=(c.complaints||0)+1,hi(n,`\xAB ${be("CLIENT_TROP_PETIT_REFUS",{prix:t.fish})} \xBB \u{1F624}`);if(e.att<t.att)return hi(n,`\xAB ${be("CLIENT_MANQUE_ATTIEKE",{att:t.att})} \xBB`);if(t.garni&&!e.garni)return hi(n,`\xAB ${be("CLIENT_MANQUE_GARNITURE")} \xBB`);if(e.cube<t.cube)return hi(n,`\xAB ${be("CLIENT_MANQUE_CUBE")} \xBB`);if(e.mayo<t.mayo)return hi(n,`\xAB ${be("CLIENT_MANQUE_MAYO")} \xBB`);if((e.egg||0)<(t.egg||0))return hi(n,`\xAB ${be("CLIENT_MANQUE_OEUF")} \xBB`);if((e.water||0)<(t.water||0))return hi(n,`\xAB ${be("CLIENT_MANQUE_EAU")} \xBB`);if((e.bottle||0)<(t.bottle||0))return hi(n,`\xAB ${be("CLIENT_MANQUE_BIDON")} \xBB`);if(!e.oil)return hi(n,`\xAB ${be("CLIENT_MANQUE_HUILE")} \xBB`);if(t.eatIn&&e.kind!=="plate")return hi(n,`\xAB ${be("CLIENT_VEUT_ASSIETTE")} \xBB`);if(!t.eatIn&&e.kind!=="sachet")return hi(n,`\xAB ${be("CLIENT_VEUT_SACHET")} \xBB`);if(!t.eatIn&&!e.tied)return hi(n,`\xAB ${be("CLIENT_ATTACHER")} \xBB`);let s=si(),r=i<0||e.att>t.att||e.cube>t.cube||e.mayo>t.mayo;i===1&&(c.complaints=(c.complaints||0)+1);let a=`\xAB ${be(i===1?"CLIENT_PETIT_RALE":r?"CLIENT_GROS_MORCEAU":"CLIENT_MERCI")} \xBB${i===1?" \u{1F612}":""}`;if(n.kind==="group"&&(a=`\xAB ${be("GROUPE_MERCI")} \xBB \u{1F465}`),e.gift&&(c.fidelity++,a=`\xAB ${be("POISSON_CADEAU")} \xBB \u{1F381}`),t.selfFish&&t.realFish>t.fish&&!n.accused&&(c.stolenFish+=t.realFish-t.fish),K_(n),n.kind==="critique"&&(c.fidelity+=3,oi(n.body,be("CRITIQUE"),3.5),setTimeout(()=>te("\u{1F4C8} Sa vid\xE9o tourne partout : plus de clients viennent te voir !",4),3500)),t.wave){YA(n,s,a);return}c.money+=t.total,c.recette+=t.total,c.cash+=t.total,c.served++,te(`+${Z0(t.total)}`),oi(n.body,a,3.2),$e("coin"),fc(n,s)}function fc(n,e){let t=n.order;if(n.slot.taken=null,t.eatIn&&Oy()){let{t:i,seat:s}=Oy();s.taken=n,n.table=i,n.seat=s,n.plate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0),n.mode="toTable",n.path=[new D(2.5,0,n.body.position.z),new D(2.5,0,-1.6),new D(s.x,0,-1.7),new D(s.x,0,-2.12)]}else{e.parent&&e.parent.remove(e),e.userData.kind==="plate"&&(c.trempe++,Dt(),te("\u{1F6CD}\uFE0F Plus de place assise : il emporte dans un sachet noir"));let i=new oe(new Qi(.1,10,8),rt(1118481,.4));i.position.set(.26,.8,.05),n.body.add(i),Lo(n)}n.bubble&&(n.bubble.remove(),n.bubble=null),St()}function Oy(){for(let n of pi)if(n.enabled){for(let e of n.seats)if(!e.taken)return{t:n,seat:e}}return null}function Lo(n){n.mode="leave";let e=n.body.position;n.path=e.z<1.8?[new D(e.x,0,-1.6),new D(2.5,0,-1.6),new D(2.5,0,2.1),new D(1.6,0,4.4),...n.sortie]:[new D(1.6,0,4.4),...n.sortie],n.sortie=n.sortie.map(t=>t.clone())}function fd(n,e){var h;let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=((h=n.body.userData.char)==null?void 0:h.A)||n0.normal,l=fi.rain>.4&&i.z>4.2?1.7:i.z>5.6||i.x>5?1.35:1,u=o.v*l*e;if(n.t+=e*o.cad*l,n.body.userData.legs.forEach((p,d)=>{p.rotation.x=Math.sin(n.t+d*Math.PI)*o.pas}),a<=u)i.x=t.x,i.z=t.z,n.path.shift();else{i.x+=s/a*u,i.z+=r/a*u;{let p=Math.atan2(s,r)-n.body.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),n.body.rotation.y+=p*Math.min(1,e*9)}}return n.path.length?!1:(n.body.userData.legs.forEach(p=>{p.rotation.x=0}),!0)}function rA(n){var e;Y.remove(n.body),(e=n.followers)==null||e.forEach(t=>Y.remove(t)),n.engin&&br.repartir(n.engin),n.bubble&&n.bubble.remove(),n.its.forEach(t=>le.splice(le.indexOf(t),1)),it.splice(it.indexOf(n),1)}function ib(n){var e,t,i,s;if(Od+=n,qw(n),c.open&&(vo-=n,vo<=0)){let r=hd(c.day,c.level);it.filter(o=>!["eat","toTable","leave"].includes(o.mode)).length<r.n?(Q_(),vo=Math.min(38,(11+Math.random()*10)*r.lent/Nw())):vo=3}for(let r of[...it]){xo=r;let a=r.body.children[4];if(r.versT>0&&(r.versT-=n),r.body.userData.regarde=r.versT>0&&((e=r.vers)!=null&&e.body.parent)?r.vers.body.position:r.mode==="wait"&&(r.handUp>0||r.patience<r.maxPatience*.5||Math.sin(Od*.5+r.arrivedAt)>-.3)?re:null,r.mode==="arrive"){if(fd(r,n))if(r.body.rotation.y=Math.PI+(Math.random()-.5)*.5,r.grabBin>=0)r.mode="grab",r.timer=1.8;else{r.mode="wait";let o=r.kind==="critique"?"CRITIQUE":{boss:"BOSS_COMMANDE",late:Math.random()<.5?"LATE_COMMANDE":"CLIENT_CHIC",coule:"COULE_COMMANDE"}[r.profil];r.kind==="group"&&(r.dit=!0,Gi(r.body,be("GROUPE_COMMANDE"),3)),r.kind==="critique"&&te("\u{1F4F2} Une critique du garba te filme : sers-la vite et bien !",4),c.up.vitres&&c.up.clim&&!r.dit&&Math.random()<.12?(r.dit=!0,Gi(r.body,be("CLIENT_VITRES"))):o&&["normal","critique"].includes(r.kind)&&!r.dit&&(r.dit=!0,Gi(r.body,be(o)))}}else if(r.mode==="grab"){if(r.timer-=n,a.rotation.x=-1.3-Math.sin(r.timer*6)*.15,r.timer<.9&&!r.handFish){let o=Pt[r.grabBin].shift();if(o===void 0)r.order.selfFish=!1,r.grabBin=-1,r.timer=0;else{let l=fa();Io(l,o),l.position.set(0,-.3,.06),a.add(l),Fd(r.body,l,"L"),r.handFish={size:o,mesh:l}}Dt()}r.timer<=0&&(a.rotation.x=-.5,r.mode="toSlot",r.path=[new D(r.slot.x,0,r.slot.z)],r.handFish&&oi(r.body,be("CLIENT_SE_SERT",{prix:r.order.fish}),3))}else if(r.mode==="toSlot")fd(r,n)&&(r.mode="wait",r.body.rotation.y=Math.PI+(Math.random()-.5)*.5);else if(r.mode==="wait"||r.mode==="steal")r.handUp>0&&(r.handUp-=n,a.rotation.x=r.handUp>0?Math.PI+Math.sin(r.handUp*14)*.25:r.handFish?-.5:0),r.stoleT>0&&(r.stoleT-=n,r.stoleT<=0&&(a.rotation.set(0,0,0),(i=(t=r.cubeMesh)==null?void 0:t.parent)==null||i.remove(r.cubeMesh))),r.kind==="thief"&&!r.stolen&&!r.caught&&r.mode==="wait"&&(r.stealIn-=n,r.stealIn<=0&&!hm(r)&&(r.mode="steal",r.timer=3.5,te("\u{1F9C2} On te vole un cube ! Suis la fl\xE8che et touche le voleur.",4),$e("bad"))),r.mode==="steal"&&(r.timer-=n,r.body.rotation.y=Math.PI+Math.atan2(Uo.position.x-r.body.position.x,1)*.6,a.rotation.x=-1.4,a.rotation.z=.5,r.timer<=0&&(r.mode="wait",r.stolen=!0,r.stoleT=10,r.body.rotation.y=Math.PI,a.rotation.x=-.4,a.rotation.z=0,r.cubeMesh=new oe(new dt(.04,.04,.04),rt(14694699)),Fd(r.body,r.cubeMesh,"L"),c.stolenCubes+=25,c.cubes=Math.max(0,c.cubes-1),Dt(),hm(r)||te(`${be("VOLEUR_CUBE_REUSSI")} \u{1F9C2}`,2.5))),r.patience-=n*(Vi.length>4?1.35:1)*(r===En&&["plate","sachet"].includes((s=c.carrying)==null?void 0:s.userData.kind)?.5:1),r.patience<=0&&(c.angry++,oi(r.body,be("CLIENT_FACHE_PART"),3),St(),$e("bad"),Zw(r),r.slot.taken=null,r.bubble.remove(),r.bubble=null,Lo(r));else if(r.mode==="toTable")fd(r,n)&&(r.mode="eat",r.eat=r.eatTotal=25+Math.random()*15+(c.up.tele?8:0),EA(r.table),r.body.rotation.y=Math.PI,r.body.position.y=-.38,r.body.remove(r.plate),Y.add(r.plate),r.plate.position.set(r.seat.x,.735,-2.62));else if(r.mode==="eat"){if(r.eat-=n,r.body.children[3].rotation.x=Math.sin(performance.now()/300)*.5-.6,c.level>=2&&!r.refillAsked&&r.eat<r.eatTotal/2&&(r.refillAsked=!0,Math.random()<.4)){r.body.children[3].rotation.x=0,nb(r);continue}r.eat<=0&&(r.body.children[3].rotation.x=0,r.body.position.y=0,Y.remove(r.plate),j_(r.table,r.plate,r.seat.x),r.profil==="boss"&&Math.random()<.6?(c.money+=100,c.recette+=100,c.cash+=100,te(`${r.who.nom} : \xAB ${be("POURBOIRE",{prix:100})} \xBB +100 F \u{1F49B}`),St()):r.profil!=="coule"&&c.up.tables&&Math.random()<.4&&(c.money+=50,c.recette+=50,c.cash+=50,te(`\xAB ${be("POURBOIRE",{prix:50})} \xBB +50 F \u{1F49B}`),St()),ca(r.seat.x+(Math.random()-.5),-1.8+Math.random()*.6),r.seat.taken=null,Lo(r))}else r.mode==="refill"||r.mode==="waitRefill"?(r.patience-=n,r.patience<=0&&iA(r)):r.mode==="leave"&&fd(r,n)&&rA(r);if(r.followers){let o=r.mode==="arrive"||r.mode==="leave";r.followers.forEach(l=>{l.position.copy(r.body.position).add(l.userData.off),l.rotation.y=r.body.rotation.y,l.userData.legs.forEach((u,h)=>{u.rotation.x=o?Math.sin(r.t+h*Math.PI+l.userData.off.x*3)*.45:0})})}}}var Vt=new D,aA=["wait","steal","wavePay","refill","waitRefill"];function sb(){let n=[],e=bn.w,t=bn.h,i=document.body.classList.contains("cmd"),s=_r.matches?i?84:78:i?106:92,r=(h,p,d,x)=>{Vt.copy(p.position),p.parent&&p.parent!==Y&&p.getWorldPosition(Vt);let f=Vt.y;Vt.y+=d;let y=Vt.distanceTo(Je.position);if(Vt.project(Je),(h.classList.contains("num")||h.classList.contains("parle"))&&Vt.z<1&&y<5&&(1-Vt.y)/2*t<s+(h.offsetHeight||30)&&(Vt.copy(p.position),Vt.y=f+1.05*(p.scale.y||1),Vt.project(Je)),!x||Vt.z>=1||Math.abs(Vt.x)>1.02||y>13){h.style.display="none";return}h.style.display="block";let m=h.offsetWidth,g=Math.max(m/2+66,Math.min(e-m/2-6,(Vt.x+1)/2*e));n.push({el:h,x:g,y:Math.max(s+h.offsetHeight,(1-Vt.y)/2*t),w:m,h:h.offsetHeight})},a=null,o=.45;for(let h of it)if(!(!Yn(h)&&h.mode!=="wait")&&(Vt.copy(h.body.position),Vt.y+=1.5,Vt.project(Je),Vt.z<1)){let p=Math.abs(Vt.x)-(h===En?.05:0)-($n&&$n.obj===h.body?1:0);p<o&&(o=p,a=h)}jw(Yn(a)?a:null);for(let h of it){if(!h.bubble)continue;h.bubble.classList.toggle("moi",h===En),h.bubble.classList.toggle("num",Yn(h)),r(h.bubble,h.body,1.92+(h.slot&&h.slot.row&&h.mode!=="eat"?.22:0),(aA.includes(h.mode)||Yn(h))&&!(Yn(h)&&Hi.some(f=>f.g===h.body)));let p=h.patience/h.maxPatience,d=h.bubble.querySelector(".nb"),x=h.bubble.querySelector(".pat i");d&&(d.style.borderColor=lm(p)),x&&(x.style.width=`${h.mode==="wavePay"?100:p*100}%`,x.style.background=lm(p))}for(let h of Hi){let p=it.find(x=>x.body===h.g),d=Yn(p)?String(p.n):"";(h.el.dataset.n||"")!==d&&(d?h.el.dataset.n=d:delete h.el.dataset.n),r(h.el,h.g,2.02,!!h.g.parent)}n.sort((h,p)=>p.y-h.y);let l=[];for(let h of n){let p=h.y;for(let d=0;d<12;d++){let x=l.find(f=>Math.abs(f.x-h.x)<(f.w+h.w)/2+2&&p>f.y-f.h-2&&p-h.h<f.y+2);if(!x)break;p=x.y-x.h-3}h.y=p,l.push(h)}let u=l.length?Math.max(0,(_r.matches?i?84:48:i?108:64)-Math.min(...l.map(h=>h.y-h.h))):0;for(let h of l)h.el.style.left=`${h.x}px`,h.el.style.top=`${h.y+u}px`}function oA(n){for(let e of[...Hi])e.reste-=n,e.reste<=0&&(e.el.remove(),Hi.splice(Hi.indexOf(e),1))}var pc=6,In=0,at=null,rs=null,Ql=0,Fm=new D(-2.55,0,2.38),lA=new D(-2.35,0,.6),rb=["Zi\xE9","Moussa","Kouam\xE9","Drissa","Yao","Bakary"],R0=9,C0=30,P0=10;function cA(n){R0-=n,C0-=n;let e=t=>t.body.position.distanceTo(Je.position)<9;if(R0<=0){R0=13+Math.random()*12;let t=Math.random()<.5,i=it.filter(r=>r.mode===(t?"eat":"wait")&&e(r)&&!r.followers),s=i.length?i:it.filter(r=>r.mode===(t?"wait":"eat")&&e(r));if(s.length){let r=tn(s),a=s.filter(l=>l!==r).sort((l,u)=>l.body.position.distanceTo(r.body.position)-u.body.position.distanceTo(r.body.position))[0],o=Gi(r.body,be(r.mode==="eat"?"BLAGUE_TABLE":r.profil==="late"&&Math.random()<.3?"CLIENT_CHIC":"BLAGUE_ATTENTE"),3.6);a&&(r.vers=a,a.vers=r,r.versT=a.versT=6,setTimeout(()=>{if(a.body.parent){Zh(a.body,2);for(let l of s)l.patience=Math.min(l.maxPatience,l.patience+5),Math.random()<.5&&Zh(l.body,1.4);$e("rire"),o&&J_()&&oi(a.body,be("BLAGUE_REPONSE"),3)}},2600))}}if(C0<=0&&(C0=34+Math.random()*30,at&&["fry","cut"].includes(at.mode)&&at.body.position.distanceTo(Je.position)<7&&Gi(at.body,be("BLAGUE_BAKARY"),3.6)),O_()&&c.open&&(P0-=n,P0<=0)){P0=15+Math.random()*14;let t=tn(it.filter(i=>["wait","eat"].includes(i.mode)).concat([null]));if(t){let i=be("MATCH");Gi(t.body,i,3.4),i.startsWith("Goo")&&($e("fete"),it.forEach(s=>{s.mode==="wait"&&(s.handUp=2.4),Zh(s.body,2.4),s.patience=Math.min(s.maxPatience,s.patience+14)}))}}}function uf(n,e){c.kg[n]=Math.max(0,+(c.kg[n]-e).toFixed(3)),c.kg[n]<(uA[n]||.005)&&(c.kg[n]=0);let t=0,i=[];for(let r of Object.values(Cn))r.items.forEach((a,o)=>{a&&a.userData.name===n&&(t+=a.userData.qty,i.push({z:r,i:o,g:a}))});let s=t-c.kg[n];for(let{z:r,i:a,g:o}of i.reverse()){if(s<=1e-6)break;o.userData.qty<=s+1e-6?(s-=o.userData.qty,r.items[a]=null,Mr.delete(o),Y.remove(o),le.splice(le.findIndex(l=>l.obj===o),1),c.stock[n]=Math.max(0,(c.stock[n]||0)-1)):(o.userData.qty=+(o.userData.qty-s).toFixed(2),s=0)}}var mc=.06,gc={Oignons:.04,Tomates:.04,Piment:.008},uA={Atti\u00E9k\u00E9:.06,Oignons:.04,Tomates:.04,Piment:.008,Huile:.02},sc=.1,dm=.015,yo=.2,cs=2,xc=6,I0=Y.children.find(n=>n.isMesh&&Math.abs(n.position.x+2.9)<.01&&Math.abs(n.position.y-.74)<.01);function Fo(){if(!I0)return;let n=c.potOil/cs;I0.visible=n>.02,I0.position.y=.48+n*.26}var vc=0;function ab(){if(c.up.congel)return"";let n=0,e=0,t=!1,i=Cn.poisson;return In&&++vc>1?(In=vc=0,t=!0):In&&e++,i.items.forEach((s,r)=>{if(!(!s||s.userData.name!=="Thon")){if(s.userData.nuits=(s.userData.nuits||0)+1,s.userData.nuits<2){e++;return}n+=s.userData.qty||wc.Thon,i.items[r]=null,Mr.delete(s),le.splice(le.findIndex(a=>a.obj===s),1),Y.remove(s),c.stock.Thon=Math.max(0,(c.stock.Thon||0)-1)}}),n?`\u{1F922} Deux nuits sans cong\xE9lateur : ${Oo("Thon",n)} g\xE2t\xE9${n>1?"s":""}.`:t?"\u{1F922} Le thon entam\xE9 avait deux jours, il s'est g\xE2t\xE9.":e?"\u{1F41F} Le thon a tenu la nuit sur la glace. Cuis-le aujourd'hui, demain il sera g\xE2t\xE9.":""}function hA(){if(In>0)return!0;let n=Cn.poisson,e=n.items.reduce((i,s,r)=>s&&(i<0||(s.userData.nuits||0)>(n.items[i].userData.nuits||0))?r:i,-1);if(e<0)return!1;let t=n.items[e];return vc=t.userData.nuits||0,In=pc,t.userData.qty=Math.ceil(t.userData.qty||wc.Thon)-1,td(t,t.userData.qty),t.userData.qty>0||(n.items[e]=null,Mr.delete(t),le.splice(le.findIndex(i=>i.obj===t),1),Y.remove(t),c.stock.Thon=Math.max(0,c.stock.Thon-1)),!0}function ob(n,e,t){let i=hs(ni.apprenti);if(!i.userData.char){let o=new oe(new dt(.3,.5,.02),rt(16118506));o.position.set(0,1,.18),i.add(o)}let s=nd(),r=ct("Ecumoire",[.573,.086,.176,-.02],Kv);s.visible=r.visible=!1,Y.add(s,r),i.position.copy(e),Y.add(i);let a={lame:s,louche:r,body:i,speed:n,name:t||tn(rb.slice(0,5)),mode:"toCut",timer:0,path:[Fm.clone()],t:0,carry:0,lastMoan:0};return a.it={obj:i,label:()=>`${a.name} (vitesse ${a.speed})`,action:()=>yA(a),canUse:()=>!c.carrying},le.push(a.it),a}at=ob(1,Fm.clone(),"Bakary");var Fy=n=>[.36,.65,1.1,1.75][Math.min(4,n.speed)-1];function mo(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=[.75,.95,1.15,1.35][Math.min(4,n.speed||3)-1],l=o*e;return n.t+=e*7.3*o,n.body.userData.legs.forEach((u,h)=>{u.rotation.x=Math.sin(n.t+h*Math.PI)*.45}),a<=l?(i.x=t.x,i.z=t.z,n.path.shift()):(i.x+=s/a*l,i.z+=r/a*l,n.body.rotation.y=Math.atan2(s,r)),n.path.length?!1:(n.body.userData.legs.forEach(u=>{u.rotation.x=0}),!0)}var dA=()=>.48+c.potOil/cs*.26,zd=[0,1].map(n=>{let e=ct("Thon_"+"AB"[n],[.15,.085,.1,-.045],oo);return e.visible=!1,Y.add(e),e});ia.forEach(n=>{n.material=ry()});var yc=hy(16,.12);yc.position.set(-2.9,.4,.6);yc.visible=!1;Y.add(yc);var sa=new Si(new Qi(1,7,5),new Fe({color:16178326,transparent:!0,opacity:.75,roughness:.1}),46),pd=new Lt;sa.frustumCulled=!1;sa.visible=!1;Y.add(sa);var _c=(n,e,t)=>Math.hypot(re.x-n,re.z-e)<t,xr=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},kd=new D,L0=new D,jl=new D,D0=new D,md=new D,zy=new ht;function Hd(n,e,t,i,s){let r=e.userData.char;if(!r)return;r.B["fore.R"].localToWorld(L0.set(-.035,-.35,.03)),jl.copy(t).sub(L0).normalize(),md.set(0,1,0).cross(jl).normalize(),D0.copy(jl).cross(md).normalize();let a=jl.clone().multiplyScalar(i);md.copy(a).cross(D0),zy.makeBasis(a,D0,md),n.quaternion.setFromRotationMatrix(zy),n.position.copy(i>0?L0:t).addScaledVector(jl,s)}function fA(n,e){let t=Math.min(5,Math.floor(e/.13)),i=e%.13/.13,s=n.body.children[3],r=n.body.children[4];if(e<.65){let a=-2.62+t*.028,o=i<.45?xr(i/.45):i<.6?1-(i-.45)/.15:0;s.rotation.x=-.55-o*.62+(i>.6?Math.sin(i*60)*.035:0),r.rotation.x=-.72,Hd(n.lame,n.body,kd.set(a,1+o*.16,2.93+(i>.6?Math.sin(i*60)*.02:0)),1,.12),i>.6&&n.coup!==t&&(n.coup=t,_c(-2.55,2.38,5)&&$e("hache"),Rn.jet(-2.55,1.02,2.84,9051928,5,{force:.5,monte:.7,taille:.007}));let l=Math.max(.15,1-e/.65);os.visible=!0,os.scale.x=l,os.position.x=-2.55-(1-l)*.06,zd.forEach((u,h)=>{let p=(e-.2-h*.26)/.1;u.visible=p>0;let d=xr(p);u.position.set(-2.5+h*.05+d*.05,.985,2.8+h*.09),u.rotation.set(0,.4+h,d*.25)})}else{os.visible=!1,n.coup=-1;let a=xr((e-.65)/.14);Hd(n.lame,n.body,kd.set(-2.6,.985,3),1,.12),s.rotation.x=-.7+Math.sin(e*90)*.12,r.rotation.x=-.8+Math.sin(e*80+1)*.12,zd.forEach((o,l)=>{o.visible=!0,o.position.set(-2.45+l*.05+a*(.33-l*.02),.985+Math.sin(a*Math.PI)*.16-a*.06,2.8+l*.09+a*(.12-l*.03)),o.rotation.set(a*3+Math.sin(e*70)*.25*a,.4+l,a*2.4),a>.9&&(o.material=ed)}),a>.9&&Math.floor(e*60)!==n.pou&&(n.pou=Math.floor(e*60),cf.souffle(-2.09,.96,2.95,{taille:.14,vie:.9,monte:.12,force:.35,couleur:16774886}),e>.86&&Rn.jet(-2.09,1.16,2.95,16777215,3,{force:.12,monte:.1,taille:.003}))}}function pA(n,e,t){let i=dA(),s=performance.now()/1e3,r=n.body.children[3];ia.forEach((h,p)=>{let d=-2.99+p*.18,x=.54+p*.12,f=xr((e-.02-p*.03)/.06),y=xr((e-.9-p*.02)/.07);f>.9&&!h.userData.plouf&&(h.userData.plouf=!0,Rn.jet(d,i+.03,x,16765562,14,{force:.8,monte:1.5,taille:.007}),_c(-2.9,.6,6)&&$e("plouf"));let m=xr((e-.42-p*.05)/.05),g=xr((e-.7-p*.05)/.05),_=Math.sin(m*Math.PI)+Math.sin(g*Math.PI);h.visible=e>.02+p*.03,h.material.userData.cuit.value=e*1.12,h.position.set(d+Math.sin(s*.7+p*3)*.02+(1-f)*.12,i+.012+Math.sin(s*8+p*2)*.004+(1-f)*.34+_*.05+y*.3,x+Math.cos(s*.6+p)*.02),h.rotation.set((m+g)*Math.PI+Math.sin(s*5+p)*.05,s*.18*(1-y)+p*1.4,Math.sin(s*6+p)*.05),y>.2&&Math.random()<t*14&&Rn.jet(h.position.x,h.position.y-.04,h.position.z,15773760,1,{force:.05,monte:0,taille:.006})}),sa.visible=e>.07&&e<.95;for(let h=0;h<46;h++){let p=ia[h%2].position,d=(s*(.9+h%5*.22)+h*.37)%1,x=h*2.4;pd.position.set(p.x+Math.cos(x)*(.055+d*.05),i+.012,p.z+Math.sin(x)*(.045+d*.05)),pd.scale.setScalar(Math.sin(d*Math.PI)*(.006+h%4*.0028)),pd.updateMatrix(),sa.setMatrixAt(h,pd.matrix)}sa.instanceMatrix.needsUpdate=!0,n.vap=(n.vap||0)-t,n.vap<=0&&(n.vap=.32,cf.souffle(-2.9+(Math.random()-.5)*.3,i+.1,.6+(Math.random()-.5)*.3,{taille:.26,vie:2.2,monte:.42,force:e<.15?.5:.26})),Math.random()<t*12&&Rn.jet(-2.9+Math.random()*.3-.15,i+.02,.6+Math.random()*.3-.15,16765562,1,{force:.35,monte:1,taille:.005});let a=e>.38&&e<.56||e>.66&&e<.84||e>.88?1:.35;r.rotation.x=-.24+Math.sin(s*(a>.5?6:2))*.13*a,n.body.children[4].rotation.x=0;let o=ia[e>.5&&e<.6||e>.75&&e<.88?1:0].position,l=xr((e-.9)/.07),u=a>.5?.02:.1;Hd(n.louche,n.body,kd.set(a>.5||l?o.x:-2.9+Math.cos(s*1.5)*u,i+.045+l*.24+(a>.5?Math.sin(s*6)*.015:0),a>.5||l?o.z+l*.05:.6+Math.sin(s*1.5)*u),-1,-.21)}var go=0,mA=Ac.map(n=>n.position.y);function wd(n){if(go<=0)return;go=Math.max(0,go-n/1.5);let e=performance.now()/1e3,t=Math.sin(go*Math.PI),i=Zs.userData.passoire;i&&(i.position.set(Math.sin(e*26)*.01*t,.035*t+Math.abs(Math.sin(e*13))*.012*t,0),i.rotation.z=Math.sin(e*26)*.035*t),Ac.forEach((s,r)=>{s.position.y=mA[r]+(.035+Math.abs(Math.sin(e*13+r))*.022)*t}),Math.random()<n*30&&Rn.jet(Zs.position.x+(Math.random()-.5)*.36,Zs.position.y+.02,Zs.position.z+(Math.random()-.5)*.28,14721072,1,{force:.03,monte:0,taille:.005}),!wd.s&&t>.3&&(wd.s=!0,_c(-2.2,-.25,6)&&$e("secoue")),go===0&&(wd.s=!1)}var ec=[];function gA(n){if(!(Ue.open||!ec.length))for(let e=ec.length-1;e>=0;e--){let t=ec[e];if(t.t===0){t.y=t.o.position.y;let r=fm.setFromObject(t.o).getCenter(new D);t.c=r}t.t+=n;let i=Math.min(1,t.t/.9),s=i<.45?1-(i/.45)**2:Math.abs(Math.sin((i-.45)/.55*Math.PI*2))*.16*(1-i);t.o.position.y=t.y+s*.7,i>=.45&&!t.pose&&(t.pose=!0,$e("porte"),Rn.jet(t.c.x,.12,t.c.z,13350807,14,{force:.8,taille:.012,monte:.5})),i>=1&&(t.o.position.y=t.y,ec.splice(e,1))}}var fm=new Vn,xA=new D;function lb(n){var i;wd(n),gA(n);let e=at,t=!!e&&e.mode==="fry"&&c.gas>=yo&&c.potOil>=sc;if(!t&&(e==null?void 0:e.mode)!=="toTray"&&ia.forEach(s=>{s.visible=!1,s.userData.plouf=!1}),t||(sa.visible=!1),(!e||e.mode!=="cut")&&zd.forEach(s=>{s.visible=!1,s.material=oo}),yc.visible=t,t&&yc.userData.vif(performance.now()/1e3),e){let s=e.body.children[3];if(e.body.userData.regarde=!t&&e.mode!=="cut"&&_c(e.body.position.x,e.body.position.z,2.2)?re:null,e.body.userData.coude=e.mode==="cut"?-.85:e.mode==="fry"?-1.3:-.95,e.body.userData.penche=e.mode==="cut"?.2:.12,e.lame.visible=e.mode==="cut"&&In>0,Qd.visible=!e.lame.visible,os.visible=e.lame.visible&&os.visible,e.louche.visible=e.mode==="fry"||e.mode==="toTray",e.mode==="toTray"){let r=e.body.rotation.y,a=kd.set(e.body.position.x+Math.sin(r)*.72-Math.cos(r)*.12,1.06+Math.sin(performance.now()/120)*.004,e.body.position.z+Math.cos(r)*.72+Math.sin(r)*.12);Hd(e.louche,e.body,a,-1,-.21),ia.forEach((o,l)=>{o.visible=!0,o.position.set(a.x+Math.cos(r)*(l-.5)*.07,a.y+.045,a.z-Math.sin(r)*(l-.5)*.07),o.rotation.set(.2,r+l,.15)})}if(e.mode!=="cut"&&(vr.visible=!1),p_.forEach((r,a)=>{r.visible=!vr.visible&&a<In}),e.mode==="toCut")mo(e,n)&&(e.mode="cut",e.timer=c.up.machine?4:9,e.body.rotation.y=0);else if(e.mode==="cut")if(!hA())e.lastMoan-=n,e.lastMoan<=0&&![...Ut].some(r=>r.userData.name==="Thon")&&((i=c.carrying)==null?void 0:i.userData.name)!=="Thon"&&(te(`${e.name} : \xAB ${be("APPRENTI_PLUS_THON")} \xBB`),e.lastMoan=25);else{e.timer-=n*Fy(e);let r=c.up.machine?4:9;fA(e,Math.max(0,Math.min(.999,1-e.timer/r))),vr.visible=In===pc&&1-e.timer/r<.26,vr.visible&&(os.visible=zd[0].visible=!1),gm&&(gm.position.x=-2.93+Math.sin(performance.now()/18)*.0015),e.timer<=0&&(s.rotation.x=0,e.body.children[4].rotation.x=0,In-=2,e.carry=2,e.mode="toFry",e.path=[lA.clone()])}else if(e.mode==="toFry")mo(e,n)&&(e.mode="fry",e.timer=13,e.body.rotation.y=-Math.PI/2);else if(e.mode==="fry"&&(c.gas<yo||c.potOil<sc))e.lastMoan-=n,e.lastMoan<=0&&(te(`${e.name} : \xAB ${be(c.gas<yo?"APPRENTI_PLUS_GAZ":"APPRENTI_PLUS_HUILE")} \xBB`,3),e.lastMoan=20);else if(e.mode==="fry")e.timer-=n*Fy(e),pA(e,Math.max(0,Math.min(1,1-e.timer/13)),n),e.timer<=0&&(s.rotation.x=0,c.gas=Math.max(0,c.gas-yo),c.potOil=Math.max(0,c.potOil-sc),Fo(),e.mode="toTray",s.rotation.x=-.5,e.path=[new D(-2.2,0,.2)]);else if(e.mode==="toTray"){if(mo(e,n)){if(e.body.rotation.y=Math.PI,jt.length+e.carry>Bd){e.lastMoan-=n,e.lastMoan<=0&&(te(`${e.name} : \xAB ${be("APPRENTI_PLATEAU_PLEIN")} \xBB`),e.lastMoan=25);return}for(let r=0;r<e.carry;r++)jt.push(Iw());e.carry=0,Dt(),go=1,s.rotation.x=0,_c(-2.2,0,6)&&$e("pop"),ia.forEach(r=>{r.visible=!1,r.userData.plouf=!1}),e.mode="toCut",e.path=[new D(-2.35,0,1.75),Fm.clone()]}}else e.mode==="fired"&&mo(e,n)&&(Y.remove(e.body,e.lame,e.louche),at=null,Ql=20)}!at&&!rs&&Ql>0&&(Ql-=n,Ql<=0&&(rs=vA())),rs&&rs.mode==="arrive"&&mo(rs,n)&&(rs.mode="wait",rs.body.rotation.y=Math.PI,te(`${rs.name} : \xAB ${be("CHERCHEUR_TRAVAIL")} \xBB \u{1F64F}`,3))}function vA(){let n=hs(ni.chercheur);n.position.set(-1.6,0,8.5),Y.add(n);let e={body:n,speed:Math.random()<.6?1:2,name:tn(rb),mode:"arrive",path:[new D(-1.5,0,2.6)],t:0};return e.it={obj:n,label:()=>`Embaucher ${e.name} (vitesse ${e.speed})`,action:()=>cb(),canUse:()=>!c.carrying&&e.mode==="wait"},le.push(e.it),e}function cb(){let n=rs;Y.remove(n.body),le.splice(le.indexOf(n.it),1),rs=null,at=ob(n.speed,n.body.position.clone()),at.name=n.name,te(`${n.name} : \xAB ${be("EMBAUCHE")} \xBB \u{1F468}\u{1F3FE}\u200D\u{1F373}`)}function ub(n){closeStaffPanel(),le.splice(le.indexOf(n.it),1),n.mode="fired",n.path=[new D(-1.9,0,n.body.position.z),new D(-1.6,0,3),new D(-1.6,0,9)],n.carry&&(n.carry=0),te(`${n.name} : \xAB ${be("APPRENTI_VIRE")} \xBB \u2026 il s'en va.`)}var N0=n=>n.speed*1500;function yA(){ko("staff")}var hb=500,ky=5,rc={salle:{titre:"Aide de salle",fait:"D\xE9barrasse, essuie les tables et balaie",prime:3e3,who:()=>ni.salle,noms:["Issouf","Modeste","Lacina"]},plonge:{titre:"Plongeuse",fait:"Lave et rince la vaisselle qui trempe",prime:3e3,who:()=>ni.plonge,noms:["Affou\xE9","Rokia","Delphine"]}},Ad=2.5,_A=new D(2.6,0,2.48),Hy=new D(2.75,0,-.6);function zm(n,e){if(c.emp[n])return;let t=hs(rc[n].who()),i={k:n,body:t,name:e||tn(rc[n].noms),mode:"libre",path:[],t:0,timer:0,pile:0};t.position.set(1.6,0,5),i.path=[new D(1.6,0,3.6),(n==="plonge"?_A:new D(Ad,0,2.2)).clone()],i.mode="va",i.puis="libre",i.outil=n==="plonge"?ql():g0(),i.outil.scale.setScalar(.8),Fd(t,i.outil),i.outil.visible=!1,n==="salle"&&(i.balai=m0(),i.balai.visible=!1,Y.add(i.balai)),Y.add(t),c.emp[n]=i,i.it={obj:t,label:()=>`${i.name} \xB7 ${rc[n].titre}`,action:()=>ko("staff"),canUse:()=>!c.carrying},le.push(i.it)}function db(n){let e=c.emp[n];e&&(e.pile&&lf(e.pile),Y.remove(e.body),e.balai&&Y.remove(e.balai),le.splice(le.indexOf(e.it),1),delete c.emp[n])}function bA(n,e){let t=n.body.position,i=(a,o)=>new D(a,0,o),s=a=>a.z>1.9?0:1,r=[];return(s(t)!==s(e)||s(t)===1)&&(t.z<1.9?r.push(i(Ad,Math.max(-1.55,t.z))):r.push(i(Ad,2.25)),r.push(i(Ad,e.z>1.9?2.25:Math.max(-1.55,e.z)))),e.z<-1.6&&r.push(i(e.x,-1.62)),r.push(e.clone()),r}function Zl(n,e,t){n.path=bA(n,e),n.mode="va",n.puis=t}function fb(n){for(let e of Object.values(c.emp)){if(!e)continue;let t=e.body.children[3],i=performance.now()/1e3;if(e.body.userData.coude=-.55,e.body.userData.penche=e.mode==="balaie"?.3:.38,e.mode==="va"){mo(e,n)&&(e.mode=e.puis,e.timer=0);continue}if(e.k==="plonge"){e.body.rotation.y=0;let s=wn.userData.eau.sale;c.trempe>0&&!mi.on?(e.outil.visible=!0,e.timer+=n,t.rotation.x=-.62+Math.sin(i*9)*.2,Math.random()<n*3&&Rn.jet(2.24,.8,2.95,16055295,2,{force:.5,monte:.7,chute:1.5}),e.timer>9&&(e.timer=0,c.trempe--,An++,s.value=Math.min(1,s.value+.05),Dt(),St(),s.value>=.9&&(s.value=ls.userData.eau.sale.value=0,wn.userData.eau.onde.value=1))):(e.outil.visible=!1,t.rotation.x=0);continue}if(e.mode==="libre"){if(e.timer+=n,t.rotation.x=0,e.timer<.6)continue;let s=pi.find(a=>a.enabled&&a.dirtyPlates.length&&e.pile<4),r=pi.find(a=>a.enabled&&a.dirty&&!a.dirtyPlates.length&&(gt==null?void 0:gt.table)!==a);if(s)e.table=s,Zl(e,new D(s.x,0,-1.72),"debarrasse");else if(e.pile)Zl(e,new D(2.1,0,2.48),"depose");else if(r)e.table=r,Zl(e,new D(r.x,0,-1.72),"essuie");else if(Vi.length){let a=Vi.find(o=>o!==(gt==null?void 0:gt.m)&&Math.abs(o.position.x)<3.2&&(o.position.z>2.1||o.position.z<-1)&&o.position.z<lt/2);if(a){e.cible=a;let o=a.position;Zl(e,new D(o.x,0,o.z>1.9?Math.max(2.25,o.z-.45):Math.min(-1.55,o.z+.45)),"balaie")}}else e.body.position.distanceTo(Hy)>.5&&Zl(e,Hy,"libre")}else if(e.mode==="debarrasse"){let s=e.table.dirtyPlates[0];s&&e.pile<4&&(s.userData.oter(),e.pile++),(!e.table.dirtyPlates.length||e.pile>=4)&&(e.mode="libre")}else if(e.mode==="depose")lf(e.pile),e.pile=0,e.mode="libre";else if(e.mode==="essuie")e.body.rotation.y=Math.PI,e.outil.visible=!0,e.timer+=n,t.rotation.x=-.8+Math.sin(i*8)*.3,e.timer>3&&(e.table.dirtyPlates.length||Y_(e.table),e.outil.visible=!1,e.mode="libre",e.timer=0);else if(e.mode==="balaie"){let s=e.cible;if(!Vi.includes(s)){e.balai.visible=!1,e.mode="libre";continue}e.timer+=n;let r=s.position;e.body.rotation.y=Math.atan2(r.x-e.body.position.x,r.z-e.body.position.z),t.rotation.x=-.7+Math.sin(i*6)*.25,e.balai.visible=!0,e.balai.position.set(r.x+Math.sin(i*6)*.15,.01,r.z),e.balai.rotation.set(-.35,e.body.rotation.y,0,"YXZ"),s.scale.setScalar(Math.max(.1,1-e.timer/2.5)),e.timer>2.5&&(X_(s,s.userData.it),e.balai.visible=!1,e.mode="libre",e.timer=0)}}}var Vi=[],MA=Ce({color:16777215,transparent:!0,roughness:.4,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = mix(vec3(0.17,0.055,0.02), vec3(0.36,0.14,0.055), b); diffuseColor.a = 1.4 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);"),SA=Ce({color:16777215,transparent:!0,roughness:1,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = b > 0.66 ? vec3(0.80,0.72,0.52) : mix(vec3(0.07,0.045,0.025), vec3(0.22,0.15,0.08), a); diffuseColor.a = 1.3 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);");function ca(n,e,t=!1){if(Vi.length>=(t?18:12)||c.up.carreaux&&Math.random()<.45||t&&c.up.vitres&&e<lt/2&&Math.random()<.8)return;let i=new oe(new Ei(.2+Math.random()*.1,20),t?MA:SA);i.rotation.x=-Math.PI/2,i.position.set(n,.006,e),Y.add(i),Vi.push(i);let s={obj:i,label:()=>c.pelle>=rm?"Pelle pleine \u{1F5D1}\uFE0F":"Balayer",action:()=>{c.pelle>=rm?te("\u{1F5D1}\uFE0F Vide d'abord la pelle dans la poubelle"):$_(i,s,t)},canUse:()=>!c.carrying};i.userData.it=s,le.push(s)}setInterval(()=>{c.open&&it.length&&ca(-1.2+Math.random()*3,2.2+Math.random()*1.4)},2e4);function Cc(n){let e=Math.max(.02,n.userData.level);n.userData.water.scale.y=.22*e,n.userData.water.position.y=-.11+.11*e,n.userData.water.visible=n.userData.level>.01}wr.forEach(Cc);function EA(n){let e=wr.find(t=>t.userData.table===n.x);if(!e||e.parent!==Y)return te(`\xAB ${be("CLIENT_PAS_CARAFE")} \xBB \u{1F975}`);if(e.userData.level<=.01)return te(`\xAB ${be("CLIENT_PAS_EAU")} \xBB \u{1F975}`);e.userData.level=Math.max(0,e.userData.level-.34),Cc(e)}function pb(n){Y.add(n),n.position.copy(n.userData.home),n.rotation.set(0,0,0)}wr.forEach(n=>le.push({obj:n,label:()=>"Prendre la carafe",action:()=>{Y.remove(n),er(n),n.position.set(.2,-.35,-.6),n.rotation.set(0,0,0)},canUse:()=>!c.carrying&&n.userData.level<.99}));pi.forEach(n=>le.push({obj:n.mesh,label:()=>"Poser la carafe",action:()=>{let e=si();pb(e)},canUse:()=>c.carrying&&c.carrying.userData.kind==="carafe"&&c.carrying.userData.table===n.x}));function U0(n){n.userData.water.position.y=.05+.78*n.userData.level,n.userData.water.visible=n.userData.level>.02}Co.forEach(n=>{U0(n),le.push({obj:n,label:()=>`Remplir la carafe (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{if(n.userData.level<.1)return te("La barrique est vide : va chercher l'eau au robinet \u{1FAA3}");n.userData.level-=.08,U0(n),c.carrying.userData.level=1,Cc(c.carrying),c.tut.carafe=1,te("Carafe pleine \u{1F4A7}")},canUse:()=>c.carrying&&c.carrying.userData.kind==="carafe"&&c.carrying.userData.level<.99}),le.push({obj:n,label:()=>`Verser le seau (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{si(),n.userData.level=Math.min(1,n.userData.level+.3),U0(n),c.tut.barrique=1,te("Barrique remplie \u{1FAA3}")},canUse:()=>c.carrying&&c.carrying.userData.kind==="seau"&&n.userData.level<.98}),le.push({obj:n,label:()=>`Barrique ${Math.round(n.userData.level*100)} %`,action:()=>te(n.userData.level<.3?"Il faut la remplir au robinet avec le seau \u{1FAA3}":"Encore de l'eau \u{1F44D}"),canUse:()=>!c.carrying})});var ua={x:3.27,z:2.18},TA=Ce({color:12172477,roughness:.32,metalness:.65},"if (vB.y > 0.62) diffuseColor.rgb = vec3(0.62,0.44,0.16); if (vB.y > 0.765) diffuseColor.rgb = vec3(0.55,0.05,0.04); diffuseColor.rgb *= 0.8 + 0.3*nn(vB*30.0);"),zo=ct("Robinet",[.185,.82,.052,0],TA);zo.rotation.y=Math.PI;zo.position.set(ua.x+.09,.05,ua.z);Y.add(zo);var wA=Ce({color:16777215,roughness:.34,side:bt},"float a = nn(vB*18.0), b = nn(vB*60.0); vec3 c = vec3(0.56,0.030,0.022); c = mix(c, vec3(0.70,0.10,0.08), 0.5*smoothstep(0.6,0.8,b)); c *= 0.82 + 0.25*a; c = mix(c, vec3(0.20,0.10,0.06), 0.55*smoothstep(0.045,0.0,vB.y+0.03*a)); diffuseColor.rgb = c;"),AA=new Fe({color:12106944,roughness:.35,metalness:.6});function mb(n=0){let e=new We,t=ct("Seau",[.31,.24,.32,0],wA),i=new We,s=ct("Anse",[.3,.18,.03,0],AA),r=sd(.128,9425124,0);return i.position.y=.215,i.rotation.x=1.35,i.add(s),r.position.y=.19,e.add(t,i,r),e.userData={kind:"seau",icon:"\u{1FAA3}",name:"Seau d'eau",h:.26,anse:i,eau:r},e.userData.niveau=a=>{r.visible=a>.03,r.position.y=.02+a*.185,r.scale.setScalar(.72+.28*a)},e.userData.niveau(n),e}var Js=mb(0);Js.position.set(ua.x-.13,0,ua.z);Y.add(Js);var ra=new oe(new un(.011,.015,1,8).translate(0,-.5,0),new Fe({color:13167864,transparent:!0,opacity:.7,roughness:.05}));ra.position.set(ua.x-.04,.7,ua.z);ra.visible=!1;Y.add(ra);function RA(){let n=mb(1);return n.userData.anse.rotation.x=.1,n}[zo,Js].forEach(n=>le.push({obj:n,label:()=>"Remplir le seau",action:()=>{gt={type:"robinet",t:0,duree:1.9,coup:-1,fin:()=>{ra.visible=!1,Js.userData.niveau(0);let e=RA();er(e),e.position.set(.2,-.52,-.62),e.rotation.set(.1,.5,0),Js.visible=!1}}},canUse:()=>!c.carrying&&Js.visible}));var Mt=n=>`${Math.round(n).toLocaleString("fr-FR")} F`,Ue={open:!1,app:"home"},Ct={},Xn=[{name:"Thon",label:"Thon",sub:"Carton de 4 thons",img:"thon",price:2400,unit:"carton",step:1,max:2},{name:"Atti\xE9k\xE9",label:"Atti\xE9k\xE9",sub:"Grand sachet, au kilo",img:"attieke",price:400,unit:"kg",step:5,max:10},{name:"Oignons",label:"Oignons",sub:"Sac filet, au kilo",img:"oignon",price:600,unit:"kg",step:1,max:4},{name:"Tomates",label:"Tomates",sub:"Cagette, au kilo",img:"tomate",price:740,unit:"kg",step:1,max:4},{name:"Piment",label:"Piment frais",sub:"Au kilo",img:"piment",price:680,unit:"kg",step:.25,max:1},{name:"Huile",label:"Huile de friture",sub:"Bidon, au litre",img:"huile",price:1060,unit:"L",step:1,max:5},{name:"Gaz",label:"Gaz butane",sub:"Petite bouteille de 6 kg",img:"gaz",price:2e3,unit:"bouteille",step:1,max:1},{name:"Cubes",label:"Cubes de bouillon",sub:"Petite bo\xEEte de 20",img:"../ui/cube_box",price:350,unit:"bo\xEEte",step:1,max:3},{name:"Mayo",label:"Mayonnaise",sub:"Paquet de 10 sachets",img:"../ui/mayo_pile",price:300,unit:"paquet",step:1,max:3}],as={};Xn.forEach(n=>{as[n.name]=n.step,Ct[n.name]=0});var us=0,Eo=[],CA=()=>(at?400+at.speed*200:0)+Object.keys(c.emp).filter(n=>c.emp[n]).length*hb,PA=["Koffi","Awa","Adama","Fanta","Serge","Mariam","Ibrahim","Christelle","Yao","Aminata","Drissa","Gr\xE2ce"],an=[],pm=()=>Ys(c.min),IA=1.1,LA=[[720,"HEURE_MIDI","\u{1F55B}"],[1090,"HEURE_SOIR","\u{1F306}"],[Yl,"HEURE_FERME","\u{1F319}"]];function DA(n){if(!c.dayStarted||ae("start").style.display!=="none"&&ae("start").style.display)return;let e=c.min;c.min=Math.min(1439,c.min+n*IA);for(let[t,i,s]of LA)e<t&&c.min>=t&&(te(`${s} ${be(i)}`,4),$e(i==="HEURE_FERME"?"level":"pop"),i==="HEURE_FERME"&&c.open&&Tm(!1));Math.floor(e)!==Math.floor(c.min)&&(ae("heure").textContent=Ys(c.min),ae("jourBarre").style.width=`${Math.max(0,Math.min(1,(c.min-zi)/(Yl-zi)))*100}%`)}function ko(n="home"){var e;Ue.open=!0,Ue.app=n,document.body.classList.add("tel"),n==="stock"&&(c.tut.stock=1),ae("phone").classList.add("on"),ae("act").style.visibility="hidden",(e=history.state)!=null&&e.tel||history.pushState({tel:1},""),Ft()}function Ar(){Ue.open=!1,document.body.classList.remove("tel"),ae("phone").classList.remove("on"),ae("act").style.visibility=""}ae("phoneX").addEventListener("click",n=>{n.stopPropagation(),Ar(),$e("tap")});ae("phone").addEventListener("pointerdown",n=>{n.stopPropagation(),Ue.dehors=n.target===ae("phone")});ae("phone").addEventListener("click",n=>{n.target===ae("phone")&&Ue.dehors&&Ar()});addEventListener("popstate",()=>{Ue.open&&Ar()});ae("phoneBtn").addEventListener("pointerdown",n=>{n.stopPropagation(),Ue.open?Ar():ko("home")});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="p"||n.key==="Tab")&&(n.preventDefault(),Ue.open?Ar():ko("home"))});var NA={stock:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',staff:'<circle cx="9" cy="8.5" r="3.4"/><path d="M3 19.5c.4-3.6 2.8-5.4 6-5.4s5.600 1.800 6 5.400"/><path d="M16 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2 .6 3.200 2.200 3.500 4.900"/>',accounts:'<path d="M5 3.500h14v17l-2.300-1.500L14.300 20.500 12 19l-2.300 1.500L7.300 19 5 20.500z"/><path d="M8.500 8.500h7M8.500 12.500h7"/>',settings:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'},UA=[{id:"market",img:"market/tomate",name:"March\xE9"},{id:"shop",img:"shop/bassines",name:"Boutique"},{id:"wave",img:"ui/mobilemoney",name:"Wave"},{id:"accounts",name:"Comptes"},{id:"stock",name:"Stock"},{id:"staff",name:"\xC9quipe"},{id:"settings",name:"R\xE9glages"}],BA=n=>n.img?`<img src="assets/${n.img}.webp" alt="">`:`<svg viewBox="0 0 24 24">${NA[n.id]}</svg>`,Gy=n=>`<img src="assets/market/${n}.webp" alt="">`,OA='<svg viewBox="0 0 18 12"><path d="M0 9h3v3H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg><svg viewBox="0 0 26 12"><path d="M0 1.500A1.500 1.500 0 0 1 1.500 0h20A1.500 1.500 0 0 1 23 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-20A1.500 1.500 0 0 1 0 10.500zM1.500 1.500v9h20v-9zM3 3h13v6H3zM24 4h1.500v4H24z" fill-rule="evenodd"/></svg>',FA=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],B0={};function mm(n){if(B0[n.nom])return B0[n.nom];let e=124,t=new Ha,i=hs(n),s=new Qn(e,e,{samples:4}),r=new Nn(20,1,.1,10),a=new ja(16774372,2.4),o=en.getRenderTarget();t.background=new Re(12174530),a.position.set(1,2,3),t.add(i,a,new Ya(16777215,10127994,1.5)),i.scale.setScalar(1),i.updateMatrixWorld(!0);let l=new Vn().setFromObject(i),u=l.max.y;r.position.set(.25,u-.14,1.75),r.lookAt(0,u-.19,0);let h=en.shadowMap.autoUpdate;en.shadowMap.autoUpdate=!1,en.setRenderTarget(s),en.render(t,r);let p=new Uint8Array(e*e*4);en.readRenderTargetPixels(s,0,0,e,e,p),en.setRenderTarget(o),en.shadowMap.autoUpdate=h,s.dispose();let d=document.createElement("canvas");d.width=d.height=e;let x=d.getContext("2d"),f=x.createImageData(e,e);for(let y=0;y<e;y++)for(let m=0;m<e;m++){let g=((e-1-y)*e+m)*4,_=(y*e+m)*4;for(let w=0;w<3;w++){let T=p[g+w]/255;f.data[_+w]=255*(T<=.0031308?T*12.92:1.055*T**(1/2.4)-.055)}f.data[_+3]=255}return x.putImageData(f,0,0),B0[n.nom]=d.toDataURL()}function Ft(){var p,d,x;if(!Ue.open)return;let n=ae("phoneScreen"),e=((p=n.querySelector(".liste,.acc,.staff,.wave"))==null?void 0:p.scrollTop)||0,t=an.length,i=`<div class="pbar"><span>${pm()}</span><span>${Ps}</span><span class="sig">${OA}</span></div>`,s=f=>`<div class="phead"><button class="back" data-go="home" aria-label="Retour">\u2039</button><b>${f}</b><span class="cash">${Mt(Ue.app==="shop"?c.epargne:c.money)}</span></div>`,r="";if(n.classList.toggle("accueil",Ue.app==="home"),Ue.app==="home")r=`<div class="home"><div class="hh"><b>${pm()}</b><span>${FA[(c.day-1)%7]}, jour ${c.day}<br>${Sm()}, niveau ${c.level}</span></div>
      <div class="apps">${UA.map(f=>`<button class="app" data-go="${f.id}"><span class="ico">${BA(f)}${f.id==="wave"&&t?`<i class="badge">${t}</i>`:""}</span>${f.name}</button>`).join("")}</div></div>`;else if(Ue.app==="market"){let f=Xn.reduce((m,g)=>m+Ct[g.name]*g.price,0),y=Xn.filter(m=>Ct[m.name]).length;r=s("March\xE9")+`<div class="outils"><span>Panier : <b>${y?`${y} article${y>1?"s":""}, ${Mt(f)}`:"touche \xAB Ajouter \xBB"}</b></span>${y?'<button class="vb red" data-vide>Vider</button>':""}<button class="buy r" data-buy ${!y||f>c.money||us>0?"disabled":""}>${us>0?"Livraison en route":f>c.money?"Caisse trop juste":"Commander"}</button></div>
      ${Gd()?`<div class="outils depanne"><span>Plus assez d'argent ? Le quartier t'aide, une fois par jour.</span><button class="buy r" data-depanne>Panier gratuit</button></div>`:""}<div class="liste">${Xn.map(m=>`<div class="art"><img src="assets/market/${m.img}.webp" alt=""><div><h4>${m.label}</h4><p>${m.sub} \xB7 en stock : ${qA(m.name)}</p><div class="px">${Mt(m.price)} / ${m.unit}</div></div>
        <div class="dr"><span class="qty"><button data-m="${m.name}">\u2212</button><b>${as[m.name]} ${m.unit}</b><button data-p="${m.name}">+</button></span><button class="add" data-add="${m.name}"${Ct[m.name]>=m.max?" disabled":""}>${Ct[m.name]>=m.max?`${+Ct[m.name].toFixed(2)} : pour 2 jours`:Ct[m.name]?`Panier : ${+Ct[m.name].toFixed(2)}`:`Ajouter ${Mt(as[m.name]*m.price)}`}</button></div></div>`).join("")}</div>`}else if(Ue.app==="wave")r=s("Wave")+`<div class="wave"><div class="wbal">Re\xE7u aujourd'hui, en argent du jeu<b>${Mt(c.waveIn)}</b></div>
      ${an.length?'<div class="wsub">Ils disent avoir pay\xE9</div>':""}
      ${an.map((f,y)=>`<div class="wrow pend"><span>${f.from}<br><small>${Mt(f.amount)} \xB7 ${f.arrived?"re\xE7u, c'est bon":Er(f)?"rien re\xE7u, il n'a pas pay\xE9":"en route, attends un peu\u2026"}</small></span>
        <span>${f.arrived?`<button data-ok="${y}">Laisser partir</button>`:Er(f)?`<button data-claim="${y}">R\xE9clamer</button><button class="red" data-chasse="${y}">Chasser</button>`:""}</span></div>`).join("")}
      <div class="wsub">Transactions</div>
      ${c.waveLog.length?c.waveLog.slice(-8).reverse().map(f=>`<div class="wrow"><span>${f.from}<br><small>${f.time}</small></span><b class="in">+${Mt(f.amount)}</b></div>`).join(""):`<div class="empty">Aucun paiement pour l'instant.</div>`}</div>`;else if(Ue.app==="accounts"){let f=CA(),y=c.recette-f,m=c.dayStarted&&!c.open&&it.length===0,g=Math.max(0,y),_=sf(),w=Math.max(0,c.money-f),T=Math.min(w,Math.round(g*Ue.ep/100/25)*25),R=Math.min(w-T,Math.round(g*Ue.pay/100/25)*25),S=(v,E,P="")=>`<div class="row ${P}"><span>${v}</span><b>${E}</b></div>`;r=s(`Comptes du jour ${c.day}`)+`<div class="acc"><div class="col">${S("Recette",Mt(c.recette),"big")}${S(`${Gy("billets")}Esp\xE8ces`,Mt(c.cash))}${S('<img src="assets/ui/mobilemoney.webp" alt="">Wave',Mt(c.waveIn))}
      ${c.lostWave?S("Wave jamais re\xE7us",`\u2212${Mt(c.lostWave)}`,"neg"):""}${c.stolenFish?S("Poisson pay\xE9 moins cher",`\u2212${Mt(c.stolenFish)}`,"neg"):""}${c.stolenCubes?S("Cubes vol\xE9s",`\u2212${Mt(c.stolenCubes)}`,"neg"):""}
      ${S("Clients servis",c.served)}${S("Partis f\xE2ch\xE9s",c.angry,c.angry?"neg":"")}${c.complaints?S("Plaintes",c.complaints):""}${c.caught?S("Malins attrap\xE9s",c.caught):""}${S("Salaires",`\u2212${Mt(f)}`)}${S("B\xE9n\xE9fice",Mt(y),`big ${y<0?"neg":""}`)}</div>
      <div class="col"><div class="sub">Objectif du niveau ${c.level} ${S_()?"atteint":""}</div>${S("Clients servis",`${c.served} / ${_.served}`,c.served>=_.served?"":"neg")}${S("Recette",`${Mt(c.recette)} / ${Mt(_.recette)}`,c.recette>=_.recette?"":"neg")}${S("F\xE2ch\xE9s au maximum",`${c.angry} / ${_.angry}`,c.angry<=_.angry?"":"neg")}
      ${m?`<label>J'\xE9pargne ${Ue.ep} % <b>${Mt(T)}</b><input id="rEp" type="range" min="0" max="100" step="10" value="${Ue.ep}"></label>
        <label>Je me paie ${Ue.pay} % <b>${Mt(R)}</b><input id="rPay" type="range" min="0" max="100" step="10" value="${Ue.pay}"></label>
        ${S("\xC9pargne en tout",Mt(c.epargne+T))}${S("Caisse demain matin",Mt(Math.max(0,c.money-f-T-R)),"big")}
        <button class="sleep" data-sleep>Aller dormir</button>`:`${S(`${Gy("portemonnaie")}\xC9pargne`,Mt(c.epargne))}${S("Ma poche",Mt(c.poche))}
        <div class="hint">${c.open?"Ferme la boutique et sers les derniers clients pour faire les comptes.":c.dayStarted?"Il reste des clients \xE0 servir.":"Ouvre la boutique pour commencer la journ\xE9e."}</div>`}</div></div>`,Ue.salary=f,Ue.epAmt=T,Ue.payAmt=R}else if(Ue.app==="staff"){let f=at,y=m=>`<span class="jauge">${[1,2,3,4].map(g=>`<i class="${g<=m?"on":""}"></i>`).join("")}</span>`;r=s("\xC9quipe")+`<div class="staff">${f?`<div class="emp"><img class="vide" src="${mm(ni.apprenti)}" alt=""><div><b>${f.name}</b>, d\xE9coupe et friture<br>Vitesse ${y(f.speed)}<br><small>${Mt(400+f.speed*200)} par jour</small></div>
      <div class="bt"><button data-train ${f.speed>=4||c.money<N0(f)?"disabled":""}>${f.speed>=4?"Au maximum":`Former, ${Mt(N0(f))}`}</button><button class="red" data-fire>Virer</button></div></div>`:`<div class="empty">Personne \xE0 la friture.${rs?" Un jeune attend devant pour demander du travail.":""}</div>`}
      ${Object.entries(rc).map(([m,g])=>{let _=c.emp[m],w=c.level<ky;return`<div class="emp"><img class="vide" src="${mm(g.who())}" alt=""><div><b>${_?_.name:g.titre}</b>${_?`, ${g.titre.toLowerCase()}`:""}<br>${g.fait}<br><small>${Mt(hb)} par jour</small></div>
        <div class="bt">${_?`<button class="red" data-vire="${m}">Virer</button>`:`<button data-engage="${m}" ${w||c.money<g.prime?"disabled":""}>${w?`Au niveau ${ky}`:`Engager, ${Mt(g.prime)}`}</button>`}</div></div>`}).join("")}</div>`}else Ue.app==="settings"?r=s("R\xE9glages")+`<div class="acc"><div class="col">
      <label class="tog"><span>Sons</span><input type="checkbox" data-aud="sfx" ${de.on.sfx?"checked":""}></label>
      <label class="tog"><span>Musique</span><input type="checkbox" data-aud="music" ${de.on.music?"checked":""}></label>
      ${Qp()?`<button class="sleep" data-plein>${Wh()?"Quitter le plein \xE9cran":"Plein \xE9cran"}</button>`:""}
      <button class="sleep" data-tuto>Revoir le tutoriel</button></div>
      <div class="col"><div class="hint">La partie se garde toute seule, m\xEAme en pleine journ\xE9e. Continue toujours dans le m\xEAme navigateur.</div>
      <button class="sleep red" data-reset>Effacer la partie et recommencer</button></div></div>`:Ue.app==="stock"?r=s("Stock")+$A():Ue.app==="shop"&&(r=s("Boutique")+XA());n.innerHTML=i+r;{let f=n.querySelector(".liste,.acc,.staff,.wave");f&&Ue.vu===Ue.app&&(f.scrollTop=e),Ue.vu=Ue.app}n.querySelectorAll("[data-go]").forEach(f=>{f.onclick=()=>{Ue.app=f.dataset.go,Ue.app==="stock"&&(c.tut.stock=1),Ft()}}),n.querySelectorAll("[data-m]").forEach(f=>{f.onclick=()=>{{let y=Xn.find(m=>m.name===f.dataset.m);as[y.name]=Math.max(y.step,as[y.name]-y.step)}Ft()}}),n.querySelectorAll("[data-p]").forEach(f=>{f.onclick=()=>{{let y=Xn.find(m=>m.name===f.dataset.p);as[y.name]=Math.min(y.max,as[y.name]+y.step)}Ft()}}),n.querySelectorAll("[data-add]").forEach(f=>{f.onclick=()=>{let y=Xn.find(g=>g.name===f.dataset.add),m=Ct[y.name]+as[y.name];Ct[y.name]=Math.min(y.max,m),Ft()}}),n.querySelectorAll("[data-filtre]").forEach(f=>{f.onclick=()=>{Ue.filtre=f.dataset.filtre,Ue.vu="",Ft()}});{let f=n.querySelector("[data-vide]");f&&(f.onclick=()=>{Xn.forEach(y=>{Ct[y.name]=0}),Ft()})}let a=n.querySelector("[data-buy]");a&&(a.onclick=kA);{let f=n.querySelector("[data-depanne]");f&&(f.onclick=zA)}(d=n.querySelector("[data-plein]"))==null||d.addEventListener("click",async()=>{Wh()?await Lv():await e0(),Ft()}),n.querySelectorAll("[data-ok]").forEach(f=>{f.onclick=()=>Gm(+f.dataset.ok)}),n.querySelectorAll("[data-chasse]").forEach(f=>{f.onclick=()=>yb(+f.dataset.chasse)}),n.querySelectorAll("[data-claim]").forEach(f=>{f.onclick=()=>JA(+f.dataset.claim)}),ae("rEp")&&(ae("rEp").oninput=f=>{Ue.ep=+f.target.value,Ft()},ae("rPay").oninput=f=>{Ue.pay=+f.target.value,Ft()}),n.querySelectorAll("[data-aud]").forEach(f=>{f.onchange=()=>Db(f.dataset.aud,f.checked)}),(x=n.querySelector("[data-tuto]"))==null||x.addEventListener("click",()=>{Ar(),xf()});let o=n.querySelector("[data-reset]");o&&(o.onclick=()=>{if(!o.dataset.sure){o.dataset.sure=1,o.textContent="Appuie encore pour tout effacer";return}M3(),location.reload()}),n.querySelectorAll("[data-shop]").forEach(f=>{f.onclick=()=>xb(f.dataset.shop)});let l=n.querySelector("[data-sleep]");l&&(l.onclick=QA);let u=n.querySelector("[data-train]");u&&(u.onclick=()=>{c.money-=N0(at),at.speed++,St(),te(`${at.name} : \xAB ${be("APPRENTI_FORME")} \xBB \u{1F4AA}`),Ft()}),n.querySelectorAll("[data-engage]").forEach(f=>{f.onclick=()=>{let y=f.dataset.engage;c.money-=rc[y].prime,zm(y),te(`${c.emp[y].name} : \xAB ${be(y==="plonge"?"PLONGEUSE_EMBAUCHE":"SALLE_EMBAUCHE")} \xBB`,3),St(),Ft()}}),n.querySelectorAll("[data-vire]").forEach(f=>{f.onclick=()=>{let y=c.emp[f.dataset.vire].name;db(f.dataset.vire),te(`${y} : \xAB ${be("APPRENTI_VIRE")} \xBB`),Ft()}});let h=n.querySelector("[data-fire]");h&&(h.onclick=()=>{ub(at),Ft()})}Ue.ep=20;Ue.pay=20;var Gd=()=>c.depanne!==c.day&&c.money+c.epargne<2500&&(!!tg()||c.gas<1&&us<=0);function zA(){Gd()&&(c.depanne=c.day,c.gas<2&&(c.gas+=2),Eo=[{name:"Atti\xE9k\xE9",qty:2},{name:"Oignons",qty:.5},{name:"Tomates",qty:.5},{name:"Piment",qty:.1},{name:"Huile",qty:1},{name:"Thon",qty:2}],us=6,te("\u{1F91D} Le quartier te d\xE9panne : un panier gratuit arrive.",5),St(),Ft())}function kA(){let n=Xn.reduce((e,t)=>e+Ct[t.name]*t.price,0);c.money-=n,Eo=[];for(let e of Xn){if(Ct[e.name]&&e.name==="\u0152ufs")c.eggs=(c.eggs||0)+15*Ct[e.name];else if(Ct[e.name]&&e.name==="Eau")c.waterSachets+=20*Ct[e.name];else if(Ct[e.name]&&e.name==="Bidons")c.bottles+=12*Ct[e.name];else if(Ct[e.name]&&e.name==="Cubes")c.cubes+=20*Ct[e.name];else if(Ct[e.name]&&e.name==="Mayo")c.mayoSachets+=10*Ct[e.name];else if(Ct[e.name]&&e.name==="Gaz")c.gas=Math.min(2*xc,c.gas+xc*Ct[e.name]);else if(e.name==="Thon")for(let t=0;t<Ct.Thon;t++)Eo.push({name:"Thon",qty:wc.Thon});else Ct[e.name]&&Eo.push({name:e.name,qty:Ct[e.name]});Ct[e.name]=0}us=20,Dt(),St(),Ft(),te("Commande pay\xE9e \u2714 Le pousse-pousse arrive \u{1F6FA}")}var gr=null,tc=null,ac=null,gd=0;function gb(n){let e=tc.getContext("2d");e.fillStyle="#2f8f3a",e.fillRect(0,0,256,144),e.strokeStyle="#e8f5e8",e.lineWidth=2,e.strokeRect(8,8,240,128),e.beginPath(),e.moveTo(128,8),e.lineTo(128,136),e.stroke(),e.beginPath(),e.arc(128,72,18,0,Math.PI*2),e.stroke();for(let t=0;t<10;t++){let i=128+Math.sin(n*.7+t*1.7)*100,s=72+Math.cos(n*.9+t*2.3)*50;e.fillStyle=t<5?"#f28a2f":"#ffffff",e.fillRect(i-3,s-4,6,8)}e.fillStyle="#fff",e.beginPath(),e.arc(128+Math.sin(n*1.3)*90,72+Math.sin(n*1.7)*45,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(6,6,74,16),e.fillStyle="#fff",e.font="bold 12px sans-serif",e.fillText("CIV 1 - 0 ",10,18),ac.needsUpdate=!0}var HA=n=>Ce({color:16777215,roughness:n?.5:.16,metalness:.02},`vec2 q = vB.xy / 0.40, i = floor(q), f = fract(q) - 0.5; float d = abs(f.x) + abs(f.y), r = length(f), m = mod(i.x + i.y, 2.0);
  vec3 c = ${n?"mix(vec3(0.33,0.34,0.35), vec3(0.43,0.44,0.45), m)":"mix(vec3(0.86,0.83,0.76), vec3(0.80,0.77,0.69), m)"};
  ${n?"c *= 0.92 + 0.1*step(0.5, fract((f.x+f.y)*9.0));":"if (abs(d-0.36) < 0.025 || abs(r-0.13) < 0.018) c = vec3(0.09,0.26,0.36); if (r < 0.06) c = vec3(0.70,0.33,0.07); if (d > 0.80) c = vec3(0.09,0.26,0.36);"}
  c *= 0.95 + 0.07*nn(vec3(vB.xy*5.0,1.0)); if (max(abs(f.x),abs(f.y)) > 0.488) c = vec3(0.42,0.40,0.36); diffuseColor.rgb = c;`),GA=new Fe({color:12574952,transparent:!0,opacity:.17,roughness:.03,metalness:.35,side:bt,depthWrite:!1}),xd=new Fe({color:12896717,roughness:.35,metalness:.5});function VA(){let n=(a,o,l,u,h=2.75,p=0)=>{let d=new We;d.position.set(a,p,o),d.rotation.y=u,d.add(ct("Chassis",[l,h,.07,0],xd));let x=new oe(new dt(l-.06,h-.08,.012).translate(0,h/2,0),GA);return d.add(x),Y.add(d),d},e=lt/2,t=[-3.5,-2.45,-1.4,-.35,.7],i=[.7,2.45];for(let a=0;a<4;a++)n((t[a]+t[a+1])/2,e,t[a+1]-t[a],0);n(2.975,e,1.05,0),jn.push({x0:-3.5,x1:i[0],z0:e-.04,z1:e+.04},{x0:i[1],x1:3.5,z0:e-.04,z1:e+.04}),n(i[0],e+.42,.86,Math.PI/2,2.2),n(i[1],e+.42,.86,Math.PI/2,2.2);for(let a of[-1,1])for(let o of[0,1])n(a*zt/2,hn+.525+o*1.05,1.05,Math.PI/2,2.37,.38);ze(zt+.14,.12,.12,xd,0,2.75,e);for(let a of[-1,1])ze(.12,.12,e-hn,xd,a*zt/2,2.75,(e+hn)/2);let s=new oe(new Wn(zt+.2,e-hn+.35).rotateX(-Math.PI/2+.03),new Fe({color:13625066,transparent:!0,opacity:.38,roughness:.3,side:bt}));s.position.set(0,2.92,(e+hn)/2),Y.add(s);for(let a=-3;a<=3;a+=1.5)ze(.05,.06,e-hn,xd,a,2.84,(e+hn)/2);let r=rt(14864290,.8);ze(zt,.32,.1,r,0,Ci-.02,-lt/2);for(let a of[-1,1])ze(.1,.26,$d,r,a*zt/2,Ci-.02,Xd);h_()}var km=new od(Y,Ci),na={scene:Y,box:ze,cyl:on,label:cc,mat:rt,solids:jn,CT:ue,TOP:Ot,W:zt,D:lt,COV:hn,WALL_H:Ci,tables:pi,carafes:wr,state:c,toileCiree:rw,devantComptoir:aw,washBasin:v_,rinseBasin:y_,savon:ef,bins:ri,murets:o_,poteaux:l_,tableEau:x_,lumieres:km};function Hm(n){if(c.up[n]=!0,py(n,na),n==="porcelaine"&&(An=Math.min(X0,An+4),Dt()),n==="evier"&&([wn,ls].forEach(e=>{e.userData.eau.sale.value=0}),le.push({obj:na.evier,label:()=>`Poser \xE0 tremper (${c.carrying.userData.pile})`,action:()=>{let e=si();lf(e.userData.pile)},canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="dirty"}},{obj:na.evier,label:()=>`Laver la vaisselle (${c.trempe})`,action:()=>{Bo.visible=!1,mi.start()},canUse:()=>!c.carrying&&c.trempe>0})),n==="assiettes"&&(An=Math.min(X0,An+4),Dt()),n==="peinture"&&a_.forEach(e=>{e.material=nw}),n==="carreaux"&&ew.forEach((e,t)=>{e.material=HA(t===1)}),n==="vitres"&&(_0(na),VA()),n==="ventilo"){gr=new We;let e=new oe(new un(.02,.02,.5,8),rt(14540253));e.position.y=-.25,gr.add(e);let t=new We;t.position.y=-.5,gr.add(t);for(let i=0;i<4;i++){let s=ct("Pale",[.56,.04,.13,-.02],rt(16118506,.5));s.position.x=.3;let r=new We;r.rotation.y=i*Math.PI/2,r.add(s),t.add(r)}gr.userData.hub=t,gr.position.set(0,Ci,-2.6),Y.add(gr)}if(n==="tele"){{let t=ct("Tele",[.98,.6,.06,0],mn(789775,.25));t.position.set(-.1,1.74,-lt/2+.12),Y.add(t)}tc=document.createElement("canvas"),tc.width=256,tc.height=144,ac=new ti(tc),ac.colorSpace=Xt;let e=new oe(new Wn(.86,.49),new Mi({map:ac}));e.position.set(-.1,2.05,-lt/2+.158),Y.add(e),gb(0)}if(n==="glaciere"&&(Rs.visible=bm.visible=!0,jn.push({x0:Rs.position.x-.225,x1:Rs.position.x+.225,z0:Rs.position.z-.17,z1:Rs.position.z+.17}),c.waterSachets=20,Xn.find(e=>e.name==="Eau")||(Xn.push({name:"Eau",label:"Eau en sachet",sub:"Paquet de 20 sachets",img:"eau",price:500,unit:"paquet",step:1,max:3}),as.Eau=1,Ct.Eau=0)),n==="bidons"){let e=new We;Y.add(e);for(let t=0;t<6;t++){let i=ct("Bouteille",[.068,.2,.068,0],$l),s=ct("Bouteille",[.03,.026,.03,0],mn(2060213,.4));i.position.set(ue.x+1.92+t%3*.12,.45,ue.z+.09+Math.floor(t/3)*.11),s.position.copy(i.position).add(new D(0,.186,0)),e.add(i,s)}le.push({obj:e,label:()=>`Bidon d'eau +1 (${c.bottles})`,action:()=>{c.bottles--,c.carrying.userData.bottle=(c.carrying.userData.bottle||0)+1,Pi(c.carrying)},canUse:()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet")&&c.bottles>0&&(c.carrying.userData.bottle||0)<2}),c.bottles=12,Xn.find(t=>t.name==="Bidons")||(Xn.push({name:"Bidons",label:"Bidons d'eau",sub:"Pack de 12",img:"bidon",price:900,unit:"pack",step:1,max:2}),as.Bidons=1,Ct.Bidons=0)}if(n==="distrib"){let e=Qe(ze(.33,.98,.32,mn(15659248,.3),-3.24,0,-2.3,{solid:!0}),"Fontaine");e.rotation.y=Math.PI/2;{let t=ct("Bonbonne",[.27,.4,.27,0],new Fe({color:5940956,transparent:!0,opacity:.55,roughness:.08}));t.rotation.x=Math.PI,t.position.set(-3.24,1.36,-2.3),Y.add(t)}le.push({obj:e,label:()=>"Remplir la carafe (eau fra\xEEche)",action:()=>{c.carrying.userData.level=1,Cc(c.carrying),te("Carafe pleine d'eau fra\xEEche \u2744\uFE0F\u{1F4A7}")},canUse:()=>c.carrying&&c.carrying.userData.kind==="carafe"&&c.carrying.userData.level<.99})}if(n==="congel"){{let e=ze(.98,.89,.63,rt(15856886,.3),-1.9,0,3.55,{solid:!0});Qe(e,"Congel"),e.rotation.y=Math.PI}ze(.06,.06,.01,2273354,-1.55,.7,3.245)}if(n==="clim"&&Qe(ze(.95,.31,.24,rt(16250869,.35),1.4,2,-lt/2+.19),"Clim"),n==="table3"){let e=pi[2];e.enabled=!0,e.parts.forEach(t=>{t.visible=!0}),jn.push({x0:e.x-.6,x1:e.x+.6,z0:-3.15,z1:-2.45},{x0:e.x-.6,x1:e.x+.6,z0:-2.29,z1:-2.01},{x0:e.x-.6,x1:e.x+.6,z0:-3.64,z1:-3.36})}if(n==="tables"&&pi.forEach(e=>{e.mesh.material=rt(3112912,.4),e.parts[1].material=e.parts[2].material=rt(15263976,.4)}),n==="lavabo"&&(Qe(ze(.2,.8,.2,rt(16053488,.2),-1,0,3.6,{solid:!0}),"Lavabo_Pied"),Qe(on(.25,.18,.15,new Fe({color:16316660,roughness:.15,side:bt}),-1,.78,3.6),"Lavabo"),ze(.05,.25,.05,11579568,-1,.94,3.42)),n==="machine"){let e=ct("Machine",[.34,.3,.25,0],ad);e.position.set(-2.93,.85,2.7),e.rotation.y=.35,Y.add(e),gm=e}if(n==="oeufs"){ze(.45,.85,.45,9067058,ue.x+2.05,0,ue.z-.55,{solid:!0}),Vy=on(.17,.13,.1,16118506,ue.x+2.05,.85,ue.z-.55);for(let e=0;e<6;e++){let t=new oe(new Qi(.035,10,8),rt(15983555));t.scale.y=1.3,t.position.set(ue.x+2+e%3*.05,.98,ue.z-.59+Math.floor(e/3)*.07),Y.add(t)}c.eggs=15,le.push({obj:Vy,label:()=>`\u0152uf +1 (${c.eggs} restants)`,action:()=>{c.eggs--,c.carrying.userData.egg=(c.carrying.userData.egg||0)+1,Pi(c.carrying)},canUse:()=>ai()&&c.eggs>0&&(c.carrying.userData.egg||0)<2}),Xn.find(e=>e.name==="\u0152ufs")||(Xn.push({name:"\u0152ufs",label:"\u0152ufs",sub:"Demi-plaquette de 15",img:"oeufs",price:1200,unit:"plaq.",step:1,max:2}),as.\u0152ufs=1,Ct.\u0152ufs=0)}if(n==="enseigne"){let e=ea=cc(Id(Ps),3.2,.9,0,Ec,Sc+.015,0,u_);e.material.emissive=new Re(16774368),e.material.emissiveIntensity=.55,e.material.emissiveMap=e.material.map,h_()}}var Vy=null,gm=null;function WA(n){if(gr&&(gr.userData.hub.rotation.y+=n*9),na.enceinte&&c.open){let e=1+Math.max(0,Math.sin(performance.now()/1e3*11.5))*.03;na.enceinte.scale.setScalar(e)}ac&&(gd+=n,Math.floor(gd*12)!==Math.floor((gd-n)*12)&&gb(gd))}function xb(n){let e=uo.find(t=>t.id===n);if(!(c.up[n]||c.epargne<e.price||e.needs&&!c.up[e.needs]||c.level<(e.lvl||1))){c.epargne-=e.price,Hm(n),$e("level"),te(`\u{1F6E0}\uFE0F ${e.name} : ${be("AMELIORATION")}`,3);{let t=na[n];t!=null&&t.isObject3D&&fm.setFromObject(t).getSize(xA).length()<3.2&&!fm.isEmpty()&&ec.push({o:t,t:0})}St(),Ft()}}function qA(n){return{Eau:`${c.waterSachets} sachets`,Bidons:`${c.bottles} bidons`,\u0152ufs:`${c.eggs||0} \u0153ufs`,Cubes:`${c.cubes} cubes`,Mayo:`${c.mayoSachets} sachets`,Gaz:`${Math.round(c.gas/xc*100)} % bouteille`,Thon:Oo("Thon",To("Thon"))}[n]??`${+To(n).toFixed(2)} ${rf[n]||"kg"}`}function To(n){if(n in c.kg)return c.kg[n];let e=wc,t=0,i=0;for(let s of Object.values(Cn))for(let r of s.items)r&&r.userData.name===n&&(t+=r.userData.qty||e[n],i++);return t+=Math.max(0,(c.stock[n]||0)-i)*e[n],t}function fo(n){let e=Math.max(12,c.hier||20),t={Thon:(To("Thon")*pc+In+jt.length+Pt.reduce((i,s)=>i+s.length,0))/e,Atti\u00E9k\u00E9:c.kg.Atti\u00E9k\u00E9/(e*mc*2.4),Huile:(c.kg.Huile+c.potOil)/(e*(sc/2+dm)),Gaz:c.gas/(e*yo/2),Cubes:c.cubes/(e*.45),Mayo:c.mayoSachets/(e*.25)}[n]??(c.garnis+c.kg[n]/gc[n])/(e*.75);return t<.35?'<i class="mal">\xE0 racheter</i>':t<.8?"<i>pas toute la journ\xE9e</i>":t<1.6?"<i>1 jour</i>":"<i>2 jours</i>"}function $A(){let n=(i,s,r,a)=>`<div class="row${a?" neg":""}"><span><img src="assets/${i}.webp" alt="">${s}</span><b>${r}</b></div>`,e=To("Thon"),t=(i,s,r)=>n(`market/${r}`,i,`${fo(i)}${+To(i).toFixed(2)} kg`,To(i)<s);return`<div class="acc"><div class="col"><div class="sub">R\xE9serve</div>
    ${n("market/thon","Thon",`${fo("Thon")}${e||!In?Oo("Thon",e):""}${In?`${e?", ":""}${In} morceaux`:""}`,e===0&&In===0)}${t("Atti\xE9k\xE9",.5,"attieke")}${t("Oignons",.2,"oignon")}${t("Tomates",.2,"tomate")}${t("Piment",.05,"piment")}
    ${n("market/huile","Huile",`${fo("Huile")}${+c.kg.Huile.toFixed(1)} L, faitout ${Math.round(c.potOil/cs*100)} %`,c.kg.Huile<.3)}${n("market/gaz","Gaz",`${fo("Gaz")}${Math.round(c.gas/xc*100)} %`,c.gas<1)}
    ${n("ui/cube_box","Cubes",`${fo("Cubes")}${c.cubes}`,c.cubes<4)}${n("ui/mayo_pile","Mayonnaise",`${fo("Mayo")}${c.mayoSachets}`,c.mayoSachets<3)}
    ${c.up.glaciere?n("market/eau","Sachets d'eau",c.waterSachets,c.waterSachets<5):""}${c.up.bidons?n("market/bidon","Bidons d'eau",c.bottles,c.bottles<3):""}${c.up.oeufs?n("market/oeufs","\u0152ufs bouillis",c.eggs||0,(c.eggs||0)<5):""}
    </div><div class="col"><div class="sub">Au comptoir</div>
    ${Tn.map((i,s)=>n("ui/fish",`Bac de ${i} F`,`${Pt[s].length} morceaux`,Pt[s].length===0)).join("")}
    ${n("ui/fish","Dans la passoire",`${jt.length} morceaux`)}${n("market/oignon","Bol oignon-tomate",`${c.garnis} parts`,c.garnis<2)}
    ${n("shop/assiettes","Assiettes propres",`${An} / ${Y0()}`,An<2)}${n("market/savon","Vaisselle \xE0 laver",c.trempe,c.trempe>5)}
    ${n("market/balai","Poubelle",`${c.ordures*10} %`,c.ordures>=8)}${n("market/seau","Barriques d'eau",Co.map(i=>`${Math.round(i.userData.level*100)} %`).join(" et "),Co.some(i=>i.userData.level<.2))}</div></div>`}function XA(){let n=Ue.filtre||"dispo",e=Object.keys(c.up).length,t=s=>c.level<s.lvl||s.needs&&!c.up[s.needs],i=uo.filter(s=>n==="pose"?c.up[s.id]:n==="bientot"?!c.up[s.id]&&t(s):!c.up[s.id]&&!t(s));return`<div class="outils"><div class="filtres">${[["dispo","\xC0 acheter"],["bientot","Plus tard"],["pose","Install\xE9"]].map(([s,r])=>`<button class="${n===s?"on":""}" data-filtre="${s}">${r}</button>`).join("")}</div><span class="r">Pay\xE9 avec l'\xE9pargne \xB7 <b>${e}/${uo.length}</b></span></div>
    <div class="liste">${i.map(s=>`<div class="art ${n==="bientot"?"ferme":""}"><img src="assets/shop/${s.id}.webp" alt=""><div><h4>${s.name}</h4><p>${s.desc}</p><div class="px">${Mt(s.price)}</div></div>
      <div class="dr">${c.up[s.id]?'<span class="fait">Install\xE9</span>':c.level<s.lvl?`<span class="ver">Niveau ${s.lvl}</span>`:t(s)?`<span class="ver">Apr\xE8s :<br>${uo.find(r=>r.id===s.needs).name}</span>`:`<button class="add" data-shop="${s.id}" ${c.epargne<s.price?"disabled":""}>${c.epargne<s.price?`Manque ${Mt(s.price-c.epargne)}`:"Acheter"}</button>`}</div></div>`).join("")||`<div class="art"><i></i><div><h4>${n==="pose"?"Rien d'install\xE9 pour l'instant":"Tout est achet\xE9 \xE0 ce niveau"}</h4><p>${n==="pose"?"Mets de l'argent dans l'\xE9pargne le soir, puis ach\xE8te ici.":"De nouveaux articles arrivent au prochain niveau."}</p></div></div>`}</div>`}var vb=10,O0=n=>an.find(e=>e.c===n),Er=n=>!!n&&!n.arrived&&n.t>=vb;function YA(n,e,t){n.mode="wavePay",n.waitPlate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0);let i=Math.random()<.15,s={c:n,amount:n.order.total,from:tn(PA),arriveIn:i?1/0:2+Math.random()*6,arrived:!1,t:0,cheat:i,reply:t};an.push(s),n.bubble.innerHTML=`<div class="ord"><span class="wv">Wave</span><b>${Mt(s.amount)}</b></div><div class="pat"><i></i></div>`,oi(n.body,be("WAVE_ENVOIE",{prix:s.amount}),3),Ft()}function jA(n){for(let e of[...an]){let t=e.t;if(e.t+=n,e.arrived){e.t>e.recu+8&&!(Ue.open&&Ue.app==="wave")&&Gm(an.indexOf(e));continue}if(t<vb&&Er(e)&&(te(`\u{1F4F5} Le Wave de ${e.from} n'est pas arriv\xE9. Touche-le pour le chasser.`,4.5),$e("bad"),Ft()),e.t>75){an.splice(an.indexOf(e),1),c.lostWave+=e.amount,te(`${be("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),fc(e.c,e.c.waitPlate),Ft();continue}e.arriveIn-=n,e.arriveIn<=0&&(e.arrived=!0,e.recu=e.t,c.waveIn+=e.amount,c.money+=e.amount,c.recette+=e.amount,c.waveLog.push({from:e.from,amount:e.amount,time:pm()}),te(`\u{1F4F2} Wave : +${Mt(e.amount)} de ${e.from}`),$e("wave"),St(),Ft())}us>0&&(us-=n,us<=0&&(Lb(Eo)==="here"&&te("\u{1F6FA} Ta commande est dehors, sur le pousse-pousse. Prends les sacs et range-les.",5),Ft()))}function ZA(n){let e=an.splice(n,1)[0];return c.served++,e}function Gm(n){let e=ZA(n);e.arrived?te(e.reply):(c.lostWave+=e.amount,setTimeout(()=>te(`\u{1F98A} Le Wave de ${e.from} (${Mt(e.amount)}) n'est jamais arriv\xE9\u2026 tu t'es fait avoir !`,3.5),6e3)),fc(e.c,e.c.waitPlate),Ft()}function yb(n){var s,r;let e=an.splice(n,1)[0];if(!e)return;let t=e.c,i=t.waitPlate;(s=i==null?void 0:i.parent)==null||s.remove(i),(i==null?void 0:i.userData.kind)==="plate"&&c.trempe++,t.slot.taken=null,(r=t.bubble)==null||r.remove(),t.bubble=null,c.caught++,oi(t.body,"Pardon patron, je m'en vais\u2026",3),Lo(t),$e("pop"),te(`\u{1F4AA} Chass\xE9 ! Tu as gard\xE9 ton plat${(i==null?void 0:i.userData.kind)==="plate"?", l'assiette est \xE0 laver":""}.`,3),Dt(),St(),Ft()}function JA(n){let e=an[n];if(!e.cheat){te(`\xAB ${be("WAVE_RESEAU_LENT")} \xBB`);return}an.splice(n,1),Math.random()<.6?(c.money+=e.amount,c.recette+=e.amount,c.cash+=e.amount,c.served++,te(`\xAB ${be("WAVE_PRIS_LA_MAIN")} \xBB +${Mt(e.amount)} en esp\xE8ces \u{1F605}`,3),fc(e.c,e.c.waitPlate)):(c.lostWave+=e.amount,te(`${be("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),fc(e.c,e.c.waitPlate)),St(),Ft()}var xm=!1;function KA(n){jA(n),c.dayStarted&&!c.open&&it.length===0&&!xm&&(xm=!0,te("\u{1F319} Journ\xE9e finie ! Sors ton t\xE9l\xE9phone \u2192 Comptes \u{1F4CA}",4),Ue.open&&Ue.app==="accounts"&&Ft())}function QA(){c.money-=Ue.salary+Ue.epAmt+Ue.payAmt,c.epargne+=Ue.epAmt,c.poche+=Ue.payAmt,c.money<0&&(c.epargne=Math.max(0,c.epargne+c.money),c.money=0),c.day++,c.min=zi,c.ticket=0,c.day<=10&&Ts(`jour-${c.day}`,`Jour ${c.day} atteint`);let n=S_();n&&(c.level++,c.epargne+=b0(c.level)),c.hier=c.served,c.recette=0,c.served=0,c.angry=0,c.complaints=0,c.stolenFish=0,c.stolenCubes=0,c.caught=0,c.critiqueVue=!1,c.cash=0,c.waveIn=0,c.lostWave=0,c.waveLog=[],c.dayStarted=!1,xm=!1,Ar(),St(),fi.target&&Math.random()<.6&&(fi.target=0,fi.timer=100);let e=ab();Tr(),e3(n),e&&setTimeout(()=>te(e,4),5200),n||setTimeout(()=>te(`${be("OBJECTIF_RATE")}`,5),2600)}function e3(n){let e=ae("nuit");e.innerHTML=`<div><small>Jour</small><b>${c.day}</b><i>${Ys(zi)}</i></div>`,e.classList.add("on"),ae("heure").textContent=Ys(c.min),ae("jourBarre").style.width="0%",re.x=1.6,re.z=3.2,re.yaw=Math.PI,re.pitch=0,setTimeout(()=>{e.classList.remove("on"),n&&t3()},1900)}function t3(){let n=xy[c.level]||[],e=uo.filter(i=>i.lvl===c.level).length,t=ae("fete");t.innerHTML=`<div class="fc"><div class="fn"><span>Niveau</span><b>${c.level}</b></div><div class="ft"><small>Ton nouveau titre</small><h2>${Sm()}</h2><p>\xAB ${be("NIVEAU_GAGNE")} \xBB</p>
    <div class="fl">${n.map(i=>`<div><img src="assets/${i.img}.webp" alt=""><b>${i.t}</b><small>${i.d}</small></div>`).join("")}</div>
    <div class="fb"><span>Le quartier cotise : <b>+${Mt(b0(c.level))}</b> d'\xE9pargne${e?` \xB7 ${e} article${e>1?"s":""} de plus \xE0 la Boutique`:""}</span><button data-ok>Au travail</button></div></div></div>`,t.classList.add("on"),$e("fete"),_b(),t.querySelector("[data-ok]").addEventListener("pointerdown",i=>{i.stopPropagation(),$e("tap"),t.classList.remove("on"),Tr()})}function _b(n=46){let e=ae("fete");for(let t=0;t<n;t++){let i=document.createElement("u");i.style.cssText=`left:${Math.random()*100}%;background:${["#e8edf0","#2f8f4e","#d8a31c","#c0392b","#2f7fb8"][t%5]};animation-delay:${Math.random()*.9}s;animation-duration:${1.9+Math.random()*1.6}s`,e.appendChild(i)}}setInterval(()=>{Ue.open&&Ue.app==="wave"&&Ft()},1e3);var gi=7.4,Ds=7.8,Do=12.8,No=14.6;function Vm(n,e,t,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new ti(r);return a.wrapS=a.wrapT=Br,a.repeat.set(i,s),a.colorSpace=Xt,a}var Wm=(n,e,t,i,s,r=3)=>{for(let a=0;a<i;a++)n.fillStyle=s[a%s.length],n.fillRect(Math.random()*e,Math.random()*t,r,r)},qm=Vm(256,256,(n,e,t)=>{n.fillStyle="#b0623a",n.fillRect(0,0,e,t),Wm(n,e,t,2500,["#9a5030","#c27248","#8a4a2a","#d08a5a"],3)},12,2),n3=Vm(512,256,(n,e,t)=>{n.fillStyle="#4a4744",n.fillRect(0,0,e,t),Wm(n,e,t,6e3,["#3e3b39","#57534f","#35322f"],2);for(let i=0;i<7;i++)n.fillStyle="rgba(30,28,26,.55)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,8+Math.random()*22,5+Math.random()*12,Math.random()*3,0,7),n.fill();for(let i=0;i<5;i++)n.fillStyle="rgba(176,98,58,.5)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()<.5?6:t-6,30,10,0,0,7),n.fill();n.fillStyle="rgba(235,225,200,.75)";for(let i=10;i<e;i+=64)n.fillRect(i,t/2-3,34,6)},6,1);function hf(n,e,t,i,s,r=0){let a=new oe(new Wn(n,e),t);return a.rotation.x=-Math.PI/2,a.position.set(i,r,s),a.receiveShadow=!0,Y.add(a),a}var Ho=200,bb=[];function df(n,e,t,i){let s=n.clone();s.repeat.set(e,t),s.needsUpdate=!0;let r=new Fe({map:s,roughness:i});return bb.push(r),r}hf(Ho,gi-lt/2+.2,df(qm,30,1),0,(lt/2-.2+gi)/2,-.01);hf(Ho,Do-Ds,df(n3,15,1),0,(Ds+Do)/2,.005);hf(Ho,No-Do+1,df(qm,30,1),0,(Do+No+1)/2,-.01);hf(Ho,lt+20,df(qm,30,4),0,lt/2-.2-(lt+20)/2,-.03);ze(Ho,.02,Ds-gi,2762274,0,-.05,(gi+Ds)/2);for(let n of[gi,Ds])ze(Ho,.1,.06,9077880,0,-.04,n);ze(2.2,.06,Ds-gi+.1,10130570,.4,0,(gi+Ds)/2);ze(1.6,.06,Ds-gi+.1,10130570,-9,0,(gi+Ds)/2);var i3=Hl(4160053),s3=Hl(6065978);function Mb(n,e,t,i,s){let r=ao(n,{feuilles:s,tronc:qv});r.position.set(e,0,t),r.scale.setScalar(i),r.rotation.y=e*2.3,Y.add(r)}function $m(n,e,t=1){if(Rt("Manguier"))return Mb("Manguier",n,e,t,i3);on(.14*t,.2*t,2.2*t,5913122,n,0,e,{solid:Math.abs(n)<8&&e<gi});let i=rt(3107370,.9),s=rt(4030256,.9);[[0,2.7,0,1.3],[.8,2.4,.3,.9],[-.7,2.5,-.2,1],[.2,3.3,-.4,.9],[-.3,2.3,.7,.8]].forEach(([r,a,o,l],u)=>{let h=new oe(new zr(l*t,1),u%2?i:s);h.position.set(n+r*t,a*t,e+o*t),h.castShadow=!0,Y.add(h)})}function Xm(n,e,t=1){if(Rt("Badamier"))return Mb("Badamier",n,e,t,s3);let i=rt(8020032,.9);for(let a=0;a<7;a++){let o=new oe(new un(.11*t,.14*t,.75*t,8),i);o.position.set(n+Math.sin(a*.25)*.25*t,(.37+a*.72)*t,e),o.rotation.z=-.06*a,o.castShadow=!0,Y.add(o)}let s=new D(n+.45*t,5.2*t,e),r=new Fe({color:4164146,side:bt,roughness:.9});for(let a=0;a<8;a++){let o=new oe(new Wn(.5*t,2.4*t),r);o.geometry.translate(0,1.2*t,0),o.position.copy(s),o.rotation.set(0,a/8*Math.PI*2,1.15+Math.sin(a)*.15,"YXZ"),o.castShadow=!0,Y.add(o)}}$m(-6.2,5,1.1);$m(8.5,13.8,1.3);$m(-14,14,1.2);Xm(8.6,6.6);Xm(-11,4.9,.95);Xm(16,6.2,1.05);var Vd=[];for(let n=-84;n<=84;n+=8)Vd.push(n);for(let n of Vd)ze(.16,6.5,.16,6965802,n,0,gi-.25),ze(1.4,.1,.1,5913120,n,6.1,gi-.25);var r3=new Fr({color:1710618});for(let n of[-.6,0,.6]){let e=[];for(let t=0;t<Vd.length-1;t++)for(let i=0;i<=1;i+=.1)e.push(new D(Vd[t]+i*8+n*0,6.15-Math.sin(i*Math.PI)*.45,gi-.25+n));Y.add(new qa(new sn().setFromPoints(e),r3))}var F0={},Wy={},Ym=n=>Wy[n]||(Wy[n]=Ce({color:n,roughness:.96},`float a = nn(vB*1.6), b = nn(vB*11.0), f = nn(vB*46.0), g = nn(vec3((vB.x+vB.z)*7.0, vB.y*0.45, (vB.x-vB.z)*7.0)), p = nn(vB*0.95+4.0);
  vec3 c = diffuseColor.rgb*(0.74+0.26*a+0.10*b+0.10*f); c = mix(c, vec3(0.27,0.26,0.24)*(0.75+0.4*b), 0.75*smoothstep(0.635,0.665,p+0.05*b)); c *= 1.0-0.38*smoothstep(0.52,0.80,g); c *= 1.0-0.5*smoothstep(0.012,0.0,abs(nn(vB*2.3+9.0)-0.5))*step(0.5,a); diffuseColor.rgb = c;`));function Sb(n,e,t={}){if(F0[n])return F0[n];let i=F0[n]=new Fe({color:e,roughness:.9,...t});return d_.load(n,s=>{s.colorSpace=Xt,i.map=s,i.color.set(16777215),i.needsUpdate=!0}),i}function Pc(n,e,t,i,s,r,a,o){let l=e-n,u=l*i,h=new oe(new Wn(l,u),Sb(r,a,{alphaTest:.5,side:bt}));h.position.set((n+e)/2,u/2,t+.01),h.receiveShadow=!0,Y.add(h);let p=o??u*.8,d=new oe(new dt(l-.1,p,s),Ym(a));d.position.set((n+e)/2,p/2,t-s/2),d.castShadow=d.receiveShadow=!0,Y.add(d),jn.push({x0:n,x1:e,z0:t-s,z1:t})}Pc(-8.3,-3.7,lt/2,.714,.3,"assets/street/voisin_0.webp",10132104,2.5);Pc(-15,-8.6,lt/2-.6,.602,6,"assets/street/voisin_2.webp",13154456,2.6);Pc(3.7,11.5,lt/2-.4,.924,7,"assets/street/voisin_1.webp",13154456,6.6);Pc(11.9,18,lt/2,.775,.3,"assets/street/voisin_3.webp",15259808,2.6);for(let[n,e]of[[-8.7,-8.2],[-3.8,-3.5],[3.5,3.8],[11.4,12]])ze(e-n,2.6,.3,Ym(11049604),(n+e)/2,0,lt/2-.55,{solid:!0});{let n=[[4.6,.714,.3,2.5,10132104,0],[6.4,.602,6,2.6,13154456,2],[7.8,.924,7,6.6,13154456,1],[6.1,.775,.3,2.6,15259808,3]],e=(t,i,s)=>{for(;Math.abs(t)<88;){let[r,a,o,l,u,h]=n[s++%4];Pc(i>0?t:t-r,i>0?t+r:t,lt/2,a,o,`assets/street/voisin_${h}.webp`,u,l),t+=i*r}};e(-15,-1,2),e(18,1,1)}ze(.2,2.6,lt/2-hn,Ym(11049604),-zt/2-.2,0,(hn+lt/2)/2);{let n=Vm(256,256,(o,l,u)=>{o.fillStyle="#d6cbb8",o.fillRect(0,0,l,u),Wm(o,l,u,1800,["#cabda6","#ddd3c2","#bfb19a"],4);for(let h=0;h<3;h++)for(let p=0;p<3;p++){let d=18+p*82,x=16+h*82;o.fillStyle="#8d8069",o.fillRect(d-4,x-4,58,54),o.fillStyle="#39424a",o.fillRect(d,x,50,46),o.strokeStyle="#a89a80",o.lineWidth=3;for(let f=1;f<5;f++)o.beginPath(),o.moveTo(d+f*10,x),o.lineTo(d+f*10,x+46),o.stroke();o.fillStyle="rgba(70,55,40,.25)",o.fillRect(d+6,x+50,8,24)}}),e=[15259832,14198920,13160640,15255704,12109004,14207160].map(o=>new Re(o)),t=[[-5,-1,4.6,3.2],[No+3.2,1,5.6,3.2],[No+9,1,8,4],[-11,-1,7.5,4]],i=30,s=new Si(new dt(1,1,1),new Fe({map:n,roughness:.95}),i*t.length),r=new ht,a=0;t.forEach(([o,l,u,h],p)=>{for(let d=0;d<i;d++){let x=u+(d*7+p*5)%5/4*h;r.makeScale(6.4,x,5).setPosition(-i*3.1+d*6.2+3.1,x/2-.05,o+l*2.5),s.setMatrixAt(a,r),s.setColorAt(a++,e[(d*5+p)%e.length])}}),s.frustumCulled=!1,s.receiveShadow=!0,Y.add(s)}{let e=Do+.9;ze(1.1,.75,.6,9067058,-3.5,0,e),Xl(Y,-3.5+.4,e,"0.62,0.08,0.06","0.82,0.78,0.68");for(let i=0;i<5;i++)on(.09,.07,.08,[13777450,3116858,15909424][i%3],-3.5-.4+i*.2,.75,e);let t=hs(ni.vendeuse);t.position.set(-3.5,0,e+.55),t.rotation.y=Math.PI,Y.add(t)}var qy=[{w:6,h:4.2,c:14711370},{w:5,h:3.4,c:5939400},{w:7,h:5.5,c:15782e3},{w:5,h:3.6,c:8044666},{w:6,h:4,c:14196928},{w:6,h:3.4,c:15261904},{w:5,h:4.6,c:13134410},{w:7,h:3.8,c:6992040}];{let n=-88;for(let e=0;n<88;e++){let t=qy[e%qy.length],i=rt(t.c),s=Sb(`assets/street/facade_${e%4}.webp`,t.c),r=new oe(new dt(t.w,t.h,3),[i,i,rt(9079434),i,i,s]);r.position.set(n+t.w/2,t.h/2,No+1.5),r.receiveShadow=!0,Y.add(r);let a=ze(t.w,.06,1.2,9080724,n+t.w/2,t.h-.6,No-.1);a.rotation.x=-.15,n+=t.w}}var Rd=[];function Eb(n){let e=new We,t=(i,s,r=.32)=>{let a=new oe(new un(r,r,.22,14),rt(1447446));a.rotation.x=Math.PI/2,a.position.set(i,r,s),e.add(a)};if(Rt("Citadine")){let i=n==="moto"?$v(tn([12595242,1842208,2773152])):n==="taxi"?Gl("Citadine",15754266):n==="gbaka"?Gl("Gbaka",15921902,tn([2062922,14196768,2777008])):n==="suv"?Gl("SUV",tn([1382171,15330028,5922920,3804948])):Gl("Citadine",tn([15909424,3108816,13225684,9051940]));if(n==="taxi"){let s=new oe(new dt(.2,.13,.5),rt(16777215));s.position.set(-.4,1.57,0),i.add(s)}if(n==="moto"){let s=hs(ni.motard);s.userData.sit=!0,s.position.set(-.32,.03,0),s.rotation.y=Math.PI/2,i.add(s)}return e.add(i),e.userData.roues=i.userData.roues,Y.add(e),e}if(n==="moto"){let i=new oe(new dt(1.5,.35,.3),rt(tn([12595242,2236962,2773152])));i.position.y=.65,e.add(i),t(-.6,0,.3),t(.6,0,.3);let s=hs(ni.motard);s.userData.sit=!0,s.scale.setScalar(.95),s.position.set(-.1,-.15,0),s.rotation.y=Math.PI/2,e.add(s)}else{let i=n==="gbaka"?4.6:3.9,s=n==="gbaka"?1.9:1.05,r={taxi:15895066,woro:tn([3108816,3119690,15909424]),gbaka:3115594}[n],a=new oe(new dt(i,s*.55,1.7),rt(r,.5));a.position.y=.35+s*.27,e.add(a);let o=new oe(new dt(n==="gbaka"?i*.95:i*.55,s*.45,1.6),[rt(2503226,.2),rt(2503226,.2),rt(r,.5),rt(r,.5),rt(2503226,.2),rt(2503226,.2)]);if(o.position.set(n==="gbaka"?0:-.15,.35+s*.77,0),e.add(o),n==="gbaka"){let l=new oe(new dt(i,.18,1.72),rt(15909424));l.position.y=.35+s*.5,e.add(l)}if(n==="taxi"){let l=new oe(new dt(.4,.15,.25),rt(16777215));l.position.set(-.15,.35+s+.08,0),e.add(l)}t(-i*.32,.8),t(i*.32,.8),t(-i*.32,-.8),t(i*.32,-.8)}return e.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),Y.add(e),e}function a3(n){let e=tn(["taxi","taxi","woro","woro","suv","gbaka","moto","moto"]),t=Eb(e),i=n<0?Ds+1.4:Do-1.3;t.position.set(n>0?-84:84,0,i),t.rotation.y=n>0?0:Math.PI,Rd.push({g:t,dir:n,lane:i,speed:(e==="moto"?9:e==="gbaka"?6:7.5)+Math.random()*2,honk:Math.random()<.25})}var z0=[1,4],br=my({scene:Y,state:c,player:re,solids:jn,makeVehicle:Eb,makeBody:hs,mainDe:Fd,papoter:Gi,line:be,vapeur:cf,sfx:n=>$e(n),pluie:()=>fi.rain,pres:(n,e,t)=>Math.hypot(re.x-n,re.z-e)<t,affluence:()=>M0(c.min)});[[-14,13.2],[6.5,13.2],[27,13.2],[-34,13.2]].forEach(([n,e])=>km.lampadaire(n,e));function o3(n){var e;br.update(n,performance.now()/1e3);for(let t=0;t<2;t++)z0[t]-=n*(1-.45*dd(c.min)),z0[t]<=0&&(a3(t?-1:1),z0[t]=4+Math.random()*9);for(let t of[...Rd]){t.g.position.x+=t.dir*t.speed*n;{let i=t.lane+(t.dir<0?br.decale(t.g.position.x):br.decale(t.g.position.x)*.35),s=(i-t.g.position.z)*Math.min(1,n*1.6);t.g.position.z+=s}(e=t.g.userData.roues)==null||e.forEach(i=>{i.rotation.z-=t.speed*n/.34}),t.honk&&Math.abs(t.g.position.x)<6&&(t.honk=!1,$e("honk")),Math.abs(t.g.position.x)>85&&(Y.remove(t.g),Rd.splice(Rd.indexOf(t),1))}}var Mn={clear:{top:new Re(4163272),hor:new Re(14475224),cloud:new Re(16777215),sun:2.2,hemi:1.1,cover:.42},soir:{top:new Re(4874126),hor:new Re(15770728),cloud:new Re(16168330)},nuit:{top:new Re(461592),hor:new Re(1778227),cloud:new Re(2304570),sun:.1,hemi:.3},nuitPluie:new Re(1317412),rain:{top:new Re(5002847),hor:new Re(10002854),cloud:new Re(7239550),sun:.35,hemi:.95,cover:.95}},Tb=new Oi({side:Un,depthWrite:!1,fog:!1,uniforms:{top:{value:Mn.clear.top.clone()},hor:{value:Mn.clear.hor.clone()},cloud:{value:Mn.clear.cloud.clone()},cover:{value:.42},nuit:{value:0},time:{value:0},sunDir:{value:Cs.position.clone().normalize()},sunI:{value:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`
    varying vec3 d; uniform vec3 top, hor, cloud, sunDir; uniform float cover, time, sunI, nuit;
    float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*n(p); p=p*2.03+7.1; a*=0.5; } return s; }
    void main(){
      vec3 v = normalize(d); float e = max(v.y, 0.0);
      vec3 c = mix(hor, top, smoothstep(0.10, 0.75, e));
      float s = max(dot(v, sunDir), 0.0);
      c += vec3(1.0,0.9,0.7) * (pow(s, 900.0)*3.0 + pow(s, 12.0)*0.18) * sunI;
      if (nuit > 0.01) { vec2 g = floor(v.xz / (e + 0.25) * 90.0); float et = step(0.985, h(g)) * h(g + 3.0); c += vec3(0.9,0.93,1.0) * et * nuit * smoothstep(0.1, 0.4, e) * sunI; }
      vec2 p = v.xz / (e + 0.18) * 1.3 + vec2(time*0.012, time*0.004);
      float k = smoothstep(1.0-cover, 1.0-cover+0.35, fbm(p)*1.15) * smoothstep(0.08, 0.3, e);
      c = mix(c, cloud * (0.86 + 0.14*fbm(p*2.7)), k*0.92);
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`}),ff=new oe(new Qi(100,24,16),Tb);ff.frustumCulled=!1;ff.renderOrder=10;Y.add(ff);var fi={rain:0,target:0,wet:0,timer:60+Math.random()*120,mud:0,mudTimer:5,walk:0,warned:!1};function wb(n){fi.target=n?1:0,fi.timer=n?45+Math.random()*60:120+Math.random()*180,n&&(te(`\u{1F327}\uFE0F \xAB ${be("PLUIE_VENDEUR")} \xBB \u{1F9F9}`,4),it.some(e=>e.mode==="wait")&&setTimeout(()=>{var e;return Gi((e=it.find(t=>t.mode==="wait"))==null?void 0:e.body,be("PLUIE"),3)},4200))}var jm=800,Ab=new Float32Array(jm*6),Rb=[];for(let n=0;n<jm;n++)Rb.push({x:Math.random()*24-12,y:Math.random()*9,z:Math.random()*24-12,v:9+Math.random()*4});var Zm=new sn;Zm.setAttribute("position",new Yt(Ab,3));var Cb=new Fr({color:14674416,transparent:!0,opacity:0,depthWrite:!1}),bc=new pl(Zm,Cb);bc.frustumCulled=!1;bc.visible=!1;Y.add(bc);var Pb=new Fe({color:5063224,roughness:.06,metalness:.35,transparent:!0,opacity:0});[[-2.4,5.2,.7],[1.9,5.7,.55],[-5,6.4,.8],[5.2,5.4,.75],[-1,9.4,1.1],[4.5,11.2,1.3],[-7,10.6,1.2],[9,9.2,.9],[2.6,2.9,.35],[-1.7,3.3,.4]].forEach(([n,e,t])=>{let i=new oe(new Ei(t,20),Pb);i.rotation.x=-Math.PI/2,i.scale.y=.6,i.position.set(n,.012,e),Y.add(i)});var Jm=(n,e)=>Math.abs(n)<zt/2+.3&&e<(c.up.vitres?lt/2+.05:c.up.bache?lt/2+.15:hn+.45)&&e>-lt/2-.3,l3=Cs.color.clone(),$y=new Re(16754533),Xy=new Re(9414360),c3=Pd.color.clone(),u3=new Set(["Thon","Atti\xE9k\xE9","Oignons","Tomates","Piment"]),h3=new Re(5919048),d3=new Re(5069356),f3=(n,e,t)=>Jm(e,t)||c.up.bache&&(t<lt/2+.3||Ut.has(n));function Wd(n){let e=n.userData.mouille;n.traverse(t=>{!t.isMesh||t.material.transparent||(t.userData.sec||(t.userData.sec=t.material,t.material=t.material.clone(),t.material.onBeforeCompile=t.userData.sec.onBeforeCompile,t.material.customProgramCacheKey=t.userData.sec.customProgramCacheKey),t.material.color.copy(t.userData.sec.color).lerp(n.userData.gate?d3:h3,n.userData.gate?.8:e*.65),t.material.roughness=t.userData.sec.roughness*(1-e*.5))})}var p3=150,vm=.5,vd=0,k0=new D;function m3(n){if(vd-=n,pf.visible=!!c.up.bache&&fi.rain>.2&&Ut.size>0&&Wi.state!=="away",!(fi.rain<.35))for(let e of new Set([...Ut,...Ls,c.carrying].filter(t=>t&&u3.has(t.userData.name)&&!t.userData.gate))){if(e.getWorldPosition(k0),f3(e,k0.x,k0.z))continue;let t=e.userData,i=t.mouille;t.mouille=Math.min(1,i+n*fi.rain/p3),Math.floor(i*12)!==Math.floor(t.mouille*12)&&Wd(e),vd<=0&&(vd=35,te(`\u{1F327}\uFE0F ${be("PLUIE_SACS")}`,4),$e("bad")),i<vm&&t.mouille>=vm&&(vd=35,te(`\u{1F327}\uFE0F ${t.name} : ${be("SAC_MOUILLE")}`,4),$e("bad")),t.mouille>=1&&(t.gate=!0,Wd(e),te(`\u{1F327}\uFE0F\u{1F922} ${t.name} : ${be("SAC_GATE")}`,4),$e("bad"))}}var MI=new Re;function g3(n){let e=fi;e.timer-=n,e.timer<=0&&wb(e.target===0&&Math.random()<.6),e.rain+=Math.sign(e.target-e.rain)*Math.min(Math.abs(e.target-e.rain),n/6),e.wet=Math.max(0,Math.min(1,e.wet+(e.rain>.5?n/15:-n/60)));let t=e.rain,i=Tb.uniforms;i.time.value+=n*(1+t*3);let s=dd(c.min),r=yy(c.min);for(let u of["top","hor","cloud"])i[u].value.copy(Mn.clear[u]).lerp(Mn.soir[u],r).lerp(Mn.rain[u],t).lerp(Mn.nuit[u],s);t>0&&s>0&&i.top.value.lerp(Mn.nuitPluie,t*s*.6),i.cover.value=Mn.clear.cover+(Mn.rain.cover-Mn.clear.cover)*t,i.sunI.value=1-t,i.nuit.value=s,a0.value=Math.max(s,t*.5);{let u=Math.max(0,Math.min(1,(c.min-360)/744)),h=Math.PI*u;Cs.position.set(6+Math.cos(h)*9,3.2+Math.sin(h)*8.5,8),i.sunDir.value.set(Math.cos(h)*1.1,.1+Math.sin(h)*.95-s*.6,.75).normalize()}Y.fog.color.copy(i.hor.value),Y.background.copy(i.hor.value),Y.fog.near=26-t*14,Y.fog.far=78-t*20;let a=Mn.clear.sun+(Mn.rain.sun-Mn.clear.sun)*t,o=Mn.clear.hemi+(Mn.rain.hemi-Mn.clear.hemi)*t;if(Cs.intensity=a*(1-.25*r)+(Mn.nuit.sun-a*(1-.25*r))*s,Cs.color.copy(l3).lerp($y,r).lerp(Xy,s),Pd.intensity=o+(Mn.nuit.hemi-o)*s,Pd.color.copy(c3).lerp($y,r*.35).lerp(Xy,s*.8),km.regler(s,t,c.open),Pb.opacity=e.wet*.75,m3(n),bb.forEach(u=>{u.roughness=1-e.wet*.45,u.color.setScalar(1-e.wet*.32)}),ff.position.copy(Je.position),bc.visible=t>.05,Cb.opacity=t*.5,bc.visible){let u=Je.position.x,h=Je.position.z;for(let p=0;p<jm;p++){let d=Rb[p];d.y-=d.v*n,d.y<0&&(d.y=8+Math.random(),d.x=Math.random()*24-12,d.z=Math.random()*24-12);let x=u+d.x,f=h+d.z,y=Jm(x,f)&&d.y<3.1?-20:d.y;Ab.set([x,y,f,x+.03,y+.32,f],p*6)}Zm.attributes.position.needsUpdate=!0}e.wet>.25&&(e.mudTimer-=n,e.mudTimer<=0&&(e.mudTimer=(c.up.vitres?26:c.up.bache?13:5)+Math.random()*4,ca(-2.4+Math.random()*4.8,2+Math.random()*1.8,!0)),re.z>lt/2+.3&&(e.mud=4));let l=Math.hypot(re.x-(e.px??re.x),re.z-(e.pz??re.z));e.px=re.x,e.pz=re.z,e.mud>0&&re.z<lt/2&&l<1&&(e.walk+=l,e.walk>1.1&&(e.walk=0,e.mud--,ca(re.x,re.z,!0)))}var Mc=[],Wi={state:"here",x:di.x,speed:1.9,wait:0},wo=hs(ni.pousseur);wo.position.set(-1.95,0,0);wo.rotation.y=Math.PI/2;Ri.add(wo);var pf=ct("Bache",[1.45,.16,1.02,0],Ce({color:16777215,roughness:.4,side:bt},"diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.4*nn(vB*4.0));"));pf.position.y=1.12;pf.visible=!1;Ri.add(pf);function qd(n){let e=jn.indexOf(Q0);n&&e<0&&jn.push(Q0),!n&&e>=0&&jn.splice(e,1)}function Ib(){Wi.state="away",Wi.x=E_,Ri.visible=!1,qd(!1)}function Lb(n){let e=xw(n);return Wi.state==="here"&&Ut.size?(af(e),"here"):(Mc.push(e),"coming")}function x3(n){let e=Wi;if(e.state==="here")Ut.size?e.wait=0:(e.wait+=n,e.wait>1.5&&(e.state="leaving",e.wait=0,qd(!1),te("\u{1F6FA} Tout est d\xE9charg\xE9, le pousse-pousse repart.")));else if(e.state==="leaving")wo.rotation.y=-Math.PI/2,e.x-=e.speed*n,e.x<E_&&Ib();else if(e.state==="away"&&Mc.length){e.state="arriving",Ri.visible=!0,wo.rotation.y=Math.PI/2,e.x=-16,af(Mc.shift());for(let i of Ut)i.position.x+=e.x-di.x}else if(e.state==="arriving"){let i=Math.min(di.x,e.x+e.speed*1.6*n);if(Math.abs(re.z-di.z)<.95&&re.x>i-2.2&&re.x<i+1.3)return;for(let s of Ut)s.position.x+=i-e.x;e.x=i,e.x>=di.x&&(e.state="here",qd(!0),te("\u{1F6FA} Le pousse-pousse a livr\xE9 dans la rue !"))}let t=e.state==="leaving"||e.state==="arriving";Ri.position.x=e.x,K0.forEach(i=>{i.userData.z?i.rotation.z=-e.x/.31:i.rotation.y=-e.x/.3}),wo.userData.legs.forEach((i,s)=>{i.rotation.x=t?Math.sin(e.x*5+s*Math.PI)*.5:0})}var de={ctx:null,on:$s.json("garbadrome-audio")||{sfx:!0,music:!0}};function Yy(){if(de.ctx){Go();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let n=de.ctx=new(window.AudioContext||window.webkitAudioContext);de.master=n.createGain(),de.master.gain.value=.9,de.master.connect(n.destination),de.sfx=n.createGain(),de.sfx.gain.value=de.on.sfx?.6:0,de.sfx.connect(de.master),de.music=n.createGain(),de.music.gain.value=de.on.music?.16:0,de.music.connect(de.master);let e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;de.noise=e;let i=(s,r,a)=>{let o=n.createBufferSource();o.buffer=e,o.loop=!0;let l=n.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let u=n.createGain();return u.gain.value=0,o.connect(l),l.connect(u),u.connect(de.sfx),o.start(),{g:u,f:l}};de.fry=i("highpass",2500,.7),de.rain=i("lowpass",1400,.4),de.crowd=i("bandpass",420,1.2),v3()}var jy=.42;function v3(){let n=de.piste=new Audio("assets/son/maquis.m4a");n.preload="auto",n.playsInline=!0,de.volMusique=jy,de.ctx.createMediaElementSource(n).connect(de.music),de.music.gain.value=0,de.music.gain.linearRampToValueAtTime(de.on.music?jy:0,de.ctx.currentTime+2),n.onended=()=>{de.souffle=!0,setTimeout(()=>{de.souffle=!1,Go()},4e3)},n.onerror=()=>{de.secours||(de.secours=!0,de.volMusique=.16,de.music.gain.cancelScheduledValues(0),de.music.gain.value=de.on.music?.16:0,y3())}}function Go(){var n;!de.ctx||document.hidden||(de.ctx.state!=="running"&&de.ctx.resume().catch(()=>{}),de.on.music&&!de.secours&&!de.souffle&&((n=de.piste)!=null&&n.paused)&&de.piste.play().catch(()=>{}))}["pointerup","touchend","click","keydown"].forEach(n=>addEventListener(n,Go,!0));function Db(n,e){var i;if(de.on[n]=e,$s.setItem("garbadrome-audio",JSON.stringify(de.on)),!de.ctx)return;let t=(n==="sfx"?de.sfx:de.music).gain;t.cancelScheduledValues(0),t.value=e?n==="sfx"?.6:de.volMusique||.16:0,n==="music"&&(e?Go():(i=de.piste)==null||i.pause())}function Ht(n,e,t,i="sine",s=.3,r=de.sfx,a=0){let o=de.ctx,l=o.createOscillator(),u=o.createGain();l.type=i,l.frequency.setValueAtTime(n,e),a&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*a),e+t),u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(s,e+.01),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u),u.connect(r),l.start(e),l.stop(e+t+.05)}function wi(n,e,t,i,s=de.sfx){let r=de.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=de.noise,o.type="bandpass",o.frequency.value=t,o.Q.value=1.5,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(1e-4,n+e),a.connect(o),o.connect(l),l.connect(s),a.start(n,Math.random()),a.stop(n+e+.05)}function $e(n){if(!de.ctx||!de.on.sfx)return;let e=de.ctx.currentTime;n==="tap"&&Ht(660,e,.06,"triangle",.12),n==="pop"&&(Ht(520,e,.08,"sine",.15),Ht(780,e+.05,.08,"sine",.1)),n==="coin"&&(Ht(1320,e,.12,"triangle",.22),Ht(1760,e+.07,.22,"triangle",.2)),n==="wave"&&(Ht(880,e,.12,"sine",.22),Ht(1175,e+.1,.12,"sine",.22),Ht(1568,e+.2,.25,"sine",.2)),n==="bad"&&Ht(220,e,.25,"sawtooth",.12,de.sfx,.7),n==="level"&&[523,659,784,1047].forEach((t,i)=>Ht(t,e+i*.11,.3,"triangle",.22)),n==="step"&&wi(e,.08,1800,.25),n==="frotte"&&wi(e,.12,2600,.16),n==="balai"&&(wi(e,.22,3400,.22),wi(e+.1,.15,2200,.12)),n==="eau"&&(wi(e,.25,900,.22),Ht(420,e,.1,"sine",.06,de.sfx,1.8),Ht(620,e+.08,.09,"sine",.05,de.sfx,1.6)),n==="coupe"&&(wi(e,.04,2400,.3),Ht(190,e,.06,"triangle",.18,de.sfx,.6)),n==="hache"&&(wi(e,.06,900,.3),Ht(120,e,.1,"triangle",.25,de.sfx,.5)),n==="plouf"&&(wi(e,.55,5200,.24),wi(e,.25,1600,.16)),n==="secoue"&&[0,.13,.26,.4].forEach(t=>{wi(e+t,.07,3200,.16),Ht(1150+Math.random()*200,e+t,.06,"triangle",.05)}),n==="porte"&&(wi(e,.07,420,.4),Ht(95,e,.12,"sine",.35,de.sfx,.6)),n==="rire"&&[0,.16,.31,.45].forEach((t,i)=>Ht(300-i*22+Math.random()*40,e+t,.1,"triangle",.06,de.sfx,.85)),n==="fete"&&([523,659,784,1047,784,1047,1319].forEach((t,i)=>Ht(t,e+i*.12,.28,"triangle",.2)),[0,.12,.24,.36,.48,.6].forEach(t=>{wi(e+t,.06,5200,.16),Ht(150,e+t,.1,"sine",.3,de.sfx,.6)})),n==="honk"&&(Ht(415,e,.18,"square",.08),Ht(415,e+.25,.3,"square",.08))}function y3(){let n=de.ctx,e=108,t=60/e/4,i=[392,440,523,587,659,784,880],s=[0,-1,2,-1,4,3,-1,2,0,-1,2,4,5,-1,4,2,3,-1,2,-1,0,2,-1,1,0,-1,-1,2,4,-1,2,-1],r=[196,0,0,196,0,0,262,0,220,0,0,220,0,0,175,0],a=0,o=n.currentTime+.1;setInterval(()=>{for(;o<n.currentTime+.25;){let l=a%16,u=de.music;(l===0||l===6||l===10)&&Ht(70,o,.25,"sine",.7,u,.5),l%2===1&&wi(o,.05,6e3,l%4===3?.35:.18,u),[0,3,6,8,11,14].includes(l)&&Ht(1250,o,.07,"square",.06,u),[4,12].includes(l)&&Ht(180,o,.18,"sine",.45,u,.7),[7,15].includes(l)&&Ht(240,o,.12,"sine",.35,u,.8),r[l]&&Ht(r[l]/2,o,t*2.5,"triangle",.35,u);let h=s[a%32];h>=0&&a%64>=16&&Ht(i[h]*2,o,.22,"sine",.12,u),a++,o+=t}},60)}function _3(){if(!de.ctx)return;let n=at&&at.mode==="fry"&&c.gas>=yo&&c.potOil>=sc,e=Math.hypot(re.x+2.9,re.z-.6),t=n?Math.max(0,.5-e*.06)*(.7+Math.random()*.6):0;de.fry.g.gain.value+=(t-de.fry.g.gain.value)*.2,de.rain.g.gain.value+=(fi.rain*(Jm(re.x,re.z)?.4:.28)-de.rain.g.gain.value)*.05;let i=it.filter(s=>s.mode==="wait").length;de.crowd.g.gain.value+=(Math.min(.3,i*.05)-de.crowd.g.gain.value)*.05,de.crowd.f.frequency.value=380+Math.sin(performance.now()/700)*80}var mf="garbadrome-save-v1",Km="garbadrome-save-secours",Zy=n=>n&&n.day>=1&&Array.isArray(n.up)&&Array.isArray(n.binFish)&&n.zones&&n.kg?n:null,b3=()=>Zy($s.json(mf))||Zy($s.json(Km)),Qm=!1,Jy=0;function M3(){Qm=!0,$s.removeItem(mf),$s.removeItem(Km)}var eg=()=>!Qm&&ae("start").style.display==="none";function S3(n){eg()&&(Jy+=n)>15&&(Jy=0,Tr())}var Nb=()=>{eg()&&gn("sauvegarde",Tr)};document.addEventListener("visibilitychange",()=>{document.hidden&&Nb()});addEventListener("pagehide",()=>{document.hidden||Nb()});addEventListener("storage",n=>{n.key===mf&&document.hidden&&eg()&&(Qm=!0,location.reload())});function Tr(){var r;let n=[...us>0?Eo:[],...Mc.flat()].map(a=>({name:a.name,qty:a.qty,m:0})),e=(r=c.carrying)==null?void 0:r.userData,t={v:2,jour:{min:Math.round(c.min),ouvert:c.open,commence:c.dayStarted,tuto:he.i,recette:c.recette,served:c.served+an.filter(a=>a.arrived).length,angry:c.angry,complaints:c.complaints,stolenFish:c.stolenFish,stolenCubes:c.stolenCubes,caught:c.caught,critiqueVue:!!c.critiqueVue,cash:c.cash,waveIn:c.waveIn,lostWave:c.lostWave,depanne:c.depanne,waveLog:c.waveLog},hier:c.hier,day:c.day,level:c.level,money:c.money,epargne:c.epargne,poche:c.poche,fidelity:c.fidelity,up:Object.keys(c.up),kg:c.kg,cubes:c.cubes,mayoSachets:c.mayoSachets,gas:c.gas,potOil:c.potOil,waterSachets:c.waterSachets,bottles:c.bottles,eggs:c.eggs||0,binFish:Pt,tray:(e==null?void 0:e.kind)==="fish"&&e.lot?[...jt,...e.lot]:jt,cleanPlates:An,thonLeft:In,thonNuits:vc,ordures:c.ordures,emp:Object.fromEntries(Object.entries(c.emp).filter(([,a])=>a).map(([a,o])=>[a,{nom:o.name}])),eau:[wn.userData.eau.sale.value,ls.userData.eau.sale.value],zones:Object.fromEntries(Object.entries(Cn).map(([a,o])=>[a,o.items.filter(Boolean).map(l=>({name:l.userData.name,qty:l.userData.qty,n:l.userData.nuits||void 0}))])),rue:[...Ut,...Ls,c.carrying].filter(a=>a&&aa[a.userData.name]).map(a=>({name:a.userData.name,qty:a.userData.qty,m:+a.userData.mouille.toFixed(2),n:a.userData.nuits||void 0})).concat(n),garnis:c.garnis,apprentice:at?{speed:at.speed,name:at.name}:null,tutoDone:he.done,lecons:he.vues,resto:Ps},i=JSON.stringify(t),s=$s.setItem(mf,i);c.dayStarted||$s.setItem(Km,i),!s&&!Tr.dit&&(Tr.dit=!0,Ts("memoire-pleine","Partie non gard\xE9e"),te("\u26A0\uFE0F Ton navigateur ne garde pas ta partie. Ouvre le jeu dans Chrome ou Safari, sans navigation priv\xE9e.",8))}function Ub(n,e,t,i=0){let s=Cn[n],r=s.items.indexOf(null);if(r<0)return;let a=em(e,s.slots[r],t);Ut.delete(a),a.userData.nuits=i,a.position.copy(s.slots[r]).add(new D(0,a.userData.h/2,0)),s.items[r]=a,Mr.set(a,{zone:n,i:r}),c.stock[e]=(c.stock[e]||0)+1}function Bb(n){var e;if(!n.v){for(let i of["poisson"])n.zones[i]=(n.zones[i]||[]).flatMap(s=>{let r=Math.ceil(s.qty*10/pc),a=[];for(;r>0;)a.push({...s,qty:Math.min(4,r)}),r-=4;return a}).slice(0,2);(n.rue||[]).forEach(i=>{i.name==="Thon"&&(i.qty=4)}),n.thonLeft=Math.min(pc,n.thonLeft),n.gas=Math.min(2*xc,n.gas);let t=Math.max(0,n.potOil-cs);n.potOil-=t,n.kg.Huile+=t}for(let t of Ut)Y.remove(t),le.splice(le.findIndex(i=>i.obj===t),1);Ut.clear(),Ib();for(let t of Object.values(Cn))t.items.forEach((i,s)=>{i&&(Y.remove(i),Mr.delete(i),t.items[s]=null,le.splice(le.findIndex(r=>r.obj===i),1))});n.up.forEach(t=>Hm(t)),Object.assign(c,{day:n.day,level:n.level,money:n.money,epargne:n.epargne,poche:n.poche,fidelity:n.fidelity,kg:n.kg,cubes:n.cubes,mayoSachets:n.mayoSachets,gas:n.gas,potOil:n.potOil,waterSachets:n.waterSachets,bottles:n.bottles,eggs:n.eggs,hier:n.hier||0}),Pt.forEach((t,i)=>{t.length=0,t.push(...n.binFish[i])}),jt.length=0,jt.push(...n.tray),An=Math.min(n.cleanPlates,Y0()),In=n.thonLeft,vc=n.thonNuits||0,c.trempe=Y0()-An,c.ordures=n.ordures||0,Rc(),[wn,ls].forEach((t,i)=>{var s;t.userData.eau.sale.value=((s=n.eau)==null?void 0:s[i])||0});for(let[t,i]of Object.entries(n.emp||{}))zm(t,i.nom);for(let t in c.stock)c.stock[t]=0;for(let[t,i]of Object.entries(n.zones))i.forEach(s=>Ub(t,s.name,s.qty,s.n));for(let t in c.kg){let i=Object.values(Cn).flatMap(s=>s.items).filter(s=>s&&s.userData.name===t).reduce((s,r)=>s+r.userData.qty,0);c.kg[t]=Math.max(c.kg[t],i)}!n.apprentice&&at?(Y.remove(at.body,at.lame,at.louche),at=null,Ql=20):n.apprentice&&at&&(at.speed=n.apprentice.speed,at.name=n.apprentice.name),he.done=n.tutoDone||n.day>1,he.vues=n.lecons||[],c.garnis=n.garnis??3,c.min=zi,(e=n.rue)!=null&&e.length&&(Wi.state="here",Wi.x=di.x,Ri.visible=!0,Ri.position.x=di.x,qd(!0),af(n.rue),[...Ut].forEach((t,i)=>{let s=n.rue[i];s&&(t.userData.mouille=s.m||0,t.userData.nuits=s.n||0,t.userData.mouille>=1&&(t.userData.gate=!0),t.userData.mouille&&Wd(t))})),_m(n.resto),E3(n.jour),Dt(),Fo(),St()}function E3(n){if(n){for(let e of["recette","served","angry","complaints","stolenFish","stolenCubes","caught","critiqueVue","cash","waveIn","lostWave","depanne"])n[e]!==void 0&&(c[e]=n[e]);if(c.waveLog=n.waveLog||[],c.min=Math.max(zi,n.min||zi),c.dayStarted=!!n.commence,c.open=!!n.ouvert,Ns.material=c.open?hc.open:hc.closed,vo=4,ae("heure").textContent=Ys(c.min),ae("jourBarre").style.width=`${Math.max(0,Math.min(1,(c.min-zi)/(Yl-zi)))*100}%`,!he.done){let e=Math.min(gf.length-1,n.tuto||0);xf(),he.i=e}}}var he={done:!1,i:0,el:null},tt=(n,e=0)=>{let t=new D;return n.getWorldPosition(t),t.y+=e,t},Wt=()=>{var n;return(n=c.carrying)==null?void 0:n.userData},T3=n=>[...Ut,...Ls].find(e=>e.userData.name===n);function Ky(){var t,i;if(((t=Wt())==null?void 0:t.kind)==="dirty"||c.trempe>0)return{p:tt(wn,.1),t:((i=Wt())==null?void 0:i.kind)==="dirty"?"Poser \xE0 tremper":"Laver"};let n=pi.filter(s=>s.dirtyPlates.length).sort((s,r)=>Math.abs(s.x-re.x)-Math.abs(r.x-re.x))[0];if(n)return{p:tt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"};let e=Ed[0];return e?{p:tt(e.g||e,.1),t:"Reprendre"}:null}function Cd(){let n=Yn(En)&&!En.followers?En:he.client;if((!n||!it.includes(n)||n.mode!=="wait")&&(n=he.client=it.filter(i=>i.mode==="wait"&&!i.followers).sort((i,s)=>i.patience-s.patience)[0]),!n){let i=it.find(s=>s.body.visible);return i?{p:tt(i.body,1.95),t:"Il arrive"}:null}let e=n.order,t=Wt();return!t||!["plate","sachet"].includes(t.kind)?e.eatIn?{p:tt(da,.18),t:"Assiette"}:{p:tt(Jd,.08),t:"Sachet"}:t.fish?t.att<e.att?{p:tt(ha,.3),t:`Atti\xE9k\xE9 ${e.att} F`}:e.garni&&!t.garni?{p:tt(Tc,.12),t:"Oignon-tomate"}:t.cube<e.cube?{p:tt(Uo,.08),t:"Cube"}:t.mayo<e.mayo?{p:tt(Kd,.1),t:"Mayo"}:(t.water||0)<(e.water||0)?{p:tt(Rs,.3),t:"Eau"}:t.oil?t.kind==="sachet"&&!t.tied?{p:tt(_o,.08),t:"Attacher"}:{p:tt(n.body,1.95),t:"Donne-lui"}:{p:tt(Is,.36),t:"Huile du poisson"}:{p:tt(ri[Tn.indexOf(e.fish)],.24),t:`Poisson \xE0 ${e.fish} F`}}var On=(...n)=>!c.carrying||n.includes(Wt().kind),js="Pose d'abord ce que tu tiens.",Ob=(n,e)=>n.slice().sort((t,i)=>e(t).distanceTo(Je.position)-e(i).distanceTo(Je.position))[0],w3=()=>wr.find(n=>n.visible&&n.parent===Y&&n.userData.level<.99),A3=()=>Co.slice().sort((n,e)=>n.userData.level-e.userData.level)[0],R3=()=>Co.slice().sort((n,e)=>e.userData.level-n.userData.level)[0],Ao=(n,e)=>()=>Ue.app===n?e?e():"#phoneX":`[data-go="${Ue.app==="home"?n:"home"}"]`,gf=[{fait:()=>he.i0.pas<1.4?"Glisse ton pouce \xE0 gauche pour marcher.":"Glisse \xE0 droite pour regarder autour de toi.",main:()=>he.i0.pas<1.4?"marche":"regarde",done:()=>he.i0.pas>=1.4&&he.i0.tour>=1.1},{fait:"Prends le carton de thon sur la charrette.",cible:()=>{let n=T3("Thon");return n&&{p:tt(n,.22),t:"Thon"}},main:()=>"tape",done:()=>{var n;return((n=Wt())==null?void 0:n.name)==="Thon"||Cn.poisson.items.some(Boolean)||In>0}},{fait:()=>{var n;return(n=Wt())!=null&&n.kind?"Finis ce que tu tiens.":c.carrying?"Pose-le \xE0 sa place.":`Range tous les sacs, encore ${Ut.size+Ls.size}.`},cible:()=>{var t;let n=(t=Wt())==null?void 0:t.name;if(c.carrying&&!Wt().kind){let i=Cn[n==="Thon"?"poisson":n==="Huile"?"huile":"comptoir"].box;return{p:new D(i[0],Math.min(1.05,i[1]+i[4]/2),i[2]),t:"Pose ici"}}let e=[...Ut,...Ls].sort((i,s)=>tt(i).distanceTo(Je.position)-tt(s).distanceTo(Je.position))[0];return e&&{p:tt(e,.22),t:e.userData.name}},main:()=>"tape",done:()=>!c.carrying&&(Ut.size+Ls.size===0||Ut.size===0&&!Cn.comptoir.items.includes(null))},{fait:"Va \xE0 la planche et tape pour donner les coups de couteau.",cible:()=>({p:tt(Zd,.1),t:"Planche"}),main:()=>"tape",done:()=>(c.tut.coupe||0)>=1},{fait:()=>On()?"Baisse les yeux et balaie la salet\xE9.":js,cible:()=>{let n=Ob(Vi,e=>tt(e));return On()&&n&&{p:tt(n,.05),t:"Balayer"}},main:()=>"tape",done:()=>c.tut.balaye&&!gt},{fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="ordures"?"Jette le sac dans le grand bac vert de la rue.":On()?c.pelle?"Vide la pelle dans la poubelle.":"La poubelle est pleine, sors le sac.":js},cible:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="ordures"?{p:tt(nf,.7),t:"Grand bac"}:On()?{p:tt(tf,.42),t:c.pelle?"Vider la pelle":"Sortir le sac"}:null},done:()=>c.tut.sac},{fait:()=>{var n;return On("carafe")?((n=Wt())==null?void 0:n.kind)!=="carafe"?"Prends la carafe vide sur la table.":Wt().level<.99?"Remplis-la \xE0 la barrique bleue, au fond.":"Repose-la sur sa table.":js},cible:()=>{if(!On("carafe"))return null;let n=Wt();if(!n){let e=w3();return e&&{p:tt(e,.16),t:"Carafe"}}return n.level<.99?{p:tt(R3(),.5),t:"Barrique"}:{p:n.home.clone().add(new D(0,.1,0)),t:"Poser ici"}},done:()=>{var n;return c.tut.carafe&&((n=Wt())==null?void 0:n.kind)!=="carafe"}},{fait:()=>{var n;return On("seau")?((n=Wt())==null?void 0:n.kind)==="seau"?"Verse le seau dans une barrique, au fond.":"Remplis le seau au robinet, \xE0 droite de l'entr\xE9e.":js},cible:()=>{var n;return On("seau")?((n=Wt())==null?void 0:n.kind)==="seau"?{p:tt(A3(),.5),t:"Verser"}:{p:tt(zo,.86),t:"Robinet"}:null},done:()=>c.tut.barrique},{fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="fish"?"Mets-le dans le bac de son prix.":jt.length?"Prends un morceau dans la passoire.":`Regarde ${(at==null?void 0:at.name)||"Bakary"} d\xE9couper et griller.`},cible:()=>{let n=Wt();if((n==null?void 0:n.kind)==="fish"){let e=la(n.size);return{p:tt(ri[e],.24),t:`Bac \xE0 ${Tn[e]} F`}}return jt.length?{p:tt(Zs,.14),t:"Passoire"}:at&&{p:tt(at.body,1.95),t:at.name}},done:()=>c.tut.binned>=2},{fait:"Ouvre le t\xE9l\xE9phone, touche Stock, puis la croix rouge pour le ranger.",bouton:()=>"phoneBtn",tel:Ao("stock"),done:()=>c.tut.stock&&!Ue.open},{fait:"Touche le bouton rouge, ou la pancarte de l'entr\xE9e.",bouton:()=>"stateBox",cible:()=>({p:tt(Ns,.25),t:"Ouvrir"}),done:()=>c.open||c.served>0},{fait:"Le ticket en haut montre la commande du client. Suis le rep\xE8re.",cible:Cd,done:()=>c.served>=1},{fait:()=>Ky()?"D\xE9barrasse la table, pose \xE0 tremper, puis frotte et rince.":it.some(n=>["eat","toTable"].includes(n.mode))?"Laisse le client finir de manger.":"Sers le prochain, il mange sur place.",cible:()=>Ky()||(it.some(n=>n.mode==="wait")?Cd():null),done:()=>c.tut.washed>=1},{fait:()=>{var n;return On("dirty")?(n=H0())!=null&&n.dirtyPlates.length?"D\xE9barrasse d'abord l'assiette.":"Passe le chiffon sur la table.":js},cible:()=>{let n=H0();return!n||!On("dirty")?null:n.dirtyPlates.length?{p:tt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"}:Wt()?{p:tt(wn,.1),t:"Poser \xE0 tremper"}:{p:new D(n.x,.8,-2.75),t:"Essuyer"}},done:()=>!gt&&(c.tut.essuye||!H0())},{fait:()=>c.open?"Sers encore ! Quand tu es pr\xEAt, ferme la boutique.":it.length?"Sers les derniers clients.":"Ouvre le t\xE9l\xE9phone, puis Comptes, et va dormir.",bouton:()=>c.open?c.min>1020?"stateBox":"":it.length?"":"phoneBtn",tel:Ao("accounts",()=>"[data-sleep]"),cible:()=>!c.open&&it.length?Cd():null,done:()=>c.day>=2}],Qy=(n,e,t)=>({id:t,mot:n,si:e,encore:200,fait:"Ouvre le t\xE9l\xE9phone, puis March\xE9 : ajoute ce qu'il faut et commande.",bouton:()=>"phoneBtn",tel:Ao("market",()=>Object.values(Ct).some(Boolean)?"[data-buy]":`[data-add="${t==="gaz"?"Gaz":tg()||"Thon"}"]`),done:()=>us>0||!e()}),tg=()=>us>0||Ut.size||Ls.size||Wi.state==="arriving"||Mc.length?"":["Atti\xE9k\xE9","Oignons","Tomates","Piment","Huile"].find(n=>c.kg[n]<{Atti\u00E9k\u00E9:.8,Oignons:.2,Tomates:.2,Piment:.05,Huile:.1}[n])||(In<=0&&!Cn.poisson.items.some(Boolean)?"Thon":""),C3=[{id:"ouvrir",dit:()=>Xs.COACH[10],encore:60,si:()=>he.ferme>(c.day===1?8:35),fait:"Personne ne vient tant que c'est ferm\xE9 : touche le bouton rouge, ou la pancarte.",bouton:()=>"stateBox",cible:()=>({p:tt(Ns,.25),t:"Ouvrir"}),done:()=>c.open},{id:"dormir",dit:()=>Xs.COACH[14],encore:70,si:()=>!c.open&&c.dayStarted&&!it.length&&c.min>=1140,fait:"Touche le t\xE9l\xE9phone, puis Comptes, puis \xAB Aller dormir \xBB.",bouton:()=>"phoneBtn",tel:Ao("accounts",()=>"[data-sleep]"),done:()=>!c.dayStarted||c.open},{id:"passoire",dit:()=>Xs.COACH[8],encore:90,si:()=>(at==null?void 0:at.mode)==="toTray"&&jt.length+at.carry>Bd,fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="fish"?"Mets-le dans le bac de ton choix.":On()?`La passoire est pleine, ${(at==null?void 0:at.name)||"Bakary"} attend. Range le poisson dans les bacs.`:js},cible:()=>{let n=Wt();if((n==null?void 0:n.kind)==="fish"){let e=la(n.size);return Pt[e].length>=Qs&&(e=[e+1,e-1,0,1,2,3,4].find(t=>Pt[t]&&Pt[t].length<Qs)??e),{p:tt(ri[e],.24),t:`Bac \xE0 ${Tn[e]} F`}}return On()?{p:tt(Zs,.14),t:"Passoire"}:null},done:()=>!c.carrying&&jt.length<=Bd-4},{id:"ranger",dit:()=>Xs.COACH[1],encore:120,si:()=>Wi.state==="here"&&Ut.size>0&&!c.carrying&&he.charrette>8,fait:()=>c.carrying&&!Wt().kind?"Pose-le \xE0 sa place.":On()?`Prends les sacs sur le pousse-pousse, encore ${Ut.size}.`:js,cible:()=>{if(c.carrying)return null;let n=Ob([...Ut],e=>tt(e));return n&&{p:tt(n,.22),t:n.userData.name}},done:()=>!Ut.size&&!c.carrying},{id:"voleur",dit:()=>"Attention, voleur de cube !",si:()=>it.some(n=>!n.caught&&(n.mode==="steal"||n.stoleT>0)),fait:"Il vole quand tu lui tournes le dos. Suis la fl\xE8che, vise-le et touche \xAB Rends le cube ! \xBB.",done:()=>!it.some(n=>!n.caught&&(n.mode==="steal"||n.stoleT>0))},{id:"tricheur",dit:()=>"Celui-l\xE0 s'est servi seul. Ouvre l'\u0153il !",si:()=>it.some(n=>n.mode==="wait"&&n.handFish&&!n.accused),fait:"S'il a pris dans un bac plus cher que le prix qu'il dit, vise-le les mains vides et touche \xAB Tu as pris plus cher que \xE7a ! \xBB.",done:()=>!it.some(n=>n.mode==="wait"&&n.handFish&&!n.accused)},{id:"wave",mot:10,encore:200,si:()=>an.length>0,fait:()=>an.some(Er)?"Rien re\xE7u : touche \xAB Chasser \xBB, ou touche le client.":an.some(n=>n.arrived)?"L'argent est arriv\xE9, laisse-le partir.":"Regarde dans Wave si l'argent arrive. Apr\xE8s 10 secondes sans rien, chasse-le.",bouton:()=>"phoneBtn",tel:Ao("wave",()=>an.some(Er)?"[data-chasse]":an.some(n=>n.arrived)?"[data-ok]":""),done:()=>!an.length},{id:"huile",mot:6,encore:150,si:()=>c.potOil<.45&&c.kg.Huile>.3,fait:()=>On()?"Vise le faitout et remplis-le.":js,cible:()=>On()?{p:tt(Is,.36),t:"Remplir"}:null,done:()=>c.potOil>.7},{id:"bassines",mot:7,si:()=>ic(),fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="seau"?"Verse le seau dans la bassine.":On()?"Remplis le seau au robinet.":js},cible:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="seau"?{p:tt(wn,.1),t:"Verser"}:On()?{p:tt(zo,.86),t:"Robinet"}:null},done:()=>!ic()},{id:"garni",mot:11,encore:200,si:()=>c.garnis<=0&&!Kl().length,fait:"Va \xE0 la planche et coupe oignon et tomate.",cible:()=>({p:tt(Zd,.1),t:"Planche"}),done:()=>c.garnis>0},{id:"depannage",dit:()=>"Plus d'argent ? On ne laisse pas un voisin.",encore:120,si:()=>Gd(),fait:"Ouvre le t\xE9l\xE9phone, puis March\xE9 : touche \xAB Panier gratuit \xBB.",bouton:()=>"phoneBtn",tel:Ao("market",()=>"[data-depanne]"),done:()=>!Gd()},Qy(9,()=>c.gas<1,"gaz"),Qy(8,()=>!!tg(),"marche")];he.vues=[];he.pause=6;he.horloge=he.ferme=he.charrette=0;he.revu={};var P3=n=>(n.encore?!(he.revu[n.id]>he.horloge):!he.vues.includes(n.id))&&n.si();function Fb(){let n=it.find(t=>!t.caught&&(t.mode==="steal"||t.stoleT>0&&t.mode==="wait"));if(n)return{p:tt(n.body,1.95),t:"Attrape-le !"};let e=an.find(Er);return e?{p:tt(e.c.body,1.95),t:"Pas pay\xE9 : chasse-le"}:null}function e_(){var i;let n=Fb();if(n)return n;if((i=Wt())!=null&&i.gate)return{p:tt(nf,.7),t:"Jeter ici"};if(c.level<=3&&Yn(En)&&(I_()||!c.carrying&&c.level===1))return Cd();let e=Wt(),t=e&&!e.kind&&!e.gate&&aa[e.name]&&Cn[aa[e.name].zone];return t?t.items.includes(null)?{p:new D(t.box[0],Math.min(1.05,t.box[1]+t.box[4]/2),t.box[2]),t:"Pose ici"}:e.name==="Huile"&&c.potOil<cs-.05?{p:tt(Is,.36),t:"Verse ici"}:null:null}var Ro=()=>he.done?he.lecon:gf[he.i],H0=()=>pi.filter(n=>n.enabled&&n.dirty).sort((n,e)=>Math.abs(n.x-re.x)-Math.abs(e.x-re.x))[0],zb=()=>{let n=Ro().fait;return typeof n=="function"?n():n},yr=new oe(new vl(.3,.38,36).rotateX(-Math.PI/2),new Mi({color:16777215,transparent:!0,opacity:.7,depthWrite:!1}));yr.visible=!1;yr.renderOrder=3;Y.add(yr);function xf(){he.i=0,he.done=!1,he.client=null,he.el=ae("tuto"),he.i0={pas:0,tour:0,x:re.x,z:re.z,yaw:re.yaw},Object.assign(c.tut,{balaye:0,sac:0,carafe:0,barrique:0,essuye:0,stock:0}),Vi.length||(ca(.7,2.75),ca(.2,3.1)),c.ordures<5&&(c.ordures=5,Rc());let n=wr.find(e=>e.visible&&e.parent===Y);n&&(n.userData.level=0,Cc(n)),setTimeout(oc,700)}function I3(){let n=ae("tuto");n.style.display="none",n.classList.remove("arrive"),ae("guide").style.display="none",ae("main1").className="",yr.visible=!1,document.body.classList.remove("tuto"),document.querySelectorAll(".appel").forEach(e=>e.classList.remove("appel"))}function oc(){var e,t;if(he.el||=ae("tuto"),!Ro()){I3();return}let n=ae("tuto");document.body.classList.add("tuto"),n.style.display="flex",n.classList.remove("arrive","petit"),n.offsetWidth,n.classList.add("arrive"),he.texte=zb(),he.t=0,n.innerHTML=`<img class="tete" src="${mm(ni.coach)}" alt="Le vieux Issa"><div class="t"><b>${he.done?((t=(e=Ro()).dit)==null?void 0:t.call(e))||Xs.LECON[Ro().mot]:Xs.COACH[he.i]}</b><span>${he.texte}</span>${he.done?"":`<div class="pts">${gf.map((i,s)=>`<i class="${s<=he.i?"on":""}"></i>`).join("")}</div>`}</div><button id="tutoSkip">${he.done?"Compris":"Passer"}</button>`,ae("tutoSkip").onpointerdown=i=>{var s;i.stopPropagation(),(s=he.lecon)!=null&&s.encore&&(he.revu[he.lecon.id]=he.horloge+he.lecon.encore*2),he.lecon=null,he.pause=12,he.done=!0,oc()}}function L3(n=.016){var p,d,x,f,y;if(ae("start").style.display==="none"&&(he.horloge+=n,he.ferme=!c.open&&!it.length&&c.min<1140?he.ferme+n:0,he.charrette=Wi.state==="here"&&Ut.size?he.charrette+n:0),he.done&&!he.lecon){if(ae("start").style.display!=="none"||(t_(gt||mi.on||Ue.open?null:e_()),(he.pause-=n)>0))return;he.pause=1;let m=C3.find(P3);if(!m)return;he.lecon=m,m.encore?he.revu[m.id]=he.horloge+m.encore:he.vues.push(m.id),oc();return}if(!he.el||!Ro())return;let e=Ro(),t=he.i0||={pas:0,tour:0,x:re.x,z:re.z,yaw:re.yaw};if(he.t=(he.t||0)+n,he.lecon&&(he.t>1.2&&e.done()||he.t>60&&!Ue.open)){he.lecon=null,he.pause=10,oc();return}if(t.pas+=Math.hypot(re.x-t.x,re.z-t.z),t.tour+=Math.abs(re.yaw-t.yaw),t.x=re.x,t.z=re.z,t.yaw=re.yaw,!he.done&&he.t>1.2&&e.done()){he.i++,$e("level"),_b(14),he.i>=gf.length&&(he.done=!0,he.pause=20,te("\u{1F393} Tu connais le m\xE9tier. \xC0 toi de faire grandir la maison !",4)),oc();return}he.t>4.5&&ae("tuto").classList.add("petit");let i=zb();if(i!==he.texte){he.texte=i;let m=ae("tuto").querySelector(".t span");m&&(m.textContent=i)}let s=gt||mi.on||Ue.open,r=!s&&((p=e.bouton)==null?void 0:p.call(e)),a=Ue.open&&((d=e.tel)==null?void 0:d.call(e)),o=a?document.querySelector(`#phone ${a}`):r?ae(r):null;document.querySelectorAll(".appel").forEach(m=>{m!==o&&m.classList.remove("appel")}),o==null||o.classList.add("appel");let l=!s&&(he.done&&Fb()||((x=e.cible)==null?void 0:x.call(e))||he.done&&e_()),u=ae("main1"),h=ae("act").style.display!=="none";u.className=s?"":((f=e.main)==null?void 0:f.call(e))==="tape"?h&&$n?"tape":"":((y=e.main)==null?void 0:y.call(e))||"",t_(l)}function t_(n){let e=ae("guide");if(!n){e.style.display!=="none"&&(e.style.display="none"),yr.visible=!1;return}let t=bn.w,i=bn.h;yr.visible=Math.hypot(n.p.x-re.x,n.p.z-re.z)>1.7,yr.position.set(n.p.x,.02,n.p.z),yr.scale.setScalar(1+Math.sin(performance.now()/220)*.12),Vt.copy(n.p).project(Je);let s=Vt.z>1,r=s?-Vt.x:Vt.x,a=s?-Vt.y:Vt.y,o=s||Math.abs(r)>.94||a>.72||a<-.86;if(e.style.display="block",e.classList.toggle("bord",o),e.querySelector("b").textContent=o?"":n.t,o){let l=Math.atan2(r*t,a*i),u=Math.min((t/2-46)/Math.max(.001,Math.abs(Math.sin(l))),(i/2-84)/Math.max(.001,Math.abs(Math.cos(l))));e.style.left=`${t/2+Math.sin(l)*u}px`,e.style.top=`${i/2-Math.cos(l)*u}px`,e.style.setProperty("--a",`${l*180/Math.PI+180}deg`)}else{e.style.left=`${(r+1)/2*t}px`;let l=ae("tuto").getBoundingClientRect(),u=(r+1)/2*t,h=(1-a)/2*i;l.width&&u>l.left-20&&u<l.right+20&&(h=Math.min(h,l.top-18)),e.style.top=`${h}px`}}var D3=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function N3(){let n=b3(),e=ae("start");e.style.display="flex";let t=()=>{var a;return`<div class="cote"><h1><span>${n?D3(n.resto||"Garba chez ISSA"):"Abidjan, 2026"}</span>Garbadrome Simulator</h1>
      ${n?`<button class="mb hi" data-cont>Continuer<small>Jour ${n.day}${(a=n.jour)!=null&&a.commence?`, ${Ys(n.jour.min)}`:""}, niveau ${n.level}, ${Mt(n.money)} en caisse</small></button>`:""}
      <button class="mb ${n?"":"hi"}" data-new>${n?"Nouvelle partie":"Jouer"}</button>
      ${Dv()?'<button class="mb" data-installer>Installer sur le t\xE9l\xE9phone<small>Une ic\xF4ne, et \xE7a marche sans r\xE9seau</small></button>':""}
      <button class="mb" data-set>R\xE9glages</button>${Bv()}</div>`},i=()=>`<div class="cote"><h1>R\xE9glages</h1>
      <button class="mb" data-tog="sfx">Sons <b>${de.on.sfx?"activ\xE9s":"coup\xE9s"}</b></button>
      <button class="mb" data-tog="music">Musique <b>${de.on.music?"activ\xE9e":"coup\xE9e"}</b></button>
      <button class="mb" data-back>Retour</button><p class="aide">L'argent du jeu n'est pas du vrai argent : on ne peut pas le retirer.</p></div>`,s=()=>`<div class="cote"><label for="restoIn">Le nom de ton garbadrome ?</label>
      <input id="restoIn" maxlength="24" placeholder="Garba chez ISSA" autocomplete="off">
      <div class="sugs">${["Garba chez ISSA","Le Garba du Carrefour","Chez Tantie Awa","Garba 2000"].map(a=>`<span data-sug="${a}">${a}</span>`).join("")}</div>
      <button class="mb hi" data-go>Ouvrir mon garbadrome</button>
      <button class="mb" data-back>Retour</button></div>`,r=a=>{var u,h,p,d,x;e.innerHTML=a,e.querySelectorAll("button").forEach(f=>f.addEventListener("pointerenter",()=>e.querySelectorAll("button").forEach(y=>y.classList.toggle("sel",y===f)))),(u=e.querySelector("[data-installer]"))==null||u.addEventListener("click",()=>Uv()),(h=e.querySelector("[data-cont]"))==null||h.addEventListener("pointerdown",f=>{f.stopPropagation(),Yy(),qh(G0),Ts("continue","Partie reprise"),Bb(n),e.style.display="none",te(`Jour ${c.day}, ${Ys(c.min)} \u2600\uFE0F Bon retour, patron !`,3)});let o=e.querySelector("[data-new]");o==null||o.addEventListener("pointerdown",f=>{if(f.stopPropagation(),n&&!o.dataset.sure){o.dataset.sure=1,o.textContent="S\xFBr ? Ta partie sera effac\xE9e";return}Yy(),qh(G0),r(s())});let l=e.querySelector("#restoIn");if(l){matchMedia("(pointer: coarse)").matches||l.focus(),e.querySelectorAll("[data-sug]").forEach(y=>y.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),l.value=y.dataset.sug}));let f=y=>{y==null||y.stopPropagation(),l.value.trim()||(l.value=l.placeholder||"Garba chez ISSA"),_m(l.value),l.blur(),e.style.display="none",St(),xf(),Tr(),qh(G0),Ts("partie","Partie lanc\xE9e"),te(`\u{1F389} Bienvenue chez \xAB ${Ps} \xBB !`,3)};e.querySelector("[data-go]").addEventListener("pointerdown",f),l.addEventListener("keydown",y=>{y.stopPropagation(),y.key==="Enter"&&f(y)}),l.addEventListener("pointerdown",y=>y.stopPropagation())}(p=e.querySelector("[data-set]"))==null||p.addEventListener("pointerdown",f=>{f.stopPropagation(),r(i())}),(d=e.querySelector("[data-back]"))==null||d.addEventListener("pointerdown",f=>{f.stopPropagation(),r(t())}),e.querySelectorAll("[data-tog]").forEach(f=>f.addEventListener("pointerdown",y=>{y.stopPropagation(),Db(f.dataset.tog,!de.on[f.dataset.tog]),r(i())})),(x=e.querySelector("button"))==null||x.classList.add("sel")};r(t()),Nv(()=>{e.style.display!=="none"&&e.querySelector("[data-set]")&&r(t())})}var G0=()=>{var n,e;(e=(n=navigator.storage)==null?void 0:n.persist)==null||e.call(n).catch(()=>{}),Go(),e0()};document.addEventListener("visibilitychange",()=>{var n,e;document.hidden?((n=de.ctx)==null||n.suspend(),(e=de.piste)==null||e.pause()):Go()});var U3=new Tl,n_=0,i_=(jr?[1,.85,.75]:[1.6,1.35,1.15,1]).filter((n,e)=>e===0||n<window.devicePixelRatio),s_=0,nc=0,V0=0,yd=0;{let n=new ei;Y.updateMatrixWorld(!0),Y.traverse(e=>{!e.isMesh||e.isSkinnedMesh||e.isInstancedMesh||!e.castShadow||(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),n.copy(e.geometry.boundingSphere).applyMatrix4(e.matrixWorld),n.radius<.085&&(e.castShadow=!1))})}function B3(n){nc++,(nc<4||nc%3===0)&&(en.shadowMap.needsUpdate=!0),!(n>.25||document.hidden||nc<300)&&(yd+=n,n>1/34&&(V0+=n),yd>4&&(V0>yd*.6&&s_<i_.length-1&&en.setPixelRatio(Math.min(window.devicePixelRatio,i_[++s_])),yd=V0=0))}var xo=null,W0=window.__fautes={};function gn(n,e,...t){try{e(...t)}catch(i){if(W0[n]||(W0[n]=0,console.error(`panne ${n}`,i),Ts(`panne-${n}`,`Panne : ${n}`)),W0[n]++,n==="clients"&&xo&&xo.mode!=="leave")try{Lo(xo)}catch{it.splice(it.indexOf(xo),1),Y.remove(xo.body)}}}function kb(){requestAnimationFrame(kb);let n=U3.getDelta(),e=Math.min(n,.05);B3(n);let t=Po.x,i=Po.y;mi.on||gt?re.fige=!0:re.fige=!1,(ki.w||ki.z||ki.arrowup)&&(i-=1),(ki.s||ki.arrowdown)&&(i+=1),(ki.a||ki.q||ki.arrowleft)&&(t-=1),(ki.d||ki.arrowright)&&(t+=1),re.fige&&(t=i=0);let s=Math.hypot(t,i);s>1&&(t/=s,i/=s);let r=Math.sin(re.yaw),a=Math.cos(re.yaw);if(re.x+=(t*a+i*r)*re.speed*e,re.z+=(-t*r+i*a)*re.speed*e,yw(),s>.1&&(n_+=e*9),!mi.on&&(gt==null?void 0:gt.type)!=="coupe"&&(Je.position.set(re.x,re.eye+Math.sin(n_)*.025,re.z),Je.rotation.set(re.pitch,re.yaw,0,"YXZ"),Td>0)){Td-=e;let o=Math.max(0,Td/.35);Je.position.lerp(G_,o*o*(3-2*o)),Je.quaternion.slerp(V_,o*o*(3-2*o))}gn("gestes",q_,e),gn("equipe",fb,e),gn("clients",ib,e),gn("blagues",cA,e),gn("paroles",oA,e),gn("apprenti",lb,e),gn("jour",KA,e),gn("heure",DA,e),gn("boutique",WA,e),gn("son",_3),gn("rue",o3,e),gn("livraison",x3,e),gn("corps",Vv,e,Y),gn("meteo",g3,e),gn("tutoriel",L3,e),gn("visee",L_),gn("bulles",sb),gn("messages",mw,e),gn("sauvegarde",S3,e),en.render(Y,Je)}Tv(()=>te("Touche encore \xAB retour \xBB pour quitter le jeu",2.5));Cv(en.domElement,()=>{r_(),en.setSize(bn.w,bn.h,!1)});[["Atti\xE9k\xE9",.5],["Oignons",.3],["Tomates",.3],["Piment",.25]].forEach(([n,e])=>Ub("comptoir",n,e));St();Fo();of();N3();{Vh(92);let n=performance.now(),e=()=>{nc>3&&(eo.itemsFini||performance.now()-n>8e3)?(Pv(),Av(),Ts("pret",jr?"Jeu charg\xE9 (l\xE9ger)":"Jeu charg\xE9"),setTimeout(()=>Ov(()=>ae("start").style.display!=="none"&&!ae("restoIn")),1500)):setTimeout(e,120)};eo.onLoad=()=>{eo.itemsFini=!0},setTimeout(e,200)}window.__rien=0&&{lavage:mi,eauSavon:wn,eauClaire:ls,balayer:$_,dirtyFloor:ca,engager:zm,renvoyer:db,updateEquipe:fb,updateGestes:q_,changerMain:Cm,interactables:le,toast:te,get geste(){return gt},get cleanPlates(){return An},state:c,player:re,camera:Je,scene:Y,doAction:Am,clients:it,spawnClient:Q_,updateClients:ib,tables:pi,updateApprentice:lb,get apprentice(){return at},binFish:Pt,tray:jt,dirtSpots:Vi,openPhone:ko,closePhone:Ar,phone:Ue,pendingWave:an,SLOTS:Um,audio:de,setRestoName:_m,get restoName(){return Ps},saveGame:Tr,loadGame:Bb,tuto:he,startTuto:xf,consume:uf,sfx:$e,weather:fi,setWeather:wb,cart3d:Wi,sendCart:Lb,renderer:en,streetGoods:Ut,ZONES:Cn,crowdServed:K_,spoilThon:ab,buyUpgrade:xb,applyUpgrade:Hm,startRefill:nb,playerSees:hm,goal:sf,renderPhone:Ft,carafes:wr,barrels:Co,fire:ub,hireSeeker:cb,step:()=>{Je.position.set(re.x,re.eye,re.z),Je.rotation.set(re.pitch,re.yaw,0,"YXZ"),Je.updateMatrixWorld(),L_(),sb(),en.render(Y,Je)}};kb();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
