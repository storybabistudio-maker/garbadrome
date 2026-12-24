var lx=0,ap=1,cx=2;var Rl=1,Yu=2,eo=3,fr=0,Bn=1,vt=2,qr=0,to=1,$r=2,op=3,lp=4,ux=5;var Xr=100,hx=101,dx=102,fx=103,px=104,mx=200,gx=201,xx=202,vx=203,cp=204,up=205,yx=206,_x=207,bx=208,Mx=209,Ex=210,Sx=211,Tx=212,wx=213,Ax=214,mu=0,gu=1,xu=2,Oa=3,vu=4,yu=5,_u=6,bu=7,hp=0,Rx=1,Cx=2,Ss=0,dp=1,fp=2,pp=3,mp=4,gp=5,xp=6,vp=7,Zf="attached",Px="detached",yp=300,Xs=301,pr=302,Cl=303,Pl=304,zr=1e3,ys=1001,Mu=1002,sn=1003,ju=1004;var _p=1005;var Qn=1006,Ix=1007;var Yr=1008;var ui=1009,bp=1010,Mp=1011,no=1012,Zu=1013,ts=1014,hi=1015,ns=1016,Ju=1017,Ku=1018,jr=1020,Ep=35902,Sp=35899,Tp=1021,wp=1022,Fi=1023,bs=1026,Ts=1027,Qu=1028,eh=1029,mr=1030,th=1031;var nh=1033,Il=33776,Ll=33777,Dl=33778,Nl=33779,ih=35840,sh=35841,rh=35842,ah=35843,oh=36196,lh=37492,ch=37496,uh=37488,hh=37489,Ul=37490,dh=37491,fh=37808,ph=37809,mh=37810,gh=37811,xh=37812,vh=37813,yh=37814,_h=37815,bh=37816,Mh=37817,Eh=37818,Sh=37819,Th=37820,wh=37821,Ah=36492,Rh=36494,Ch=36495,Ph=36283,Ih=36284,Bl=36285,Lh=36286;var sl=2300,Eu=2301,du=2302,Jf=2303,Kf=2400,Qf=2401,ep=2402;var Lx=3200;var Dh=0,Dx=1,Ys="",Xt="srgb",rl="srgb-linear",al="linear",Nt="srgb";var fu=7680;var Nx=519,Ux=512,Bx=513,Ox=514,Ap=515,Fx=516,zx=517,Rp=518,Cp=519,Pp=35044;var Ip="300 es",Bi=2e3,Fa=2001;function hM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var dM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dM.Float16Array=Float16Array);function fM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kx(){let n=za("canvas");return n.style.display="block",n}var yg={},ka=null;function ol(...n){let e="THREE."+n.shift();ka?ka("log",e,...n):console.log(e,...n)}function Hx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=Hx(n);let e="THREE."+n.shift();if(ka)ka("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Hx(n);let e="THREE."+n.shift();if(ka)ka("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _s(...n){let e=n.join(" ");e in yg||(yg[e]=!0,$e(...n))}function Gx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vx={[mu]:mu,[xu]:_u,[vu]:vu,[Oa]:yu,[gu]:gu,[_u]:xu,[bu]:bu,[yu]:Oa},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mf=Math.PI/180,Su=180/Math.PI;function gr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function pM(n,e){return(n%e+e)%e}function Ef(n,e,t){return(1-t)*n+t*e}function Nh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Bp=class Bp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bp.prototype.isVector2=!0;var He=Bp,Mi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],u=i[s+1],h=i[s+2],p=i[s+3],d=r[a+0],x=r[a+1],f=r[a+2],y=r[a+3];if(p!==y||l!==d||u!==x||h!==f){let m=l*d+u*x+h*f+p*y;m<0&&(d=-d,x=-x,f=-f,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+d*o,u=u*g+x*o,h=h*g+f*o,p=p*g+y*o}else{l=l*g+d*o,u=u*g+x*o,h=h*g+f*o,p=p*g+y*o;let _=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=_,u*=_,h*=_,p*=_}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],h=i[s+3],p=r[a],d=r[a+1],x=r[a+2],f=r[a+3];return e[t]=o*f+h*p+l*x-u*d,e[t+1]=l*f+h*d+u*p-o*x,e[t+2]=u*f+h*x+o*d-l*p,e[t+3]=h*f-o*p-l*d-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(s/2),p=o(r/2),d=l(i/2),x=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*p+u*x*f,this._y=u*x*p-d*h*f,this._z=u*h*f+d*x*p,this._w=u*h*p-d*x*f;break;case"YXZ":this._x=d*h*p+u*x*f,this._y=u*x*p-d*h*f,this._z=u*h*f-d*x*p,this._w=u*h*p+d*x*f;break;case"ZXY":this._x=d*h*p-u*x*f,this._y=u*x*p+d*h*f,this._z=u*h*f+d*x*p,this._w=u*h*p-d*x*f;break;case"ZYX":this._x=d*h*p-u*x*f,this._y=u*x*p+d*h*f,this._z=u*h*f-d*x*p,this._w=u*h*p+d*x*f;break;case"YZX":this._x=d*h*p+u*x*f,this._y=u*x*p+d*h*f,this._z=u*h*f-d*x*p,this._w=u*h*p-d*x*f;break;case"XZY":this._x=d*h*p-u*x*f,this._y=u*x*p-d*h*f,this._z=u*h*f+d*x*p,this._w=u*h*p+d*x*f;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(i>o&&i>p){let x=2*Math.sqrt(1+i-o-p);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(o>p){let x=2*Math.sqrt(1+o-i-p);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+p-i-o);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-i*u,this._z=r*h+a*u+i*l-s*o,this._w=a*h-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Op=class Op{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_g.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_g.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*u+a*p-o*h,this.y=i+l*h+o*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Op.prototype.isVector3=!0;var L=Op,Sf=new L,_g=new Mi,Fp=class Fp{constructor(e,t,i,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u)}set(e,t,i,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],h=i[4],p=i[7],d=i[2],x=i[5],f=i[8],y=s[0],m=s[3],g=s[6],_=s[1],w=s[4],T=s[7],A=s[2],E=s[5],v=s[8];return r[0]=a*y+o*_+l*A,r[3]=a*m+o*w+l*E,r[6]=a*g+o*T+l*v,r[1]=u*y+h*_+p*A,r[4]=u*m+h*w+p*E,r[7]=u*g+h*T+p*v,r[2]=d*y+x*_+f*A,r[5]=d*m+x*w+f*E,r[8]=d*g+x*T+f*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-i*r*h+i*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*l-h*r,x=u*r-a*l,f=t*p+i*d+s*x;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=p*y,e[1]=(s*u-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(i*l-u*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fp.prototype.isMatrix3=!0;var st=Fp,Tf=new st,bg=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mg=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mM(){let n={enabled:!0,workingColorSpace:rl,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=Ba(s.r),s.g=Ba(s.g),s.b=Ba(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ys?al:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rl]:{primaries:e,whitePoint:i,transfer:al,toXYZ:bg,fromXYZ:Mg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:bg,fromXYZ:Mg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var bt=mM();function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xa,Tu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xa===void 0&&(xa=za("canvas")),xa.width=e.width,xa.height=e.height;let s=xa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vs(t[i]/255)*255):t[i]=Vs(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gM=0,Ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wf(s[a].image)):r.push(wf(s[a]))}else r=wf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var xM=0,Af=new L,Vn=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=Qn,a=Yr,o=Fi,l=ui,u=n.DEFAULT_ANISOTROPY,h=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=gr(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Af).x}get height(){return this.source.getSize(Af).y}get depth(){return this.source.getSize(Af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case Mu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case Mu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=yp;Vn.DEFAULT_ANISOTROPY=1;var zp=class zp{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],d=l[1],x=l[5],f=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(f+m)<.1&&Math.abs(u+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(u+1)/2,T=(x+1)/2,A=(g+1)/2,E=(h+d)/4,v=(p+y)/4,S=(f+m)/4;return w>T&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=v/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=E/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-f)*(m-f)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(p-y)/_,this.z=(d-h)/_,this.w=Math.acos((u+x+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zp.prototype.isVector4=!0;var Ct=zp,wu=class extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ll=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Au=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xu=class Xu{constructor(e,t,i,s,r,a,o,l,u,h,p,d,x,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u,h,p,d,x,f,y,m)}set(e,t,i,s,r,a,o,l,u,h,p,d,x,f,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=p,g[14]=d,g[3]=x,g[7]=f,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/va.setFromMatrixColumn(e,0).length(),r=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,x=a*p,f=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=x+f*u,t[5]=d-y*u,t[9]=-o*l,t[2]=y-d*u,t[6]=f+x*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,x=l*p,f=u*h,y=u*p;t[0]=d+y*o,t[4]=f*o-x,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=x*o-f,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,x=l*p,f=u*h,y=u*p;t[0]=d-y*o,t[4]=-a*p,t[8]=f+x*o,t[1]=x+f*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,x=a*p,f=o*h,y=o*p;t[0]=l*h,t[4]=f*u-x,t[8]=d*u+y,t[1]=l*p,t[5]=y*u+d,t[9]=x*u-f,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,x=a*u,f=o*l,y=o*u;t[0]=l*h,t[4]=y-d*p,t[8]=f*p+x,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=x*p+f,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*l,x=a*u,f=o*l,y=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=d*p+y,t[5]=a*h,t[9]=x*p-f,t[2]=f*p-x,t[6]=o*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vM,e,yM)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),rr.crossVectors(i,yi),rr.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),rr.crossVectors(i,yi)),rr.normalize(),Nc.crossVectors(yi,rr),s[0]=rr.x,s[4]=Nc.x,s[8]=yi.x,s[1]=rr.y,s[5]=Nc.y,s[9]=yi.y,s[2]=rr.z,s[6]=Nc.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],h=i[1],p=i[5],d=i[9],x=i[13],f=i[2],y=i[6],m=i[10],g=i[14],_=i[3],w=i[7],T=i[11],A=i[15],E=s[0],v=s[4],S=s[8],C=s[12],R=s[1],I=s[5],D=s[9],B=s[13],k=s[2],$=s[6],F=s[10],U=s[14],q=s[3],H=s[7],X=s[11],ne=s[15];return r[0]=a*E+o*R+l*k+u*q,r[4]=a*v+o*I+l*$+u*H,r[8]=a*S+o*D+l*F+u*X,r[12]=a*C+o*B+l*U+u*ne,r[1]=h*E+p*R+d*k+x*q,r[5]=h*v+p*I+d*$+x*H,r[9]=h*S+p*D+d*F+x*X,r[13]=h*C+p*B+d*U+x*ne,r[2]=f*E+y*R+m*k+g*q,r[6]=f*v+y*I+m*$+g*H,r[10]=f*S+y*D+m*F+g*X,r[14]=f*C+y*B+m*U+g*ne,r[3]=_*E+w*R+T*k+A*q,r[7]=_*v+w*I+T*$+A*H,r[11]=_*S+w*D+T*F+A*X,r[15]=_*C+w*B+T*U+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],d=e[10],x=e[14],f=e[3],y=e[7],m=e[11],g=e[15],_=l*x-u*d,w=o*x-u*p,T=o*d-l*p,A=a*x-u*h,E=a*d-l*h,v=a*p-o*h;return t*(y*_-m*w+g*T)-i*(f*_-m*A+g*E)+s*(f*w-y*A+g*v)-r*(f*T-y*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-o*u)-i*(r*h-o*l)+s*(r*u-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],d=e[10],x=e[11],f=e[12],y=e[13],m=e[14],g=e[15],_=t*o-i*a,w=t*l-s*a,T=t*u-r*a,A=i*l-s*o,E=i*u-r*o,v=s*u-r*l,S=h*y-p*f,C=h*m-d*f,R=h*g-x*f,I=p*m-d*y,D=p*g-x*y,B=d*g-x*m,k=_*B-w*D+T*I+A*R-E*C+v*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/k;return e[0]=(o*B-l*D+u*I)*$,e[1]=(s*D-i*B-r*I)*$,e[2]=(y*v-m*E+g*A)*$,e[3]=(d*E-p*v-x*A)*$,e[4]=(l*R-a*B-u*C)*$,e[5]=(t*B-s*R+r*C)*$,e[6]=(m*T-f*v-g*w)*$,e[7]=(h*v-d*T+x*w)*$,e[8]=(a*D-o*R+u*S)*$,e[9]=(i*R-t*D-r*S)*$,e[10]=(f*E-y*T+g*_)*$,e[11]=(p*T-h*E-x*_)*$,e[12]=(o*C-a*I-l*S)*$,e[13]=(t*I-i*C+s*S)*$,e[14]=(y*w-f*A-m*_)*$,e[15]=(h*A-p*w+d*_)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+i,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,p=o+o,d=r*u,x=r*h,f=r*p,y=a*h,m=a*p,g=o*p,_=l*u,w=l*h,T=l*p,A=i.x,E=i.y,v=i.z;return s[0]=(1-(y+g))*A,s[1]=(x+T)*A,s[2]=(f-w)*A,s[3]=0,s[4]=(x-T)*E,s[5]=(1-(d+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(f+w)*v,s[9]=(m-_)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=va.set(s[0],s[1],s[2]).length(),o=va.set(s[4],s[5],s[6]).length(),l=va.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ji.copy(this);let u=1/a,h=1/o,p=1/l;return ji.elements[0]*=u,ji.elements[1]*=u,ji.elements[2]*=u,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=p,ji.elements[9]*=p,ji.elements[10]*=p,t.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Bi,l=!1){let u=this.elements,h=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),x=(i+s)/(i-s),f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===Bi)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Fa)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=f,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bi,l=!1){let u=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),x=-(i+s)/(i-s),f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===Bi)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===Fa)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=f,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xu.prototype.isMatrix4=!0;var ht=Xu,va=new L,ji=new ht,vM=new L(0,0,0),yM=new L(1,1,1),rr=new L,Nc=new L,yi=new L,Eg=new ht,Sg=new Mi,Qi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],p=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_M=0,Tg=new L,ya=new Mi,Fs=new ht,Uc=new L,$o=new L,bM=new L,MM=new Mi,wg=new L(1,0,0),Ag=new L(0,1,0),Rg=new L(0,0,1),Cg={type:"added"},EM={type:"removed"},_a={type:"childadded",child:null},Rf={type:"childremoved",child:null},Cf=!0,Pf=!0,Pt=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Qi,i=new Mi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new st}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Cf,this.matrixWorldAutoUpdate=Pf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(Rg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(Rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uc.copy(e):Uc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt($o,Uc,this.up):Fs.lookAt(Uc,$o,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(Fs),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cg),_a.child=e,this.dispatchEvent(_a),_a.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(EM),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cg),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,bM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,MM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),x=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf=e}};Pt.DEFAULT_UP=new L(0,1,0);var ze=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},SM={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(u,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),x=.02,f=.005;u.inputState.pinching&&d>x+f?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=x-f&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(SM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function If(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=pM(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=If(a,r,e+1/3),this.g=If(a,r,e),this.b=If(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=$x[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return bt.workingToColorSpace(Gn.copy(this),e),Math.round(Mt(Gn.r*255,0,255))*65536+Math.round(Mt(Gn.g*255,0,255))*256+Math.round(Mt(Gn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Gn.copy(this),t);let i=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Xt){bt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,i=Gn.g,s=Gn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Nr),Zi.s===0&&(Zi.h=Nr.h),Nr.s===0&&(Nr.h=Zi.h);let i=Ef(Zi.h,Nr.h,t),s=Ef(Zi.s,Nr.s,t),r=Ef(Zi.l,Nr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Pe;Pe.NAMES=$x;var cl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wa=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=new L,zs=new L,Lf=new L,ks=new L,ba=new L,Ma=new L,Pg=new L,Df=new L,Nf=new L,Uf=new L,Bf=new Ct,Of=new Ct,Ff=new Ct,qa=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ji.subVectors(s,t),zs.subVectors(i,t),Lf.subVectors(e,t);let a=Ji.dot(Ji),o=Ji.dot(zs),l=Ji.dot(Lf),u=zs.dot(zs),h=zs.dot(Lf),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,x=(u*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-x-f,f,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ks.x),l.addScaledVector(a,ks.y),l.addScaledVector(o,ks.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Bf.setScalar(0),Of.setScalar(0),Ff.setScalar(0),Bf.fromBufferAttribute(e,t),Of.fromBufferAttribute(e,i),Ff.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bf,r.x),a.addScaledVector(Of,r.y),a.addScaledVector(Ff,r.z),a}static isFrontFacing(e,t,i,s){return Ji.subVectors(i,t),zs.subVectors(e,t),Ji.cross(zs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Ji.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ba.subVectors(s,i),Ma.subVectors(r,i),Df.subVectors(e,i);let l=ba.dot(Df),u=Ma.dot(Df);if(l<=0&&u<=0)return t.copy(i);Nf.subVectors(e,s);let h=ba.dot(Nf),p=Ma.dot(Nf);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*u;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ba,a);Uf.subVectors(e,r);let x=ba.dot(Uf),f=Ma.dot(Uf);if(f>=0&&x<=f)return t.copy(r);let y=x*u-l*f;if(y<=0&&u>=0&&f<=0)return o=u/(u-f),t.copy(i).addScaledVector(Ma,o);let m=h*f-x*p;if(m<=0&&p-h>=0&&x-f>=0)return Pg.subVectors(r,s),o=(p-h)/(p-h+(x-f)),t.copy(s).addScaledVector(Pg,o);let g=1/(m+y+d);return a=y*g,o=d*g,t.copy(i).addScaledVector(ba,a).addScaledVector(Ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bc.copy(i.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xo),Oc.subVectors(this.max,Xo),Ea.subVectors(e.a,Xo),Sa.subVectors(e.b,Xo),Ta.subVectors(e.c,Xo),!zf(TM,Ea,Sa,Ta,Oc)))return!1;ar.subVectors(Sa,Ea),or.subVectors(Ta,Sa),Ur.subVectors(Ea,Ta);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Ur.z,Ur.y,ar.z,0,-ar.x,or.z,0,-or.x,Ur.z,0,-Ur.x,-ar.y,ar.x,0,-or.y,or.x,0,-Ur.y,Ur.x,0];return zf(t,Ea,Sa,Ta,Oc)?(Fc.crossVectors(ar,or),t=[Fc.x,Fc.y,Fc.z],zf(t,Ea,Sa,Ta,Oc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hs=[new L,new L,new L,new L,new L,new L,new L,new L],Ki=new L,Bc=new Wn,Ea=new L,Sa=new L,Ta=new L,ar=new L,or=new L,Ur=new L,Xo=new L,Oc=new L,Fc=new L,Br=new L,TM=[1,0,0,0,1,0,0,0,1];function zf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Br.fromArray(n,r);let o=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),l=e.dot(Br),u=t.dot(Br),h=i.dot(Br);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var mn=new L,zc=new He,wM=0,Yt=class extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pp,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qx(e,this.array)}};var ul=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hl=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rt=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},AM=new Wn,Yo=new L,kf=new L,ti=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):AM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Yo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(kf)),this.expandByPoint(Yo.copy(e.center).sub(kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},RM=0,Ui=new ht,Hf=new Pt,wa=new L,_i=new Wn,jo=new Wn,xs=new L,kc=new L,Hc=new L,rn=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hM(e)?hl:ul)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(kc.addVectors(this.boundingBox.min,_i.min),Hc.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(kc),this.boundingBox.expandByPoint(Hc)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jo.setFromBufferAttribute(o),this.morphTargetsRelative?(kc.addVectors(_i.min,jo.min),Hc.addVectors(_i.max,jo.max),_i.expandByPoint(kc),_i.expandByPoint(Hc)):(_i.expandByPoint(jo.min),_i.expandByPoint(jo.max))}_i.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)xs.fromBufferAttribute(o,u),l&&(wa.fromBufferAttribute(e,u),xs.add(wa)),s=Math.max(s,i.distanceToSquared(xs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let h=new L,p=new L,d=new L,x=new He,f=new He,y=new He,m=new L,g=new L;function _(C,R,I){u[C]=u[R]=u[I]=1,h.fromBufferAttribute(i,C),p.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),x.fromBufferAttribute(r,C),f.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),p.sub(h),d.sub(h),f.sub(x),y.sub(x);let D=1/(f.x*y.y-y.x*f.y);isFinite(D)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(D),g.copy(d).multiplyScalar(f.x).addScaledVector(p,-y.x).multiplyScalar(D),o[C].add(m),o[R].add(m),o[I].add(m),l[C].add(g),l[R].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){let I=w[C],D=I.start,B=I.count;for(let k=D,$=Math.min(e.count,D+B);k<$;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let T=new L,A=new L,E=new L,v=new L;function S(C){E.fromBufferAttribute(s,C),v.copy(E);let R=o[C];T.copy(R),T.sub(E.multiplyScalar(E.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),A.crossVectors(v,R);let D=A.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,D)}for(let C=0,R=i.count;C<R;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,u=new L,h=new L,p=new L;if(e)for(let d=0,x=e.count;d<x;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),o.add(h),l.add(h),u.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xs.fromBufferAttribute(e,t),xs.normalize(),e.setXYZ(t,xs.x,xs.y,xs.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(l.length*h),x=0,f=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*h;for(let g=0;g<h;g++)d[f++]=u[x++]}return new Yt(d,h,p)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],x=e(d,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,d=u.length;p<d;p++){let x=u[p];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,x=p.length;d<x;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pp,this.updateRanges=[],this.version=0,this.uuid=gr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ig(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ig(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ig(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Kn=new L,dl=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ol("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ol("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qx(e,this.data.array)}},Gf=new L,CM=new L,PM=new st,bi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gf.subVectors(i,t).cross(CM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||PM.getNormalMatrix(e),s=this.coplanarPoint(Gf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},IM=0,Es=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IM++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=to,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cp,this.blendDst=up,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fu,this.stencilZFail=fu,this.stencilZPass=fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ws=class extends Es{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Aa,Zo=new L,Ra=new L,Ca=new L,Pa=new He,Jo=new He,Xx=new ht,Gc=new L,Ko=new L,Vc=new L,Lg=new He,Vf=new He,Dg=new He,qs=class extends Pt{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Aa===void 0){Aa=new rn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ru(t,5);Aa.setIndex([0,1,2,0,2,3]),Aa.setAttribute("position",new dl(i,3,0,!1)),Aa.setAttribute("uv",new dl(i,2,3,!1))}this.geometry=Aa,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ra.setFromMatrixScale(this.matrixWorld),Xx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ra.multiplyScalar(-Ca.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Wc(Gc.set(-.5,-.5,0),Ca,a,Ra,s,r),Wc(Ko.set(.5,-.5,0),Ca,a,Ra,s,r),Wc(Vc.set(.5,.5,0),Ca,a,Ra,s,r),Lg.set(0,0),Vf.set(1,0),Dg.set(1,1);let o=e.ray.intersectTriangle(Gc,Ko,Vc,!1,Zo);if(o===null&&(Wc(Ko.set(-.5,.5,0),Ca,a,Ra,s,r),Vf.set(0,1),o=e.ray.intersectTriangle(Gc,Vc,Ko,!1,Zo),o===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:qa.getInterpolation(Zo,Gc,Ko,Vc,Lg,Vf,Dg,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wc(n,e,t,i,s,r){Pa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Jo.x=r*Pa.x-s*Pa.y,Jo.y=s*Pa.x+r*Pa.y):Jo.copy(Pa),n.copy(e),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(Xx)}var Gs=new L,Wf=new L,qc=new L,$c=new L,kr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wf.copy(e).add(t).multiplyScalar(.5),qc.copy(t).sub(e).normalize(),$c.copy(this.origin).sub(Wf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qc),o=$c.dot(this.direction),l=-$c.dot(qc),u=$c.lengthSq(),h=Math.abs(1-a*a),p,d,x,f;if(h>0)if(p=a*l-o,d=a*o-l,f=r*h,p>=0)if(d>=-f)if(d<=f){let y=1/h;p*=y,d*=y,x=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;else d<=-f?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+u):d<=f?(p=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Wf).addScaledVector(qc,d),x}intersectSphere(e,t){if(e.radius<0)return null;Gs.subVectors(e.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,x=e.z-a.z,f=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,T=Math.abs(l),A=Math.abs(u),E=Math.abs(h),v,S,C,R,I,D,B,k,$,F,U,q;if(T>=A&&T>=E?(C=l,D=p,$=f,q=g,l>=0?(v=u,S=h,R=d,I=x,B=y,k=m,F=_,U=w):(v=h,S=u,R=x,I=d,B=m,k=y,F=w,U=_)):A>=E?(C=u,D=d,$=y,q=_,u>=0?(v=h,S=l,R=x,I=p,B=m,k=f,F=w,U=g):(v=l,S=h,R=p,I=x,B=f,k=m,F=g,U=w)):(C=h,D=x,$=m,q=w,h>=0?(v=l,S=u,R=p,I=d,B=f,k=y,F=g,U=_):(v=u,S=l,R=d,I=p,B=y,k=f,F=_,U=g)),C===0)return null;let H=v/C,X=S/C,ne=1/C,Me=R-H*D,Ge=I-X*D,j=B-H*$,he=k-X*$,Ie=F-H*q,Ve=U-X*q,de=Ie*he-Ve*j,We=Me*Ve-Ge*Ie,zt=j*Ge-he*Me;if(s){if(de<0||We<0||zt<0)return null}else if((de<0||We<0||zt<0)&&(de>0||We>0||zt>0))return null;let Xe=de+We+zt;if(Xe===0)return null;let At=ne*(de*D+We*$+zt*q);return(Xe>0?At<0:At>0)?null:this.at(At/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ng=new ht,Or=new kr,Xc=new ti,Ug=new L,Yc=new L,jc=new L,Zc=new L,Bg=new L,Og=new L,Fg=new L,Jc=new He,Kc=new He,Qc=new He,qf=new Ct,eu=new Ct,zg=new L,tu=new L,ce=class extends Pt{constructor(e=new rn,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){eu.setScalar(0);for(let u=0,h=a.length;u<h;u++){let p=l[u];p!==0&&(qf.fromBufferAttribute(a[u],t),o?eu.addScaledVector(qf,p):eu.addScaledVector(qf.sub(i),p))}i.add(eu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(r),Or.copy(e.ray).recast(e.near),!(Xc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Xc,Ug)===null||Or.origin.distanceToSquared(Ug)>(e.far-e.near)**2))&&(Ng.copy(r).invert(),Or.copy(e.ray).applyMatrix4(Ng),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=a[m.materialIndex],_=Math.max(m.start,x.start),w=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let T=_,A=w;T<A;T+=3){let E=o.getX(T),v=o.getX(T+1),S=o.getX(T+2);s=nu(this,g,e,i,u,h,p,E,v,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let m=f,g=y;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),T=o.getX(m+2);s=nu(this,a,e,i,u,h,p,_,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=a[m.materialIndex],_=Math.max(m.start,x.start),w=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let T=_,A=w;T<A;T+=3){let E=T,v=T+1,S=T+2;s=nu(this,g,e,i,u,h,p,E,v,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let m=f,g=y;m<g;m+=3){let _=m,w=m+1,T=m+2;s=nu(this,a,e,i,u,h,p,_,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function LM(n,e,t,i,s,r,a,o){let l;if(e.side===Bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===fr,o),l===null)return null;tu.copy(o),tu.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(tu);return u<t.near||u>t.far?null:{distance:u,point:tu.clone(),object:n}}function nu(n,e,t,i,s,r,a,o,l,u){n.getVertexAttribute("position",o,Yc),n.getVertexAttribute("position",l,jc),n.getVertexAttribute("position",u,Zc);let h=LM(n,e,t,i,Yc,jc,Zc,zg);if(h){let p=new L;qa.getBarycoord(zg,Yc,jc,Zc,p),s&&(n.getVertexAttribute("uv",o,Jc),n.getVertexAttribute("uv",l,Kc),n.getVertexAttribute("uv",u,Qc),h.uv=new He().addScaledVector(Jc,p.x).addScaledVector(Kc,p.y).addScaledVector(Qc,p.z)),r&&(n.getVertexAttribute("uv1",o,Jc),n.getVertexAttribute("uv1",l,Kc),n.getVertexAttribute("uv1",u,Qc),h.uv1=new He().addScaledVector(Jc,p.x).addScaledVector(Kc,p.y).addScaledVector(Qc,p.z)),a&&(n.getVertexAttribute("normal",o,Bg),n.getVertexAttribute("normal",l,Og),n.getVertexAttribute("normal",u,Fg),h.normal=new L().addScaledVector(Bg,p.x).addScaledVector(Og,p.y).addScaledVector(Fg,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new L,materialIndex:0};qa.getNormal(Yc,jc,Zc,d.normal),h.face=d,h.barycoord=p}return h}var Qo=new Ct,kg=new Ct,Hg=new Ct,Gg=new Ct,el=new Ct,iu=new L,$f=new ti,Vg=new ht,Xf=new kr,fl=class extends ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zf,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,iu),this.boundingBox.expandByPoint(iu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,iu),this.boundingSphere.expandByPoint(iu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$f.copy(this.boundingSphere),$f.applyMatrix4(s),e.ray.intersectsSphere($f)!==!1&&(Vg.copy(s).invert(),Xf.copy(e.ray).applyMatrix4(Vg),!(this.boundingBox!==null&&Xf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(el.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,el),i.x=el.x,i.y=el.y,i.z=el.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Px?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;kg.fromBufferAttribute(s.attributes.skinIndex,e),Hg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Qo.copy(t),t.set(0,0,0,0)):(Qo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Hg.getComponent(r);if(a!==0){let o=kg.getComponent(r);Gg.copy(Qo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Gg,a)}}return t.isVector4&&(t.w=Qo.w),t.applyMatrix4(this.bindMatrixInverse)}},$a=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xa=class extends Vn{constructor(e=null,t=1,i=1,s,r,a,o,l,u=sn,h=sn,p,d){super(null,a,o,l,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wg=new ht,DM=new ht,pl=class n{constructor(e=[],t=[]){this.uuid=gr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ht;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:DM;Wg.multiplyMatrices(o,t[r]),Wg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xa(t,e,e,Fi,hi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new $a),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ml=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ia=new ht,qg=new ht,su=[],$g=new Wn,NM=new ht,tl=new ce,nl=new ti,ci=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,NM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ia),$g.copy(e.boundingBox).applyMatrix4(Ia),this.boundingBox.union($g)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ia),nl.copy(e.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(i),e.ray.intersectsSphere(nl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ia),qg.multiplyMatrices(i,Ia),tl.matrixWorld=qg,tl.raycast(e,su);for(let a=0,o=su.length;a<o;a++){let l=su[a];l.instanceId=r,l.object=this,t.push(l)}su.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(s*this.count),s,this.count,Qu,hi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fr=new ti,UM=new He(.5,.5),ru=new L,cr=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],u=r[3],h=r[4],p=r[5],d=r[6],x=r[7],f=r[8],y=r[9],m=r[10],g=r[11],_=r[12],w=r[13],T=r[14],A=r[15];if(s[0].setComponents(u-a,x-h,g-f,A-_).normalize(),s[1].setComponents(u+a,x+h,g+f,A+_).normalize(),s[2].setComponents(u+o,x+p,g+y,A+w).normalize(),s[3].setComponents(u-o,x-p,g-y,A-w).normalize(),i)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(u-l,x-d,g-m,A-T).normalize();else if(s[4].setComponents(u-l,x-d,g-m,A-T).normalize(),t===Bi)s[5].setComponents(u+l,x+d,g+m,A+T).normalize();else if(t===Fa)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);let t=UM.distanceTo(e.center);return Fr.radius=.7071067811865476+t,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ru.x=s.normal.x>0?e.max.x:e.min.x,ru.y=s.normal.y>0?e.max.y:e.min.y,ru.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xg=new ht,Cu=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cr),i[s].setFromProjectionMatrix(Xg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Hr=class extends Es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pu=new L,Iu=new L,Yg=new ht,il=new kr,au=new ti,Yf=new L,jg=new L,Ya=class extends Pt{constructor(e=new rn,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Pu.fromBufferAttribute(t,s-1),Iu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Pu.distanceTo(Iu);e.setAttribute("lineDistance",new Rt(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),au.copy(i.boundingSphere),au.applyMatrix4(s),au.radius+=r,e.ray.intersectsSphere(au)===!1)return;Yg.copy(s).invert(),il.copy(e.ray).applyMatrix4(Yg);let o=r/s.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let x=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let y=x,m=f-1;y<m;y+=u){let g=h.getX(y),_=h.getX(y+1),w=ou(this,e,il,l,g,_,y);w&&t.push(w)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(x),g=ou(this,e,il,l,y,m,f-1);g&&t.push(g)}}else{let x=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let y=x,m=f-1;y<m;y+=u){let g=ou(this,e,il,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=ou(this,e,il,l,f-1,x,f-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ou(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Pu.fromBufferAttribute(o,s),Iu.fromBufferAttribute(o,r),t.distanceSqToSegment(Pu,Iu,Yf,jg)>i)return;Yf.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(Yf);if(!(u<e.near||u>e.far))return{distance:u,point:jg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Zg=new L,Jg=new L,gl=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Zg.fromBufferAttribute(t,s),Jg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zg.distanceTo(Jg);e.setAttribute("lineDistance",new Rt(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xl=class extends Vn{constructor(e=[],t=Xs,i,s,r,a,o,l,u,h){super(e,t,i,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends Vn{constructor(e,t,i,s,r,a,o,l,u){super(e,t,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends Vn{constructor(e,t,i=ts,s,r,a,o=sn,l=sn,u,h=bs,p=1){if(h!==bs&&h!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vl=class extends $s{constructor(e,t=ts,i=Xs,s,r,a=sn,o=sn,l,u=bs){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yl=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dt=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],d=0,x=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2));function f(y,m,g,_,w,T,A,E,v,S,C){let R=T/v,I=A/S,D=T/2,B=A/2,k=E/2,$=v+1,F=S+1,U=0,q=0,H=new L;for(let X=0;X<F;X++){let ne=X*I-B;for(let Me=0;Me<$;Me++){let Ge=Me*R-D;H[y]=Ge*_,H[m]=ne*w,H[g]=k,u.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[g]=E>0?1:-1,h.push(H.x,H.y,H.z),p.push(Me/v),p.push(1-X/S),U+=1}}for(let X=0;X<S;X++)for(let ne=0;ne<v;ne++){let Me=d+ne+$*X,Ge=d+ne+$*(X+1),j=d+(ne+1)+$*(X+1),he=d+(ne+1)+$*X;l.push(Me,Ge,he),l.push(Ge,j,he),q+=6}o.addGroup(x,q,C),x+=q,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Si=class n extends rn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new L,h=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let x=i+p/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],x=[],f=0,y=[],m=i/2,g=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(x,2));function _(){let T=new L,A=new L,E=0,v=(t-e)/i;for(let S=0;S<=r;S++){let C=[],R=S/r,I=R*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,k=B*l+o,$=Math.sin(k),F=Math.cos(k);A.x=I*$,A.y=-R*i+m,A.z=I*F,p.push(A.x,A.y,A.z),T.set($,v,F).normalize(),d.push(T.x,T.y,T.z),x.push(B,1-R),C.push(f++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=y[C][S],I=y[C+1][S],D=y[C+1][S+1],B=y[C][S+1];(e>0||C!==0)&&(h.push(R,I,B),E+=3),(t>0||C!==r-1)&&(h.push(I,D,B),E+=3)}u.addGroup(g,E,0),g+=E}function w(T){let A=f,E=new He,v=new L,S=0,C=T===!0?e:t,R=T===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,m*R,0),d.push(0,R,0),x.push(.5,.5),f++;let I=f;for(let D=0;D<=s;D++){let k=D/s*l+o,$=Math.cos(k),F=Math.sin(k);v.x=C*F,v.y=m*R,v.z=C*$,p.push(v.x,v.y,v.z),d.push(0,R,0),E.x=$*.5+.5,E.y=F*.5*R+.5,x.push(E.x,E.y),f++}for(let D=0;D<s;D++){let B=A+D,k=I+D;T===!0?h.push(k,k+1,B):h.push(k+1,k,B),S+=3}u.addGroup(g,S,T===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lu=class n extends rn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new L,T=new L,A=new L;for(let E=0;E<t.length;E+=3)x(t[E+0],w),x(t[E+1],T),x(t[E+2],A),l(w,T,A,_)}function l(_,w,T,A){let E=A+1,v=[];for(let S=0;S<=E;S++){v[S]=[];let C=_.clone().lerp(T,S/E),R=w.clone().lerp(T,S/E),I=E-S;for(let D=0;D<=I;D++)D===0&&S===E?v[S][D]=C:v[S][D]=C.clone().lerp(R,D/I)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function u(_){let w=new L;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(_),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function h(){let _=new L;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let T=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(T,1-A)}f(),p()}function p(){for(let _=0;_<a.length;_+=6){let w=a[_+0],T=a[_+2],A=a[_+4],E=Math.max(w,T,A),v=Math.min(w,T,A);E>.9&&v<.1&&(w<.2&&(a[_+0]+=1),T<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function x(_,w){let T=_*3;w.x=e[T+0],w.y=e[T+1],w.z=e[T+2]}function f(){let _=new L,w=new L,T=new L,A=new L,E=new He,v=new He,S=new He;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),T.set(r[C+6],r[C+7],r[C+8]),E.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),A.copy(_).add(w).add(T).divideScalar(3);let I=m(A);y(E,R+0,_,I),y(v,R+2,w,I),y(S,R+4,T,I)}}function y(_,w,T,A){A<0&&_.x===1&&(a[w]=_.x-1),T.x===0&&T.z===0&&(a[w]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Gr=class n extends Lu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var qn=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,h=l+1,p=e/o,d=t/l,x=[],f=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let w=0;w<u;w++){let T=w*p-r;f.push(T,-_,0),y.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+u*g,T=_+u*(g+1),A=_+1+u*(g+1),E=_+1+u*g;x.push(w,T,E),x.push(T,A,E)}this.setIndex(x),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(y,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},_l=class n extends rn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],u=[],h=[],p=e,d=(t-e)/s,x=new L,f=new He;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;x.x=p*Math.cos(g),x.y=p*Math.sin(g),l.push(x.x,x.y,x.z),u.push(0,0,1),f.x=(x.x/t+1)/2,f.y=(x.y/t+1)/2,h.push(f.x,f.y)}p+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let _=g+m,w=_,T=_+i+1,A=_+i+2,E=_+1;o.push(w,T,E),o.push(T,A,E)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var es=class n extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,h=[],p=new L,d=new L,x=[],f=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,T=a+w*o,A=e*Math.cos(T),E=Math.sqrt(e*e-A*A),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let C=S/t,R=s+C*r;p.x=-E*Math.cos(R),p.y=A,p.z=E*Math.sin(R),f.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),m.push(C+v,1-w),_.push(u++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let w=h[g][_+1],T=h[g][_],A=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&x.push(w,T,E),(g!==i-1||l<Math.PI)&&x.push(T,A,E)}this.setIndex(x),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(y,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bl=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],u=[],h=[],p=[],d=new L,x=new L,f=new L;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;x.x=(e+t*Math.cos(m))*Math.cos(_),x.y=(e+t*Math.cos(m))*Math.sin(_),x.z=t*Math.sin(m),u.push(x.x,x.y,x.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(x,d).normalize(),h.push(f.x,f.y,f.z),p.push(g/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,T=(s+1)*y+m;l.push(g,_,T),l.push(_,w,T)}this.setIndex(l),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Kg(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=Zr(n[t]);for(let s in i)e[s]=i[s]}return e}function Kg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function BM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Yx={clone:Zr,merge:$n},OM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OM,this.fragmentShader=FM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=BM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new He().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Du=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends Es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nu=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uu=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ur=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bu=class extends ur{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kf,endingEnd:Kf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qf:r=e,o=2*t-i;break;case ep:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qf:a=e,l=2*i-t;break;case ep:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,x=this._weightNext,f=(i-t)/(s-t),y=f*f,m=y*f,g=-d*m+2*d*y-d*f,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,w=(-1-x)*m+(1.5+x)*y+.5*f,T=x*m-x*y;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+_*a[u+A]+w*a[l+A]+T*a[p+A];return r}},Ou=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*h;return r}},Fu=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zu=class extends ur{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(i-t)/(s-t),y=1-f;for(let m=0;m!==o;++m)r[m]=a[u+m]*y+a[l+m]*f;return r}let d=o*2,x=e-1;for(let f=0;f!==o;++f){let y=a[u+f],m=a[l+f],g=x*d+f*2,_=p[g],w=p[g+1],T=e*d+f*2,A=h[T],E=h[T+1],v=kM(i,t,_,A,s);r[f]=jx(v,y,w,E,m)}return r}};function jx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function zM(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function kM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=jx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=zM(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),lu(e.settings)&&(i.settings={inTangents:La(e.settings.inTangents,Array),outTangents:La(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sl:t=this.InterpolantFactoryMethodDiscrete;break;case Eu:t=this.InterpolantFactoryMethodLinear;break;case du:t=this.InterpolantFactoryMethodSmooth;break;case Jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sl;case this.InterpolantFactoryMethodLinear:return Eu;case this.InterpolantFactoryMethodSmooth:return du;case this.InterpolantFactoryMethodBezier:return Jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;lu(this.settings)&&(Qg(this.settings.inTangents,e),Qg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;lu(this.settings)&&(ex(this.settings.inTangents,e),ex(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fM(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){je("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===du,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,x=p+i;for(let f=0;f!==i;++f){let y=t[p+f];if(y!==t[d+f]||y!==t[x+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let x=0;x!==i;++x)t[d+x]=t[p+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,lu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ex(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Eu;var hr=class extends Ti{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=sl;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ku=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};ku.prototype.ValueTypeName="color";var Hu=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Hu.prototype.ValueTypeName="number";var Gu=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)Mi.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ml=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Ti{constructor(e,t,i){super(e,t,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=sl;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vu=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Vu.prototype.ValueTypeName="vector";var pu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(tx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!tx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function tx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let x=u[p],f=u[p+1];if(x.global&&(x.lastIndex=0),x.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},io=new Wu,ja=class{constructor(e){this.manager=e!==void 0?e:io,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=new WeakMap,qu=class extends ja{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Da.get(a);p===void 0&&(p=[],Da.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=za("img");function l(){h(),t&&t(this);let p=Da.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onLoad&&x.onLoad(this)}Da.delete(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),pu.remove(`image:${e}`);let d=Da.get(this)||[];for(let x=0;x<d.length;x++){let f=d[x];f.onError&&f.onError(p)}Da.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pu.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var El=class extends ja{constructor(e){super(e)}load(e,t,i,s){let r=new Vn,a=new qu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Za=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ja=class extends Za{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jf=new ht,nx=new L,ix=new L,Sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nx.setFromMatrixPosition(e.matrixWorld),t.position.copy(nx),ix.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ix),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){jf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(jf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=new L,uu=new Mi,vs=new L,Tl=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cu,uu,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,uu,vs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(cu,uu,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cu,uu,vs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},lr=new L,sx=new He,rx=new He,Un=class extends Tl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Su*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Su*2*Math.atan(Math.tan(Mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,sx,rx),t.subVectors(rx,sx)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tp=class extends Sl{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Za{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wl=class extends Tl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends Sl{constructor(){super(new wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends Za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Na=-90,Ua=1,Qa=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Na,Ua,e,t);s.layers=this.layers,this.add(s);let r=new Un(Na,Ua,e,t);r.layers=this.layers,this.add(r);let a=new Un(Na,Ua,e,t);a.layers=this.layers,this.add(a);let o=new Un(Na,Ua,e,t);o.layers=this.layers,this.add(o);let l=new Un(Na,Ua,e,t);l.layers=this.layers,this.add(l);let u=new Un(Na,Ua,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,x),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},$u=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dp="\\[\\]\\.:\\/",HM=new RegExp("["+Dp+"]","g"),Np="[^"+Dp+"]",GM="[^"+Dp.replace("\\.","")+"]",VM=/((?:WC+[\/:])*)/.source.replace("WC",Np),WM=/(WCOD+)?/.source.replace("WCOD",GM),qM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Np),$M=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Np),XM=new RegExp("^"+VM+WM+qM+$M+"$"),YM=["material","materials","bones","map"],hu=["__proto__","constructor","prototype"],ip=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HM,"")}static parseTrackName(e){let t=XM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);YM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(hu.includes(i)||hu.includes(t.objectIndex)||hu.includes(s)||hu.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;je("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=ip;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aR=new Float32Array(1);var ax=new ht,Wr=class{constructor(e,t,i=0,s=1/0){this.ray=new kr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ax.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ax),this}intersectObject(e,t=!0,i=[]){return sp(e,this,i,t),i.sort(ox),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)sp(e[s],this,i,t);return i.sort(ox),i}};function ox(n,e){return n.distance-e.distance}function sp(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)sp(r[a],e,t,!0)}}var Al=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,$e("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var kp=class kp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};kp.prototype.isMatrix2=!0;var rp=kp;function Up(n,e,t,i){let s=jM(i);switch(t){case Tp:return n*e;case Qu:return n*e/s.components*s.byteLength;case eh:return n*e/s.components*s.byteLength;case mr:return n*e*2/s.components*s.byteLength;case th:return n*e*2/s.components*s.byteLength;case wp:return n*e*3/s.components*s.byteLength;case Fi:return n*e*4/s.components*s.byteLength;case nh:return n*e*4/s.components*s.byteLength;case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sh:case ah:return Math.max(n,16)*Math.max(e,8)/4;case ih:case rh:return Math.max(n,8)*Math.max(e,8)/2;case oh:case lh:case uh:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ch:case Ul:case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ah:case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bl:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jM(n){switch(n){case ui:case bp:return{byteLength:1,components:1};case no:case Mp:case ns:return{byteLength:2,components:1};case Ju:case Ku:return{byteLength:2,components:4};case ts:case Zu:case hi:return{byteLength:4,components:1};case Ep:case Sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xv(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function JM(n){let e=new WeakMap;function t(l,u){let h=l.array,p=l.usage,d=h.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,h,p),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,u,h){let p=u.array,d=u.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,p);else{d.sort(s);let x=0;for(let f=1;f<d.length;f++){let y=d[x],m=d[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++x,d[x]=m)}d.length=x+1;for(let f=0,y=d.length;f<y;f++){let m=d[f];n.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:o}}var KM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QM=`#ifdef USE_ALPHAHASH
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
#endif`,e1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h1=`#ifdef USE_IRIDESCENCE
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
#endif`,d1=`#ifdef USE_BUMPMAP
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V1=`#ifdef USE_ANISOTROPY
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,j1=`uniform sampler2D dfgLUT;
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
}`,Z1=`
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oE=`#if defined( USE_POINTS_UV )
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
#endif`,lE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hE=`#if defined( USE_MORPHCOLORS )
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
#endif`,dE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`#ifdef USE_MORPHTARGETS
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
#endif`,pE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_E=`#ifdef USE_NORMALMAP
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
#endif`,bE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ME=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BE=`float getShadowMask() {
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
}`,OE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FE=`#ifdef USE_SKINNING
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
#endif`,zE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kE=`#ifdef USE_SKINNING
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
#endif`,HE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qE=`#ifdef USE_TRANSMISSION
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
#endif`,$E=`#ifdef USE_TRANSMISSION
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,JE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KE=`uniform sampler2D t2D;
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
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eS=`uniform float backgroundBlurriness;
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
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`#include <common>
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
}`,sS=`#if DEPTH_PACKING == 3200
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
}`,rS=`#define DISTANCE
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
}`,aS=`#define DISTANCE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cS=`uniform float scale;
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
}`,uS=`uniform vec3 diffuse;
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
}`,hS=`#include <common>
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
}`,dS=`uniform vec3 diffuse;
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
}`,fS=`#define LAMBERT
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
}`,pS=`#define LAMBERT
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
}`,mS=`#define MATCAP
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
}`,gS=`#define MATCAP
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
}`,xS=`#define NORMAL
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
}`,vS=`#define NORMAL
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
}`,yS=`#define PHONG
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
}`,_S=`#define PHONG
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
}`,bS=`#define STANDARD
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
}`,MS=`#define STANDARD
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
}`,ES=`#define TOON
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
}`,SS=`#define TOON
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
}`,TS=`uniform float size;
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
}`,wS=`uniform vec3 diffuse;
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
}`,AS=`#include <common>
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
}`,RS=`uniform vec3 color;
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
}`,CS=`uniform float rotation;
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
}`,PS=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:KM,alphahash_pars_fragment:QM,alphamap_fragment:e1,alphamap_pars_fragment:t1,alphatest_fragment:n1,alphatest_pars_fragment:i1,aomap_fragment:s1,aomap_pars_fragment:r1,batching_pars_vertex:a1,batching_vertex:o1,begin_vertex:l1,beginnormal_vertex:c1,bsdfs:u1,iridescence_fragment:h1,bumpmap_pars_fragment:d1,clipping_planes_fragment:f1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:g1,color_fragment:x1,color_pars_fragment:v1,color_pars_vertex:y1,color_vertex:_1,common:b1,defaultnormal_vertex:M1,displacementmap_pars_vertex:E1,displacementmap_vertex:S1,emissivemap_fragment:T1,emissivemap_pars_fragment:w1,colorspace_fragment:A1,colorspace_pars_fragment:R1,envmap_fragment:C1,envmap_common_pars_fragment:P1,envmap_pars_fragment:I1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:V1,envmap_vertex:D1,fog_vertex:N1,fog_pars_vertex:U1,fog_fragment:B1,fog_pars_fragment:O1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:z1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:H1,lights_pars_begin:G1,lights_toon_fragment:W1,lights_toon_pars_fragment:q1,lights_phong_fragment:$1,lights_phong_pars_fragment:X1,lights_physical_fragment:Y1,lights_physical_pars_fragment:j1,lights_fragment_begin:Z1,lights_fragment_maps:J1,lights_fragment_end:K1,lightprobes_pars_fragment:Q1,logdepthbuf_fragment:eE,logdepthbuf_pars_fragment:tE,logdepthbuf_pars_vertex:nE,logdepthbuf_vertex:iE,map_fragment:sE,map_pars_fragment:rE,map_particle_fragment:aE,map_particle_pars_fragment:oE,metalnessmap_fragment:lE,metalnessmap_pars_fragment:cE,morphinstance_vertex:uE,morphcolor_vertex:hE,morphnormal_vertex:dE,morphtarget_pars_vertex:fE,morphtarget_vertex:pE,normal_fragment_begin:mE,normal_fragment_maps:gE,normal_pars_fragment:xE,normal_pars_vertex:vE,normal_vertex:yE,normalmap_pars_fragment:_E,clearcoat_normal_fragment_begin:bE,clearcoat_normal_fragment_maps:ME,clearcoat_pars_fragment:EE,iridescence_pars_fragment:SE,opaque_fragment:TE,packing:wE,premultiplied_alpha_fragment:AE,project_vertex:RE,dithering_fragment:CE,dithering_pars_fragment:PE,roughnessmap_fragment:IE,roughnessmap_pars_fragment:LE,shadowmap_pars_fragment:DE,shadowmap_pars_vertex:NE,shadowmap_vertex:UE,shadowmask_pars_fragment:BE,skinbase_vertex:OE,skinning_pars_vertex:FE,skinning_vertex:zE,skinnormal_vertex:kE,specularmap_fragment:HE,specularmap_pars_fragment:GE,tonemapping_fragment:VE,tonemapping_pars_fragment:WE,transmission_fragment:qE,transmission_pars_fragment:$E,uv_pars_fragment:XE,uv_pars_vertex:YE,uv_vertex:jE,worldpos_vertex:ZE,background_vert:JE,background_frag:KE,backgroundCube_vert:QE,backgroundCube_frag:eS,cube_vert:tS,cube_frag:nS,depth_vert:iS,depth_frag:sS,distance_vert:rS,distance_frag:aS,equirect_vert:oS,equirect_frag:lS,linedashed_vert:cS,linedashed_frag:uS,meshbasic_vert:hS,meshbasic_frag:dS,meshlambert_vert:fS,meshlambert_frag:pS,meshmatcap_vert:mS,meshmatcap_frag:gS,meshnormal_vert:xS,meshnormal_frag:vS,meshphong_vert:yS,meshphong_frag:_S,meshphysical_vert:bS,meshphysical_frag:MS,meshtoon_vert:ES,meshtoon_frag:SS,points_vert:TS,points_frag:wS,shadow_vert:AS,shadow_frag:RS,sprite_vert:CS,sprite_frag:PS},zl=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new Oi({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:qr});r.uniforms.tEquirect.value=t;let a=new ce(s,r),o=t.minFilter;return t.minFilter===Yr&&(t.minFilter=Qn),new Qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Fh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new ce(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Xs||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zh(n,e,t){return new zl(n,{minFilter:Yr,generateMipmaps:e,type:ns,colorSpace:rl,depthBuffer:t})}function ro(n,e,t){return new Oi({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Bn,blending:qr,depthTest:!1,depthWrite:!1})}function Zx(n){return ro(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jx(n){return ro(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var IS=256,Kx=256,LS=512,Vp=class{constructor(e){this._cubeMapGenerator=new Fh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nh(6/r),16),IS),o=Math.min(2*a,Kx),l=2/o,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=zh(a,!1,!1),i.texture.minFilter=Qn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=DS());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Xs||e.mapping===pr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nh(s),Kx),LS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function DS(){return ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},As={basic:{uniforms:$n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:$n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:$n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:$n([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:$n([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:$n([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:$n([Ae.points,Ae.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:$n([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:$n([Ae.common,Ae.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:$n([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:$n([Ae.sprite,Ae.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:$n([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:$n([Ae.lights,Ae.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};As.physical={uniforms:$n([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Bh={r:0,b:0,g:0},NS=new ht,vv=new st;vv.set(-1,0,0,0,1,0,0,0,1);function US(n,e,t,i,s,r){let a=new Pe(0),o=s===!0?0:1,l,u,h=null,p=0,d=null,x=new WeakMap,f=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let v=E.mapping;(v===Xs||v===pr||v===Cl||v===Pl)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=e.get(E)}return E}function m(A){let E=A.background,v=x.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},x.set(A,v));let S=A.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==S){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new Vp(n)),v.renderTarget=f.fromTexture(E,S,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(A){let E=!1,v=y(A);v===null?w(a,o):v&&v.isColor&&(w(v,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,E){let v=y(E);v&&v.isCubeTexture?(u===void 0&&(u=new ce(new dt(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Zr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(NS.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(vv),u.material.toneMapped=bt.getTransfer(v.colorSpace)!==Nt,(h!==v||p!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ce(new qn(2,2),new Oi({name:"BackgroundMaterial",uniforms:Zr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,E){A.getRGB(Bh,Lp(n)),t.buffers.color.setClear(Bh.r,Bh.g,Bh.b,E,r)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:_,dispose:T}}function BS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(I,D,B,k,$){let F=!1,U=p(I,k,B,D);r!==U&&(r=U,u(r.object)),F=x(I,k,B,$),F&&f(I,k,B,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,T(I,D,B,k),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function p(I,D,B,k){let $=k.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let U=I.isInstancedMesh===!0?I.id:0,q=F[U];q===void 0&&(q={},F[U]=q);let H=q[B.id];H===void 0&&(H={},q[B.id]=H);let X=H[$];return X===void 0&&(X=d(l()),H[$]=X),X}function d(I){let D=[],B=[],k=[];for(let $=0;$<t;$++)D[$]=0,B[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:k,object:I,attributes:{},index:null}}function x(I,D,B,k){let $=r.attributes,F=D.attributes,U=0,q=B.getAttributes();for(let H in q)if(q[H].location>=0){let ne=$[H],Me=F[H];if(Me===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),ne===void 0||ne.attribute!==Me||Me&&ne.data!==Me.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function f(I,D,B,k){let $={},F=D.attributes,U=0,q=B.getAttributes();for(let H in q)if(q[H].location>=0){let ne=F[H];ne===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));let Me={};Me.attribute=ne,ne&&ne.data&&(Me.data=ne.data),$[H]=Me,U++}r.attributes=$,r.attributesNum=U,r.index=k}function y(){let I=r.newAttributes;for(let D=0,B=I.length;D<B;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let B=r.newAttributes,k=r.enabledAttributes,$=r.attributeDivisors;B[I]=1,k[I]===0&&(n.enableVertexAttribArray(I),k[I]=1),$[I]!==D&&(n.vertexAttribDivisor(I,D),$[I]=D)}function _(){let I=r.newAttributes,D=r.enabledAttributes;for(let B=0,k=D.length;B<k;B++)D[B]!==I[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function w(I,D,B,k,$,F,U){U===!0?n.vertexAttribIPointer(I,D,B,$,F):n.vertexAttribPointer(I,D,B,k,$,F)}function T(I,D,B,k){y();let $=k.attributes,F=B.getAttributes(),U=D.defaultAttributeValues;for(let q in F){let H=F[q];if(H.location>=0){let X=$[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let ne=X.normalized,Me=X.itemSize,Ge=e.get(X);if(Ge===void 0)continue;let j=Ge.buffer,he=Ge.type,Ie=Ge.bytesPerElement,Ve=he===n.INT||he===n.UNSIGNED_INT||X.gpuType===Zu;if(X.isInterleavedBufferAttribute){let de=X.data,We=de.isInterleavedBuffer===!0?de.stride:de.itemSize,zt=X.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Xe=0;Xe<H.locationSize;Xe++)g(H.location+Xe,de.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Xe=0;Xe<H.locationSize;Xe++)m(H.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Xe=0;Xe<H.locationSize;Xe++)w(H.location+Xe,Me/H.locationSize,he,ne,We*Ie,(zt+Me/H.locationSize*Xe)*Ie,Ve)}else{if(X.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)g(H.location+de,X.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let de=0;de<H.locationSize;de++)m(H.location+de);n.bindBuffer(n.ARRAY_BUFFER,j);for(let de=0;de<H.locationSize;de++)w(H.location+de,Me/H.locationSize,he,ne,Me*Ie,Me/H.locationSize*de*Ie,Ve)}}else if(U!==void 0){let ne=U[q];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(H.location,ne);break;case 3:n.vertexAttrib3fv(H.location,ne);break;case 4:n.vertexAttrib4fv(H.location,ne);break;default:n.vertexAttrib1fv(H.location,ne)}}}}_()}function A(){C();for(let I in i){let D=i[I];for(let B in D){let k=D[B];for(let $ in k){let F=k[$];for(let U in F)h(F[U].object),delete F[U];delete k[$]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let B in D){let k=D[B];for(let $ in k){let F=k[$];for(let U in F)h(F[U].object),delete F[U];delete k[$]}}delete i[I.id]}function v(I){for(let D in i){let B=i[D];for(let k in B){let $=B[k];if($[I.id]===void 0)continue;let F=$[I.id];for(let U in F)h(F[U].object),delete F[U];delete $[I.id]}}}function S(I){for(let D in i){let B=i[D],k=I.isInstancedMesh===!0?I.id:0,$=B[k];if($!==void 0){for(let F in $){let U=$[F];for(let q in U)h(U[q].object),delete U[q];delete $[F]}delete B[k],Object.keys(B).length===0&&delete i[D]}}}function C(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function OS(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function FS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ui&&v!==hi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&($e("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:T,maxSamples:A,samples:E}}function zS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let x=p.length!==0||d||i!==0||s;return s=d,i=p.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,x){let f=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||f===null||f.length===0||r&&!m)r?h(null):u();else{let _=r?0:i,w=_*4,T=g.clippingState||null;l.value=T,T=h(f,d,w,x);for(let A=0;A!==w;++A)T[A]=t[A];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,x,f){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let g=x+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,T=x;w!==y;++w,T+=4)a.copy(p[w]).applyMatrix4(_,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Qx=256,kS=3,HS=20,yv=256,_v=16,GS=3,VS=new L,WS=new Pe,kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=VS}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,f=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(WS));let m=new Qa(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qx,Nh(e))}_fromTexture(e,t){e.mapping===Xs||e.mapping===pr?this._setSize(e.image.length===0?Qx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=zh(e,!1,!1),i=Math.log2(e)-kS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qS(),this._integrationMaterial=$S());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_v);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-GS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yv*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function qS(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yv}u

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
	`)}function $S(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_v}},`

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
	`)}function XS(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HS}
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
	`)}function YS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===Cl||x===Pl)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new zl(f.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",u),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,f=x===Cl||x===Pl,y=x===Xs||x===pr;if(f||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new kh(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new kh(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,x){return x===Cl?d.mapping=Xs:x===Pl&&(d.mapping=pr),d}function l(d){let x=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&x++;return x===f}function u(d){let x=d.target;x.removeEventListener("dispose",u);let f=e.get(x);f!==void 0&&(e.delete(x),f.dispose())}function h(d){let x=d.target;x.removeEventListener("dispose",h);let f=t.get(x);f!==void 0&&(t.delete(x),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function jS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_s("WebGLRenderer: "+i+" extension not supported."),s}}}function ZS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let y=r.get(f);y&&(e.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function u(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function p(f){let y=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,w=m.count>=65535?hl:ul,T=new w(Math.ceil(_/3)*6,1),A=T.array;if(y!==null){let v=y.array;g=y.version;for(let S=0,C=0;S<_;S+=3){let R=v[S+0],I=v[S+1],D=v[S+2];A[C++]=R,A[C++]=I,A[C++]=I,A[C++]=D,A[C++]=D,A[C++]=R}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,R=v+1,I=v+2;A[S++]=C,A[S++]=R,A[S++]=R,A[S++]=I,A[S++]=I,A[S++]=C}}T.version=g;let E=r.get(f);E&&e.remove(E),r.set(f,T)}function d(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&p(f)}else p(f);return r.get(f)}function x(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:u,update:h,getWireframeAttribute:d,dispose:x}}function JS(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function u(p,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,p*a,x),t.update(d,i,x))}function h(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,x);let y=0;for(let m=0;m<x;m++)y+=d[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function KS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function QS(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;x===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let T=o.attributes.position.count*w,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let E=new Float32Array(T*A*4*p),v=new ll(E,T,A,p);v.type=hi,v.needsUpdate=!0;let S=w*4;for(let R=0;R<p;R++){let I=m[R],D=g[R],B=_[R],k=T*A*4*R;for(let $=0;$<I.count;$++){let F=$*S;x===!0&&(s.fromBufferAttribute(I,$),E[k+F+0]=s.x,E[k+F+1]=s.y,E[k+F+2]=s.z,E[k+F+3]=0),f===!0&&(s.fromBufferAttribute(D,$),E[k+F+4]=s.x,E[k+F+5]=s.y,E[k+F+6]=s.z,E[k+F+7]=0),y===!0&&(s.fromBufferAttribute(B,$),E[k+F+8]=s.x,E[k+F+9]=s.y,E[k+F+10]=s.z,E[k+F+11]=B.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new He(T,A)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let y=0;y<u.length;y++)x+=u[y];let f=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function eT(n,e,t,i,s){let r=new WeakMap;function a(u){let h=s.render.frame,p=u.geometry,d=e.get(u,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return d}function o(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var tT={[dp]:"LINEAR_TONE_MAPPING",[fp]:"REINHARD_TONE_MAPPING",[pp]:"CINEON_TONE_MAPPING",[mp]:"ACES_FILMIC_TONE_MAPPING",[xp]:"AGX_TONE_MAPPING",[vp]:"NEUTRAL_TONE_MAPPING",[gp]:"CUSTOM_TONE_MAPPING"};function nT(n,e,t,i,s,r){let a=new ei(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new rn;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let p=new Du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,p),x=new wl(-1,1,1,-1,0,1),f=null,y=null,m=!1,g,_=null,w=[],T=!1,A=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let S=0;S<w.length;S++){let C=w[S];C.setSize&&C.setSize(E,v)}},this.setEffects=function(E){w=E,T=w.length>0&&w[0].isRenderPass===!0;let v=a.width,S=a.height;w.length>0&&o===null&&(o=new ei(v,S,{type:ns,depthBuffer:!1,stencilBuffer:!1}),l=new ei(v,S,{type:ns,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&u===null&&(u=new $s(v,S),r===!0&&(u.format=Ts,u.type=jr)),a.dispose(),a.depthTexture=C?u:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let I=w[R];I.setSize&&I.setSize(v,S),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(E,v){if(m||E.toneMapping===Ss&&w.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return T===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ss,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=g,m=!0;let v=performance.now(),S=(v-A)/1e3;A=v;let C=a,R=o;for(let I=0;I<w.length;I++){let D=w[I];D.enabled!==!1&&(D.render(E,R,C,S),D.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(f!==E.outputColorSpace||y!==E.toneMapping){f=E.outputColorSpace,y=E.toneMapping,p.defines={},bt.getTransfer(f)===Nt&&(p.defines.SRGB_TRANSFER="");let I=tT[y];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(_),E.render(d,x),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),p.dispose()}}var bv=new Vn,Mv=new $s(1,1),Ev=new vl(1),Sv=new ll,Tv=new Au,wv=new xl,ev=[],tv=[],nv=new Float32Array(16),iv=new Float32Array(9),sv=new Float32Array(4);function ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ev[s];if(r===void 0&&(r=new Float32Array(s),ev[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gh(n,e){let t=tv[e];t===void 0&&(t=new Int32Array(e),tv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function rT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function aT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function oT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;sv.set(i),n.uniformMatrix2fv(this.addr,!1,sv),Mn(t,i)}}function lT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;iv.set(i),n.uniformMatrix3fv(this.addr,!1,iv),Mn(t,i)}}function cT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;nv.set(i),n.uniformMatrix4fv(this.addr,!1,nv),Mn(t,i)}}function uT(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function dT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function fT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function pT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function gT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function xT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function Vh(n){return n.version===0&&(n.compareFunction=Cp,n.needsUpdate=!0),n}function vT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vh(Mv):r=bv,t.setTexture2D(e||r,s)}function yT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Tv,s)}function _T(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vh(Ev):r=wv,t.setTextureCube(e||r,s)}function bT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sv,s)}function MT(n){switch(n){case 5126:return iT;case 35664:return sT;case 35665:return rT;case 35666:return aT;case 35674:return oT;case 35675:return lT;case 35676:return cT;case 5124:case 35670:return uT;case 35667:case 35671:return hT;case 35668:case 35672:return dT;case 35669:case 35673:return fT;case 5125:return pT;case 36294:return mT;case 36295:return gT;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return vT;case 35679:case 36299:case 36307:return yT;case 35680:case 36300:case 36308:case 36293:return _T;case 36289:case 36303:case 36311:case 36292:return bT}}function ET(n,e){n.uniform1fv(this.addr,e)}function ST(n,e){let t=ao(e,this.size,2);n.uniform2fv(this.addr,t)}function TT(n,e){let t=ao(e,this.size,3);n.uniform3fv(this.addr,t)}function wT(n,e){let t=ao(e,this.size,4);n.uniform4fv(this.addr,t)}function AT(n,e){let t=ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function RT(n,e){let t=ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function CT(n,e){let t=ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function PT(n,e){n.uniform1iv(this.addr,e)}function IT(n,e){n.uniform2iv(this.addr,e)}function LT(n,e){n.uniform3iv(this.addr,e)}function DT(n,e){n.uniform4iv(this.addr,e)}function NT(n,e){n.uniform1uiv(this.addr,e)}function UT(n,e){n.uniform2uiv(this.addr,e)}function BT(n,e){n.uniform3uiv(this.addr,e)}function OT(n,e){n.uniform4uiv(this.addr,e)}function FT(n,e,t){let i=this.cache,s=e.length,r=Gh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vh(Mv):a=bv;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zT(n,e,t){let i=this.cache,s=e.length,r=Gh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tv,r[a])}function kT(n,e,t){let i=this.cache,s=e.length,r=Gh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vh(Ev):a=wv;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function HT(n,e,t){let i=this.cache,s=e.length,r=Gh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sv,r[a])}function GT(n){switch(n){case 5126:return ET;case 35664:return ST;case 35665:return TT;case 35666:return wT;case 35674:return AT;case 35675:return RT;case 35676:return CT;case 5124:case 35670:return PT;case 35667:case 35671:return IT;case 35668:case 35672:return LT;case 35669:case 35673:return DT;case 5125:return NT;case 36294:return UT;case 36295:return BT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return FT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return HT}}var Wp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MT(t.type)}},qp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GT(t.type)}},$p=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hp=/(\w+)(\])?(\[|\.)?/g;function rv(n,e){n.seq.push(e),n.map[e.id]=e}function VT(n,e,t){let i=n.name,s=i.length;for(Hp.lastIndex=0;;){let r=Hp.exec(i),a=Hp.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){rv(t,u===void 0?new Wp(o,n,e):new qp(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new $p(o),rv(t,p)),t=p}}}var so=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);VT(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function av(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var WT=37297,qT=0;function $T(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ov=new st;function XT(n){bt._getMatrix(ov,bt.workingColorSpace,n);let e=`mat3( ${ov.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case al:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$T(n.getShaderSource(e),o)}else return r}function YT(n,e){let t=XT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jT={[dp]:"Linear",[fp]:"Reinhard",[pp]:"Cineon",[mp]:"ACESFilmic",[xp]:"AgX",[vp]:"Neutral",[gp]:"Custom"};function ZT(n,e){let t=jT[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oh=new L;function JT(){bt.getLuminanceCoefficients(Oh);let n=Oh.x.toFixed(4),e=Oh.y.toFixed(4),t=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function QT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fl(n){return n!==""}function cv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(n){return n.replace(t2,n2)}function n2(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xp(t)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(n){return n.replace(i2,s2)}function s2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var r2={[Rl]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function a2(n){return r2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o2={[pr]:"ENVMAP_MODE_REFRACTION"};function l2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":o2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c2={[hp]:"ENVMAP_BLENDING_MULTIPLY",[Rx]:"ENVMAP_BLENDING_MIX",[Cx]:"ENVMAP_BLENDING_ADD"};function u2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":c2[n.combine]||"ENVMAP_BLENDING_NONE"}function h2(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=a2(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l2(t),p=u2(t),d=KT(t),x=QT(r),f=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fl).join(`
`),m.length>0&&(m+=`
`)):(y=[dv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),m=[dv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ss?ZT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,YT("linearToOutputTexel",t.outputColorSpace),JT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fl).join(`
`)),a=Xp(a),a=cv(a,t),a=uv(a,t),o=Xp(o),o=cv(o,t),o=uv(o,t),a=hv(a),o=hv(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,w=g+m+o,T=av(s,s.VERTEX_SHADER,_),A=av(s,s.FRAGMENT_SHADER,w);s.attachShader(f,T),s.attachShader(f,A),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(f)||"",D=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(A)||"",k=I.trim(),$=D.trim(),F=B.trim(),U=!0,q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,T,A);else{let H=lv(s,T,"vertex"),X=lv(s,A,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+H+`
`+X)}else k!==""?$e("WebGLProgram: Program Info Log:",k):($===""||F==="")&&(q=!1);q&&(R.diagnostics={runnable:U,programLog:k,vertexShader:{log:$,prefix:y},fragmentShader:{log:F,prefix:m}})}s.deleteShader(T),s.deleteShader(A),v=new so(s,f),S=e2(s,f)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,WT)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qT++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=A,this}var d2=0,Yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jp(e),t.set(e,i)),i}},jp=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};function f2(n){return n===mr||n===Ul||n===Bl}function p2(n,e,t,i,s,r){let a=new Ga,o=new Yp,l=new Set,u=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,S,C,R,I,D){let B=R.fog,k=I.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||$,F),q=d[v.type],H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&$e("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let X=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=X!==void 0?X.length:0,Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let Ge,j,he,Ie;if(q){let we=As[q];Ge=we.vertexShader,j=we.fragmentShader}else{Ge=v.vertexShader,j=v.fragmentShader;let we=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,we,ft),he=we.id,Ie=ft.id}let Ve=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),We=I.isInstancedMesh===!0,zt=I.isBatchedMesh===!0,Xe=!!v.map,At=!!v.matcap,Jt=!!U,yt=Jt&&U.isPMREMTexture===!0,Dn=!!v.aoMap,cn=!!v.lightMap,Ii=!!v.bumpMap&&v.wireframe===!1,Kt=!!v.normalMap,$i=!!v.displacementMap,Nn=!!v.emissiveMap,vi=!!v.metalnessMap,Li=!!v.roughnessMap,Di=v.anisotropy>0,z=v.clearcoat>0,Ni=v.diffuseRoughness>0,Qt=v.dispersion>0,en=v.retroreflectivity>0,ve=v.iridescence>0,yn=v.sheen>0,Je=v.transmission>0,rt=Di&&!!v.anisotropyMap,P=z&&!!v.clearcoatMap,b=z&&!!v.clearcoatNormalMap,G=z&&!!v.clearcoatRoughnessMap,ie=Ni&&!!v.diffuseRoughnessMap,ee=ve&&!!v.iridescenceMap,ge=ve&&!!v.iridescenceThicknessMap,ye=yn&&!!v.sheenColorMap,K=yn&&!!v.sheenRoughnessMap,Q=!!v.specularMap,xe=!!v.specularColorMap,Le=!!v.specularIntensityMap,N=Je&&!!v.transmissionMap,J=Je&&!!v.thicknessMap,se=!!v.gradientMap,ue=!!v.alphaMap,Ee=v.alphaTest>0,Te=!!v.alphaHash,Ke=!!v.extensions,re=Ss;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(re=n.toneMapping);let ut=yt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Fe={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:Ge,fragmentShader:j,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:Ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:zt,batchingColor:zt&&I._colorsTexture!==null,instancing:We,instancingColor:We&&I.instanceColor!==null,instancingMorph:We&&I.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:At,envMap:Jt,envMapMode:Jt&&U.mapping,envMapPMREM:yt,envMapMaxLod:yt?ut.length-1:null,envMapSize:yt?ut[0].width:null,aoMap:Dn,lightMap:cn,bumpMap:Ii,normalMap:Kt,displacementMap:$i,emissiveMap:Nn,normalMapObjectSpace:Kt&&v.normalMapType===Dx,normalMapTangentSpace:Kt&&v.normalMapType===Dh,packedNormalMap:Kt&&v.normalMapType===Dh&&f2(v.normalMap.format),metalnessMap:vi,roughnessMap:Li,anisotropy:Di,anisotropyMap:rt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ni,diffuseRoughnessMap:ie,dispersion:Qt,retroreflection:en,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:ge,sheen:yn,sheenColorMap:ye,sheenRoughnessMap:K,specularMap:Q,specularColorMap:xe,specularIntensityMap:Le,transmission:Je,transmissionMap:N,thicknessMap:J,gradientMap:se,opaque:v.transparent===!1&&v.blending===to&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ee,alphaHash:Te,combine:v.combine,mapUv:Xe&&x(v.map.channel),aoMapUv:Dn&&x(v.aoMap.channel),lightMapUv:cn&&x(v.lightMap.channel),bumpMapUv:Ii&&x(v.bumpMap.channel),normalMapUv:Kt&&x(v.normalMap.channel),displacementMapUv:$i&&x(v.displacementMap.channel),emissiveMapUv:Nn&&x(v.emissiveMap.channel),metalnessMapUv:vi&&x(v.metalnessMap.channel),roughnessMapUv:Li&&x(v.roughnessMap.channel),anisotropyMapUv:rt&&x(v.anisotropyMap.channel),clearcoatMapUv:P&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&x(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&x(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&x(v.sheenRoughnessMap.channel),specularMapUv:Q&&x(v.specularMap.channel),specularColorMapUv:xe&&x(v.specularColorMap.channel),specularIntensityMapUv:Le&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:J&&x(v.thicknessMap.channel),alphaMapUv:ue&&x(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Kt||Di),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Xe||ue),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Kt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:Nn&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vt,flipSided:v.side===Bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=d[v.type],C;if(S){let R=As[S];C=Yx.clone(R.uniforms)}else C=v.uniforms;return C}function w(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new h2(n,S,v,s),u.push(C),h.set(S,C)),C}function T(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:E}}function m2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function g2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pv(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function o(d,x,f,y,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:x,material:f,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=x,_.material=f,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,x,f,y,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(d,x,f,y,m,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function u(d,x,f,y,m,g){let _=o(d,x,f,y,m,g);f.transmission>0?i.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,x){t.length>1&&t.sort(d||g2),i.length>1&&i.sort(x||fv),s.length>1&&s.sort(x||fv)}function p(){for(let d=e,x=n.length;d<x;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:p,sort:h}}function x2(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new pv,n.set(i,[a])):s>=r.length?(a=new pv,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function v2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function y2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _2=0;function b2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M2(n){let e=new v2,t=y2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ht,a=new ht;function o(u){let h=0,p=0,d=0,x=0,f=0,y=0,m=0,g=0,_=0,w=0,T=0,A=0,E=0,v=0,S=0,C=0;u.sort(b2);for(let I=0,D=u.length;I<D;I++){let B=u[I],k=B.color,$=B.intensity,F=B.distance,U=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===mr?U=B.shadow.map.texture:U=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=k.r*$,p+=k.g*$,d+=k.b*$;else if(B.isSunLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,X=t.get(B);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[f]=X,i.sunShadowMap[f]=U;let ne=H.getViewportCount();for(let Me=0;Me<ne;Me++)i.sunShadowMatrix[y+Me]=H.getMatrix(Me),i.sunShadowCascade[y+Me]=H._cascadeData[Me];y+=ne,f++}i.sun[x]=q,x++}else if(B.isDirectionalLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,X=t.get(B);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=B.shadow.matrix,A++}i.directional[m]=q,m++}else if(B.isSpotLight){let q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(k).multiplyScalar($),q.distance=F,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,i.spot[_]=q;let H=B.shadow;if(B.map&&(i.spotLightMap[S]=B.map,S++,H.updateMatrices(B),B.castShadow&&C++),i.spotLightMatrix[_]=H.matrix,B.castShadow){let X=t.get(B);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=U,v++}_++}else if(B.isRectAreaLight){let q=e.get(B);q.color.copy(k).multiplyScalar($),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),i.rectArea[w]=q,w++}else if(B.isPointLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){let H=B.shadow,X=t.get(B);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=B.shadow.matrix,E++}i.point[g]=q,g++}else if(B.isHemisphereLight){let q=e.get(B);q.skyColor.copy(B.color).multiplyScalar($),q.groundColor.copy(B.groundColor).multiplyScalar($),i.hemi[T]=q,T++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let R=i.hash;(R.sunLength!==x||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==f||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==S)&&(i.sun.length=x,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=T,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,R.sunLength=x,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=f,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=S,i.version=_2++)}function l(u,h){let p=0,d=0,x=0,f=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=u.length;_<w;_++){let T=u[_];if(T.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),p++}else if(T.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(T.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(T.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),x++}else if(T.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function mv(n){let e=new M2(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function E2(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mv(n),e.set(s,[o])):r>=a.length?(o=new mv(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var S2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`,w2=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],A2=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],gv=new ht,Ol=new L,Gp=new L;function R2(n,e,t){let i=new cr,s=new He,r=new He,a=new Ct,o=new Nu,l=new Uu,u={},h=t.maxTextureSize,p={[fr]:Bn,[Bn]:fr,[vt]:vt},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:S2,fragmentShader:T2}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let f=new rn;f.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ce(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let g=this.type;this.render=function(E,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Yu&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rl);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(qr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=g!==this.type;B&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach($=>$.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,$=E.length;k<$;k++){let F=E[k],U=F.shadow;if(U===void 0){$e("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||B===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===eo){if(F.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ei(s.x,s.y,{format:mr,type:ns,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new $s(s.x,s.y,hi),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=bs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=sn,U.map.depthTexture.magFilter=sn}else F.isPointLight?(U.map=new zl(s.x),U.map.depthTexture=new vl(s.x,ts)):(U.map=new ei(s.x,s.y),U.map.depthTexture=new $s(s.x,s.y,ts)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=bs,this.type===Rl?(U.map.depthTexture.compareFunction=H?Rp:Ap,U.map.depthTexture.minFilter=Qn,U.map.depthTexture.magFilter=Qn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=sn,U.map.depthTexture.magFilter=sn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,S);let ne=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let Me=0;Me<X;Me++){let Ge=U.getCamera(Me);if(F.isPointLight){let j=U.camera,he=U.matrix,Ie=F.distance||j.far;Ie!==j.far&&(j.far=Ie,j.updateProjectionMatrix()),Ol.setFromMatrixPosition(F.matrixWorld),j.position.copy(Ol),Gp.copy(j.position),Gp.add(w2[Me]),j.up.copy(A2[Me]),j.lookAt(Gp),j.updateMatrixWorld(),he.makeTranslation(-Ol.x,-Ol.y,-Ol.z),gv.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),U._frustum.setFromProjectionMatrix(gv,j.coordinateSystem,j.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(U.map),n.clear());let j=U.getViewport(Me);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(a)}i=U.getFrustum(Me),T(v,S,Ge,F,ne,this.type)}U.isPointLightShadow!==!0&&this.type===eo&&_(U,S),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,I)};function _(E,v){let S=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(s.x,s.y,{format:mr,type:ns}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,y,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,S,x,y,null)}function w(E,v,S,C){let R=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=R.uuid,B=v.uuid,k=u[D];k===void 0&&(k={},u[D]=k);let $=k[B];$===void 0&&($=R.clone(),k[B]=$,v.addEventListener("dispose",A)),R=$}if(R.visible=v.visible,R.wireframe=v.wireframe,C===eo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=S}return R}function T(E,v,S,C,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===eo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let k=e.update(E),$=E.material;if(Array.isArray($)){let F=k.groups;for(let U=0,q=F.length;U<q;U++){let H=F[U],X=$[H.materialIndex];if(X&&X.visible){let ne=w(E,X,C,I);E.onBeforeShadow(n,E,v,S,k,ne,H),n.renderBufferDirect(S,null,k,ne,E,H),E.onAfterShadow(n,E,v,S,k,ne,H)}}}else if($.visible){let F=w(E,$,C,I);E.onBeforeShadow(n,E,v,S,k,F,null),n.renderBufferDirect(S,null,k,F,E,null),E.onAfterShadow(n,E,v,S,k,F,null)}}let B=E.children;for(let k=0,$=B.length;k<$;k++)T(B[k],v,S,C,R,I)}function A(E){E.target.removeEventListener("dispose",A);for(let S in u){let C=u[S],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function C2(n,e){function t(){let N=!1,J=new Ct,se=null,ue=new Ct(0,0,0,0);return{setMask:function(Ee){se!==Ee&&!N&&(n.colorMask(Ee,Ee,Ee,Ee),se=Ee)},setLocked:function(Ee){N=Ee},setClear:function(Ee,Te,Ke,re,ut){ut===!0&&(Ee*=re,Te*=re,Ke*=re),J.set(Ee,Te,Ke,re),ue.equals(J)===!1&&(n.clearColor(Ee,Te,Ke,re),ue.copy(J))},reset:function(){N=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,se=null,ue=null,Ee=null;return{setReversed:function(Te){if(J!==Te){let Ke=e.get("EXT_clip_control");Te?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),J=Te;let re=Ee;Ee=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(Te){Te?de(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(Te){se!==Te&&!N&&(n.depthMask(Te),se=Te)},setFunc:function(Te){if(J&&(Te=Vx[Te]),ue!==Te){switch(Te){case mu:n.depthFunc(n.NEVER);break;case gu:n.depthFunc(n.ALWAYS);break;case xu:n.depthFunc(n.LESS);break;case Oa:n.depthFunc(n.LEQUAL);break;case vu:n.depthFunc(n.EQUAL);break;case yu:n.depthFunc(n.GEQUAL);break;case _u:n.depthFunc(n.GREATER);break;case bu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Te}},setLocked:function(Te){N=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,J&&(Te=1-Te),n.clearDepth(Te))},reset:function(){N=!1,se=null,ue=null,Ee=null,J=!1}}}function s(){let N=!1,J=null,se=null,ue=null,Ee=null,Te=null,Ke=null,re=null,ut=null;return{setTest:function(Fe){N||(Fe?de(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!N&&(n.stencilMask(Fe),J=Fe)},setFunc:function(Fe,we,ft){(se!==Fe||ue!==we||Ee!==ft)&&(n.stencilFunc(Fe,we,ft),se=Fe,ue=we,Ee=ft)},setOp:function(Fe,we,ft){(Te!==Fe||Ke!==we||re!==ft)&&(n.stencilOp(Fe,we,ft),Te=Fe,Ke=we,re=ft)},setLocked:function(Fe){N=Fe},setClear:function(Fe){ut!==Fe&&(n.clearStencil(Fe),ut=Fe)},reset:function(){N=!1,J=null,se=null,ue=null,Ee=null,Te=null,Ke=null,re=null,ut=null}}}let r=new t,a=new i,o=new s,l={},u=new WeakMap,h={},p={},d={},x=new WeakMap,f=[],y=null,m=!1,g=null,_=null,w=null,T=null,A=null,E=null,v=null,S=new Pe(0,0,0),C=0,R=!1,I=null,D=null,B=null,k=null,$=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=q>=2);let X=null,ne={},Me=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),j=new Ct().fromArray(Me),he=new Ct().fromArray(Ge);function Ie(N,J,se,ue){let Ee=new Uint8Array(4),Te=n.createTexture();n.bindTexture(N,Te),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<se;Ke++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(J+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Te}let Ve={};Ve[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Oa),Kt(!1),$i(ap),de(n.CULL_FACE),cn(qr);function de(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function We(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function zt(N,J){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[N]===J?!1:(n.bindFramebuffer(N,J),d[N]=J,!0)}function Xe(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function At(N,J){let se=f,ue=!1;if(N){se=x.get(J),se===void 0&&(se=[],x.set(J,se));let Ee=N.textures;if(se.length!==Ee.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Ke=Ee.length;Te<Ke;Te++)se[Te]=n.COLOR_ATTACHMENT0+Te;se.length=Ee.length,ue=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ue=!0);ue&&n.drawBuffers(se)}function Jt(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let yt={[Xr]:n.FUNC_ADD,[hx]:n.FUNC_SUBTRACT,[dx]:n.FUNC_REVERSE_SUBTRACT};yt[fx]=n.MIN,yt[px]=n.MAX;let Dn={[mx]:n.ZERO,[gx]:n.ONE,[xx]:n.SRC_COLOR,[cp]:n.SRC_ALPHA,[Ex]:n.SRC_ALPHA_SATURATE,[bx]:n.DST_COLOR,[yx]:n.DST_ALPHA,[vx]:n.ONE_MINUS_SRC_COLOR,[up]:n.ONE_MINUS_SRC_ALPHA,[Mx]:n.ONE_MINUS_DST_COLOR,[_x]:n.ONE_MINUS_DST_ALPHA,[Sx]:n.CONSTANT_COLOR,[Tx]:n.ONE_MINUS_CONSTANT_COLOR,[wx]:n.CONSTANT_ALPHA,[Ax]:n.ONE_MINUS_CONSTANT_ALPHA};function cn(N,J,se,ue,Ee,Te,Ke,re,ut,Fe){if(N===qr){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),N!==ux){if(N!==g||Fe!==R){if((_!==Xr||A!==Xr)&&(n.blendEquation(n.FUNC_ADD),_=Xr,A=Xr),Fe)switch(N){case to:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $r:n.blendFunc(n.ONE,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",N);break}else switch(N){case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case op:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lp:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N);break}w=null,T=null,E=null,v=null,S.set(0,0,0),C=0,g=N,R=Fe}return}Ee=Ee||J,Te=Te||se,Ke=Ke||ue,(J!==_||Ee!==A)&&(n.blendEquationSeparate(yt[J],yt[Ee]),_=J,A=Ee),(se!==w||ue!==T||Te!==E||Ke!==v)&&(n.blendFuncSeparate(Dn[se],Dn[ue],Dn[Te],Dn[Ke]),w=se,T=ue,E=Te,v=Ke),(re.equals(S)===!1||ut!==C)&&(n.blendColor(re.r,re.g,re.b,ut),S.copy(re),C=ut),g=N,R=!1}function Ii(N,J){N.side===vt?We(n.CULL_FACE):de(n.CULL_FACE);let se=N.side===Bn;J&&(se=!se),Kt(se),N.blending===to&&N.transparent===!1?cn(qr):cn(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ue=N.stencilWrite;o.setTest(ue),ue&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vi(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(N){I!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),I=N)}function $i(N){N!==lx?(de(n.CULL_FACE),N!==D&&(N===ap?n.cullFace(n.BACK):N===cx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),D=N}function Nn(N){N!==B&&(U&&n.lineWidth(N),B=N)}function vi(N,J,se){N?(de(n.POLYGON_OFFSET_FILL),(k!==J||$!==se)&&(k=J,$=se,a.getReversed()&&(J=-J,se=-se),n.polygonOffset(J,se))):We(n.POLYGON_OFFSET_FILL)}function Li(N){N?de(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Di(N){N===void 0&&(N=n.TEXTURE0+F-1),X!==N&&(n.activeTexture(N),X=N)}function z(N,J,se){se===void 0&&(X===null?se=n.TEXTURE0+F-1:se=X);let ue=ne[se];ue===void 0&&(ue={type:void 0,texture:void 0},ne[se]=ue),(ue.type!==N||ue.texture!==J)&&(X!==se&&(n.activeTexture(se),X=se),n.bindTexture(N,J||Ve[N]),ue.type=N,ue.texture=J)}function Ni(){let N=ne[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Qt(){try{n.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function en(){try{n.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function ve(){try{n.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function yn(){try{n.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function ie(){try{n.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function ee(N){return p[N]!==void 0?p[N]:n.getParameter(N)}function ge(N,J){p[N]!==J&&(n.pixelStorei(N,J),p[N]=J)}function ye(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function K(N){he.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function Q(N,J){let se=u.get(J);se===void 0&&(se=new WeakMap,u.set(J,se));let ue=se.get(N);ue===void 0&&(ue=n.getUniformBlockIndex(J,N.name),n.uniformBlockBinding(J,ue,ue),se.set(N,ue))}function xe(N,J,se){let Ee=u.get(J).get(N);l[Ee]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,se),l[Ee]=se)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},X=null,ne={},d={},l={},x=new WeakMap,f=[],y=null,m=!1,g=null,_=null,w=null,T=null,A=null,E=null,v=null,S=new Pe(0,0,0),C=0,R=!1,I=null,D=null,B=null,k=null,$=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:We,bindFramebuffer:zt,getBoundFramebuffer:Xe,drawBuffers:At,useProgram:Jt,setBlending:cn,setMaterial:Ii,setFlipSided:Kt,setCullFace:$i,setLineWidth:Nn,setPolygonOffset:vi,setScissorTest:Li,activeTexture:Di,bindTexture:z,unbindTexture:Ni,compressedTexImage2D:Qt,compressedTexImage3D:en,texImage2D:G,texImage3D:ie,pixelStorei:ge,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:b,texSubImage2D:ve,texSubImage3D:yn,compressedTexSubImage2D:Je,compressedTexSubImage3D:rt,scissor:ye,viewport:K,reset:Le}}function P2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,h=new WeakMap,p=new Set,d,x=new WeakMap,f=new Set,y=new FinalizationRegistry(P=>f.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return m?new OffscreenCanvas(P,b):za("canvas")}function _(P,b,G){let ie=1,ee=rt(P);if((ee.width>G||ee.height>G)&&(ie=G/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(ie*ee.width),ye=Math.floor(ie*ee.height);d===void 0&&(d=g(ge,ye));let K=b?g(ge,ye):d;return K.width=ge,K.height=ye,K.getContext("2d").drawImage(P,0,0,ge,ye),$e("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ge+"x"+ye+")."),K}else return"data"in P&&$e("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function w(P){return P.type===hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function T(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,b,G,ie,ee,ge=!1){if(P!==null){if(n[P]!==void 0)return n[P];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;ie&&(ye=e.get("EXT_texture_norm16"),ye||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&ye&&(K=ye.R16_EXT),G===n.SHORT&&ye&&(K=ye.R16_SNORM_EXT)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),b===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&ye&&(K=ye.RG16_EXT),G===n.SHORT&&ye&&(K=ye.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_SHORT&&ye&&(K=ye.RGB16_EXT),G===n.SHORT&&ye&&(K=ye.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ge?al:bt.getTransfer(ee);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Q===Nt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ye&&(K=ye.RGBA16_EXT),G===n.SHORT&&ye&&(K=ye.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(P,b){let G;return P?b===null||b===ts||b===jr?G=n.DEPTH24_STENCIL8:b===hi?G=n.DEPTH32F_STENCIL8:b===no&&(G=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===jr?G=n.DEPTH_COMPONENT24:b===hi?G=n.DEPTH_COMPONENT32F:b===no&&(G=n.DEPTH_COMPONENT16),G}function S(P,b){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==Qn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function C(P){let b=new WeakRef(P);i.get(P).__ref=b,f.add(b),y.register(P,b,b)}function R(P){let b=i.get(P).__ref;b!==void 0&&(f.delete(b),y.unregister(b))}function I(P){B(P.target)}function D(P){k(P.target)}function B(P){P.removeEventListener("dispose",I),R(P),F(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function k(P){P.removeEventListener("dispose",D),R(P),q(P)}function $(){for(let P of f){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):B(b))}f.clear(),p.clear()}function F(P){let b=i.get(P);if(b.__webglInit===void 0)return;let G=P.source,ie=x.get(G);if(ie){let ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(P),Object.keys(ie).length===0&&x.delete(G)}i.remove(P)}function U(P){let b=i.get(P);n.deleteTexture(b.__webglTexture);let G=P.source,ie=x.get(G);delete ie[b.__cacheKey],a.memory.textures--}function q(P){let b=i.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&B(G),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ge=0;ge<b.__webglFramebuffer[ee].length;ge++)n.deleteFramebuffer(b.__webglFramebuffer[ee][ge]);else n.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[ee]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=P.textures;for(let ee=0,ge=ie.length;ee<ge;ee++){let ye=i.get(ie[ee]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(P)}let H=0;function X(){H=0}function ne(){return H}function Me(P){H=P}function Ge(){let P=H;return P>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function j(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function he(P,b){let G=i.get(P);if(P.isVideoTexture&&yn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ie=P.image;if(ie===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{cn(G,P,b);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function Ie(P,b){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){cn(G,P,b);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function Ve(P,b){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){cn(G,P,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function de(P,b){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Ii(G,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let We={[zr]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[Mu]:n.MIRRORED_REPEAT},zt={[sn]:n.NEAREST,[ju]:n.NEAREST_MIPMAP_NEAREST,[_p]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Ix]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},Xe={[Ux]:n.NEVER,[Cp]:n.ALWAYS,[Bx]:n.LESS,[Ap]:n.LEQUAL,[Ox]:n.EQUAL,[Rp]:n.GEQUAL,[Fx]:n.GREATER,[zx]:n.NOTEQUAL};function At(P,b){let G=b.magFilter,ie=b.minFilter;if(b.type===hi&&b.format!==bs&&b.format!==Ts&&e.has("OES_texture_float_linear")===!1&&((G!==sn||ie!==sn&&ie!==ju)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=sn,ie=ie!==sn&&ie!==Qn&&b.mipmaps.length>0?ju:sn),n.texParameteri(P,n.TEXTURE_WRAP_S,We[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,We[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,We[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,zt[G]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,zt[ie]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Xe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==_p&&b.minFilter!==Yr||b.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",I),C(b));let ie=b.source,ee=x.get(ie);ee===void 0&&(ee={},x.set(ie,ee));let ge=j(b);if(ge!==P.__cacheKey){ee[ge]===void 0&&(ee[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[ge].usedTimes++;let ye=ee[P.__cacheKey];ye!==void 0&&(ee[P.__cacheKey].usedTimes--,ye.usedTimes===0&&U(b)),P.__cacheKey=ge,P.__webglTexture=ee[ge].texture}return G}function yt(P,b,G){return Math.floor(Math.floor(P/G)/b)}function Dn(P,b,G,ie){let ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,ie,b.data);else{ge.sort((Le,N)=>Le.start-N.start);let ye=0;for(let Le=1;Le<ge.length;Le++){let N=ge[ye],J=ge[Le],se=N.start+N.count,ue=yt(J.start,b.width,4),Ee=yt(N.start,b.width,4);J.start<=se+1&&ue===Ee&&yt(J.start+J.count-1,b.width,4)===ue?N.count=Math.max(N.count,J.start+J.count-N.start):(++ye,ge[ye]=J)}ge.length=ye+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Le=0,N=ge.length;Le<N;Le++){let J=ge[Le],se=Math.floor(J.start/4),ue=Math.ceil(J.count/4),Ee=se%b.width,Te=Math.floor(se/b.width),Ke=ue,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Te,Ke,re,G,ie,b.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function cn(P,b,G){let ie=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=Jt(P,b),ge=b.source;t.bindTexture(ie,P.__webglTexture,n.TEXTURE0+G);let ye=i.get(ge);if(ge.version!==ye.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=bt.getPrimaries(bt.workingColorSpace),ut=b.colorSpace===Ys?null:bt.getPrimaries(b.colorSpace),Fe=b.colorSpace===Ys||re===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=_(b.image,!1,s.maxTextureSize);Q=Je(b,Q);let xe=r.convert(b.format,b.colorSpace),Le=r.convert(b.type),N=E(b.internalFormat,xe,Le,b.normalized,b.colorSpace,b.isVideoTexture);At(ie,b);let J,se=b.mipmaps,ue=b.isVideoTexture!==!0,Ee=ye.__version===void 0||ee===!0,Te=ge.dataReady,Ke=S(b,Q);if(b.isDepthTexture)N=v(b.format===Ts,b.type),Ee&&(ue?t.texStorage2D(n.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,xe,Le,null));else if(b.isDataTexture)if(se.length>0){ue&&Ee&&t.texStorage2D(n.TEXTURE_2D,Ke,N,se[0].width,se[0].height);for(let re=0,ut=se.length;re<ut;re++)J=se[re],ue?Te&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,xe,Le,J.data):t.texImage2D(n.TEXTURE_2D,re,N,J.width,J.height,0,xe,Le,J.data);b.generateMipmaps=!1}else ue?(Ee&&t.texStorage2D(n.TEXTURE_2D,Ke,N,Q.width,Q.height),Te&&Dn(b,Q,xe,Le)):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,xe,Le,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ue&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,N,se[0].width,se[0].height,Q.depth);for(let re=0,ut=se.length;re<ut;re++)if(J=se[re],b.format!==Fi)if(xe!==null)if(ue){if(Te)if(b.layerUpdates.size>0){let Fe=Up(J.width,J.height,b.format,b.type);for(let we of b.layerUpdates){let ft=J.data.subarray(we*Fe/J.data.BYTES_PER_ELEMENT,(we+1)*Fe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,we,J.width,J.height,1,xe,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,Q.depth,xe,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,N,J.width,J.height,Q.depth,0,J.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,Q.depth,xe,Le,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,N,J.width,J.height,Q.depth,0,xe,Le,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ue&&Ee&&t.texStorage2D(n.TEXTURE_2D,Ke,N,se[0].width,se[0].height);for(let re=0,ut=se.length;re<ut;re++)J=se[re],b.format!==Fi?xe!==null?ue?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,xe,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,N,J.width,J.height,0,J.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Te&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,xe,Le,J.data):t.texImage2D(n.TEXTURE_2D,re,N,J.width,J.height,0,xe,Le,J.data)}else if(b.isDataArrayTexture)if(ue){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,N,Q.width,Q.height,Q.depth),Te)if(b.layerUpdates.size>0){let re=Up(Q.width,Q.height,b.format,b.type);for(let ut of b.layerUpdates){let Fe=Q.data.subarray(ut*re/Q.data.BYTES_PER_ELEMENT,(ut+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,Q.width,Q.height,1,xe,Le,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xe,Le,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,xe,Le,Q.data);else if(b.isData3DTexture)ue?(Ee&&t.texStorage3D(n.TEXTURE_3D,Ke,N,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xe,Le,Q.data)):t.texImage3D(n.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,xe,Le,Q.data);else if(b.isFramebufferTexture){if(Ee)if(ue)t.texStorage2D(n.TEXTURE_2D,Ke,N,Q.width,Q.height);else{let re=Q.width,ut=Q.height;for(let Fe=0;Fe<Ke;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,N,re,ut,0,xe,Le,null),re>>=1,ut>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),p.add(b),re.onpaint=ft=>{let pn=ft.changedElements;for(let Xi of p)pn.includes(Xi.image)&&(Xi.needsUpdate=!0)},re.requestPaint();return}let ut;try{ut=re.getElementImageDefaultSize(Q)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;re.requestPaint();return}let Fe=Math.ceil(ut.width),we=Math.ceil(ut.height);if(Fe===0||we===0)return;(Ee||P.__width!==Fe||P.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Fe,we,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Fe,P.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Fe,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&Ee){let re=rt(se[0]);t.texStorage2D(n.TEXTURE_2D,Ke,N,re.width,re.height)}for(let re=0,ut=se.length;re<ut;re++)J=se[re],ue?Te&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,Le,J):t.texImage2D(n.TEXTURE_2D,re,N,xe,Le,J);b.generateMipmaps=!1}else if(ue){if(Ee){let re=rt(Q);t.texStorage2D(n.TEXTURE_2D,Ke,N,re.width,re.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Le,Q)}else t.texImage2D(n.TEXTURE_2D,0,N,xe,Le,Q);w(b)&&b.mipmapsAutoUpdate===!0&&T(ie),ye.__version=ge.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ii(P,b,G){if(b.image.length!==6)return;let ie=Jt(P,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let ge=i.get(ee);if(ee.version!==ge.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);let ye=bt.getPrimaries(bt.workingColorSpace),K=b.colorSpace===Ys?null:bt.getPrimaries(b.colorSpace),Q=b.colorSpace===Ys||ye===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xe=b.isCompressedTexture||b.image[0].isCompressedTexture,Le=b.image[0]&&b.image[0].isDataTexture,N=[];for(let we=0;we<6;we++)!xe&&!Le?N[we]=_(b.image[we],!0,s.maxCubemapSize):N[we]=Le?b.image[we].image:b.image[we],N[we]=Je(b,N[we]);let J=N[0],se=r.convert(b.format,b.colorSpace),ue=r.convert(b.type),Ee=E(b.internalFormat,se,ue,b.normalized,b.colorSpace),Te=b.isVideoTexture!==!0,Ke=ge.__version===void 0||ie===!0,re=ee.dataReady,ut=S(b,J);At(n.TEXTURE_CUBE_MAP,b);let Fe;if(b.isDepthTexture){if(Ee=v(b.format===Ts,b.type),Ke)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,J.width,J.height,0,se,ue,null)}else if(xe){Te&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,J.width,J.height);for(let we=0;we<6;we++){Fe=N[we].mipmaps;for(let ft=0;ft<Fe.length;ft++){let pn=Fe[ft];b.format!==Fi?se!==null?Te?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,0,0,pn.width,pn.height,se,pn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,Ee,pn.width,pn.height,0,pn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,0,0,pn.width,pn.height,se,ue,pn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,Ee,pn.width,pn.height,0,se,ue,pn.data)}}}else{if(Fe=b.mipmaps,Te&&Ke){Fe.length>0&&ut++;let we=rt(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,we.width,we.height)}for(let we=0;we<6;we++)if(Le){Te?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,N[we].width,N[we].height,se,ue,N[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,N[we].width,N[we].height,0,se,ue,N[we].data);for(let ft=0;ft<Fe.length;ft++){let Xi=Fe[ft].image[we].image;Te?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,0,0,Xi.width,Xi.height,se,ue,Xi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,Ee,Xi.width,Xi.height,0,se,ue,Xi.data)}}else{Te?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se,ue,N[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,se,ue,N[we]);for(let ft=0;ft<Fe.length;ft++){let pn=Fe[ft];Te?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,0,0,se,ue,pn.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,Ee,se,ue,pn.image[we])}}}w(b)&&b.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),ge.__version=ee.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Kt(P,b,G,ie,ee,ge){let ye=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=E(G.internalFormat,ye,K,G.normalized,G.colorSpace),xe=i.get(b),Le=i.get(G);if(Le.__renderTarget=b,!xe.__hasExternalTextures){let N=Math.max(1,b.width>>ge),J=Math.max(1,b.height>>ge);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ge,Q,N,J,b.depth,0,ye,K,null):t.texImage2D(ee,ge,Q,N,J,0,ye,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ve(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,Le.__webglTexture,0,en(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,Le.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $i(P,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){let ie=b.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ge=v(b.stencilBuffer,ee),ye=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(b),ge,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(b),ge,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ge,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,P)}else{let ie=b.textures;for(let ee=0;ee<ie.length;ee++){let ge=ie[ee],ye=r.convert(ge.format,ge.colorSpace),K=r.convert(ge.type),Q=E(ge.internalFormat,ye,K,ge.normalized,ge.colorSpace);ve(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(b),Q,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nn(P,b,G){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(b.depthTexture);ee.__renderTarget=b;let ge=ie?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),ie?de(b.depthTexture,0):he(b.depthTexture,0);let ye=ee.__webglTexture,K=en(b),Q=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,xe=b.depthTexture.format===Ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===bs)ve(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,Q,ye,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,xe,Q,ye,0);else if(b.depthTexture.format===Ts)ve(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,Q,ye,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,xe,Q,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vi(P){let b=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ie}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)Nn(b.__webglFramebuffer[ie],P,ie);else P.texture.mipmaps.length>0?Nn(b.__webglFramebuffer[0],P,0):Nn(b.__webglFramebuffer,P,0);else if(G){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=n.createRenderbuffer(),$i(b.__webglDepthbuffer[ie],P,!1);else{let ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),$i(b.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(P,b,G){let ie=i.get(P);b!==void 0&&Kt(ie.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&vi(P)}function Di(P){let b=P.texture,G=i.get(P),ie=i.get(b);P.addEventListener("dispose",D),C(P);let ee=P.textures,ge=P.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=b.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ye)for(let K=0,Q=ee.length;K<Q;K++){let xe=i.get(ee[K]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ve(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Q=ee[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let xe=r.convert(Q.format,Q.colorSpace),Le=r.convert(Q.type),N=E(Q.internalFormat,xe,Le,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),J=en(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),$i(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),At(n.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Kt(G.__webglFramebuffer[K][Q],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Kt(G.__webglFramebuffer[K],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(b)?T(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let K=0,Q=ee.length;K<Q;K++){let xe=ee[K],Le=i.get(xe),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Le.__webglTexture),At(N,xe),Kt(G.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+K,N,0),w(xe)&&T(N)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),At(K,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Kt(G.__webglFramebuffer[Q],P,b,n.COLOR_ATTACHMENT0,K,Q);else Kt(G.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,K,0);w(b)?T(K):b.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&vi(P)}function z(P){let b=P.textures;for(let G=0,ie=b.length;G<ie;G++){let ee=b[G];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let ge=A(P),ye=i.get(ee).__webglTexture;t.bindTexture(ge,ye),T(ge),t.unbindTexture()}}}let Ni=[];function Qt(P){if(P.samples>0){if(ve(P)===!1){let b=P.textures,G=P.width,ie=P.height,ee=n.COLOR_BUFFER_BIT,ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(P),K=b.length>1;if(K)for(let xe=0;xe<b.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Le=i.get(b[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,G,ie,0,0,G,ie,ee,n.NEAREST),l===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ni.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let xe=0;xe<b.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Le=i.get(b[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function en(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yn(P){let b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Je(P,b){let G=P.colorSpace,ie=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==rl&&G!==Ys&&(bt.getTransfer(G)===Nt?(ie!==Fi||ee!==ui)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",G)),b}function rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ge,this.resetTextureUnits=X,this.getTextureUnits=ne,this.setTextureUnits=Me,this.setTexture2D=he,this.setTexture2DArray=Ie,this.setTexture3D=Ve,this.setTextureCube=de,this.rebindTextures=Li,this.setupRenderTarget=Di,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=vi,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=ve,this.dispose=$}function I2(n,e){function t(i,s=Ys){let r,a=bt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Ju)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ep)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return n.BYTE;if(i===Mp)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===Zu)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===Tp)return n.ALPHA;if(i===wp)return n.RGB;if(i===Fi)return n.RGBA;if(i===bs)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===Qu)return n.RED;if(i===eh)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===th)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===Il||i===Ll||i===Dl||i===Nl)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===sh||i===rh||i===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===lh||i===ch||i===uh||i===hh||i===Ul||i===dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===lh)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uh)return r.COMPRESSED_R11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ul)return r.COMPRESSED_RG11_EAC;if(i===dh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===bh||i===Mh||i===Eh||i===Sh||i===Th||i===wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Rh||i===Ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ah)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Ih||i===Bl||i===Lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D2=`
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

}`,Zp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:L2,fragmentShader:D2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jp=class extends Ms{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,d=null,x=null,f=null,y=typeof XRWebGLBinding<"u",m=new Zp,g={},_=t.getContextAttributes(),w=null,T=null,A=[],E=[],v=new He,S=null,C=null,R=new Un;R.viewport=new Ct;let I=new Un;I.viewport=new Ct;let D=[R,I],B=new $u,k=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=A[j];return he===void 0&&(he=new Va,A[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=A[j];return he===void 0&&(he=new Va,A[j]=he),he.getGripSpace()},this.getHand=function(j){let he=A[j];return he===void 0&&(he=new Va,A[j]=he),he.getHandSpace()};function F(j){let he=E.indexOf(j.inputSource);if(he===-1)return;let Ie=A[he];Ie!==void 0&&(Ie.update(j.inputSource,j.frame,u||a),Ie.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let j=0;j<A.length;j++){let he=E[j];he!==null&&(E[j]=null,A[j].disconnect(he))}k=null,$=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(w),x=null,d=null,p=null,s=null,T=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ve=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=_.stencil?Ts:bs,Ve=_.stencil?jr:ts);let We={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new ei(d.textureWidth,d.textureHeight,{format:Fi,type:ui,depthTexture:new $s(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new ei(x.framebufferWidth,x.framebufferHeight,{format:Fi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let he=0;he<j.removed.length;he++){let Ie=j.removed[he],Ve=E.indexOf(Ie);Ve>=0&&(E[Ve]=null,A[Ve].disconnect(Ie))}for(let he=0;he<j.added.length;he++){let Ie=j.added[he],Ve=E.indexOf(Ie);if(Ve===-1){for(let We=0;We<A.length;We++)if(We>=E.length){E.push(Ie),Ve=We;break}else if(E[We]===null){E[We]=Ie,Ve=We;break}if(Ve===-1)break}let de=A[Ve];de&&de.connect(Ie)}}function H(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,Ie=j.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),B.near=I.near=R.near=he,B.far=I.far=R.far=Ie,(k!==B.near||$!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),k=B.near,$=B.far),B.layers.mask=j.layers.mask|6,R.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let Ve=j.parent,de=B.cameras;H(B,Ve);for(let We=0;We<de.length;We++)H(de[We],Ve);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),X(j,B,Ve)};function X(j,he,Ie){Ie===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(Ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Su*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(j){return g[j]};let ne=null;function Me(j,he){if(h=he.getViewerPose(u||a),f=he,h!==null){let Ie=h.views;x!==null&&(e.setRenderTargetFramebuffer(T,x.framebuffer),e.setRenderTarget(T));let Ve=!1;Ie.length!==B.cameras.length&&(B.cameras.length=0,Ve=!0);for(let Xe=0;Xe<Ie.length;Xe++){let At=Ie[Xe],Jt=null;if(x!==null)Jt=x.getViewport(At);else{let Dn=p.getViewSubImage(d,At);Jt=Dn.viewport,Xe===0&&(e.setRenderTargetTextures(T,Dn.colorTexture,Dn.depthStencilTexture),e.setRenderTarget(T))}let yt=D[Xe];yt===void 0&&(yt=new Un,yt.layers.enable(Xe),yt.viewport=new Ct,D[Xe]=yt),yt.matrix.fromArray(At.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(At.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Xe===0&&(B.matrix.copy(yt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ve===!0&&B.cameras.push(yt)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Xe=p.getDepthInformation(Ie[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(de&&de.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Xe=0;Xe<Ie.length;Xe++){let At=Ie[Xe].camera;if(At){let Jt=g[At];Jt||(Jt=new yl,g[At]=Jt);let yt=p.getCameraImage(At);Jt.sourceTexture=yt}}}}for(let Ie=0;Ie<A.length;Ie++){let Ve=E[Ie],de=A[Ie];Ve!==null&&de!==void 0&&de.update(Ve,he,u||a)}ne&&ne(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),f=null}let Ge=new xv;Ge.setAnimationLoop(Me),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}},N2=new ht,Av=new st;Av.set(-1,0,0,0,1,0,0,0,1);function U2(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Lp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&x(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?u(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,T=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Av),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function x(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B2(n,e,t,i){let s={},r={};function a(_,w){let T=w.program;i.uniformBlockBinding(_,T,s[_.id])}function o(_,w){let T=s[_.id];T===void 0&&(f(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(_,A);let E=e.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function l(_){let w=n.createBuffer(),T=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function u(_){let w=s[_.id],T=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,v=T.length;E<v;E++){let S=T[E];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],E,C,A);else h(S,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,T,A){if(d(_,w,T,A)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let R=v[C],I=y(R,!0);p(R,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function p(_,w,T){typeof _=="number"||typeof _=="boolean"?w[T]=_:_.isMatrix3?(w[T]=_.elements[0],w[T+1]=_.elements[1],w[T+2]=_.elements[2],w[T+3]=0,w[T+4]=_.elements[3],w[T+5]=_.elements[4],w[T+6]=_.elements[5],w[T+7]=0,w[T+8]=_.elements[6],w[T+9]=_.elements[7],w[T+10]=_.elements[8],w[T+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-T),T):_.toArray(w,T)}function d(_,w,T,A){let E=_.value,v=w+"_"+T;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let S=A[v],C=!1;for(let R=0;R<E.length;R++)x(E[R],S,R)===!0&&(C=!0);return C}return x(E,A,v)}function x(_,w,T){if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{let A=w[T];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function f(_){let w=_.uniforms,T=0,A=16;for(let v=0,S=w.length;v<S;v++){let C=Array.isArray(w[v])?w[v]:[w[v]];for(let R=0,I=C.length;R<I;R++){let D=C[R],B=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(w[v])||Array.isArray(D.value),$=T;for(let U=0,q=B.length;U<q;U++){let H=B[U],X=y(H,k),ne=T%A,Me=ne%X.boundary,Ge=ne+Me;T+=Me,Ge!==0&&A-Ge<X.storage&&(T+=A-Ge),U===0&&($=T),T+=X.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((T-$)/Float32Array.BYTES_PER_ELEMENT),D.__offset=$}}let E=T%A;return E>0&&(T+=A-E),_.__size=T,_.__cache={},this}function y(_,w){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var O2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function F2(){return ws===null&&(ws=new Xa(O2,16,16,mr,ns),ws.name="DFG_LUT",ws.minFilter=Qn,ws.magFilter=Qn,ws.wrapS=ys,ws.wrapT=ys,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var Hh=class{constructor(e={}){let{canvas:t=kx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:x=ui}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let y=x,m=new Set([nh,th,eh]),g=new Set([ui,ts,no,jr,Ju,Ku]),_=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,v=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,B=null,k=null,$=null;this._outputColorSpace=Xt;let F=0,U=0,q=null,H=-1,X=null,ne=new Ct,Me=new Ct,Ge=null,j=new Pe(0),he=0,Ie=t.width,Ve=t.height,de=1,We=null,zt=null,Xe=new Ct(0,0,Ie,Ve),At=new Ct(0,0,Ie,Ve),Jt=!1,yt=new cr,Dn=new Cu,cn=!1,Ii=!1,Kt=new ht,$i=new L,Nn=new Ct,vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Li=!1;function Di(){return q===null?de:1}let z=i;function Ni(M,O){return t.getContext(M,O)}let Qt,en,ve,yn,Je,rt,P,b,G,ie,ee,ge,ye,K,Q,xe,Le,N,J,se,ue,Ee,Te;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let O="webgl2";if(z=Ni(O,M),z===null)throw Ni(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(M){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),je("WebGLRenderer: "+M.message),M}function Ke(){Qt=new jS(z),Qt.init(),ue=new I2(z,Qt),en=new FS(z,Qt,e,ue),ve=new C2(z,Qt),en.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),B=z.createFramebuffer(),k=z.createFramebuffer(),$=z.createFramebuffer(),yn=new KS(z),Je=new m2,rt=new P2(z,Qt,ve,Je,en,ue,yn),P=new YS(R),b=new JM(z),Ee=new BS(z,b),G=new ZS(z,b,yn,Ee),ie=new eT(z,G,b,Ee,yn),N=new QS(z,en,rt),Q=new zS(Je),ee=new p2(R,P,Qt,en,Ee,Q),ge=new U2(R,Je),ye=new x2,K=new E2(Qt),Le=new US(R,P,ve,ie,f,l),xe=new R2(R,ie,en),Te=new B2(z,yn,en,ve),J=new OS(z,Qt,yn),se=new JS(z,Qt,yn),yn.programs=ee.programs,R.capabilities=en,R.extensions=Qt,R.properties=Je,R.renderLists=ye,R.shadowMap=xe,R.state=ve,R.info=yn}y!==ui&&(C=new nT(y,t.width,t.height,o,s,r));let re=new Jp(R,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=Qt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M===void 0||M===de||(de=M,this.setSize(Ie,Ve,!1))},this.getSize=function(M){return M.set(Ie,Ve)},this.setSize=function(M,O,Y=!0){if(re.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=M,Ve=O,t.width=Math.floor(M*de),t.height=Math.floor(O*de),Y===!0&&(t.style.width=M+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Ie*de,Ve*de).floor()},this.setDrawingBufferSize=function(M,O,Y){Ie=M,Ve=O,de=Y,t.width=Math.floor(M*Y),t.height=Math.floor(O*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(y===ui){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ne)},this.getViewport=function(M){return M.copy(Xe)},this.setViewport=function(M,O,Y,V){M.isVector4?Xe.set(M.x,M.y,M.z,M.w):Xe.set(M,O,Y,V),ve.viewport(ne.copy(Xe).multiplyScalar(Di()).round())},this.getScissor=function(M){return M.copy(At)},this.setScissor=function(M,O,Y,V){M.isVector4?At.set(M.x,M.y,M.z,M.w):At.set(M,O,Y,V),ve.scissor(Me.copy(At).multiplyScalar(Di()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(M){ve.setScissorTest(Jt=M)},this.setOpaqueSort=function(M){We=M},this.setTransparentSort=function(M){zt=M},this.getClearColor=function(M){return M.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,Y=!0){let V=0;if(M){let W=!1;if(q!==null){let _e=q.texture.format;W=m.has(_e)}if(W){let _e=q.texture.type,Ne=g.has(_e),be=Le.getClearColor(),Ce=Le.getClearAlpha(),qe=be.r,Qe=be.g,_t=be.b;Ne?(_[0]=qe,_[1]=Qe,_[2]=_t,_[3]=Ce,z.clearBufferuiv(z.COLOR,0,_)):(w[0]=qe,w[1]=Qe,w[2]=_t,w[3]=Ce,z.clearBufferiv(z.COLOR,0,w))}else V|=z.COLOR_BUFFER_BIT}O&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),Le.dispose(),ye.dispose(),K.dispose(),rt.dispose(),Je.dispose(),P.dispose(),ie.dispose(),G.dispose(),Ee.dispose(),Te.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",cg),re.removeEventListener("sessionend",ug),Ir.stop()};function ut(M){M.preventDefault(),ol("WebGLRenderer: Context Lost."),I=!0}function Fe(){ol("WebGLRenderer: Context Restored."),I=!1;let M=yn.autoReset,O=xe.enabled,Y=xe.autoUpdate,V=xe.needsUpdate,W=xe.type;Ke(),yn.autoReset=M,xe.enabled=O,xe.autoUpdate=Y,xe.needsUpdate=V,xe.type=W}function we(M){je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ft(M){let O=M.target;O.removeEventListener("dispose",ft),pn(O)}function pn(M){Xi(M),Je.remove(M)}function Xi(M){let O=Je.get(M).programs;O!==void 0&&(O.forEach(function(Y){ee.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,Y,V,W,_e){O===null&&(O=vi);let Ne=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=lM(M,O,Y,V,W);ve.setMaterial(V,Ne);let Ce=Y.index,qe=1;if(V.wireframe===!0){if(Ce=G.getWireframeAttribute(Y),Ce===void 0)return;qe=2}let Qe=Y.drawRange,_t=Y.attributes.position,Be=Qe.start*qe,gt=(Qe.start+Qe.count)*qe;_e!==null&&(Be=Math.max(Be,_e.start*qe),gt=Math.min(gt,(_e.start+_e.count)*qe)),Ce!==null?(Be=Math.max(Be,0),gt=Math.min(gt,Ce.count)):_t!=null&&(Be=Math.max(Be,0),gt=Math.min(gt,_t.count));let un=gt-Be;if(un<0||un===1/0)return;Ee.setup(W,V,be,Y,Ce);let Gt,kt=J;if(Ce!==null&&(Gt=b.get(Ce),kt=se,kt.setIndex(Gt)),W.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*Di()),kt.setMode(z.LINES)):kt.setMode(z.TRIANGLES);else if(W.isLine){let zn=V.linewidth;zn===void 0&&(zn=1),ve.setLineWidth(zn*Di()),W.isLineSegments?kt.setMode(z.LINES):W.isLineLoop?kt.setMode(z.LINE_LOOP):kt.setMode(z.LINE_STRIP)}else W.isPoints?kt.setMode(z.POINTS):W.isSprite&&kt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))kt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zn=W._multiDrawStarts,Ue=W._multiDrawCounts,Jn=W._multiDrawCount,Dt=Ce?b.get(Ce).bytesPerElement:1,Lr=Je.get(V).currentProgram.getUniforms();for(let kn=0;kn<Jn;kn++)Lr.setValue(z,"_gl_DrawID",kn),kt.render(zn[kn]/Dt,Ue[kn])}else if(W.isInstancedMesh)kt.renderInstances(Be,un,W.count);else if(Y.isInstancedBufferGeometry){let zn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,zn);kt.renderInstances(Be,un,Ue)}else kt.render(Be,un)};function lg(M,O,Y,V){D!==null&&M.isNodeMaterial&&D.setObject(V,M),cn===!0&&Q.setState(M,Y,!1),M.transparent===!0&&M.side===vt&&M.forceSinglePass===!1?(M.side=Bn,M.needsUpdate=!0,qo(M,O,V),M.side=fr,M.needsUpdate=!0,qo(M,O,V),M.side=vt):qo(M,O,V)}this.compile=function(M,O,Y=null){Y===null&&(Y=M),D!==null&&D.renderStart(M,O,Y),E=K.get(Y),E.init(O),S.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),M!==Y&&M.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ii=this.localClippingEnabled,cn=Q.init(this.clippingPlanes,Ii),cn===!0&&Q.setGlobalState(this.clippingPlanes,O),D!==null&&xe.render(E.state.shadowsArray,Y,O);let V=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let Ne=0;Ne<_e.length;Ne++){let be=_e[Ne];lg(be,Y,O,W),V.add(be)}else lg(_e,Y,O,W),V.add(_e)}),E=S.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(M,O,Y=null){let V=this.compile(M,O,Y);return new Promise(W=>{function _e(){if(V.forEach(function(Ne){let Ce=Je.get(Ne).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Ne)}),V.size===0){W(M);return}setTimeout(_e,10)}Qt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let _f=null;function aM(M){_f&&_f(M)}function cg(){Ir.stop()}function ug(){Ir.start()}let Ir=new xv;Ir.setAnimationLoop(aM),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(M){_f=M,re.setAnimationLoop(M),M===null?Ir.stop():Ir.start()},re.addEventListener("sessionstart",cg),re.addEventListener("sessionend",ug),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(M,O);let Y=re.enabled===!0&&re.isPresenting===!0,V=C!==null&&(q===null||Y)&&C.begin(R,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,O,q),E=K.get(M,S.length),E.init(O),E.state.textureUnits=rt.getTextureUnits(),S.push(E),Kt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Dn.setFromArrayCamera(O):yt.setFromProjectionMatrix(Kt,Bi,O.reversedDepth),Ii=this.localClippingEnabled,cn=Q.init(this.clippingPlanes,Ii),A=ye.get(M,v.length),A.init(),v.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&bf(Ne,O,-1/0,R.sortObjects)}bf(M,O,0,R.sortObjects),A.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(We,zt),Li=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Li&&Le.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),cn===!0&&Q.beginShadows();let W=E.state.shadowsArray;if(xe.render(W,M,O),cn===!0&&Q.endShadows(),(V&&C.hasRenderPass())===!1){let Ne=A.opaque,be=A.transmissive;if(E.setupLights(),O.isArrayCamera){let Ce=O.cameras;if(be.length>0)for(let qe=0,Qe=Ce.length;qe<Qe;qe++){let _t=Ce[qe];dg(Ne,be,M,_t)}Li&&Le.render(M);for(let qe=0,Qe=Ce.length;qe<Qe;qe++){let _t=Ce[qe];hg(A,M,_t,_t.viewport)}}else be.length>0&&dg(Ne,be,M,O),Li&&Le.render(M),hg(A,M,O)}q!==null&&U===0&&(rt.updateMultisampleRenderTarget(q),rt.updateRenderTargetMipmap(q)),V&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,O),Ee.resetDefaultState(),H=-1,X=null,S.pop(),S.length>0?(E=S[S.length-1],rt.setTextureUnits(E.state.textureUnits),cn===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,D!==null&&D.renderEnd()};function bf(M,O,Y,V){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ne=O.isArrayCamera?Dn:yt;if(!M.frustumCulled||M.intersectsFrustum(Ne)){V&&Nn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Kt);let be=ie.update(M),Ce=M.material;Ce.visible&&A.push(M,be,Ce,Y,Nn.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Ne=O.isArrayCamera?Dn:yt;if(!M.frustumCulled||M.intersectsFrustum(Ne)){let be=ie.update(M),Ce=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nn.copy(M.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Nn.copy(be.boundingSphere.center)),Nn.applyMatrix4(M.matrixWorld).applyMatrix4(Kt)),Array.isArray(Ce)){let qe=be.groups;for(let Qe=0,_t=qe.length;Qe<_t;Qe++){let Be=qe[Qe],gt=Ce[Be.materialIndex];gt&&gt.visible&&A.push(M,be,gt,Y,Nn.z,Be,O)}}else Ce.visible&&A.push(M,be,Ce,Y,Nn.z,null,O)}}}let _e=M.children;for(let Ne=0,be=_e.length;Ne<be;Ne++)bf(_e[Ne],O,Y,V)}function hg(M,O,Y,V){let{opaque:W,transmissive:_e,transparent:Ne}=M;E.setupLightsView(Y),cn===!0&&Q.setGlobalState(R.clippingPlanes,Y),V&&ve.viewport(ne.copy(V)),W.length>0&&Lc(W,O,Y),_e.length>0&&Lc(_e,O,Y),Ne.length>0&&Lc(Ne,O,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function dg(M,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Be=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new ei(1,1,{generateMipmaps:!0,type:Be?ns:ui,minFilter:Yr,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let _e=E.state.transmissionRenderTarget[V.id],Ne=V.viewport||ne;_e.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Ce=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(j),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Li&&Le.render(Y);let Qe=R.toneMapping;R.toneMapping=Ss;let _t=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),cn===!0&&Q.setGlobalState(R.clippingPlanes,V),Lc(M,Y,V),rt.updateMultisampleRenderTarget(_e),rt.updateRenderTargetMipmap(_e),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let gt=0,un=O.length;gt<un;gt++){let Gt=O[gt],{object:kt,geometry:zn,material:Ue,group:Jn}=Gt;if(Ue.side===vt&&kt.layers.test(V.layers)){let Dt=Ue.side;Ue.side=Bn,Ue.needsUpdate=!0,fg(kt,Y,V,zn,Ue,Jn),Ue.side=Dt,Ue.needsUpdate=!0,Be=!0}}Be===!0&&(rt.updateMultisampleRenderTarget(_e),rt.updateRenderTargetMipmap(_e))}R.setRenderTarget(be,Ce,qe),R.setClearColor(j,he),_t!==void 0&&(V.viewport=_t),R.toneMapping=Qe}function Lc(M,O,Y){let V=O.isScene===!0?O.overrideMaterial:null;for(let W=0,_e=M.length;W<_e;W++){let Ne=M[W],{object:be,geometry:Ce,group:qe}=Ne,Qe=Ne.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),be.layers.test(Y.layers)&&fg(be,O,Y,Ce,Qe,qe)}}function fg(M,O,Y,V,W,_e){D!==null&&W.isNodeMaterial&&D.setObject(M,W),M.onBeforeRender(R,O,Y,V,W,_e),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(R,O,Y,V,M,_e),W.transparent===!0&&W.side===vt&&W.forceSinglePass===!1?(W.side=Bn,W.needsUpdate=!0,R.renderBufferDirect(Y,O,V,W,M,_e),W.side=fr,W.needsUpdate=!0,R.renderBufferDirect(Y,O,V,W,M,_e),W.side=vt):R.renderBufferDirect(Y,O,V,W,M,_e),M.onAfterRender(R,O,Y,V,W,_e)}function pg(M){let O=0;for(let Y of M)Y.texture!==null&&O++;return O}function qo(M,O,Y){O.isScene!==!0&&(O=vi);let V=Je.get(M),W=E.state.lights,_e=E.state.shadowsArray,Ne=W.state.version,be=ee.getParameters(M,W.state,_e,O,Y,E.state.lightProbeGridArray),Ce=ee.getProgramCacheKey(be),qe=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=P.get(M.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,qe===void 0&&(M.addEventListener("dispose",ft),qe=new Map,V.programs=qe,V.programVariants=new Map);let _t=qe.get(Ce);if(_t!==void 0){if(V.currentProgram===_t&&V.lightsStateVersion===Ne)return gg(M,be),_t}else be.uniforms=ee.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,Y,be),M.onBeforeCompile(be,R),_t=ee.acquireProgram(be,Ce),qe.set(Ce,_t),V.uniforms=be.uniforms;let Be=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=Q.uniform),gg(M,be),V.needsLights=uM(M),V.lightsStateVersion=Ne,V.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.sunLights.value=W.state.sun,Be.sunLightShadows.value=W.state.sunShadow,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.sunShadowMatrix.value=W.state.sunShadowMatrix,Be.sunShadowCascade.value=W.state.sunShadowCascade,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=pg(E.state.lightProbeGridArray),V.currentProgram=_t,V.uniformsList=null,_t}function oM(M,O,Y,V,W){let _e=Je.get(M),Ne=_e.currentProgram.id+","+V+","+W,be=_e.programVariants.get(Ne);return be===void 0?(be=qo(M,O,Y),_e.programVariants.set(Ne,be)):(_e.currentProgram=be,_e.uniformsList=null,_e.outputColorSpace=V,_e.toneMapping=W),be}function mg(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=so.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function gg(M,O){let Y=Je.get(M);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function lM(M,O,Y,V,W){O.isScene!==!0&&(O=vi),rt.resetTextureUnits();let _e=O.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,be=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:bt.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,qe=P.get(V.envMap||Ne,Ce),Qe=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,_t=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Be=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,un=!!Y.morphAttributes.color,Gt=Ss;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Gt=R.toneMapping);let kt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,zn=kt!==void 0?kt.length:0,Ue=Je.get(V),Jn=E.state.lights;if(cn===!0&&(Ii===!0||M!==X)){let qt=M===X&&V.id===H;Q.setState(V,M,qt)}let Dt=!1,Lr=!1;V.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Jn.state.version||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==qe||V.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Q.numPlanes||Ue.numIntersection!==Q.numIntersection)||Ue.vertexAlphas!==Qe||Ue.vertexTangents!==_t||Ue.morphTargets!==Be||Ue.morphNormals!==gt||Ue.morphColors!==un||Ue.morphTargetsCount!==zn||Ue.numLightProbeGrids!==pg(E.state.lightProbeGridArray)?Dt=!0:(Ue.outputColorSpace!==be||Ue.toneMapping!==Gt)&&(Lr=!0):(Dt=!0,Ue.__version=V.version);let kn=Ue.currentProgram;(Dt===!0||Lr===!0)&&(kn=Lr===!0?oM(V,O,W,be,Gt):qo(V,O,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,kn,Ue));let Dc=!1,sr=!1,Dr=!1,Tt=kn.getUniforms(),In=Ue.uniforms;if(ve.useProgram(kn.program)&&(Dc=!0,sr=!0,Dr=!0),V.id!==H&&(H=V.id,sr=!0),Dc||X!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Tt.setValue(z,"projectionMatrix",M.projectionMatrix),Tt.setValue(z,"viewMatrix",M.matrixWorldInverse);let _n=Tt.map.cameraPosition;_n!==void 0&&_n.setValue(z,$i.setFromMatrixPosition(M.matrixWorld)),en.logarithmicDepthBuffer&&Tt.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Tt.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,sr=!0,Dr=!0)}if(Ue.needsLights&&(Jn.state.sunShadowMap.length>0&&Tt.setValue(z,"sunShadowMap",Jn.state.sunShadowMap,rt),Jn.state.directionalShadowMap.length>0&&Tt.setValue(z,"directionalShadowMap",Jn.state.directionalShadowMap,rt),Jn.state.spotShadowMap.length>0&&Tt.setValue(z,"spotShadowMap",Jn.state.spotShadowMap,rt),Jn.state.pointShadowMap.length>0&&Tt.setValue(z,"pointShadowMap",Jn.state.pointShadowMap,rt)),W.isSkinnedMesh){Tt.setOptional(z,W,"bindMatrix"),Tt.setOptional(z,W,"bindMatrixInverse");let qt=W.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Tt.setValue(z,"boneTexture",qt.boneTexture,rt))}W.isBatchedMesh&&(Tt.setOptional(z,W,"batchingTexture"),Tt.setValue(z,"batchingTexture",W._matricesTexture,rt),Tt.setOptional(z,W,"batchingIdTexture"),Tt.setValue(z,"batchingIdTexture",W._indirectTexture,rt),Tt.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Tt.setValue(z,"batchingColorTexture",W._colorsTexture,rt));let Yi=Y.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&N.update(W,Y,kn),(sr||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,Tt.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(In.envMapIntensity.value=O.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=F2()),sr){if(Tt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&cM(In,Dr),_e&&V.fog===!0&&ge.refreshFogUniforms(In,_e),ge.refreshMaterialUniforms(In,V,de,Ve,E.state.transmissionRenderTarget[M.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let qt=T,_n=0;for(let gs of E.state.lightProbeGridArray)gs.texture!==null&&(qt.textures[_n]=gs.texture,qt.min[_n]=gs.boundingBox.min,qt.max[_n]=gs.boundingBox.max,qt.resolution[_n]=gs.resolution,qt.intensity[_n]=gs.intensity,_n++);for(let gs in qt)qt[gs].length=_n;In.probesSH.value=qt.textures,In.probesMin.value=qt.min,In.probesMax.value=qt.max,In.probesResolution.value=qt.resolution,In.probesIntensity.value=qt.intensity}so.upload(z,mg(Ue),In,rt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(so.upload(z,mg(Ue),In,rt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Tt.setValue(z,"center",W.center),Tt.setValue(z,"modelViewMatrix",W.modelViewMatrix),Tt.setValue(z,"normalMatrix",W.normalMatrix),Tt.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let qt=V.uniformsGroups;for(let _n=0,gs=qt.length;_n<gs;_n++){let vg=qt[_n];Te.update(vg,kn),Te.bind(vg,kn)}}return kn}function cM(M,O){M.ambientLightColor.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function uM(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,O,Y){let V=Je.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Je.get(M.texture).__webglTexture=O,Je.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let Y=Je.get(M);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,Y=0){q=M,F=O,U=Y;let V=null,W=!1,_e=!1;if(M){let be=Je.get(M);if(be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),ne.copy(M.viewport),Me.copy(M.scissor),Ge=M.scissorTest,ve.viewport(ne),ve.scissor(Me),ve.setScissorTest(Ge),H=-1;return}else if(be.__webglFramebuffer===void 0)rt.setupRenderTarget(M);else if(be.__hasExternalTextures)rt.rebindTextures(M,Je.get(M.texture).__webglTexture,Je.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qe=M.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Je.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(M)}}let Ce=M.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(_e=!0);let qe=Je.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?V=qe[O][Y]:V=qe[O],W=!0):M.samples>0&&rt.useMultisampledRTT(M)===!1?V=Je.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[Y]:V=qe,ne.copy(M.viewport),Me.copy(M.scissor),Ge=M.scissorTest}else ne.copy(Xe).multiplyScalar(de).round(),Me.copy(At).multiplyScalar(de).round(),Ge=Jt;if(Y!==0&&(V=B),ve.bindFramebuffer(z.FRAMEBUFFER,V)&&ve.drawBuffers(M,V),ve.viewport(ne),ve.scissor(Me),ve.setScissorTest(Ge),W){let be=Je.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,Y)}else if(_e){let be=O;for(let Ce=0;Ce<M.textures.length;Ce++){let qe=Je.get(M.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,qe.__webglTexture,Y,be)}}else if(M!==null&&Y!==0){let be=Je.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,Y)}H=-1};function xg(M){let O=Je.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=en.textureFormatReadable(M.format),O.__typeReadable=en.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,Y,V,W,_e,Ne,be=0){if(!(M&&M.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Je.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let qe=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);try{let Qe=M.textures[be],_t=Qe.format,Be=Qe.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let gt=xg(Qe);if(gt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-V&&Y>=0&&Y<=M.height-W&&z.readPixels(O,Y,V,W,ue.convert(_t),ue.convert(Be),_e)}finally{ve.bindFramebuffer(z.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(M,O,Y,V,W,_e,Ne,be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Je.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(O>=0&&O<=M.width-V&&Y>=0&&Y<=M.height-W){let qe=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);let Qe=M.textures[be],_t=Qe.format,Be=Qe.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let gt=xg(Qe);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,un),z.bufferData(z.PIXEL_PACK_BUFFER,_e.byteLength,z.STREAM_READ),z.readPixels(O,Y,V,W,ue.convert(_t),ue.convert(Be),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(z.READ_FRAMEBUFFER,qe);let Gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gx(z,Gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,un),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_e),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(un),z.deleteSync(Gt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(M.image.width*V),_e=Math.floor(M.image.height*V),Ne=O!==null?O.x:0,be=O!==null?O.y:0;rt.setTexture2D(M,0),ve.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Ne,be,W,_e),ve.unbindTexture()},this.copyTextureToTexture=function(M,O,Y=null,V=null,W=0,_e=0){let Ne,be,Ce,qe,Qe,_t,Be,gt,un,Gt=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(Y!==null)Ne=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Qe=Y.min.y,_t=Y.isBox3?Y.min.z:0;else{let Tt=Math.pow(2,-W);Ne=Math.floor(M.width*Tt),be=Math.floor(M.height*Tt),M.isDataArrayTexture?Ce=Gt.depth:M.isData3DTexture?Ce=Math.floor(Gt.depth*Tt):Ce=1,qe=0,Qe=0,_t=0}V!==null?(Be=V.x,gt=V.y,un=V.z):(Be=0,gt=0,un=0);let kt=ue.convert(O.format),zn=ue.convert(O.type),Ue;O.isData3DTexture?(rt.setTexture3D(O,0),Ue=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(rt.setTexture2DArray(O,0),Ue=z.TEXTURE_2D_ARRAY):(rt.setTexture2D(O,0),Ue=z.TEXTURE_2D),ve.activeTexture(z.TEXTURE0),ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Jn=ve.getParameter(z.UNPACK_ROW_LENGTH),Dt=ve.getParameter(z.UNPACK_IMAGE_HEIGHT),Lr=ve.getParameter(z.UNPACK_SKIP_PIXELS),kn=ve.getParameter(z.UNPACK_SKIP_ROWS),Dc=ve.getParameter(z.UNPACK_SKIP_IMAGES);ve.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,_t);let sr=M.isDataArrayTexture||M.isData3DTexture,Dr=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let Tt=Je.get(M),In=Je.get(O),Yi=Je.get(Tt.__renderTarget),qt=Je.get(In.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Yi.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let _n=0;_n<Ce;_n++)sr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.get(M).__webglTexture,W,_t+_n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.get(O).__webglTexture,_e,un+_n)),z.blitFramebuffer(qe,Qe,qe+Ne,Qe+be,Be,gt,Be+Ne,gt+be,z.DEPTH_BUFFER_BIT,z.NEAREST);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Je.has(M)){let Tt=Je.get(M),In=Je.get(O);ve.bindFramebuffer(z.READ_FRAMEBUFFER,k),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,$);for(let Yi=0;Yi<Ce;Yi++)sr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.__webglTexture,W,_t+Yi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,W),Dr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,In.__webglTexture,_e,un+Yi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,In.__webglTexture,_e),W!==0?z.blitFramebuffer(qe,Qe,qe+Ne,Qe+be,Be,gt,Be+Ne,gt+be,z.COLOR_BUFFER_BIT,z.NEAREST):Dr?z.copyTexSubImage3D(Ue,_e,Be,gt,un+Yi,qe,Qe,Ne,be):z.copyTexSubImage2D(Ue,_e,Be,gt,qe,Qe,Ne,be);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Dr?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Ue,_e,Be,gt,un,Ne,be,Ce,kt,zn,Gt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ue,_e,Be,gt,un,Gt.width,Gt.height,Ce,kt,Gt.data):z.texSubImage3D(Ue,_e,Be,gt,un,Ne,be,Ce,kt,zn,Gt):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_e,Be,gt,Ne,be,kt,zn,Gt.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_e,Be,gt,Gt.width,Gt.height,kt,Gt.data):z.texSubImage2D(z.TEXTURE_2D,_e,Be,gt,Ne,be,kt,zn,Gt);ve.pixelStorei(z.UNPACK_ROW_LENGTH,Jn),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Lr),ve.pixelStorei(z.UNPACK_SKIP_ROWS,kn),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Dc),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ue),ve.unbindTexture()},this.initRenderTarget=function(M){Je.get(M).__webglFramebuffer===void 0&&rt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?rt.setTextureCube(M,0):M.isData3DTexture?rt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?rt.setTexture2DArray(M,0):rt.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){F=0,U=0,q=null,ve.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var kl=matchMedia("(pointer: coarse)").matches,e0=navigator.userAgent,Cv=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone,Kp=/iPhone|iPod/.test(e0),Pv=/Android/.test(e0),z2=window!==window.top,js={panne:!1,ram:{},getItem(n){try{return localStorage.getItem(n)??this.ram[n]??null}catch{return this.ram[n]??null}},setItem(n,e){try{return localStorage.setItem(n,e),delete this.ram[n],this.panne=!1,!0}catch{return this.ram[n]=String(e),this.panne=!0,!1}},removeItem(n){delete this.ram[n];try{localStorage.removeItem(n)}catch{}},json(n){try{return JSON.parse(this.getItem(n))||null}catch{return null}}};async function lo(n,e){for(let t=0;;t++)try{let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} ${n}`);return await i[e]()}catch(i){if(t>=3)throw i;await new Promise(s=>setTimeout(s,700*2**t))}}if(kl){let n=()=>{var s;return(((s=window.visualViewport)==null?void 0:s.scale)||1)>1.02},e={passive:!1,capture:!0},t=0,i=null;addEventListener("touchstart",s=>{let r=s.changedTouches[0];i={x:r.clientX,y:r.clientY}},{passive:!0,capture:!0}),addEventListener("touchmove",s=>{s.touches.length>1&&s.cancelable&&!n()&&s.preventDefault()},e);for(let s of["gesturestart","gesturechange"])addEventListener(s,r=>{n()||r.preventDefault()},e);if(addEventListener("touchend",s=>{var l;let r=performance.now()-t<500,a=s.changedTouches[0],o=s.target;t=performance.now(),!(!r||!s.cancelable||n()||(l=o.closest)!=null&&l.call(o,"input, textarea"))&&(s.preventDefault(),i&&Math.hypot(a.clientX-i.x,a.clientY-i.y)<12&&document.elementFromPoint(a.clientX,a.clientY)===o&&o.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,clientX:a.clientX,clientY:a.clientY})))},e),!Pv&&window.visualViewport){let s=document.querySelector("meta[name=viewport]"),r=s==null?void 0:s.content,a=0;visualViewport.addEventListener("resize",()=>{!s||!n()||performance.now()-a<1500||(a=performance.now(),setTimeout(()=>{s.content="width=device-width, initial-scale=1, maximum-scale=1.01",setTimeout(()=>{s.content=r},80)},350))})}}kl&&addEventListener("touchstart",n=>{var t,i,s,r;let e=(t=n.touches[0])==null?void 0:t.clientX;n.cancelable&&(e<26||e>innerWidth-26)&&!((s=(i=n.target).closest)!=null&&s.call(i,"button, input, a, .tk"))&&((r=document.getElementById("start"))==null?void 0:r.style.display)==="none"&&n.preventDefault()},{passive:!1,capture:!0});function Iv(n){if(!kl)return;let e=()=>{try{history.pushState({jeu:1},"")}catch{}},t=!1;addEventListener("pointerup",()=>{t||(t=!0,e())},!0),addEventListener("popstate",()=>{t&&(n(),setTimeout(e,2500))})}var Rs=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);e===null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}return null},Kr=(Rs("garbadrome-affiche")&&(Rs("garbadrome-leger","1"),Rs("garbadrome-affiche",null)),Rs("garbadrome-leger")==="1"),Lv=()=>Rs("garbadrome-affiche","1"),Dv=()=>setTimeout(()=>Rs("garbadrome-affiche",null),2500);addEventListener("pagehide",()=>Rs("garbadrome-affiche",null));function Nv(n){let e=0,t=null;n.addEventListener("webglcontextlost",i=>{if(i.preventDefault(),Rs("garbadrome-leger","1"),is("image-coupee","Image coup\xE9e"),document.getElementById("charge")&&!Kr&&(Rs("garbadrome-affiche",null),Rs("garbadrome-leger")==="1")){location.reload();return}e=setTimeout(()=>{t=document.createElement("div"),t.id="coupee",t.innerHTML=`<b>Ton t\xE9l\xE9phone a coup\xE9 l'image.</b><span>Ferme les autres applis, puis relance le jeu.</span><button class="mb hi">Relancer</button>`,t.querySelector("button").onclick=()=>location.reload(),document.body.append(t)},2500)}),n.addEventListener("webglcontextrestored",()=>{clearTimeout(e),t==null||t.remove(),t=null})}var Rv=/FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat/i.test(e0),En={w:innerWidth||1,h:innerHeight||1};function Uv(n,e){var s;let t=()=>{(scrollX||scrollY)&&scrollTo(0,0);let r=n.clientWidth||innerWidth,a=n.clientHeight||innerHeight;!r||!a||r===En.w&&a===En.h||(En.w=r,En.h=a,e())},i=()=>{t();for(let r of[80,300,800,1600])setTimeout(t,r)};try{new ResizeObserver(t).observe(n)}catch{}for(let r of["resize","orientationchange","pageshow"])addEventListener(r,i);(s=window.visualViewport)==null||s.addEventListener("resize",i),i()}var Wh=n=>{var e;return(e=window.__charge)==null?void 0:e.avance(n)},Bv=()=>{var n;return(n=window.__charge)==null?void 0:n.fini()},Ov=n=>{var e;throw(e=window.__charge)==null||e.rate(),n},t0=()=>kl&&!Cv&&!z2&&!!document.documentElement.requestFullscreen,qh=()=>!!document.fullscreenElement;async function n0(){var n,e;if(!(!t0()||qh()))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await((e=(n=screen.orientation)==null?void 0:n.lock)==null?void 0:e.call(n,"landscape"))}catch{}}var Fv=()=>{var n;return(n=document.exitFullscreen)==null?void 0:n.call(document).catch(()=>{})},Qp=null,$h=n=>{Qp=n};addEventListener("pointerup",()=>{let n=Qp;Qp=null,n==null||n()},!0);var oo=null,Xh=[];addEventListener("beforeinstallprompt",n=>{n.preventDefault(),oo=n,Xh.forEach(e=>e())});addEventListener("appinstalled",()=>{oo=null,is("installe","Jeu install\xE9"),Xh.forEach(n=>n())});var zv=()=>!!oo,kv=n=>Xh.push(n);async function Hv(){if(!oo)return;let n=oo;oo=null,n.prompt(),await n.userChoice.catch(()=>{}),Xh.forEach(e=>e())}function Gv(){return Kp&&!Cv&&!Rv?`<p class="aide">Pour jouer en plein \xE9cran : touche Partager, puis \xAB Sur l'\xE9cran d'accueil \xBB.</p>`:Rv?Pv?`<a class="mb lien" target="_top" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome<small>Pour jouer en plein \xE9cran et garder ta partie</small></a>`:`<button class="mb" data-copier>Copier le lien<small>Puis colle-le tout en haut de ${Kp?"Safari":"ton navigateur"}</small></button>`:""}document.addEventListener("click",async n=>{var s,r;let e=(r=(s=n.target).closest)==null?void 0:r.call(s,"[data-copier]");if(!e)return;let t=new URL("./",location.href).href,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{let a=document.createElement("textarea");a.value=t,a.style.cssText="position:fixed;opacity:0",document.body.append(a),a.select();try{i=document.execCommand("copy")}catch{}a.remove()}e.innerHTML=i?`Lien copi\xE9<small>Ouvre ${Kp?"Safari":"ton navigateur"} et colle-le tout en haut</small>`:`<small>${t.replace("https://","")}</small>`});if(kl){let n=document.createElement("div");n.id="tourne",n.innerHTML='<svg viewBox="0 0 100 100"><rect x="33" y="19" width="34" height="62" rx="6"/><path d="M46 73h8"/></svg><b>Tourne ton t\xE9l\xE9phone</b><button class="mb hi" data-couche>Mon \xE9cran ne tourne pas</button><button data-debout>Jouer debout</button>',document.body.append(n),n.querySelector("[data-debout]").onclick=()=>document.body.classList.add("debout"),n.querySelector("[data-couche]").onclick=()=>{if(document.getElementById("start").style.display==="none"){document.body.classList.add("debout");return}is("couche","\xC9cran couch\xE9 par le jeu"),location.href="couche.html"}}function is(n,e){var t,i;try{(i=(t=window.goatcounter)==null?void 0:t.count)==null||i.call(t,{path:`garbadrome/${n}`,title:`Garbadrome : ${e}`,event:!0})}catch{}}function Vv(n){if(!document.documentElement.dataset.version||!("serviceWorker"in navigator))return;let e=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{e&&n()&&location.reload()}),navigator.serviceWorker.register("service-worker.js").catch(()=>{})}var Zh={};async function Wv(n){try{let[e,t]=await Promise.all([lo(`assets/models/${n}.json`,"json"),lo(`assets/models/${n}.bin`,"arrayBuffer")]),i=e.verts,s=0,r=(d,x)=>{let f=new d(t,s,x);return s+=x*d.BYTES_PER_ELEMENT,f},a=r(Float32Array,i*3),o=r(Float32Array,i*3),l=r(Uint8Array,i*4),u=r(Uint8Array,i*4),h=r(Uint8Array,i*4),p=r(Uint16Array,e.tris*3);Zh[n]={info:e,col:l,n:i,position:new Yt(a,3),normal:new Yt(o,3),skinIndex:new Yt(u,4),skinWeight:new Yt(h,4,!0),index:new Yt(p,1)}}catch{}}var Hl=n=>!!Zh[n],qv=new Oe({vertexColors:!0,roughness:.78});qv.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      if (m != 5) diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, k); }`)};var k2=new hn(.24,.24,1.75,8).translate(0,.88,0),H2=new Ei({visible:!1}),jh=new Set,Yh=new Pe,nt=(n,e,t,i,s,r,a,o,l,u=[1,1],h={})=>({nom:n,sexe:e,profil:t,peau:i,hair:s,cheveux:r,haut:a,bas:o,pieds:l,taille:u,...h}),G2=[nt("M. Kouadio","homme","boss",5912353,"ras",1709588,["chemise",15921902,6,10335448],["jean",2303535,0],[2759186,0],[1.16,1]),nt("M. Traor\xE9","homme","boss",4532762,"ras",7170662,["chemise",9418720,0],["jean",3817290,0],[1380623,0],[1.12,1.03]),nt("Mme K\xE9\xEFta","femme","boss",7226665,"chignon",1183244,["tshirt",16051680,0],["jean",1908518,0],[11741754,0],[1.08,1.04]),nt("Junior","homme","late",8213299,"locks",1774352,["tshirt",1052692,4,15319114],["jean",2765895,5,9347780],[16053492,7,16777215]),nt("Steph","homme","late",7226665,"casquette",12001067,["tshirt",16185078,4,12001067],["jean",1513501,0],[12001067,7,16777215],[.97,1.03]),nt("Oc\xE9ane","femme","late",8804666,"lisse",1380366,["tshirt",15968192,4,16777215],["jean",8363206,5,13228271],[16777215,7,15968192]),nt("Fabrice","homme","coule",4860954,"afro",1380366,["tshirt",9209207,0],["bermuda",6117962,0],[5917244,0],[.92,1.01]),nt("Zoumana","homme","coule",4138518,"ras",1051658,["tshirt",8011832,1,11049354],["jean",7042182,5,11121344],[3814703,0],[.93,.98]),nt("Yann","homme","normal",5978146,"degrade",1182987,["tshirt",15759898,2,1284693],["bermuda",16119285,0],[2039588,7,16777215]),nt("Ars\xE8ne","homme","normal",6963752,"degrade",1182987,["tshirt",2050698,1,15921906],["jean",3428476,5,8363206],[15263976,7,16777215]),nt("Ladji","homme","normal",4532762,"casquette",1447967,["tshirt",3116899,0],["bermuda",2764086,0],[2050698,7,16777215],[1.03,.97]),nt("Aya","femme","normal",5978146,"nattes",1839631,["tshirt",15910205,0],["jean",3824268,5,9416924],[16777215,7,16777215]),nt("Fatim","femme","normal",8015922,"foulard",2060152,["tshirt",15328474,0],["jean",2303535,0],[2060152,7,16777215]),nt("Mariam","femme","normal",4860954,"afro",1708302,["tshirt",8142752,1,15787766],["jean",6061488,5,11847910],[16110140,7,16777215]),nt("Gr\xE2ce","femme","coule",5978146,"chignon",1380366,["tshirt",10134394,0],["jean",7042182,5,11121344],[6969932,0],[.95,.98]),nt("Tantie Akissi","femme","normal",4860954,"foulard",13789470,["tshirt",13789470,3,1716078],["pagne",13789470,3,1716078],[3810328,0],[1.14,1]),nt("Isma\xEBl","homme","normal",15318946,"degrade",14267756,["tshirt",3108784,4,16777215],["jean",2765895,5,9347780],[16777215,7,16777215]),nt("Salom\xE9","femme","late",15582890,"nattes",14728564,["tshirt",2062954,0],["jean",15789282,0],[15319114,7,16777215]),nt("In\xE8s","femme","late",12090706,"lisse",3809042,["tshirt",1118484,0],["jean",6061488,5,12899564],[16777215,7,14707338],[.97,1.03]),nt("Nadia","femme","normal",12618336,"chignon",2364429,["tshirt",15261940,0],["pagne",8007562,3,15910205],[12092939,0],[.98,1.02]),nt("Kadi","femme","boss",6962982,"lisse",920330,["tshirt",13111342,0],["pagne",13111342,3,16175978],[13938487,0],[.98,1.05]),nt("Tantie Rose","femme","normal",5978146,"chignon",1380366,["tshirt",2062938,3,16116160],["pagne",2062938,3,16116160],[3810328,0],[1.08,1],{rond:1.32}),nt("Mama Bintou","femme","boss",8015152,"foulard",14263584,["tshirt",2768778,3,15910205],["pagne",2768778,3,15910205],[2759186,0],[1.1,.98],{rond:1.42}),nt("Bijou","femme","normal",11039050,"afro",2758160,["tshirt",15895216,0],["jean",2042436,5,7310008],[16777215,7,16777215],[1.05,1],{rond:1.26}),nt("Tonton Bl\xE9","homme","normal",4860954,"ras",5591114,["chemise",15910205,6,11879722],["jean",2764086,0],[2759186,0],[1.08,.98],{rond:1.34}),nt("Kelly","femme","late",9066038,"lisse",1182987,["tshirt",16184300,0],["pagne",1006154,0],[13938487,0],[.96,1.05],{allure:"mannequin"}),nt("Assetou","femme","normal",4006933,"nattes",985866,["tshirt",15229482,0],["pagne",15918792,3,11876127],[8014364,0],[.96,1.04],{allure:"mannequin"}),nt("Ma\xEBva","femme","late",11104575,"afro",2889488,["tshirt",1711138,0],["jean",14275784,0],[12726074,0],[.97,1.04],{allure:"mannequin"}),nt("C\xE9dric","homme","late",4860954,"degrade",920330,["chemise",1316637,0],["jean",13616818,0],[5911580,0],[1.04,1.04]),nt("Didier","homme","normal",4138518,"ras",920330,["chemise",16052714,0],["jean",2568778,5,7308974],[9067058,0],[1.05,1.05],{allure:"late"}),nt("Lo\xEFc","homme","late",10118208,"locks",2758416,["chemise",8362630,0],["bermuda",15130574,0],[16053492,7,16777215],[1,1.05]),nt("Prisca","femme","normal",7226665,"chignon",1183244,["tshirt",14542574,0],["jean",1844272,0],[1380623,0],[.97,1.02],{allure:"presse"}),nt("Hamed","homme","normal",5912353,"degrade",1182987,["chemise",13096934,6,6258598],["jean",2040876,0],[1380623,0],[.98,1],{allure:"presse"}),nt("Le Vieux Sory","homme","normal",4138518,"ras",12170411,["chemise",15327951,0],["jean",9141602,0],[5917242,0],[.98,.95],{allure:"vieux"}),nt("Wilfried","homme","normal",6963752,"degrade",1182987,["tshirt",4869975,0],["jean",3820131,5,9414344],[16053492,7,16777215],[.96,1],{allure:"tel"})],$v=nt("Gina la Gourmande","femme","late",10118208,"lisse",3806992,["tshirt",14892634,0],["jean",15921126,0],[16777215,7,14892634],[.97,1.05],{allure:"mannequin"}),ii={apprenti:nt("Apprenti","homme","",4860954,"degrade",1182987,["tshirt",14168874,0],["bermuda",2764086,0],[2039588,7,16777215],[.94,.97],{tablier:[15327954,8,8014364]}),salle:nt("Aide","homme","",5978146,"degrade",1182987,["tshirt",2062922,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{tablier:[2109518,0]}),plonge:nt("Plongeuse","femme","",4860954,"foulard",2781120,["tshirt",15910205,0],["pagne",2781120,3,16777215],[3810328,0],[1.06,1]),chercheur:nt("Chercheur","homme","",5978146,"ras",1051658,["tshirt",2779786,0],["jean",3820131,5,9414344],[3814703,0]),pousseur:nt("Pousseur","homme","",4138518,"casquette",2775706,["tshirt",14715434,0],["bermuda",4868674,0],[3814703,0],[1.05,1]),motard:nt("Motard","homme","",5978146,"casquette",1579036,["tshirt",15921906,0],["jean",2303535,0],[2763306,7,16777215]),livreur:nt("Livreur","homme","",4860954,"casquette",3112262,["tshirt",3112262,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{allure:"presse"}),ambulante:nt("Ambulante","femme","",4532762,"foulard",14721072,["tshirt",3832496,0],["pagne",14721072,3,6955032],[3810328,0],[.98,1.02],{allure:"tete"}),chauffeur:nt("Chauffeur","homme","",4138518,"casquette",1447967,["chemise",15330543,0],["jean",1447967,0],[1052688,0],[1.02,1]),coach:nt("Le Vieux Issa","homme","",4860954,"ras",13223098,["chemise",4157272,0],["jean",3817286,0],[3810328,0],[1.04,1],{allure:"vieux"}),vendeuse:nt("Vendeuse","femme","",5978146,"foulard",12726106,["tshirt",16117730,0],["pagne",2062938,3,15910205],[3810328,0],[1.08,1])},s0={normal:{v:1.25,pas:.45,cad:8,han:.05,ep:.05,bras:.55,pli:.02,saut:.018},boss:{v:1,pas:.4,cad:6.4,han:.03,ep:.1,bras:.42,pli:-.09,saut:.012,tete:-.1,ecart:.05},late:{v:1.12,pas:.44,cad:6.8,han:.06,ep:.16,bras:.75,pli:-.03,saut:.045,boite:.09,tete:-.06},mannequin:{v:1.18,pas:.47,cad:7.2,han:.15,ep:.09,bras:.48,pli:-.06,saut:.015,tete:-.08,croise:.07},coule:{v:.95,pas:.27,cad:6.6,han:.03,ep:.04,bras:.25,pli:.17,saut:.006,tete:.17},ronde:{v:.98,pas:.3,cad:6.8,han:.13,ep:.12,bras:.4,pli:-.02,saut:.012,ecart:.09,bras2:.16},presse:{v:1.75,pas:.55,cad:10.5,han:.05,ep:.07,bras:.95,pli:.09,saut:.026},vieux:{v:.8,pas:.25,cad:5.8,han:.03,ep:.03,bras:.18,pli:.24,saut:.006,tete:.1},tel:{v:1,pas:.36,cad:7,han:.05,ep:.04,bras:.5,pli:.05,saut:.014,tete:.32,main:"tel"},tete:{v:.92,pas:.33,cad:6.8,han:.14,ep:.02,bras:.35,pli:-.05,saut:.004,tete:-.02,main:"bassine"}},V2=n=>s0[(n==null?void 0:n.allure)||(n!=null&&n.rond?"ronde":{boss:"boss",late:(n==null?void 0:n.sexe)==="femme"?"mannequin":"late",coule:"coule"}[n==null?void 0:n.profil])||"normal"],W2=n=>{for(let e of jh)if(e.who===n&&e.off===0)return!0;return!1};function xr(n=()=>!0){let e=G2.filter(s=>Hl(s.sexe)&&n(s)),t=e.filter(s=>!W2(s)),i=t.length?t:e;return i[Math.floor(Math.random()*i.length)]}var i0=new Map;function q2(n){var T,A,E;if(i0.has(n))return i0.get(n);let e=Zh[n.sexe],t=new Set(["corps",n.haut[0],n.bas[0],"baskets",n.hair]);n.bas[0]==="bermuda"&&t.add("mollets"),n.tablier&&t.add("tablier");let i=new Int32Array(e.n).fill(-1),s=[],r=[];for(let v of e.info.parts)if(t.has(v.name))for(let S=v.start;S<v.start+v.count;S++){let C=e.index.array[S];i[C]<0&&(i[C]=s.length,s.push(C)),r.push(i[C])}let a=v=>(Yh.set(v),[Yh.r,Yh.g,Yh.b]),o=[n.peau,n.haut[1],n.bas[1],n.pieds[0],n.cheveux,15723236,n.cheveux,((T=n.tablier)==null?void 0:T[0])||0].map(a),l=[0,n.haut[2]||0,n.bas[2]||0,n.pieds[1]||0,0,0,0,((A=n.tablier)==null?void 0:A[1])||0],u=[0,n.haut[3]||0,n.bas[3]||0,n.pieds[2]||0,0,0,0,((E=n.tablier)==null?void 0:E[2])||0].map(a),h=s.length,p=new Float32Array(h*3),d=new Float32Array(h*3),x=new Uint16Array(h*3),f=new Uint16Array(h*3),y=new Float32Array(h),m=new Uint8Array(h*4),g=new Uint8Array(h*4);s.forEach((v,S)=>{let C=e.col[v*4+3];y[S]=l[C];let R=e.position.array[v*3+1],I=C===0&&Math.abs(e.position.array[v*3])<.21&&R>.6&&R<(n.sexe==="homme"?1.36:1.2)?.02:C===2&&R>(n.sexe==="homme"?.9:.86)?.022:0;for(let D=0;D<3;D++)p[S*3+D]=e.position.array[v*3+D]-e.normal.array[v*3+D]*I,d[S*3+D]=e.normal.array[v*3+D],x[S*3+D]=o[C][D]*(e.col[v*4+D]/255)*65535,f[S*3+D]=u[C][D]*65535;for(let D=0;D<4;D++)m[S*4+D]=e.skinIndex.array[v*4+D],g[S*4+D]=e.skinWeight.array[v*4+D]});let _=new rn,w=(v,S,C,R)=>_.setAttribute(v,new Yt(S,C,R));return w("position",p,3),w("normal",d,3),w("color",x,3,!0),w("col2",f,3,!0),w("pat",y,1),w("skinIndex",m,4),w("skinWeight",g,4,!0),_.setIndex(r),i0.set(n,_),_}function Xv(n){let e=Zh[n.sexe],t=new ze,i=new fl(q2(n),qv),s={},r=e.info.bones.map(y=>{let m=new $a;return m.name=y.name,s[y.name]=m,m});e.info.bones.forEach((y,m)=>{let g=y.parent>=0?e.info.bones[y.parent].pos:[0,0,0];r[m].position.set(y.pos[0]-g[0],y.pos[1]-g[1],y.pos[2]-g[2]),(y.parent>=0?r[y.parent]:i).add(r[m])}),i.updateMatrixWorld(!0),i.bind(new pl(r)),i.castShadow=!0,i.raycast=()=>{},i.boundingSphere=new ti(new L(0,.9,0),1.3);let a=new Pt,o=new Pt,l=new Pt,u=new Pt;t.add(a,o,i,l,u,new ce(k2,H2));let[h,p]=n.taille;i.scale.set(h,p*(n.sexe==="femme"?1.05:1),h);let d=n.rond||1,x=(n.sexe==="femme"?.88:.95)/Math.sqrt(h);if(d>1){let y=1+(d-1)*1;s.pelvis.scale.set(y,1,y*1.03);for(let m of["L","R"])s["arm."+m].scale.set(1.12/y,1,1.12/y),s["thigh."+m].scale.set((1+(d-1)*.75)/y,1,(1+(d-1)*.75)/y)}s.head.scale.set(x*Math.min(1.08,d)/d,x,x*Math.min(1.08,d)/(d*1.03)),t.userData.legs=[a,o];let f={g:t,mesh:i,B:s,who:n,legR:a,legL:o,armR:l,armL:u,A:V2(n),t:Math.random()*10,sit:0,off:0};return t.userData.char=f,t.userData.who=n,jh.add(f),Yv(f,0),t}var ss=(n,e,t)=>n+(e-n)*t,$2=new Oe({color:1316378,roughness:.2,emissive:10470632,emissiveIntensity:0});function X2(n){if(n.tel)return n.tel;let e=new ce(new dt(.072,.145,.01),$2);return e.position.set(-.03,-.3,.06),e.rotation.x=.5,n.B["fore.R"].add(e),n.tel=e}function Yv(n,e){let{B:t}=n,i=n.A,s=n.g.userData;n.t+=e,n.sit=ss(n.sit,n.g.position.y<-.2||s.sit?1:0,e?Math.min(1,e*8):1);let r=n.legR.rotation.x,a=n.marche=ss(n.marche||0,Math.min(1,(Math.abs(r)+Math.abs(n.legL.rotation.x))/.25),e?Math.min(1,e*7):1)*(1-n.sit),o=i.pas?Math.max(-1,Math.min(1,r/i.pas)):0,l=n.han=ss(n.han||0,o,e?Math.min(1,e*14):1);n.idle=(n.idle||Math.random()*6)+e;let u=(1-a)*(1-n.sit),h=Math.sin(n.idle*.45+n.g.id)*u;(n.geste||0)<=0&&e&&u>.8&&!n.armR.rotation.x&&Math.random()<e*.09&&(n.geste=2.6+Math.random()*3,n.type=i.main==="tel"?"tel":["tel","hanche","nuque","hanche"][Math.floor(Math.random()*4)]),n.geste>0&&(n.geste-=e),a>.3&&i.main!=="tel"&&(n.geste=0);let p=n.tenir=ss(n.tenir||0,n.geste>.3&&!n.armR.rotation.x?1:0,e?Math.min(1,e*5):1),d=n.type==="tel"&&p>.4||i.main==="tel"&&!n.armR.rotation.x&&n.sit<.5;d?X2(n).visible=!0:n.tel&&(n.tel.visible=!1);for(let[_,w,T,A]of[["R",n.legR,n.armR,1],["L",n.legL,n.armL,-1]]){let E=w.rotation.x*(1-n.sit);t["thigh."+_].rotation.x=ss(E,-1.45,n.sit),t["thigh."+_].rotation.z=((i.ecart||0)*-A+(i.croise||0)*A*a)*(1-n.sit)-h*.05,t["shin."+_].rotation.x=ss(Math.max(0,E)*.9+Math.abs(E)*.25+Math.max(0,h*-A)*.22,1.45,n.sit);let v=T.rotation.x,S=-.18,C=0,R=.27+(i.bras2||0);if(Math.abs(v)>2)v=v-Math.PI-2.75,S=-.25,R=.12;else if(v!==0)S=s.coude??-1.35-v*.4;else if(v=-E*i.bras,S=-.18-a*.16,n.sit>.5&&(v=-.45,S=-.9),i.main==="bassine"&&_==="L")v=-2.75,S=-.55,R=.1;else if(_==="R"&&i.main==="tel"&&n.sit<.5)v=-.62,S=-1.45;else if(_==="R"&&p>.01){let I=n.type==="tel"?[-.62,-1.45,.22]:n.type==="nuque"?[-2.5,-1.5,.05]:[.28,-1.15,.62];v=ss(v,I[0],p),S=ss(S,I[1],p),R=ss(R,I[2],p)}t["arm."+_].rotation.set(v,C,A*R),t["fore."+_].rotation.x=S}let x=n.rit=Math.max(0,(n.rit||0)-e),f=s.parle>0?(s.parle-=e,1):0;t.pelvis&&(n.py??=t.pelvis.position.y,t.pelvis.position.y=n.py+(Math.abs(l)*-i.saut+i.saut*.5)*a,t.pelvis.rotation.set(0,-l*.12*a,l*i.han*a+h*.05+(i.boite||0)*Math.max(0,l)*a)),t.spine.rotation.set(.02+i.pli*(1-n.sit)+Math.sin(n.t*1.6)*.012+n.sit*.12+(x>0?Math.abs(Math.sin(n.t*13))*.09:0)+(n.pli=ss(n.pli||0,n.armR.rotation.x&&s.penche||0,e?Math.min(1,e*6):1)),l*i.ep*a*1.4,-l*i.han*a*1.25-h*.04);let y=d?.34:0,m=s.regarde,g=Math.sin(n.t*.43)*.22*(1-y*2);if(m){let _=Math.atan2(m.x-n.g.position.x,m.z-n.g.position.z)-n.g.rotation.y;_=Math.atan2(Math.sin(_),Math.cos(_)),g=Math.max(-.95,Math.min(.95,_))}n.ry=ss(n.ry||0,g,e?Math.min(1,e*5):1),t.head.rotation.set((i.tete||0)*(1-n.sit)-i.pli*.6+Math.sin(n.t*.7)*.05+y+(f?Math.sin(n.t*9)*.05:0)-(x>0?.18:0),n.ry,f?Math.sin(n.t*5)*.05:0)}var Jh=(n,e=1.8)=>{let t=n==null?void 0:n.userData.char;t&&(t.rit=e)};function jv(n,e){for(let t of jh){let i=t.g;for(;i.parent;)i=i.parent;if(i!==e){t.off+=n,t.off>5&&(t.mesh.skeleton.dispose(),jh.delete(t));continue}t.off=0,Yv(t,n)}}var Gl={},Zv=new Set;async function o0(n,e=!1){try{let[t,i]=await Promise.all([lo(`assets/models/${n}.json`,"json"),lo(`assets/models/${n}.bin`,"arrayBuffer")]),s=new Float32Array(i,0,t.verts*3),r=new Int8Array(i,t.verts*12,t.verts*4),a=new Uint16Array(i,t.verts*16,t.idx);if(e)for(let o of t.parts)Zv.add(o.model),Gl[o.model]=[];for(let o of t.parts){if(!e&&Zv.has(o.model))continue;let l=new rn;l.setAttribute("position",new Yt(s.slice(o.v0*3,(o.v0+o.vn)*3),3)),l.setAttribute("normal",new Yt(r.slice(o.v0*4,(o.v0+o.vn)*4),4,!0)),l.setIndex(new Yt(a.slice(o.start,o.start+o.count),1)),(Gl[o.model]||=[]).push({piece:o.piece,geo:l})}}catch{}}var wt=n=>!!Gl[n],rs=(n,e)=>{var t,i;return(i=(t=Gl[n])==null?void 0:t.find(s=>!e||s.piece===e))==null?void 0:i.geo};function co(n,e,t=!0){let i=new ze;for(let s of Gl[n]){let r=new ce(s.geo,e[s.piece]||e.default);r.castShadow=t,r.receiveShadow=t,i.add(r)}return i}var Y2=`float hh(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float nn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function Re(n,e,t){let i=new Oe(n);return i.onBeforeCompile=s=>{t&&Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; float rugo = 1.0;
${t?Object.keys(t).map(r=>`uniform float ${r};`).join(" "):""}
${Y2}`).replace("#include <color_fragment>",`#include <color_fragment>
{ ${e} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rugo, 0.05, 1.0);`)},i.customProgramCacheKey=()=>e,i}var Vl=n=>Re({color:n,roughness:.9,side:vt},`
  float a = nn(vB*7.0), b = nn(vB*19.0); diffuseColor.rgb *= 0.55 + 0.55*a + 0.35*step(0.55,b);
  float bord = abs(dot(normalize(vNormal), normalize(vViewPosition))); if (bord < 0.42 && nn(vB*11.0) > 0.25 + bord*1.6) discard;`),Jv=Re({color:7033144,roughness:1},"diffuseColor.rgb *= 0.65 + 0.6*nn(vB*vec3(22.0,5.0,22.0));"),Kh=Re({color:16777215,roughness:.6},"float r = length(vB.xy); diffuseColor.rgb = r > 0.21 ? vec3(0.018) : mix(vec3(0.05), vec3(0.62), step(0.055, abs(vB.z)));"),j2=new Oe({color:1054749,roughness:.08,metalness:.4}),l0={value:0},Z2=Re({color:16777215,roughness:.2},"diffuseColor.rgb = vB.x > 0.0 ? vec3(0.95,0.95,0.88) : vec3(0.55,0.02,0.02); totalEmissiveRadiance += diffuseColor.rgb * uNuit * 2.2;",{uNuit:l0}),r0=new Map;function J2(n,e){let t=`${n}-${e}`;if(!r0.has(t)){let i=new Pe(e||0);r0.set(t,Re({color:n,roughness:.32,metalness:.15},`if (vB.y < 0.36) diffuseColor.rgb = vec3(0.03);${e?` else if (abs(vB.y-1.06) < 0.13) diffuseColor.rgb = vec3(${i.r.toFixed(3)},${i.g.toFixed(3)},${i.b.toFixed(3)});`:""}`))}return r0.get(t)}var K2={Citadine:[-1.18,1.2,.72,.32],SUV:[-1.42,1.45,.81,.39],Gbaka:[-1.65,1.75,.78,.36]};function Wl(n,e,t){let i=co(n,{caisse:J2(e,t),verre:j2,phares:Z2}),[s,r,a,o]=K2[n],l=rs("Roue");i.userData.roues=[];for(let u of[s,r])for(let h of[1,-1]){let p=new ce(l,Kh);p.scale.setScalar(o/.32),p.position.set(u,o,a*h),i.add(p),i.userData.roues.push(p)}return i}function Kv(n){let e=co("Moto",{caisse:Re({color:n,roughness:.4,metalness:.2},"if (vB.x < 0.02 && vB.y > 0.76) diffuseColor.rgb = vec3(0.02); else if (vB.y < 0.55 || vB.x > 0.42) diffuseColor.rgb = vec3(0.07);")});e.userData.roues=[];for(let t of[-.62,.68]){let i=new ce(rs("Roue"),Kh);i.scale.set(.95,.95,.42),i.position.set(t,.3,0),i.castShadow=!0,e.add(i),e.userData.roues.push(i)}return e}var a0=new Map;function et(n,e,t,i){let s=rs(e);if(!s)return n;if(!t){n.geometry.computeBoundingBox();let a=n.geometry.boundingBox;t=[a.max.x-a.min.x,a.max.y-a.min.y,a.max.z-a.min.z,a.min.y]}let r=e+t.map(a=>a.toFixed(3)).join();if(!a0.has(r)){s.computeBoundingBox();let a=s.boundingBox,o=s.clone(),l=a.getSize(new L),u=a.getCenter(new L);o.translate(-u.x,-a.min.y,-u.z).scale(t[0]/l.x,t[1]/l.y,t[2]/l.z).translate(0,t[3],0),a0.set(r,o)}return n.geometry=a0.get(r),i&&(n.material=i),n}var di=Re({color:10119738,roughness:.85},"float g = nn(vec3(vB.x*3.0, vB.y*30.0, vB.z*45.0)); diffuseColor.rgb *= 0.62 + 0.55*g; diffuseColor.rgb *= 0.85 + 0.3*nn(vec3(1.0, floor(vB.z*7.15), 3.0));"),_I=Re({color:16777215,roughness:.55},"float a = nn(vB*55.0), b = nn(vB*160.0); diffuseColor.rgb = mix(vec3(0.20,0.07,0.02), vec3(0.56,0.25,0.06), smoothstep(0.25,0.75,a*0.7+b*0.4)); if (vB.z < -0.030) diffuseColor.rgb *= 0.35;"),Qv=Re({color:9277588,roughness:.35,metalness:.75},"diffuseColor.rgb *= mix(0.12, 1.0, smoothstep(-0.10, 0.06, vB.y + 0.05*nn(vB*14.0)));"),ql=Re({color:15852472,roughness:1},"float a = nn(vB*150.0); diffuseColor.rgb *= 0.78 + 0.32*a;"),c0=Re({color:15776030,roughness:.45},"if (vB.y > 0.165 && vB.x > 0.03) diffuseColor.rgb = vec3(0.6,0.04,0.03);");var u0={value:0},h0=n=>new Oe({color:16777215,transparent:!0,opacity:.24,roughness:.1,depthWrite:!1,...n}),Q2=h0(),d0=Re({color:16777215,roughness:.5},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.028,0.016,0.010), vec3(0.17,0.065,0.022), smoothstep(0.45,0.85,a*0.7+b*0.4));
  vec3 chair = mix(vec3(0.24,0.085,0.022), vec3(0.62,0.30,0.095), smoothstep(0.2,0.8,a*0.55+b*0.5)); chair *= 0.75 + 0.25*sin(r*420.0);
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r));`),uo=Re({color:16777215,roughness:.25,metalness:.1},`float a = nn(vB*40.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.62,0.67,0.70), vec3(0.055,0.09,0.15), smoothstep(-0.02,0.02,vB.y+0.01*a));
  vec3 chair = mix(vec3(0.30,0.035,0.035), vec3(0.55,0.12,0.10), a); 
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.050,0.057,abs(vB.x)) * smoothstep(0.050,0.044,r));`),ew=Re({color:16777215,roughness:.24,metalness:.18},`float a = nn(vB*55.0), b = nn(vB*vec3(12.0,70.0,70.0)), t = clamp((vB.x+0.2)/0.36, 0.0, 1.0), h = 0.049*pow(sin(3.14159*pow(t,0.62)),0.72)+0.004;
  float y = vB.y/h, dos = smoothstep(0.10, 0.46, y + 0.16*(b-0.5) + 0.10*sin(vB.x*34.0));
  vec3 c = mix(vec3(0.66,0.70,0.73)*(0.86+0.26*b), vec3(0.030,0.052,0.105)*(0.8+0.6*a), dos);
  float raie = smoothstep(0.30,0.12,abs(fract(y*3.4+0.15)-0.5)) * smoothstep(-0.92,-0.80,y) * smoothstep(0.10,-0.02,y) * smoothstep(-0.085,-0.045,vB.x) * smoothstep(0.150,0.115,vB.x);
  c = mix(c, vec3(0.06,0.085,0.13), 0.78*raie);
  float ouie = abs(vB.x - (-0.1010 - 15.0*(vB.y+0.005)*(vB.y+0.005))); c *= 1.0 - 0.55*smoothstep(0.0032,0.0008,ouie)*step(abs(vB.y+0.002),0.036);
  float o = length(vB.xy - vec2(-0.1665,0.0085)); c = mix(c, vec3(0.80,0.78,0.66), smoothstep(0.0098,0.0086,o)); c = mix(c, vec3(0.012), smoothstep(0.0062,0.0052,o));
  float nag = max(smoothstep(0.163,0.170,vB.x), step(0.030,abs(vB.z))*step(vB.x,-0.045)*step(-0.105,vB.x)*step(abs(vB.y+0.010),0.012)); nag = max(nag, smoothstep(1.06,1.16,abs(y))*smoothstep(-0.11,-0.09,vB.x)); c = mix(c, vec3(0.075,0.085,0.10)*(0.8+0.5*a), nag);
  diffuseColor.rgb = c;`),ry=(n,e)=>Re({color:16777215,roughness:.6},`float an = atan(vB.z, vB.x)*0.16; vec2 q = vec2(an + vB.y, an - vB.y) * 62.0; vec2 l = abs(fract(q)-0.5);
  ${n} float haut = smoothstep(0.30, 0.36, vB.y + 0.2);
  diffuseColor.rgb = mix(c, vec3(0.045,0.012,0.008), haut*0.75);
  if (max(l.x,l.y) > 0.38) diffuseColor.rgb = ${e};`),tw=ry("float a = nn(vB*26.0), b = nn(vec3(vB.x*90.0,vB.y*22.0,vB.z*90.0)); vec3 c = mix(vec3(0.30,0.085,0.018), vec3(0.78,0.36,0.085), a*0.75+b*0.3);","vec3(0.80,0.075,0.02)"),nw=ry("float a = nn(vB*vec3(60.0,40.0,60.0)), b = nn(vB*30.0+7.0); vec3 c = b > 0.62 ? vec3(0.09,0.30,0.03) : mix(vec3(0.40,0.012,0.008), vec3(0.85,0.07,0.015), a);","vec3(0.06,0.32,0.09)"),f0=Re({color:16777215,roughness:.4},"float a = nn(vec3(vB.x*120.0,vB.y*14.0,vB.z*120.0)); diffuseColor.rgb = mix(vec3(0.42,0.14,0.03), vec3(0.85,0.45,0.13), a); if (vB.y > 0.04) diffuseColor.rgb = vec3(0.50,0.33,0.14);"),p0=Re({color:16777215,roughness:.22},"float a = nn(vB*30.0); diffuseColor.rgb = mix(vec3(0.62,0.018,0.008), vec3(0.86,0.10,0.015), a); float r = length(vB.xz), t = atan(vB.z,vB.x); if (vB.y > 0.02 && r < 0.012+0.013*abs(sin(t*2.5))) diffuseColor.rgb = vec3(0.07,0.24,0.03);"),m0=Re({color:16777215,roughness:.25},"diffuseColor.rgb = vB.x < -0.036 ? vec3(0.09,0.28,0.03) : vec3(0.76,0.03,0.01);"),iw=Re({color:16777215,roughness:.95},`float a = nn(vB*9.0), b = nn(vB*70.0); vec3 c = vec3(0.50,0.31,0.155) * (0.8 + 0.25*b); c *= 0.94 + 0.06*step(0.5, fract(vB.y*95.0));
  float eau = smoothstep(0.02, -0.05, vB.y - 0.13*a + 0.045); diffuseColor.rgb = mix(c, c*vec3(0.36,0.33,0.32), eau);
  if (vB.z > 0.12 && abs(vB.x) < 0.10 && abs(vB.y-0.035) < 0.020) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.14,0.32), 0.7*step(0.35, nn(vB*vec3(110.0,30.0,1.0))));`),ay=Re({color:16777215,roughness:.3,metalness:.62,side:vt},`
  vec2 q = vB.xz - vec2(-0.196, 0.0); float r = length(q), i = floor(r/0.0155), rr = max(0.0001,(i+0.5)*0.0155), n = max(1.0, floor(6.2832*rr/0.0165)), c = fract(atan(q.y,q.x)/6.2832*n + 0.5*mod(i,2.0)) - 0.5;
  float d = length(vec2(c*6.2832*rr/n, r-rr)), z = step(r,0.076)*step(0.004,r); if (z > 0.5 && d < 0.0043) discard;
  float br = nn(vec3(vB.x*30.0,vB.z*900.0,vB.y*300.0)); vec3 col = vec3(0.66,0.67,0.69)*(0.82+0.26*br)*(1.0-0.35*z*(1.0-smoothstep(0.0043,0.0060,d)));
  col = mix(col, vec3(0.52,0.30,0.07), 0.55*step(r,0.09)*smoothstep(0.35,0.75,nn(vB*60.0))); col *= 1.0 - 0.35*smoothstep(-0.12,-0.06,vB.x)*smoothstep(0.06,-0.02,vB.x); diffuseColor.rgb = col;`),as=n=>new Oe({color:n,roughness:.38,side:vt}),sw=Re({color:16777215,roughness:1},"float a = nn(vB*170.0); diffuseColor.rgb = (vB.y > 0.006 ? vec3(0.06,0.32,0.08) : vec3(0.95,0.68,0.06)) * (0.62 + 0.5*a);"),rw=Re({color:16777215,roughness:1},"float a = nn(vB*30.0); vec2 q = fract(vB.xz*26.0); diffuseColor.rgb = mix(vec3(0.74,0.72,0.66), vec3(0.62,0.07,0.06), 0.8*step(0.80, max(q.x,q.y))) * (0.72 + 0.4*a);"),aw=Re({color:16777215,roughness:1},"float a = nn(vec3(vB.x*150.0,vB.y*9.0,vB.z*150.0)); diffuseColor.rgb = mix(vec3(0.30,0.17,0.05), vec3(0.78,0.56,0.22), a); if (vB.y > 0.06 && vB.y < 0.11) diffuseColor.rgb = vec3(0.55,0.03,0.03);"),oy=Re({color:16777215,roughness:.9},"float r = length(vB.xz), a = nn(vB*30.0); vec3 c = mix(vec3(0.40,0.21,0.085), vec3(0.66,0.42,0.20), 0.5+0.5*sin(r*190.0+a*3.0)); diffuseColor.rgb = vB.y > 0.05 ? mix(c, vec3(0.33,0.045,0.03), 0.6*smoothstep(0.55,0.8,nn(vB*17.0))) : c*0.55;"),ow=Re({color:16777215,roughness:.25,metalness:.55},"diffuseColor.rgb = vB.x < -0.075 ? vec3(0.05,0.03,0.02) : vec3(0.72,0.74,0.76) * (0.85+0.2*nn(vB*60.0));"),td=Re({color:16183522,roughness:1},"diffuseColor.rgb *= 0.86 + 0.16*nn(vB*90.0);"),jt=(n,e,t)=>{let i=et(new ce(new dt(.1,.1,.1),t),n,e,t);return i.castShadow=i.receiveShadow=!0,i};function g0(n,e,t,i=1){let s=new ze;if(!wt(n))return s;let r=new ci(rs(n),e,t.length),a=new Pt;return t.forEach(([o,l,u],h)=>{a.position.set(o,l,u),a.rotation.set(Math.sin(h*7)*.9,h*2.4,Math.cos(h*5)*.9),a.scale.setScalar(i*(.9+.2*Math.abs(Math.sin(h*3)))),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!0,r.frustumCulled=!1,s.add(r),s}function ly(){let n=new ze;return n.add(jt("Boudin",[.6,.255,.255,-.13],ql),jt("Boudin",[.64,.275,.275,-.14],Q2)),n}function cy(){let n=new ze;return n.add(jt("Filet",[.36,.38,.29,-.19],tw),g0("Oignon",f0,[[-.06,.17,.02],[.03,.185,-.03],[.09,.17,.03],[0,.18,.05]],.85)),n}function uy(){let n=new ze;return n.add(jt("Filet",[.26,.29,.21,-.145],nw),g0("Piment",m0,[[-.04,.14,.01],[.03,.145,-.02],[.06,.14,.03],[0,.15,.03],[-.02,.145,-.03]],.8)),n}function hy(){let n=new ze,e=[];for(let t=0;t<16;t++){let i=Math.floor(t/6),s=t*1.05+i*.5,r=[.085,.105,.075][i];e.push(t%6===5?[0,-.1+i*.065,0]:[Math.cos(s)*r,-.105+i*.065,Math.sin(s)*r*.85])}return n.add(g0("Tomate",p0,e),jt("Sachet",[.38,.32,.34,-.16],h0({side:vt,opacity:.26}))),n}function dy(){let n=new ze;return n.add(jt("Carton",[.46,.21,.34,-.105],iw)),[[-.006,.026,-.084,0,1.12],[.006,.036,-.028,Math.PI,1],[-.004,.03,.034,.03,1.08],[.008,.036,.086,Math.PI+.03,1.05]].forEach(([e,t,i,s,r])=>{let a=x0();a.position.set(e,t,i),a.rotation.set(r,s,0,"YXZ"),a.scale.setScalar(.95),n.add(a)}),n}var x0=()=>{let n=jt("Thon_Entier",[.405,.135,.08,-.0675],ew);return n.name="thon",n},nd=(n,e)=>n.children.filter(t=>t.name==="thon").forEach((t,i)=>{t.visible=i<e});function v0(){let n=new ze,e=jt("Balai_Manche",[.03,1.15,.03,.24],di),t=jt("Balai_Tete",[.34,.3,.1,0],aw);return n.add(e,t),n}var Yl=()=>jt("Eponge",[.13,.045,.085,-.022],sw),y0=()=>jt("Torchon",[.26,.055,.2,0],rw),id=()=>jt("Couteau",[.36,.05,.022,-.025],ow);function fy(){let n={uCuit:{value:0}},e=Re({color:16777215,roughness:.42},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
    float chair = smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r);
    vec3 cru = mix(vec3(0.60,0.60,0.58), vec3(0.62,0.26,0.20), chair) ; cru = mix(cru, vec3(0.86,0.82,0.74), 0.55*a);
    vec3 dore = mix(vec3(0.42,0.20,0.05), vec3(0.86,0.52,0.16), a*0.6+b*0.4);
    vec3 noir = mix(mix(vec3(0.03,0.016,0.010), vec3(0.17,0.065,0.022), a), mix(vec3(0.24,0.085,0.022), vec3(0.58,0.27,0.08), a), chair);
    float k = uCuit + (a-0.5)*0.25; diffuseColor.rgb = mix(mix(cru, dore, smoothstep(0.05,0.6,k)), noir, smoothstep(0.65,1.15,k));`,n);return e.customProgramCacheKey=()=>"cuisson",e.userData.cuit=n.uCuit,e}var ey=[15984367,14168090,15323106,14827551,16248806,13182991,12063764,4165418];function sd(n,e,t,i=1,s=1){let r=new ze;if(!wt("De"))return r;let a=new ci(rs("De"),new Oe({roughness:.32}),n),o=new Pt,l=new Pe;for(let u=0;u<n;u++){let h=Math.sin((u+i)*12.9898)*43758.5453,p=h-Math.floor(h),d=u*2.4+i,x=e*Math.sqrt((u+.5)/n);o.position.set(Math.cos(d)*x,t*(1-(x/e)**2)*(.55+.45*p),Math.sin(d)*x),o.rotation.set(p*6,u*1.7,p*3),o.scale.setScalar(s*(.75+p*.5)),o.updateMatrix(),a.setMatrixAt(u,o.matrix),a.setColorAt(u,l.set(ey[u%ey.length]))}return a.castShadow=!0,a.frustumCulled=!1,r.add(a),r.userData.des=a,r}var py=Re({color:16777215,roughness:.3},"float r = length(vB.xz); vec3 c = mix(vec3(0.95,0.90,0.93), vec3(0.62,0.30,0.52), smoothstep(0.55,0.95,0.5+0.5*sin(r*620.0))); diffuseColor.rgb = vB.y > 0.030 ? c : mix(vec3(0.42,0.10,0.20), vec3(0.62,0.22,0.34), nn(vB*vec3(90.0,12.0,90.0)));"),my=Re({color:16777215,roughness:.2},"float r = length(vB.xz), t = atan(vB.z,vB.x); vec3 c = vec3(0.86,0.16,0.07); if (r > 0.010 && r < 0.028 && abs(sin(t*2.5)) > 0.35) c = mix(vec3(0.80,0.30,0.06), vec3(0.95,0.80,0.45), step(0.66, nn(vB*300.0))); diffuseColor.rgb = vB.y > 0.030 ? c : vec3(0.78,0.05,0.015);"),ea=new Oe({color:13626101,transparent:!0,opacity:.42,roughness:.08,side:vt,depthWrite:!1});var ct=jt,lw=new Oe({color:11843771,roughness:.38,metalness:.6});function gy(n,e,t,i){let s={uL:{value:n},uH:{value:e},uP:{value:t},uY:{value:i},gras:{value:.35}},r=Re({color:16777215,roughness:.34,metalness:.62,side:vt},`
    vec2 q = vec2(vB.x/uL, vB.z/uP)*0.547; float y = (vB.y-uY)/uH*0.144, r = length(q), a = atan(q.y,q.x);
    float t = r + 0.53*max(0.0,y-0.004), i = floor(t/0.0170), tc = (i+0.5)*0.0170, rr = tc < 0.16 ? tc : 0.16+(tc-0.16)*0.60, n = max(1.0, floor(6.2832*rr/0.0190));
    float c = fract(a/6.2832*n + 0.5*mod(i,2.0)) - 0.5, d = length(vec2(c*6.2832*rr/n, t-tc)), w = fwidth(t)*0.9;
    float zone = step(t,0.272)*(1.0-step(0.144,t)*step(t,0.166)), trou = zone*(1.0-smoothstep(0.0054-w*0.5,0.0054+w*0.5,d)), bord = zone*(1.0-smoothstep(0.0054,0.0074,d));
    if (w < 0.0045 && zone > 0.5 && d < 0.0054) discard;
    float tour = nn(vec3(t*620.0,a*2.0,1.0)), ray = smoothstep(0.80,0.95,nn(vec3(q.x*30.0+q.y*160.0,q.y*26.0,3.0))), tache = nn(vec3(q*26.0,2.0)), fond = smoothstep(0.075,0.0,y);
    vec3 col = vec3(0.66,0.67,0.68)*(0.86+0.20*tour) + 0.10*ray; col *= 1.0 - 0.42*bord;
    float huile = gras*clamp(fond*1.15 + 0.55*smoothstep(0.52,0.75,tache) - 0.12, 0.0, 1.0); col = mix(col, vec3(0.50,0.27,0.055)*(0.75+0.5*tache), huile*0.78); rugo = mix(1.0+0.5*ray, 0.32, huile);
    float miette = smoothstep(0.735,0.80,nn(vec3(q*150.0,5.0)))*fond*gras; col = mix(col, vec3(0.42,0.20,0.05), miette);
    diffuseColor.rgb = mix(col, vec3(0.045,0.035,0.025), trou*step(0.0045,w)*0.75);`,s),a=jt("Passoire",[n,e,t,i],r);a.userData.gras=s.gras;for(let o of[-1,1])if(wt("Anse_Passoire")){let l=new ze,u=jt("Anse_Passoire",[.135,.068,.017,-.012],lw);u.rotation.x=1.02,l.add(u),l.position.set(o*(n/2-.02),i+e*.8,0),l.rotation.y=o*Math.PI/2,a.add(l)}return a}var xy=(n,e)=>{let t=new ce(new Si(.5,28).rotateX(-Math.PI/2),new Oe({color:10116882,roughness:.06,metalness:.15}));return t.scale.set(n,1,e),t};function rd(n,e,t){let i={sale:{value:0},mousse:{value:t},onde:{value:0}},s=new Oe({color:e,roughness:.06,metalness:.12,transparent:!0,opacity:.86});s.onBeforeCompile=a=>{Object.assign(a.uniforms,{uT:u0,uSale:i.sale,uMousse:i.mousse,uOnde:i.onde}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        c = mix(c, m, f * step(0.01, uMousse)); diffuseColor.rgb = c; diffuseColor.a = mix(0.82 + 0.15*uSale, 1.0, f*step(0.01,uMousse)); }`)};let r=new ce(new Si(n,40).rotateX(-Math.PI/2),s);return r.userData.eau=i,r}var $l=140,Qr=new Pt,ty=new Pe,Qh=class{constructor(e){this.m=new ci(new Gr(1,1),new Oe({roughness:.3,transparent:!0,opacity:.85}),$l),this.m.frustumCulled=!1,this.p=Array.from({length:$l},()=>({v:0})),this.i=0,e.add(this.m);for(let t=0;t<$l;t++)Qr.scale.setScalar(0),Qr.updateMatrix(),this.m.setMatrixAt(t,Qr.matrix),this.m.setColorAt(t,ty)}jet(e,t,i,s,r=8,{force:a=1,taille:o=.008,monte:l=1.1,chute:u=4}={}){for(let h=0;h<r;h++){let p=this.p[this.i],d=Math.random()*6.28,x=Math.random()*.6*a;Object.assign(p,{x:e,y:t,z:i,vx:Math.cos(d)*x,vz:Math.sin(d)*x,vy:l*(.4+Math.random()*.8),v:.5+Math.random()*.5,t:o*(.5+Math.random()),g:u}),this.m.setColorAt(this.i,ty.set(s)),this.i=(this.i+1)%$l}this.m.instanceColor.needsUpdate=!0}update(e){let t=!1;for(let i=0;i<$l;i++){let s=this.p[i];s.v<=0||(t=!0,s.v-=e,s.vy-=s.g*e,s.x+=s.vx*e,s.y=Math.max(.01,s.y+s.vy*e),s.z+=s.vz*e,Qr.position.set(s.x,s.y,s.z),Qr.scale.setScalar(s.v>0?s.t*Math.min(1,s.v*4):0),Qr.updateMatrix(),this.m.setMatrixAt(i,Qr.matrix))}t&&(this.m.instanceMatrix.needsUpdate=!0)}};function vy(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,32);return n.forEach(([s,r])=>i.addColorStop(s,r)),t.fillStyle=i,t.fillRect(0,0,64,64),new ni(e)}var ed=class{constructor(e,t=26){let i=vy([[0,"rgba(255,255,255,.55)"],[.5,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]);this.p=Array.from({length:t},()=>{let s=new qs(new Ws({map:i,transparent:!0,depthWrite:!1,opacity:0}));return s.visible=!1,e.add(s),{s,v:0}}),this.i=0}souffle(e,t,i,{taille:s=.16,vie:r=1.8,monte:a=.35,force:o=.4,couleur:l=16777215}={}){let u=this.p[this.i];this.i=(this.i+1)%this.p.length,Object.assign(u,{v:r,vie:r,taille:s,monte:a,force:o,dx:(Math.random()-.5)*.12}),u.s.position.set(e,t,i),u.s.material.color.set(l),u.s.material.rotation=Math.random()*6,u.s.visible=!0}update(e){for(let t of this.p){if(t.v<=0)continue;if(t.v-=e,t.v<=0){t.s.visible=!1;continue}let i=1-t.v/t.vie;t.s.position.y+=t.monte*e,t.s.position.x+=t.dx*e,t.s.scale.setScalar(t.taille*(.5+i*1.6)),t.s.material.opacity=t.force*Math.min(1,i*5)*(1-i)}}};function yy(n,e,t=[5213439,10274047]){let i=vy([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.7)"],[1,"rgba(255,255,255,0)"]]),s=new ze;for(let r=0;r<n;r++){let a=new qs(new Ws({map:i,color:t[r%t.length],transparent:!0,depthWrite:!1,blending:$r}));a.position.set(Math.cos(r/n*6.283)*e,0,Math.sin(r/n*6.283)*e),s.add(a)}return s.userData.vif=(r,a=1)=>s.children.forEach((o,l)=>{let u=.75+.25*Math.sin(r*19+l*2.1)+.15*Math.sin(r*31+l);o.scale.set(.055*a,.1*u*a,1),o.position.y=.03*u*a,o.material.opacity=.85*u}),s}function Xl(n,e,t){let i=new ci(n,e,t.length),s=new Pt;return t.forEach(([r,a,o,l=0],u)=>{s.position.set(r,a,o),s.rotation.set(0,l,0),s.updateMatrix(),i.setMatrixAt(u,s.matrix)}),i.castShadow=!0,i.frustumCulled=!1,i}var cw=Re({color:16777215,roughness:.55},"float a = nn(vB*420.0); diffuseColor.rgb = mix(vec3(0.60,0.30,0.15), vec3(0.74,0.43,0.25), 0.5*a + 0.5*smoothstep(0.0,0.05,vB.y));"),uw=Re({color:16777215,roughness:1},"diffuseColor.rgb = vec3(0.42,0.38,0.31) * (0.72 + 0.4*nn(vB*150.0)) * (0.72 + 7.0*max(0.0,vB.y));"),hw=Re({color:16777215,roughness:.6},`float b = abs(vB.y); vec3 c = vec3(0.90,0.56,0.02); if (b > 0.030) c = vec3(0.62,0.035,0.015); if (abs(b-0.030) < 0.0018) c = vec3(0.95,0.85,0.6);
  if (abs(vB.x) < 0.045 && b < 0.016 && abs(vB.z) > 0.055) c = vec3(0.62,0.035,0.015); diffuseColor.rgb = c * (0.9 + 0.14*nn(vB*60.0));`),ny=Re({color:16777215,roughness:.28,metalness:.1},"vec3 c = mix(vec3(0.86,0.52,0.05), vec3(0.93,0.84,0.56), smoothstep(-0.004,0.004,vB.z + 0.006*sin(vB.x*120.0))); if (abs(vB.x) > 0.026) c = vec3(0.72,0.73,0.75); diffuseColor.rgb = c;"),iy=new Oe({color:11131374,transparent:!0,opacity:.62,roughness:.06}),sy=new Oe({color:2060213,roughness:.4}),_0=h0({side:vt,opacity:.18}),dw=new Oe({color:3112912,roughness:.42,metalness:.15});function _y(n){let e=new ze,t=Math.max(1,Math.round(n/15)),i=.075+(t-1)*.06;for(let s=0;s<t;s++){let r=-i/2+s*.06,a=jt("DemiPlateau",[.25,.042,.15,0],uw);a.position.y=r,e.add(a),wt("Oeuf")&&e.add(Xl(rs("Oeuf"),cw,Array.from({length:15},(o,l)=>[-.1+l%5*.05,r+.01,-.05+Math.floor(l/5)*.05,l])))}return e}function by(){let n=new ze,e=jt("SachetEau",[.165,.052,.112,0],iy).geometry,t=[];for(let i=0;i<12;i++)t.push([i%2?.08:-.08,-.088+Math.floor(i/4)*.05,i%4<2?-.054:.054,(i%3-1)*.06+i%2*Math.PI]);return n.add(Xl(e,iy,t),jt("Boudin",[.43,.2,.27,-.1],_0)),n}function My(){let n=new ze,e=Array.from({length:12},(t,i)=>[-.102+i%4*.068,-.11,-.068+Math.floor(i/4)*.068]);return n.add(Xl(jt("Bouteille",[.066,.21,.066,0],ea).geometry,ea,e),Xl(jt("Bouteille",[.03,.026,.03,0],sy).geometry,sy,e.map(([t,i,s])=>[t,i+.196,s])),jt("BoiteCubes",[.285,.19,.215,-.11],_0)),n}function Ey(n){let e=new ze,t=Math.max(1,Math.round(n/20));for(let i=0;i<t;i++){let s=jt("BoiteCubes",[.2,.095,.13,-.0475],hw);s.position.y=(i-(t-1)/2)*.095,s.rotation.y=Math.sin(i*5)*.09,e.add(s)}return e}function Sy(n){let e=new ze,t=Math.min(30,Math.max(10,Math.round(n))),i=jt("SachetMayo",[.075,.013,.046,0],ny).geometry;return e.add(Xl(i,ny,Array.from({length:t},(s,r)=>[(r%2?.042:-.042)+Math.sin(r*7)*.006,-.052+Math.floor(r/4)*.0125,(r%4<2?-.027:.027)+Math.cos(r*5)*.004,Math.sin(r*3)*.25])),jt("Sachet",[.23,.14,.17,-.06],_0)),e}var Ty=()=>{let n=new ze;return n.add(jt("Gaz",[.27,.46,.27,-.23],dw)),n};var an=ct,fw=(n,e,t)=>new L(n,e,t),gn=(n,e=.32)=>new Oe({color:n,roughness:e}),od=Re({color:12830923,roughness:.26,metalness:.62,side:vt},"diffuseColor.rgb *= 0.82 + 0.22*nn(vec3(vB.x*6.0, vB.y*120.0, vB.z*6.0));"),wy=Re({color:16777215,roughness:.34},`vec2 q = vB.xz*9.0; q.x += 0.5*mod(floor(q.y),2.0); vec2 f = fract(q)-0.5; float r = length(f), t = atan(f.y,f.x);
  vec3 c = vec3(0.80,0.78,0.72); vec2 g = abs(fract(vB.xz*4.5)-0.5); if (max(g.x,g.y) > 0.47) c = vec3(0.10,0.30,0.42); if (r < 0.24+0.09*cos(t*5.0)) c = vec3(0.62,0.05,0.05); if (r < 0.09) c = vec3(0.85,0.62,0.12); if (abs(t-0.9) < 0.22 && r > 0.30 && r < 0.46) c = vec3(0.06,0.28,0.10); diffuseColor.rgb = c;`),pw=Re({color:16777215,roughness:.14},"vec2 q = vec2(vB.x + vB.z, vB.y) / 0.115; vec2 i = floor(q), f = abs(fract(q)-0.5); float m = mod(i.x + i.y, 2.0); vec3 c = mix(vec3(0.84,0.86,0.82), vec3(0.035,0.24,0.15), m*step(1.0, mod(i.y,3.0))*step(mod(i.y,3.0),1.5)); c *= 0.95 + 0.06*nn(vB*8.0); if (max(f.x,f.y) > 0.475) c = vec3(0.45,0.44,0.40); diffuseColor.rgb = c;"),mw=Re({color:16777215,roughness:.16},"float a = nn(vB*7.0), b = nn(vB*23.0 + a*3.0); diffuseColor.rgb = mix(vec3(0.70,0.69,0.66), vec3(0.42,0.40,0.38), smoothstep(0.55,0.62,b)*0.6) * (0.92+0.1*a);"),gw=Re({color:16777215,roughness:.35},"float l = floor(vB.x*11.0), g = nn(vec3(vB.x*70.0, 1.0, vB.z*3.0 + l*5.0)); diffuseColor.rgb = mix(vec3(0.30,0.135,0.045), vec3(0.56,0.31,0.12), g) * (0.86 + 0.22*fract(sin(l*7.7)*43.0));"),xw=Re({color:16777215,roughness:.55,side:vt},"vec2 q = fract(vB.xz*55.0); float a = nn(vB*3.0); diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.35*a) * (0.9 + 0.12*step(0.5,q.x)*step(0.5,q.y));"),vw=(n,e)=>Re({color:16777215,roughness:.8,side:vt},`float t = atan(vB.z, vB.x) / 6.2832 * 8.0; diffuseColor.rgb = mix(vec3(${n}), vec3(${e}), step(0.5, fract(t*0.5))) * (0.85+0.2*nn(vB*9.0));`),yw=Re({color:16777215,roughness:.9,side:vt},"diffuseColor.rgb = vec3(0.42,0.16,0.075) * (0.75+0.45*nn(vB*16.0));"),ad=Re({color:6963232,roughness:.7},"float g = nn(vec3(vB.x*4.0, vB.y*50.0, vB.z*50.0)); diffuseColor.rgb *= 0.6 + 0.6*g;"),Ay={value:0},fo=Re({color:16777215,roughness:.24},"float r = length(vB.xz); vec3 bleu = vec3(0.028,0.21,0.63), por = vec3(0.86,0.86,0.84); if (r > 0.098 && r < 0.112) por = vec3(0.03,0.10,0.38); if (r > 0.117) por = vec3(0.05,0.16,0.48); diffuseColor.rgb = mix(bleu, por, uPorc);",{uPorc:Ay});fo.customProgramCacheKey=()=>"assiette";function jl(n,e,t,i,s,r=2.35){let a=new ze;a.position.set(e,0,t),a.add(an("Balai_Manche",[.045,r,.045,0],gn(14211284,.5)));let o=an("Parasol",[2.34,.465,2.39,0],vw(i,s));return o.position.y=r-.42,a.add(o),n.add(a),a}function M0(n,e,t,i=1,s="Badamier"){let r=new ze;r.position.set(e,0,t),r.add(an("Pot",[.34*i,.284*i,.34*i,0],yw));let a=an("Attieke",[.27*i,.05,.27*i,0],gn(2759184,1));if(a.position.y=.21*i,r.add(a),wt(s)){let o=co(s,{feuilles:Vl(s==="Badamier"?4164154:3108661),tronc:ad}),l=new Wn().setFromObject(o),u=l.max.y-l.min.y;o.scale.set(1*i/u,1.05*i/u,1*i/u),o.position.y=.2*i,r.add(o)}return n.add(r),r}function E0(n,e,t,i=384){let s=document.createElement("canvas");s.width=i,s.height=Math.round(i*e/n),t(s.getContext("2d"),s.width,s.height);let r=new ni(s);return r.colorSpace=Xt,r.anisotropy=4,new ce(new qn(n,e,6,6),new Oe({map:r,roughness:.75}))}var ho=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.textAlign="center",n.fillText(e,t,i)};function Ry(n,e){let{scene:t,box:i,cyl:s,label:r,mat:a,solids:o,CT:l,TOP:u,W:h,D:p,COV:d,WALL_H:x,tables:f,carafes:y}=e;if(n==="lampes"&&e.lumieres.poserLampes(),n==="toile"){e.toileCiree.material=wy;for(let m of f){let g=an("Bache",[1.27,.022,.77,0],wy);g.position.set(m.x,.708,-2.8),g.visible=m.enabled,t.add(g),m.parts.push(g)}}if(n==="affiches"){let m=E0(.52,.72,(w,T,A)=>{w.fillStyle="#efe6cf",w.fillRect(0,0,T,A),w.fillStyle="#8f1f17",w.fillRect(0,0,T,A*.17),ho(w,"CR\xC9DIT EST MORT",T/2,A*.115,"bold 38px sans-serif","#fff"),["Mauvais payeur","l'a tu\xE9.","Paie cash ou Wave,","on reste amis."].forEach((E,v)=>ho(w,E,T/2,A*(.36+v*.13),`${v%2?"italic":"bold"} 36px sans-serif`,"#2b2320"))}),g=E0(.62,.44,(w,T,A)=>{w.fillStyle="#2d6e3a",w.fillRect(0,0,T,A);for(let E=0;E<8;E++)w.fillStyle=E%2?"#2d6e3a":"#347a42",w.fillRect(E*T/8,0,T/8,A);w.fillStyle="#e8801f",w.beginPath(),w.arc(T*.3,A*.42,34,0,7),w.fill(),w.fillRect(T*.22,A*.52,T*.16,A*.32),w.fillStyle="#fff",w.beginPath(),w.arc(T*.56,A*.8,17,0,7),w.fill(),ho(w,"ALLEZ",T*.7,A*.34,"bold 48px sans-serif","#fff"),ho(w,"LES \xC9L\xC9PHANTS",T*.7,A*.52,"bold 27px sans-serif","#fff")}),_=E0(.4,.58,(w,T,A)=>{w.fillStyle="#fbfaf5",w.fillRect(0,0,T,A);let E=w.createLinearGradient(0,0,0,A*.45);E.addColorStop(0,"#5f94b4"),E.addColorStop(1,"#c9b98d"),w.fillStyle=E,w.fillRect(0,0,T,A*.45),w.fillStyle="#3c5a35",w.fillRect(0,A*.36,T,A*.09),ho(w,"2026",T/2,A*.24,"bold 84px sans-serif","#fff");for(let v=0;v<35;v++)ho(w,`${v%31+1}`,T*(.1+v%7*.133),A*(.56+Math.floor(v/7)*.09),"bold 22px sans-serif",v%7===6?"#b3261e":"#333")});[[m,2.75,1.72],[g,.95,1.92],[_,-2.05,1.72]].forEach(([w,T,A],E)=>{w.position.set(T,A,-p/2+.115),w.rotation.z=[.02,-.025,.015][E],t.add(w)})}if(n==="bassines"){e.washBasin.material=gn(2067082,.25),e.rinseBasin.material=gn(15265006,.22);for(let m of[e.washBasin,e.rinseBasin])m.material.side=vt}if(n==="savon"){let m=new ze;m.position.set(2.6,.6,3.1),m.add(an("Bouteille",[.075,.17,.075,0],new Oe({color:5221957,transparent:!0,opacity:.82,roughness:.1})));let g=an("Robinet",[.05,.075,.018,0],gn(16053492,.3));g.position.y=.155,m.add(g),t.add(m),e.savon.visible=!1,e.savonLiquide=m}if(n==="etagere"){let m=new ze;m.position.set(h/2-.19,1.18,-.55),m.rotation.y=-Math.PI/2,m.add(an("Etagere",[1.2,.62,.24,0],ad));let g=[12088348,9051924,14205850,4157226,13214247],_=new Oe({color:14675696,transparent:!0,opacity:.32,roughness:.05,depthWrite:!1});for(let w=0;w<9;w++){let T=new ze,A=w<5?.045:.36,E=w<5?-.44+w*.17:-.42+(w-5)*.19;T.add(an("Bocal",[.095,.1,.095,.008],gn(g[w%5],.8)),an("Bocal",[.112,.15,.112,0],_)),T.position.set(E,A,.01),T.rotation.y=w,m.add(T)}for(let[w,T]of[[.42,.36],[.44,.045]]){let A=an("Carton",[.24,.17,.17,0],gn(10119996,.95));A.position.set(w,T,0),m.add(A)}t.add(m)}if(n==="bache"){let m=new ze;for(let g of[-1,1]){let _=an("Bache",[3.66,.24,2.35,0],xw);_.position.set(g*1.76,0,0),g>0&&(_.rotation.y=Math.PI),m.add(_)}m.position.set(0,2.42,d+1.12),m.rotation.x=.17,t.add(m),m.userData.poteaux=[-1,1].map(g=>{let _=an("Poteau",[.09,2.36,.09,0],ad);return _.position.set(g*3.28,0,p/2-.12),t.add(_),_}),e.bacheDevant=m,e.state.up.vitres&&S0(e)}if(n==="plantes"&&(M0(t,3.08,-3.55,1.15),M0(t,-3.08,-1.35,.95,"Manguier"),M0(t,3.12,3.72,.85)),n==="sono"){let m=an("Enceinte",[.34,.56,.305,0],Re({color:16777215,roughness:.6},"float r = min(length(vB.xy-vec2(0.0,0.17)), length(vB.xy-vec2(0.0,0.40))*1.5); vec3 c = vec3(0.022); if (vB.z > 0.10 && r < 0.115) c = mix(vec3(0.05), vec3(0.16), step(0.5, fract(r*42.0))); diffuseColor.rgb = c;"));m.position.set(-3.18,1.66,-3.62),m.rotation.y=.75,t.add(m);let g=an("Etagere",[.46,.1,.34,0],ad);g.position.set(-3.18,1.57,-3.66),g.rotation.y=.75,t.add(g),e.enceinte=m}if(n==="lambris"){let g=(h+.05)/4,_=(d+p/2)/4,w=new ci(rs("Lambris")||new dt(1.8,.05,1.6),gw,16),T=new Pt;w.geometry.computeBoundingBox();let A=w.geometry.boundingBox.getSize(fw(0,0,0));for(let E=0;E<4;E++)for(let v=0;v<4;v++)T.position.set((E+.5-4/2)*g,0,(v+.5-4/2)*_),T.scale.set(g/A.x,1,_/A.z),T.updateMatrix(),w.setMatrixAt(E*4+v,T.matrix);w.position.set(0,x-.07,(d-p/2)/2),w.receiveShadow=!0,w.frustumCulled=!1,t.add(w)}if(n==="facade"){let m=Re({color:16777215,roughness:.6},"vec3 c = vB.y < 0.17 ? vec3(0.035,0.23,0.14) : vec3(0.80,0.76,0.64); diffuseColor.rgb = c * (0.88 + 0.18*nn(vB*12.0));"),g=Re({color:16777215,roughness:.5},"diffuseColor.rgb = (vB.y < -0.55 ? vec3(0.035,0.23,0.14) : vec3(0.82,0.78,0.67)) * (0.9 + 0.14*nn(vB*14.0));");e.murets.forEach(w=>{w.material=m}),e.poteaux.forEach(w=>{w.material=g});let _=an("Bache",[h+.5,.05,.62,0],Re({color:16777215,roughness:.75,side:vt},"diffuseColor.rgb = mix(vec3(0.80,0.77,0.68), vec3(0.035,0.23,0.14), step(0.5, fract(vB.x*1.9))) * (0.88+0.16*nn(vB*8.0));"));_.position.set(0,x-.34,d+.42),_.rotation.x=.42,t.add(_)}if(n==="evier"){e.tableEau.visible=!1,e.washBasin.visible=e.rinseBasin.visible=!1;let m=an("Evier",[1.52,.86,.62,0],od);m.position.set(2.6,-.02,3),t.add(m),e.evier=m;let g=an("Robinet",[.24,.42,.06,0],gn(13685975,.2));g.material.metalness=.7,g.rotation.y=-Math.PI/2,g.position.set(2.6,.8,3.22),g.rotation.y=Math.PI/2,t.add(g)}if(n==="bacs"&&e.bins.forEach(m=>{m.material=od}),n==="porcelaine"&&(Ay.value=1),n==="comptoir"&&(e.devantComptoir.material=pw,e.toileCiree.material=mw,e.toileCiree.scale.set(1.015,1.4,1.03)),n==="terrasse"){jl(t,-2.55,5.05,"0.80,0.77,0.68","0.55,0.07,0.05");let m=an("Banc",[1.35,.44,.32,0],di);m.position.set(-2.55,0,5.32),t.add(m),o.push({x0:-3.25,x1:-1.85,z0:5.15,z1:5.5}),e.terrasse=!0}}function S0(n){n.bacheDevant&&(n.scene.remove(n.bacheDevant),n.bacheDevant.userData.poteaux.forEach(e=>n.scene.remove(e)),n.bacheDevant=null)}var ld=class{constructor(e,t){this.scene=e,this.h=t,this.niveau=1,this.bulbes=[],this.verre=new Oe({color:16774104,emissive:16763258,emissiveIntensity:0,roughness:.2}),this.halo=new Ws({map:this.rond(),color:16767392,transparent:!0,opacity:0,depthWrite:!1,blending:$r}),this.salle=new Vr(16765600,0,9,1.4),this.salle.position.set(.1,2.15,-2.3),this.devant=new Vr(16765600,0,9,1.4),this.devant.position.set(-.4,2.2,.9),this.rue=new Vr(16757610,0,20,1.3),this.rue.position.set(1.5,5,7.4),e.add(this.salle,this.devant,this.rue),this.ampoule(-.4,.75)}rond(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,1,32,32,32);return i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.25,"rgba(255,255,255,.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new ni(e)}ampoule(e,t,i=this.h-.52,s=1){let r=an("Ampoule",[.085*s,.15*s,.085*s,-.15*s],this.verre),a=an("Balai_Manche",[.012,this.h+.1-i,.012,0],gn(1710618,.8)),o=an("Gobelet",[.045,.05,.045,-.015],gn(1513498,.4)),l=new qs(this.halo);r.castShadow=!1,r.position.set(e,i,t),a.position.set(e,i,t),o.position.set(e,i,t),l.position.set(e,i-.09,t),l.scale.setScalar(.75),this.scene.add(r,a,o,l),this.bulbes.push(r)}poserLampes(){this.niveau=2.1,[[-1.75,-2.2],[1.75,-2.2],[1.7,.75]].forEach(([e,t])=>this.ampoule(e,t,this.h-.55,1.25))}lampadaire(e,t){let i=an("Bouteille",[.16,.42,.13,-.21],gn(5922659,.5)),s=new ce(i.geometry,this.verreRue||=new Oe({color:16773328,emissive:16756816,emissiveIntensity:0})),r=new qs(this.haloRue||=this.halo.clone());i.rotation.z=Math.PI/2-.15,i.position.set(e,5.55,t+.55),i.rotation.y=Math.PI/2,s.scale.set(.8,.8,.8),s.rotation.copy(i.rotation),s.position.set(e,5.5,t+.55),r.position.copy(s.position),r.scale.setScalar(2.4),this.scene.add(i,s,r)}regler(e,t,i){let s=Math.max(e,t*.55),r=this.niveau;this.salle.intensity=s*(r>1.5?8.5:2.6),this.devant.intensity=s*(r>1.5?9:5.2),this.verre.emissiveIntensity=s*2.2,this.halo.opacity=s*.8,this.rue.intensity=e*34,this.verreRue&&(this.verreRue.emissiveIntensity=e*2.4,this.haloRue.opacity=e*.85)}};var vr=(n,e)=>new L(n,0,e),cd=n=>n[Math.floor(Math.random()*n.length)];function Cy(n){let{scene:e,state:t}=n,i={gares:[],passants:[],gensT:4,ambT:25,vendT:7},s={auto:{x:5.7,z:8.05,sortie:[vr(4.6,6.85),vr(2.7,5.3)],libre:!0},moto:{x:-5,z:7.55,sortie:[vr(-4.6,6.7),vr(-3.6,4.62)],libre:!0}};i.place=C=>s[C].libre,i.garer=(C,R,I)=>{let D=s[C];D.libre=!1;let B=n.makeVehicle(R);B.position.set(60,0,D.z),B.rotation.y=Math.PI,R==="moto"&&B.traverse($=>{$.userData.who&&($.visible=!1)});let k={g:B,p:D,k:C,mode:"vient",v:9,quand:I,solide:null};return i.gares.push(k),k},i.repartir=C=>{if(!(!C||C.mode==="part")&&(C.mode="part",C.v=.2,n.sfx("porte"),C.solide)){let R=n.solids.indexOf(C.solide);R>=0&&n.solids.splice(R,1)}};let r=(C,R)=>{var I;C.g.position.x-=C.v*R,(I=C.g.userData.roues)==null||I.forEach(D=>{D.rotation.z-=C.v*R/.34})};function a(C){var R;for(let I of[...i.gares])if(I.mode==="vient"){let D=I.g.position.x-I.p.x;I.v=Math.max(.5,Math.min(9,D*.75)),I.g.position.z=I.p.z+Math.min(1.15,Math.max(0,(D-2)*.12)),I.g.rotation.y=Math.PI+(D>2&&D<11?.09:0),r(I,C),I.g.position.x<=I.p.x+.02&&(I.mode="gare",I.g.rotation.y=Math.PI,I.attente=.9,I.k==="auto"&&(I.solide={x0:I.p.x-2.1,x1:I.p.x+2.1,z0:I.p.z-.9,z1:I.p.z+.9},n.solids.push(I.solide)))}else I.mode==="gare"&&I.attente>0?(I.attente-=C,I.attente<=0&&(n.sfx("porte"),(R=I.quand)==null||R.call(I,I))):I.mode==="part"&&(I.v=Math.min(9,I.v+C*2.6),I.g.position.x<I.p.x-2&&(I.p.libre=!0,I.g.position.z=Math.min(9.2,I.g.position.z+C*.8)),r(I,C),I.g.position.x<-85&&(e.remove(I.g),i.gares.splice(i.gares.indexOf(I),1)))}i.decale=C=>i.gares.some(R=>R.k==="auto"&&R.g.position.x<30&&C>R.g.position.x-5.5&&C<R.g.position.x+8)?.75:0;let o=Re({color:16777215,roughness:.55},"float t = atan(vB.y, vB.z)*9.0, r = vB.x*170.0; float g = 0.5+0.5*sin(r)*sin(t); vec3 c = mix(vec3(0.52,0.29,0.04), vec3(0.86,0.60,0.14), g); c = mix(c, vec3(0.05,0.03,0.02), smoothstep(0.50,0.68,nn(vB*42.0))*0.85); diffuseColor.rgb = c;"),l=Re({color:1380624,roughness:1},"float a = nn(vB*36.0), b = nn(vB*90.0); diffuseColor.rgb = mix(vec3(0.03), vec3(0.22,0.20,0.19), b); totalEmissiveRadiance += vec3(1.6,0.28,0.03) * smoothstep(0.52,0.70,a) * uFeu;",i.uFeu={uFeu:{value:.6}}),u=-5.35,h=5.55,p=new ze;p.position.set(u,0,h),p.rotation.y=.3,e.add(p);let d=(C,R,I,D,B=0)=>(C.position.set(R,I,D),C.rotation.y=B,p.add(C),C);d(ct("Fourneau",[.46,.36,.46,0],Re({color:16777215,roughness:.9},"diffuseColor.rgb = mix(vec3(0.30,0.12,0.06), vec3(0.10,0.07,0.06), smoothstep(0.18,0.34,vB.y + 0.05*nn(vB*20.0)));")),.05,0,0);let x=d(new ce(new Si(.17,24).rotateX(-Math.PI/2),l),.05,.325,0);x.castShadow=!1;let f=[0,1,2,3].map(C=>d(ct("Mais",[.25,.048,.048,-.024],o),.05+C%2*.02,.385,-.095+C*.063,C%2?.05:-.06));d(ct("Billot",[.34,.36,.34,0],di),.05,0,.62);let y=d(ct("Bac",[.52,.24,.36,0],as(3108768)),.72,0,.18,.2);for(let C=0;C<7;C++){let R=ct("Mais",[.25,.05,.05,-.025],gn(C%3?8363082:14200906,.8));R.position.set(-.12+C%3*.12,.2+Math.floor(C/3)*.045,.02*(C%2)),R.rotation.y=Math.PI/2+C*.1,y.add(R)}jl(e,u+.55,h+.35,"0.78,0.52,0.08","0.08,0.24,0.38",2.3);let m=n.makeBody(ii.vendeuse);m.position.set(.05,-.16,.62),m.userData.sit=!0,m.rotation.y=Math.PI,p.add(m);let g=new ze;{let C=ct("Planche",[.26,.008,.2,0],gn(12159562,.9));g.add(C)}g.rotation.set(.5,0,.2),n.mainDe(m,g),m.userData.coude=-1.05,n.solids.push({x0:u-.75,x1:u+1.15,z0:h-.45,z1:h+1});let _=0,w=9;function T(C,R){let I=n.pluie()<.4;if(m.children[3].rotation.x=I?-.55+Math.sin(R*9)*.16:0,i.uFeu.uFeu.value=I?.75+.35*Math.sin(R*9):.12,_-=C,_<=0&&I&&(_=3.5+Math.random()*2,i.epi={m:cd(f),t:0}),i.epi){let D=i.epi;D.t+=C/.6,D.m.rotation.x=D.t*Math.PI,D.m.position.y=.385+Math.sin(Math.min(1,D.t)*Math.PI)*.03,D.t>=1&&(i.epi=null)}i.fum=(i.fum||0)-C,i.fum<=0&&I&&(i.fum=.55,n.vapeur.souffle(u+.05,.45,h,{taille:.22,vie:2.4,monte:.45,force:.22,couleur:12170414})),m.userData.regarde=n.pres(u,h,5)?n.player:null,w-=C,w<=0&&(w=22+Math.random()*22,I&&n.pres(u,h,9)&&n.papoter(m,n.line("VENDEUSE_MAIS"),3.2))}let A=[vr(0,7.05),vr(0,7.25),vr(0,13.6),vr(0,13.95)];function E(){var B;let C=xr(k=>!k.rond||Math.random()<.5);if(!C)return;let R=n.makeBody(C),I=Math.random()<.5?1:-1,D=cd(A).z;R.position.set(-I*24,0,D),e.add(R),i.passants.push({g:R,dir:I,z:D,t:0,salue:!1,v:((B=R.userData.char)==null?void 0:B.A.v)||1.2})}function v(){let C=n.makeBody(ii.ambulante),R=Math.random()<.5?1:-1,I=C.userData.char;if(C.position.set(-R*24,0,7),e.add(C),I){let D=new ze,B=cd(["eau","banane","arachide"]);D.add(ct("Bassine",[.44,.13,.44,0],as(cd([14205498,4165466,13159632]))));for(let k=0;k<(B==="eau"?9:11);k++){let $=k*2.4,F=.155*Math.sqrt((k+.4)/11),U=B==="eau"?ct("Bouteille",[.065,.2,.065,0],ea):B==="banane"?ct("Mais",[.17,.042,.042,0],gn(15121710,.55)):ct("Sachet",[.08,.12,.05,0],gn(11104570,.7));U.position.set(Math.cos($)*F,B==="banane"?.1+k%3*.025:.06,Math.sin($)*F),U.rotation.set(0,$,B==="banane"?.35:Math.sin(k)*.1),D.add(U)}D.position.set(0,.265,0),D.scale.setScalar(1/I.B.head.scale.x),I.B.head.add(D)}i.passants.push({g:C,dir:R,z:7,t:0,v:.92,amb:!0,stop:0})}function S(C){i.gensT-=C,i.gensT<=0&&(i.gensT=(6+Math.random()*8)/n.affluence(),i.passants.length<3&&E()),i.ambT-=C,i.ambT<=0&&(i.ambT=55+Math.random()*50,n.pluie()<.2&&!i.passants.some(I=>I.amb)&&v());let R=n.pluie()>.4;for(let I of[...i.passants]){let D=I.g,B=D.userData.char,k=(B==null?void 0:B.A)||{pas:.45,cad:8};if(I.amb&&!I.fait&&Math.abs(D.position.x)<1.6&&!R&&(I.fait=!0,I.stop=5,n.papoter(D,n.line("VENDEUSE_RUE"),3.6)),I.stop>0){I.stop-=C,D.userData.legs.forEach(F=>{F.rotation.x*=.8}),D.rotation.y+=(Math.PI-D.rotation.y)*Math.min(1,C*4);continue}let $=I.v*(R?1.9:1);D.position.x+=I.dir*$*C,D.position.z=I.z,I.t+=C*k.cad*(R?1.6:1),D.rotation.y=I.dir*Math.PI/2,D.userData.legs.forEach((F,U)=>{F.rotation.x=Math.sin(I.t+U*Math.PI)*k.pas*(R?1.25:1)}),!I.salue&&!I.amb&&t.level>=3&&I.z<8&&Math.abs(D.position.x)<3&&n.pres(D.position.x,I.z,8)&&(I.salue=!0,Math.random()<.55&&(n.papoter(D,n.line("SALUT_PASSANT"),2.8),I.bras=2)),D.userData.regarde=I.salue&&Math.abs(D.position.x)<5?n.player:null,I.bras>0&&(I.bras-=C,D.children[3].rotation.x=I.bras>0?Math.PI+Math.sin(I.bras*12)*.3:0),Math.abs(D.position.x)>25&&(e.remove(D),i.passants.splice(i.passants.indexOf(I),1))}}return i.update=(C,R)=>{a(C),T(C,R),S(C)},i}var ud=512,os=.2;function Py(n){let e=new ze;e.visible=!1,n.scene.add(e);let t=et(new ce(new hn(os,os*.8,.03,40),fo),"Assiette",[os*2,.045,os*2,-.02]),i=document.createElement("canvas");i.width=i.height=ud;let s=i.getContext("2d"),r=new ni(i);r.colorSpace=Xt;let a=new ce(new Si(os*.97,48).rotateX(-Math.PI/2),new Oe({map:r,transparent:!0,roughness:.4,depthWrite:!1}));a.position.y=.027,a.renderOrder=3;let o=Yl();o.renderOrder=4,o.scale.setScalar(1.05),e.add(t,a,o);let l={on:!1,phase:"frotte",taches:[],mousse:[],doigt:null,t:0,faites:0,slide:0},u=new bi(new L(0,1,0),0),h=new Wr,p=new He,d=new L,x=new L,f=new L,y=(F,U)=>F+Math.random()*(U-F);function m(){l.taches=[],l.mousse=[];let F=(U,q,H,X)=>{for(let ne=0;ne<q;ne++){let Me=y(0,6.28),Ge=Math.sqrt(Math.random())*.8;l.taches.push({sorte:U,x:Math.cos(Me)*Ge,y:Math.sin(Me)*Ge,r:y(H,X),pv:1,a:y(0,6.28),f:y(0,99)})}};F("huile",6,.26,.44),F("sauce",5,.14,.26),F("noir",4,.08,.14),F("grain",11,.05,.08)}let g=()=>l.phase==="frotte"?l.taches.reduce((F,U)=>F+Math.max(0,U.pv),0)/26:l.mousse.length/Math.max(1,l.mousse0);function _(){s.clearRect(0,0,ud,ud);let F=ud/2;for(let U of l.taches){if(U.pv<=0)continue;let q=F+U.x*F,H=F+U.y*F,X=U.r*F;if(s.globalAlpha=Math.min(1,U.pv*1.1),U.sorte==="grain"){s.fillStyle="#f3e6bd";for(let Ge=0;Ge<7;Ge++){let j=U.f+Ge*2.1;s.beginPath(),s.arc(q+Math.cos(j)*X*.7*(Ge%3)/2,H+Math.sin(j)*X*.7*(Ge%3)/2,4.2,0,7),s.fill()}continue}let ne={huile:["rgba(224,150,30,.75)","rgba(190,110,20,.25)"],sauce:["rgba(190,40,18,.95)","rgba(150,40,20,.45)"],noir:["rgba(50,26,14,.95)","rgba(60,30,16,.5)"]}[U.sorte],Me=s.createRadialGradient(q,H,X*.1,q,H,X);Me.addColorStop(0,ne[0]),Me.addColorStop(.75,ne[1]),Me.addColorStop(1,"rgba(120,60,20,0)"),s.fillStyle=Me,s.beginPath();for(let Ge=0;Ge<=14;Ge++){let j=Ge/14*6.283,he=X*(.8+.2*Math.sin(j*3+U.f)+.1*Math.sin(j*5+U.f*2));s.lineTo(q+Math.cos(j)*he,H+Math.sin(j)*he)}s.fill()}s.globalAlpha=1;for(let U of l.mousse){let q=F+U.x*F,H=F+U.y*F,X=U.r*F,ne=s.createRadialGradient(q-X*.3,H-X*.35,X*.1,q,H,X);ne.addColorStop(0,"rgba(255,255,255,.98)"),ne.addColorStop(.6,"rgba(240,248,252,.78)"),ne.addColorStop(.92,"rgba(190,215,228,.75)"),ne.addColorStop(1,"rgba(160,195,212,.0)"),s.fillStyle=ne,s.beginPath(),s.arc(q,H,X,0,7),s.fill()}r.needsUpdate=!0}let w=()=>l.phase==="frotte"?n.bassins.savon:n.bassins.clair,T="";function A(){let F=`${l.phase}${n.reste()}`,U=l.phase==="frotte";(F!==T||!n.el.firstChild)&&(T=F,n.el.innerHTML=`<div class="lt"><b><img src="assets/market/${U?"savon":"eau"}.webp" alt="">${U?"Frotte":"Rince"} avec le doigt</b><span>${n.reste()+1} \xE0 laver</span></div><div class="lb"><i></i></div><button data-stop>Arr\xEAter</button><button data-aide>${U?"Frotter":"Rincer"}</button>`,n.el.querySelector("[data-stop]").onpointerdown=q=>{q.stopPropagation(),l.stop()},n.el.querySelector("[data-aide]").onclick=()=>{for(let q=0;q<4&&l.on;q++)R(3)}),n.el.querySelector(".lb i").style.width=`${Math.round((1-g())*100)}%`,n.el.classList.toggle("aide",l.fige>6)}function E(){if(!n.prendre())return l.stop(!0);l.phase="frotte",l.slide=1,l.fige=0,m(),_(),A()}l.start=()=>{l.on||(l.on=!0,l.faites=0,l.bas=l.ecran=null,l.signale=!1,T="",e.visible=!0,n.el.style.display="block",document.body.classList.add("lave"),E())},l.stop=F=>{l.on&&(l.on=!1,l.doigt=l.bas=l.ecran=null,e.visible=!1,n.el.style.display="none",document.body.classList.remove("lave"),F||n.rendre(),n.fermer(l.faites))};function v(F,U,q,H){var Ie,Ve;let X=Math.hypot(q,H);if(X<.004)return;let ne=w().eau,Me=Math.min(.5,X)*(1.25-.55*ne.sale.value)*(((Ie=n.force)==null?void 0:Ie.call(n))||1),Ge=((Ve=n.salit)==null?void 0:Ve.call(n))??1,j=!1;if(l.phase==="frotte"){for(let de of l.taches)de.pv>0&&Math.hypot(de.x-F,de.y-U)<.3+de.r*.5&&(de.pv-=Me*{huile:1.5,sauce:1.7,noir:1,grain:3}[de.sorte],j=!0);if(Math.hypot(F,U)<.95&&l.mousse.length<190)for(let de=0;de<2;de++){let We=y(0,6.28),zt=y(0,.24),Xe=F+Math.cos(We)*zt,At=U+Math.sin(We)*zt;Math.hypot(Xe,At)<.9&&l.mousse.push({x:Xe,y:At,r:y(.04,.12)})}}else{let de=l.mousse.length;l.mousse=l.mousse.filter(We=>{if(Math.hypot(We.x-F,We.y-U)>.27)return!0;We.y+=X*.3;let zt=Math.hypot(We.x,We.y);return zt>.86&&(We.x*=.86/zt,We.y*=.86/zt),Math.random()>Me*4}),j=l.mousse.length<de}j&&(l.fige=0,_(),A());let he=f;Math.random()<.35&&n.eclats.jet(he.x+F*os,he.y+.05,he.z+U*os,l.phase==="frotte"?16055295:11066608,2,{force:.5,taille:l.phase==="frotte"?.007:.005,monte:.6,chute:l.phase==="frotte"?1.2:4}),l.bruit=(l.bruit||0)-X,l.bruit<0&&(l.bruit=.35,n.sfx(l.phase==="frotte"?"frotte":"eau")),ne.onde.value=1,S()}function S(){var H;let F=f,U=w().eau,q=((H=n.salit)==null?void 0:H.call(n))??1;g()<.04&&(l.phase==="frotte"?(l.taches=[],U.sale.value=Math.min(1,U.sale.value+.09*q),l.phase="rince",l.mousse0=Math.max(1,l.mousse.length),l.slide=1,l.fige=0,_(),A(),n.sfx("pop")):(l.mousse=[],_(),U.sale.value=Math.min(1,U.sale.value+.05*q),l.faites++,n.propre(),n.eclats.jet(F.x,F.y+.08,F.z,16777215,16,{force:1,taille:.006,monte:1.6}),n.sfx("coin"),E()))}let C=F=>{let U=n.toile.getBoundingClientRect();if(p.set((F.clientX-U.left)/(U.width||1)*2-1,1-(F.clientY-U.top)/(U.height||1)*2),h.setFromCamera(p,n.camera),u.constant=-(f.y+.05),!h.ray.intersectPlane(u,d))return null;let q=(d.x-f.x)/os,H=(d.z-f.z)/os,X=Math.min(1,.95/Math.max(.01,Math.hypot(q,H)));return[q*X,H*X]};function R(F=2){if(!l.on)return;let[U,q]=l.doigt||[0,0],H=X=>Math.hypot(X.x-U,X.y-q);l.fige=0,l.phase==="frotte"?l.taches.filter(X=>X.pv>0).sort((X,ne)=>H(X)-H(ne)).slice(0,F).forEach(X=>{if(X.pv-=.5,l.mousse.length<190)for(let ne=0;ne<3;ne++)l.mousse.push({x:X.x*.9+y(-.08,.08),y:X.y*.9+y(-.08,.08),r:y(.04,.12)})}):l.mousse.sort((X,ne)=>H(X)-H(ne)).splice(0,Math.max(2,Math.ceil((l.mousse0||1)*.02*F))),_(),A(),S()}let I=F=>{var U,q;return l.on&&!((q=(U=F.target)==null?void 0:U.closest)!=null&&q.call(U,"#lave button"))},D=F=>{if(!(!I(F)||l.bas)){if(l.bas={t:0},l.ecran=[F.clientX,F.clientY],l.course=0,l.doigt=C(F),l.doigt){let[U,q]=l.doigt;for(let H=0;H<2&&l.on;H++)v(U,q,.16,0)}R()}},B=F=>{if(!I(F)||!l.bas)return;l.ecran||(l.ecran=[F.clientX,F.clientY]);let U=Math.hypot(F.clientX-l.ecran[0],F.clientY-l.ecran[1])/Math.max(1,Math.min(innerWidth,innerHeight));l.ecran=[F.clientX,F.clientY],U>0&&(l.bas.t=0);let q=C(F);if(q&&!l.doigt)l.doigt=q;else if(q){let[H,X]=q,[ne,Me]=l.doigt,Ge=Math.hypot(H-ne,X-Me);if(Ge>=.01){let j=Math.max(1,Math.ceil(Ge/.15));for(let he=1;he<=j&&l.on;he++)v(ne+(H-ne)*he/j,Me+(X-Me)*he/j,(H-ne)/j,(X-Me)/j);l.on&&(l.doigt=q)}}for(l.course+=U;l.on&&l.course>.12;)l.course-=.12,R()},k=()=>{l.doigt=l.bas=l.ecran=null};addEventListener("pointerdown",D,!0),addEventListener("pointermove",B,!0),addEventListener("pointerup",k,!0);let $=F=>{if(!I(F))return;F.cancelable&&F.preventDefault();let U=F.touches[0];if(!U)return;let q={clientX:U.clientX,clientY:U.clientY,target:F.target};l.bas?B(q):D(q)};for(let F of["touchstart","touchmove"])addEventListener(F,$,{passive:!1,capture:!0});for(let F of["touchend","touchcancel"])addEventListener(F,U=>{var q;(q=U.touches)!=null&&q.length||k()},!0);return l.update=F=>{var X;for(let ne of Object.values(n.bassins))ne.eau.onde.value=Math.max(0,ne.eau.onde.value-F*.8);if(!l.on||(l.t+=F,l.fige=(l.fige||0)+F,l.fige>6&&!n.el.classList.contains("aide")&&(A(),l.signale||(l.signale=!0,(X=n.bloque)==null||X.call(n))),l.bas&&(l.bas.t+=F)>.3&&(l.bas.t=0,R(1),!l.on)))return;l.slide=Math.max(0,l.slide-F*2.2);let U=w().pos;f.set(U.x,U.y+.045-l.slide*.09+Math.sin(l.t*2.1)*.004,U.z),e.position.copy(f),t.rotation.z=Math.sin(l.t*1.7)*.02;let[q,H]=l.doigt||[.95,.35];o.visible=l.phase==="frotte",o.position.x+=(q*os-o.position.x)*Math.min(1,F*22),o.position.z+=(H*os-o.position.z)*Math.min(1,F*22),o.position.y=l.doigt?.052:.075,o.rotation.y=.5+(l.doigt?Math.sin(l.t*9)*.25:0),x.set(U.x,U.y+.47,U.z-.25),n.camera.position.lerp(x,Math.min(1,F*7)),n.camera.rotation.set(-1.1,Math.PI,0,"YXZ")},l._frotter=v,l}var Zs={CLIENT_PAS_POISSON:["Issa, tu as oubli\xE9 mon poisson ?","Atti\xE9k\xE9 seul c'est pour qui ?","Patron, le thon est parti o\xF9 ?"],CLIENT_MAUVAIS_BAC:["J'ai demand\xE9 {prix}, pas \xE7a !","C'est pas le bac de {prix} \xE7a.","Eh, {prix} c'est l\xE0-bas, pas ici."],CLIENT_TROP_PETIT_REFUS:["{prix} pour \xE7a ? Je prends pas !","Trop petit pour {prix}, garde \xE7a.","Je vais pas payer {prix} pour \xE7a."],CLIENT_PETIT_RALE:["Petit hein, mais bon je paie.","Tu as serr\xE9, mais je prends.","\xC7a a r\xE9tr\xE9ci, mais c'est bon."],CLIENT_MANQUE_ATTIEKE:["J'ai demand\xE9 {att} d'atti\xE9k\xE9, compl\xE8te !","C'est pas assez pour {att}, patron.","Ajoute un peu sur mon {att}."],CLIENT_MANQUE_GARNITURE:["Oignon-tomate est o\xF9, chef ?","Mets un peu oignon-tomate dessus.","Garba sans oignon-tomate, \xE7a manque."],CLIENT_MANQUE_CUBE:["J'ai pay\xE9 cube, mets dedans !","Mon cube est rest\xE9 o\xF9 ?","N'oublie pas mon cube, patron."],CLIENT_MANQUE_MAYO:["Et ma mayo alors ?","Mets un sachet de mayo.","J'ai besoin de mayo dessus."],CLIENT_MANQUE_HUILE:["Arrose avec l'huile du poisson.","Un peu d'huile dessus, stp.","C'est sec, mets l'huile."],CLIENT_VEUT_ASSIETTE:["Je mange ici, donne assiette.","Pas sachet, mets sur assiette.","Je vais m'asseoir, donne assiette."],CLIENT_VEUT_SACHET:["C'est pour emporter, mets en sachet.","Donne sachet, je mange \xE0 la maison.","Pas assiette, je pars avec."],CLIENT_ATTACHER:["Attache \xE7a dans sachet noir, patron.","Mets dans le sachet noir et noue.","Emballe-moi \xE7a bien, chef."],CLIENT_MERCI:["Merci Issa, c'est carr\xE9 !","Dieu te b\xE9nisse, \xE0 demain.","Propre, je vais me r\xE9galer."],CLIENT_GROS_MORCEAU:["Ah, tu as gros c\u0153ur !","\xC7a c'est du garba de lat\xE9 !","Merci patron, \xE7a d\xE9passe m\xEAme."],CLIENT_FACHE_PART:["Trop long, je vais ailleurs !","J'ai attendu pour rien, bye.","C'est bon, je mange plus."],CLIENT_PAS_EAU:["La carafe est vide, chef.","Y a plus d'eau ici.","Remplis la carafe, on a soif."],CLIENT_PAS_CARAFE:["Y a m\xEAme pas carafe ici.","Pose une carafe sur la table.","L'eau est o\xF9, patron ?"],APPRENTI_PLUS_THON:["Patron, y a plus de thon.","Stock fini, faut ravitailler.","Plus rien \xE0 couper ici."],APPRENTI_PLATEAU_PLEIN:["Passoire pleine, faut ranger dans bacs.","\xC7a d\xE9borde, viens vider \xE7a.","Range les poissons, patron."],APPRENTI_VIRE:["D'accord patron, je vais me chercher.","C'est comme \xE7a ? Bonne chance.","Ok, merci pour tout."],APPRENTI_FORME:["Maintenant je vais vite, chef !","J'ai compris le coup, patron.","Regarde comment je g\xE8re \xE7a."],CHERCHEUR_TRAVAIL:["Patron, y a pas petite place ?","Je peux couper poisson pour toi.","Donne-moi travail, je vais pas mentir."],EMBAUCHE:["Merci patron, je te d\xE9\xE7ois pas !","C'est valid\xE9, je commence tout de suite.","On est ensemble, chef."],PLUS_ASSIETTES:["Y a plus d'assiette propre ici !","Cuvette vide, faut laver vite.","Assiettes finies, on sert sur quoi ?","Patron, z\xE9ro assiette propre l\xE0."],EAU_SALE:["Eau de vaisselle est trop noire.","Change l'eau, \xE7a lave plus.","Trop de gras, faut vider \xE7a.","Eau l\xE0 d\xE9go\xFBte, mets propre."],POUBELLE_PLEINE:["Poubelle d\xE9borde, faut aller vider !","\xC7a tombe d\xE9j\xE0, sortez \xE7a.","Ordures montent, \xE7a pue ici.","Poubelle pleine, faut attacher sac."],TABLE_PROPRE:["Table brille, pr\xEAt pour client.","Essuy\xE9e nickel, z\xE9ro miette.","Propre comme miroir, au suivant.","Voil\xE0, table est bien nette."],PLONGEUSE_EMBAUCHE:["Merci patron, vaisselle va briller !","Je g\xE8re la cuvette, chef.","Pr\xEAte \xE0 frotter, on commence.","C'est valid\xE9, z\xE9ro assiette sale."],SALLE_EMBAUCHE:["Merci chef, je range les tables !","Je veille sur les bancs.","Salle propre, clients vont kiffer."],CLIENT_VITRES:["Oh, clim et vitres ? Classe !","Garbadrome a chang\xE9, c'est chic.","Frais ici, on reste longtemps."],VIDER_ASSIETTE:["Perte s\xE8che, on jette \xE7a.","Tant pis, \xE7a part \xE0 poubelle.","Dommage, on recommence propre."],CLIENT_MANQUE_OEUF:["J'ai pay\xE9 \u0153uf bouilli, il est o\xF9 ?","Et mon \u0153uf alors, patron ?","Tu as oubli\xE9 mon \u0153uf dessus."],CLIENT_MANQUE_EAU:["Mon sachet d'eau de 50 F !","Et mon eau fra\xEEche, chef ?","Tu as oubli\xE9 mon sachet d'eau."],CLIENT_MANQUE_BIDON:["J'ai demand\xE9 bidon de 100 F.","Mon bidon d'eau est rest\xE9 o\xF9 ?","Donne mon bidon d'eau, patron."],WAVE_ENVOIE:["Je fais Wave de {prix}.","Patron, je t'envoie {prix} par Wave.","Attends, je balance {prix} sur Wave."],WAVE_RESEAU_LENT:["Calme-toi, r\xE9seau est lent mais j'ai pay\xE9 !","C'est d\xE9j\xE0 parti, regarde bien.","Minute, notification va tomber bient\xF4t."],WAVE_PRIS_LA_MAIN:["Pardon chef, voil\xE0 ton cash !","Eh, j'avais oubli\xE9 d'appuyer, tiens.","C'\xE9tait blague hein, prends esp\xE8ces."],WAVE_FUIT:["Il a pris la fuite avec le garba !","Le malin a couru sans payer !","Disparu ! Il a mang\xE9 \xE0 l'\u0153il !"],POURBOIRE:["Tiens, garde {prix} pour le courage.","Prends {prix} dessus, c'est propre.","Voil\xE0 {prix}, tu g\xE8res trop."],AMELIORATION:["Nouveau mat\xE9riel pos\xE9, le garbadrome monte !","C'est carr\xE9 maintenant, au travail !"],CLIENT_SE_SERT:["Je me sers moi-m\xEAme, c'est {prix} hein !","Regarde, j'ai pris dans {prix} direct.","Patron, j'ai choisi dans {prix}, \xE7a va."],TRICHEUR_DEMASQUE:["Pardon Issa, j'ai pris dans {prix} sans faire expr\xE8s.","Ok, tu m'as vu, je paie {prix} alors.","Pardon chef, mon \u0153il a gliss\xE9 sur {prix}."],FAUSSE_ACCUSATION:["Moi tricheur ? Tu m'insultes, je pars !","Regarde bien avant de parler, c'est fini.","Je suis pas voleur, garde ton garba !"],VOLEUR_CUBE_ATTRAPE:["Eh, pose ce cube l\xE0 tout de suite !","Mon cube est pas gratuit, l\xE2che \xE7a !","Tu crois je te vois pas prendre cube ?"],VOLEUR_CUBE_REUSSI:["Un cube a disparu pendant le rush.","Le comptoir a perdu un cube sans bruit.","Un malin a fil\xE9 avec un cube."],GROUPE_COMMANDE:["On a 700 F, fais un seul garba.","Cinq personnes, 700 F, on va partager \xE7a.","Garba de 700 F avec deux fourchettes, stp."],GROUPE_MERCI:["Merci chef, on va partager \xE7a bien !","C'est carr\xE9, chacun va go\xFBter son coin.","Dieu te b\xE9nisse, on revient avec monnaie."],RAJOUT_DEMANDE:["Patron, rajoute un peu de {quoi} stp !","Garbatigui, j'ai besoin de {quoi} encore.","Chef, envoie un petit {quoi} l\xE0-bas."],RAJOUT_MERCI:["Voil\xE0 ! Maintenant le garba est complet.","Merci patron, \xE7a va caler le ventre.","Tu as gros c\u0153ur, merci pour le {quoi}."],POISSON_CADEAU:["Oh, cadeau ? Je vais jamais t'oublier !","Merci Issa, demain je ram\xE8ne mes amis.","Trop gentil, c'est toi mon garbatigui officiel."],NIVEAU_SUPERIEUR:["Niveau valid\xE9 ! Le carrefour parle de toi !","Nouveau niveau, la marmite chauffe encore plus !","Bravo Issa, le garbadrome passe au sup\xE9rieur !"],OBJECTIF_RATE:["Objectif rat\xE9, mais demain on fait casser !","Caisse serr\xE9e aujourd'hui, garde courage pour demain.","Pas grave, m\xEAme le thon a mauvais jours."],CLIENT_MOI_DABORD:["Issa, c'est moi d'abord !","Patron, l\xE8ve les yeux sur moi !","Garbatigui, sers-moi vite, je pars !","Eh chef, je suis press\xE9 l\xE0 !","C'est moi j'ai lev\xE9 main !"],CLIENT_ARRIVE_AVANT:["Eh, je suis l\xE0 avant lui !","Pourquoi il passe avant moi ?","Tu vois pas mon visage ici ?","C'est quel d\xE9sordre \xE7a, Issa ?","Moi j'ai attendu pour rien ?"],CLIENT_POUSSE:["Pardon, laissez-moi toucher comptoir !","Petit passage, je paie cash !","D\xE9calez un peu, on est ensemble !","Je glisse devant, c'est bon !","Poussez pas, je commande vite !"],APPRENTI_PLUS_GAZ:["Patron, bouteille gaz a fini !","Feu coup\xE9, y a plus gaz !","R\xE9chaud froid, gaz est sec !","Chef, faut changer le gaz !"],BOSS_COMMANDE:["Gros thon direct, je paie cash !","Je suis press\xE9, envoie le lourd !"],LATE_COMMANDE:["Garba chic, mets gros thon svp.","Je go\xFBte ton spot, fais propre.","Donne le meilleur bac, chef."],COULE_COMMANDE:["Atti\xE9k\xE9 plus, poisson timide svp.","Y a pas cr\xE9dit aujourd'hui ?","Je partage avec mon gars."],PLUIE:["La pluie tombe, serre sous b\xE2che !","Ciel a perc\xE9, acc\xE9l\xE8re Issa !","Vite, mon garba va prendre eau !","Pluie l\xE0, \xE7a rafra\xEEchit le ventre."],PLUIE_VENDEUR:["Attention, la boue va g\xE2ter sol !","Essuyez les pieds, \xE7a glisse !","Boue monte, levez les bancs !","Gardez vos chaussures, \xE7a va salir."],APPRENTI_PLUS_HUILE:["Plus d'huile pour frire, chef !","Marmite s\xE8che, huile a fini !"],BLAGUE_ATTENTE:["Mon ventre gronde plus fort que les travaux du m\xE9tro.","En 2026, le garba reste la seule valeur s\xFBre ici.","M\xEAme avec la 5G, ton atti\xE9k\xE9 met trop longtemps !","Tu attends ton thon ou tu attends le pont ?","Petit piment seulement, sinon mon estomac va crier.","On dirait tu vas \xE9pouser ce morceau de thon.","\xC0 Abidjan, midi sans garba c'est une journ\xE9e perdue.","J'ai faim depuis la saison des pluies pass\xE9e !"],BLAGUE_TABLE:["Ce thon est tellement frais qu'il va nager encore.","Ajoute l'huile, mon moral est d\xE9j\xE0 bas aujourd'hui.","L'oignon cru l\xE0, c'est mon bouclier contre le stress.","Manger avec les mains, c'est \xE7a le vrai luxe.","Attention, ne regarde pas mon dernier morceau de poisson.","Le piment l\xE0 pique comme un message sans r\xE9ponse.","Mon docteur interdit, mais mon c\u0153ur r\xE9clame ce garba.","C'est plus bon que le buffet d'un grand mariage !"],BLAGUE_REPONSE:["Haha, toi tu connais trop bien le quartier !","Arr\xEAte \xE7a, tu vas me faire \xE9touffer de rire.","Ah oui, l\xE0 tu as frapp\xE9 fort vraiment !","Mon ami, tu m\xE9rites une m\xE9daille de la blague.","Vraiment, Abidjan a ses propres com\xE9diens gratuits !","Haha, dis \xE7a encore quand le chef aura le dos tourn\xE9."],BLAGUE_BAKARY:["Je grille le thon, je grille pas les c\u0153urs !","Si \xE7a br\xFBle, c'est que tu as parl\xE9 trop.","Mon poignet est rapide comme le r\xE9seau fibre optique.","L'huile est chaude, recule ton joli bazin un peu !","Ici, je tourne le poisson mieux qu'un DJ.","Doucement, chef, je suis en plein mode turbo !"],STATUTS:["Apprenti coupeur d'oignons","Plongeur de bassines","Ma\xEEtre du petit piment","As de la spatule","Souffleur de braise","Doseur d'atti\xE9k\xE9","Ma\xEEtre friteur","Chef de l'huile chaude","Patron de la table","Boss du carrefour","Roi du garbadrome","L\xE9gende d'Abidjan 2026"],NIVEAU_GAGNE:["Bravo chef, tout le quartier parle de ton thon !","Tu g\xE8res le carrefour mieux que le maire !","F\xE9licitations patron, ta table ne d\xE9semplit jamais !","Respect, m\xEAme en 2026 personne ne te bat ici.","Tu es pass\xE9 grand ma\xEEtre du sachet noir !","Longue vie au meilleur garbadrome de toute la commune !"],CLIENT_CHIC:["Faites-moi un garba propre, sans tacher ma chemise.","Je veux le meilleur poisson, le prix importe peu.","Un peu de piment, j'ai une r\xE9union apr\xE8s midi.","Vos serviettes sont o\xF9 ? Ma tenue est toute neuve.","M\xEAme \xE0 Abidjan 2026, rien ne vaut ce plat.","Emballez bien le tout pour le bureau, s'il vous pla\xEEt."],BOSS_VOITURE:["Garde la voiture, je prends mon thon bien chaud.","Chef, mets-moi le gros thon pour la route.","M\xEAme dans mon gros 4x4, je pense au garba.","Mon chauffeur m'a dit que ton garba est propre.","Fais vite, le chauffeur attend moteur tournant dehors."],VENDEUSE_RUE:["Eau glac\xE9e, fra\xEEche comme la clim !","Bananes douces, venez prendre !","Arachides grill\xE9es toutes chaudes !","Glace, eau pure, rafra\xEEchis-toi !","Prends tes arachides pour la route !","Belles bananes m\xFBres, pas cher !"],VENDEUSE_MAIS:["Ma\xEFs brais\xE9 tout chaud, viens go\xFBter !","Bon ma\xEFs grill\xE9 au charbon !","Ma\xEFs doux et bien craquant ici !","Qui veut du ma\xEFs bien chaud ?"],PLUIE_SACS:["Vite, rentrez les sacs, la pluie arrive !","Attention, le ciel noircit, sauvez les sacs !","L'orage gronde, les sacs sont dehors !","Rentre les marchandises avant les premi\xE8res gouttes !"],SAC_MOUILLE:["A\xEFe, le sac est tout mouill\xE9 !","L'eau a touch\xE9 le sac, vite !","Oh non, la pluie a tremp\xE9 \xE7a !"],SAC_GATE:["C'est g\xE2t\xE9, le sac est perdu.","Trop tard, ce sac est bon pour la poubelle.","Dommage, l'eau a tout d\xE9truit ici."],HEURE_MIDI:["Midi sonne, la foule arrive !","Pr\xE9parez les bacs, c'est le grand rush !","Tout le quartier a faim maintenant !"],HEURE_SOIR:["La nuit tombe, allumez les lampes !","Le soleil se couche, l'ambiance monte !","Soir\xE9e \xE0 Abidjan, les clients reviennent !"],HEURE_FERME:["Il est 22 heures, on ferme !","Rideau baiss\xE9, merci \xE0 demain !","Fin de service, rangez la table !"],ASSIETTES_POSEES:["Pose ici, on lavera tout apr\xE8s.","Empile l\xE0, pas le temps maintenant.","Laisse dans le coin, priorit\xE9 aux clients !"],ASSIETTES_TROP:["Attention, la pile va tomber !","Trop d'assiettes sales, il faut laver !","\xC7a d\xE9passe la table, au lavage vite !"],OIGNON_COUPE:["A\xEFe, cet oignon me pique les yeux !","Je pleure, mais c'est pas le chagrin !","Ces oignons d'Abidjan sont trop forts !","Vite un mouchoir, mes yeux br\xFBlent !"],LIVREUR:["Vite chef, le client m'attend en haut !","Emballe rapide, mon moteur tourne !","Priorit\xE9 livraison, le trafic va bloquer !","C'est pr\xEAt ? Je dois tracer !"],CRITIQUE:["Attends, je filme d'abord pour mes abonn\xE9s !","Trop styl\xE9 ce thon, regardez ce croustillant !","Faites un joli plat bien photog\xE9nique !","Abidjan 2026 valide fort ce garbadrome !"],MATCH:["Allez les \xC9l\xE9phants, tirez au but !","Oh non, comment il a rat\xE9 \xE7a !","Goooal ! Le quartier va trembler ce soir !","Silence, c'est le penalty d\xE9cisif !"],SALUT_PASSANT:["Bon courage chef, bonne journ\xE9e !","On dit quoi le patron ?","\xC0 tout \xE0 l'heure, garde ma part !","Que la journ\xE9e soit bonne, chef !","Salut le boss, \xE7a chauffe bien !"],COACH:["Bienvenue petit, ici commence ta vraie vie.","Va vite chercher les sacs dehors.","Range bien le thon, chaque pi\xE8ce compte.","Coupe l'oignon et la tomate bien fin.","Balaie \xE7a bien, le garba aime la propret\xE9.","Vide la pelle, sors \xE7a au grand bac.","Remplis la carafe, le client a d\xE9j\xE0 soif.","Cherche l'eau au robinet, la barrique crie famine.","Classe le poisson proprement dans les bacs.","Regarde ton t\xE9l\xE9phone, v\xE9rifie ce qui reste l\xE0.","Ouvre la boutique, le quartier attend.","Sers le client avec un grand sourire.","Lave les assiettes, la propret\xE9 attire.","Essuie la table, autre client va s'asseoir.","Ferme tout et compte ton argent."],LECON:["","","","","","","Mets huile dedans, le poisson va coller.","Change cette eau, c'est devenu bouillon de vaisselle.","Commande au march\xE9 maintenant, sinon rupture assur\xE9e.","Gaz va finir, pr\xE9vois bouteille de secours.","V\xE9rifie ton t\xE9l\xE9phone, on ne devine jamais.","Coupe oignon et tomate, piment attend pas."],FIN_JOURNEE:["Bilan du jour \xB7 Les comptes","Fin de journ\xE9e \xB7 Caisse d'Issa","Cl\xF4ture \xB7 Recette et pertes"]};function Se(n,e={}){let t=Zs[n];return t[Math.floor(Math.random()*t.length)].replace(/\{(\w+)\}/g,(s,r)=>e[r]===void 0?"":typeof e[r]=="number"?`${e[r]} F`:e[r])}var Iy={2:[{img:"ui/mobilemoney",t:"Paiements Wave",d:"V\xE9rifie sur ton t\xE9l\xE9phone que l'argent est arriv\xE9"},{img:"shop/bache",t:"B\xE2che, bassines, \xE9tag\xE8re\u2026",d:"De nouveaux articles \xE0 la Boutique"},{img:"market/attieke",t:"Rajouts",d:"Les clients redemandent pendant le repas"}],3:[{img:"ui/fish",t:"Ils se servent seuls",d:"Regarde bien dans quel bac ils prennent"},{img:"shop/table3",t:"Une 3e table",d:"Et les plantes, la sono, le cong\xE9lateur"},{img:"shop/plateau",t:"Grand plateau",d:"Quatre assiettes d'un coup"}],4:[{img:"ui/cube_box",t:"Voleurs de cubes",d:"Garde un \u0153il sur la bo\xEEte"},{img:"shop/lambris",t:"Lambris et carrelage",d:"Le lieu devient propre"},{img:"ui/shop",t:"Les boss viennent en voiture",d:"Ils sont press\xE9s mais paient bien"}],5:[{img:"ui/staff",t:"Aides \xE0 engager",d:"Salle et vaisselle"},{img:"market/billets",t:"Bandes de cinq",d:"700 F pour tout le monde"},{img:"shop/tele",t:"T\xE9l\xE9 et \xE9vier",d:"Les soirs de match, \xE7a d\xE9borde"}],6:[{img:"ui/market",t:"Livreurs \xE0 moto",d:"Commandes \xE0 emporter, pay\xE9es 40 % de plus"},{img:"shop/comptoir",t:"Comptoir carrel\xE9",d:"Et la porcelaine, la terrasse"}],7:[{img:"ui/goal",t:"Soirs de match",d:"Double affluence quand la t\xE9l\xE9 marche"},{img:"shop/facade",t:"Le quartier te conna\xEEt",d:"Les passants te saluent"}],8:[{img:"shop/vitres",t:"Vitrer le garbadrome",d:"La pluie et la poussi\xE8re restent dehors"}],9:[{img:"ui/goal",t:"La critique du garba",d:"Elle filme tout : sers-la vite et bien"}],10:[{img:"shop/clim",t:"Le climatiseur",d:"Une fois le lieu vitr\xE9"}],11:[{img:"market/billets",t:"Client\xE8le de bureau",d:"Plus de boss, plus de pourboires"}],12:[{img:"ui/level",t:"Grand patron",d:"Tout Abidjan conna\xEEt ton nom"}]},St=(n,e,t,i,s,r)=>({id:n,lvl:e,price:t,name:i,desc:s,needs:r}),po=[St("affiches",1,4e3,"Affiches et calendrier","\xC7a habille les murs et \xE7a fait rire (+3 % patience)"),St("toile",1,6e3,"Toile cir\xE9e neuve","Sur le comptoir et les tables (+3 % patience)"),St("assiettes",1,8e3,"4 assiettes en plus","Tu tiens plus longtemps avant la vaisselle"),St("lampes",1,1e4,"Trois ampoules","Le soir, on y voit et les clients restent"),St("glaciere",1,12e3,"Glaci\xE8re et eau en sachet","Sachets d'eau fra\xEEche \xE0 50 F"),St("savon",2,9e3,"Savon liquide","La graisse part deux fois plus vite"),St("bassines",2,14e3,"Bassines neuves","L'eau se salit deux fois moins vite"),St("etagere",2,15e3,"\xC9tag\xE8re murale","Cubes et mayo rang\xE9s : moins de vols"),St("oeufs",2,15e3,"\u0152ufs bouillis","Des clients ajoutent un \u0153uf (100 F)"),St("bidons",2,18e3,"Bidons d'eau","Petites bouteilles \xE0 100 F","glaciere"),St("ventilo",2,25e3,"Ventilateur","Les clients patientent plus (+15 %)"),St("bache",2,28e3,"B\xE2che de devant","La pluie ne g\xE2te plus les sacs ni la cour"),St("plantes",3,12e3,"Plantes vertes","Un peu de fra\xEEcheur (+4 % patience)"),St("plateau",3,28e3,"Grand plateau","Tu portes 4 assiettes au lieu de 2"),St("peinture",3,35e3,"Peinture neuve","Murs propres (+10 % patience)"),St("table3",3,4e4,"3e table et bancs","Deux places assises en plus"),St("sono",3,42e3,"Sono","Musique : \xE7a danse et \xE7a attire du monde"),St("enseigne",3,45e3,"Enseigne lumineuse","On te voit de loin, surtout le soir"),St("congel",3,11e4,"Cong\xE9lateur","Eau glac\xE9e, et le thon ne se g\xE2te plus la nuit"),St("tables",4,48e3,"Belles tables","Des clients laissent un pourboire"),St("facade",4,55e3,"Fa\xE7ade repeinte","Muret, poteaux et devanture (+ de clients)","peinture"),St("lavabo",4,6e4,"Lavabo","Les clients se lavent les mains (+10 % patience)"),St("lambris",4,7e4,"Plafond en lambris","Fini la t\xF4le au-dessus de la t\xEAte (+5 % patience)","peinture"),St("distrib",4,75e3,"Distributeur d'eau","Carafes remplies sans aller au robinet","bidons"),St("carreaux",4,9e4,"Carrelage neuf","Le sol se salit moins (+5 % patience)"),St("evier",5,95e3,"\xC9vier inox","Eau courante : plus de seau pour la vaisselle","bassines"),St("tele",5,11e4,"T\xE9l\xE9vision","Le foot passe : on patiente (+20 %) et on revient"),St("machine",5,12e4,"Machine \xE0 d\xE9couper","Bakary d\xE9coupe deux fois plus vite"),St("porcelaine",6,65e3,"Assiettes en porcelaine","4 assiettes de plus, et \xE7a donne du pourboire","assiettes"),St("bacs",6,85e3,"Bacs inox","Le poisson reste chaud (+5 % patience)"),St("terrasse",6,9e4,"Terrasse","Banc et parasol : on attend dehors \xE0 l'ombre"),St("comptoir",6,13e4,"Comptoir carrel\xE9","Un vrai comptoir de restaurant (+8 % patience)","bacs"),St("vitres",8,35e4,"Vitrer le garbadrome","Fa\xE7ade vitr\xE9e et devanture couverte (+10 % patience)","carreaux"),St("clim",10,6e5,"Climatiseur","Le grand luxe (+25 % patience)","vitres")],Ly={affiches:.03,toile:.03,lampes:.02,plantes:.04,ventilo:.15,peinture:.1,sono:.06,lavabo:.1,lambris:.05,carreaux:.05,congel:.05,tele:.2,bacs:.05,terrasse:.08,comptoir:.08,vitres:.1,clim:.25},T0=n=>4e3*n,_w={8:.85,9:.75,10:.85,11:1.15,12:1.7,13:1.6,14:1,15:.75,16:.8,17:1,18:1.25,19:1.6,20:1.4,21:.8},bw={1:{n:2,lent:2.8,pat:1.6,mot:"Premier jour : peu de monde, le quartier ne te conna\xEEt pas encore."},2:{n:3,lent:2.1,pat:1.35,mot:"Le bouche-\xE0-oreille commence, un peu plus de monde aujourd'hui."},3:{n:3,lent:1.7,pat:1.25,mot:"Ton nom commence \xE0 tourner dans le quartier."},4:{n:4,lent:1.4,pat:1.15},5:{n:4,lent:1.2,pat:1.1}},dd=(n,e)=>bw[n]??{n:Math.min(7,4+Math.floor(e/3.5)),lent:1,pat:1},w0=n=>_w[Math.floor(n/60)]??.6,Js=n=>`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,zi=480,Zl=1320,hd=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},fd=n=>hd(1080,1160,n)+(1-hd(350,410,n)),Dy=n=>hd(1e3,1090,n)*(1-hd(1105,1155,n));Wh(45);{let n=0,e=t=>t.then(()=>Wh(45+6*++n));await Promise.all([...["homme","femme"].map(t=>e(Wv(t))),...["rue","articles","atelier","resto","livraison","thon"].map(t=>e(o0(t))),e(o0("details",!0))]),(!Hl("homme")||!Hl("femme")||!wt("Passoire"))&&Ov(new Error("mod\xE8les non charg\xE9s"))}Lv();var tn=new Hh({antialias:!Kr,powerPreference:"high-performance"});tn.setPixelRatio(Math.min(window.devicePixelRatio,Kr?1:1.6));tn.setSize(En.w,En.h,!1);tn.shadowMap.enabled=!Kr;tn.shadowMap.type=Yu;tn.shadowMap.autoUpdate=!1;tn.outputColorSpace=Xt;document.body.prepend(tn.domElement);Nv(tn.domElement);var Z=new Wa;Z.background=new Pe(11127776);Z.fog=new cl(13162204,26,78);var Ze=new Un(70,En.w/En.h,.05,160),b_=()=>{Ze.aspect=En.w/En.h,Ze.fov=Ze.aspect<1?88:70,Ze.updateProjectionMatrix()};b_();Z.add(Ze);var Id=new Ja(16774368,7033920,1.1);Z.add(Id);var Is=new Ka(16773072,2.2);Is.position.set(6,10,8);Is.castShadow=!0;Is.shadow.mapSize.set(1024,1024);Object.assign(Is.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});Z.add(Is);var Zn=[],oe=[];function at(n,e=.85){return new Oe({color:n,roughness:e})}function ke(n,e,t,i,s,r,a,{solid:o=!1,parent:l=Z}={}){let u=new ce(new dt(n,e,t),typeof i=="number"?at(i):i);return u.position.set(s,r+e/2,a),u.castShadow=u.receiveShadow=!0,l.add(u),o&&Zn.push({x0:s-n/2,x1:s+n/2,z0:a-t/2,z1:a+t/2}),u}function ln(n,e,t,i,s,r,a,{solid:o=!1,seg:l=24,parent:u=Z}={}){let h=new ce(new hn(n,e,t,l),typeof i=="number"?at(i):i);return h.position.set(s,r+t/2,a),h.castShadow=h.receiveShadow=!0,u.add(h),o&&Zn.push({x0:s-e,x1:s+e,z0:a-e,z1:a+e}),h}function hc(n,{w:e=512,h:t=256,bg:i="#fff7e0",fg:s="#3a210b",font:r="bold 64px sans-serif",border:a=null}={}){let o=document.createElement("canvas");o.width=e,o.height=t;let l=o.getContext("2d");l.fillStyle=i,l.fillRect(0,0,e,t),a&&(l.strokeStyle=a,l.lineWidth=14,l.strokeRect(7,7,e-14,t-14)),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";let u=Array.isArray(n)?n:[n];u.forEach((p,d)=>{l.font=typeof r=="string"?r:r[d],l.fillText(p,e/2,t*(d+1)/(u.length+1))});let h=new ni(o);return h.colorSpace=Xt,h.anisotropy=4,h}function dc(n,e,t,i,s,r,a=0,o={}){let l=new ce(new qn(e,t),new Oe({map:hc(n,o),roughness:.9}));return l.position.set(i,s,r),l.rotation.y=a,Z.add(l),l}var Ft=7,lt=8,Ci=2.7,j0=1.75;function Mw(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#6e5a44",t.fillRect(0,0,256,256);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*64,o=r*64;n&&(s*7+r*3)%5===0||(t.fillStyle=n?(s+r)%2?"#bcae92":"#a8977a":(s+r)%2?"#d9c9a8":"#bfa985",t.beginPath(),n&&(s+r*2)%3===0?(t.moveTo(a+2,o+2),t.lineTo(a+62,o+2),t.lineTo(a+62,o+40),t.lineTo(a+38,o+62),t.lineTo(a+2,o+62)):t.rect(a+2,o+2,60,60),t.fill(),n&&(t.strokeStyle="rgba(60,45,30,.8)",t.lineWidth=1.5,t.beginPath(),t.moveTo(a+10+s*13%40,o+4),t.lineTo(a+30,o+30),t.lineTo(a+50-r*11%30,o+60),t.stroke()))}let i=new ni(e);return i.wrapS=i.wrapT=zr,i.colorSpace=Xt,i}function Ny(n,e,t){let i=Mw(t);i.repeat.set(Ft/1.2,(e-n)/1.2);let s=new ce(new qn(Ft,e-n),new Oe({map:i,roughness:t?.95:.7}));return s.rotation.x=-Math.PI/2,s.position.set(0,0,(n+e)/2),s.receiveShadow=!0,Z.add(s),s}var Ew=[Ny(-lt/2,j0,!1),Ny(j0,lt/2,!0)],fn=j0+.15,Xd=fn+lt/2,Yd=(fn-lt/2)/2,Sw=Re({color:14256730,roughness:.95},`float a = nn(vB*3.2), b = nn(vB*17.0), y = vB.y; diffuseColor.rgb *= 0.74 + 0.30*a + 0.12*b;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20,0.125,0.08), 0.60*smoothstep(0.42,0.0,y + 0.22*a));
  diffuseColor.rgb *= 1.0 - 0.28*smoothstep(2.1,2.7,y)*smoothstep(0.45,0.7,nn(vec3(vB.x*9.0,y*0.8,vB.z*9.0)));
  float xx = vB.z > 0.0 ? -vB.x : vB.x; float w = 0.07*nn(vB*13.0);
  if (y < 0.64+w && xx > 0.98-w && xx < 1.74-0.78*(y-0.1)+w) { vec2 q = vec2((xx + (mod(floor(y*10.0),2.0))*0.06)/0.12, y*10.0); vec2 f = abs(fract(q)-0.5); diffuseColor.rgb = max(f.x*1.0, f.y) > 0.42 ? vec3(0.30,0.27,0.23) : vec3(0.36,0.115,0.055)*(0.7+0.6*nn(vec3(floor(q),2.0)*3.1)); }`),Tw=Re({color:16777215,roughness:.6},"float a = nn(vB*4.0); vec3 c = vB.y < 1.05 ? vec3(0.05,0.30,0.19) : vB.y < 1.10 ? vec3(0.80,0.52,0.08) : vec3(0.90,0.80,0.58); diffuseColor.rgb = c * (0.93 + 0.09*a);"),M_=[],E_=[],S_=[];function Em(n,e,t,i){for(let s of[-.25,.25]){let r=new ce(new dt(t/2,Ci,.12).translate(0,Ci/2,0),Sw);et(r,"Mur",[t/2,Ci,.125,0]),r.rotation.y=i,r.position.set(n+Math.cos(i)*t*s,0,e-Math.sin(i)*t*s),r.castShadow=r.receiveShadow=!0,Z.add(r),M_.push(r)}}Em(0,-lt/2,Ft,0);Em(-Ft/2,Yd,Xd,Math.PI/2);Em(Ft/2,Yd,Xd,-Math.PI/2);Zn.push({x0:-Ft/2,x1:Ft/2,z0:-lt/2-.06,z1:-lt/2+.06},{x0:-Ft/2-.06,x1:-Ft/2+.06,z0:-lt/2,z1:fn},{x0:Ft/2-.06,x1:Ft/2+.06,z0:-lt/2,z1:fn});var ww=Re({color:16777215,roughness:1},"float a = nn(vB*12.0), b = nn(vB*50.0); diffuseColor.rgb = mix(vec3(0.42,0.37,0.31), vec3(0.62,0.55,0.46), a) * (0.8+0.3*b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24,0.11,0.06), 0.6*smoothstep(0.16,0.0,vB.y+0.05*a));");for(let n of[-1,1]){let e=lt/2-fn,t=et(new ce(new dt(e,.38,.13).translate(0,.19,0),at(10127992)),"Muret",null,wt("Muret")&&ww);t.rotation.y=Math.PI/2,t.position.set(n*Ft/2,0,(fn+lt/2)/2),t.castShadow=t.receiveShadow=!0,Z.add(t),E_.push(t),Zn.push({x0:n*Ft/2-.06,x1:n*Ft/2+.06,z0:fn,z1:lt/2})}var jd=Re({color:8015402,roughness:1},"float g = nn(vec3(vB.x*45.0, vB.y*3.0, vB.z*45.0)); diffuseColor.rgb *= 0.55 + 0.75*g; diffuseColor.rgb *= 0.6 + 0.4*smoothstep(0.0,0.35,vB.y);");for(let n of[-Ft/2+.1,Ft/2-.1])S_.push(et(ke(.13,Ci+.3,.13,8014374,n,0,fn),"Poteau",[.13,Ci+.3,.13,-(Ci+.3)/2],wt("Poteau")&&jd));{let n=new ze,e=Xd+.5,t=Ft+.6,i=4,s=4,r=Re({color:16777215,roughness:.55,metalness:.45},"float a = nn(vec3(vB.x*2.0,1.0,vB.z*1.3)), b = nn(vB*vec3(9.0,9.0,3.0)); vec3 c = vec3(0.50,0.52,0.53)*(0.75+0.35*b); diffuseColor.rgb = mix(c, vec3(0.30,0.105,0.035)*(0.6+0.7*b), smoothstep(0.40,0.72,a*0.7+b*0.35));");if(wt("Tole")){let a=et(new ce(new dt(1,1,1)),"Tole",[t/i+.06,.06,e/s+.12,0]),o=new ci(a.geometry,r,i*s),l=new Pt;for(let u=0;u<i;u++)for(let h=0;h<s;h++)l.position.set((u+.5-i/2)*t/i,(u+h)%2*.012,(h+.5-s/2)*e/s),l.updateMatrix(),o.setMatrixAt(u*s+h,l.matrix);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,n.add(o)}else{let a=new ce(new qn(t,e).rotateX(-Math.PI/2),new Oe({color:10132122,side:vt}));a.castShadow=!0,n.add(a)}for(let a of[-2.6,-.9,.8]){let o=new ce(new dt(t,.09,.07),jd);o.position.set(0,-.05,a),n.add(o)}n.rotation.x=.03,n.position.set(0,Ci+.17,Yd+.25),Z.add(n)}var T_={w:1024,h:288,bg:"#eeece4",fg:"#b0221b",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#1f6b3a"},w_={w:1024,h:288,bg:"#fbfbf7",fg:"#c8201a",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#c9cdcf"},Ls="Garba chez ISSA",sa=null;function Ld(n){let e=n.trim().split(/\s+/);return e.length>1?[e[0].toUpperCase(),e.slice(1).join(" ")]:[n.toUpperCase(),""]}var Sc=fn+.46,Tc=Ci+.6,Aw=ke(3.28,.96,.05,jd,0,Tc-.48,Sc-.035);for(let n of[-1.2,1.2])ke(.06,.9,.05,jd,n,Tc-.55,Sc-.08);var Z0=dc(Ld(Ls),3.2,.9,0,Tc,Sc,0,T_);function A_(){let n=!!c.up.vitres,e=n?3.36:Tc,t=n?lt/2+.12:Sc;Aw.position.set(0,e,t-.035),Z0.position.set(0,e,t),sa&&sa.position.set(0,e,t+.015)}function Sm(n){if(Ls=(n||"").trim().slice(0,24)||"Garba chez ISSA",Z0.material.map=hc(Ld(Ls),T_),Z0.material.needsUpdate=!0,sa){let e=hc(Ld(Ls),w_);sa.material.map=e,sa.material.emissiveMap=e,sa.material.needsUpdate=!0}}var vn=[150,200,250,300,500],fe={x:.15,z:1.2,w:3.5,d:.9,h:.88};if(wt("Comptoir"))et(ke(fe.w,fe.h,fe.d,8018490,fe.x,0,fe.z),"Comptoir",null,di);else{ke(fe.w,.05,fe.d,8018490,fe.x,fe.h-.05,fe.z);for(let n of[-1,1])for(let e of[-1,1])ke(.06,fe.h-.05,.06,5913120,fe.x+n*(fe.w/2-.05),0,fe.z+e*(fe.d/2-.05))}var Rw=ke(fe.w+.04,.03,fe.d+.04,Re({color:16777215,roughness:.5},"vec2 q = fract(vB.xz*vec2(7.0,7.0)) - 0.5; float r = length(q), t = atan(q.y,q.x); vec3 c = vec3(0.36,0.52,0.045); if (r < 0.20+0.07*cos(t*5.0)) c = vec3(0.86,0.80,0.20); if (r < 0.08) c = vec3(0.62,0.08,0.03); diffuseColor.rgb = c;"),fe.x,fe.h,fe.z),Cw=ke(fe.w,fe.h-.12,.02,3095082,fe.x,.05,fe.z+fe.d/2);Zn.push({x0:fe.x-fe.w/2,x1:fe.x+fe.w/2,z0:fe.z-fe.d/2,z1:fe.z+fe.d/2});var Bt=fe.h+.03,Pw=[2068302,2781120,14172202,14721056,8007562];function Zd(n,e,t,i,s,r,a,o=!0){let l=ke(n,e,t,as(i),s,r,a);if(et(l,"Bac",[n,e,t,-e/2]),o){let u=gy(n*.93,e*.86,t*.93,-e/2+.03),h=xy(n*.58,t*.58);h.position.y=-e/2+.018,l.add(u,h),l.userData.passoire=u,l.userData.flaque=h}return l}var ri=vn.map((n,e)=>{let t=fe.x-fe.w/2+.42+e*.66,i=Zd(.6,.17,.46,Pw[e],t,Bt,fe.z+.19);return dc(`${n} F`,.3,.12,t,Bt+.07,fe.z+.455,0,{w:256,h:96,font:"bold 66px sans-serif",bg:"#fff3c4",fg:"#7a1a0a",border:"#7a1a0a"}),dc(`${n}`,.16,.07,t,Bt+.07,fe.z-.035,Math.PI,{w:192,h:84,font:"bold 62px sans-serif",bg:"#fff3c4",fg:"#7a1a0a"}),i}),fa=ln(.36,.28,.2,as(8007454),fe.x-1.1,Bt,fe.z-.22);et(fa,"Bassine");et(ln(.33,.33,.04,15985362,fe.x-1.1,Bt+.17,fe.z-.22),"Attieke",[.64,.15,.64,-.03],wt("Attieke")&&ql);var fc=fe.x-.585,Tn=new L(fe.x-.225,Bt,fe.z-.27),wc=ln(.13,.1,.085,2071130,fc,Bt,fe.z-.27);et(wc,"Bol");var ia=sd(70,.1,.045,3);ia.position.set(fc,Bt+.045,fe.z-.27);Z.add(ia);var Jd=ct("Planche",[.36,.022,.23,0],di);Jd.position.copy(Tn);Z.add(Jd);var na={oignon:ct("Rondelle",[.082,.045,.082,0],py),tomate:ct("Rondelle",[.08,.043,.08,0],my),piment:ct("Piment",[.09,.022,.024,0],m0),entier:ct("Oignon",null,f0),entiere:ct("Tomate",null,p0)};{let n={oignon:[-.05,.022,.03],tomate:[.06,.022,.05],piment:[0,.024,-.075],entier:[.225,0,.08],entiere:[.225,0,-.02]};for(let[e,t]of Object.entries(na))t.position.copy(Tn).add(new L(...n[e])),t.rotation.y=n[e][0]*9,Z.add(t);for(let e of["entier","entiere"]){na[e].geometry.computeBoundingBox();let t=na[e].geometry.boundingBox;na[e].scale.setScalar(.075/(t.max.x-t.min.x)),na[e].position.y=Bt-t.min.y*na[e].scale.x}}var Cs=id();Cs.scale.setScalar(.72);Cs.rotation.set(Math.PI/2,0,.12);Cs.position.set(Tn.x+.02,Bt+.034,Tn.z-.035);Z.add(Cs);var pa=new ze;Z.add(pa);var J0=14,K0=()=>6+(c.up.assiettes?4:0)+(c.up.porcelaine?4:0);for(let n=0;n<J0;n++)et(ln(.12,.1,.022,fo,fe.x+.5,Bt+n*.022,fe.z-.25,{parent:pa}),"Assiette",[.25,.024,.25,-.011]);var Kd=ke(.18,.04,.14,new Oe({color:16777215,transparent:!0,opacity:.55,roughness:.2}),fe.x+.2,Bt,fe.z-.25),Eo=ke(.2,.05,.14,1118481,fe.x+.8,Bt,fe.z-.25),Ps=ke(.45,.42,.34,3108816,fe.x+2.05,0,fe.z+.15),Tm=ke(.47,.05,.36,16119285,fe.x+2.05,.42,fe.z+.15);et(Ps,"Glaciere",[.46,.46,.35,-.21],wt("Glaciere")&&Re({color:16777215,roughness:.45},"diffuseColor.rgb = vB.y > 0.165 ? vec3(0.88,0.89,0.88) : vec3(0.03,0.15,0.55);"));wt("Glaciere")&&Z.remove(Tm);Ps.visible=Tm.visible=!1;var R_=new El;function wm(n,e){let t=new Oe({color:e,roughness:.6});return R_.load(n,i=>{i.colorSpace=Xt,t.map=i,t.color.set(16777215),t.needsUpdate=!0}),t}var Iw=wm("assets/ui/cube_wrap.webp",14694699),Lw=wm("assets/ui/mayo_sachet.webp",16117712);for(let[n,e,t]of[[Kd,ea,7],[Eo,new Oe({color:855312,roughness:.32}),8]])if(wt("Sachet")){n.material=new Ei({visible:!1}),n.castShadow=!1;for(let i=0;i<t;i++){let s=ct("Torchon",[.175+i%3*.008,.012,.135,0],e);s.position.set(n.position.x+Math.sin(i*3)*.008,Bt+.002+i*.0065,n.position.z+Math.cos(i*5)*.007),s.rotation.y=Math.sin(i*7)*.16,s.castShadow=!1,Z.add(s)}}var Qd=ke(.24,.02,.18,14211288,fe.x+1.1,Bt,fe.z-.25),C_=[];for(let n=0;n<14;n++){let e=new ce(new dt(.035,.006,.065),Lw);e.position.set(fe.x+1.02+n%4*.05+Math.sin(n*7)*.01,Bt+.025+Math.floor(n/4)*.007,fe.z-.31+Math.floor(n/4%2)*.06+Math.cos(n*3)*.02),e.rotation.y=Math.sin(n*5)*.8,Z.add(e),C_.push(e)}var Fo=ke(.16,.07,.12,0,fe.x+1.45,Bt,fe.z-.25);Fo.material=wm("assets/ui/cube_wrap.webp",15909424);var Q0=[];for(let n=0;n<12;n++){let e=new ce(new dt(.03,.03,.03),Iw);e.position.set(fe.x+1.395+n%4*.035,Bt+.085+Math.floor(n/8)*.03,fe.z-.285+Math.floor(n/4%2)*.04),e.rotation.y=Math.sin(n*3)*.3,Z.add(e),Q0.push(e)}et(ke(1.3,.85,.7,9067058,-2.55,0,2.9,{solid:!0}),"Poste",null,wt("Poste")&&di);et(ke(.42,.09,.42,14267002,-2.55,.85,2.85),"Billot",null,wt("Billot")&&oy);var ef=id();ef.rotation.set(Math.PI/2,0,.5);ef.position.set(-2.32,.952,2.73);Z.add(ef);var us=ct("Thon_C",[.2,.09,.11,-.045],uo);us.position.set(-2.55,.985,2.86);us.rotation.y=.2;us.visible=!1;Z.add(us);var br=x0();br.position.set(-2.55,.985,2.84);br.rotation.set(1.42,.25,0,"YXZ");br.visible=!1;Z.add(br);var P_=[];Zd(.44,.15,.4,12597547,-3,.85,2.92,!1);for(let n=0;n<6;n++){let e=ct("Thon_"+"ABC"[n%3],[.15,.085,.095,-.04],uo);e.position.set(-3+[-.07,.07,0,-.05,.06,0][n],.915+(n>2?.055:0),2.92+[-.05,-.04,.06,.03,.02,-.03][n]),e.rotation.y=n*1.3,Z.add(e),P_.push(e)}{Zd(.4,.13,.38,15921898,-2.09,.85,2.96,!1);let n=et(ln(.15,.15,.06,td,-2.09,.885,2.96),"Attieke",[.31,.075,.3,-.03]);n.castShadow=!1;let e=et(ln(.07,.05,.05,4165466,-2.3,.85,3.13),"Bol"),t=et(ln(.055,.055,.02,td,-2.3,.88,3.13),"Attieke",[.11,.03,.11,-.01]);e.castShadow=t.castShadow=!1,et(ke(.27,.25,.27,as(1909808),-1.72,0,3.05),"Seau");for(let i=0;i<4;i++){let s=ct("Thon_A",[.09,.03,.06,0],uo);s.position.set(-1.72+Math.sin(i*2)*.05,.18+i*.012,3.05+Math.cos(i*2)*.05),s.rotation.set(i,i*2,0),Z.add(s)}}var I_=ln(.17,.17,.55,15909424,-3.15,0,3.6,{solid:!0});et(I_,"Bidon",[.36,.55,.26,-.275],wt("Bidon")&&c0);et(ln(.16,.16,.45,3112912,-2.9,0,.6,{solid:!0}),"Gaz",[.34,.6,.34,-.225]);var Ds=et(ln(.32,.26,.32,3815994,-2.9,.45,.6),"Wok",[.72,.2,.72,-.03],wt("Wok")&&Qv),Dw=new Oe({color:12089628,roughness:.08,metalness:.2});ln(.3,.3,.02,Dw,-2.9,.74,.6);var oa=[0,1].map(n=>{let e=ct("Thon_"+"AB"[n],[.15,.085,.1,-.045],d0);return e.position.set(-2.98+n*.17,.62,.55+n*.1),e.visible=!1,Z.add(e),e}),gi=[],L_=[-1.6,1.4,-.1];for(let n of L_){let e=n!==-.1,t={x:n,enabled:e,mesh:ke(1.2,.72,.7,10119738,n,0,-2.8,{solid:e}),dirty:!1,seats:[n-.3,n+.3].map(i=>({x:i,taken:null})),parts:[]};t.parts.push(t.mesh,ke(1.2,.42,.28,8014374,n,0,-2.15,{solid:e}),ke(1.2,.42,.28,8014374,n,0,-3.5,{solid:e})),t.parts.slice(0,3).forEach((i,s)=>et(i,s?"Banc":"Table",null,wt("Table")&&di)),gi.push(t)}var D_=et(ke(1.5,.6,.6,9067058,2.6,0,3,{solid:!0}),"Table_Eau",null,wt("Table_Eau")&&di),N_=et(ln(.35,.28,.21,as(8006172),2.24,.6,3),"Bassine"),U_=et(ln(.35,.28,.21,as(2060213),2.96,.6,3),"Bassine"),An=rd(.305,11128020,.5),hs=rd(.305,9425124,0);An.position.set(2.24,.765,3);hs.position.set(2.96,.765,3);Z.add(An,hs);var Nw=et(ke(.4,.6,.4,9067058,1.62,0,3.02,{solid:!0}),"Table_Eau",null,wt("Table_Eau")&&di),B_=Re({color:16777215,roughness:.4},"float a = nn(vB*45.0), b = nn(vB*110.0), r = length(vB.xz); vec3 c = vec3(0.028,0.21,0.63); if (a > 0.52 && r < 0.10) c = mix(vec3(0.55,0.24,0.03), vec3(0.88,0.80,0.58), step(0.55,b)); diffuseColor.rgb = c;"),O_=[];for(let n=0;n<14;n++){let e=et(new ce(new hn(.12,.1,.022,24),B_),"Assiette",[.25,.028,.25,0]);e.position.set(1.62+Math.sin(n*2.7)*.014,.6+n*.026,3.02+Math.cos(n*1.9)*.014),e.rotation.set(Math.sin(n*3)*.04,n*1.3,Math.cos(n*2)*.04),e.castShadow=!0,e.visible=!1,Z.add(e),O_.push(e)}var F_=[];for(let n=0;n<5;n++){let e=et(new ce(new hn(.12,.1,.022,24),B_),"Assiette",[.25,.03,.25,-.011]);e.position.set(2.24+Math.sin(n*2.2)*.1,.755+n*.012,3+Math.cos(n*2.2)*.09),e.rotation.set(.5+Math.sin(n)*.25,n,.3),e.castShadow=!0,Z.add(e),F_.push(e)}var zo=Yl();zo.position.set(2.6,.625,2.76);zo.rotation.y=.4;Z.add(zo);var tf=ct("Savon",[.085,.045,.055,0],Re({color:16777215,roughness:.45},"diffuseColor.rgb = vec3(0.72,0.60,0.34) * (0.86 + 0.2*nn(vB*60.0));"));tf.position.set(2.6,.6,2.9);tf.rotation.y=.3;Z.add(tf);var nf=et(ke(.46,.6,.46,as(2831424),3.18,0,1.55,{solid:!0}),"Poubelle"),A0=et(ln(.18,.18,.05,Re({color:16777215,roughness:1},"float a = nn(vB*30.0), b = nn(vB*65.0); diffuseColor.rgb = b > 0.62 ? vec3(0.85,0.82,0.74) : mix(vec3(0.16,0.09,0.04), vec3(0.36,0.30,0.10), a);"),3.18,.2,1.55),"Attieke",[.36,.13,.36,-.04]),sf=et(ke(.8,1.05,.8,as(3112250),4.6,0,6.6,{solid:!0}),"Poubelle"),Io=[-3.05,-2.5].map(n=>{let e=ln(.27,.27,.85,3104688,n,0,-3.6,{solid:!0});return e.userData.water=ln(.25,.25,.02,8370392,n,.85,-3.6),et(e,"Barrique"),e.userData.level=.6,e}),Cr=[];for(let n of L_){let e=gi.find(s=>s.x===n),t=ln(.06,.075,.24,new Oe({color:16748464,transparent:!0,opacity:.55,roughness:.3}),n,.72,-2.8),i=new ce(new hn(.05,.065,1,14),new Oe({color:10474464,transparent:!0,opacity:.8}));t.add(i),et(t,"Pichet",[.19,.24,.16,-.12]),t.userData={kind:"carafe",icon:"\u{1F4A7}",name:"Carafe",h:.24,level:1,water:i,home:t.position.clone(),table:n},Cr.push(t),e.parts.push(t);for(let s of[-.3,.3])e.parts.push(et(ln(.04,.032,.09,new Oe({color:s<0?3112888:14197532,roughness:.4,side:vt}),n+s,.72,-2.75),"Gobelet",[.084,.092,.083,-.045]));e.enabled||e.parts.forEach(s=>{s.visible=!1})}var pc={closed:new Oe({map:hc("FERM\xC9",{bg:"#c0392b",fg:"#fff",font:"bold 120px sans-serif"})}),open:new Oe({map:hc("OUVERT",{bg:"#27ae60",fg:"#fff",font:"bold 120px sans-serif"})})},Os=new ce(new dt(.7,.35,.03),pc.closed);Os.position.set(Ft/2-.1,1.3,fn+.08);Os.castShadow=!0;Z.add(Os);var c={min:zi,garnis:3,second:[],trempe:0,pelle:0,ordures:0,emp:{},kg:{Atti\u00E9k\u00E9:.5,Oignons:.3,Tomates:.3,Huile:0,Piment:.25},cubes:14,mayoSachets:8,gas:3.2,potOil:1.2,hier:0,tut:{binned:0,washed:0},level:1,fidelity:0,stolenFish:0,stolenCubes:0,caught:0,up:{},waterSachets:0,bottles:0,day:1,cash:0,waveIn:0,lostWave:0,waveLog:[],dayStarted:!1,epargne:0,poche:0,complaints:0,money:5e3,recette:0,served:0,angry:0,open:!1,carrying:null,stock:{Atti\u00E9k\u00E9:0,Oignons:0,Tomates:0,Huile:0,Thon:0}},le=n=>document.getElementById(n);function Et(){if(le("money").textContent=em(c.money),le("state").textContent=c.open?"Ouvert":"Ferm\xE9",le("stateAct").textContent=c.open?"Fermer":"Ouvrir",le("stateBox").classList.toggle("on",c.open),le("lvl").textContent=c.level,le("titre").textContent=Am(),le("carry").style.display=c.carrying?"":"none",c.carrying&&["plate","sachet"].includes(c.carrying.userData.kind))le("carry").className="ord plat",le("carry").innerHTML=aA(c.carrying.userData);else if(c.carrying){let t=c.carrying.userData;le("carry").className="",le("carry").textContent=`${t.name==="Thon"?`Carton de ${ma("Thon",t.qty)}`:`${t.name}${t.unit?`, ${t.qty} ${t.unit}`:""}`}${t.gate?" : g\xE2t\xE9, \xE0 jeter dans la grande poubelle":""}`}let n=typeof Vy=="function"?Vy():6;le("plates").textContent=`${n}`,le("platesBox").classList.toggle("low",n===0),le("pelleBox").style.display=c.pelle?"":"none",le("pelle").textContent=`${c.pelle}/4`,le("day").textContent=`Jour ${c.day}`,le("heure").textContent=Js(c.min);let e=rf();le("goalA").textContent=`${c.served}/${e.served} servis`,le("goalA").className=c.served>=e.served?"ok":"",le("goalB").textContent=`${Math.round(c.recette).toLocaleString("fr-FR")}/${em(e.recette)}`,le("goalB").className=c.recette>=e.recette?"ok":"",le("goalC").textContent=c.angry?`${c.angry} f\xE2ch\xE9${c.angry>1?"s":""} sur ${e.angry}`:"",le("goalC").className=c.angry>e.angry?"non":"",le("goalBar").style.width=`${Math.min(100,(Math.min(1,c.served/e.served)+Math.min(1,c.recette/e.recette))*50)}%`}var rf=()=>({served:6+Math.round(1.6*(c.level-1)),recette:2e3+800*(c.level-1),angry:4+Math.floor(c.level/4)}),z_=()=>{let n=rf();return c.served>=n.served&&c.recette>=n.recette&&c.angry<=n.angry},em=n=>`${n.toLocaleString("fr-FR")} F`,Uy=Zs.STATUTS,Am=(n=c.level)=>Uy[Math.min(Uy.length,n)-1],tm=0,ra=[],Uw=new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"),Bw=n=>n.replace(Uw,"").replace(/\s+/g," ").trim(),Ow={"\u{1F37D}":"shop/assiettes","\u{1F41F}":"ui/fish","\u{1F9FD}":"market/savon","\u{1FAA3}":"market/seau","\u{1F4F1}":"ui/phone","\u{1F4A7}":"market/eau","\u{1F9C2}":"ui/cube_wrap","\u{1F35A}":"market/attieke","\u{1F6E2}":"market/bidon","\u{1FAD7}":"market/huile","\u{1F525}":"market/gaz","\u2600":"ui/day","\u{1F4E6}":"ui/market","\u{1F6FA}":"ui/market","\u{1F9F9}":"market/balai","\u{1F9C5}":"market/oignon","\u{1F345}":"market/tomate","\u{1F336}":"market/piment","\u{1F95A}":"market/oeufs","\u{1F393}":"ui/goal","\u{1F389}":"ui/level","\u2B50":"ui/level","\u{1F4B0}":"ui/money","\u{1F4B5}":"market/billets","\u{1FAA7}":"ui/open","\u{1F6CD}":"ui/sachet_noir","\u{1F5D1}":"ui/poubelle","\u{1F327}":"ui/pluie","\u2614":"ui/pluie","\u{1F381}":"ui/cadeau","\u{1F49B}":"ui/pieces","\u{1F55B}":"ui/horloge","\u{1F306}":"ui/horloge","\u{1F4F2}":"ui/mobilemoney","\u{1F975}":"market/eau","\u{1F64B}":"shop/assiettes","\u{1F4A6}":"market/seau","\u2728":"market/savon","\u{1F440}":"ui/fish","\u{1F468}":"ui/staff","\u{1F6E0}":"ui/shop","\u{1F4CA}":"ui/accounts","\u2744":"market/eau","\u26BD":"ui/ballon","\u{1F3CD}":"ui/moto","\u{1F4AA}":"ui/staff","\u{1F922}":"ui/fish","\u{1F98A}":"ui/mobilemoney","\u{1F605}":"market/billets","\u{1F622}":"market/oignon","\u{1F4C8}":"ui/level","\u{1F964}":"market/eau","\u{1F3EA}":"ui/shop","\u{1F477}":"ui/staff","\u{1F64F}":"ui/staff","\u{1F9FE}":"ui/receipt","\u{1F319}":"ui/closed","\u{1F9CA}":"shop/congel","\u{1F4FA}":"shop/tele"};function te(n,e=2.2){let t=[...n.matchAll(new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"))].map(h=>h[0]),i=t.map(h=>Ow[h.replace(/\uFE0F/g,"")]).find(Boolean)||(/[+]\s?\d.*F/.test(n)?"market/billets":""),s=n;t.forEach(h=>{s=s.replace(h,"")}),s=s.replace(/\s+/g," ").trim();let r=/[+]\s?\d/.test(s)?"gain":/😠|😤|🤢|🦊|🚨/.test(n)?"mal":s.includes("\xAB")?"dit":"",a=ra.find(h=>h.t===s);if(a){a.reste=Math.max(a.reste,e+.6);return}let o=document.createElement("div");o.className=`notif ${r}`;let l=document.createElement("i"),u=document.createElement("span");for(i&&(l.innerHTML=`<img src="assets/${i}.webp" alt="">`),u.textContent=s,i&&o.append(l),o.append(u),le("toast").prepend(o),ra.unshift({el:o,t:s,reste:e+.6});ra.length>(Er.matches?document.body.classList.contains("cmd")?1:2:3);)ra.pop().el.remove();tm=e}function Fw(n){tm>0&&(tm-=n);for(let e of[...ra])e.reste-=n,e.reste<.3&&e.el.classList.add("fin"),e.reste<=0&&(e.el.remove(),ra.splice(ra.indexOf(e),1))}var pi=new L(.4,0,6.3),k_=-60,Ri=new ze,nm=[];Ri.position.copy(pi);Z.add(Ri);var im={x0:pi.x-1.7,x1:pi.x+.7,z0:pi.z-.55,z1:pi.z+.55};{let n=at(6965802),e={parent:Ri};if(wt("Charrette")){let t=Re({color:16777215,roughness:.95},"float g = nn(vec3(vB.x*4.0, vB.y*40.0, vB.z*40.0)), a = nn(vB*5.0); vec3 c = mix(vec3(0.20,0.105,0.045), vec3(0.47,0.30,0.155), g); c = mix(c, vec3(0.05,0.17,0.30), 0.75*smoothstep(0.52,0.60,a)*step(0.06,vB.y)); diffuseColor.rgb = c * (0.75 + 0.35*nn(vB*70.0));"),i=ct("Charrette",[1.33,.41,.91,.44],t),s=ct("Brancard",[1.42,.05,.8,0],Re({color:9211794,roughness:.5,metalness:.5},"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.10,0.04), smoothstep(0.45,0.7,nn(vB*26.0)));"));s.position.set(-1.25,.72,0),s.rotation.z=.03,Ri.add(i,s);for(let r of[-.52,.52]){let a=new ce(rs("Roue"),Kh);a.scale.set(.98,.98,.55),a.position.set(0,.31,r),a.castShadow=!0,a.userData.z=!0,Ri.add(a),nm.push(a)}ke(.06,.06,1,5593180,0,.29,0,e);for(let r of[-.36,.36])ke(.08,.14,.06,5593180,0,.33,r,e)}else{ke(1.3,.05,.85,n,0,.45,0,e),ke(1.3,.35,.04,n,0,.5,-.42,e),ke(1.3,.35,.04,n,0,.5,.42,e),ke(.04,.35,.85,n,.63,.5,0,e),ke(.04,.35,.85,n,-.63,.5,0,e);for(let t of[-.5,.5]){let i=new ce(new hn(.3,.3,.1,20),at(1710618));i.rotation.x=Math.PI/2,i.position.set(0,.3,t),i.castShadow=!0,Ri.add(i),nm.push(i),ke(1.1,.04,.04,9079434,-1.1,.75,t*.75,e)}}Zn.push(im)}var Gi={Atti\u00E9k\u00E9:{make:ly,h:.28,zone:"comptoir",ry:Math.PI/2},Oignons:{make:cy,h:.38,zone:"comptoir"},Tomates:{make:hy,h:.32,zone:"comptoir"},Piment:{make:uy,h:.29,zone:"comptoir"},Huile:{make:()=>zw(),h:.42,zone:"huile"},Thon:{make:dy,h:.21,zone:"poisson"},\u0152ufs:{make:_y,h:n=>.075+(Math.max(1,Math.round(n/15))-1)*.06,zone:"comptoir",stock:"eggs",lot:15},Eau:{make:by,h:.2,zone:"comptoir",stock:"waterSachets",lot:20,seul:!0},Bidons:{make:My,h:.22,zone:"comptoir",stock:"bottles",lot:12,seul:!0},Cubes:{make:Ey,h:n=>Math.max(1,Math.round(n/20))*.095,zone:"comptoir",stock:"cubes",lot:20},Mayo:{make:Sy,h:.12,zone:"comptoir",stock:"mayoSachets",lot:10},Gaz:{make:Ty,h:.46,zone:"huile",stock:"gas",lot:6}};function zw(){let n=new ze;if(wt("Bidon"))return n.add(et(new ce,"Bidon",[.28,.42,.2,-.2],c0)),n;let e=new ce(new dt(.28,.38,.18),at(15909424,.5));n.add(e);let t=new ce(new hn(.035,.035,.05,10),at(12597547));t.position.set(.08,.21,0),n.add(t);let i=new ce(new bl(.05,.012,6,12,Math.PI),at(15909424));return i.position.set(-.05,.19,0),n.add(i),n}var af={Thon:"thons",Atti\u00E9k\u00E9:"kg",Oignons:"kg",Tomates:"kg",Piment:"kg",Huile:"L"},Ac={Thon:4,Atti\u00E9k\u00E9:5,Oignons:1,Tomates:1,Piment:.25,Huile:1},By={\u0152ufs:"\u0153ufs",Eau:"sachets d'eau",Bidons:"bidons d'eau",Cubes:"cubes",Mayo:"sachets de mayo"},ma=(n,e)=>n==="Gaz"?"la bouteille de gaz":By[n]?`${e} ${By[n]}`:n==="Thon"?`${e} thon${e>1?"s":""}`:`${n} ${e} ${af[n]}`;function sm(n,e,t){let i=Gi[n],s=t||Ac[n]||i.lot,r=i.make(s),a=typeof i.h=="function"?i.h(s):i.h;r.traverse(l=>{l.castShadow=l.receiveShadow=!0});let o=n==="Thon"||i.stock?1:Math.min(1.25,Math.max(.72,Math.cbrt(s/({Atti\u00E9k\u00E9:5,Huile:3,Piment:.6}[n]||2.4))));return r.scale.setScalar(o),r.position.copy(e).add(new L(0,a*o/2,0)),n==="Thon"&&nd(r,s),r.userData={name:n,sc:o,h:a*o,qty:s,unit:af[n],mouille:0},Z.add(r),oe.push({obj:r,label:()=>r.userData.gate?`Ramasser : ${n} g\xE2t\xE9`:`Prendre : ${ma(n,r.userData.qty)}${r.userData.mouille>.3?" (mouill\xE9)":r.userData.nuits?" (\xE0 cuire aujourd'hui)":""}`,action:()=>Hw(r),canUse:()=>!c.carrying&&!(Ut.has(r)&&qi.state!=="here")}),Ut.add(r),r}var Pn={comptoir:{label:"Ranger sous le comptoir",box:[fe.x+.3,.3,fe.z+.1,fe.w-.6,.6,.7],slots:[-1.45,-1.04,-.63,-.22,.19,.6,1.01,1.42].map(n=>new L(fe.x+n,wt("Comptoir")?.115:0,fe.z-.02))},huile:{label:"Ranger l'huile",box:[-3.1,.3,1.5,.5,.6,.6],slots:[-.18,.18].map(n=>new L(-3.1,0,1.5+n))},poisson:{label:"Poser le carton de thon",box:[-2.55,.62,2.9,1.3,.9,.72],slots:[new L(-2.26,.225,2.9),new L(-2.84,.225,2.9)]}},Tr=new Map;for(let[n,e]of Object.entries(Pn)){e.items=e.slots.map(()=>null);let[t,i,s,r,a,o]=e.box,l=new ce(new dt(r,a,o),new Ei({visible:!1}));l.position.set(t,i,s),Z.add(l),oe.push({obj:l,label:()=>c.carrying.userData.name==="Gaz"?"Brancher le gaz":e.label,action:()=>Rm(n),canUse:()=>{var u;return c.carrying&&!c.carrying.userData.gate&&((u=Gi[c.carrying.userData.name])==null?void 0:u.zone)===n&&(e.items.includes(null)||!!Gi[c.carrying.userData.name].stock)}}),oe.push({obj:l,label:()=>"Plus de place ici",action:()=>te(n==="huile"?"\u{1F6E2}\uFE0F C'est plein ici : verse le bidon dans le faitout.":"\u{1F4E6} C'est plein. Pose le sac au sec, il servira quand une place se lib\xE8re.",3),canUse:()=>{var u;return c.carrying&&((u=Gi[c.carrying.userData.name])==null?void 0:u.zone)===n&&!Gi[c.carrying.userData.name].stock&&!e.items.includes(null)}})}var Oy=n=>new L(pi.x-.42+n%3*.42,.48+Math.floor(n/6)*.42,pi.z-.18+Math.floor(n%6/3)*.36),Ut=new Set,Ns=new Set;function of(n){let e=new Set([...Ut].map(i=>i.userData.place)),t=0;for(let i of n){for(;e.has(t);)t++;e.add(t);let s=typeof i=="string"?sm(i,Oy(t)):sm(i.name,Oy(t),i.qty);s.userData.place=t}}var Fy=["Gaz","Cubes","Mayo","\u0152ufs","Eau","Bidons","Thon","Tomates","Oignons","Piment","Atti\xE9k\xE9","Huile"],kw=n=>n.slice().sort((e,t)=>Fy.indexOf(e.name)-Fy.indexOf(t.name));of(["Tomates","Thon","Oignons","Atti\xE9k\xE9","Huile"]);function Hw(n){c.carrying=n;let e=Tr.get(n);e&&(Pn[e.zone].items[e.i]=null,Tr.delete(n),c.stock[n.userData.name]--,n.userData.name in c.kg&&(c.kg[n.userData.name]=Math.max(0,c.kg[n.userData.name]-(n.userData.qty||0)))),Ut.delete(n),Ns.delete(n),Ze.add(n),n.scale.setScalar(n.userData.sc*.5),n.position.set(.2,-.33,-.66),n.rotation.set(.15,n.userData.name==="Atti\xE9k\xE9"?.5:-.3,0),Et()}function Gw(n){let{name:e,qty:t}=n.userData,i=Gi[e].stock;Ze.remove(n),c.carrying=null,c[i]=i==="gas"?Math.min(2*df,c.gas+t):(c[i]||0)+t;let s=oe.findIndex(r=>r.obj===n);s>=0&&oe.splice(s,1),te(e==="Gaz"?"\u{1F525} Gaz branch\xE9 \u2714":`Rang\xE9 : ${ma(e,t)} \u2714`),Ye("pop"),It(),Et()}function Rm(n){let e=c.carrying;if(Gi[e.userData.name].stock){Gw(e);return}let t=Pn[n],i=t.items.indexOf(null);if(Ze.remove(e),Z.add(e),e.position.copy(t.slots[i]).add(new L(0,e.userData.h/2,0)),e.scale.setScalar(e.userData.sc),e.rotation.set(0,(Gi[e.userData.name].ry||0)+Math.random()*.2-.1,0),t.items[i]=e,Tr.set(e,{zone:n,i}),e.userData.mouille){let s=+(e.userData.qty*Math.max(0,e.userData.mouille-Mm)*.6).toFixed(e.userData.name==="Thon"?0:1);e.userData.qty=+(e.userData.qty-s).toFixed(2),e.userData.name==="Thon"&&nd(e,e.userData.qty),e.userData.mouille=0,qd(e),s>0&&te(`\u{1F4A7} ${Se("SAC_MOUILLE")} \u2212${s} ${af[e.userData.name]}`,3.5)}c.carrying=null,c.stock[e.userData.name]=(c.stock[e.userData.name]||0)+1,e.userData.name in c.kg&&(c.kg[e.userData.name]+=e.userData.qty||0),te(`Rang\xE9 : ${e.userData.name} \u2714`),Et()}function H_(){let n=c.carrying;if(n.userData.kind){oA(n);return}Ze.remove(n),Z.add(n),n.scale.setScalar(n.userData.sc||1);let e=new L;Ze.getWorldDirection(e),e.y=0,e.normalize(),n.position.set(ae.x+e.x*.8,n.userData.h/2,ae.z+e.z*.8),n.rotation.set(0,Math.atan2(e.x,e.z),0),Ns.add(n),c.carrying=null,Et()}function Cm(n=!c.open){if(n&&c.dayStarted&&c.min>=Zl-5){te("\u{1F319} Il est tard. T\xE9l\xE9phone \u2192 Comptes, puis va dormir.",3);return}if(c.open=n,Os.material=n?pc.open:pc.closed,xo=1,Ye(n?"level":"pop"),n){if(bo=3,!c.dayStarted){let e=dd(c.day,c.level).mot;e&&setTimeout(()=>te(`\u{1F4C8} ${e}`,5),1800)}c.dayStarted=!0,te(`\u{1FAA7} ${Ls} est ouvert !`)}else te(it.length?"\u{1FAA7} Ferm\xE9. Sers les derniers clients, puis fais les comptes.":"\u{1FAA7} Ferm\xE9.");Et()}var xo=0,Pm=new ce(new dt(.75,.75,.4),new Ei({visible:!1}));Pm.position.copy(Os.position);Z.add(Pm);for(let n of[Os,Pm])oe.push({obj:n,label:()=>c.open?"Fermer la boutique":"Ouvrir la boutique",action:()=>Cm(),canUse:()=>!c.carrying||!c.open});le("stateBox").addEventListener("pointerdown",n=>{n.stopPropagation(),Ye("tap"),Cm()});oe.push({obj:Ds,label:()=>`Remplir le faitout (${Math.round(c.potOil/ds*100)} %) \xB7 r\xE9serve ${c.kg.Huile.toFixed(1)} L`,action:()=>{let n=Math.min(ds-c.potOil,c.kg.Huile);if(n<=0){te("Plus d'huile en r\xE9serve : commande au March\xE9 \u{1F4F1}");return}hf("Huile",n),c.potOil+=n,ko(),te(`Faitout rempli \u{1F6E2}\uFE0F (+${n.toFixed(1)} L)`)},canUse:()=>!c.carrying&&c.potOil<ds*.85});oe.push({obj:Ds,label:()=>`Verser l'huile dans le faitout (${Math.round(c.potOil/ds*100)} %)`,action:()=>{let n=c.carrying,e=Math.min(ds-c.potOil,n.userData.qty);c.potOil+=e,n.userData.qty=+(n.userData.qty-e).toFixed(2),ko(),n.userData.qty<.05&&(Ze.remove(n),c.carrying=null,oe.splice(oe.findIndex(t=>t.obj===n),1)),te(`Faitout rempli \u{1F6E2}\uFE0F (+${e.toFixed(1)} L)${c.carrying?`, il reste ${n.userData.qty} L dans le bidon`:""}`),Et()},canUse:()=>{var n;return((n=c.carrying)==null?void 0:n.userData.name)==="Huile"&&!c.carrying.userData.kind&&!c.carrying.userData.gate&&c.potOil<ds-.05}});oe.push({obj:Ds,label:()=>"Poste friture",action:()=>te(ot?"C'est l'apprenti qui grille \u{1F525}":"Pas d'apprenti\u2026 personne pour griller !"),canUse:()=>!c.carrying});oe.push({obj:I_,label:()=>`R\xE9serve d'huile : ${c.kg.Huile.toFixed(1)} L`,action:()=>te("Pour remplir le faitout, vise le faitout les mains vides \u{1F6E2}\uFE0F"),canUse:()=>!c.carrying});ri.forEach((n,e)=>oe.push({obj:n,label:()=>`Bac \xE0 ${vn[e]} F (${Lt[e].length} morceaux)`,action:()=>te(Lt[e].length?"Prends d'abord une assiette \u{1F37D}\uFE0F":"Bac vide : prends le poisson grill\xE9 dans la passoire"),canUse:()=>!c.carrying&&!Lt[e].length}));var ae={x:.2,z:.2,yaw:Math.PI,pitch:-.35,r:.28,eye:1.62,speed:2.8},Lo={x:0,y:0},ki={};function Vw(){let n=Ft/2-.2-ae.r;ae.dehors&&Math.abs(ae.x)>n&&(ae.z=Math.max(lt/2+ae.r,ae.z));let e=ae.dehors?11:n;ae.x=Math.max(-e,Math.min(e,ae.x)),ae.z=Math.max(-lt/2+.15+ae.r,Math.min(xi-.3,ae.z));for(let t of Zn){let i=Math.max(t.x0,Math.min(t.x1,ae.x)),s=Math.max(t.z0,Math.min(t.z1,ae.z)),r=ae.x-i,a=ae.z-s,o=r*r+a*a;if(o<ae.r*ae.r){let l=Math.sqrt(o)||1e-4;ae.x=i+r/l*ae.r,ae.z=s+a/l*ae.r}}ae.dehors=ae.z>lt/2}var nr=le("joy"),bd=le("joyBase"),Dd=le("joyKnob"),Nd=null,Ql={x:0,y:0};nr.addEventListener("pointerdown",n=>{Nd=n.pointerId,nr.setPointerCapture(n.pointerId),Ql={x:n.clientX,y:n.clientY},bd.style.display=Dd.style.display="block",bd.style.left=`${n.clientX-60}px`,bd.style.top=`${n.clientY-60-nr.getBoundingClientRect().top}px`,G_(n)});function G_(n){let e=n.clientX-Ql.x,t=n.clientY-Ql.y,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),Lo.x=e/s,Lo.y=t/s,Dd.style.left=`${Ql.x+e-27}px`,Dd.style.top=`${Ql.y+t-27-nr.getBoundingClientRect().top}px`}nr.addEventListener("pointermove",n=>{n.pointerId===Nd&&G_(n)});var V_=n=>{n.pointerId===Nd&&(Nd=null,Lo.x=Lo.y=0,bd.style.display=Dd.style.display="none")};nr.addEventListener("pointerup",V_);nr.addEventListener("pointercancel",V_);var rm=null,W_=n=>{rm={id:n.pointerId,x:n.clientX,y:n.clientY,t:performance.now()}},q_=n=>{let e=rm;rm=null,e&&e.id===n.pointerId&&performance.now()-e.t<300&&Math.hypot(n.clientX-e.x,n.clientY-e.y)<10&&Zw(n.clientX,n.clientY)};nr.addEventListener("pointerdown",W_);nr.addEventListener("pointerup",q_);var ua=le("look");ua.addEventListener("pointerdown",W_);ua.addEventListener("pointerup",q_);var Ud=null,Md=null;ua.addEventListener("pointerdown",n=>{Ud=n.pointerId,ua.setPointerCapture(n.pointerId),Md={x:n.clientX,y:n.clientY}});ua.addEventListener("pointermove",n=>{if(n.pointerId!==Ud)return;let e=n.pointerType==="touch"?.007:.004;ae.yaw-=(n.clientX-Md.x)*e,ae.pitch=Math.max(-1.3,Math.min(1.2,ae.pitch-(n.clientY-Md.y)*e)),Md={x:n.clientX,y:n.clientY}});var $_=n=>{n.pointerId===Ud&&(Ud=null)};ua.addEventListener("pointerup",$_);ua.addEventListener("pointercancel",$_);window.addEventListener("keydown",n=>{ki[n.key.toLowerCase()]=!0,n.key.toLowerCase()==="e"&&(!Xn&&wr(c.carrying)?j_():Lm()),n.key.toLowerCase()==="r"&&Um()});window.addEventListener("keyup",n=>{ki[n.key.toLowerCase()]=!1});var am=new Wr,Ww=2.6;am.far=4.3;var R0=new L,zy=new L;function qw(){let n=null,e=.26;Ze.getWorldDirection(zy);for(let t of[...Ut,...Ns]){if(t.getWorldPosition(R0).sub(Ze.position),R0.length()>2.9)continue;let i=zy.angleTo(R0);i<e&&(e=i,n=t)}return n&&oe.find(t=>t.obj===n&&t.canUse())}var $w=()=>!0,Xn=null,mo=null,ky=0,Hy=0,Ed="",Xw=new He,Yw=[[-.05,0],[.05,0],[0,-.09],[0,.09]];function om(n,e){am.setFromCamera(Xw.set(n,e),Ze);let t="",i=oe.filter(r=>$w(r)&&r.obj!==c.carrying&&r.obj.visible!==!1),s=[...new Set(i.map(r=>r.obj))];for(let r of am.intersectObjects(s,!0)){let a=r.object;for(;a&&!s.includes(a);)a=a.parent;if(!a||r.distance>Ww&&!(Im()&&it.some(l=>l.body===a&&l.mode==="wait")))continue;let o=i.find(l=>l.obj===a&&l.canUse());if(o)return{it:o};t||=jw(a)}return{pourquoi:t}}function jw(n){var s;let e=(s=c.carrying)==null?void 0:s.userData,t=Im();return ri.includes(n)||[fa,wc,Fo,Qd,Ds,Eo].includes(n)?e?t?e.tied?"Sachet attach\xE9 : donne-le au client":ri.includes(n)?e.fish?"Il y a d\xE9j\xE0 un poisson":"Bac vide : range du poisson grill\xE9":n===Eo&&e.kind==="plate"?"Le sachet noir, c'est pour emporter":(n===Eo||n===Ds)&&!e.fish?"Mets d'abord le poisson":n===Ds?e.oil?"L'huile est d\xE9j\xE0 vers\xE9e":"Plus d'huile : remplis le faitout":"":"Pose d'abord ce que tu tiens":"Prends d'abord une assiette ou un sachet":(n===pa||n===Kd)&&e?t?"Tes mains sont pleines : sers d'abord":"Pose d'abord ce que tu tiens":it.some(r=>r.body===n&&r.mode==="wait")?e?"":"Pr\xE9pare sa commande d'abord":e&&!t?"Pose d'abord ce que tu tiens":""}var Im=()=>{var n;return["plate","sachet"].includes((n=c.carrying)==null?void 0:n.userData.kind)};function Zw(n,e){if(xt||oi.on||De.open||le("start").style.display!=="none")return;let t=om(n/En.w*2-1,1-e/En.h*2);t.it?(Ye("tap"),t.it.action()):t.pourquoi&&te(t.pourquoi)}function X_(){if(Jw(!xt&&!oi.on&&wr(c.carrying)),xt||oi.on){Xn=null,le("act").style.display="none";return}let n=om(0,0);if(Xn=n.it||null,Ed=Xn?"":n.pourquoi||"",Xn)mo=null;else{if(++Hy%3===0){let t=om(...Yw[Hy/3%4]);t.it&&(mo=t.it,ky=performance.now()+500)}mo&&performance.now()<ky&&oe.includes(mo)&&mo.canUse()&&(Xn=mo)}!Xn&&!c.carrying&&(Xn=qw()||null);let e=le("act");if(e.classList.toggle("non",!Xn&&!!Ed&&(!c.carrying||!!c.carrying.userData.kind)),e.classList.contains("non"))e.textContent=Ed,e.classList.add("long"),e.style.display="block",le("target").textContent="";else if(Xn)e.textContent=Bw(Xn.label()),e.classList.toggle("long",e.textContent.length>30),e.style.display="block",le("target").textContent="";else if(c.carrying){let t=c.carrying.userData.kind,i=c.carrying.userData.refillOf?null:{plate:null,sachet:null,carafe:"Remettre la carafe",seau:"Vider le seau",dirty:"Poser les assiettes ici",ordures:null,fish:"Remettre dans la passoire"}[t]||(t?null:"Poser");e.textContent=i||"",e.style.display=i?"block":"none",le("target").textContent=""}else e.style.display="none",le("target").textContent=""}function Lm(){xt||oi.on||(Ye("tap"),Xn?Xn.action():le("act").classList.contains("non")?te(Ed):c.carrying&&H_())}var Gy="",Sd=0,Y_=n=>["fish","att","garni","oil","cube","mayo","egg","water","bottle"].some(e=>n.userData[e]);function Jw(n){let e=c.carrying,t=n?Y_(e)?performance.now()<Sd?"sur":"vide":"pose":"";t!==Gy&&(Gy=t,le("pose").className=t,le("pose").setAttribute("aria-label",t==="pose"?"Reposer":"Vider"))}function j_(){if(!(xt||oi.on||!wr(c.carrying))){if(Ye("tap"),Y_(c.carrying)&&performance.now()>=Sd){Sd=performance.now()+2200;return}Sd=0,H_()}}le("pose").addEventListener("pointerdown",n=>{n.stopPropagation(),j_()});le("swap").addEventListener("pointerdown",n=>{n.stopPropagation(),Um()});le("act").addEventListener("pointerdown",n=>{n.stopPropagation(),Lm()});var Kw=wt("Thon_A")?d0:at(11887914,.6),Qw=0,ga=()=>et(new ce(new dt(.13,.05,.08),Kw),"Thon_"+"ABC"[Qw++%3],[.125,.082,.094,-.036]),Bd=[.78,.98,1.18,1.38],ps=n=>{let e=0;for(;e<Bd.length&&n>=Bd[e];)e++;return e},eA=n=>["tout petit","petit","moyen","gros","tr\xE8s gros"][ps(n)],tA=[1,2,2,2,1],C0=[[.62,.77],[.79,.97],[.99,1.17],[1.19,1.37],[1.39,1.6]];function nA(){let n=vn.map((r,a)=>Lt[a].length+Zt.filter(o=>ps(o)===a).length),e=vn.map(r=>it.filter(a=>{var o;return a.mode==="wait"&&((o=a.order)==null?void 0:o.fish)===r}).length),t=tA.map((r,a)=>r*Math.max(n[a]>=Us?.004:.12,4.5-n[a])+3*Math.max(0,e[a]-n[a])),i=Math.random()*t.reduce((r,a)=>r+a,0),s=0;for(;s<4&&(i-=t[s])>0;)s++;return C0[s][0]+Math.random()*(C0[s][1]-C0[s][0])}function Do(n,e){n.scale.setScalar(.72+e*.45)}var Us=6,Lt=vn.map((n,e)=>[0,1,2].map(()=>e===0?.7:e===4?1.45:(Bd[e-1]+Bd[e])/2)),iA=ri.map((n,e)=>{let t=[];for(let i=0;i<Us;i++){let s=ga();s.position.set(n.position.x+[-.1,.09,-.08,.1,0,.02][i],Bt+[.09,.09,.09,.09,.145,.15][i],fe.z+.19+[-.065,-.07,.07,.06,-.03,.06][i]),s.rotation.set(0,(i*1.7+e)%3-1.5,i%3===2?.2:1.05+.3*Math.sin(i*5+e),"YXZ"),s.castShadow=!0,Z.add(s),t.push(s)}return t}),Od=8,Zt=[];et(ke(.66,.8,.52,8014374,-2.2,0,-.25,{solid:!0}),"Poste",null,wt("Poste")&&di);var er=Zd(.62,.19,.54,2068302,-2.2,.8,-.25),Rc=[];for(let n=0;n<Od;n++){let e=ga();e.position.set(-2.2+[-.12,.08,-.05,.13,0,-.1,.1,.01][n],.8+(n<4?.095:n<7?.155:.205),-.25+[-.07,-.09,.08,.06,0,.03,-.02,.02][n]),e.rotation.set(0,n*1.9%3-1.5,n%3===2?.2:1.1+.3*Math.sin(n*5),"YXZ"),e.castShadow=!0,Z.add(e),Rc.push(e)}var Dm=n=>{let e=ps(n[0]),t=n.length,i=t>1?"s":"";return`${t} ${["tout petit","petit","moyen","gros","tr\xE8s gros"][e]}${e===3||e===4?"":i} \xB7 bac ${vn[e]} F`},Z_=n=>n.filter(e=>ps(e)===ps(n[0])).slice(0,Us);function Nm(n,e=0){let t=ps(n[e]),i=n.filter(s=>ps(s)===t).slice(0,Us);i.forEach(s=>n.splice(n.indexOf(s),1)),J_(i)}function J_(n){let e=sA(n[0]);e.userData.lot=n,e.userData.name=Dm(n),n.slice(1,4).forEach((t,i)=>{let s=ga();s.position.set([-.1,.1,0][i],[0,0,.06][i],[.03,.02,0][i]),s.rotation.y=i+1,e.add(s)}),It(),ir(e),e.position.set(.1,-.3,-.5)}function sA(n){let e=ga();return Do(e,n),e.userData={kind:"fish",icon:"\u{1F41F}",name:`Morceau ${eA(n)}`,h:.05,size:n},e}var Rn=6;function Vy(){return Rn}var rA=()=>(1+.035*Object.keys(c.up).length+(c.up.enseigne?.12:0)+(c.up.sono?.08:0)+(c.up.facade?.1:0)+Math.min(.3,.03*c.fidelity)+.06*(c.level-1))*w0(c.min)*(mi.rain>.5?.8:1)*(Q_()?1.5:1),K_=()=>1+Object.keys(c.up).reduce((n,e)=>n+(Ly[e]||0),0)-(fd(c.min)>.5&&!c.up.lampes?.12:0),Q_=()=>!!c.up.tele&&c.level>=7&&c.day%3===0&&c.min>1140;function It(){iA.forEach((n,e)=>n.forEach((t,i)=>{t.visible=i<Lt[e].length,t.visible&&Do(t,Lt[e][i])})),Rc.forEach((n,e)=>{n.visible=e<Zt.length,n.visible&&Do(n,Zt[e])});{let n=Math.min(1,.25+c.served*.05+(c.min-zi)/900);for(let e of[...ri,er])if(e.userData.passoire){let t=e===er?Math.min(1,n+.35):n;e.userData.passoire.userData.gras.value=t,e.userData.flaque.scale.set(.36*(.55+.45*t),1,.27*(.55+.45*t))}}pa.children.forEach((n,e)=>{n.visible=e<Rn}),F_.forEach((n,e)=>{n.visible=e<c.trempe&&!document.body.classList.contains("lave")}),O_.forEach((n,e)=>{n.visible=e+5<c.trempe}),ia.visible=c.garnis>0,ia.userData.des&&(ia.userData.des.count=Math.min(70,Math.round(c.garnis*9))),ia.scale.y=.5+Math.min(1,c.garnis/8)*.8,ia.position.y=Bt+.018+Math.min(1,c.garnis/8)*.03,typeof Q0<"u"&&(Q0.forEach((n,e)=>{n.visible=e<Math.ceil(c.cubes/3)}),C_.forEach((n,e)=>{n.visible=e<Math.ceil(c.mayoSachets/2)}))}It();function aA(n){let e=[On(n.kind==="sachet"?"ui/sachet_garba":"shop/assiettes")];return n.fish&&e.push(On("ui/fish",n.fish)),n.gift&&e.push(On("ui/cadeau")),n.att&&e.push(On("market/attieke",n.att)),n.garni&&e.push(On("market/oignon")+On("market/tomate")),n.cube&&e.push(On("ui/cube_wrap",`\xD7${n.cube}`)),n.mayo&&e.push(On("ui/mayo_sachet",`\xD7${n.mayo}`)),n.egg&&e.push(On("market/oeufs",`\xD7${n.egg}`)),n.water&&e.push(On("market/eau",`\xD7${n.water}`)),n.bottle&&e.push(On("market/bidon",`\xD7${n.bottle}`)),n.oil&&e.push(On("market/huile")),n.tied&&(e[0]=On("ui/sachet_noir")),e.length>1?e.join(""):`${e[0]}<b>vide</b>`}function eb(n){let e=[];n.fish&&e.push(`\u{1F41F} ${n.fish}`),n.gift&&e.push("\u{1F381}"),n.att&&e.push(`atti\xE9k\xE9 ${n.att}`),n.garni&&e.push("\u{1F9C5}\u{1F345}"),n.cube&&e.push(`cube\xD7${n.cube}`),n.mayo&&e.push(`mayo\xD7${n.mayo}`),n.egg&&e.push(`\u0153uf\xD7${n.egg}`),n.water&&e.push(`eau\xD7${n.water}`),n.bottle&&e.push(`bidon\xD7${n.bottle}`),n.oil&&e.push("huile");let t=n.tied?"Sachet noir \u{1F6CD}\uFE0F":n.kind==="sachet"?"Sachet":"Assiette";return n.tied?`${t} : ${e.join(" \xB7 ")}`:e.length?`${t} : ${e.join(" \xB7 ")}`:`${t} vide`}function tb(n="plate"){let e=new ze,t=n==="plate"?new ce(new hn(.13,.1,.025,24),fo):new ce(new hn(.15,.12,.2,16,1,!0),new Oe({color:16777215,transparent:!0,opacity:.35,roughness:.15,side:vt}));n==="plate"?et(t,"Assiette",[.27,.032,.27,-.0125]):t.position.y=.09,e.add(t);let i=new ce(new hn(.1,.1,.004,16),new Oe({color:14195242,transparent:!0,opacity:.7,roughness:.1}));i.position.y=.1,i.visible=!1,e.add(i);let s=new ce(new es(.16,14,10),at(1118481,.35));s.scale.set(1,.9,.8),s.position.y=.1,s.visible=!1,e.add(s);let r=new ce(new es(.1,16,10,0,Math.PI*2,0,Math.PI/2),at(15985362,.9));et(r,"Attieke",[.2,.085,.2,0],wt("Attieke")&&ql),r.position.y=.012,r.visible=!1,e.add(r);let a=ga();a.position.set(.02,.06,0),a.visible=!1,e.add(a);let o=sd(26,.062,.016,9,.75);return o.position.set(-.012,.082,.012),o.visible=!1,e.add(o),e.userData={kind:n,icon:n==="plate"?"\u{1F37D}\uFE0F":"\u{1F6CD}\uFE0F",name:"",h:.03,fish:0,att:0,garni:!1,cube:0,mayo:0,egg:0,water:0,bottle:0,oil:!1,tied:!1,parts:{mound:r,fish:a,garni:o,oil:i,bag:s,disc:t}},e.userData.name=eb(e.userData),e.traverse(l=>{l.castShadow=!0}),e}function Pi(n){let e=n.userData;e.parts.mound.visible=e.att>0,e.parts.mound.scale.setScalar(.7+e.att/300),e.parts.fish.visible=e.fish>0,e.fish&&Do(e.parts.fish,e.fishSize),e.parts.garni.visible=e.garni&&!e.tied,e.parts.oil.visible=e.oil&&!e.tied,e.parts.bag.visible=e.tied;for(let t of["mound","fish","disc"])e.tied&&(e.parts[t].visible=!1);e.parts.gift&&(e.parts.gift.visible=!e.tied),e.name=eb(e),Et()}var lm=()=>2+(c.up.plateau?2:0);function lf(){c.second.forEach((n,e)=>{n.position.set(-.27+e*.03,-.36+e*.09,-.62-e*.03),n.rotation.set(.3,.4,0)}),le("swap").style.display=c.second.length?"flex":"none",le("swapN").textContent=c.second.length}function ir(n){c.carrying&&c.carrying!==n&&c.second.unshift(c.carrying),c.carrying=n,Ze.add(n),n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),lf(),Et()}function nb(n){c.carrying=n,n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),lf(),Et()}function si(){let n=c.carrying;return n.userData.kind==="seau"&&(tr.visible=!0),Ze.remove(n),c.carrying=null,c.second.length?nb(c.second.shift()):(lf(),Et()),n}function Um(){if(!c.second.length)return;let n=c.carrying,e=c.second.pop();c.second.unshift(n),nb(e),Ye("tap")}var Bm=()=>!c.carrying||["plate","sachet"].includes(c.carrying.userData.kind)&&1+c.second.length<lm();function mc(n){let e=n.userData;(e.pileMeshes||=[]).forEach(t=>n.remove(t)),e.pileMeshes=[];for(let t=1;t<e.pile;t++){let i=new ce(e.parts.disc.geometry,e.parts.disc.material);i.position.set(Math.sin(t*3)*.012,-.034*t,0),i.rotation.y=t,n.add(i),e.pileMeshes.push(i)}e.name=e.pile>1?`${e.pile} assiettes sales`:"Assiette sale",Et()}function Om(n){let e=n.userData;delete e.refillOf,Object.assign(e,{kind:"dirty",pile:1,icon:"\u{1F37D}\uFE0F",name:"Assiette sale"}),e.parts.garni.visible=e.parts.oil.visible=!1,e.parts.gift&&(e.parts.gift.visible=!1),e.parts.fish.scale.set(.5,.4,.3),e.parts.mound.scale.setScalar(.35)}function Wy(n){if(!n.fish||!n.fishSize)return"";Zt.push(n.fishSize);for(let[e,t]of[["cube","cubes"],["mayo","mayoSachets"],["egg","eggs"],["water","waterSachets"],["bottle","bottles"]])c[t]=(c[t]||0)+(n[e]||0);return n.fish=0,It(),"\u{1F41F} Poisson remis dans la passoire, rien n'est perdu."}function oA(n){if(n.userData.refillOf){te("Rapporte son assiette au client qui attend \u{1F64B}");return}if(n.userData.kind==="fish"){si(),Zt.push(...n.userData.lot),It();return}if(n.userData.kind==="carafe"){si(),Ib(n);return}if(n.userData.kind==="seau"){si(),te("Seau vid\xE9 par terre\u2026 \u{1F4A6}");return}if(n.userData.kind==="sachet"){si(),te(Wy(n.userData)||Se("VIDER_ASSIETTE"),3);return}if(n.userData.kind==="ordures"){te("Va jeter le sac dans le grand bac vert de la rue \u{1F5D1}\uFE0F");return}if(n.userData.kind==="dirty"){let t=new L;Ze.getWorldDirection(t),t.y=0,t.normalize(),ib(ae.x+t.x*.6,.012,ae.z+t.z*.6);return}let e=n.userData;if(e.fish||e.att||e.garni||e.oil){let t=Wy(e);Om(n),e.parts.fish.visible=e.parts.mound.visible=!1,km(1),te(t||Se("VIDER_ASSIETTE"),3),Et();return}si(),Rn++,It()}var ai=()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet")&&!c.carrying.userData.tied;oe.push({obj:Kd,label:()=>"Prendre un sachet (\xE0 emporter)",action:()=>ir(tb("sachet")),canUse:Bm});oe.push({obj:Ds,label:()=>"Verser l'huile du poisson",action:()=>{c.carrying.userData.oil=!0,c.potOil=Math.max(0,c.potOil-gm),ko(),Pi(c.carrying)},canUse:()=>ai()&&!c.carrying.userData.oil&&c.carrying.userData.fish>0&&c.potOil>=gm});oe.push({obj:Eo,label:()=>"Attacher + sachet noir",action:()=>{c.carrying.userData.tied=!0,c.carrying.userData.icon="\u{1F6CD}\uFE0F",Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.kind==="sachet"&&c.carrying.userData.fish>0});oe.push({obj:pa,label:()=>`${c.carrying?"Prendre une 2e assiette":"Prendre une assiette"} (${Rn})`,action:()=>{Rn--,It(),ir(tb())},canUse:()=>Bm()&&Rn>0});oe.push({obj:pa,label:()=>"Plus d'assiette propre !",action:()=>te(`\u{1F37D}\uFE0F ${Se("PLUS_ASSIETTES")} ${c.trempe?"Va \xE0 la bassine \u{1F9FD}":"D\xE9barrasse les tables"}`,3),canUse:()=>Bm()&&Rn<=0});ri.forEach((n,e)=>oe.push({obj:n,label:()=>`Poisson de ${vn[e]} F (${Lt[e].length})`,action:()=>{let t=Lt[e].shift();It(),c.carrying.userData.fish=vn[e],c.carrying.userData.fishSize=t,Pi(c.carrying)},canUse:()=>ai()&&!c.carrying.userData.fish&&Lt[e].length>0}));oe.push({obj:ri[0],label:()=>"\u{1F381} Ajouter un poisson cadeau",action:()=>{let n=Lt[0].shift();It();let e=c.carrying.userData;e.gift=1;let t=ga();Do(t,n),t.position.set(.07,.07,.04),t.rotation.y=.8,c.carrying.add(t),e.parts.gift=t,Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.fish>0&&!c.carrying.userData.gift&&!c.carrying.userData.refillOf&&Lt[0].length>0});oe.push({obj:er,label:()=>`Prendre ${Dm(Z_(Zt))}`,action:()=>Nm(Zt),canUse:()=>!c.carrying&&Zt.length>0});Rc.forEach(n=>oe.push({obj:n,label:()=>`Prendre ${Dm(Z_(Zt))}`,action:()=>Nm(Zt),canUse:()=>!c.carrying&&Zt.length>0}));ri.forEach((n,e)=>oe.push({obj:n,label:()=>{let t=ps(c.carrying.userData.lot[0]);return`Mettre \xE0 ${vn[e]} F${t===e?"":t<e?" (trop petit)":" (trop gros)"}`},action:()=>{let t=si().userData.lot;for(;t.length&&Lt[e].length<Us;)Lt[e].push(t.shift()),c.tut.binned++;It(),t.length&&(J_(t),te("Ce bac est plein : mets le reste \xE0 c\xF4t\xE9 \u{1F41F}",3))},canUse:()=>c.carrying&&c.carrying.userData.kind==="fish"&&Lt[e].length<Us}));ri.forEach((n,e)=>oe.push({obj:n,label:()=>`Changer de bac (${Lt[e].length} \xE0 ${vn[e]} F)`,action:()=>Nm(Lt[e]),canUse:()=>!c.carrying&&Lt[e].length>0}));ri.forEach((n,e)=>oe.push({obj:n,label:()=>`Bac \xE0 ${vn[e]} F plein`,action:()=>te("Ce bac est plein : mets-le dans le bac d'\xE0 c\xF4t\xE9 \u{1F41F}",3),canUse:()=>{var t;return((t=c.carrying)==null?void 0:t.userData.kind)==="fish"&&Lt[e].length>=Us}}));oe.push({obj:fa,label:()=>`Atti\xE9k\xE9 +50 F (${c.carrying.userData.att} F)`,action:()=>{c.carrying.userData.att+=50,hf("Atti\xE9k\xE9",vc),Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.att<300&&c.kg.Atti\u00E9k\u00E9>=vc});oe.push({obj:fa,label:()=>c.carrying.userData.gate?"Atti\xE9k\xE9 g\xE2t\xE9 : jette-le au grand bac":`Verser l'atti\xE9k\xE9 (${c.carrying.userData.qty} kg)`,canUse:()=>{var n;return((n=c.carrying)==null?void 0:n.userData.name)==="Atti\xE9k\xE9"},action:()=>{let n=c.carrying,e=n.userData.qty;if(n.userData.gate){te("\u{1F5D1}\uFE0F Il est g\xE2t\xE9. Jette-le dans le grand bac vert de la rue.",3);return}if(Pn.comptoir.items.includes(null))Rm("comptoir");else{Ze.remove(n),c.carrying=null;let t=oe.findIndex(i=>i.obj===n);t>=0&&oe.splice(t,1),c.kg.Atti\u00E9k\u00E9+=e}Ye("pop"),It(),Et(),te(`\u{1F35A} Bassine remplie : ${c.kg.Atti\u00E9k\u00E9.toFixed(1).replace(".",",")} kg d'atti\xE9k\xE9`,3)}});oe.push({obj:fa,label:()=>c.kg.Atti\u00E9k\u00E9<vc?"Plus d'atti\xE9k\xE9 !":`Atti\xE9k\xE9 : ${c.kg.Atti\u00E9k\u00E9.toFixed(1).replace(".",",")} kg`,canUse:()=>!c.carrying,action:()=>te("\u{1F35A} Pour remplir : prends un sac d'atti\xE9k\xE9 et verse-le ici. Plus de sac ? Commande au March\xE9 \u{1F4F1}",4)});oe.push({obj:fa,label:()=>"\u{1F35A} Plus d'atti\xE9k\xE9 !",action:()=>te("\u{1F35A} La bassine est vide. Prends un sac d'atti\xE9k\xE9 et verse-le dedans, ou commande au March\xE9 \u{1F4F1}",4),canUse:()=>ai()&&c.kg.Atti\u00E9k\u00E9<vc});var Fm=4,lA=12,ec=()=>Object.keys(yc).filter(n=>c.kg[n]<yc[n]),zm=new ce(new dt(.46,.12,.3),new Ei({visible:!1}));zm.position.copy(Tn).add(new L(.05,.05,0));Z.add(zm);oe.push({obj:wc,label:()=>`Oignon-tomate-piment (${c.garnis})`,action:()=>{let n=c.carrying.userData;n.garni=!0,n.tombe=.45,c.garnis--,It(),Pi(c.carrying),Ye("frotte"),Cn.jet(fc+.05,Bt+.14,fe.z-.36,15323106,4,{force:.5,monte:.8,taille:.007}),Cn.jet(fc+.05,Bt+.14,fe.z-.36,14168090,4,{force:.5,monte:.8,taille:.007})},canUse:()=>ai()&&!c.carrying.userData.garni&&c.garnis>0});for(let n of[zm,wc])oe.push({obj:n,label:()=>`Ranger ici : ${ma(c.carrying.userData.name,c.carrying.userData.qty)}`,action:()=>{Pn.comptoir.items.includes(null)?Rm("comptoir"):te("\u{1F4E6} C'est plein sous le comptoir. Pose le sac au sec, il servira quand une place se lib\xE8re.",3)},canUse:()=>{var e;return["Oignons","Tomates","Piment"].includes((e=c.carrying)==null?void 0:e.userData.name)&&!c.carrying.userData.gate}}),oe.push({obj:n,label:()=>`Couper oignon et tomate (${c.garnis} au bol)`,action:()=>cA(),canUse:()=>(!c.carrying||ai())&&c.garnis+Fm<=lA&&!ec().length}),oe.push({obj:n,label:()=>ec().length?`Plus assez : ${ec().join(", ").toLowerCase()}`:`Bol plein (${c.garnis} parts)`,action:()=>te(ec().length?"\u{1F9C5} Commande au March\xE9 et range les sacs sous le comptoir":"\u{1F9C5} Le bol est plein, sers d'abord"),canUse:()=>!c.carrying||ai()});oe.push({obj:Fo,label:()=>`Cube +1 (${c.carrying.userData.cube})`,action:()=>{c.carrying.userData.cube++,c.cubes--,It(),Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.cube<3&&c.cubes>0});oe.push({obj:Ps,label:()=>`Sachet d'eau +1 (${c.waterSachets} dans la glaci\xE8re)`,action:()=>{c.waterSachets--,c.carrying.userData.water=(c.carrying.userData.water||0)+1,Pi(c.carrying)},canUse:()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet")&&c.waterSachets>0&&(c.carrying.userData.water||0)<3});oe.push({obj:Ps,label:()=>`Glaci\xE8re : ${c.waterSachets} sachets d'eau`,action:()=>te(c.waterSachets?"Prends une assiette ou un sachet d'abord":"Plus d'eau ! Commande des sachets au March\xE9 \u{1F4F1}"),canUse:()=>!c.carrying});oe.push({obj:Qd,label:()=>`Mayo +1 (${c.carrying.userData.mayo})`,action:()=>{c.carrying.userData.mayo++,c.mayoSachets--,It(),Pi(c.carrying)},canUse:()=>ai()&&c.carrying.userData.mayo<2&&c.mayoSachets>0});oe.push({obj:Fo,label:()=>"Plus de cubes !",action:()=>te("Commande une bo\xEEte de cubes au March\xE9 \u{1F4F1}"),canUse:()=>ai()&&c.cubes<=0});oe.push({obj:Qd,label:()=>"Plus de mayo !",action:()=>te("Commande un paquet de sachets de mayo au March\xE9 \u{1F4F1}"),canUse:()=>ai()&&c.mayoSachets<=0});var Td=[];function ib(n,e,t){let i=si(),s=i.userData;Z.add(i),i.position.set(n,e+.034*(s.pile-1),t),i.rotation.set(0,Math.random()*3,0),i.scale.setScalar(1),Td.push(i),Ye("pop"),Math.random()<.5&&te(`\u{1F37D}\uFE0F ${Se("ASSIETTES_POSEES")}`);let r={obj:i,label:()=>`Reprendre la vaisselle (${s.pile})`,canUse:()=>!c.carrying||c.carrying.userData.kind==="dirty"&&c.carrying.userData.pile+s.pile<=6,action:()=>{oe.splice(oe.indexOf(r),1),Td.splice(Td.indexOf(i),1),Z.remove(i),c.carrying?(c.carrying.userData.pile+=s.pile,mc(c.carrying)):(ir(i),mc(i))}};return oe.push(r),i}function cf(n){c.trempe+=n,c.trempe>=9&&te(`\u{1F37D}\uFE0F ${Se("ASSIETTES_TROP")}`,3),It(),An.userData.eau.onde.value=1,Ye("eau"),Cn.jet(2.24,.8,3,15398651,12,{force:1,monte:1.4})}var Cn=new Qh(Z),uf=new ed(Z),oi=Py({camera:Ze,scene:Z,eclats:Cn,sfx:Ye,el:le("lave"),force:()=>c.up.savon?1.8:1,salit:()=>c.up.evier?0:c.up.bassines?.5:1,bassins:{savon:{pos:new L(2.24,.765,3),eau:An.userData.eau},clair:{pos:new L(2.96,.765,3),eau:hs.userData.eau}},reste:()=>c.trempe,prendre:()=>c.trempe<=0?!1:(c.trempe--,It(),!0),propre:()=>{Rn++,c.tut.washed++,It(),Et()},rendre:()=>{c.trempe++,It()},bloque:()=>is("vaisselle-bloquee","Vaisselle : aucun progr\xE8s en 6 secondes"),toile:tn.domElement,fermer:n=>{ab(),zo.visible=!0,It(),n&&te(`\u2728 ${n} assiette${n>1?"s":""} propre${n>1?"s":""}`),An.userData.eau.sale.value>.75&&te(`\u{1FAA3} ${Se("EAU_SALE")} Prends le seau`,3)}}),ac=()=>An.userData.eau.sale.value>=.95;for(let n of[N_,An,U_,hs,D_,Nw])oe.push({obj:n,label:()=>`Poser \xE0 tremper (${c.carrying.userData.pile})`,action:()=>{let e=si();cf(e.userData.pile),c.trempe<9&&Math.random()<.6&&te(`\u{1F37D}\uFE0F ${Se("ASSIETTES_POSEES")}`)},canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="dirty"}}),oe.push({obj:n,label:()=>ac()?"\u{1FAA3} Eau trop sale !":`Laver la vaisselle (${c.trempe})`,action:()=>{ac()?te(`\u{1FAA3} ${Se("EAU_SALE")} Remplis le seau au robinet`,3):(zo.visible=!1,oi.start())},canUse:()=>!c.carrying&&(c.trempe>0||ac())}),oe.push({obj:n,label:()=>"Changer l'eau des bassines",action:()=>{si(),An.userData.eau.sale.value=hs.userData.eau.sale.value=0,An.userData.eau.onde.value=hs.userData.eau.onde.value=1,Cn.jet(2.6,.85,3,11066608,26,{force:1.6,monte:1.8,taille:.012}),Ye("eau"),te("\u{1F4A7} Eau propre dans les bassines")},canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="seau"&&An.userData.eau.sale.value>.1}});gi.forEach(n=>oe.push({obj:n.mesh,label:()=>`Poser la pile ici (${c.carrying.userData.pile})`,action:()=>ib(n.x+(Math.random()-.5)*.5,.735,-2.72),canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="dirty"&&n.enabled}}));var So=10,cm=4;function Cc(){let n=c.ordures/So;A0.visible=n>.02,A0.position.y=.08+n*.5,A0.scale.setScalar(.82+n*.25)}function km(n){let e=c.ordures;c.ordures=Math.min(So,c.ordures+n),Cc(),c.ordures>=So&&e<So&&te(`\u{1F5D1}\uFE0F ${Se("POUBELLE_PLEINE")}`,3)}Cc();oe.push({obj:nf,label:()=>"Vider la pelle",action:()=>{km(c.pelle),c.pelle=0,Cn.jet(3.18,.65,1.55,6967344,14,{force:.5,monte:.8}),Ye("balai"),Et()},canUse:()=>!c.carrying&&c.pelle>0&&c.ordures<So});oe.push({obj:nf,label:()=>c.ordures>=So?"Pleine ! Sortir le sac":`Sortir le sac (${c.ordures*10} %)`,action:()=>{let n=new ze,e=ct("Sac_Legumes",[.34,.42,.32,-.2],new Oe({color:789518,roughness:.28}));n.add(e),n.userData={kind:"ordures",icon:"\u{1F5D1}\uFE0F",name:"Sac d'ordures",h:.4},c.ordures=0,Cc(),ir(n),n.scale.setScalar(.55),n.position.set(.22,-.34,-.62)},canUse:()=>!c.carrying&&c.ordures>=5});oe.push({obj:nf,label:()=>`Poubelle ${c.ordures*10} %`,action:()=>te("\u{1F5D1}\uFE0F On y vide la pelle. \xC0 moiti\xE9 pleine, tu peux sortir le sac."),canUse:()=>!c.carrying&&c.ordures<5&&!c.pelle});oe.push({obj:sf,label:()=>"Jeter le sac g\xE2t\xE9",action:()=>{let n=c.carrying;Ze.remove(n),c.carrying=null;let e=oe.findIndex(t=>t.obj===n);e>=0&&oe.splice(e,1),Ye("pop"),Et(),te("\u{1F5D1}\uFE0F Jet\xE9. La prochaine fois, rentre les sacs avant la pluie.",3)},canUse:()=>{var n;return(n=c.carrying)==null?void 0:n.userData.gate}});oe.push({obj:sf,label:()=>"Jeter le sac d'ordures",action:()=>{si(),c.tut.sac=1,Ye("pop"),te("\u{1F5D1}\uFE0F Ordures jet\xE9es, c'est propre !")},canUse:()=>{var n;return((n=c.carrying)==null?void 0:n.userData.kind)==="ordures"}});var xt=null,To=v0(),wo=y0();To.visible=wo.visible=!1;Z.add(To,wo);var P0=12,Ai=sd(44,.07,.022,21,.9);Ai.visible=!1;Z.add(Ai);var sb=new L,rb=new Mi,qy=new L,$y=new Mi,Xy=new Qi(0,0,0,"YXZ"),wd=0;function ab(){sb.copy(Ze.position),rb.copy(Ze.quaternion),wd=.35}function cA(){c.carrying&&(c.carrying.visible=!1),c.second.forEach(n=>{n.visible=!1});for(let n in yc)hf(n,yc[n]*Fm);xt={type:"coupe",t:0,duree:99,coups:0,lame:0,auto:.5,verse:0},document.body.classList.add("coupe"),Ai.visible=!0,Ai.position.copy(Tn).add(new L(-.02,.022,.02)),Ai.userData.des&&(Ai.userData.des.count=0)}addEventListener("pointerdown",()=>{(xt==null?void 0:xt.type)==="coupe"&&xt.t>.25&&(xt.tape=!0)},!0);function uA(n,e){let t=na,i=n.coups<5?0:n.coups<10?1:2,s=[t.oignon,t.tomate,t.piment][i],r=[[-.05,.03],[.06,.05],[0,-.075]][i],a=(n.coups-i*5)/(i<2?5:2);n.auto-=e,n.lame<=0&&n.coups<P0&&(n.tape||n.auto<=0)&&(n.lame=.16,n.auto=.42,n.frappe=!1),n.tape=!1;let o=Tn.x+r[0]-.038+a*.07,l=Tn.z+r[1]-.075;if(n.coups<P0){let h=.075;if(n.lame>0){n.lame-=e;let p=1-n.lame/.16;if(h=p<.45?.075*(1-p/.45):.075*((p-.45)/.55),p>=.45&&!n.frappe){n.frappe=!0,n.coups++,Ye("coupe");let d=i===1?14697770:i?12063764:15785194;Cn.jet(o,Bt+.05,Tn.z+r[1],d,5,{force:.55,monte:.7,taille:.006});let x=Math.max(.06,1-(n.coups-i*5)/(i<2?5:2));s.scale.x=x,s.position.x=Tn.x+r[0]+(1-x)*.04,Ai.userData.des&&(Ai.userData.des.count=Math.round(n.coups/P0*44)),x<.1&&(s.visible=!1),n.coups===5&&Math.random()<.45&&te(`\u{1F622} ${Se("OIGNON_COUPE")}`,2.6)}}Cs.position.set(o,Bt+.045+h,l),Cs.rotation.set(0,-Math.PI/2,h*1.6)}else{n.verse+=e/.7;let h=Math.min(1,n.verse),p=h*h*(3-2*h);if(Ai.position.set(Tn.x-.02+(fc-Tn.x+.02)*p,Bt+.022+Math.sin(p*Math.PI)*.09+p*.03,Tn.z+.02*(1-p)),Ai.scale.setScalar(1-p*.2),Cs.position.set(Ai.position.x+.09,Bt+.05+Math.sin(p*Math.PI)*.08,Tn.z-.05),Cs.rotation.set(0,-Math.PI/2,0),h>=1){xt=null,document.body.classList.remove("coupe"),ab(),Ai.visible=!1,Ai.scale.setScalar(1),c.garnis+=Fm,c.tut.coupe=(c.tut.coupe||0)+1,It(),Ye("pop"),[t.oignon,t.tomate,t.piment].forEach((d,x)=>{d.visible=!0,d.scale.x=1,d.position.x=Tn.x+[-.05,.06,0][x]}),Cs.rotation.set(Math.PI/2,0,.12),Cs.position.set(Tn.x+.02,Bt+.034,Tn.z-.035),c.carrying&&(c.carrying.visible=!0),c.second.forEach(d=>{d.visible=!0});return}}qy.set(Tn.x+.02,Bt+.44,Tn.z-.27),Xy.set(-1.02,Math.PI,0),$y.setFromEuler(Xy);let u=Math.min(1,e*8);Ze.position.lerp(qy,u),Ze.quaternion.slerp($y,u)}function ob(n){u0.value+=n,Cn.update(n),uf.update(n),oi.update(n);for(let i of[c.carrying,...c.second])if((i==null?void 0:i.userData.tombe)>0){let s=i.userData;s.tombe=Math.max(0,s.tombe-n),s.parts.garni.position.y=.082+(s.tombe/.45)**2*.16}if(xo>0&&(xo=Math.max(0,xo-n*1.6),Os.rotation.y=xo*xo*Math.PI*2),!xt)return;if(xt.type==="coupe"){xt.t+=n,uA(xt,n);return}let e=xt;e.t+=n;let t=Math.min(1,e.t/e.duree);if(e.type==="robinet")ca.visible=!0,ca.scale.set(1+Math.sin(e.t*30)*.12,.62-t*.12,1),tr.userData.niveau(t),tr.userData.eau.userData.eau.onde.value=1,Math.floor(e.t*7)!==e.coup&&(e.coup=Math.floor(e.t*7),Cn.jet(ca.position.x,.08+t*.16,da.z,13627130,3,{force:.5,monte:.8,taille:.006}),e.coup%2&&Ye("eau"));else if(e.type==="balai"){let i=Math.sin(e.t*9),s=ae.yaw;To.position.set(e.x+Math.cos(s)*i*.2,.005+Math.max(0,Math.cos(e.t*9))*.03,e.z-Math.sin(s)*i*.2),To.rotation.set(.42,s,-i*.24,"YXZ"),e.m.scale.setScalar(1-t*.92),e.m.position.x=e.x+Math.cos(s)*i*.05,Math.floor(e.t*2.86)!==e.coup&&(e.coup=Math.floor(e.t*2.86),Ye("balai"),Cn.jet(e.x,.03,e.z,e.mud?8010782:10521192,7,{force:.9,monte:.5,taille:.007,chute:2}))}else{let i=e.table,s=t*6,r=i.x-.5+(s%2<1?s%1:1-s%1),a=-3.06+t*.5;wo.position.set(r,.725,a),wo.rotation.y=Math.sin(e.t*8)*.5,i.crumbs.children.forEach(o=>{o.visible&&Math.hypot(o.position.x-r,o.position.z-a)<.18&&(o.visible=!1,Cn.jet(o.position.x,.74,o.position.z,15259816,2,{force:.7,monte:.5,taille:.006}))}),Math.floor(e.t*3)!==e.coup&&(e.coup=Math.floor(e.t*3),Ye("frotte"))}t>=1&&(xt=null,To.visible=wo.visible=!1,e.fin())}function lb(n,e,t){xt={type:"balai",m:n,x:n.position.x,z:n.position.z,t:0,duree:1.4,mud:t,coup:-1,fin:()=>{cb(n,e),c.pelle++,c.tut.balaye=1,Et(),c.pelle>=cm&&te("\u{1F9F9} Pelle pleine : vide-la dans la poubelle \u{1F5D1}\uFE0F",3)}},To.visible=!0}function cb(n,e){Wi.includes(n)&&(Z.remove(n),Wi.splice(Wi.indexOf(n),1),oe.splice(oe.indexOf(e),1))}var hA=at(14272928);gi.forEach(n=>{n.crumbs=new ze;for(let e=0;e<10;e++){let t=new ce(new dt(.03,.008,.03),hA);t.position.set(n.x-.45+Math.random()*.9,.724,-2.8+Math.random()*.5-.25),n.crumbs.add(t)}n.crumbs.visible=!1,Z.add(n.crumbs),n.dirtyPlates=[],oe.push({obj:n.mesh,label:()=>"Essuyer la table (chiffon)",action:()=>{wo.visible=!0,xt={type:"chiffon",table:n,t:0,duree:1.9,coup:-1,fin:()=>{ub(n),c.tut.essuye=1,km(1),te(`\u2728 ${Se("TABLE_PROPRE")}`)}}},canUse:()=>!c.carrying&&n.dirty&&n.dirtyPlates.length===0})});function ub(n){n.dirty=!1,n.crumbs.visible=!1,n.crumbs.children.forEach(e=>{e.visible=!0})}function hb(n,e,t){Z.add(e),e.position.set(t,.735,-2.62),e.rotation.set(0,0,0),Om(e),n.dirty=!0,n.crumbs.visible=!0,n.dirtyPlates.push(e);let i=()=>{n.dirtyPlates.splice(n.dirtyPlates.indexOf(e),1),oe.splice(oe.indexOf(s),1),Z.remove(e)},s={obj:e,label:()=>c.carrying?`Empiler (${c.carrying.userData.pile+1}/${Math.max(4,lm())})`:"D\xE9barrasser l'assiette",action:()=>{i(),c.carrying?(c.carrying.userData.pile++,mc(c.carrying)):(ir(e),mc(e))},canUse:()=>!c.carrying||c.carrying.userData.kind==="dirty"&&c.carrying.userData.pile<Math.max(4,lm())};e.userData.oter=i,oe.push(s)}var dA=[5913122,7029800,4861466,8015920],fA=[14694699,3116890,15909424,3829712,16777215,9058992,15895087],pA=[2763322,3820138,5917242,1710618],nn=n=>n[Math.floor(Math.random()*n.length)],db=fe.z+fe.d/2+.45,Hm=[[-1.35,0],[-.6,.05],[.2,-.03],[.95,.06],[1.65,0],[-1,.6],[-.2,.68],[.6,.58],[1.35,.7]].map(([n,e],t)=>({x:fe.x+n,z:db+e,row:t<5?0:1,taken:null})),Fd=0,I0=6,it=[],bo=0,Hi=[],Er=matchMedia("(max-height: 430px)"),Yy=0,fb=()=>!wr(c.carrying)&&!xt&&!le("tuto").offsetParent;function Vi(n,e,t=3){return Hi.length||performance.now()<Yy||!fb()?!1:(li(n,e,t),Yy=performance.now()+(t+(Er.matches?9:5))*1e3,!0)}function li(n,e,t=3){let i=e.replace(/[«»]/g,"").replace(new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"),"").trim();if(!n||!i)return;let s=Hi.find(a=>a.g===n);for(s&&(s.el.remove(),Hi.splice(Hi.indexOf(s),1));Hi.length>(Er.matches?0:1);)Hi.shift().el.remove();let r=document.createElement("div");r.className="bubble parle",r.textContent=i,le("hud").prepend(r),Hi.push({g:n,el:r,reste:t+i.length*.02}),n.userData.parle=Math.min(t,2.2)}function zd(n,e,t="R"){let i=n.userData.char;if(!i){n.children[4].add(e);return}let s=i.B["fore."+t];e.position.set(t==="R"?-.035:.035,-.27,.045),s.add(e)}function ms(n){if(n||(n=xr()),n&&Hl(n.sexe))return Xv(n);let e=new ze,t=at(nn(pA)),i=at(nn(fA)),s=at(nn(dA),.6),r=[];for(let l of[-.08,.08]){let u=new ce(new dt(.11,.8,.13),t);u.geometry.translate(0,-.4,0),u.position.set(l,.82,0),e.add(u),r.push(u)}let a=new ce(new hn(.19,.17,.6,14),i);a.position.y=1.12,e.add(a);for(let l of[-.24,.24]){let u=new ce(new dt(.08,.55,.09),i);u.position.set(l,1.12,0),e.add(u)}let o=new ce(new es(.13,16,12),s);return o.position.y=1.56,e.add(o),e.traverse(l=>{l.castShadow=!0}),e.userData.legs=r,e}function mA(n="normal",e="normal"){if(n==="group")return{fish:300,fishBase:300,att:300,garni:!0,cube:2,mayo:1,eatIn:!1,wave:!1,egg:0,water:0,bottle:0,total:700};let t=e==="boss",i=e==="late",s=e==="coule",r=nn(t?[300,500,500]:i?[250,300,500]:s?[150,150,200]:[150,200,200,250,250,300,300,500]),a=nn(t?[150,200,200]:i?[100,150,200]:s?[50,100,100]:[50,100,100,150,200]),o=Math.random()<.75,l=Math.random()<(s?.1:t?.6:.35)?nn([1,1,2]):0,u=Math.random()<(i?.6:s?0:.25)?1:0,h=!s&&c.up.glaciere&&Math.random()<(c.up.congel?.55:.35)?nn([1,1,2]):0,p=c.up.bidons&&Math.random()<.25?1:0,d=c.up.oeufs&&Math.random()<.3?1:0,x=Math.random()<.5,f=c.level>=2&&Math.random()<(i?.85:t?.5:s?.1:.35);return{fish:r,fishBase:r,att:a,garni:o,cube:l,mayo:u,eatIn:x,wave:f,egg:d,water:h,bottle:p,total:r+a+l*25+u*50+d*100+h*50+p*100}}function gA(n){let e=it.filter(t=>t.mode==="wait"&&!t.followers);for(let t of e)t.sway=(t.sway||Math.random()*6)+n,t.body.position.x=t.slot.x+Math.sin(t.sway*.9)*.05;if(I0-=n,I0<=0&&e.length>=2){I0=16+Math.random()*14;let t=e.slice().sort((s,r)=>s.patience/s.maxPatience-r.patience/r.maxPatience)[0],i=Hm.find(s=>!s.taken&&s.row===0);t.slot.row===1&&i&&Math.random()<.6?(t.slot.taken=null,i.taken=t,t.slot=i,t.mode="toSlot",t.path=[new L(i.x,0,i.z)],Vi(t.body,Se("CLIENT_POUSSE"),2.2)):(t.handUp=1.4,Vi(t.body,Se("CLIENT_MOI_DABORD"),2.2))}}function pb(n){let e=!1;for(let t of it)t===n||t.mode!=="wait"||t.arrivedAt>=n.arrivedAt||Fd-t.arrivedAt<20||Math.random()<.6||(t.patience-=t.maxPatience*.04,t.handUp=1.2,e||(e=!0,setTimeout(()=>Vi(t.body,Se("CLIENT_ARRIVE_AVANT"),2.6),1300)))}function xA(){let n=c.level,e=Math.random();return n>=9&&!c.critiqueVue&&c.min>660&&e<.12?(c.critiqueVue=!0,"critique"):n>=6&&e>.88&&Sr.place("moto")?"livreur":n>=5&&e<.1?"group":n>=4&&e<.18?"thief":n>=3&&e<.28?"cheat":n>=3&&e<.38?"self":"normal"}var vA=()=>Math.max(.88,1-.02*(c.level-1)),jy=()=>De.open?0:oi.on||xt?.5:1;function mb(n=xA()){let e=Hm.filter(g=>!g.taken);if(!e.length)return null;let t=nn(e),i=-1,s=0;if(n==="cheat")i=[4,3].find(g=>Lt[g].length)??-1,i<0?n="normal":s=nn(vn.slice(0,i).slice(-3));else if(n==="self"){let g=vn.map((_,w)=>w).filter(_=>Lt[_].length);g.length?(i=nn(g),s=vn[i]):n="normal"}let r=n==="livreur"?ii.livreur:n==="critique"?$v:n==="group"?xr(g=>g.profil==="coule"||g.nom==="Yann"):n==="cheat"||n==="thief"?xr(g=>g.profil!=="boss"&&g.nom!=="Tantie Akissi"):Math.random()<Math.min(.3,.05*(c.level-3))?xr(g=>g.profil==="boss"):xr(),a=(r==null?void 0:r.profil)||"normal",o=ms(r),l=n==="livreur"?"moto":a==="boss"&&c.level>=4&&Sr.place("auto")&&Math.random()<.75||a==="late"&&c.level>=6&&Sr.place("auto")&&Math.random()<.3?"auto":"",u=Math.random()<.5?-1:1,h=6.9+Math.random()*.3,p=l?new L(l==="moto"?-4.6:5.3,0,6.95):new L(u*13,0,h);o.position.copy(p),Z.add(o);let d=150*K_()*vA()*dd(c.day,c.level).pat*(n==="group"?.9:1)*({boss:.85,late:.95,coule:1.25}[a]||1)*({livreur:.85,critique:.85}[n]||1),x=mA(n,a);if(!pe.done&&pe.el&&c.day===1&&c.tut.washed<1&&n==="normal"&&(x.eatIn=!0,x.wave=!1),n==="livreur"&&(x.eatIn=!1,x.wave=!0,x.total=Math.round(x.total*1.4/25)*25),n==="critique"){let g=x.fish;x.fish=x.fishBase=500,x.garni=!0,x.eatIn=!0,x.wave=!1,x.total+=500-g}i>=0&&(x.fish=s,x.selfFish=!0,x.realFish=vn[i],x.total=x.total-x.fishBase+s);let f={body:o,who:r,profil:a,kind:n,order:x,slot:t,mode:"arrive",patience:d,maxPatience:d,t:0,its:[],grabBin:i,moyen:l,sortie:l?[new L(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3),p.clone()]:[new L(2.4,0,5.4),new L(Math.random()<.5?-13:13,0,h)],path:[...l?[new L(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3)]:[new L(u*4.2,0,h),new L(2.3,0,5.4)],new L(1.6,0,4.4),new L(i>=0?ri[i].position.x:t.x,0,i>=0?db:t.z)]};f.arrivedAt=Fd,n==="thief"&&(f.stealIn=5+Math.random()*8),n==="group"&&(f.followers=[[-.45,.5],[.45,.5],[-.3,1],[.3,1]].map(([g,_])=>{let w=ms();return w.userData.off=new L(g,0,_),w.position.copy(p).add(w.userData.off),Z.add(w),w})),t.taken=f;let y=document.createElement("div");y.className="bubble",le("hud").prepend(y),f.bubble=y,Gm(f);let m=()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet");return f.its.push({obj:o,label:()=>"Tu as pris plus cher que \xE7a !",action:()=>MA(f),canUse:()=>f.order.selfFish&&!f.accused&&f.mode==="wait"&&!c.carrying}),f.its.push({obj:o,label:()=>"Rends le cube !",action:()=>EA(f),canUse:()=>(f.mode==="steal"||f.stoleT>0)&&!f.caught}),f.its.push({obj:o,label:()=>`Mettre son poisson (\xAB ${f.order.fish} F \xBB) sur l'assiette`,action:()=>bA(f),canUse:()=>f.mode==="wait"&&f.handFish&&ai()&&!c.carrying.userData.fish}),f.its.push({obj:o,label:()=>{var g;return f.mode==="wavePay"?(g=H0(f))!=null&&g.arrived?"Wave re\xE7u : laisser partir":Ar(H0(f))?"Wave pas re\xE7u : le chasser":"V\xE9rifier le Wave":`Servir le n\xB0\xA0${f.n||""} (${f.order.total}\xA0F)`},action:()=>{if(f.mode!=="wavePay")return RA(f);let g=H0(f),_=on.indexOf(g);g!=null&&g.arrived?Ym(_):Ar(g)?Bb(_):Go("wave")},canUse:()=>f.mode==="wait"&&m()&&(!f.handFish||c.carrying.userData.fish>0)||f.mode==="wavePay"}),f.its.push({obj:o,label:()=>{var g;return`Prendre son assiette (rajout : ${(g=Vm[f.need])==null?void 0:g.name})`},action:()=>SA(f),canUse:()=>f.mode==="refill"&&!c.carrying}),f.its.push({obj:o,label:()=>`Rendre l'assiette${fm(f)?` (+${fm(f)} F)`:""}`,action:()=>wA(f),canUse:()=>f.mode==="waitRefill"&&c.carrying===f.plate}),f.it=f.its[3],l&&(o.visible=!1,f.mode="route",f.engin=Sr.garer(l,l==="moto"?"moto":a==="boss"?"suv":"auto",()=>{o.visible=!0,f.mode="arrive",Vi(o,Se(n==="livreur"?"LIVREUR":"BOSS_VOITURE"),3)})),oe.push(...f.its),it.push(f),f}var On=(n,e)=>`<img src="assets/${n}.webp" alt="">${e?`<b>${e}</b>`:""}`;function Gm(n){n.bubble.innerHTML=`<b class="nb">${n.n||""}</b><div class="pat"><i></i></div>`}var wr=n=>!!n&&["plate","sachet"].includes(n.userData.kind)&&!n.userData.refillOf,jn=n=>!!n&&!!n.bubble&&!!n.n&&["wait","steal","toSlot"].includes(n.mode)&&it.includes(n),gb=(n,e)=>n.order.eatIn===(e.kind==="plate");function xb(n,e){let t=(i,s,r)=>{let a=n[s]||0,o=(e==null?void 0:e[s])||0;return a||o?{img:[i],t:r?o&&o<a?`${o}/${a}`:a:a>1?o&&o<a?`${o}/${a}`:`\xD7${a}`:"",ok:a>0&&o===a,mal:o>a}:null};return[{img:[n.eatIn?"shop/assiettes":"ui/sachet_garba"],ok:!!e},{img:["ui/fish"],t:n.fish,ok:(e==null?void 0:e.fish)===n.fish,mal:!!(e!=null&&e.fish)&&e.fish!==n.fish},t("market/attieke","att",!0),n.garni||e!=null&&e.garni?{img:["market/oignon","market/tomate"],ok:!!(e!=null&&e.garni)&&!!n.garni}:null,t("ui/cube_wrap","cube"),t("ui/mayo_sachet","mayo"),t("market/oeufs","egg"),t("market/eau","water"),t("market/bidon","bottle"),{img:["market/huile"],ok:!!(e!=null&&e.oil)},n.eatIn?null:{img:["ui/sachet_noir"],ok:!!(e!=null&&e.tied)}].filter(Boolean)}var wn=null,um=0,Zy="",hm=0,Jy=null,Ky=0;function yA(n){n!==Jy&&(Jy=n,Ky=performance.now()),jn(wn)&&n&&n!==wn&&performance.now()-Ky<900&&(n=null);let e=o=>o.slice().sort((l,u)=>l.patience/l.maxPatience-u.patience/u.maxPatience)[0]||null,t=it.filter(jn);if(!wr(c.carrying))return performance.now()<um&&jn(wn)?wn:n||(jn(wn)?wn:e(t));let i=c.carrying.userData,s=c.second.filter(wr).map(o=>o.userData.pour),r=t.filter(o=>gb(o,i)&&!s.includes(o)),a=i.fish||i.att||i.garni||i.cube||i.mayo;return jn(i.pour)||(i.pour=null),i.pour&&!a&&performance.now()>=um&&r.includes(n)&&(i.pour=n),i.pour||(i.pour=[wn,n].find(o=>r.includes(o))||e(r.filter(o=>!xb(o.order,i).some(l=>l.mal)))||e(r)),i.pour}function _A(n){for(let o of it)o.mode==="wait"&&!o.n&&o.bubble&&(o.n=c.ticket=(c.ticket||0)+1,Gm(o));if(wn=yA(n),performance.now()<hm)return;hm=performance.now()+120;let e=le("tickets"),t=it.filter(jn).sort((o,l)=>o.n-l.n),i=wr(c.carrying)?c.carrying.userData:null;jn(wn)&&t.unshift(t.splice(t.indexOf(wn),1)[0]);let s=o=>t.map(l=>{let u=l.order,h=l===wn,p=h?xb(u,i):null,d=p==null?void 0:p.every(x=>x.ok);return`<button class="tk${h?" moi":""}${d?" pret":""}" data-tk="${l.n}"><b class="nb">${l.n}</b>${h?(d&&Er.matches?"<strong>Pr\xEAt</strong>":"")+p.filter(x=>!(x.ok&&Er.matches)).map(x=>`<span class="${x.mal?"mal":x.ok?"ok":""}">${x.img.map(f=>On(f)).join("")}${x.t?`<b>${x.t}</b>`:""}</span>`).join("")+(u.wave?"<em>Wave</em>":""):o>1?"":`<span>${On("ui/fish")}<b>${u.fish}</b></span>${o?"":`<span>${On(u.eatIn?"shop/assiettes":"ui/sachet_noir")}</span>`}`}<u><i></i></u></button>`}).join(""),r=Er.matches?t.length<=3?1:2:0,a=s(r);if(a!==Zy){Zy=a,document.body.classList.toggle("cmd",t.length>0);for(let o=r;o<4&&(e.innerHTML=o>r?s(o):a,e.classList.toggle("dense",o===3),!(e.scrollWidth<=e.clientWidth+1));o++);}t.forEach((o,l)=>{var p;let u=Math.max(0,o.patience/o.maxPatience),h=(p=e.children[l])==null?void 0:p.querySelector("u i");h&&(h.style.width=`${u*100}%`,h.style.background=dm(u))})}var dm=n=>n>.5?"#6fbf73":n>.25?"#e0b13a":"#d5483c";le("tickets").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-tk]"),t=e&&it.find(s=>s.n===+e.dataset.tk&&jn(s));if(!t)return;n.stopPropagation(),Ye("tap");let i=wr(c.carrying)?c.carrying.userData:null;if(i&&!gb(t,i)){te(t.order.eatIn?`\u{1F37D}\uFE0F Le n\xB0 ${t.n} mange ici : il lui faut une assiette`:`\u{1F6CD}\uFE0F Le n\xB0 ${t.n} emporte : il lui faut un sachet`);return}i&&([c.carrying,...c.second].forEach(s=>{s.userData.pour===t&&(s.userData.pour=null)}),i.pour=t),wn=t,um=performance.now()+25e3,hm=0});function vb(n){var t;if(!n.handFish)return;let e=n.grabBin;Lt[e].length<Us?Lt[e].push(n.handFish.size):Zt.push(n.handFish.size),(t=n.handFish.mesh.parent)==null||t.remove(n.handFish.mesh),n.handFish=null,It()}function bA(n){var t;let e=c.carrying.userData;e.fish=n.order.fish,e.fishSize=n.handFish.size,(t=n.handFish.mesh.parent)==null||t.remove(n.handFish.mesh),n.handFish=null,Pi(c.carrying)}function MA(n){if(n.accused=!0,n.order.realFish>n.order.fish){let e=n.order.realFish-n.order.fish;n.order.fish=n.order.realFish,n.order.total+=e,c.caught++,Gm(n),li(n.body,Se("TRICHEUR_DEMASQUE",{prix:n.order.fish}),3),te(`\u{1F440} Bien vu : +${e} F`,2.4)}else n.patience-=n.maxPatience*.2,li(n.body,`Regarde bien, j'ai pris dans ${n.order.fish} !`,3),Ye("bad")}function EA(n){var e,t;n.caught=!0,n.stoleT=0,n.mode==="steal"?(n.mode="wait",n.body.rotation.y=Math.PI):(c.stolenCubes-=25,c.cubes++,It()),n.body.children[4].rotation.set(0,0,0),(t=(e=n.cubeMesh)==null?void 0:e.parent)==null||t.remove(n.cubeMesh),c.money+=25,c.cash+=25,c.recette+=25,c.caught++,te(`\u{1F9C2} ${Se("VOLEUR_CUBE_ATTRAPE")} +25 F`,3),Et()}var Vm={att:{name:"atti\xE9k\xE9 +50",img:["market/attieke","+50"],price:50},oil:{name:"huile",img:["market/huile"],price:0},fish:{name:"poisson 150",img:["ui/fish","150"],price:150}},fm=n=>{var e;return((e=Vm[n.need])==null?void 0:e.price)||0},pm=n=>({att:"atti\xE9k\xE9",oil:"huile",fish:"poisson"})[n.need];function yb(n){n.mode="refill",n.need=nn(["att","att","oil","fish"]),n.patience=n.maxPatience=70*K_(),n.body.children[4].rotation.x=Math.PI;let e=document.createElement("div");e.className="bubble",le("hud").prepend(e),n.bubble=e,e.innerHTML=`<div class="ord">${On(...Vm[n.need].img)}</div><div class="pat"><i></i></div>`,li(n.body,Se("RAJOUT_DEMANDE",{quoi:pm(n)}),3.4)}function SA(n){let e=n.plate.userData;Z.remove(n.plate),n.need==="att"&&(e.att=0),n.need==="oil"&&(e.oil=!1),n.need==="fish"&&(e.fish=0),e.refillOf=n,ir(n.plate),Pi(n.plate),n.mode="waitRefill"}function TA(n){let e=n.plate.userData;return n.need==="att"?e.att>=50:n.need==="oil"?e.oil:e.fish===150}function wA(n){if(!TA(n)){li(n.body,Se("RAJOUT_DEMANDE",{quoi:pm(n)}));return}si(),delete n.plate.userData.refillOf,Z.add(n.plate),n.plate.position.set(n.seat.x,.735,-2.62),n.plate.rotation.set(0,0,0);let e=fm(n);c.money+=e,c.recette+=e,c.cash+=e,li(n.body,Se("RAJOUT_MERCI",{quoi:pm(n)})),e&&(te(`+${e} F`),Ye("coin")),n.body.children[4].rotation.x=0,n.bubble.remove(),n.bubble=null,n.mode="eat",n.eat=10+Math.random()*6,Et()}function AA(n){c.angry++,li(n.body,Se("CLIENT_FACHE_PART"),3),Ye("bad"),n.body.children[4].rotation.x=0,n.body.position.y=0,n.bubble&&(n.bubble.remove(),n.bubble=null),c.carrying===n.plate||c.second.includes(n.plate)?(Om(n.plate),mc(n.plate)):(Z.remove(n.plate),hb(n.table,n.plate,n.seat.x)),n.seat.taken=null,No(n)}var ta=new L;function mm(n){return ta.copy(n.body.position),ta.y=1.2,ta.distanceTo(Ze.position)>7?!1:(ta.project(Ze),ta.z<1&&Math.abs(ta.x)<.75&&Math.abs(ta.y)<.95)}function fi(n,e){li(n.body,e,3),Ye("bad"),n.body.userData.regarde=ae}function RA(n){let e=c.carrying.userData,t=n.order;if(!e.fish)return fi(n,`\xAB ${Se("CLIENT_PAS_POISSON")} \xBB`);if(e.fish!==t.fish)return fi(n,`\xAB ${Se("CLIENT_MAUVAIS_BAC",{prix:t.fish})} \xBB`);let i=vn.indexOf(t.fish)-ps(e.fishSize);if(i>=2)return c.complaints=(c.complaints||0)+1,fi(n,`\xAB ${Se("CLIENT_TROP_PETIT_REFUS",{prix:t.fish})} \xBB \u{1F624}`);if(e.att<t.att)return fi(n,`\xAB ${Se("CLIENT_MANQUE_ATTIEKE",{att:t.att})} \xBB`);if(t.garni&&!e.garni)return fi(n,`\xAB ${Se("CLIENT_MANQUE_GARNITURE")} \xBB`);if(e.cube<t.cube)return fi(n,`\xAB ${Se("CLIENT_MANQUE_CUBE")} \xBB`);if(e.mayo<t.mayo)return fi(n,`\xAB ${Se("CLIENT_MANQUE_MAYO")} \xBB`);if((e.egg||0)<(t.egg||0))return fi(n,`\xAB ${Se("CLIENT_MANQUE_OEUF")} \xBB`);if((e.water||0)<(t.water||0))return fi(n,`\xAB ${Se("CLIENT_MANQUE_EAU")} \xBB`);if((e.bottle||0)<(t.bottle||0))return fi(n,`\xAB ${Se("CLIENT_MANQUE_BIDON")} \xBB`);if(!e.oil)return fi(n,`\xAB ${Se("CLIENT_MANQUE_HUILE")} \xBB`);if(t.eatIn&&e.kind!=="plate")return fi(n,`\xAB ${Se("CLIENT_VEUT_ASSIETTE")} \xBB`);if(!t.eatIn&&e.kind!=="sachet")return fi(n,`\xAB ${Se("CLIENT_VEUT_SACHET")} \xBB`);if(!t.eatIn&&!e.tied)return fi(n,`\xAB ${Se("CLIENT_ATTACHER")} \xBB`);n.handFish&&(vb(n),t.selfFish=!1,n.body.children[4].rotation.x=0,te("\u{1F41F} Il repose le morceau qu'il avait pris"));let s=si(),r=i<0||e.att>t.att||e.cube>t.cube||e.mayo>t.mayo;i===1&&(c.complaints=(c.complaints||0)+1);let a=`\xAB ${Se(i===1?"CLIENT_PETIT_RALE":r?"CLIENT_GROS_MORCEAU":"CLIENT_MERCI")} \xBB${i===1?" \u{1F612}":""}`;if(n.kind==="group"&&(a=`\xAB ${Se("GROUPE_MERCI")} \xBB \u{1F465}`),e.gift&&(c.fidelity++,a=`\xAB ${Se("POISSON_CADEAU")} \xBB \u{1F381}`),t.selfFish&&t.realFish>t.fish&&!n.accused&&(c.stolenFish+=t.realFish-t.fish),pb(n),n.kind==="critique"&&(c.fidelity+=3,li(n.body,Se("CRITIQUE"),3.5),setTimeout(()=>te("\u{1F4C8} Sa vid\xE9o tourne partout : plus de clients viennent te voir !",4),3500)),t.wave){v3(n,s,a);return}c.money+=t.total,c.recette+=t.total,c.cash+=t.total,c.served++,te(`+${em(t.total)}`),li(n.body,a,3.2),Ye("coin"),gc(n,s)}function gc(n,e){let t=n.order;if(n.slot.taken=null,t.eatIn&&Qy()){let{t:i,seat:s}=Qy();s.taken=n,n.table=i,n.seat=s,n.plate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0),n.mode="toTable",n.path=[new L(2.5,0,n.body.position.z),new L(2.5,0,-1.6),new L(s.x,0,-1.7),new L(s.x,0,-2.12)]}else{e.parent&&e.parent.remove(e),e.userData.kind==="plate"&&(c.trempe++,It(),te("\u{1F6CD}\uFE0F Plus de place assise : il emporte dans un sachet noir"));let i=new ce(new es(.1,10,8),at(1118481,.4));i.position.set(.26,.8,.05),n.body.add(i),No(n)}n.bubble&&(n.bubble.remove(),n.bubble=null),Et()}function Qy(){for(let n of gi)if(n.enabled){for(let e of n.seats)if(!e.taken)return{t:n,seat:e}}return null}function No(n){n.mode="leave";let e=n.body.position;n.path=e.z<1.8?[new L(e.x,0,-1.6),new L(2.5,0,-1.6),new L(2.5,0,2.1),new L(1.6,0,4.4),...n.sortie]:[new L(1.6,0,4.4),...n.sortie],n.sortie=n.sortie.map(t=>t.clone())}function pd(n,e){var h;let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=((h=n.body.userData.char)==null?void 0:h.A)||s0.normal,l=mi.rain>.4&&i.z>4.2?1.7:i.z>5.6||i.x>5?1.35:1,u=o.v*l*e;if(n.t+=e*o.cad*l,n.body.userData.legs.forEach((p,d)=>{p.rotation.x=Math.sin(n.t+d*Math.PI)*o.pas}),a<=u)i.x=t.x,i.z=t.z,n.path.shift();else{i.x+=s/a*u,i.z+=r/a*u;{let p=Math.atan2(s,r)-n.body.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),n.body.rotation.y+=p*Math.min(1,e*9)}}return n.path.length?!1:(n.body.userData.legs.forEach(p=>{p.rotation.x=0}),!0)}function CA(n){var e;Z.remove(n.body),(e=n.followers)==null||e.forEach(t=>Z.remove(t)),n.engin&&Sr.repartir(n.engin),n.bubble&&n.bubble.remove(),n.its.forEach(t=>oe.splice(oe.indexOf(t),1)),it.splice(it.indexOf(n),1)}function _b(n){var e,t,i,s;if(Fd+=n,gA(n),c.open&&!De.open&&(bo-=n,bo<=0)){let r=dd(c.day,c.level);it.filter(o=>!["eat","toTable","leave"].includes(o.mode)).length<r.n?(mb(),bo=Math.min(40,(14+Math.random()*12)*r.lent/rA())):bo=3}for(let r of[...it]){_o=r;let a=r.body.children[4];if(r.versT>0&&(r.versT-=n),r.body.userData.regarde=r.versT>0&&((e=r.vers)!=null&&e.body.parent)?r.vers.body.position:r.mode==="wait"&&(r.handUp>0||r.patience<r.maxPatience*.5||Math.sin(Fd*.5+r.arrivedAt)>-.3)?ae:null,r.mode==="arrive"){if(pd(r,n))if(r.body.rotation.y=Math.PI+(Math.random()-.5)*.5,r.grabBin>=0)r.mode="grab",r.timer=1.8;else{r.mode="wait";let o=r.kind==="critique"?"CRITIQUE":{boss:"BOSS_COMMANDE",late:Math.random()<.5?"LATE_COMMANDE":"CLIENT_CHIC",coule:"COULE_COMMANDE"}[r.profil];r.kind==="group"&&(r.dit=!0,Vi(r.body,Se("GROUPE_COMMANDE"),3)),r.kind==="critique"&&te("\u{1F4F2} Une critique du garba te filme : sers-la vite et bien !",4),c.up.vitres&&c.up.clim&&!r.dit&&Math.random()<.12?(r.dit=!0,Vi(r.body,Se("CLIENT_VITRES"))):o&&["normal","critique"].includes(r.kind)&&!r.dit&&(r.dit=!0,Vi(r.body,Se(o)))}}else if(r.mode==="grab"){if(r.timer-=n,a.rotation.x=-1.3-Math.sin(r.timer*6)*.15,r.timer<.9&&!r.handFish){let o=Lt[r.grabBin].shift();if(o===void 0)r.order.selfFish=!1,r.grabBin=-1,r.timer=0;else{let l=ga();Do(l,o),l.position.set(0,-.3,.06),a.add(l),zd(r.body,l,"L"),r.handFish={size:o,mesh:l}}It()}r.timer<=0&&(a.rotation.x=-.5,r.mode="toSlot",r.path=[new L(r.slot.x,0,r.slot.z)],r.handFish&&li(r.body,Se("CLIENT_SE_SERT",{prix:r.order.fish}),3))}else if(r.mode==="toSlot")pd(r,n)&&(r.mode="wait",r.body.rotation.y=Math.PI+(Math.random()-.5)*.5);else if(r.mode==="wait"||r.mode==="steal")r.handUp>0&&(r.handUp-=n,a.rotation.x=r.handUp>0?Math.PI+Math.sin(r.handUp*14)*.25:r.handFish?-.5:0),r.stoleT>0&&(r.stoleT-=n,r.stoleT<=0&&(a.rotation.set(0,0,0),(i=(t=r.cubeMesh)==null?void 0:t.parent)==null||i.remove(r.cubeMesh))),r.kind==="thief"&&!r.stolen&&!r.caught&&r.mode==="wait"&&(r.stealIn-=n,r.stealIn<=0&&!mm(r)&&(r.mode="steal",r.timer=3.5,te("\u{1F9C2} On te vole un cube ! Suis la fl\xE8che et touche le voleur.",4),Ye("bad"))),r.mode==="steal"&&(r.timer-=n,r.body.rotation.y=Math.PI+Math.atan2(Fo.position.x-r.body.position.x,1)*.6,a.rotation.x=-1.4,a.rotation.z=.5,r.timer<=0&&(r.mode="wait",r.stolen=!0,r.stoleT=10,r.body.rotation.y=Math.PI,a.rotation.x=-.4,a.rotation.z=0,r.cubeMesh=new ce(new dt(.04,.04,.04),at(14694699)),zd(r.body,r.cubeMesh,"L"),c.stolenCubes+=25,c.cubes=Math.max(0,c.cubes-1),It(),mm(r)||te(`${Se("VOLEUR_CUBE_REUSSI")} \u{1F9C2}`,2.5))),r.patience-=n*jy()*(Wi.length>4?1.15:1)*(r===wn&&["plate","sachet"].includes((s=c.carrying)==null?void 0:s.userData.kind)?.5:1),r.patience<=0&&(c.angry++,li(r.body,Se("CLIENT_FACHE_PART"),3),Et(),Ye("bad"),vb(r),r.slot.taken=null,r.bubble.remove(),r.bubble=null,No(r));else if(r.mode==="toTable")pd(r,n)&&(r.mode="eat",r.eat=r.eatTotal=25+Math.random()*15+(c.up.tele?8:0),YA(r.table),r.body.rotation.y=Math.PI,r.body.position.y=-.38,r.body.remove(r.plate),Z.add(r.plate),r.plate.position.set(r.seat.x,.735,-2.62));else if(r.mode==="eat"){if(r.eat-=n,r.body.children[3].rotation.x=Math.sin(performance.now()/300)*.5-.6,c.level>=2&&!r.refillAsked&&r.eat<r.eatTotal/2&&(r.refillAsked=!0,Math.random()<.4)){r.body.children[3].rotation.x=0,yb(r);continue}r.eat<=0&&(r.body.children[3].rotation.x=0,r.body.position.y=0,Z.remove(r.plate),hb(r.table,r.plate,r.seat.x),r.profil==="boss"&&Math.random()<.6?(c.money+=100,c.recette+=100,c.cash+=100,te(`${r.who.nom} : \xAB ${Se("POURBOIRE",{prix:100})} \xBB +100 F \u{1F49B}`),Et()):r.profil!=="coule"&&c.up.tables&&Math.random()<.4&&(c.money+=50,c.recette+=50,c.cash+=50,te(`\xAB ${Se("POURBOIRE",{prix:50})} \xBB +50 F \u{1F49B}`),Et()),ha(r.seat.x+(Math.random()-.5),-1.8+Math.random()*.6),r.seat.taken=null,No(r))}else r.mode==="refill"||r.mode==="waitRefill"?(r.patience-=n*jy(),r.patience<=0&&AA(r)):r.mode==="leave"&&pd(r,n)&&CA(r);if(r.followers){let o=r.mode==="arrive"||r.mode==="leave";r.followers.forEach(l=>{l.position.copy(r.body.position).add(l.userData.off),l.rotation.y=r.body.rotation.y,l.userData.legs.forEach((u,h)=>{u.rotation.x=o?Math.sin(r.t+h*Math.PI+l.userData.off.x*3)*.45:0})})}}}var Vt=new L,PA=["wait","steal","wavePay","refill","waitRefill"];function bb(){let n=[],e=En.w,t=En.h,i=document.body.classList.contains("cmd"),s=Er.matches?i?84:78:i?106:92,r=(h,p,d,x)=>{Vt.copy(p.position),p.parent&&p.parent!==Z&&p.getWorldPosition(Vt);let f=Vt.y;Vt.y+=d;let y=Vt.distanceTo(Ze.position);if(Vt.project(Ze),(h.classList.contains("num")||h.classList.contains("parle"))&&Vt.z<1&&y<5&&(1-Vt.y)/2*t<s+(h.offsetHeight||30)&&(Vt.copy(p.position),Vt.y=f+1.05*(p.scale.y||1),Vt.project(Ze)),!x||Vt.z>=1||Math.abs(Vt.x)>1.02||y>13){h.style.display="none";return}h.style.display="block";let m=h.offsetWidth,g=Math.max(m/2+66,Math.min(e-m/2-6,(Vt.x+1)/2*e));n.push({el:h,x:g,y:Math.max(s+h.offsetHeight,(1-Vt.y)/2*t),w:m,h:h.offsetHeight})},a=null,o=.45;for(let h of it)if(!(!jn(h)&&h.mode!=="wait")&&(Vt.copy(h.body.position),Vt.y+=1.5,Vt.project(Ze),Vt.z<1)){let p=Math.abs(Vt.x)-(h===wn?.05:0)-(Xn&&Xn.obj===h.body?1:0);p<o&&(o=p,a=h)}_A(jn(a)?a:null);for(let h of it){if(!h.bubble)continue;h.bubble.classList.toggle("moi",h===wn),h.bubble.classList.toggle("num",jn(h)),r(h.bubble,h.body,1.92+(h.slot&&h.slot.row&&h.mode!=="eat"?.22:0),(PA.includes(h.mode)||jn(h))&&!(jn(h)&&Hi.some(f=>f.g===h.body)));let p=h.patience/h.maxPatience,d=h.bubble.querySelector(".nb"),x=h.bubble.querySelector(".pat i");d&&(d.style.borderColor=dm(p)),x&&(x.style.width=`${h.mode==="wavePay"?100:p*100}%`,x.style.background=dm(p))}for(let h of Hi){let p=it.find(x=>x.body===h.g),d=jn(p)?String(p.n):"";(h.el.dataset.n||"")!==d&&(d?h.el.dataset.n=d:delete h.el.dataset.n),r(h.el,h.g,2.02,!!h.g.parent)}n.sort((h,p)=>p.y-h.y);let l=[];for(let h of n){let p=h.y;for(let d=0;d<12;d++){let x=l.find(f=>Math.abs(f.x-h.x)<(f.w+h.w)/2+2&&p>f.y-f.h-2&&p-h.h<f.y+2);if(!x)break;p=x.y-x.h-3}h.y=p,l.push(h)}let u=l.length?Math.max(0,(Er.matches?i?84:48:i?108:64)-Math.min(...l.map(h=>h.y-h.h))):0;for(let h of l)h.el.style.left=`${h.x}px`,h.el.style.top=`${h.y+u}px`}function IA(n){for(let e of[...Hi])e.reste-=n,e.reste<=0&&(e.el.remove(),Hi.splice(Hi.indexOf(e),1))}var xc=6,Ln=0,ot=null,ls=null,tc=0,Wm=new L(-2.55,0,2.38),LA=new L(-2.35,0,.6),Mb=["Zi\xE9","Moussa","Kouam\xE9","Drissa","Yao","Bakary"],L0=9,D0=30,N0=10;function DA(n){L0-=n,D0-=n;let e=t=>t.body.position.distanceTo(Ze.position)<9;if(L0<=0){L0=13+Math.random()*12;let t=Math.random()<.5,i=it.filter(r=>r.mode===(t?"eat":"wait")&&e(r)&&!r.followers),s=i.length?i:it.filter(r=>r.mode===(t?"wait":"eat")&&e(r));if(s.length){let r=nn(s),a=s.filter(l=>l!==r).sort((l,u)=>l.body.position.distanceTo(r.body.position)-u.body.position.distanceTo(r.body.position))[0],o=Vi(r.body,Se(r.mode==="eat"?"BLAGUE_TABLE":r.profil==="late"&&Math.random()<.3?"CLIENT_CHIC":"BLAGUE_ATTENTE"),3.6);a&&(r.vers=a,a.vers=r,r.versT=a.versT=6,setTimeout(()=>{if(a.body.parent){Jh(a.body,2);for(let l of s)l.patience=Math.min(l.maxPatience,l.patience+5),Math.random()<.5&&Jh(l.body,1.4);Ye("rire"),o&&fb()&&li(a.body,Se("BLAGUE_REPONSE"),3)}},2600))}}if(D0<=0&&(D0=34+Math.random()*30,ot&&["fry","cut"].includes(ot.mode)&&ot.body.position.distanceTo(Ze.position)<7&&Vi(ot.body,Se("BLAGUE_BAKARY"),3.6)),Q_()&&c.open&&(N0-=n,N0<=0)){N0=15+Math.random()*14;let t=nn(it.filter(i=>["wait","eat"].includes(i.mode)).concat([null]));if(t){let i=Se("MATCH");Vi(t.body,i,3.4),i.startsWith("Goo")&&(Ye("fete"),it.forEach(s=>{s.mode==="wait"&&(s.handUp=2.4),Jh(s.body,2.4),s.patience=Math.min(s.maxPatience,s.patience+14)}))}}}function hf(n,e){c.kg[n]=Math.max(0,+(c.kg[n]-e).toFixed(3)),c.kg[n]<(NA[n]||.005)&&(c.kg[n]=0);let t=0,i=[];for(let r of Object.values(Pn))r.items.forEach((a,o)=>{a&&a.userData.name===n&&(t+=a.userData.qty,i.push({z:r,i:o,g:a}))});let s=t-c.kg[n];for(let{z:r,i:a,g:o}of i.reverse()){if(s<=1e-6)break;o.userData.qty<=s+1e-6?(s-=o.userData.qty,r.items[a]=null,Tr.delete(o),Z.remove(o),oe.splice(oe.findIndex(l=>l.obj===o),1),c.stock[n]=Math.max(0,(c.stock[n]||0)-1)):(o.userData.qty=+(o.userData.qty-s).toFixed(2),s=0)}}var vc=.06,yc={Oignons:.03,Tomates:.03,Piment:.006},NA={Atti\u00E9k\u00E9:.06,Oignons:.03,Tomates:.03,Piment:.006,Huile:.02},oc=.06,gm=.015,Mo=.2,ds=2,df=6,U0=Z.children.find(n=>n.isMesh&&Math.abs(n.position.x+2.9)<.01&&Math.abs(n.position.y-.74)<.01);function ko(){if(!U0)return;let n=c.potOil/ds;U0.visible=n>.02,U0.position.y=.48+n*.26}var _c=0;function Eb(){if(c.up.congel)return"";let n=0,e=0,t=!1,i=Pn.poisson;return Ln&&++_c>1?(Ln=_c=0,t=!0):Ln&&e++,i.items.forEach((s,r)=>{if(!(!s||s.userData.name!=="Thon")){if(s.userData.nuits=(s.userData.nuits||0)+1,s.userData.nuits<2){e++;return}n+=s.userData.qty||Ac.Thon,i.items[r]=null,Tr.delete(s),oe.splice(oe.findIndex(a=>a.obj===s),1),Z.remove(s),c.stock.Thon=Math.max(0,(c.stock.Thon||0)-1)}}),n?`\u{1F922} Deux nuits sans cong\xE9lateur : ${ma("Thon",n)} g\xE2t\xE9${n>1?"s":""}.`:t?"\u{1F922} Le thon entam\xE9 avait deux jours, il s'est g\xE2t\xE9.":e?"\u{1F41F} Le thon a tenu la nuit sur la glace. Cuis-le aujourd'hui, demain il sera g\xE2t\xE9.":""}function UA(){if(Ln>0)return!0;let n=Pn.poisson,e=n.items.reduce((i,s,r)=>s&&(i<0||(s.userData.nuits||0)>(n.items[i].userData.nuits||0))?r:i,-1);if(e<0)return!1;let t=n.items[e];return _c=t.userData.nuits||0,Ln=xc,t.userData.qty=Math.ceil(t.userData.qty||Ac.Thon)-1,nd(t,t.userData.qty),t.userData.qty>0||(n.items[e]=null,Tr.delete(t),oe.splice(oe.findIndex(i=>i.obj===t),1),Z.remove(t),c.stock.Thon=Math.max(0,c.stock.Thon-1)),!0}function Sb(n,e,t){let i=ms(ii.apprenti);if(!i.userData.char){let o=new ce(new dt(.3,.5,.02),at(16118506));o.position.set(0,1,.18),i.add(o)}let s=id(),r=ct("Ecumoire",[.573,.086,.176,-.02],ay);s.visible=r.visible=!1,Z.add(s,r),i.position.copy(e),Z.add(i);let a={lame:s,louche:r,body:i,speed:n,name:t||nn(Mb.slice(0,5)),mode:"toCut",timer:0,path:[Wm.clone()],t:0,carry:0,lastMoan:0};return a.it={obj:i,label:()=>`${a.name} (vitesse ${a.speed})`,action:()=>VA(a),canUse:()=>!c.carrying},oe.push(a.it),a}ot=Sb(1,Wm.clone(),"Bakary");var e_=n=>[.36,.65,1.1,1.75][Math.min(4,n.speed)-1];function vo(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=[.75,.95,1.15,1.35][Math.min(4,n.speed||3)-1],l=o*e;return n.t+=e*7.3*o,n.body.userData.legs.forEach((u,h)=>{u.rotation.x=Math.sin(n.t+h*Math.PI)*.45}),a<=l?(i.x=t.x,i.z=t.z,n.path.shift()):(i.x+=s/a*l,i.z+=r/a*l,n.body.rotation.y=Math.atan2(s,r)),n.path.length?!1:(n.body.userData.legs.forEach(u=>{u.rotation.x=0}),!0)}var BA=()=>.48+c.potOil/ds*.26,kd=[0,1].map(n=>{let e=ct("Thon_"+"AB"[n],[.15,.085,.1,-.045],uo);return e.visible=!1,Z.add(e),e});oa.forEach(n=>{n.material=fy()});var bc=yy(16,.12);bc.position.set(-2.9,.4,.6);bc.visible=!1;Z.add(bc);var la=new ci(new es(1,7,5),new Oe({color:16178326,transparent:!0,opacity:.75,roughness:.1}),46),md=new Pt;la.frustumCulled=!1;la.visible=!1;Z.add(la);var Mc=(n,e,t)=>Math.hypot(ae.x-n,ae.z-e)<t,_r=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Hd=new L,B0=new L,Jl=new L,O0=new L,gd=new L,t_=new ht;function Gd(n,e,t,i,s){let r=e.userData.char;if(!r)return;r.B["fore.R"].localToWorld(B0.set(-.035,-.35,.03)),Jl.copy(t).sub(B0).normalize(),gd.set(0,1,0).cross(Jl).normalize(),O0.copy(Jl).cross(gd).normalize();let a=Jl.clone().multiplyScalar(i);gd.copy(a).cross(O0),t_.makeBasis(a,O0,gd),n.quaternion.setFromRotationMatrix(t_),n.position.copy(i>0?B0:t).addScaledVector(Jl,s)}function OA(n,e){let t=Math.min(5,Math.floor(e/.13)),i=e%.13/.13,s=n.body.children[3],r=n.body.children[4];if(e<.65){let a=-2.62+t*.028,o=i<.45?_r(i/.45):i<.6?1-(i-.45)/.15:0;s.rotation.x=-.55-o*.62+(i>.6?Math.sin(i*60)*.035:0),r.rotation.x=-.72,Gd(n.lame,n.body,Hd.set(a,1+o*.16,2.93+(i>.6?Math.sin(i*60)*.02:0)),1,.12),i>.6&&n.coup!==t&&(n.coup=t,Mc(-2.55,2.38,5)&&Ye("hache"),Cn.jet(-2.55,1.02,2.84,9051928,5,{force:.5,monte:.7,taille:.007}));let l=Math.max(.15,1-e/.65);us.visible=!0,us.scale.x=l,us.position.x=-2.55-(1-l)*.06,kd.forEach((u,h)=>{let p=(e-.2-h*.26)/.1;u.visible=p>0;let d=_r(p);u.position.set(-2.5+h*.05+d*.05,.985,2.8+h*.09),u.rotation.set(0,.4+h,d*.25)})}else{us.visible=!1,n.coup=-1;let a=_r((e-.65)/.14);Gd(n.lame,n.body,Hd.set(-2.6,.985,3),1,.12),s.rotation.x=-.7+Math.sin(e*90)*.12,r.rotation.x=-.8+Math.sin(e*80+1)*.12,kd.forEach((o,l)=>{o.visible=!0,o.position.set(-2.45+l*.05+a*(.33-l*.02),.985+Math.sin(a*Math.PI)*.16-a*.06,2.8+l*.09+a*(.12-l*.03)),o.rotation.set(a*3+Math.sin(e*70)*.25*a,.4+l,a*2.4),a>.9&&(o.material=td)}),a>.9&&Math.floor(e*60)!==n.pou&&(n.pou=Math.floor(e*60),uf.souffle(-2.09,.96,2.95,{taille:.14,vie:.9,monte:.12,force:.35,couleur:16774886}),e>.86&&Cn.jet(-2.09,1.16,2.95,16777215,3,{force:.12,monte:.1,taille:.003}))}}function FA(n,e,t){let i=BA(),s=performance.now()/1e3,r=n.body.children[3];oa.forEach((h,p)=>{let d=-2.99+p*.18,x=.54+p*.12,f=_r((e-.02-p*.03)/.06),y=_r((e-.9-p*.02)/.07);f>.9&&!h.userData.plouf&&(h.userData.plouf=!0,Cn.jet(d,i+.03,x,16765562,14,{force:.8,monte:1.5,taille:.007}),Mc(-2.9,.6,6)&&Ye("plouf"));let m=_r((e-.42-p*.05)/.05),g=_r((e-.7-p*.05)/.05),_=Math.sin(m*Math.PI)+Math.sin(g*Math.PI);h.visible=e>.02+p*.03,h.material.userData.cuit.value=e*1.12,h.position.set(d+Math.sin(s*.7+p*3)*.02+(1-f)*.12,i+.012+Math.sin(s*8+p*2)*.004+(1-f)*.34+_*.05+y*.3,x+Math.cos(s*.6+p)*.02),h.rotation.set((m+g)*Math.PI+Math.sin(s*5+p)*.05,s*.18*(1-y)+p*1.4,Math.sin(s*6+p)*.05),y>.2&&Math.random()<t*14&&Cn.jet(h.position.x,h.position.y-.04,h.position.z,15773760,1,{force:.05,monte:0,taille:.006})}),la.visible=e>.07&&e<.95;for(let h=0;h<46;h++){let p=oa[h%2].position,d=(s*(.9+h%5*.22)+h*.37)%1,x=h*2.4;md.position.set(p.x+Math.cos(x)*(.055+d*.05),i+.012,p.z+Math.sin(x)*(.045+d*.05)),md.scale.setScalar(Math.sin(d*Math.PI)*(.006+h%4*.0028)),md.updateMatrix(),la.setMatrixAt(h,md.matrix)}la.instanceMatrix.needsUpdate=!0,n.vap=(n.vap||0)-t,n.vap<=0&&(n.vap=.32,uf.souffle(-2.9+(Math.random()-.5)*.3,i+.1,.6+(Math.random()-.5)*.3,{taille:.26,vie:2.2,monte:.42,force:e<.15?.5:.26})),Math.random()<t*12&&Cn.jet(-2.9+Math.random()*.3-.15,i+.02,.6+Math.random()*.3-.15,16765562,1,{force:.35,monte:1,taille:.005});let a=e>.38&&e<.56||e>.66&&e<.84||e>.88?1:.35;r.rotation.x=-.24+Math.sin(s*(a>.5?6:2))*.13*a,n.body.children[4].rotation.x=0;let o=oa[e>.5&&e<.6||e>.75&&e<.88?1:0].position,l=_r((e-.9)/.07),u=a>.5?.02:.1;Gd(n.louche,n.body,Hd.set(a>.5||l?o.x:-2.9+Math.cos(s*1.5)*u,i+.045+l*.24+(a>.5?Math.sin(s*6)*.015:0),a>.5||l?o.z+l*.05:.6+Math.sin(s*1.5)*u),-1,-.21)}var yo=0,zA=Rc.map(n=>n.position.y);function Ad(n){if(yo<=0)return;yo=Math.max(0,yo-n/1.5);let e=performance.now()/1e3,t=Math.sin(yo*Math.PI),i=er.userData.passoire;i&&(i.position.set(Math.sin(e*26)*.01*t,.035*t+Math.abs(Math.sin(e*13))*.012*t,0),i.rotation.z=Math.sin(e*26)*.035*t),Rc.forEach((s,r)=>{s.position.y=zA[r]+(.035+Math.abs(Math.sin(e*13+r))*.022)*t}),Math.random()<n*30&&Cn.jet(er.position.x+(Math.random()-.5)*.36,er.position.y+.02,er.position.z+(Math.random()-.5)*.28,14721072,1,{force:.03,monte:0,taille:.005}),!Ad.s&&t>.3&&(Ad.s=!0,Mc(-2.2,-.25,6)&&Ye("secoue")),yo===0&&(Ad.s=!1)}var nc=[];function kA(n){if(!(De.open||!nc.length))for(let e=nc.length-1;e>=0;e--){let t=nc[e];if(t.t===0){t.y=t.o.position.y;let r=xm.setFromObject(t.o).getCenter(new L);t.c=r}t.t+=n;let i=Math.min(1,t.t/.9),s=i<.45?1-(i/.45)**2:Math.abs(Math.sin((i-.45)/.55*Math.PI*2))*.16*(1-i);t.o.position.y=t.y+s*.7,i>=.45&&!t.pose&&(t.pose=!0,Ye("porte"),Cn.jet(t.c.x,.12,t.c.z,13350807,14,{force:.8,taille:.012,monte:.5})),i>=1&&(t.o.position.y=t.y,nc.splice(e,1))}}var xm=new Wn,HA=new L;function Tb(n){var i;Ad(n),kA(n);let e=ot,t=!!e&&e.mode==="fry"&&c.gas>=Mo&&c.potOil>=oc;if(!t&&(e==null?void 0:e.mode)!=="toTray"&&oa.forEach(s=>{s.visible=!1,s.userData.plouf=!1}),t||(la.visible=!1),(!e||e.mode!=="cut")&&kd.forEach(s=>{s.visible=!1,s.material=uo}),bc.visible=t,t&&bc.userData.vif(performance.now()/1e3),e){let s=e.body.children[3];if(e.body.userData.regarde=!t&&e.mode!=="cut"&&Mc(e.body.position.x,e.body.position.z,2.2)?ae:null,e.body.userData.coude=e.mode==="cut"?-.85:e.mode==="fry"?-1.3:-.95,e.body.userData.penche=e.mode==="cut"?.2:.12,e.lame.visible=e.mode==="cut"&&Ln>0,ef.visible=!e.lame.visible,us.visible=e.lame.visible&&us.visible,e.louche.visible=e.mode==="fry"||e.mode==="toTray",e.mode==="toTray"){let r=e.body.rotation.y,a=Hd.set(e.body.position.x+Math.sin(r)*.72-Math.cos(r)*.12,1.06+Math.sin(performance.now()/120)*.004,e.body.position.z+Math.cos(r)*.72+Math.sin(r)*.12);Gd(e.louche,e.body,a,-1,-.21),oa.forEach((o,l)=>{o.visible=!0,o.position.set(a.x+Math.cos(r)*(l-.5)*.07,a.y+.045,a.z-Math.sin(r)*(l-.5)*.07),o.rotation.set(.2,r+l,.15)})}if(e.mode!=="cut"&&(br.visible=!1),P_.forEach((r,a)=>{r.visible=!br.visible&&a<Ln}),e.mode==="toCut")vo(e,n)&&(e.mode="cut",e.timer=c.up.machine?4:9,e.body.rotation.y=0);else if(e.mode==="cut")if(!UA())e.lastMoan-=n,e.lastMoan<=0&&![...Ut].some(r=>r.userData.name==="Thon")&&((i=c.carrying)==null?void 0:i.userData.name)!=="Thon"&&(te(`${e.name} : \xAB ${Se("APPRENTI_PLUS_THON")} \xBB`),e.lastMoan=25);else{e.timer-=n*e_(e);let r=c.up.machine?4:9;OA(e,Math.max(0,Math.min(.999,1-e.timer/r))),br.visible=Ln===xc&&1-e.timer/r<.26,br.visible&&(us.visible=kd[0].visible=!1),_m&&(_m.position.x=-2.93+Math.sin(performance.now()/18)*.0015),e.timer<=0&&(s.rotation.x=0,e.body.children[4].rotation.x=0,Ln-=2,e.carry=2,e.mode="toFry",e.path=[LA.clone()])}else if(e.mode==="toFry")vo(e,n)&&(e.mode="fry",e.timer=13,e.body.rotation.y=-Math.PI/2);else if(e.mode==="fry"&&(c.gas<Mo||c.potOil<oc))e.lastMoan-=n,e.lastMoan<=0&&(te(`${e.name} : \xAB ${Se(c.gas<Mo?"APPRENTI_PLUS_GAZ":"APPRENTI_PLUS_HUILE")} \xBB`,3),e.lastMoan=20);else if(e.mode==="fry")e.timer-=n*e_(e),FA(e,Math.max(0,Math.min(1,1-e.timer/13)),n),e.timer<=0&&(s.rotation.x=0,c.gas=Math.max(0,c.gas-Mo),c.potOil=Math.max(0,c.potOil-oc),ko(),e.mode="toTray",s.rotation.x=-.5,e.path=[new L(-2.2,0,.2)]);else if(e.mode==="toTray"){if(vo(e,n)){if(e.body.rotation.y=Math.PI,Zt.length+e.carry>Od){e.lastMoan-=n,e.lastMoan<=0&&(te(`${e.name} : \xAB ${Se("APPRENTI_PLATEAU_PLEIN")} \xBB`),e.lastMoan=25);return}for(let r=0;r<e.carry;r++)Zt.push(nA());e.carry=0,It(),yo=1,s.rotation.x=0,Mc(-2.2,0,6)&&Ye("pop"),oa.forEach(r=>{r.visible=!1,r.userData.plouf=!1}),e.mode="toCut",e.path=[new L(-2.35,0,1.75),Wm.clone()]}}else e.mode==="fired"&&vo(e,n)&&(Z.remove(e.body,e.lame,e.louche),ot=null,tc=20)}!ot&&!ls&&tc>0&&(tc-=n,tc<=0&&(ls=GA())),ls&&ls.mode==="arrive"&&vo(ls,n)&&(ls.mode="wait",ls.body.rotation.y=Math.PI,te(`${ls.name} : \xAB ${Se("CHERCHEUR_TRAVAIL")} \xBB \u{1F64F}`,3))}function GA(){let n=ms(ii.chercheur);n.position.set(-1.6,0,8.5),Z.add(n);let e={body:n,speed:Math.random()<.6?1:2,name:nn(Mb),mode:"arrive",path:[new L(-1.5,0,2.6)],t:0};return e.it={obj:n,label:()=>`Embaucher ${e.name} (vitesse ${e.speed})`,action:()=>wb(),canUse:()=>!c.carrying&&e.mode==="wait"},oe.push(e.it),e}function wb(){let n=ls;Z.remove(n.body),oe.splice(oe.indexOf(n.it),1),ls=null,ot=Sb(n.speed,n.body.position.clone()),ot.name=n.name,te(`${n.name} : \xAB ${Se("EMBAUCHE")} \xBB \u{1F468}\u{1F3FE}\u200D\u{1F373}`)}function Ab(n){closeStaffPanel(),oe.splice(oe.indexOf(n.it),1),n.mode="fired",n.path=[new L(-1.9,0,n.body.position.z),new L(-1.6,0,3),new L(-1.6,0,9)],n.carry&&(n.carry=0),te(`${n.name} : \xAB ${Se("APPRENTI_VIRE")} \xBB \u2026 il s'en va.`)}var F0=n=>n.speed*1500;function VA(){Go("staff")}var Rb=500,n_=5,lc={salle:{titre:"Aide de salle",fait:"D\xE9barrasse, essuie les tables et balaie",prime:3e3,who:()=>ii.salle,noms:["Issouf","Modeste","Lacina"]},plonge:{titre:"Plongeuse",fait:"Lave et rince la vaisselle qui trempe",prime:3e3,who:()=>ii.plonge,noms:["Affou\xE9","Rokia","Delphine"]}},Rd=2.5,WA=new L(2.6,0,2.48),i_=new L(2.75,0,-.6);function qm(n,e){if(c.emp[n])return;let t=ms(lc[n].who()),i={k:n,body:t,name:e||nn(lc[n].noms),mode:"libre",path:[],t:0,timer:0,pile:0};t.position.set(1.6,0,5),i.path=[new L(1.6,0,3.6),(n==="plonge"?WA:new L(Rd,0,2.2)).clone()],i.mode="va",i.puis="libre",i.outil=n==="plonge"?Yl():y0(),i.outil.scale.setScalar(.8),zd(t,i.outil),i.outil.visible=!1,n==="salle"&&(i.balai=v0(),i.balai.visible=!1,Z.add(i.balai)),Z.add(t),c.emp[n]=i,i.it={obj:t,label:()=>`${i.name} \xB7 ${lc[n].titre}`,action:()=>Go("staff"),canUse:()=>!c.carrying},oe.push(i.it)}function Cb(n){let e=c.emp[n];e&&(e.pile&&cf(e.pile),Z.remove(e.body),e.balai&&Z.remove(e.balai),oe.splice(oe.indexOf(e.it),1),delete c.emp[n])}function qA(n,e){let t=n.body.position,i=(a,o)=>new L(a,0,o),s=a=>a.z>1.9?0:1,r=[];return(s(t)!==s(e)||s(t)===1)&&(t.z<1.9?r.push(i(Rd,Math.max(-1.55,t.z))):r.push(i(Rd,2.25)),r.push(i(Rd,e.z>1.9?2.25:Math.max(-1.55,e.z)))),e.z<-1.6&&r.push(i(e.x,-1.62)),r.push(e.clone()),r}function Kl(n,e,t){n.path=qA(n,e),n.mode="va",n.puis=t}function Pb(n){for(let e of Object.values(c.emp)){if(!e)continue;let t=e.body.children[3],i=performance.now()/1e3;if(e.body.userData.coude=-.55,e.body.userData.penche=e.mode==="balaie"?.3:.38,e.mode==="va"){vo(e,n)&&(e.mode=e.puis,e.timer=0);continue}if(e.k==="plonge"){e.body.rotation.y=0;let s=An.userData.eau.sale;c.trempe>0&&!oi.on?(e.outil.visible=!0,e.timer+=n,t.rotation.x=-.62+Math.sin(i*9)*.2,Math.random()<n*3&&Cn.jet(2.24,.8,2.95,16055295,2,{force:.5,monte:.7,chute:1.5}),e.timer>9&&(e.timer=0,c.trempe--,Rn++,s.value=Math.min(1,s.value+.05),It(),Et(),s.value>=.9&&(s.value=hs.userData.eau.sale.value=0,An.userData.eau.onde.value=1))):(e.outil.visible=!1,t.rotation.x=0);continue}if(e.mode==="libre"){if(e.timer+=n,t.rotation.x=0,e.timer<.6)continue;let s=gi.find(a=>a.enabled&&a.dirtyPlates.length&&e.pile<4),r=gi.find(a=>a.enabled&&a.dirty&&!a.dirtyPlates.length&&(xt==null?void 0:xt.table)!==a);if(s)e.table=s,Kl(e,new L(s.x,0,-1.72),"debarrasse");else if(e.pile)Kl(e,new L(2.1,0,2.48),"depose");else if(r)e.table=r,Kl(e,new L(r.x,0,-1.72),"essuie");else if(Wi.length){let a=Wi.find(o=>o!==(xt==null?void 0:xt.m)&&Math.abs(o.position.x)<3.2&&(o.position.z>2.1||o.position.z<-1)&&o.position.z<lt/2);if(a){e.cible=a;let o=a.position;Kl(e,new L(o.x,0,o.z>1.9?Math.max(2.25,o.z-.45):Math.min(-1.55,o.z+.45)),"balaie")}}else e.body.position.distanceTo(i_)>.5&&Kl(e,i_,"libre")}else if(e.mode==="debarrasse"){let s=e.table.dirtyPlates[0];s&&e.pile<4&&(s.userData.oter(),e.pile++),(!e.table.dirtyPlates.length||e.pile>=4)&&(e.mode="libre")}else if(e.mode==="depose")cf(e.pile),e.pile=0,e.mode="libre";else if(e.mode==="essuie")e.body.rotation.y=Math.PI,e.outil.visible=!0,e.timer+=n,t.rotation.x=-.8+Math.sin(i*8)*.3,e.timer>3&&(e.table.dirtyPlates.length||ub(e.table),e.outil.visible=!1,e.mode="libre",e.timer=0);else if(e.mode==="balaie"){let s=e.cible;if(!Wi.includes(s)){e.balai.visible=!1,e.mode="libre";continue}e.timer+=n;let r=s.position;e.body.rotation.y=Math.atan2(r.x-e.body.position.x,r.z-e.body.position.z),t.rotation.x=-.7+Math.sin(i*6)*.25,e.balai.visible=!0,e.balai.position.set(r.x+Math.sin(i*6)*.15,.01,r.z),e.balai.rotation.set(-.35,e.body.rotation.y,0,"YXZ"),s.scale.setScalar(Math.max(.1,1-e.timer/2.5)),e.timer>2.5&&(cb(s,s.userData.it),e.balai.visible=!1,e.mode="libre",e.timer=0)}}}var Wi=[],$A=Re({color:16777215,transparent:!0,roughness:.4,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = mix(vec3(0.17,0.055,0.02), vec3(0.36,0.14,0.055), b); diffuseColor.a = 1.4 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);"),XA=Re({color:16777215,transparent:!0,roughness:1,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = b > 0.66 ? vec3(0.80,0.72,0.52) : mix(vec3(0.07,0.045,0.025), vec3(0.22,0.15,0.08), a); diffuseColor.a = 1.3 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);");function ha(n,e,t=!1){if(Wi.length>=(t?18:12)||c.up.carreaux&&Math.random()<.45||t&&c.up.vitres&&e<lt/2&&Math.random()<.8)return;let i=new ce(new Si(.2+Math.random()*.1,20),t?$A:XA);i.rotation.x=-Math.PI/2,i.position.set(n,.006,e),Z.add(i),Wi.push(i);let s={obj:i,label:()=>c.pelle>=cm?"Pelle pleine \u{1F5D1}\uFE0F":"Balayer",action:()=>{c.pelle>=cm?te("\u{1F5D1}\uFE0F Vide d'abord la pelle dans la poubelle"):lb(i,s,t)},canUse:()=>!c.carrying};i.userData.it=s,oe.push(s)}setInterval(()=>{c.open&&it.length&&ha(-1.2+Math.random()*3,2.2+Math.random()*1.4)},2e4);function Pc(n){let e=Math.max(.02,n.userData.level);n.userData.water.scale.y=.22*e,n.userData.water.position.y=-.11+.11*e,n.userData.water.visible=n.userData.level>.01}Cr.forEach(Pc);function YA(n){let e=Cr.find(t=>t.userData.table===n.x);if(!e||e.parent!==Z)return te(`\xAB ${Se("CLIENT_PAS_CARAFE")} \xBB \u{1F975}`);if(e.userData.level<=.01)return te(`\xAB ${Se("CLIENT_PAS_EAU")} \xBB \u{1F975}`);e.userData.level=Math.max(0,e.userData.level-.34),Pc(e)}function Ib(n){Z.add(n),n.position.copy(n.userData.home),n.rotation.set(0,0,0)}Cr.forEach(n=>oe.push({obj:n,label:()=>"Prendre la carafe",action:()=>{Z.remove(n),ir(n),n.position.set(.2,-.35,-.6),n.rotation.set(0,0,0)},canUse:()=>!c.carrying&&n.userData.level<.99}));gi.forEach(n=>oe.push({obj:n.mesh,label:()=>"Poser la carafe",action:()=>{let e=si();Ib(e)},canUse:()=>c.carrying&&c.carrying.userData.kind==="carafe"&&c.carrying.userData.table===n.x}));function z0(n){n.userData.water.position.y=.05+.78*n.userData.level,n.userData.water.visible=n.userData.level>.02}Io.forEach(n=>{z0(n),oe.push({obj:n,label:()=>`Remplir la carafe (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{if(n.userData.level<.1)return te("La barrique est vide : va chercher l'eau au robinet \u{1FAA3}");n.userData.level-=.08,z0(n),c.carrying.userData.level=1,Pc(c.carrying),c.tut.carafe=1,te("Carafe pleine \u{1F4A7}")},canUse:()=>c.carrying&&c.carrying.userData.kind==="carafe"&&c.carrying.userData.level<.99}),oe.push({obj:n,label:()=>`Verser le seau (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{si(),n.userData.level=Math.min(1,n.userData.level+.3),z0(n),c.tut.barrique=1,te("Barrique remplie \u{1FAA3}")},canUse:()=>c.carrying&&c.carrying.userData.kind==="seau"&&n.userData.level<.98}),oe.push({obj:n,label:()=>`Barrique ${Math.round(n.userData.level*100)} %`,action:()=>te(n.userData.level<.3?"Il faut la remplir au robinet avec le seau \u{1FAA3}":"Encore de l'eau \u{1F44D}"),canUse:()=>!c.carrying})});var da={x:3.27,z:2.18},jA=Re({color:12172477,roughness:.32,metalness:.65},"if (vB.y > 0.62) diffuseColor.rgb = vec3(0.62,0.44,0.16); if (vB.y > 0.765) diffuseColor.rgb = vec3(0.55,0.05,0.04); diffuseColor.rgb *= 0.8 + 0.3*nn(vB*30.0);"),Ho=ct("Robinet",[.185,.82,.052,0],jA);Ho.rotation.y=Math.PI;Ho.position.set(da.x+.09,.05,da.z);Z.add(Ho);var ZA=Re({color:16777215,roughness:.34,side:vt},"float a = nn(vB*18.0), b = nn(vB*60.0); vec3 c = vec3(0.56,0.030,0.022); c = mix(c, vec3(0.70,0.10,0.08), 0.5*smoothstep(0.6,0.8,b)); c *= 0.82 + 0.25*a; c = mix(c, vec3(0.20,0.10,0.06), 0.55*smoothstep(0.045,0.0,vB.y+0.03*a)); diffuseColor.rgb = c;"),JA=new Oe({color:12106944,roughness:.35,metalness:.6});function Lb(n=0){let e=new ze,t=ct("Seau",[.31,.24,.32,0],ZA),i=new ze,s=ct("Anse",[.3,.18,.03,0],JA),r=rd(.128,9425124,0);return i.position.y=.215,i.rotation.x=1.35,i.add(s),r.position.y=.19,e.add(t,i,r),e.userData={kind:"seau",icon:"\u{1FAA3}",name:"Seau d'eau",h:.26,anse:i,eau:r},e.userData.niveau=a=>{r.visible=a>.03,r.position.y=.02+a*.185,r.scale.setScalar(.72+.28*a)},e.userData.niveau(n),e}var tr=Lb(0);tr.position.set(da.x-.13,0,da.z);Z.add(tr);var ca=new ce(new hn(.011,.015,1,8).translate(0,-.5,0),new Oe({color:13167864,transparent:!0,opacity:.7,roughness:.05}));ca.position.set(da.x-.04,.7,da.z);ca.visible=!1;Z.add(ca);function KA(){let n=Lb(1);return n.userData.anse.rotation.x=.1,n}[Ho,tr].forEach(n=>oe.push({obj:n,label:()=>"Remplir le seau",action:()=>{xt={type:"robinet",t:0,duree:1.9,coup:-1,fin:()=>{ca.visible=!1,tr.userData.niveau(0);let e=KA();ir(e),e.position.set(.2,-.52,-.62),e.rotation.set(.1,.5,0),tr.visible=!1}}},canUse:()=>!c.carrying&&tr.visible}));var mt=n=>`${Math.round(n).toLocaleString("fr-FR")} F`,De={open:!1,app:"home"},dn={},Yn=[{name:"Thon",label:"Thon",sub:"Carton de 4 thons",img:"thon",price:2400,unit:"carton",step:1,max:2},{name:"Atti\xE9k\xE9",label:"Atti\xE9k\xE9",sub:"Grand sachet, au kilo",img:"attieke",price:400,unit:"kg",step:1,lot:5,max:10},{name:"Oignons",label:"Oignons",sub:"Sac filet, au kilo",img:"oignon",price:600,unit:"kg",step:1,max:4},{name:"Tomates",label:"Tomates",sub:"Cagette, au kilo",img:"tomate",price:740,unit:"kg",step:1,max:4},{name:"Piment",label:"Piment frais",sub:"Au kilo",img:"piment",price:680,unit:"kg",step:.25,max:1},{name:"Huile",label:"Huile de friture",sub:"Bidon, au litre",img:"huile",price:1060,unit:"L",step:1,max:5},{name:"Gaz",label:"Gaz butane",sub:"Petite bouteille de 6 kg",img:"gaz",price:2e3,unit:"bouteille",step:1,max:1},{name:"Cubes",label:"Cubes de bouillon",sub:"Petite bo\xEEte de 20",img:"../ui/cube_box",price:350,unit:"bo\xEEte",step:1,max:3},{name:"Mayo",label:"Mayonnaise",sub:"Paquet de 10 sachets",img:"../ui/mayo_pile",price:300,unit:"paquet",step:1,max:3}],cs={};Yn.forEach(n=>{cs[n.name]=n.lot||n.step,dn[n.name]=0});var fs=0,Ks=[],QA=()=>(ot?400+ot.speed*200:0)+Object.keys(c.emp).filter(n=>c.emp[n]).length*Rb,e3=["Koffi","Awa","Adama","Fanta","Serge","Mariam","Ibrahim","Christelle","Yao","Aminata","Drissa","Gr\xE2ce"],on=[],vm=()=>Js(c.min),t3=.85,n3=[[720,"HEURE_MIDI","\u{1F55B}"],[1090,"HEURE_SOIR","\u{1F306}"],[Zl,"HEURE_FERME","\u{1F319}"]];function i3(n){if(!c.dayStarted||le("start").style.display!=="none"&&le("start").style.display||De.open)return;let e=c.min;c.min=Math.min(1439,c.min+n*t3);for(let[t,i,s]of n3)e<t&&c.min>=t&&(te(`${s} ${Se(i)}`,4),Ye(i==="HEURE_FERME"?"level":"pop"),i==="HEURE_FERME"&&c.open&&Cm(!1));Math.floor(e)!==Math.floor(c.min)&&(le("heure").textContent=Js(c.min),le("jourBarre").style.width=`${Math.max(0,Math.min(1,(c.min-zi)/(Zl-zi)))*100}%`)}function Go(n="home"){var e;De.open=!0,De.app=n,document.body.classList.add("tel"),n==="stock"&&(c.tut.stock=1),le("phone").classList.add("on"),le("act").style.visibility="hidden",(e=history.state)!=null&&e.tel||history.pushState({tel:1},""),Ot()}function Pr(){De.open=!1,document.body.classList.remove("tel"),le("phone").classList.remove("on"),le("act").style.visibility=""}le("phoneX").addEventListener("click",n=>{n.stopPropagation(),Pr(),Ye("tap")});le("phone").addEventListener("pointerdown",n=>{n.stopPropagation(),De.dehors=n.target===le("phone")});le("phone").addEventListener("click",n=>{n.target===le("phone")&&De.dehors&&Pr()});addEventListener("popstate",()=>{De.open&&Pr()});le("phoneBtn").addEventListener("pointerdown",n=>{n.stopPropagation(),De.open?Pr():Go("home")});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="p"||n.key==="Tab")&&(n.preventDefault(),De.open?Pr():Go("home"))});var s3={stock:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',staff:'<circle cx="9" cy="8.5" r="3.4"/><path d="M3 19.5c.4-3.6 2.8-5.4 6-5.4s5.600 1.800 6 5.400"/><path d="M16 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2 .6 3.200 2.200 3.500 4.900"/>',accounts:'<path d="M5 3.500h14v17l-2.300-1.500L14.300 20.500 12 19l-2.300 1.500L7.300 19 5 20.500z"/><path d="M8.500 8.500h7M8.500 12.500h7"/>',settings:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'},r3=[{id:"market",img:"market/tomate",name:"March\xE9"},{id:"shop",img:"shop/bassines",name:"Boutique"},{id:"wave",img:"ui/mobilemoney",name:"Wave"},{id:"accounts",name:"Comptes"},{id:"stock",name:"Stock"},{id:"staff",name:"\xC9quipe"},{id:"settings",name:"R\xE9glages"}],a3=n=>n.img?`<img src="assets/${n.img}.webp" alt="">`:`<svg viewBox="0 0 24 24">${s3[n.id]}</svg>`,s_=n=>`<img src="assets/market/${n}.webp" alt="">`,o3='<svg viewBox="0 0 18 12"><path d="M0 9h3v3H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg><svg viewBox="0 0 26 12"><path d="M0 1.500A1.500 1.500 0 0 1 1.500 0h20A1.500 1.500 0 0 1 23 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-20A1.500 1.500 0 0 1 0 10.500zM1.500 1.500v9h20v-9zM3 3h13v6H3zM24 4h1.500v4H24z" fill-rule="evenodd"/></svg>',l3=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],k0={};function ym(n){if(k0[n.nom])return k0[n.nom];let e=124,t=new Wa,i=ms(n),s=new ei(e,e,{samples:4}),r=new Un(20,1,.1,10),a=new Ka(16774372,2.4),o=tn.getRenderTarget();t.background=new Pe(12174530),a.position.set(1,2,3),t.add(i,a,new Ja(16777215,10127994,1.5)),i.scale.setScalar(1),i.updateMatrixWorld(!0);let l=new Wn().setFromObject(i),u=l.max.y;r.position.set(.25,u-.14,1.75),r.lookAt(0,u-.19,0);let h=tn.shadowMap.autoUpdate;tn.shadowMap.autoUpdate=!1,tn.setRenderTarget(s),tn.render(t,r);let p=new Uint8Array(e*e*4);tn.readRenderTargetPixels(s,0,0,e,e,p),tn.setRenderTarget(o),tn.shadowMap.autoUpdate=h,s.dispose();let d=document.createElement("canvas");d.width=d.height=e;let x=d.getContext("2d"),f=x.createImageData(e,e);for(let y=0;y<e;y++)for(let m=0;m<e;m++){let g=((e-1-y)*e+m)*4,_=(y*e+m)*4;for(let w=0;w<3;w++){let T=p[g+w]/255;f.data[_+w]=255*(T<=.0031308?T*12.92:1.055*T**(1/2.4)-.055)}f.data[_+3]=255}return x.putImageData(f,0,0),k0[n.nom]=d.toDataURL()}function Ot(){var p,d,x;if(!De.open)return;let n=le("phoneScreen"),e=((p=n.querySelector(".liste,.acc,.staff,.wave"))==null?void 0:p.scrollTop)||0,t=on.length,i=`<div class="pbar"><span>${vm()}</span><span>${Ls}</span><span class="sig">${o3}</span></div>`,s=f=>`<div class="phead"><button class="back" data-go="home" aria-label="Retour">\u2039</button><b>${f}</b><span class="cash">${mt(De.app==="shop"?c.epargne:c.money)}</span></div>`,r="";if(n.classList.toggle("accueil",De.app==="home"),De.app==="home")r=`<div class="home"><div class="hh"><b>${vm()}</b><span>${l3[(c.day-1)%7]}, jour ${c.day}<br>${Am()}, niveau ${c.level}</span></div>
      <div class="apps">${r3.map(f=>`<button class="app" data-go="${f.id}"><span class="ico">${a3(f)}${f.id==="wave"&&t?`<i class="badge">${t}</i>`:""}</span>${f.name}</button>`).join("")}</div></div>`;else if(De.app==="market"){let f=Yn.reduce((m,g)=>m+dn[g.name]*g.price,0),y=Yn.filter(m=>dn[m.name]).length;r=s("March\xE9")+`<div class="outils"><span>Panier : <b>${y?`${y} article${y>1?"s":""}, ${mt(f)}`:"touche \xAB Ajouter \xBB"}</b></span>${y?'<button class="vb red" data-vide>Vider</button>':""}<button class="buy r" data-buy ${!y||f>ic()||fs>0?"disabled":""}>${fs>0?"Livraison en route":f>ic()?`Il manque ${mt(f-ic())}`:"Commander"}</button></div>${y&&f>c.money&&f<=ic()?`<div class="outils"><span>Ta caisse ne suffit pas : <b>${mt(f-Math.max(0,c.money))}</b> viendront de ton \xE9pargne.</span></div>`:""}
      ${Vd()?`<div class="outils depanne"><span>Plus assez d'argent ? Le quartier t'aide, une fois par jour.</span><button class="buy r" data-depanne>Panier gratuit</button></div>`:""}<div class="liste">${Yn.map(m=>`<div class="art"><img src="assets/market/${m.img}.webp" alt=""><div><h4>${m.label}</h4><p>${m.sub} \xB7 en stock : ${m3(m.name)}</p><div class="px">${mt(m.price)} / ${m.unit}</div></div>
        <div class="dr"><span class="qty"><button data-m="${m.name}">\u2212</button><b>${cs[m.name]} ${m.unit}</b><button data-p="${m.name}">+</button></span><button class="add" data-add="${m.name}"${dn[m.name]>=m.max?" disabled":""}>${dn[m.name]>=m.max?`${+dn[m.name].toFixed(2)} : pour 2 jours`:dn[m.name]?`Panier : ${+dn[m.name].toFixed(2)}`:`Ajouter ${mt(cs[m.name]*m.price)}`}</button></div></div>`).join("")}</div>`}else if(De.app==="wave")r=s("Wave")+`<div class="wave"><div class="wbal">Re\xE7u aujourd'hui, en argent du jeu<b>${mt(c.waveIn)}</b></div>
      ${on.length?'<div class="wsub">Ils disent avoir pay\xE9</div>':""}
      ${on.map((f,y)=>`<div class="wrow pend"><span>${f.from}<br><small>${mt(f.amount)} \xB7 ${f.arrived?"re\xE7u, c'est bon":Ar(f)?"rien re\xE7u, il n'a pas pay\xE9":"en route, attends un peu\u2026"}</small></span>
        <span>${f.arrived?`<button data-ok="${y}">Laisser partir</button>`:Ar(f)?`<button data-claim="${y}">R\xE9clamer</button><button class="red" data-chasse="${y}">Chasser</button>`:""}</span></div>`).join("")}
      <div class="wsub">Transactions</div>
      ${c.waveLog.length?c.waveLog.slice(-8).reverse().map(f=>`<div class="wrow"><span>${f.from}<br><small>${f.time}</small></span><b class="in">+${mt(f.amount)}</b></div>`).join(""):`<div class="empty">Aucun paiement pour l'instant.</div>`}</div>`;else if(De.app==="accounts"){let f=QA(),y=c.recette-f-(c.achatsJour||0),m=c.dayStarted&&!c.open&&it.length===0,g=Math.max(0,y),_=rf(),w=Math.max(0,c.money-f),T=Math.min(w,Math.round(g*De.ep/100/25)*25),A=Math.min(w-T,Math.round(g*De.pay/100/25)*25),E=(v,S,C="")=>`<div class="row ${C}"><span>${v}</span><b>${S}</b></div>`;r=s(`Comptes du jour ${c.day}`)+`<div class="acc"><div class="col">${E("Recette",mt(c.recette),"big")}${E(`${s_("billets")}Esp\xE8ces`,mt(c.cash))}${E('<img src="assets/ui/mobilemoney.webp" alt="">Wave',mt(c.waveIn))}
      ${c.lostWave?E("Wave jamais re\xE7us",`\u2212${mt(c.lostWave)}`,"neg"):""}${c.stolenFish?E("Poisson pay\xE9 moins cher",`\u2212${mt(c.stolenFish)}`,"neg"):""}${c.stolenCubes?E("Cubes vol\xE9s",`\u2212${mt(c.stolenCubes)}`,"neg"):""}
      ${E("Clients servis",c.served)}${E("Partis f\xE2ch\xE9s",c.angry,c.angry?"neg":"")}${c.complaints?E("Plaintes",c.complaints):""}${c.caught?E("Malins attrap\xE9s",c.caught):""}${c.achatsJour?E("Achats au March\xE9",`\u2212${mt(c.achatsJour)}`):""}${E("Salaires",`\u2212${mt(f)}`)}${E("B\xE9n\xE9fice",mt(y),`big ${y<0?"neg":""}`)}</div>
      <div class="col"><div class="sub">Objectif du niveau ${c.level} ${z_()?"atteint":""}</div>${E("Clients servis",`${c.served} / ${_.served}`,c.served>=_.served?"":"neg")}${E("Recette",`${mt(c.recette)} / ${mt(_.recette)}`,c.recette>=_.recette?"":"neg")}${E("F\xE2ch\xE9s au maximum",`${c.angry} / ${_.angry}`,c.angry<=_.angry?"":"neg")}
      ${m?`<label>J'\xE9pargne ${De.ep} % <b>${mt(T)}</b><input id="rEp" type="range" min="0" max="100" step="10" value="${De.ep}"></label>
        <label>Je me paie ${De.pay} % <b>${mt(A)}</b><input id="rPay" type="range" min="0" max="100" step="10" value="${De.pay}"></label>
        ${E("\xC9pargne en tout",mt(c.epargne+T))}${E("Caisse demain matin",mt(Math.max(0,c.money-f-T-A)),"big")}
        <button class="sleep" data-sleep>Aller dormir</button>`:`${E(`${s_("portemonnaie")}\xC9pargne`,mt(c.epargne))}${E("Ma poche",mt(c.poche))}
        <div class="hint">${c.open?"Ferme la boutique et sers les derniers clients pour faire les comptes.":c.dayStarted?"Il reste des clients \xE0 servir.":"Ouvre la boutique pour commencer la journ\xE9e."}</div>`}</div></div>`,De.salary=f,De.epAmt=T,De.payAmt=A}else if(De.app==="staff"){let f=ot,y=m=>`<span class="jauge">${[1,2,3,4].map(g=>`<i class="${g<=m?"on":""}"></i>`).join("")}</span>`;r=s("\xC9quipe")+`<div class="staff">${f?`<div class="emp"><img class="vide" src="${ym(ii.apprenti)}" alt=""><div><b>${f.name}</b>, d\xE9coupe et friture<br>Vitesse ${y(f.speed)}<br><small>${mt(400+f.speed*200)} par jour</small></div>
      <div class="bt"><button data-train ${f.speed>=4||c.money<F0(f)?"disabled":""}>${f.speed>=4?"Au maximum":`Former, ${mt(F0(f))}`}</button><button class="red" data-fire>Virer</button></div></div>`:`<div class="empty">Personne \xE0 la friture.${ls?" Un jeune attend devant pour demander du travail.":""}</div>`}
      ${Object.entries(lc).map(([m,g])=>{let _=c.emp[m],w=c.level<n_;return`<div class="emp"><img class="vide" src="${ym(g.who())}" alt=""><div><b>${_?_.name:g.titre}</b>${_?`, ${g.titre.toLowerCase()}`:""}<br>${g.fait}<br><small>${mt(Rb)} par jour</small></div>
        <div class="bt">${_?`<button class="red" data-vire="${m}">Virer</button>`:`<button data-engage="${m}" ${w||c.money<g.prime?"disabled":""}>${w?`Au niveau ${n_}`:`Engager, ${mt(g.prime)}`}</button>`}</div></div>`}).join("")}</div>`}else De.app==="settings"?r=s("R\xE9glages")+`<div class="acc"><div class="col">
      <label class="tog"><span>Sons</span><input type="checkbox" data-aud="sfx" ${me.on.sfx?"checked":""}></label>
      <label class="tog"><span>Musique</span><input type="checkbox" data-aud="music" ${me.on.music?"checked":""}></label>
      ${t0()?`<button class="sleep" data-plein>${qh()?"Quitter le plein \xE9cran":"Plein \xE9cran"}</button>`:""}
      <button class="sleep" data-tuto>Revoir le tutoriel</button></div>
      <div class="col"><div class="hint">La partie se garde toute seule, m\xEAme en pleine journ\xE9e. Continue toujours dans le m\xEAme navigateur.</div>
      <button class="sleep red" data-reset>Effacer la partie et recommencer</button></div></div>`:De.app==="stock"?r=s("Stock")+g3():De.app==="shop"&&(r=s("Boutique")+x3());n.innerHTML=i+r;{let f=n.querySelector(".liste,.acc,.staff,.wave");f&&De.vu===De.app&&(f.scrollTop=e),De.vu=De.app}n.querySelectorAll("[data-go]").forEach(f=>{f.onclick=()=>{De.app=f.dataset.go,De.app==="stock"&&(c.tut.stock=1),Ot()}}),n.querySelectorAll("[data-m]").forEach(f=>{f.onclick=()=>{{let y=Yn.find(m=>m.name===f.dataset.m);cs[y.name]=Math.max(y.step,cs[y.name]-y.step)}Ot()}}),n.querySelectorAll("[data-p]").forEach(f=>{f.onclick=()=>{{let y=Yn.find(m=>m.name===f.dataset.p);cs[y.name]=Math.min(y.max,cs[y.name]+y.step)}Ot()}}),n.querySelectorAll("[data-add]").forEach(f=>{f.onclick=()=>{let y=Yn.find(g=>g.name===f.dataset.add),m=dn[y.name]+cs[y.name];dn[y.name]=Math.min(y.max,m),Ot()}}),n.querySelectorAll("[data-filtre]").forEach(f=>{f.onclick=()=>{De.filtre=f.dataset.filtre,De.vu="",Ot()}});{let f=n.querySelector("[data-vide]");f&&(f.onclick=()=>{Yn.forEach(y=>{dn[y.name]=0}),Ot()})}let a=n.querySelector("[data-buy]");a&&(a.onclick=u3);{let f=n.querySelector("[data-depanne]");f&&(f.onclick=c3)}(d=n.querySelector("[data-plein]"))==null||d.addEventListener("click",async()=>{qh()?await Fv():await n0(),Ot()}),n.querySelectorAll("[data-ok]").forEach(f=>{f.onclick=()=>Ym(+f.dataset.ok)}),n.querySelectorAll("[data-chasse]").forEach(f=>{f.onclick=()=>Bb(+f.dataset.chasse)}),n.querySelectorAll("[data-claim]").forEach(f=>{f.onclick=()=>b3(+f.dataset.claim)}),le("rEp")&&(le("rEp").oninput=f=>{De.ep=+f.target.value,Ot()},le("rPay").oninput=f=>{De.pay=+f.target.value,Ot()}),n.querySelectorAll("[data-aud]").forEach(f=>{f.onchange=()=>Zb(f.dataset.aud,f.checked)}),(x=n.querySelector("[data-tuto]"))==null||x.addEventListener("click",()=>{Pr(),yf()});let o=n.querySelector("[data-reset]");o&&(o.onclick=()=>{if(!o.dataset.sure){o.dataset.sure=1,o.textContent="Appuie encore pour tout effacer";return}$3(),location.reload()}),n.querySelectorAll("[data-shop]").forEach(f=>{f.onclick=()=>Nb(f.dataset.shop)});let l=n.querySelector("[data-sleep]");l&&(l.onclick=E3);let u=n.querySelector("[data-train]");u&&(u.onclick=()=>{c.money-=F0(ot),ot.speed++,Et(),te(`${ot.name} : \xAB ${Se("APPRENTI_FORME")} \xBB \u{1F4AA}`),Ot()}),n.querySelectorAll("[data-engage]").forEach(f=>{f.onclick=()=>{let y=f.dataset.engage;c.money-=lc[y].prime,qm(y),te(`${c.emp[y].name} : \xAB ${Se(y==="plonge"?"PLONGEUSE_EMBAUCHE":"SALLE_EMBAUCHE")} \xBB`,3),Et(),Ot()}}),n.querySelectorAll("[data-vire]").forEach(f=>{f.onclick=()=>{let y=c.emp[f.dataset.vire].name;Cb(f.dataset.vire),te(`${y} : \xAB ${Se("APPRENTI_VIRE")} \xBB`),Ot()}});let h=n.querySelector("[data-fire]");h&&(h.onclick=()=>{Ab(ot),Ot()})}De.ep=40;De.pay=10;var Vd=()=>c.depanne!==c.day&&c.money+c.epargne<2500&&(!!og()||c.gas<1&&!nM("Gaz"));function c3(){Vd()&&(c.depanne=c.day,c.gas<2&&(c.gas+=2),Ks=[{name:"Atti\xE9k\xE9",qty:2},{name:"Oignons",qty:.5},{name:"Tomates",qty:.5},{name:"Piment",qty:.1},{name:"Huile",qty:1},{name:"Thon",qty:2}],fs=6,te("\u{1F91D} Le quartier te d\xE9panne : un panier gratuit arrive.",5),Et(),Ot())}var ic=()=>Math.max(0,c.money)+Math.max(0,c.epargne);function u3(){let n=Yn.reduce((t,i)=>t+dn[i.name]*i.price,0);if(n<=0||n>ic())return;let e=Math.max(0,n-Math.max(0,c.money));c.epargne-=e,c.money=Math.max(0,c.money-n),c.achatsJour=(c.achatsJour||0)+n,Ks=[];for(let t of Yn){let i=dn[t.name],s=Gi[t.name];if(i&&s.stock)if(s.seul)for(let r=0;r<i;r++)Ks.push({name:t.name,qty:s.lot});else Ks.push({name:t.name,qty:s.lot*i});else if(t.name==="Thon")for(let r=0;r<dn.Thon;r++)Ks.push({name:"Thon",qty:Ac.Thon});else dn[t.name]&&Ks.push({name:t.name,qty:dn[t.name]});dn[t.name]=0}fs=20,It(),Et(),Ot(),te(e?`Commande pay\xE9e \u2714 ${mt(e)} pris dans ton \xE9pargne`:"Commande pay\xE9e \u2714 Le pousse-pousse arrive \u{1F6FA}")}var yr=null,sc=null,cc=null,xd=0;function Db(n){let e=sc.getContext("2d");e.fillStyle="#2f8f3a",e.fillRect(0,0,256,144),e.strokeStyle="#e8f5e8",e.lineWidth=2,e.strokeRect(8,8,240,128),e.beginPath(),e.moveTo(128,8),e.lineTo(128,136),e.stroke(),e.beginPath(),e.arc(128,72,18,0,Math.PI*2),e.stroke();for(let t=0;t<10;t++){let i=128+Math.sin(n*.7+t*1.7)*100,s=72+Math.cos(n*.9+t*2.3)*50;e.fillStyle=t<5?"#f28a2f":"#ffffff",e.fillRect(i-3,s-4,6,8)}e.fillStyle="#fff",e.beginPath(),e.arc(128+Math.sin(n*1.3)*90,72+Math.sin(n*1.7)*45,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(6,6,74,16),e.fillStyle="#fff",e.font="bold 12px sans-serif",e.fillText("CIV 1 - 0 ",10,18),cc.needsUpdate=!0}var h3=n=>Re({color:16777215,roughness:n?.5:.16,metalness:.02},`vec2 q = vB.xy / 0.40, i = floor(q), f = fract(q) - 0.5; float d = abs(f.x) + abs(f.y), r = length(f), m = mod(i.x + i.y, 2.0);
  vec3 c = ${n?"mix(vec3(0.33,0.34,0.35), vec3(0.43,0.44,0.45), m)":"mix(vec3(0.86,0.83,0.76), vec3(0.80,0.77,0.69), m)"};
  ${n?"c *= 0.92 + 0.1*step(0.5, fract((f.x+f.y)*9.0));":"if (abs(d-0.36) < 0.025 || abs(r-0.13) < 0.018) c = vec3(0.09,0.26,0.36); if (r < 0.06) c = vec3(0.70,0.33,0.07); if (d > 0.80) c = vec3(0.09,0.26,0.36);"}
  c *= 0.95 + 0.07*nn(vec3(vB.xy*5.0,1.0)); if (max(abs(f.x),abs(f.y)) > 0.488) c = vec3(0.42,0.40,0.36); diffuseColor.rgb = c;`),d3=new Oe({color:12574952,transparent:!0,opacity:.17,roughness:.03,metalness:.35,side:vt,depthWrite:!1}),vd=new Oe({color:12896717,roughness:.35,metalness:.5});function f3(){let n=(a,o,l,u,h=2.75,p=0)=>{let d=new ze;d.position.set(a,p,o),d.rotation.y=u,d.add(ct("Chassis",[l,h,.07,0],vd));let x=new ce(new dt(l-.06,h-.08,.012).translate(0,h/2,0),d3);return d.add(x),Z.add(d),d},e=lt/2,t=[-3.5,-2.45,-1.4,-.35,.7],i=[.7,2.45];for(let a=0;a<4;a++)n((t[a]+t[a+1])/2,e,t[a+1]-t[a],0);n(2.975,e,1.05,0),Zn.push({x0:-3.5,x1:i[0],z0:e-.04,z1:e+.04},{x0:i[1],x1:3.5,z0:e-.04,z1:e+.04}),n(i[0],e+.42,.86,Math.PI/2,2.2),n(i[1],e+.42,.86,Math.PI/2,2.2);for(let a of[-1,1])for(let o of[0,1])n(a*Ft/2,fn+.525+o*1.05,1.05,Math.PI/2,2.37,.38);ke(Ft+.14,.12,.12,vd,0,2.75,e);for(let a of[-1,1])ke(.12,.12,e-fn,vd,a*Ft/2,2.75,(e+fn)/2);let s=new ce(new qn(Ft+.2,e-fn+.35).rotateX(-Math.PI/2+.03),new Oe({color:13625066,transparent:!0,opacity:.38,roughness:.3,side:vt}));s.position.set(0,2.92,(e+fn)/2),Z.add(s);for(let a=-3;a<=3;a+=1.5)ke(.05,.06,e-fn,vd,a,2.84,(e+fn)/2);let r=at(14864290,.8);ke(Ft,.32,.1,r,0,Ci-.02,-lt/2);for(let a of[-1,1])ke(.1,.26,Xd,r,a*Ft/2,Ci-.02,Yd);A_()}var $m=new ld(Z,Ci),aa={scene:Z,box:ke,cyl:ln,label:dc,mat:at,solids:Zn,CT:fe,TOP:Bt,W:Ft,D:lt,COV:fn,WALL_H:Ci,tables:gi,carafes:Cr,state:c,toileCiree:Rw,devantComptoir:Cw,washBasin:N_,rinseBasin:U_,savon:tf,bins:ri,murets:E_,poteaux:S_,tableEau:D_,lumieres:$m};function Xm(n){if(c.up[n]=!0,Ry(n,aa),n==="porcelaine"&&(Rn=Math.min(J0,Rn+4),It()),n==="evier"&&([An,hs].forEach(e=>{e.userData.eau.sale.value=0}),oe.push({obj:aa.evier,label:()=>`Poser \xE0 tremper (${c.carrying.userData.pile})`,action:()=>{let e=si();cf(e.userData.pile)},canUse:()=>{var e;return((e=c.carrying)==null?void 0:e.userData.kind)==="dirty"}},{obj:aa.evier,label:()=>`Laver la vaisselle (${c.trempe})`,action:()=>{zo.visible=!1,oi.start()},canUse:()=>!c.carrying&&c.trempe>0})),n==="assiettes"&&(Rn=Math.min(J0,Rn+4),It()),n==="peinture"&&M_.forEach(e=>{e.material=Tw}),n==="carreaux"&&Ew.forEach((e,t)=>{e.material=h3(t===1)}),n==="vitres"&&(S0(aa),f3()),n==="ventilo"){yr=new ze;let e=new ce(new hn(.02,.02,.5,8),at(14540253));e.position.y=-.25,yr.add(e);let t=new ze;t.position.y=-.5,yr.add(t);for(let i=0;i<4;i++){let s=ct("Pale",[.56,.04,.13,-.02],at(16118506,.5));s.position.x=.3;let r=new ze;r.rotation.y=i*Math.PI/2,r.add(s),t.add(r)}yr.userData.hub=t,yr.position.set(0,Ci,-2.6),Z.add(yr)}if(n==="tele"){{let t=ct("Tele",[.98,.6,.06,0],gn(789775,.25));t.position.set(-.1,1.74,-lt/2+.12),Z.add(t)}sc=document.createElement("canvas"),sc.width=256,sc.height=144,cc=new ni(sc),cc.colorSpace=Xt;let e=new ce(new qn(.86,.49),new Ei({map:cc}));e.position.set(-.1,2.05,-lt/2+.158),Z.add(e),Db(0)}if(n==="glaciere"&&(Ps.visible=Tm.visible=!0,Zn.push({x0:Ps.position.x-.225,x1:Ps.position.x+.225,z0:Ps.position.z-.17,z1:Ps.position.z+.17}),c.waterSachets=20,Yn.find(e=>e.name==="Eau")||(Yn.push({name:"Eau",label:"Eau en sachet",sub:"Paquet de 20 sachets",img:"eau",price:500,unit:"paquet",step:1,max:3}),cs.Eau=1,dn.Eau=0)),n==="bidons"){let e=new ze;Z.add(e);for(let t=0;t<6;t++){let i=ct("Bouteille",[.068,.2,.068,0],ea),s=ct("Bouteille",[.03,.026,.03,0],gn(2060213,.4));i.position.set(fe.x+1.92+t%3*.12,.45,fe.z+.09+Math.floor(t/3)*.11),s.position.copy(i.position).add(new L(0,.186,0)),e.add(i,s)}oe.push({obj:e,label:()=>`Bidon d'eau +1 (${c.bottles})`,action:()=>{c.bottles--,c.carrying.userData.bottle=(c.carrying.userData.bottle||0)+1,Pi(c.carrying)},canUse:()=>c.carrying&&(c.carrying.userData.kind==="plate"||c.carrying.userData.kind==="sachet")&&c.bottles>0&&(c.carrying.userData.bottle||0)<2}),c.bottles=12,Yn.find(t=>t.name==="Bidons")||(Yn.push({name:"Bidons",label:"Bidons d'eau",sub:"Pack de 12",img:"bidon",price:900,unit:"pack",step:1,max:2}),cs.Bidons=1,dn.Bidons=0)}if(n==="distrib"){let e=et(ke(.33,.98,.32,gn(15659248,.3),-3.24,0,-2.3,{solid:!0}),"Fontaine");e.rotation.y=Math.PI/2;{let t=ct("Bonbonne",[.27,.4,.27,0],new Oe({color:5940956,transparent:!0,opacity:.55,roughness:.08}));t.rotation.x=Math.PI,t.position.set(-3.24,1.36,-2.3),Z.add(t)}oe.push({obj:e,label:()=>"Remplir la carafe (eau fra\xEEche)",action:()=>{c.carrying.userData.level=1,Pc(c.carrying),te("Carafe pleine d'eau fra\xEEche \u2744\uFE0F\u{1F4A7}")},canUse:()=>c.carrying&&c.carrying.userData.kind==="carafe"&&c.carrying.userData.level<.99})}if(n==="congel"){{let e=ke(.98,.89,.63,at(15856886,.3),-1.9,0,3.55,{solid:!0});et(e,"Congel"),e.rotation.y=Math.PI}ke(.06,.06,.01,2273354,-1.55,.7,3.245)}if(n==="clim"&&et(ke(.95,.31,.24,at(16250869,.35),1.4,2,-lt/2+.19),"Clim"),n==="table3"){let e=gi[2];e.enabled=!0,e.parts.forEach(t=>{t.visible=!0}),Zn.push({x0:e.x-.6,x1:e.x+.6,z0:-3.15,z1:-2.45},{x0:e.x-.6,x1:e.x+.6,z0:-2.29,z1:-2.01},{x0:e.x-.6,x1:e.x+.6,z0:-3.64,z1:-3.36})}if(n==="tables"&&gi.forEach(e=>{e.mesh.material=at(3112912,.4),e.parts[1].material=e.parts[2].material=at(15263976,.4)}),n==="lavabo"&&(et(ke(.2,.8,.2,at(16053488,.2),-1,0,3.6,{solid:!0}),"Lavabo_Pied"),et(ln(.25,.18,.15,new Oe({color:16316660,roughness:.15,side:vt}),-1,.78,3.6),"Lavabo"),ke(.05,.25,.05,11579568,-1,.94,3.42)),n==="machine"){let e=ct("Machine",[.34,.3,.25,0],od);e.position.set(-2.93,.85,2.7),e.rotation.y=.35,Z.add(e),_m=e}if(n==="oeufs"){ke(.45,.85,.45,9067058,fe.x+2.05,0,fe.z-.55,{solid:!0}),r_=ln(.17,.13,.1,16118506,fe.x+2.05,.85,fe.z-.55);for(let e=0;e<6;e++){let t=new ce(new es(.035,10,8),at(15983555));t.scale.y=1.3,t.position.set(fe.x+2+e%3*.05,.98,fe.z-.59+Math.floor(e/3)*.07),Z.add(t)}c.eggs=15,oe.push({obj:r_,label:()=>`\u0152uf +1 (${c.eggs} restants)`,action:()=>{c.eggs--,c.carrying.userData.egg=(c.carrying.userData.egg||0)+1,Pi(c.carrying)},canUse:()=>ai()&&c.eggs>0&&(c.carrying.userData.egg||0)<2}),Yn.find(e=>e.name==="\u0152ufs")||(Yn.push({name:"\u0152ufs",label:"\u0152ufs",sub:"Demi-plaquette de 15",img:"oeufs",price:1200,unit:"plaq.",step:1,max:2}),cs.\u0152ufs=1,dn.\u0152ufs=0)}if(n==="enseigne"){let e=sa=dc(Ld(Ls),3.2,.9,0,Tc,Sc+.015,0,w_);e.material.emissive=new Pe(16774368),e.material.emissiveIntensity=.55,e.material.emissiveMap=e.material.map,A_()}}var r_=null,_m=null;function p3(n){if(yr&&(yr.userData.hub.rotation.y+=n*9),aa.enceinte&&c.open){let e=1+Math.max(0,Math.sin(performance.now()/1e3*11.5))*.03;aa.enceinte.scale.setScalar(e)}cc&&(xd+=n,Math.floor(xd*12)!==Math.floor((xd-n)*12)&&Db(xd))}function Nb(n){let e=po.find(t=>t.id===n);if(!(c.up[n]||c.epargne<e.price||e.needs&&!c.up[e.needs]||c.level<(e.lvl||1))){c.epargne-=e.price,Xm(n),Ye("level"),te(`\u{1F6E0}\uFE0F ${e.name} : ${Se("AMELIORATION")}`,3);{let t=aa[n];t!=null&&t.isObject3D&&xm.setFromObject(t).getSize(HA).length()<3.2&&!xm.isEmpty()&&nc.push({o:t,t:0})}Et(),Ot()}}function m3(n){return{Eau:`${c.waterSachets} sachets`,Bidons:`${c.bottles} bidons`,\u0152ufs:`${c.eggs||0} \u0153ufs`,Cubes:`${c.cubes} cubes`,Mayo:`${c.mayoSachets} sachets`,Gaz:`${Math.round(c.gas/df*100)} % bouteille`,Thon:ma("Thon",Ao("Thon"))}[n]??`${+Ao(n).toFixed(2)} ${af[n]||"kg"}`}function Ao(n){if(n in c.kg)return c.kg[n];let e=Ac,t=0,i=0;for(let s of Object.values(Pn))for(let r of s.items)r&&r.userData.name===n&&(t+=r.userData.qty||e[n],i++);return t+=Math.max(0,(c.stock[n]||0)-i)*e[n],t}function go(n){let e=Math.max(12,c.hier||20),t={Thon:(Ao("Thon")*xc+Ln+Zt.length+Lt.reduce((i,s)=>i+s.length,0))/e,Atti\u00E9k\u00E9:c.kg.Atti\u00E9k\u00E9/(e*vc*2.4),Huile:(c.kg.Huile+c.potOil)/(e*(oc/2+gm)),Gaz:c.gas/(e*Mo/2),Cubes:c.cubes/(e*.45),Mayo:c.mayoSachets/(e*.25)}[n]??(c.garnis+c.kg[n]/yc[n])/(e*.75);return t<.35?'<i class="mal">\xE0 racheter</i>':t<.8?"<i>pas toute la journ\xE9e</i>":t<1.6?"<i>1 jour</i>":"<i>2 jours</i>"}function g3(){let n=(i,s,r,a)=>`<div class="row${a?" neg":""}"><span><img src="assets/${i}.webp" alt="">${s}</span><b>${r}</b></div>`,e=Ao("Thon"),t=(i,s,r)=>n(`market/${r}`,i,`${go(i)}${+Ao(i).toFixed(2)} kg`,Ao(i)<s);return`<div class="acc"><div class="col"><div class="sub">R\xE9serve</div>
    ${n("market/thon","Thon",`${go("Thon")}${e||!Ln?ma("Thon",e):""}${Ln?`${e?", ":""}${Ln} morceaux`:""}`,e===0&&Ln===0)}${t("Atti\xE9k\xE9",.5,"attieke")}${t("Oignons",.2,"oignon")}${t("Tomates",.2,"tomate")}${t("Piment",.05,"piment")}
    ${n("market/huile","Huile",`${go("Huile")}${+c.kg.Huile.toFixed(1)} L, faitout ${Math.round(c.potOil/ds*100)} %`,c.kg.Huile<.3)}${n("market/gaz","Gaz",`${go("Gaz")}${Math.round(c.gas/df*100)} %`,c.gas<1)}
    ${n("ui/cube_box","Cubes",`${go("Cubes")}${c.cubes}`,c.cubes<4)}${n("ui/mayo_pile","Mayonnaise",`${go("Mayo")}${c.mayoSachets}`,c.mayoSachets<3)}
    ${c.up.glaciere?n("market/eau","Sachets d'eau",c.waterSachets,c.waterSachets<5):""}${c.up.bidons?n("market/bidon","Bidons d'eau",c.bottles,c.bottles<3):""}${c.up.oeufs?n("market/oeufs","\u0152ufs bouillis",c.eggs||0,(c.eggs||0)<5):""}
    </div><div class="col"><div class="sub">Au comptoir</div>
    ${vn.map((i,s)=>n("ui/fish",`Bac de ${i} F`,`${Lt[s].length} morceaux`,Lt[s].length===0)).join("")}
    ${n("ui/fish","Dans la passoire",`${Zt.length} morceaux`)}${n("market/oignon","Bol oignon-tomate",`${c.garnis} parts`,c.garnis<2)}
    ${n("shop/assiettes","Assiettes propres",`${Rn} / ${K0()}`,Rn<2)}${n("market/savon","Vaisselle \xE0 laver",c.trempe,c.trempe>5)}
    ${n("market/balai","Poubelle",`${c.ordures*10} %`,c.ordures>=8)}${n("market/seau","Barriques d'eau",Io.map(i=>`${Math.round(i.userData.level*100)} %`).join(" et "),Io.some(i=>i.userData.level<.2))}</div></div>`}function x3(){let n=De.filtre||"dispo",e=Object.keys(c.up).length,t=s=>c.level<s.lvl||s.needs&&!c.up[s.needs],i=po.filter(s=>n==="pose"?c.up[s.id]:n==="bientot"?!c.up[s.id]&&t(s):!c.up[s.id]&&!t(s));return`<div class="outils"><div class="filtres">${[["dispo","\xC0 acheter"],["bientot","Plus tard"],["pose","Install\xE9"]].map(([s,r])=>`<button class="${n===s?"on":""}" data-filtre="${s}">${r}</button>`).join("")}</div><span class="r">Pay\xE9 avec l'\xE9pargne \xB7 <b>${e}/${po.length}</b></span></div>
    <div class="liste">${i.map(s=>`<div class="art ${n==="bientot"?"ferme":""}"><img src="assets/shop/${s.id}.webp" alt=""><div><h4>${s.name}</h4><p>${s.desc}</p><div class="px">${mt(s.price)}</div></div>
      <div class="dr">${c.up[s.id]?'<span class="fait">Install\xE9</span>':c.level<s.lvl?`<span class="ver">Niveau ${s.lvl}</span>`:t(s)?`<span class="ver">Apr\xE8s :<br>${po.find(r=>r.id===s.needs).name}</span>`:`<button class="add" data-shop="${s.id}" ${c.epargne<s.price?"disabled":""}>${c.epargne<s.price?`Manque ${mt(s.price-c.epargne)}`:"Acheter"}</button>`}</div></div>`).join("")||`<div class="art"><i></i><div><h4>${n==="pose"?"Rien d'install\xE9 pour l'instant":"Tout est achet\xE9 \xE0 ce niveau"}</h4><p>${n==="pose"?"Mets de l'argent dans l'\xE9pargne le soir, puis ach\xE8te ici.":"De nouveaux articles arrivent au prochain niveau."}</p></div></div>`}</div>`}var Ub=10,H0=n=>on.find(e=>e.c===n),Ar=n=>!!n&&!n.arrived&&n.t>=Ub;function v3(n,e,t){n.mode="wavePay",n.waitPlate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0);let i=Math.random()<.15,s={c:n,amount:n.order.total,from:nn(e3),arriveIn:i?1/0:2+Math.random()*6,arrived:!1,t:0,seul:0,cheat:i,reply:t};on.push(s),n.bubble.innerHTML=`<div class="ord"><span class="wv">Wave</span><b>${mt(s.amount)}</b></div><div class="pat"><i></i></div>`,li(n.body,Se("WAVE_ENVOIE",{prix:s.amount}),3),Ot()}function y3(n){for(let e of[...on]){let t=e.t,i=e.seul;if(e.t+=n,De.open||(e.seul+=n),e.arrived){e.seul>e.recu+20&&Ym(on.indexOf(e),!0);continue}if(t<Ub&&Ar(e)&&(te(`\u{1F4F5} Le Wave de ${e.from} n'est pas arriv\xE9. Touche-le pour le chasser.`,4.5),Ye("bad"),Ot()),i<90&&e.seul>=90&&(te(`\u26A0\uFE0F ${e.from} n'a pas pay\xE9 et va s'enfuir ! Touche-le pour le chasser.`,5),Ye("bad")),e.seul>120){on.splice(on.indexOf(e),1),c.lostWave+=e.amount,te(`${Se("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),gc(e.c,e.c.waitPlate),Ot();continue}e.arriveIn-=n,e.arriveIn<=0&&(e.arrived=!0,e.recu=e.seul,c.waveIn+=e.amount,c.money+=e.amount,c.recette+=e.amount,c.waveLog.push({from:e.from,amount:e.amount,time:vm()}),te(`\u{1F4F2} Wave : +${mt(e.amount)} de ${e.from}`),Ye("wave"),Et(),Ot())}fs>0&&(fs-=n,fs<=0&&(jb(Ks)==="here"&&te("\u{1F6FA} Ta commande est dehors, sur le pousse-pousse. Prends tout et range.",5),Ot()))}function _3(n){let e=on.splice(n,1)[0];return c.served++,e}function Ym(n,e){let t=_3(n);t.arrived?te(e?`\u2705 ${t.from} a bien pay\xE9 ${mt(t.amount)} par Wave. Il s'en va, c'est normal.`:t.reply,e?4:void 0):(c.lostWave+=t.amount,setTimeout(()=>te(`\u{1F98A} Le Wave de ${t.from} (${mt(t.amount)}) n'est jamais arriv\xE9\u2026 tu t'es fait avoir !`,3.5),6e3)),gc(t.c,t.c.waitPlate),Ot()}function Bb(n){var s,r;let e=on.splice(n,1)[0];if(!e)return;let t=e.c,i=t.waitPlate;(s=i==null?void 0:i.parent)==null||s.remove(i),(i==null?void 0:i.userData.kind)==="plate"&&c.trempe++,t.slot.taken=null,(r=t.bubble)==null||r.remove(),t.bubble=null,c.caught++,li(t.body,"Pardon patron, je m'en vais\u2026",3),No(t),Ye("pop"),te(`\u{1F4AA} Chass\xE9 ! Tu as gard\xE9 ton plat${(i==null?void 0:i.userData.kind)==="plate"?", l'assiette est \xE0 laver":""}.`,3),It(),Et(),Ot()}function b3(n){let e=on[n];if(!e.cheat){te(`\xAB ${Se("WAVE_RESEAU_LENT")} \xBB`);return}on.splice(n,1),Math.random()<.6?(c.money+=e.amount,c.recette+=e.amount,c.cash+=e.amount,c.served++,te(`\xAB ${Se("WAVE_PRIS_LA_MAIN")} \xBB +${mt(e.amount)} en esp\xE8ces \u{1F605}`,3),gc(e.c,e.c.waitPlate)):(c.lostWave+=e.amount,te(`${Se("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),gc(e.c,e.c.waitPlate)),Et(),Ot()}var bm=!1;function M3(n){y3(n),c.dayStarted&&!c.open&&it.length===0&&!bm&&(bm=!0,te("\u{1F319} Journ\xE9e finie ! Sors ton t\xE9l\xE9phone \u2192 Comptes \u{1F4CA}",4),De.open&&De.app==="accounts"&&Ot())}function E3(){c.money-=De.salary+De.epAmt+De.payAmt,c.epargne+=De.epAmt,c.poche+=De.payAmt,c.money<0&&(c.epargne=Math.max(0,c.epargne+c.money),c.money=0),c.day++,c.min=zi,c.ticket=0,c.day<=10&&is(`jour-${c.day}`,`Jour ${c.day} atteint`);let n=z_();n&&(c.level++,c.epargne+=T0(c.level)),c.hier=c.served,c.recette=0,c.achatsJour=0,c.served=0,c.angry=0,c.complaints=0,c.stolenFish=0,c.stolenCubes=0,c.caught=0,c.critiqueVue=!1,c.cash=0,c.waveIn=0,c.lostWave=0,c.waveLog=[],c.dayStarted=!1,bm=!1,Pr(),Et(),mi.target&&Math.random()<.6&&(mi.target=0,mi.timer=100);let e=Eb();Rr(),S3(n),e&&setTimeout(()=>te(e,4),5200),n||setTimeout(()=>te(`${Se("OBJECTIF_RATE")}`,5),2600)}function S3(n){let e=le("nuit");e.innerHTML=`<div><small>Jour</small><b>${c.day}</b><i>${Js(zi)}</i></div>`,e.classList.add("on"),le("heure").textContent=Js(c.min),le("jourBarre").style.width="0%",ae.x=1.6,ae.z=3.2,ae.yaw=Math.PI,ae.pitch=0,setTimeout(()=>{e.classList.remove("on"),n&&T3()},1900)}function T3(){let n=Iy[c.level]||[],e=po.filter(i=>i.lvl===c.level).length,t=le("fete");t.innerHTML=`<div class="fc"><div class="fn"><span>Niveau</span><b>${c.level}</b></div><div class="ft"><small>Ton nouveau titre</small><h2>${Am()}</h2><p>\xAB ${Se("NIVEAU_GAGNE")} \xBB</p>
    <div class="fl">${n.map(i=>`<div><img src="assets/${i.img}.webp" alt=""><b>${i.t}</b><small>${i.d}</small></div>`).join("")}</div>
    <div class="fb"><span>Le quartier cotise : <b>+${mt(T0(c.level))}</b> d'\xE9pargne${e?` \xB7 ${e} article${e>1?"s":""} de plus \xE0 la Boutique`:""}</span><button data-ok>Au travail</button></div></div></div>`,t.classList.add("on"),Ye("fete"),Ob(),t.querySelector("[data-ok]").addEventListener("pointerdown",i=>{i.stopPropagation(),Ye("tap"),t.classList.remove("on"),Rr()})}function Ob(n=46){let e=le("fete");for(let t=0;t<n;t++){let i=document.createElement("u");i.style.cssText=`left:${Math.random()*100}%;background:${["#e8edf0","#2f8f4e","#d8a31c","#c0392b","#2f7fb8"][t%5]};animation-delay:${Math.random()*.9}s;animation-duration:${1.9+Math.random()*1.6}s`,e.appendChild(i)}}setInterval(()=>{De.open&&De.app==="wave"&&Ot()},1e3);var xi=7.4,Bs=7.8,Uo=12.8,Bo=14.6;function jm(n,e,t,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new ni(r);return a.wrapS=a.wrapT=zr,a.repeat.set(i,s),a.colorSpace=Xt,a}var Zm=(n,e,t,i,s,r=3)=>{for(let a=0;a<i;a++)n.fillStyle=s[a%s.length],n.fillRect(Math.random()*e,Math.random()*t,r,r)},Jm=jm(256,256,(n,e,t)=>{n.fillStyle="#b0623a",n.fillRect(0,0,e,t),Zm(n,e,t,2500,["#9a5030","#c27248","#8a4a2a","#d08a5a"],3)},12,2),w3=jm(512,256,(n,e,t)=>{n.fillStyle="#4a4744",n.fillRect(0,0,e,t),Zm(n,e,t,6e3,["#3e3b39","#57534f","#35322f"],2);for(let i=0;i<7;i++)n.fillStyle="rgba(30,28,26,.55)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,8+Math.random()*22,5+Math.random()*12,Math.random()*3,0,7),n.fill();for(let i=0;i<5;i++)n.fillStyle="rgba(176,98,58,.5)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()<.5?6:t-6,30,10,0,0,7),n.fill();n.fillStyle="rgba(235,225,200,.75)";for(let i=10;i<e;i+=64)n.fillRect(i,t/2-3,34,6)},6,1);function ff(n,e,t,i,s,r=0){let a=new ce(new qn(n,e),t);return a.rotation.x=-Math.PI/2,a.position.set(i,r,s),a.receiveShadow=!0,Z.add(a),a}var Vo=200,Fb=[];function pf(n,e,t,i){let s=n.clone();s.repeat.set(e,t),s.needsUpdate=!0;let r=new Oe({map:s,roughness:i});return Fb.push(r),r}ff(Vo,xi-lt/2+.2,pf(Jm,30,1),0,(lt/2-.2+xi)/2,-.01);ff(Vo,Uo-Bs,pf(w3,15,1),0,(Bs+Uo)/2,.005);ff(Vo,Bo-Uo+1,pf(Jm,30,1),0,(Uo+Bo+1)/2,-.01);ff(Vo,lt+20,pf(Jm,30,4),0,lt/2-.2-(lt+20)/2,-.03);ke(Vo,.02,Bs-xi,2762274,0,-.05,(xi+Bs)/2);for(let n of[xi,Bs])ke(Vo,.1,.06,9077880,0,-.04,n);ke(2.2,.06,Bs-xi+.1,10130570,.4,0,(xi+Bs)/2);ke(1.6,.06,Bs-xi+.1,10130570,-9,0,(xi+Bs)/2);var A3=Vl(4160053),R3=Vl(6065978);function zb(n,e,t,i,s){let r=co(n,{feuilles:s,tronc:Jv});r.position.set(e,0,t),r.scale.setScalar(i),r.rotation.y=e*2.3,Z.add(r)}function Km(n,e,t=1){if(wt("Manguier"))return zb("Manguier",n,e,t,A3);ln(.14*t,.2*t,2.2*t,5913122,n,0,e,{solid:Math.abs(n)<8&&e<xi});let i=at(3107370,.9),s=at(4030256,.9);[[0,2.7,0,1.3],[.8,2.4,.3,.9],[-.7,2.5,-.2,1],[.2,3.3,-.4,.9],[-.3,2.3,.7,.8]].forEach(([r,a,o,l],u)=>{let h=new ce(new Gr(l*t,1),u%2?i:s);h.position.set(n+r*t,a*t,e+o*t),h.castShadow=!0,Z.add(h)})}function Qm(n,e,t=1){if(wt("Badamier"))return zb("Badamier",n,e,t,R3);let i=at(8020032,.9);for(let a=0;a<7;a++){let o=new ce(new hn(.11*t,.14*t,.75*t,8),i);o.position.set(n+Math.sin(a*.25)*.25*t,(.37+a*.72)*t,e),o.rotation.z=-.06*a,o.castShadow=!0,Z.add(o)}let s=new L(n+.45*t,5.2*t,e),r=new Oe({color:4164146,side:vt,roughness:.9});for(let a=0;a<8;a++){let o=new ce(new qn(.5*t,2.4*t),r);o.geometry.translate(0,1.2*t,0),o.position.copy(s),o.rotation.set(0,a/8*Math.PI*2,1.15+Math.sin(a)*.15,"YXZ"),o.castShadow=!0,Z.add(o)}}Km(-6.2,5,1.1);Km(8.5,13.8,1.3);Km(-14,14,1.2);Qm(8.6,6.6);Qm(-11,4.9,.95);Qm(16,6.2,1.05);var Wd=[];for(let n=-84;n<=84;n+=8)Wd.push(n);for(let n of Wd)ke(.16,6.5,.16,6965802,n,0,xi-.25),ke(1.4,.1,.1,5913120,n,6.1,xi-.25);var C3=new Hr({color:1710618});for(let n of[-.6,0,.6]){let e=[];for(let t=0;t<Wd.length-1;t++)for(let i=0;i<=1;i+=.1)e.push(new L(Wd[t]+i*8+n*0,6.15-Math.sin(i*Math.PI)*.45,xi-.25+n));Z.add(new Ya(new rn().setFromPoints(e),C3))}var G0={},a_={},eg=n=>a_[n]||(a_[n]=Re({color:n,roughness:.96},`float a = nn(vB*1.6), b = nn(vB*11.0), f = nn(vB*46.0), g = nn(vec3((vB.x+vB.z)*7.0, vB.y*0.45, (vB.x-vB.z)*7.0)), p = nn(vB*0.95+4.0);
  vec3 c = diffuseColor.rgb*(0.74+0.26*a+0.10*b+0.10*f); c = mix(c, vec3(0.27,0.26,0.24)*(0.75+0.4*b), 0.75*smoothstep(0.635,0.665,p+0.05*b)); c *= 1.0-0.38*smoothstep(0.52,0.80,g); c *= 1.0-0.5*smoothstep(0.012,0.0,abs(nn(vB*2.3+9.0)-0.5))*step(0.5,a); diffuseColor.rgb = c;`));function kb(n,e,t={}){if(G0[n])return G0[n];let i=G0[n]=new Oe({color:e,roughness:.9,...t});return R_.load(n,s=>{s.colorSpace=Xt,i.map=s,i.color.set(16777215),i.needsUpdate=!0}),i}function Ic(n,e,t,i,s,r,a,o){let l=e-n,u=l*i,h=new ce(new qn(l,u),kb(r,a,{alphaTest:.5,side:vt}));h.position.set((n+e)/2,u/2,t+.01),h.receiveShadow=!0,Z.add(h);let p=o??u*.8,d=new ce(new dt(l-.1,p,s),eg(a));d.position.set((n+e)/2,p/2,t-s/2),d.castShadow=d.receiveShadow=!0,Z.add(d),Zn.push({x0:n,x1:e,z0:t-s,z1:t})}Ic(-8.3,-3.7,lt/2,.714,.3,"assets/street/voisin_0.webp",10132104,2.5);Ic(-15,-8.6,lt/2-.6,.602,6,"assets/street/voisin_2.webp",13154456,2.6);Ic(3.7,11.5,lt/2-.4,.924,7,"assets/street/voisin_1.webp",13154456,6.6);Ic(11.9,18,lt/2,.775,.3,"assets/street/voisin_3.webp",15259808,2.6);for(let[n,e]of[[-8.7,-8.2],[-3.8,-3.5],[3.5,3.8],[11.4,12]])ke(e-n,2.6,.3,eg(11049604),(n+e)/2,0,lt/2-.55,{solid:!0});{let n=[[4.6,.714,.3,2.5,10132104,0],[6.4,.602,6,2.6,13154456,2],[7.8,.924,7,6.6,13154456,1],[6.1,.775,.3,2.6,15259808,3]],e=(t,i,s)=>{for(;Math.abs(t)<88;){let[r,a,o,l,u,h]=n[s++%4];Ic(i>0?t:t-r,i>0?t+r:t,lt/2,a,o,`assets/street/voisin_${h}.webp`,u,l),t+=i*r}};e(-15,-1,2),e(18,1,1)}ke(.2,2.6,lt/2-fn,eg(11049604),-Ft/2-.2,0,(fn+lt/2)/2);{let n=jm(256,256,(o,l,u)=>{o.fillStyle="#d6cbb8",o.fillRect(0,0,l,u),Zm(o,l,u,1800,["#cabda6","#ddd3c2","#bfb19a"],4);for(let h=0;h<3;h++)for(let p=0;p<3;p++){let d=18+p*82,x=16+h*82;o.fillStyle="#8d8069",o.fillRect(d-4,x-4,58,54),o.fillStyle="#39424a",o.fillRect(d,x,50,46),o.strokeStyle="#a89a80",o.lineWidth=3;for(let f=1;f<5;f++)o.beginPath(),o.moveTo(d+f*10,x),o.lineTo(d+f*10,x+46),o.stroke();o.fillStyle="rgba(70,55,40,.25)",o.fillRect(d+6,x+50,8,24)}}),e=[15259832,14198920,13160640,15255704,12109004,14207160].map(o=>new Pe(o)),t=[[-5,-1,4.6,3.2],[Bo+3.2,1,5.6,3.2],[Bo+9,1,8,4],[-11,-1,7.5,4]],i=30,s=new ci(new dt(1,1,1),new Oe({map:n,roughness:.95}),i*t.length),r=new ht,a=0;t.forEach(([o,l,u,h],p)=>{for(let d=0;d<i;d++){let x=u+(d*7+p*5)%5/4*h;r.makeScale(6.4,x,5).setPosition(-i*3.1+d*6.2+3.1,x/2-.05,o+l*2.5),s.setMatrixAt(a,r),s.setColorAt(a++,e[(d*5+p)%e.length])}}),s.frustumCulled=!1,s.receiveShadow=!0,Z.add(s)}{let e=Uo+.9;ke(1.1,.75,.6,9067058,-3.5,0,e),jl(Z,-3.5+.4,e,"0.62,0.08,0.06","0.82,0.78,0.68");for(let i=0;i<5;i++)ln(.09,.07,.08,[13777450,3116858,15909424][i%3],-3.5-.4+i*.2,.75,e);let t=ms(ii.vendeuse);t.position.set(-3.5,0,e+.55),t.rotation.y=Math.PI,Z.add(t)}var o_=[{w:6,h:4.2,c:14711370},{w:5,h:3.4,c:5939400},{w:7,h:5.5,c:15782e3},{w:5,h:3.6,c:8044666},{w:6,h:4,c:14196928},{w:6,h:3.4,c:15261904},{w:5,h:4.6,c:13134410},{w:7,h:3.8,c:6992040}];{let n=-88;for(let e=0;n<88;e++){let t=o_[e%o_.length],i=at(t.c),s=kb(`assets/street/facade_${e%4}.webp`,t.c),r=new ce(new dt(t.w,t.h,3),[i,i,at(9079434),i,i,s]);r.position.set(n+t.w/2,t.h/2,Bo+1.5),r.receiveShadow=!0,Z.add(r);let a=ke(t.w,.06,1.2,9080724,n+t.w/2,t.h-.6,Bo-.1);a.rotation.x=-.15,n+=t.w}}var Cd=[];function Hb(n){let e=new ze,t=(i,s,r=.32)=>{let a=new ce(new hn(r,r,.22,14),at(1447446));a.rotation.x=Math.PI/2,a.position.set(i,r,s),e.add(a)};if(wt("Citadine")){let i=n==="moto"?Kv(nn([12595242,1842208,2773152])):n==="taxi"?Wl("Citadine",15754266):n==="gbaka"?Wl("Gbaka",15921902,nn([2062922,14196768,2777008])):n==="suv"?Wl("SUV",nn([1382171,15330028,5922920,3804948])):Wl("Citadine",nn([15909424,3108816,13225684,9051940]));if(n==="taxi"){let s=new ce(new dt(.2,.13,.5),at(16777215));s.position.set(-.4,1.57,0),i.add(s)}if(n==="moto"){let s=ms(ii.motard);s.userData.sit=!0,s.position.set(-.32,.03,0),s.rotation.y=Math.PI/2,i.add(s)}return e.add(i),e.userData.roues=i.userData.roues,Z.add(e),e}if(n==="moto"){let i=new ce(new dt(1.5,.35,.3),at(nn([12595242,2236962,2773152])));i.position.y=.65,e.add(i),t(-.6,0,.3),t(.6,0,.3);let s=ms(ii.motard);s.userData.sit=!0,s.scale.setScalar(.95),s.position.set(-.1,-.15,0),s.rotation.y=Math.PI/2,e.add(s)}else{let i=n==="gbaka"?4.6:3.9,s=n==="gbaka"?1.9:1.05,r={taxi:15895066,woro:nn([3108816,3119690,15909424]),gbaka:3115594}[n],a=new ce(new dt(i,s*.55,1.7),at(r,.5));a.position.y=.35+s*.27,e.add(a);let o=new ce(new dt(n==="gbaka"?i*.95:i*.55,s*.45,1.6),[at(2503226,.2),at(2503226,.2),at(r,.5),at(r,.5),at(2503226,.2),at(2503226,.2)]);if(o.position.set(n==="gbaka"?0:-.15,.35+s*.77,0),e.add(o),n==="gbaka"){let l=new ce(new dt(i,.18,1.72),at(15909424));l.position.y=.35+s*.5,e.add(l)}if(n==="taxi"){let l=new ce(new dt(.4,.15,.25),at(16777215));l.position.set(-.15,.35+s+.08,0),e.add(l)}t(-i*.32,.8),t(i*.32,.8),t(-i*.32,-.8),t(i*.32,-.8)}return e.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),Z.add(e),e}function P3(n){let e=nn(["taxi","taxi","woro","woro","suv","gbaka","moto","moto"]),t=Hb(e),i=n<0?Bs+1.4:Uo-1.3;t.position.set(n>0?-84:84,0,i),t.rotation.y=n>0?0:Math.PI,Cd.push({g:t,dir:n,lane:i,speed:(e==="moto"?9:e==="gbaka"?6:7.5)+Math.random()*2,honk:Math.random()<.25})}var V0=[1,4],Sr=Cy({scene:Z,state:c,player:ae,solids:Zn,makeVehicle:Hb,makeBody:ms,mainDe:zd,papoter:Vi,line:Se,vapeur:uf,sfx:n=>Ye(n),pluie:()=>mi.rain,pres:(n,e,t)=>Math.hypot(ae.x-n,ae.z-e)<t,affluence:()=>w0(c.min)});[[-14,13.2],[6.5,13.2],[27,13.2],[-34,13.2]].forEach(([n,e])=>$m.lampadaire(n,e));function I3(n){var e;Sr.update(n,performance.now()/1e3);for(let t=0;t<2;t++)V0[t]-=n*(1-.45*fd(c.min)),V0[t]<=0&&(P3(t?-1:1),V0[t]=4+Math.random()*9);for(let t of[...Cd]){t.g.position.x+=t.dir*t.speed*n;{let i=t.lane+(t.dir<0?Sr.decale(t.g.position.x):Sr.decale(t.g.position.x)*.35),s=(i-t.g.position.z)*Math.min(1,n*1.6);t.g.position.z+=s}(e=t.g.userData.roues)==null||e.forEach(i=>{i.rotation.z-=t.speed*n/.34}),t.honk&&Math.abs(t.g.position.x)<6&&(t.honk=!1,Ye("honk")),Math.abs(t.g.position.x)>85&&(Z.remove(t.g),Cd.splice(Cd.indexOf(t),1))}}var Sn={clear:{top:new Pe(4163272),hor:new Pe(14475224),cloud:new Pe(16777215),sun:2.2,hemi:1.1,cover:.42},soir:{top:new Pe(4874126),hor:new Pe(15770728),cloud:new Pe(16168330)},nuit:{top:new Pe(461592),hor:new Pe(1778227),cloud:new Pe(2304570),sun:.1,hemi:.3},nuitPluie:new Pe(1317412),rain:{top:new Pe(5002847),hor:new Pe(10002854),cloud:new Pe(7239550),sun:.35,hemi:.95,cover:.95}},Gb=new Oi({side:Bn,depthWrite:!1,fog:!1,uniforms:{top:{value:Sn.clear.top.clone()},hor:{value:Sn.clear.hor.clone()},cloud:{value:Sn.clear.cloud.clone()},cover:{value:.42},nuit:{value:0},time:{value:0},sunDir:{value:Is.position.clone().normalize()},sunI:{value:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`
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
    }`}),mf=new ce(new es(100,24,16),Gb);mf.frustumCulled=!1;mf.renderOrder=10;Z.add(mf);var mi={rain:0,target:0,wet:0,timer:60+Math.random()*120,mud:0,mudTimer:5,walk:0,warned:!1};function Vb(n){mi.target=n?1:0,mi.timer=n?45+Math.random()*60:120+Math.random()*180,n&&(te(`\u{1F327}\uFE0F \xAB ${Se("PLUIE_VENDEUR")} \xBB \u{1F9F9}`,4),it.some(e=>e.mode==="wait")&&setTimeout(()=>{var e;return Vi((e=it.find(t=>t.mode==="wait"))==null?void 0:e.body,Se("PLUIE"),3)},4200))}var tg=800,Wb=new Float32Array(tg*6),qb=[];for(let n=0;n<tg;n++)qb.push({x:Math.random()*24-12,y:Math.random()*9,z:Math.random()*24-12,v:9+Math.random()*4});var ng=new rn;ng.setAttribute("position",new Yt(Wb,3));var $b=new Hr({color:14674416,transparent:!0,opacity:0,depthWrite:!1}),Ec=new gl(ng,$b);Ec.frustumCulled=!1;Ec.visible=!1;Z.add(Ec);var Xb=new Oe({color:5063224,roughness:.06,metalness:.35,transparent:!0,opacity:0});[[-2.4,5.2,.7],[1.9,5.7,.55],[-5,6.4,.8],[5.2,5.4,.75],[-1,9.4,1.1],[4.5,11.2,1.3],[-7,10.6,1.2],[9,9.2,.9],[2.6,2.9,.35],[-1.7,3.3,.4]].forEach(([n,e,t])=>{let i=new ce(new Si(t,20),Xb);i.rotation.x=-Math.PI/2,i.scale.y=.6,i.position.set(n,.012,e),Z.add(i)});var ig=(n,e)=>Math.abs(n)<Ft/2+.3&&e<(c.up.vitres?lt/2+.05:c.up.bache?lt/2+.15:fn+.45)&&e>-lt/2-.3,L3=Is.color.clone(),l_=new Pe(16754533),c_=new Pe(9414360),D3=Id.color.clone(),N3=new Set(["Thon","Atti\xE9k\xE9","Oignons","Tomates","Piment"]),U3=new Pe(5919048),B3=new Pe(5069356),O3=(n,e,t)=>ig(e,t)||c.up.bache&&(t<lt/2+.3||Ut.has(n));function qd(n){let e=n.userData.mouille;n.traverse(t=>{!t.isMesh||t.material.transparent||(t.userData.sec||(t.userData.sec=t.material,t.material=t.material.clone(),t.material.onBeforeCompile=t.userData.sec.onBeforeCompile,t.material.customProgramCacheKey=t.userData.sec.customProgramCacheKey),t.material.color.copy(t.userData.sec.color).lerp(n.userData.gate?B3:U3,n.userData.gate?.8:e*.65),t.material.roughness=t.userData.sec.roughness*(1-e*.5))})}var F3=150,Mm=.5,yd=0,W0=new L;function z3(n){if(yd-=n,gf.visible=!!c.up.bache&&mi.rain>.2&&Ut.size>0&&qi.state!=="away",!(mi.rain<.35))for(let e of new Set([...Ut,...Ns,c.carrying].filter(t=>t&&N3.has(t.userData.name)&&!t.userData.gate))){if(e.getWorldPosition(W0),O3(e,W0.x,W0.z))continue;let t=e.userData,i=t.mouille;t.mouille=Math.min(1,i+n*mi.rain/F3),Math.floor(i*12)!==Math.floor(t.mouille*12)&&qd(e),yd<=0&&(yd=35,te(`\u{1F327}\uFE0F ${Se("PLUIE_SACS")}`,4),Ye("bad")),i<Mm&&t.mouille>=Mm&&(yd=35,te(`\u{1F327}\uFE0F ${t.name} : ${Se("SAC_MOUILLE")}`,4),Ye("bad")),t.mouille>=1&&(t.gate=!0,qd(e),te(`\u{1F327}\uFE0F\u{1F922} ${t.name} : ${Se("SAC_GATE")}`,4),Ye("bad"))}}var qI=new Pe;function k3(n){let e=mi;e.timer-=n,e.timer<=0&&Vb(e.target===0&&Math.random()<.6),e.rain+=Math.sign(e.target-e.rain)*Math.min(Math.abs(e.target-e.rain),n/6),e.wet=Math.max(0,Math.min(1,e.wet+(e.rain>.5?n/15:-n/60)));let t=e.rain,i=Gb.uniforms;i.time.value+=n*(1+t*3);let s=fd(c.min),r=Dy(c.min);for(let u of["top","hor","cloud"])i[u].value.copy(Sn.clear[u]).lerp(Sn.soir[u],r).lerp(Sn.rain[u],t).lerp(Sn.nuit[u],s);t>0&&s>0&&i.top.value.lerp(Sn.nuitPluie,t*s*.6),i.cover.value=Sn.clear.cover+(Sn.rain.cover-Sn.clear.cover)*t,i.sunI.value=1-t,i.nuit.value=s,l0.value=Math.max(s,t*.5);{let u=Math.max(0,Math.min(1,(c.min-360)/744)),h=Math.PI*u;Is.position.set(6+Math.cos(h)*9,3.2+Math.sin(h)*8.5,8),i.sunDir.value.set(Math.cos(h)*1.1,.1+Math.sin(h)*.95-s*.6,.75).normalize()}Z.fog.color.copy(i.hor.value),Z.background.copy(i.hor.value),Z.fog.near=26-t*14,Z.fog.far=78-t*20;let a=Sn.clear.sun+(Sn.rain.sun-Sn.clear.sun)*t,o=Sn.clear.hemi+(Sn.rain.hemi-Sn.clear.hemi)*t;if(Is.intensity=a*(1-.25*r)+(Sn.nuit.sun-a*(1-.25*r))*s,Is.color.copy(L3).lerp(l_,r).lerp(c_,s),Id.intensity=o+(Sn.nuit.hemi-o)*s,Id.color.copy(D3).lerp(l_,r*.35).lerp(c_,s*.8),$m.regler(s,t,c.open),Xb.opacity=e.wet*.75,z3(n),Fb.forEach(u=>{u.roughness=1-e.wet*.45,u.color.setScalar(1-e.wet*.32)}),mf.position.copy(Ze.position),Ec.visible=t>.05,$b.opacity=t*.5,Ec.visible){let u=Ze.position.x,h=Ze.position.z;for(let p=0;p<tg;p++){let d=qb[p];d.y-=d.v*n,d.y<0&&(d.y=8+Math.random(),d.x=Math.random()*24-12,d.z=Math.random()*24-12);let x=u+d.x,f=h+d.z,y=ig(x,f)&&d.y<3.1?-20:d.y;Wb.set([x,y,f,x+.03,y+.32,f],p*6)}ng.attributes.position.needsUpdate=!0}e.wet>.25&&(e.mudTimer-=n,e.mudTimer<=0&&(e.mudTimer=(c.up.vitres?26:c.up.bache?13:5)+Math.random()*4,ha(-2.4+Math.random()*4.8,2+Math.random()*1.8,!0)),ae.z>lt/2+.3&&(e.mud=4));let l=Math.hypot(ae.x-(e.px??ae.x),ae.z-(e.pz??ae.z));e.px=ae.x,e.pz=ae.z,e.mud>0&&ae.z<lt/2&&l<1&&(e.walk+=l,e.walk>1.1&&(e.walk=0,e.mud--,ha(ae.x,ae.z,!0)))}var Oo=[],qi={state:"here",x:pi.x,speed:1.9,wait:0},Ro=ms(ii.pousseur);Ro.position.set(-1.95,0,0);Ro.rotation.y=Math.PI/2;Ri.add(Ro);var gf=ct("Bache",[1.45,.16,1.02,0],Re({color:16777215,roughness:.4,side:vt},"diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.4*nn(vB*4.0));"));gf.position.y=1.12;gf.visible=!1;Ri.add(gf);function $d(n){let e=Zn.indexOf(im);n&&e<0&&Zn.push(im),!n&&e>=0&&Zn.splice(e,1)}function Yb(){qi.state="away",qi.x=k_,Ri.visible=!1,$d(!1)}function jb(n){let e=kw(n);return qi.state==="here"&&Ut.size?(of(e),"here"):(Oo.push(e),"coming")}function H3(n){let e=qi;if(e.state==="here")Ut.size?e.wait=0:(e.wait+=n,e.wait>1.5&&(e.state="leaving",e.wait=0,$d(!1),te("\u{1F6FA} Tout est d\xE9charg\xE9, le pousse-pousse repart.")));else if(e.state==="leaving")Ro.rotation.y=-Math.PI/2,e.x-=e.speed*n,e.x<k_&&Yb();else if(e.state==="away"&&Oo.length){e.state="arriving",Ri.visible=!0,Ro.rotation.y=Math.PI/2,e.x=-16,of(Oo.shift());for(let i of Ut)i.position.x+=e.x-pi.x}else if(e.state==="arriving"){let i=Math.min(pi.x,e.x+e.speed*1.6*n);if(Math.abs(ae.z-pi.z)<.95&&ae.x>i-2.2&&ae.x<i+1.3)return;for(let s of Ut)s.position.x+=i-e.x;e.x=i,e.x>=pi.x&&(e.state="here",$d(!0),te("\u{1F6FA} Le pousse-pousse est l\xE0 : d\xE9charge-le."))}let t=e.state==="leaving"||e.state==="arriving";Ri.position.x=e.x,nm.forEach(i=>{i.userData.z?i.rotation.z=-e.x/.31:i.rotation.y=-e.x/.3}),Ro.userData.legs.forEach((i,s)=>{i.rotation.x=t?Math.sin(e.x*5+s*Math.PI)*.5:0})}var me={ctx:null,on:js.json("garbadrome-audio")||{sfx:!0,music:!0}};function u_(){if(me.ctx){Wo();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let n=me.ctx=new(window.AudioContext||window.webkitAudioContext);me.master=n.createGain(),me.master.gain.value=.9,me.master.connect(n.destination),me.sfx=n.createGain(),me.sfx.gain.value=me.on.sfx?.6:0,me.sfx.connect(me.master),me.music=n.createGain(),me.music.gain.value=me.on.music?.16:0,me.music.connect(me.master);let e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;me.noise=e;let i=(s,r,a)=>{let o=n.createBufferSource();o.buffer=e,o.loop=!0;let l=n.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let u=n.createGain();return u.gain.value=0,o.connect(l),l.connect(u),u.connect(me.sfx),o.start(),{g:u,f:l}};me.fry=i("highpass",2500,.7),me.rain=i("lowpass",1400,.4),me.crowd=i("bandpass",420,1.2),G3()}var h_=.42;function G3(){let n=me.piste=new Audio("assets/son/maquis.m4a");n.preload="auto",n.playsInline=!0,me.volMusique=h_,me.ctx.createMediaElementSource(n).connect(me.music),me.music.gain.value=0,me.music.gain.linearRampToValueAtTime(me.on.music?h_:0,me.ctx.currentTime+2),n.onended=()=>{me.souffle=!0,setTimeout(()=>{me.souffle=!1,Wo()},4e3)},n.onerror=()=>{me.secours||(me.secours=!0,me.volMusique=.16,me.music.gain.cancelScheduledValues(0),me.music.gain.value=me.on.music?.16:0,V3())}}function Wo(){var n;!me.ctx||document.hidden||(me.ctx.state!=="running"&&me.ctx.resume().catch(()=>{}),me.on.music&&!me.secours&&!me.souffle&&((n=me.piste)!=null&&n.paused)&&me.piste.play().catch(()=>{}))}["pointerup","touchend","click","keydown"].forEach(n=>addEventListener(n,Wo,!0));function Zb(n,e){var i;if(me.on[n]=e,js.setItem("garbadrome-audio",JSON.stringify(me.on)),!me.ctx)return;let t=(n==="sfx"?me.sfx:me.music).gain;t.cancelScheduledValues(0),t.value=e?n==="sfx"?.6:me.volMusique||.16:0,n==="music"&&(e?Wo():(i=me.piste)==null||i.pause())}function Ht(n,e,t,i="sine",s=.3,r=me.sfx,a=0){let o=me.ctx,l=o.createOscillator(),u=o.createGain();l.type=i,l.frequency.setValueAtTime(n,e),a&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*a),e+t),u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(s,e+.01),u.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u),u.connect(r),l.start(e),l.stop(e+t+.05)}function wi(n,e,t,i,s=me.sfx){let r=me.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=me.noise,o.type="bandpass",o.frequency.value=t,o.Q.value=1.5,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(1e-4,n+e),a.connect(o),o.connect(l),l.connect(s),a.start(n,Math.random()),a.stop(n+e+.05)}function Ye(n){if(!me.ctx||!me.on.sfx)return;let e=me.ctx.currentTime;n==="tap"&&Ht(660,e,.06,"triangle",.12),n==="pop"&&(Ht(520,e,.08,"sine",.15),Ht(780,e+.05,.08,"sine",.1)),n==="coin"&&(Ht(1320,e,.12,"triangle",.22),Ht(1760,e+.07,.22,"triangle",.2)),n==="wave"&&(Ht(880,e,.12,"sine",.22),Ht(1175,e+.1,.12,"sine",.22),Ht(1568,e+.2,.25,"sine",.2)),n==="bad"&&Ht(220,e,.25,"sawtooth",.12,me.sfx,.7),n==="level"&&[523,659,784,1047].forEach((t,i)=>Ht(t,e+i*.11,.3,"triangle",.22)),n==="step"&&wi(e,.08,1800,.25),n==="frotte"&&wi(e,.12,2600,.16),n==="balai"&&(wi(e,.22,3400,.22),wi(e+.1,.15,2200,.12)),n==="eau"&&(wi(e,.25,900,.22),Ht(420,e,.1,"sine",.06,me.sfx,1.8),Ht(620,e+.08,.09,"sine",.05,me.sfx,1.6)),n==="coupe"&&(wi(e,.04,2400,.3),Ht(190,e,.06,"triangle",.18,me.sfx,.6)),n==="hache"&&(wi(e,.06,900,.3),Ht(120,e,.1,"triangle",.25,me.sfx,.5)),n==="plouf"&&(wi(e,.55,5200,.24),wi(e,.25,1600,.16)),n==="secoue"&&[0,.13,.26,.4].forEach(t=>{wi(e+t,.07,3200,.16),Ht(1150+Math.random()*200,e+t,.06,"triangle",.05)}),n==="porte"&&(wi(e,.07,420,.4),Ht(95,e,.12,"sine",.35,me.sfx,.6)),n==="rire"&&[0,.16,.31,.45].forEach((t,i)=>Ht(300-i*22+Math.random()*40,e+t,.1,"triangle",.06,me.sfx,.85)),n==="fete"&&([523,659,784,1047,784,1047,1319].forEach((t,i)=>Ht(t,e+i*.12,.28,"triangle",.2)),[0,.12,.24,.36,.48,.6].forEach(t=>{wi(e+t,.06,5200,.16),Ht(150,e+t,.1,"sine",.3,me.sfx,.6)})),n==="honk"&&(Ht(415,e,.18,"square",.08),Ht(415,e+.25,.3,"square",.08))}function V3(){let n=me.ctx,e=108,t=60/e/4,i=[392,440,523,587,659,784,880],s=[0,-1,2,-1,4,3,-1,2,0,-1,2,4,5,-1,4,2,3,-1,2,-1,0,2,-1,1,0,-1,-1,2,4,-1,2,-1],r=[196,0,0,196,0,0,262,0,220,0,0,220,0,0,175,0],a=0,o=n.currentTime+.1;setInterval(()=>{for(;o<n.currentTime+.25;){let l=a%16,u=me.music;(l===0||l===6||l===10)&&Ht(70,o,.25,"sine",.7,u,.5),l%2===1&&wi(o,.05,6e3,l%4===3?.35:.18,u),[0,3,6,8,11,14].includes(l)&&Ht(1250,o,.07,"square",.06,u),[4,12].includes(l)&&Ht(180,o,.18,"sine",.45,u,.7),[7,15].includes(l)&&Ht(240,o,.12,"sine",.35,u,.8),r[l]&&Ht(r[l]/2,o,t*2.5,"triangle",.35,u);let h=s[a%32];h>=0&&a%64>=16&&Ht(i[h]*2,o,.22,"sine",.12,u),a++,o+=t}},60)}function W3(){if(!me.ctx)return;let n=ot&&ot.mode==="fry"&&c.gas>=Mo&&c.potOil>=oc,e=Math.hypot(ae.x+2.9,ae.z-.6),t=n?Math.max(0,.5-e*.06)*(.7+Math.random()*.6):0;me.fry.g.gain.value+=(t-me.fry.g.gain.value)*.2,me.rain.g.gain.value+=(mi.rain*(ig(ae.x,ae.z)?.4:.28)-me.rain.g.gain.value)*.05;let i=it.filter(s=>s.mode==="wait").length;me.crowd.g.gain.value+=(Math.min(.3,i*.05)-me.crowd.g.gain.value)*.05,me.crowd.f.frequency.value=380+Math.sin(performance.now()/700)*80}var xf="garbadrome-save-v1",sg="garbadrome-save-secours",d_=n=>n&&n.day>=1&&Array.isArray(n.up)&&Array.isArray(n.binFish)&&n.zones&&n.kg?n:null,q3=()=>d_(js.json(xf))||d_(js.json(sg)),rg=!1,f_=0;function $3(){rg=!0,js.removeItem(xf),js.removeItem(sg)}var ag=()=>!rg&&le("start").style.display==="none";function X3(n){ag()&&(f_+=n)>15&&(f_=0,Rr())}var Jb=()=>{ag()&&xn("sauvegarde",Rr)};document.addEventListener("visibilitychange",()=>{document.hidden&&Jb()});addEventListener("pagehide",()=>{document.hidden||Jb()});addEventListener("storage",n=>{n.key===xf&&document.hidden&&ag()&&(rg=!0,location.reload())});function Rr(){var r;let n=[...fs>0?Ks:[],...Oo.flat()].map(a=>({name:a.name,qty:a.qty,m:0})),e=(r=c.carrying)==null?void 0:r.userData,t={v:2,jour:{min:Math.round(c.min),ouvert:c.open,commence:c.dayStarted,tuto:pe.i,recette:c.recette,achatsJour:c.achatsJour||0,served:c.served+on.filter(a=>a.arrived).length,angry:c.angry,complaints:c.complaints,stolenFish:c.stolenFish,stolenCubes:c.stolenCubes,caught:c.caught,critiqueVue:!!c.critiqueVue,cash:c.cash,waveIn:c.waveIn,lostWave:c.lostWave,depanne:c.depanne,waveLog:c.waveLog},hier:c.hier,day:c.day,level:c.level,money:c.money,epargne:c.epargne,poche:c.poche,fidelity:c.fidelity,up:Object.keys(c.up),kg:c.kg,cubes:c.cubes,mayoSachets:c.mayoSachets,gas:c.gas,potOil:c.potOil,waterSachets:c.waterSachets,bottles:c.bottles,eggs:c.eggs||0,binFish:Lt,tray:(e==null?void 0:e.kind)==="fish"&&e.lot?[...Zt,...e.lot]:Zt,cleanPlates:Rn,thonLeft:Ln,thonNuits:_c,ordures:c.ordures,emp:Object.fromEntries(Object.entries(c.emp).filter(([,a])=>a).map(([a,o])=>[a,{nom:o.name}])),eau:[An.userData.eau.sale.value,hs.userData.eau.sale.value],zones:Object.fromEntries(Object.entries(Pn).map(([a,o])=>[a,o.items.filter(Boolean).map(l=>({name:l.userData.name,qty:l.userData.qty,n:l.userData.nuits||void 0}))])),rue:[...Ut,...Ns,c.carrying].filter(a=>a&&Gi[a.userData.name]).map(a=>({name:a.userData.name,qty:a.userData.qty,m:+a.userData.mouille.toFixed(2),n:a.userData.nuits||void 0})).concat(n),garnis:c.garnis,apprentice:ot?{speed:ot.speed,name:ot.name}:null,tutoDone:pe.done,lecons:pe.vues,resto:Ls},i=JSON.stringify(t),s=js.setItem(xf,i);c.dayStarted||js.setItem(sg,i),!s&&!Rr.dit&&(Rr.dit=!0,is("memoire-pleine","Partie non gard\xE9e"),te("\u26A0\uFE0F Ton navigateur ne garde pas ta partie. Ouvre le jeu dans Chrome ou Safari, sans navigation priv\xE9e.",8))}function Kb(n,e,t,i=0){let s=Pn[n],r=s.items.indexOf(null);if(r<0)return;let a=sm(e,s.slots[r],t);Ut.delete(a),a.userData.nuits=i,a.position.copy(s.slots[r]).add(new L(0,a.userData.h/2,0)),s.items[r]=a,Tr.set(a,{zone:n,i:r}),c.stock[e]=(c.stock[e]||0)+1}function Qb(n){var e;if(!n.v){for(let i of["poisson"])n.zones[i]=(n.zones[i]||[]).flatMap(s=>{let r=Math.ceil(s.qty*10/xc),a=[];for(;r>0;)a.push({...s,qty:Math.min(4,r)}),r-=4;return a}).slice(0,2);(n.rue||[]).forEach(i=>{i.name==="Thon"&&(i.qty=4)}),n.thonLeft=Math.min(xc,n.thonLeft),n.gas=Math.min(2*df,n.gas);let t=Math.max(0,n.potOil-ds);n.potOil-=t,n.kg.Huile+=t}for(let t of Ut)Z.remove(t),oe.splice(oe.findIndex(i=>i.obj===t),1);Ut.clear(),Yb();for(let t of Object.values(Pn))t.items.forEach((i,s)=>{i&&(Z.remove(i),Tr.delete(i),t.items[s]=null,oe.splice(oe.findIndex(r=>r.obj===i),1))});n.up.forEach(t=>Xm(t)),Object.assign(c,{day:n.day,level:n.level,money:Math.max(0,n.money||0),epargne:Math.max(0,n.epargne||0),poche:n.poche,fidelity:n.fidelity,kg:n.kg,cubes:n.cubes,mayoSachets:n.mayoSachets,gas:n.gas,potOil:n.potOil,waterSachets:n.waterSachets,bottles:n.bottles,eggs:n.eggs,hier:n.hier||0}),Lt.forEach((t,i)=>{t.length=0,t.push(...n.binFish[i])}),Zt.length=0,Zt.push(...n.tray),Rn=Math.min(n.cleanPlates,K0()),Ln=n.thonLeft,_c=n.thonNuits||0,c.trempe=K0()-Rn,c.ordures=n.ordures||0,Cc(),[An,hs].forEach((t,i)=>{var s;t.userData.eau.sale.value=((s=n.eau)==null?void 0:s[i])||0});for(let[t,i]of Object.entries(n.emp||{}))qm(t,i.nom);for(let t in c.stock)c.stock[t]=0;for(let[t,i]of Object.entries(n.zones))i.forEach(s=>Kb(t,s.name,s.qty,s.n));for(let t in c.kg){let i=Object.values(Pn).flatMap(s=>s.items).filter(s=>s&&s.userData.name===t).reduce((s,r)=>s+r.userData.qty,0);c.kg[t]=Math.max(c.kg[t],i)}!n.apprentice&&ot?(Z.remove(ot.body,ot.lame,ot.louche),ot=null,tc=20):n.apprentice&&ot&&(ot.speed=n.apprentice.speed,ot.name=n.apprentice.name),pe.done=n.tutoDone||n.day>1,pe.vues=n.lecons||[],c.garnis=n.garnis??3,c.min=zi,(e=n.rue)!=null&&e.length&&(qi.state="here",qi.x=pi.x,Ri.visible=!0,Ri.position.x=pi.x,$d(!0),of(n.rue),[...Ut].forEach((t,i)=>{let s=n.rue[i];s&&(t.userData.mouille=s.m||0,t.userData.nuits=s.n||0,t.userData.mouille>=1&&(t.userData.gate=!0),t.userData.mouille&&qd(t))})),Sm(n.resto),Y3(n.jour),It(),ko(),Et()}function Y3(n){if(n){for(let e of["recette","achatsJour","served","angry","complaints","stolenFish","stolenCubes","caught","critiqueVue","cash","waveIn","lostWave","depanne"])n[e]!==void 0&&(c[e]=n[e]);if(c.waveLog=n.waveLog||[],c.min=Math.max(zi,n.min||zi),c.dayStarted=!!n.commence,c.open=!!n.ouvert,Os.material=c.open?pc.open:pc.closed,bo=4,le("heure").textContent=Js(c.min),le("jourBarre").style.width=`${Math.max(0,Math.min(1,(c.min-zi)/(Zl-zi)))*100}%`,!pe.done){let e=Math.min(vf.length-1,n.tuto||0);yf(),pe.i=e}}}var pe={done:!1,i:0,el:null},tt=(n,e=0)=>{let t=new L;return n.getWorldPosition(t),t.y+=e,t},Wt=()=>{var n;return(n=c.carrying)==null?void 0:n.userData},eM=n=>[...Ut,...Ns].find(e=>e.userData.name===n);function p_(){var t,i;if(((t=Wt())==null?void 0:t.kind)==="dirty"||c.trempe>0)return{p:tt(An,.1),t:((i=Wt())==null?void 0:i.kind)==="dirty"?"Poser \xE0 tremper":"Laver"};let n=gi.filter(s=>s.dirtyPlates.length).sort((s,r)=>Math.abs(s.x-ae.x)-Math.abs(r.x-ae.x))[0];if(n)return{p:tt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"};let e=Td[0];return e?{p:tt(e.g||e,.1),t:"Reprendre"}:null}function Pd(){let n=jn(wn)&&!wn.followers?wn:pe.client;if((!n||!it.includes(n)||n.mode!=="wait")&&(n=pe.client=it.filter(i=>i.mode==="wait"&&!i.followers).sort((i,s)=>i.patience-s.patience)[0]),!n){let i=it.find(s=>s.body.visible);return i?{p:tt(i.body,1.95),t:"Il arrive"}:null}let e=n.order,t=Wt();return!t||!["plate","sachet"].includes(t.kind)?e.eatIn?{p:tt(pa,.18),t:"Assiette"}:{p:tt(Kd,.08),t:"Sachet"}:!t.fish&&n.handFish?{p:tt(n.body,1.95),t:"Prends son poisson"}:t.fish?t.att<e.att?{p:tt(fa,.3),t:`Atti\xE9k\xE9 ${e.att} F`}:e.garni&&!t.garni?{p:tt(wc,.12),t:"Oignon-tomate"}:t.cube<e.cube?{p:tt(Fo,.08),t:"Cube"}:t.mayo<e.mayo?{p:tt(Qd,.1),t:"Mayo"}:(t.water||0)<(e.water||0)?{p:tt(Ps,.3),t:"Eau"}:t.oil?t.kind==="sachet"&&!t.tied?{p:tt(Eo,.08),t:"Attacher"}:{p:tt(n.body,1.95),t:"Donne-lui"}:{p:tt(Ds,.36),t:"Huile du poisson"}:{p:tt(ri[vn.indexOf(e.fish)],.24),t:`Poisson \xE0 ${e.fish} F`}}var Fn=(...n)=>!c.carrying||n.includes(Wt().kind),Qs="Pose d'abord ce que tu tiens.",tM=(n,e)=>n.slice().sort((t,i)=>e(t).distanceTo(Ze.position)-e(i).distanceTo(Ze.position))[0],j3=()=>Cr.find(n=>n.visible&&n.parent===Z&&n.userData.level<.99),Z3=()=>Io.slice().sort((n,e)=>n.userData.level-e.userData.level)[0],J3=()=>Io.slice().sort((n,e)=>e.userData.level-n.userData.level)[0],Co=(n,e)=>()=>De.app===n?e?e():"#phoneX":`[data-go="${De.app==="home"?n:"home"}"]`,vf=[{fait:()=>pe.i0.pas<1.4?"Glisse ton pouce \xE0 gauche pour marcher.":"Glisse \xE0 droite pour regarder autour de toi.",main:()=>pe.i0.pas<1.4?"marche":"regarde",done:()=>pe.i0.pas>=1.4&&pe.i0.tour>=1.1},{fait:"Prends le carton de thon sur la charrette.",cible:()=>{let n=eM("Thon");return n&&{p:tt(n,.22),t:"Thon"}},main:()=>"tape",done:()=>{var n;return((n=Wt())==null?void 0:n.name)==="Thon"||Pn.poisson.items.some(Boolean)||Ln>0}},{fait:()=>{var n;return(n=Wt())!=null&&n.kind?"Finis ce que tu tiens.":c.carrying?"Pose-le \xE0 sa place.":`Range tous les sacs, encore ${Ut.size+Ns.size}.`},cible:()=>{var t;let n=(t=Wt())==null?void 0:t.name;if(c.carrying&&!Wt().kind){let i=Pn[n==="Thon"?"poisson":n==="Huile"||n==="Gaz"?"huile":"comptoir"].box;return{p:new L(i[0],Math.min(1.05,i[1]+i[4]/2),i[2]),t:"Pose ici"}}let e=[...Ut,...Ns].sort((i,s)=>tt(i).distanceTo(Ze.position)-tt(s).distanceTo(Ze.position))[0];return e&&{p:tt(e,.22),t:e.userData.name}},main:()=>"tape",done:()=>!c.carrying&&(Ut.size+Ns.size===0||Ut.size===0&&!Pn.comptoir.items.includes(null))},{fait:"Va \xE0 la planche et tape pour donner les coups de couteau.",cible:()=>({p:tt(Jd,.1),t:"Planche"}),main:()=>"tape",done:()=>(c.tut.coupe||0)>=1},{fait:()=>Fn()?"Baisse les yeux et balaie la salet\xE9.":Qs,cible:()=>{let n=tM(Wi,e=>tt(e));return Fn()&&n&&{p:tt(n,.05),t:"Balayer"}},main:()=>"tape",done:()=>c.tut.balaye&&!xt},{fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="ordures"?"Jette le sac dans le grand bac vert de la rue.":Fn()?c.pelle?"Vide la pelle dans la poubelle.":"La poubelle est pleine, sors le sac.":Qs},cible:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="ordures"?{p:tt(sf,.7),t:"Grand bac"}:Fn()?{p:tt(nf,.42),t:c.pelle?"Vider la pelle":"Sortir le sac"}:null},done:()=>c.tut.sac},{fait:()=>{var n;return Fn("carafe")?((n=Wt())==null?void 0:n.kind)!=="carafe"?"Prends la carafe vide sur la table.":Wt().level<.99?"Remplis-la \xE0 la barrique bleue, au fond.":"Repose-la sur sa table.":Qs},cible:()=>{if(!Fn("carafe"))return null;let n=Wt();if(!n){let e=j3();return e&&{p:tt(e,.16),t:"Carafe"}}return n.level<.99?{p:tt(J3(),.5),t:"Barrique"}:{p:n.home.clone().add(new L(0,.1,0)),t:"Poser ici"}},done:()=>{var n;return c.tut.carafe&&((n=Wt())==null?void 0:n.kind)!=="carafe"}},{fait:()=>{var n;return Fn("seau")?((n=Wt())==null?void 0:n.kind)==="seau"?"Verse le seau dans une barrique, au fond.":"Remplis le seau au robinet, \xE0 droite de l'entr\xE9e.":Qs},cible:()=>{var n;return Fn("seau")?((n=Wt())==null?void 0:n.kind)==="seau"?{p:tt(Z3(),.5),t:"Verser"}:{p:tt(Ho,.86),t:"Robinet"}:null},done:()=>c.tut.barrique},{fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="fish"?"Mets-le dans le bac de son prix.":Zt.length?"Prends un morceau dans la passoire.":`Regarde ${(ot==null?void 0:ot.name)||"Bakary"} d\xE9couper et griller.`},cible:()=>{let n=Wt();if((n==null?void 0:n.kind)==="fish"){let e=ps(n.size);return{p:tt(ri[e],.24),t:`Bac \xE0 ${vn[e]} F`}}return Zt.length?{p:tt(er,.14),t:"Passoire"}:ot&&{p:tt(ot.body,1.95),t:ot.name}},done:()=>c.tut.binned>=2},{fait:"Ouvre le t\xE9l\xE9phone, touche Stock, puis la croix rouge pour le ranger.",bouton:()=>"phoneBtn",tel:Co("stock"),done:()=>c.tut.stock&&!De.open},{fait:"Touche le bouton rouge, ou la pancarte de l'entr\xE9e.",bouton:()=>"stateBox",cible:()=>({p:tt(Os,.25),t:"Ouvrir"}),done:()=>c.open||c.served>0},{fait:"Le ticket en haut montre la commande du client. Suis le rep\xE8re.",cible:Pd,done:()=>c.served>=1},{fait:()=>p_()?"D\xE9barrasse la table, pose \xE0 tremper, puis frotte et rince.":it.some(n=>["eat","toTable"].includes(n.mode))?"Laisse le client finir de manger.":"Sers le prochain, il mange sur place.",cible:()=>p_()||(it.some(n=>n.mode==="wait")?Pd():null),done:()=>c.tut.washed>=1},{fait:()=>{var n;return Fn("dirty")?(n=q0())!=null&&n.dirtyPlates.length?"D\xE9barrasse d'abord l'assiette.":"Passe le chiffon sur la table.":Qs},cible:()=>{let n=q0();return!n||!Fn("dirty")?null:n.dirtyPlates.length?{p:tt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"}:Wt()?{p:tt(An,.1),t:"Poser \xE0 tremper"}:{p:new L(n.x,.8,-2.75),t:"Essuyer"}},done:()=>!xt&&(c.tut.essuye||!q0())},{fait:()=>c.open?"Sers encore ! Quand tu es pr\xEAt, ferme la boutique.":it.length?"Sers les derniers clients.":"Ouvre le t\xE9l\xE9phone, puis Comptes, et va dormir.",bouton:()=>c.open?c.min>1020?"stateBox":"":it.length?"":"phoneBtn",tel:Co("accounts",()=>"[data-sleep]"),cible:()=>!c.open&&it.length?Pd():null,done:()=>c.day>=2}],m_=(n,e,t)=>({id:t,mot:n,si:e,encore:200,fait:"Ouvre le t\xE9l\xE9phone, puis March\xE9 : ajoute ce qu'il faut et commande.",bouton:()=>"phoneBtn",tel:Co("market",()=>Object.values(dn).some(Boolean)?"[data-buy]":`[data-add="${t==="gaz"?"Gaz":og()||"Thon"}"]`),done:()=>fs>0||!e()}),nM=n=>{var e;return fs>0&&Ks.some(t=>t.name===n)||Oo.flat().some(t=>t.name===n)||!!eM(n)||((e=c.carrying)==null?void 0:e.userData.name)===n},og=()=>fs>0||Ut.size||Ns.size||qi.state==="arriving"||Oo.length?"":["Atti\xE9k\xE9","Oignons","Tomates","Piment","Huile"].find(n=>c.kg[n]<{Atti\u00E9k\u00E9:.8,Oignons:.2,Tomates:.2,Piment:.05,Huile:.1}[n])||(Ln<=0&&!Pn.poisson.items.some(Boolean)?"Thon":""),K3=[{id:"ouvrir",dit:()=>Zs.COACH[10],encore:60,si:()=>pe.ferme>(c.day===1?8:35),fait:"Personne ne vient tant que c'est ferm\xE9 : touche le bouton rouge, ou la pancarte.",bouton:()=>"stateBox",cible:()=>({p:tt(Os,.25),t:"Ouvrir"}),done:()=>c.open},{id:"dormir",dit:()=>Zs.COACH[14],encore:70,si:()=>!c.open&&c.dayStarted&&!it.length&&c.min>=1140,fait:"Touche le t\xE9l\xE9phone, puis Comptes, puis \xAB Aller dormir \xBB.",bouton:()=>"phoneBtn",tel:Co("accounts",()=>"[data-sleep]"),done:()=>!c.dayStarted||c.open},{id:"passoire",dit:()=>Zs.COACH[8],encore:90,si:()=>(ot==null?void 0:ot.mode)==="toTray"&&Zt.length+ot.carry>Od,fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="fish"?"Mets-le dans le bac de ton choix.":Fn()?`La passoire est pleine, ${(ot==null?void 0:ot.name)||"Bakary"} attend. Range le poisson dans les bacs.`:Qs},cible:()=>{let n=Wt();if((n==null?void 0:n.kind)==="fish"){let e=ps(n.size);return Lt[e].length>=Us&&(e=[e+1,e-1,0,1,2,3,4].find(t=>Lt[t]&&Lt[t].length<Us)??e),{p:tt(ri[e],.24),t:`Bac \xE0 ${vn[e]} F`}}return Fn()?{p:tt(er,.14),t:"Passoire"}:null},done:()=>!c.carrying&&Zt.length<=Od-4},{id:"ranger",dit:()=>Zs.COACH[1],encore:120,si:()=>qi.state==="here"&&Ut.size>0&&!c.carrying&&pe.charrette>8,fait:()=>c.carrying&&!Wt().kind?"Pose-le \xE0 sa place.":Fn()?`Prends les sacs sur le pousse-pousse, encore ${Ut.size}.`:Qs,cible:()=>{if(c.carrying)return null;let n=tM([...Ut],e=>tt(e));return n&&{p:tt(n,.22),t:n.userData.name}},done:()=>!Ut.size&&!c.carrying},{id:"voleur",dit:()=>"Attention, voleur de cube !",si:()=>it.some(n=>!n.caught&&(n.mode==="steal"||n.stoleT>0)),fait:"Il vole quand tu lui tournes le dos. Suis la fl\xE8che, vise-le et touche \xAB Rends le cube ! \xBB.",done:()=>!it.some(n=>!n.caught&&(n.mode==="steal"||n.stoleT>0))},{id:"tricheur",dit:()=>"Celui-l\xE0 s'est servi seul. Ouvre l'\u0153il !",si:()=>it.some(n=>n.mode==="wait"&&n.handFish&&!n.accused),fait:"S'il a pris dans un bac plus cher que le prix qu'il dit, vise-le les mains vides et touche \xAB Tu as pris plus cher que \xE7a ! \xBB.",done:()=>!it.some(n=>n.mode==="wait"&&n.handFish&&!n.accused)},{id:"wave",mot:10,encore:200,si:()=>on.length>0,fait:()=>on.some(Ar)?"Rien re\xE7u : touche \xAB Chasser \xBB, ou touche le client.":on.some(n=>n.arrived)?"L'argent est arriv\xE9, laisse-le partir.":"Regarde dans Wave si l'argent arrive. Apr\xE8s 10 secondes sans rien, chasse-le.",bouton:()=>"phoneBtn",tel:Co("wave",()=>on.some(Ar)?"[data-chasse]":on.some(n=>n.arrived)?"[data-ok]":""),done:()=>!on.length},{id:"huile",mot:6,encore:150,si:()=>c.potOil<.45&&c.kg.Huile>.3,fait:()=>Fn()?"Vise le faitout et remplis-le.":Qs,cible:()=>Fn()?{p:tt(Ds,.36),t:"Remplir"}:null,done:()=>c.potOil>.7},{id:"bassines",mot:7,si:()=>ac(),fait:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="seau"?"Verse le seau dans la bassine.":Fn()?"Remplis le seau au robinet.":Qs},cible:()=>{var n;return((n=Wt())==null?void 0:n.kind)==="seau"?{p:tt(An,.1),t:"Verser"}:Fn()?{p:tt(Ho,.86),t:"Robinet"}:null},done:()=>!ac()},{id:"garni",mot:11,encore:200,si:()=>c.garnis<=0&&!ec().length,fait:"Va \xE0 la planche et coupe oignon et tomate.",cible:()=>({p:tt(Jd,.1),t:"Planche"}),done:()=>c.garnis>0},{id:"depannage",dit:()=>"Plus d'argent ? On ne laisse pas un voisin.",encore:120,si:()=>Vd(),fait:"Ouvre le t\xE9l\xE9phone, puis March\xE9 : touche \xAB Panier gratuit \xBB.",bouton:()=>"phoneBtn",tel:Co("market",()=>"[data-depanne]"),done:()=>!Vd()},m_(9,()=>c.gas<1&&!nM("Gaz"),"gaz"),m_(8,()=>!!og(),"marche")];pe.vues=[];pe.pause=6;pe.horloge=pe.ferme=pe.charrette=0;pe.revu={};var Q3=n=>(n.encore?!(pe.revu[n.id]>pe.horloge):!pe.vues.includes(n.id))&&n.si();function iM(){let n=it.find(t=>!t.caught&&(t.mode==="steal"||t.stoleT>0&&t.mode==="wait"));if(n)return{p:tt(n.body,1.95),t:"Attrape-le !"};let e=on.find(Ar);return e?{p:tt(e.c.body,1.95),t:"Pas pay\xE9 : chasse-le"}:null}function g_(){var i;let n=iM();if(n)return n;if((i=Wt())!=null&&i.gate)return{p:tt(sf,.7),t:"Jeter ici"};if(c.level<=3&&jn(wn)&&(Im()||!c.carrying&&c.level===1))return Pd();let e=Wt(),t=e&&!e.kind&&!e.gate&&Gi[e.name]&&Pn[Gi[e.name].zone];return t?t.items.includes(null)?{p:new L(t.box[0],Math.min(1.05,t.box[1]+t.box[4]/2),t.box[2]),t:"Pose ici"}:e.name==="Huile"&&c.potOil<ds-.05?{p:tt(Ds,.36),t:"Verse ici"}:null:null}var Po=()=>pe.done?pe.lecon:vf[pe.i],q0=()=>gi.filter(n=>n.enabled&&n.dirty).sort((n,e)=>Math.abs(n.x-ae.x)-Math.abs(e.x-ae.x))[0],sM=()=>{let n=Po().fait;return typeof n=="function"?n():n},Mr=new ce(new _l(.3,.38,36).rotateX(-Math.PI/2),new Ei({color:16777215,transparent:!0,opacity:.7,depthWrite:!1}));Mr.visible=!1;Mr.renderOrder=3;Z.add(Mr);function yf(){pe.i=0,pe.done=!1,pe.client=null,pe.el=le("tuto"),pe.i0={pas:0,tour:0,x:ae.x,z:ae.z,yaw:ae.yaw},Object.assign(c.tut,{balaye:0,sac:0,carafe:0,barrique:0,essuye:0,stock:0}),Wi.length||(ha(.7,2.75),ha(.2,3.1)),c.ordures<5&&(c.ordures=5,Cc());let n=Cr.find(e=>e.visible&&e.parent===Z);n&&(n.userData.level=0,Pc(n)),setTimeout(uc,700)}function eR(){let n=le("tuto");n.style.display="none",n.classList.remove("arrive"),le("guide").style.display="none",le("main1").className="",Mr.visible=!1,document.body.classList.remove("tuto"),document.querySelectorAll(".appel").forEach(e=>e.classList.remove("appel"))}function uc(){var e,t;if(pe.el||=le("tuto"),!Po()){eR();return}let n=le("tuto");document.body.classList.add("tuto"),n.style.display="flex",n.classList.remove("arrive","petit"),n.offsetWidth,n.classList.add("arrive"),pe.texte=sM(),pe.t=0,n.innerHTML=`<img class="tete" src="${ym(ii.coach)}" alt="Le vieux Issa"><div class="t"><b>${pe.done?((t=(e=Po()).dit)==null?void 0:t.call(e))||Zs.LECON[Po().mot]:Zs.COACH[pe.i]}</b><span>${pe.texte}</span>${pe.done?"":`<div class="pts">${vf.map((i,s)=>`<i class="${s<=pe.i?"on":""}"></i>`).join("")}</div>`}</div><button id="tutoSkip">${pe.done?"Compris":"Passer"}</button>`,le("tutoSkip").onpointerdown=i=>{var s;i.stopPropagation(),(s=pe.lecon)!=null&&s.encore&&(pe.revu[pe.lecon.id]=pe.horloge+pe.lecon.encore*2),pe.lecon=null,pe.pause=12,pe.done=!0,uc()}}function tR(n=.016){var p,d,x,f,y;if(le("start").style.display==="none"&&(pe.horloge+=n,pe.ferme=!c.open&&!it.length&&c.min<1140?pe.ferme+n:0,pe.charrette=qi.state==="here"&&Ut.size?pe.charrette+n:0),pe.done&&!pe.lecon){if(le("start").style.display!=="none"||(x_(xt||oi.on||De.open?null:g_()),(pe.pause-=n)>0))return;pe.pause=1;let m=K3.find(Q3);if(!m)return;pe.lecon=m,m.encore?pe.revu[m.id]=pe.horloge+m.encore:pe.vues.push(m.id),uc();return}if(!pe.el||!Po())return;let e=Po(),t=pe.i0||={pas:0,tour:0,x:ae.x,z:ae.z,yaw:ae.yaw};if(pe.t=(pe.t||0)+n,pe.lecon&&(pe.t>1.2&&e.done()||pe.t>60&&!De.open)){pe.lecon=null,pe.pause=10,uc();return}if(t.pas+=Math.hypot(ae.x-t.x,ae.z-t.z),t.tour+=Math.abs(ae.yaw-t.yaw),t.x=ae.x,t.z=ae.z,t.yaw=ae.yaw,!pe.done&&pe.t>1.2&&e.done()){pe.i++,Ye("level"),Ob(14),pe.i>=vf.length&&(pe.done=!0,pe.pause=20,te("\u{1F393} Tu connais le m\xE9tier. \xC0 toi de faire grandir la maison !",4)),uc();return}pe.t>4.5&&le("tuto").classList.add("petit");let i=sM();if(i!==pe.texte){pe.texte=i;let m=le("tuto").querySelector(".t span");m&&(m.textContent=i)}let s=xt||oi.on||De.open,r=!s&&((p=e.bouton)==null?void 0:p.call(e)),a=De.open&&((d=e.tel)==null?void 0:d.call(e)),o=a?document.querySelector(`#phone ${a}`):r?le(r):null;document.querySelectorAll(".appel").forEach(m=>{m!==o&&m.classList.remove("appel")}),o==null||o.classList.add("appel");let l=!s&&(pe.done&&iM()||((x=e.cible)==null?void 0:x.call(e))||pe.done&&g_()),u=le("main1"),h=le("act").style.display!=="none";u.className=s?"":((f=e.main)==null?void 0:f.call(e))==="tape"?h&&Xn?"tape":"":((y=e.main)==null?void 0:y.call(e))||"",x_(l)}function x_(n){let e=le("guide");if(!n){e.style.display!=="none"&&(e.style.display="none"),Mr.visible=!1;return}let t=En.w,i=En.h;Mr.visible=Math.hypot(n.p.x-ae.x,n.p.z-ae.z)>1.7,Mr.position.set(n.p.x,.02,n.p.z),Mr.scale.setScalar(1+Math.sin(performance.now()/220)*.12),Vt.copy(n.p).project(Ze);let s=Vt.z>1,r=s?-Vt.x:Vt.x,a=s?-Vt.y:Vt.y,o=s||Math.abs(r)>.94||a>.72||a<-.86;if(e.style.display="block",e.classList.toggle("bord",o),e.querySelector("b").textContent=o?"":n.t,o){let l=Math.atan2(r*t,a*i),u=Math.min((t/2-46)/Math.max(.001,Math.abs(Math.sin(l))),(i/2-84)/Math.max(.001,Math.abs(Math.cos(l))));e.style.left=`${t/2+Math.sin(l)*u}px`,e.style.top=`${i/2-Math.cos(l)*u}px`,e.style.setProperty("--a",`${l*180/Math.PI+180}deg`)}else{e.style.left=`${(r+1)/2*t}px`;let l=le("tuto").getBoundingClientRect(),u=(r+1)/2*t,h=(1-a)/2*i;l.width&&u>l.left-20&&u<l.right+20&&(h=Math.min(h,l.top-18)),e.style.top=`${h}px`}}var nR=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function iR(){let n=q3(),e=le("start");e.style.display="flex";let t=()=>{var a;return`<div class="cote"><h1><span>${n?nR(n.resto||"Garba chez ISSA"):"Abidjan, 2026"}</span>Garbadrome Simulator</h1>
      ${n?`<button class="mb hi" data-cont>Continuer<small>Jour ${n.day}${(a=n.jour)!=null&&a.commence?`, ${Js(n.jour.min)}`:""}, niveau ${n.level}, ${mt(Math.max(0,n.money))} en caisse</small></button>`:""}
      <button class="mb ${n?"":"hi"}" data-new>${n?"Nouvelle partie":"Jouer"}</button>
      ${zv()?'<button class="mb" data-installer>Installer sur le t\xE9l\xE9phone<small>Une ic\xF4ne, et \xE7a marche sans r\xE9seau</small></button>':""}
      <button class="mb" data-set>R\xE9glages</button>${Gv()}</div>`},i=()=>`<div class="cote"><h1>R\xE9glages</h1>
      <button class="mb" data-tog="sfx">Sons <b>${me.on.sfx?"activ\xE9s":"coup\xE9s"}</b></button>
      <button class="mb" data-tog="music">Musique <b>${me.on.music?"activ\xE9e":"coup\xE9e"}</b></button>
      <button class="mb" data-back>Retour</button><p class="aide">L'argent du jeu n'est pas du vrai argent : on ne peut pas le retirer.</p></div>`,s=()=>`<div class="cote"><label for="restoIn">Le nom de ton garbadrome ?</label>
      <input id="restoIn" maxlength="24" placeholder="Garba chez ISSA" autocomplete="off">
      <div class="sugs">${["Garba chez ISSA","Le Garba du Carrefour","Chez Tantie Awa","Garba 2000"].map(a=>`<span data-sug="${a}">${a}</span>`).join("")}</div>
      <button class="mb hi" data-go>Ouvrir mon garbadrome</button>
      <button class="mb" data-back>Retour</button></div>`,r=a=>{var u,h,p,d,x;e.innerHTML=a,e.querySelectorAll("button").forEach(f=>f.addEventListener("pointerenter",()=>e.querySelectorAll("button").forEach(y=>y.classList.toggle("sel",y===f)))),(u=e.querySelector("[data-installer]"))==null||u.addEventListener("click",()=>Hv()),(h=e.querySelector("[data-cont]"))==null||h.addEventListener("pointerdown",f=>{f.stopPropagation(),u_(),$h($0),is("continue","Partie reprise"),Qb(n),e.style.display="none",te(`Jour ${c.day}, ${Js(c.min)} \u2600\uFE0F Bon retour, patron !`,3)});let o=e.querySelector("[data-new]");o==null||o.addEventListener("pointerdown",f=>{if(f.stopPropagation(),n&&!o.dataset.sure){o.dataset.sure=1,o.textContent="S\xFBr ? Ta partie sera effac\xE9e";return}u_(),$h($0),r(s())});let l=e.querySelector("#restoIn");if(l){matchMedia("(pointer: coarse)").matches||l.focus(),e.querySelectorAll("[data-sug]").forEach(y=>y.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation(),l.value=y.dataset.sug}));let f=y=>{y==null||y.stopPropagation(),l.value.trim()||(l.value=l.placeholder||"Garba chez ISSA"),Sm(l.value),l.blur(),e.style.display="none",Et(),yf(),Rr(),$h($0),is("partie","Partie lanc\xE9e"),te(`\u{1F389} Bienvenue chez \xAB ${Ls} \xBB !`,3)};e.querySelector("[data-go]").addEventListener("pointerdown",f),l.addEventListener("keydown",y=>{y.stopPropagation(),y.key==="Enter"&&f(y)}),l.addEventListener("pointerdown",y=>y.stopPropagation())}(p=e.querySelector("[data-set]"))==null||p.addEventListener("pointerdown",f=>{f.stopPropagation(),r(i())}),(d=e.querySelector("[data-back]"))==null||d.addEventListener("pointerdown",f=>{f.stopPropagation(),r(t())}),e.querySelectorAll("[data-tog]").forEach(f=>f.addEventListener("pointerdown",y=>{y.stopPropagation(),Zb(f.dataset.tog,!me.on[f.dataset.tog]),r(i())})),(x=e.querySelector("button"))==null||x.classList.add("sel")};r(t()),kv(()=>{e.style.display!=="none"&&e.querySelector("[data-set]")&&r(t())})}var $0=()=>{var n,e;(e=(n=navigator.storage)==null?void 0:n.persist)==null||e.call(n).catch(()=>{}),Wo(),n0()};document.addEventListener("visibilitychange",()=>{var n,e;document.hidden?((n=me.ctx)==null||n.suspend(),(e=me.piste)==null||e.pause()):Wo()});var sR=new Al,v_=0,y_=(Kr?[1,.85,.75]:[1.6,1.35,1.15,1]).filter((n,e)=>e===0||n<window.devicePixelRatio),__=0,rc=0,X0=0,_d=0;{let n=new ti;Z.updateMatrixWorld(!0),Z.traverse(e=>{!e.isMesh||e.isSkinnedMesh||e.isInstancedMesh||!e.castShadow||(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),n.copy(e.geometry.boundingSphere).applyMatrix4(e.matrixWorld),n.radius<.085&&(e.castShadow=!1))})}function rR(n){rc++,(rc<4||rc%3===0)&&(tn.shadowMap.needsUpdate=!0),!(n>.25||document.hidden||rc<300)&&(_d+=n,n>1/34&&(X0+=n),_d>4&&(X0>_d*.6&&__<y_.length-1&&tn.setPixelRatio(Math.min(window.devicePixelRatio,y_[++__])),_d=X0=0))}var _o=null,Y0=window.__fautes={};function xn(n,e,...t){try{e(...t)}catch(i){if(Y0[n]||(Y0[n]=0,console.error(`panne ${n}`,i),is(`panne-${n}`,`Panne : ${n}`)),Y0[n]++,n==="clients"&&_o&&_o.mode!=="leave")try{No(_o)}catch{it.splice(it.indexOf(_o),1),Z.remove(_o.body)}}}function rM(){requestAnimationFrame(rM);let n=sR.getDelta(),e=Math.min(n,.05);rR(n);let t=Lo.x,i=Lo.y;oi.on||xt?ae.fige=!0:ae.fige=!1,(ki.w||ki.z||ki.arrowup)&&(i-=1),(ki.s||ki.arrowdown)&&(i+=1),(ki.a||ki.q||ki.arrowleft)&&(t-=1),(ki.d||ki.arrowright)&&(t+=1),ae.fige&&(t=i=0);let s=Math.hypot(t,i);s>1&&(t/=s,i/=s);let r=Math.sin(ae.yaw),a=Math.cos(ae.yaw);if(ae.x+=(t*a+i*r)*ae.speed*e,ae.z+=(-t*r+i*a)*ae.speed*e,Vw(),s>.1&&(v_+=e*9),!oi.on&&(xt==null?void 0:xt.type)!=="coupe"&&(Ze.position.set(ae.x,ae.eye+Math.sin(v_)*.025,ae.z),Ze.rotation.set(ae.pitch,ae.yaw,0,"YXZ"),wd>0)){wd-=e;let o=Math.max(0,wd/.35);Ze.position.lerp(sb,o*o*(3-2*o)),Ze.quaternion.slerp(rb,o*o*(3-2*o))}xn("gestes",ob,e),xn("equipe",Pb,e),xn("clients",_b,e),xn("blagues",DA,e),xn("paroles",IA,e),xn("apprenti",Tb,e),xn("jour",M3,e),xn("heure",i3,e),xn("boutique",p3,e),xn("son",W3),xn("rue",I3,e),xn("livraison",H3,e),xn("corps",jv,e,Z),xn("meteo",k3,e),xn("tutoriel",tR,e),xn("visee",X_),xn("bulles",bb),xn("messages",Fw,e),xn("sauvegarde",X3,e),tn.render(Z,Ze)}Iv(()=>te("Touche encore \xAB retour \xBB pour quitter le jeu",2.5));Uv(tn.domElement,()=>{b_(),tn.setSize(En.w,En.h,!1)});[["Atti\xE9k\xE9",.5],["Oignons",.3],["Tomates",.3],["Piment",.25]].forEach(([n,e])=>Kb("comptoir",n,e));Et();ko();lf();iR();{Wh(92);let n=performance.now(),e=()=>{rc>3&&(io.itemsFini||performance.now()-n>8e3)?(Bv(),Dv(),is("pret",Kr?"Jeu charg\xE9 (l\xE9ger)":"Jeu charg\xE9"),setTimeout(()=>Vv(()=>le("start").style.display!=="none"&&!le("restoIn")),1500)):setTimeout(e,120)};io.onLoad=()=>{io.itemsFini=!0},setTimeout(e,200)}window.__rien=0&&{lavage:oi,eauSavon:An,eauClaire:hs,balayer:lb,dirtyFloor:ha,engager:qm,renvoyer:Cb,updateEquipe:Pb,updateGestes:ob,changerMain:Um,interactables:oe,toast:te,get geste(){return xt},get cleanPlates(){return Rn},state:c,player:ae,camera:Ze,scene:Z,doAction:Lm,clients:it,spawnClient:mb,updateClients:_b,tables:gi,updateApprentice:Tb,get apprentice(){return ot},binFish:Lt,tray:Zt,dirtSpots:Wi,openPhone:Go,closePhone:Pr,phone:De,pendingWave:on,SLOTS:Hm,audio:me,setRestoName:Sm,get restoName(){return Ls},saveGame:Rr,loadGame:Qb,tuto:pe,startTuto:yf,consume:hf,sfx:Ye,weather:mi,setWeather:Vb,cart3d:qi,sendCart:jb,renderer:tn,streetGoods:Ut,ZONES:Pn,crowdServed:pb,spoilThon:Eb,buyUpgrade:Nb,applyUpgrade:Xm,startRefill:yb,playerSees:mm,goal:rf,renderPhone:Ot,carafes:Cr,barrels:Io,fire:Ab,hireSeeker:wb,step:()=>{Ze.position.set(ae.x,ae.eye,ae.z),Ze.rotation.set(ae.pitch,ae.yaw,0,"YXZ"),Ze.updateMatrixWorld(),X_(),bb(),tn.render(Z,Ze)}};rM();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
