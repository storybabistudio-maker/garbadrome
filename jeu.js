var Hg=0,Wf=1,Gg=2;var fl=1,Du=2,Ha=3,nr=0,Ln=1,yt=2,Ur=0,Ga=1,Br=2,qf=3,$f=4,Vg=5;var Or=100,Wg=101,qg=102,$g=103,Xg=104,Yg=200,jg=201,Zg=202,Jg=203,Xf=204,Yf=205,Kg=206,Qg=207,ex=208,tx=209,nx=210,ix=211,sx=212,rx=213,ax=214,eu=0,tu=1,nu=2,Ea=3,iu=4,su=5,ru=6,au=7,jf=0,ox=1,lx=2,vs=0,Zf=1,Jf=2,Kf=3,Qf=4,ep=5,tp=6,np=7,Nf="attached",cx="detached",ip=300,Fs=301,ir=302,pl=303,ml=304,Cr=1e3,fs=1001,ou=1002,en=1003,Nu=1004;var sp=1005;var jn=1006,ux=1007;var Fr=1008;var ii=1009,rp=1010,ap=1011,Va=1012,Uu=1013,Qi=1014,si=1015,es=1016,Bu=1017,Ou=1018,zr=1020,op=35902,lp=35899,cp=1021,up=1022,Bi=1023,ms=1026,_s=1027,Fu=1028,zu=1029,sr=1030,ku=1031;var Hu=1033,gl=33776,xl=33777,vl=33778,_l=33779,Gu=35840,Vu=35841,Wu=35842,qu=35843,$u=36196,Xu=37492,Yu=37496,ju=37488,Zu=37489,yl=37490,Ju=37491,Ku=37808,Qu=37809,eh=37810,th=37811,nh=37812,ih=37813,sh=37814,rh=37815,ah=37816,oh=37817,lh=37818,ch=37819,uh=37820,hh=37821,dh=36492,fh=36494,ph=36495,mh=36283,gh=36284,bl=36285,xh=36286;var Vo=2300,lu=2301,Jc=2302,Uf=2303,Bf=2400,Of=2401,Ff=2402;var hx=3200;var vh=0,dx=1,zs="",qt="srgb",Wo="srgb-linear",qo="linear",Lt="srgb";var Kc=7680;var fx=519,px=512,mx=513,gx=514,hp=515,xx=516,vx=517,dp=518,fp=519,pp=35044;var mp="300 es",Ni=2e3,Ta=2001;function vb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var _b={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_b.Float16Array=Float16Array);function yb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _x(){let n=wa("canvas");return n.style.display="block",n}var Km={},Aa=null;function $o(...n){let e="THREE."+n.shift();Aa?Aa("log",e,...n):console.log(e,...n)}function yx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=yx(n);let e="THREE."+n.shift();if(Aa)Aa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=yx(n);let e="THREE."+n.shift();if(Aa)Aa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ps(...n){let e=n.join(" ");e in Km||(Km[e]=!0,Ge(...n))}function bx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Mx={[eu]:eu,[nu]:ru,[iu]:iu,[Ea]:su,[tu]:tu,[ru]:nu,[au]:au,[su]:Ea},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var af=Math.PI/180,cu=180/Math.PI;function rr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function bb(n,e){return(n%e+e)%e}function of(n,e,t){return(1-t)*n+t*e}function _h(n){return Math.pow(2,Math.floor(Math.log2(n)))}function yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ex(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var yp=class yp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yp.prototype.isVector2=!0;var ke=yp,xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[a+0],x=r[a+1],m=r[a+2],_=r[a+3];if(p!==_||l!==d||c!==x||h!==m){let f=l*d+c*x+h*m+p*_;f<0&&(d=-d,x=-x,m=-m,_=-_,f=-f);let g=1-o;if(f<.9995){let y=Math.acos(f),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+d*o,c=c*g+x*o,h=h*g+m*o,p=p*g+_*o}else{l=l*g+d*o,c=c*g+x*o,h=h*g+m*o,p=p*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],d=r[a+1],x=r[a+2],m=r[a+3];return e[t]=o*m+h*p+l*x-c*d,e[t+1]=l*m+h*d+c*p-o*x,e[t+2]=c*m+h*x+o*d-l*p,e[t+3]=h*m-o*p-l*d-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),d=l(i/2),x=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*x*m,this._y=c*x*p-d*h*m,this._z=c*h*m+d*x*p,this._w=c*h*p-d*x*m;break;case"YXZ":this._x=d*h*p+c*x*m,this._y=c*x*p-d*h*m,this._z=c*h*m-d*x*p,this._w=c*h*p+d*x*m;break;case"ZXY":this._x=d*h*p-c*x*m,this._y=c*x*p+d*h*m,this._z=c*h*m+d*x*p,this._w=c*h*p-d*x*m;break;case"ZYX":this._x=d*h*p-c*x*m,this._y=c*x*p+d*h*m,this._z=c*h*m-d*x*p,this._w=c*h*p+d*x*m;break;case"YZX":this._x=d*h*p+c*x*m,this._y=c*x*p+d*h*m,this._z=c*h*m-d*x*p,this._w=c*h*p-d*x*m;break;case"XZY":this._x=d*h*p-c*x*m,this._y=c*x*p-d*h*m,this._z=c*h*m+d*x*p,this._w=c*h*p+d*x*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>p){let x=2*Math.sqrt(1+i-o-p);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>p){let x=2*Math.sqrt(1+o-i-p);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+p-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bp=class bp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lf.copy(this).projectOnVector(e),this.sub(lf)}reflect(e){return this.sub(lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bp.prototype.isVector3=!0;var L=bp,lf=new L,Qm=new xi,Mp=class Mp{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],x=i[5],m=i[8],_=s[0],f=s[3],g=s[6],y=s[1],w=s[4],T=s[7],C=s[2],E=s[5],v=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*f+o*w+l*E,r[6]=a*g+o*T+l*v,r[1]=c*_+h*y+p*C,r[4]=c*f+h*w+p*E,r[7]=c*g+h*T+p*v,r[2]=d*_+x*y+m*C,r[5]=d*f+x*w+m*E,r[8]=d*g+x*T+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,x=c*r-a*l,m=t*p+i*d+s*x;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=p*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=x*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cf.makeScale(e,t)),this}rotate(e){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mp.prototype.isMatrix3=!0;var Qe=Mp,cf=new Qe,eg=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tg=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mb(){let n={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Sa(s.r),s.g=Sa(s.g),s.b=Sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wo]:{primaries:e,whitePoint:i,transfer:qo,toXYZ:eg,fromXYZ:tg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:eg,fromXYZ:tg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var vt=Mb();function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sa,uu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=wa("canvas")),sa.width=e.width,sa.height=e.height;let s=sa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ns(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ns(t[i]/255)*255):t[i]=Ns(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sb=0,Ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uf(s[a].image)):r.push(uf(s[a]))}else r=uf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Eb=0,hf=new L,kn=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fs,s=fs,r=jn,a=Fr,o=Bi,l=ii,c=n.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=rr(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ip)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=ip;kn.DEFAULT_ANISOTROPY=1;var Sp=class Sp{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],x=l[5],m=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,T=(x+1)/2,C=(g+1)/2,E=(h+d)/4,v=(p+_)/4,b=(m+f)/4;return w>T&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=v/i):T>C?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=E/s,r=b/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=v/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-m)*(f-m)+(p-_)*(p-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(p-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+x+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sp.prototype.isVector4=!0;var wt=Sp,hu=class extends gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xo=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var du=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lu=class Lu{constructor(e,t,i,s,r,a,o,l,c,h,p,d,x,m,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,d,x,m,_,f)}set(e,t,i,s,r,a,o,l,c,h,p,d,x,m,_,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=d,g[3]=x,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,x=a*p,m=o*h,_=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=x+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+x*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,x=l*p,m=c*h,_=c*p;t[0]=d+_*o,t[4]=m*o-x,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=x*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,x=l*p,m=c*h,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=m+x*o,t[1]=x+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,x=a*p,m=o*h,_=o*p;t[0]=l*h,t[4]=m*c-x,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=x*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,x=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*p,t[8]=m*p+x,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=x*p+m,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,x=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+_,t[5]=a*h,t[9]=x*p-m,t[2]=m*p-x,t[6]=o*h,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tb,e,wb)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Ys.crossVectors(i,pi),Ys.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Ys.crossVectors(i,pi)),Ys.normalize(),_c.crossVectors(pi,Ys),s[0]=Ys.x,s[4]=_c.x,s[8]=pi.x,s[1]=Ys.y,s[5]=_c.y,s[9]=pi.y,s[2]=Ys.z,s[6]=_c.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],x=i[13],m=i[2],_=i[6],f=i[10],g=i[14],y=i[3],w=i[7],T=i[11],C=i[15],E=s[0],v=s[4],b=s[8],A=s[12],R=s[1],P=s[5],D=s[9],N=s[13],O=s[2],z=s[6],q=s[10],G=s[14],ee=s[3],$=s[7],K=s[11],_e=s[15];return r[0]=a*E+o*R+l*O+c*ee,r[4]=a*v+o*P+l*z+c*$,r[8]=a*b+o*D+l*q+c*K,r[12]=a*A+o*N+l*G+c*_e,r[1]=h*E+p*R+d*O+x*ee,r[5]=h*v+p*P+d*z+x*$,r[9]=h*b+p*D+d*q+x*K,r[13]=h*A+p*N+d*G+x*_e,r[2]=m*E+_*R+f*O+g*ee,r[6]=m*v+_*P+f*z+g*$,r[10]=m*b+_*D+f*q+g*K,r[14]=m*A+_*N+f*G+g*_e,r[3]=y*E+w*R+T*O+C*ee,r[7]=y*v+w*P+T*z+C*$,r[11]=y*b+w*D+T*q+C*K,r[15]=y*A+w*N+T*G+C*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],x=e[14],m=e[3],_=e[7],f=e[11],g=e[15],y=l*x-c*d,w=o*x-c*p,T=o*d-l*p,C=a*x-c*h,E=a*d-l*h,v=a*p-o*h;return t*(_*y-f*w+g*T)-i*(m*y-f*C+g*E)+s*(m*w-_*C+g*v)-r*(m*T-_*E+f*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],x=e[11],m=e[12],_=e[13],f=e[14],g=e[15],y=t*o-i*a,w=t*l-s*a,T=t*c-r*a,C=i*l-s*o,E=i*c-r*o,v=s*c-r*l,b=h*_-p*m,A=h*f-d*m,R=h*g-x*m,P=p*f-d*_,D=p*g-x*_,N=d*g-x*f,O=y*N-w*D+T*P+C*R-E*A+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*N-l*D+c*P)*z,e[1]=(s*D-i*N-r*P)*z,e[2]=(_*v-f*E+g*C)*z,e[3]=(d*E-p*v-x*C)*z,e[4]=(l*R-a*N-c*A)*z,e[5]=(t*N-s*R+r*A)*z,e[6]=(f*T-m*v-g*w)*z,e[7]=(h*v-d*T+x*w)*z,e[8]=(a*D-o*R+c*b)*z,e[9]=(i*R-t*D-r*b)*z,e[10]=(m*E-_*T+g*y)*z,e[11]=(p*T-h*E-x*y)*z,e[12]=(o*A-a*P-l*b)*z,e[13]=(t*P-i*A+s*b)*z,e[14]=(_*w-m*C-f*y)*z,e[15]=(h*C-p*w+d*y)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,x=r*h,m=r*p,_=a*h,f=a*p,g=o*p,y=l*c,w=l*h,T=l*p,C=i.x,E=i.y,v=i.z;return s[0]=(1-(_+g))*C,s[1]=(x+T)*C,s[2]=(m-w)*C,s[3]=0,s[4]=(x-T)*E,s[5]=(1-(d+g))*E,s[6]=(f+y)*E,s[7]=0,s[8]=(m+w)*v,s[9]=(f-y)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ra.set(s[0],s[1],s[2]).length(),o=ra.set(s[4],s[5],s[6]).length(),l=ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,p=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,t.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ni,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),x=(i+s)/(i-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Ni)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ta)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ni,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),x=-(i+s)/(i-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Ni)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ta)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Lu.prototype.isMatrix4=!0;var ct=Lu,ra=new L,Xi=new ct,Tb=new L(0,0,0),wb=new L(1,1,1),Ys=new L,_c=new L,pi=new L,ng=new ct,ig=new xi,Ji=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ng.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ng,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ig.setFromEuler(this),this.setFromQuaternion(ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ab=0,sg=new L,aa=new xi,Cs=new ct,yc=new L,Io=new L,Rb=new L,Cb=new xi,rg=new L(1,0,0),ag=new L(0,1,0),og=new L(0,0,1),lg={type:"added"},Pb={type:"removed"},oa={type:"childadded",child:null},df={type:"childremoved",child:null},ff=!0,pf=!0,It=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Ji,i=new xi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=ff,this.matrixWorldAutoUpdate=pf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(rg,e)}rotateY(e){return this.rotateOnAxis(ag,e)}rotateZ(e){return this.rotateOnAxis(og,e)}translateOnAxis(e,t){return sg.copy(e).applyQuaternion(this.quaternion),this.position.add(sg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rg,e)}translateY(e){return this.translateOnAxis(ag,e)}translateZ(e){return this.translateOnAxis(og,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yc.copy(e):yc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Io,yc,this.up):Cs.lookAt(yc,Io,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(Cs),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lg),oa.child=e,this.dispatchEvent(oa),oa.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pb),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lg),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,Rb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),x=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ps('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ff}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ps('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ff=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ps('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ps('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pf=e}};It.DEFAULT_UP=new L(0,1,0);var Ve=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ib={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),x=.02,m=.005;c.inputState.pinching&&d>x+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=x-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ib)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function mf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=bb(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mf(a,r,e+1/3),this.g=mf(a,r,e),this.b=mf(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Tx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return vt.workingToColorSpace(zn.copy(this),e),Math.round(_t(zn.r*255,0,255))*65536+Math.round(_t(zn.g*255,0,255))*256+Math.round(_t(zn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=qt){vt.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Er),Yi.s===0&&(Yi.h=Er.h),Er.s===0&&(Er.h=Yi.h);let i=of(Yi.h,Er.h,t),s=of(Yi.s,Er.s,t),r=of(Yi.l,Er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Re;Re.NAMES=Tx;var Yo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ia=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new L,Ps=new L,gf=new L,Is=new L,la=new L,ca=new L,cg=new L,xf=new L,vf=new L,_f=new L,yf=new wt,bf=new wt,Mf=new wt,La=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ji.subVectors(s,t),Ps.subVectors(i,t),gf.subVectors(e,t);let a=ji.dot(ji),o=ji.dot(Ps),l=ji.dot(gf),c=Ps.dot(Ps),h=Ps.dot(gf),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,x=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-x-m,m,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(a,Is.y),l.addScaledVector(o,Is.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return yf.setScalar(0),bf.setScalar(0),Mf.setScalar(0),yf.fromBufferAttribute(e,t),bf.fromBufferAttribute(e,i),Mf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yf,r.x),a.addScaledVector(bf,r.y),a.addScaledVector(Mf,r.z),a}static isFrontFacing(e,t,i,s){return ji.subVectors(i,t),Ps.subVectors(e,t),ji.cross(Ps).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),ji.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;la.subVectors(s,i),ca.subVectors(r,i),xf.subVectors(e,i);let l=la.dot(xf),c=ca.dot(xf);if(l<=0&&c<=0)return t.copy(i);vf.subVectors(e,s);let h=la.dot(vf),p=ca.dot(vf);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(la,a);_f.subVectors(e,r);let x=la.dot(_f),m=ca.dot(_f);if(m>=0&&x<=m)return t.copy(r);let _=x*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ca,o);let f=h*m-x*p;if(f<=0&&p-h>=0&&x-m>=0)return cg.subVectors(r,s),o=(p-h)/(p-h+(x-m)),t.copy(s).addScaledVector(cg,o);let g=1/(f+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(la,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lo),Mc.subVectors(this.max,Lo),ua.subVectors(e.a,Lo),ha.subVectors(e.b,Lo),da.subVectors(e.c,Lo),!Sf(Lb,ua,ha,da,Mc)))return!1;js.subVectors(ha,ua),Zs.subVectors(da,ha),Tr.subVectors(ua,da);let t=[0,-js.z,js.y,0,-Zs.z,Zs.y,0,-Tr.z,Tr.y,js.z,0,-js.x,Zs.z,0,-Zs.x,Tr.z,0,-Tr.x,-js.y,js.x,0,-Zs.y,Zs.x,0,-Tr.y,Tr.x,0];return Sf(t,ua,ha,da,Mc)?(Sc.crossVectors(js,Zs),t=[Sc.x,Sc.y,Sc.z],Sf(t,ua,ha,da,Mc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ls=[new L,new L,new L,new L,new L,new L,new L,new L],Zi=new L,bc=new Hn,ua=new L,ha=new L,da=new L,js=new L,Zs=new L,Tr=new L,Lo=new L,Mc=new L,Sc=new L,wr=new L,Lb=[1,0,0,0,1,0,0,0,1];function Sf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){wr.fromArray(n,r);let o=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=e.dot(wr),c=t.dot(wr),h=i.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new L,Ec=new ke,Db=0,$t=class extends gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Db++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pp,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXY(t,Ec.x,Ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ex(e,this.array)}};var jo=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zo=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tt=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nb=new Hn,Do=new L,Ef=new L,Jn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Ef)),this.expandByPoint(Do.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ub=0,Di=new ct,Tf=new It,fa=new L,mi=new Hn,No=new Hn,hs=new L,Tc=new L,wc=new L,tn=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vb(e)?Zo:jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,i){return Di.makeTranslation(e,t,i),this.applyMatrix4(Di),this}scale(e,t,i){return Di.makeScale(e,t,i),this.applyMatrix4(Di),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tc.addVectors(this.boundingBox.min,mi.min),wc.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Tc),this.boundingBox.expandByPoint(wc)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];No.setFromBufferAttribute(o),this.morphTargetsRelative?(Tc.addVectors(mi.min,No.min),wc.addVectors(mi.max,No.max),mi.expandByPoint(Tc),mi.expandByPoint(wc)):(mi.expandByPoint(No.min),mi.expandByPoint(No.max))}mi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)hs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hs.fromBufferAttribute(o,c),l&&(fa.fromBufferAttribute(e,c),hs.add(fa)),s=Math.max(s,i.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new L,l[A]=new L;let h=new L,p=new L,d=new L,x=new ke,m=new ke,_=new ke,f=new L,g=new L;function y(A,R,P){c[A]=c[R]=c[P]=1,h.fromBufferAttribute(i,A),p.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),x.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,P),p.sub(h),d.sub(h),m.sub(x),_.sub(x);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(p,-_.x).multiplyScalar(D),o[A].add(f),o[R].add(f),o[P].add(f),l[A].add(g),l[R].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,R=w.length;A<R;++A){let P=w[A],D=P.start,N=P.count;for(let O=D,z=Math.min(e.count,D+N);O<z;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new L,C=new L,E=new L,v=new L;function b(A){E.fromBufferAttribute(s,A),v.copy(E);let R=o[A];T.copy(R),T.sub(E.multiplyScalar(E.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),C.crossVectors(v,R);let D=C.dot(l[A])<0?-1:1;a.setXYZW(A,T.x,T.y,T.z,D)}for(let A=0,R=i.count;A<R;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,p=new L;if(e)for(let d=0,x=e.count;d<x;d+=3){let m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hs.fromBufferAttribute(e,t),hs.normalize(),e.setXYZ(t,hs.x,hs.y,hs.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),x=0,m=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?x=l[_]*o.data.stride+o.offset:x=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[x++]}return new $t(d,h,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],x=e(d,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let x=c[p];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,x=p.length;d<x;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pp,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ug(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ug(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ug(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=rr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new L,Jo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ex(e,this.data.array)}},wf=new L,Bb=new L,Ob=new Qe,gi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wf.subVectors(i,t).cross(Bb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ob.getNormalMatrix(e),s=this.coplanarPoint(wf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fb=0,xs=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Ga,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=Yf,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kc,this.stencilZFail=Kc,this.stencilZPass=Kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Us=class extends xs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa,Uo=new L,ma=new L,ga=new L,xa=new ke,Bo=new ke,wx=new ct,Ac=new L,Oo=new L,Rc=new L,hg=new ke,Af=new ke,dg=new ke,Bs=class extends It{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fu(t,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new Jo(i,3,0,!1)),pa.setAttribute("uv",new Jo(i,2,3,!1))}this.geometry=pa,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),wx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Cc(Ac.set(-.5,-.5,0),ga,a,ma,s,r),Cc(Oo.set(.5,-.5,0),ga,a,ma,s,r),Cc(Rc.set(.5,.5,0),ga,a,ma,s,r),hg.set(0,0),Af.set(1,0),dg.set(1,1);let o=e.ray.intersectTriangle(Ac,Oo,Rc,!1,Uo);if(o===null&&(Cc(Oo.set(-.5,.5,0),ga,a,ma,s,r),Af.set(0,1),o=e.ray.intersectTriangle(Ac,Rc,Oo,!1,Uo),o===null))return;let l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:La.getInterpolation(Uo,Ac,Oo,Rc,hg,Af,dg,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cc(n,e,t,i,s,r){xa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Bo.x=r*xa.x-s*xa.y,Bo.y=s*xa.x+r*xa.y):Bo.copy(xa),n.copy(e),n.x+=Bo.x,n.y+=Bo.y,n.applyMatrix4(wx)}var Ds=new L,Rf=new L,Pc=new L,Ic=new L,Pr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ds.copy(this.origin).addScaledVector(this.direction,t),Ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rf.copy(e).add(t).multiplyScalar(.5),Pc.copy(t).sub(e).normalize(),Ic.copy(this.origin).sub(Rf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pc),o=Ic.dot(this.direction),l=-Ic.dot(Pc),c=Ic.lengthSq(),h=Math.abs(1-a*a),p,d,x,m;if(h>0)if(p=a*l-o,d=a*o-l,m=r*h,p>=0)if(d>=-m)if(d<=m){let _=1/h;p*=_,d*=_,x=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+c;else d<=-m?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+c):d<=m?(p=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Rf).addScaledVector(Pc,d),x}intersectSphere(e,t){if(e.radius<0)return null;Ds.subVectors(e.center,this.origin);let i=Ds.dot(this.direction),s=Ds.dot(Ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ds)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,x=e.z-a.z,m=t.x-a.x,_=t.y-a.y,f=t.z-a.z,g=i.x-a.x,y=i.y-a.y,w=i.z-a.z,T=Math.abs(l),C=Math.abs(c),E=Math.abs(h),v,b,A,R,P,D,N,O,z,q,G,ee;if(T>=C&&T>=E?(A=l,D=p,z=m,ee=g,l>=0?(v=c,b=h,R=d,P=x,N=_,O=f,q=y,G=w):(v=h,b=c,R=x,P=d,N=f,O=_,q=w,G=y)):C>=E?(A=c,D=d,z=_,ee=y,c>=0?(v=h,b=l,R=x,P=p,N=f,O=m,q=w,G=g):(v=l,b=h,R=p,P=x,N=m,O=f,q=g,G=w)):(A=h,D=x,z=f,ee=w,h>=0?(v=l,b=c,R=p,P=d,N=m,O=_,q=g,G=y):(v=c,b=l,R=d,P=p,N=_,O=m,q=y,G=g)),A===0)return null;let $=v/A,K=b/A,_e=1/A,Pe=R-$*D,ht=P-K*D,J=N-$*z,Te=O-K*z,Le=q-$*ee,We=G-K*ee,we=Le*Te-We*J,st=Pe*We-ht*Le,hn=J*ht-Te*Pe;if(s){if(we<0||st<0||hn<0)return null}else if((we<0||st<0||hn<0)&&(we>0||st>0||hn>0))return null;let $e=we+st+hn;if($e===0)return null;let Nt=_e*(we*D+st*z+hn*ee);return($e>0?Nt<0:Nt>0)?null:this.at(Nt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fg=new ct,Ar=new Pr,Lc=new Jn,pg=new L,Dc=new L,Nc=new L,Uc=new L,mg=new L,gg=new L,xg=new L,Bc=new ke,Oc=new ke,Fc=new ke,Cf=new wt,zc=new wt,vg=new L,kc=new L,re=class extends It{constructor(e=new tn,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){zc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(Cf.fromBufferAttribute(a[c],t),o?zc.addScaledVector(Cf,p):zc.addScaledVector(Cf.sub(i),p))}i.add(zc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(r),Ar.copy(e.ray).recast(e.near),!(Lc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Lc,pg)===null||Ar.origin.distanceToSquared(pg)>(e.far-e.near)**2))&&(fg.copy(r).invert(),Ar.copy(e.ray).applyMatrix4(fg),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex],y=Math.max(f.start,x.start),w=Math.min(o.count,Math.min(f.start+f.count,x.start+x.count));for(let T=y,C=w;T<C;T+=3){let E=o.getX(T),v=o.getX(T+1),b=o.getX(T+2);s=Hc(this,g,e,i,c,h,p,E,v,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),_=Math.min(o.count,x.start+x.count);for(let f=m,g=_;f<g;f+=3){let y=o.getX(f),w=o.getX(f+1),T=o.getX(f+2);s=Hc(this,a,e,i,c,h,p,y,w,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex],y=Math.max(f.start,x.start),w=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let T=y,C=w;T<C;T+=3){let E=T,v=T+1,b=T+2;s=Hc(this,g,e,i,c,h,p,E,v,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),_=Math.min(l.count,x.start+x.count);for(let f=m,g=_;f<g;f+=3){let y=f,w=f+1,T=f+2;s=Hc(this,a,e,i,c,h,p,y,w,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function zb(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===nr,o),l===null)return null;kc.copy(o),kc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(kc);return c<t.near||c>t.far?null:{distance:c,point:kc.clone(),object:n}}function Hc(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Dc),n.getVertexAttribute("position",l,Nc),n.getVertexAttribute("position",c,Uc);let h=zb(n,e,t,i,Dc,Nc,Uc,vg);if(h){let p=new L;La.getBarycoord(vg,Dc,Nc,Uc,p),s&&(n.getVertexAttribute("uv",o,Bc),n.getVertexAttribute("uv",l,Oc),n.getVertexAttribute("uv",c,Fc),h.uv=new ke().addScaledVector(Bc,p.x).addScaledVector(Oc,p.y).addScaledVector(Fc,p.z)),r&&(n.getVertexAttribute("uv1",o,Bc),n.getVertexAttribute("uv1",l,Oc),n.getVertexAttribute("uv1",c,Fc),h.uv1=new ke().addScaledVector(Bc,p.x).addScaledVector(Oc,p.y).addScaledVector(Fc,p.z)),a&&(n.getVertexAttribute("normal",o,mg),n.getVertexAttribute("normal",l,gg),n.getVertexAttribute("normal",c,xg),h.normal=new L().addScaledVector(mg,p.x).addScaledVector(gg,p.y).addScaledVector(xg,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};La.getNormal(Dc,Nc,Uc,d.normal),h.face=d,h.barycoord=p}return h}var Fo=new wt,_g=new wt,yg=new wt,bg=new wt,zo=new wt,Gc=new L,Pf=new Jn,Mg=new ct,If=new Pr,Ko=class extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nf,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pf.copy(this.boundingSphere),Pf.applyMatrix4(s),e.ray.intersectsSphere(Pf)!==!1&&(Mg.copy(s).invert(),If.copy(e.ray).applyMatrix4(Mg),!(this.boundingBox!==null&&If.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,If)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(zo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,zo),i.x=zo.x,i.y=zo.y,i.z=zo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;_g.fromBufferAttribute(s.attributes.skinIndex,e),yg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fo.copy(t),t.set(0,0,0,0)):(Fo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yg.getComponent(r);if(a!==0){let o=_g.getComponent(r);bg.copy(Fo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(bg,a)}}return t.isVector4&&(t.w=Fo.w),t.applyMatrix4(this.bindMatrixInverse)}},Da=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends kn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=en,h=en,p,d){super(null,a,o,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sg=new ct,kb=new ct,Qo=class n{constructor(e=[],t=[]){this.uuid=rr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:kb;Sg.multiplyMatrices(o,t[r]),Sg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Na(t,e,e,Bi,si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Da),this.bones.push(a),this.boneInverses.push(new ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},el=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},va=new ct,Eg=new ct,Vc=[],Tg=new Hn,Hb=new ct,ko=new re,Ho=new Jn,_i=class extends re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),Tg.copy(e.boundingBox).applyMatrix4(va),this.boundingBox.union(Tg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),Ho.copy(e.boundingSphere).applyMatrix4(va),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,va),Eg.multiplyMatrices(i,va),ko.matrixWorld=Eg,ko.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){let l=Vc[a];l.instanceId=r,l.object=this,t.push(l)}Vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,Fu,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rr=new Jn,Gb=new ke(.5,.5),Wc=new L,Ks=class{constructor(e=new gi,t=new gi,i=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],x=r[7],m=r[8],_=r[9],f=r[10],g=r[11],y=r[12],w=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-a,x-h,g-m,C-y).normalize(),s[1].setComponents(c+a,x+h,g+m,C+y).normalize(),s[2].setComponents(c+o,x+p,g+_,C+w).normalize(),s[3].setComponents(c-o,x-p,g-_,C-w).normalize(),i)s[4].setComponents(l,d,f,T).normalize(),s[5].setComponents(c-l,x-d,g-f,C-T).normalize();else if(s[4].setComponents(c-l,x-d,g-f,C-T).normalize(),t===Ni)s[5].setComponents(c+l,x+d,g+f,C+T).normalize();else if(t===Ta)s[5].setComponents(l,d,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);let t=Gb.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Wc.x=s.normal.x>0?e.max.x:e.min.x,Wc.y=s.normal.y>0?e.max.y:e.min.y,Wc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wg=new ct,pu=class n{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ks),i[s].setFromProjectionMatrix(wg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ir=class extends xs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mu=new L,gu=new L,Ag=new ct,Go=new Pr,qc=new Jn,Lf=new L,Rg=new L,Ua=class extends It{constructor(e=new tn,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)mu.fromBufferAttribute(t,s-1),gu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=mu.distanceTo(gu);e.setAttribute("lineDistance",new Tt(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;Ag.copy(s).invert(),Go.copy(e.ray).applyMatrix4(Ag);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let x=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=x,f=m-1;_<f;_+=c){let g=h.getX(_),y=h.getX(_+1),w=$c(this,e,Go,l,g,y,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(m-1),f=h.getX(x),g=$c(this,e,Go,l,_,f,m-1);g&&t.push(g)}}else{let x=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=x,f=m-1;_<f;_+=c){let g=$c(this,e,Go,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=$c(this,e,Go,l,m-1,x,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $c(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(mu.fromBufferAttribute(o,s),gu.fromBufferAttribute(o,r),t.distanceSqToSegment(mu,gu,Lf,Rg)>i)return;Lf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lf);if(!(c<e.near||c>e.far))return{distance:c,point:Rg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Cg=new L,Pg=new L,tl=class extends Ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Cg.fromBufferAttribute(t,s),Pg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cg.distanceTo(Pg);e.setAttribute("lineDistance",new Tt(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nl=class extends kn{constructor(e=[],t=Fs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kn=class extends kn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Os=class extends kn{constructor(e,t,i=Qi,s,r,a,o=en,l=en,c,h=ms,p=1){if(h!==ms&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends Os{constructor(e,t=Qi,i=Fs,s,r,a=en,o=en,l,c=ms){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sl=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ut=class n extends tn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,x=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(p,2));function m(_,f,g,y,w,T,C,E,v,b,A){let R=T/v,P=C/b,D=T/2,N=C/2,O=E/2,z=v+1,q=b+1,G=0,ee=0,$=new L;for(let K=0;K<q;K++){let _e=K*P-N;for(let Pe=0;Pe<z;Pe++){let ht=Pe*R-D;$[_]=ht*y,$[f]=_e*w,$[g]=O,c.push($.x,$.y,$.z),$[_]=0,$[f]=0,$[g]=E>0?1:-1,h.push($.x,$.y,$.z),p.push(Pe/v),p.push(1-K/b),G+=1}}for(let K=0;K<b;K++)for(let _e=0;_e<v;_e++){let Pe=d+_e+z*K,ht=d+_e+z*(K+1),J=d+(_e+1)+z*(K+1),Te=d+(_e+1)+z*K;l.push(Pe,ht,Te),l.push(ht,J,Te),ee+=6}o.addGroup(x,ee,A),x+=ee,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yi=class n extends tn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let x=i+p/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class n extends tn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],x=[],m=0,_=[],f=i/2,g=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(x,2));function y(){let T=new L,C=new L,E=0,v=(t-e)/i;for(let b=0;b<=r;b++){let A=[],R=b/r,P=R*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,O=N*l+o,z=Math.sin(O),q=Math.cos(O);C.x=P*z,C.y=-R*i+f,C.z=P*q,p.push(C.x,C.y,C.z),T.set(z,v,q).normalize(),d.push(T.x,T.y,T.z),x.push(N,1-R),A.push(m++)}_.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let R=_[A][b],P=_[A+1][b],D=_[A+1][b+1],N=_[A][b+1];(e>0||A!==0)&&(h.push(R,P,N),E+=3),(t>0||A!==r-1)&&(h.push(P,D,N),E+=3)}c.addGroup(g,E,0),g+=E}function w(T){let C=m,E=new ke,v=new L,b=0,A=T===!0?e:t,R=T===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,f*R,0),d.push(0,R,0),x.push(.5,.5),m++;let P=m;for(let D=0;D<=s;D++){let O=D/s*l+o,z=Math.cos(O),q=Math.sin(O);v.x=A*q,v.y=f*R,v.z=A*z,p.push(v.x,v.y,v.z),d.push(0,R,0),E.x=z*.5+.5,E.y=q*.5*R+.5,x.push(E.x,E.y),m++}for(let D=0;D<s;D++){let N=C+D,O=P+D;T===!0?h.push(O,O+1,N):h.push(O+1,O,N),b+=3}c.addGroup(g,b,T===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xu=class n extends tn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new L,T=new L,C=new L;for(let E=0;E<t.length;E+=3)x(t[E+0],w),x(t[E+1],T),x(t[E+2],C),l(w,T,C,y)}function l(y,w,T,C){let E=C+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let A=y.clone().lerp(T,b/E),R=w.clone().lerp(T,b/E),P=E-b;for(let D=0;D<=P;D++)D===0&&b===E?v[b][D]=A:v[b][D]=A.clone().lerp(R,D/P)}for(let b=0;b<E;b++)for(let A=0;A<2*(E-b)-1;A++){let R=Math.floor(A/2);A%2===0?(d(v[b][R+1]),d(v[b+1][R]),d(v[b][R])):(d(v[b][R+1]),d(v[b+1][R+1]),d(v[b+1][R]))}}function c(y){let w=new L;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(y),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function h(){let y=new L;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let T=f(y)/2/Math.PI+.5,C=g(y)/Math.PI+.5;a.push(T,1-C)}m(),p()}function p(){for(let y=0;y<a.length;y+=6){let w=a[y+0],T=a[y+2],C=a[y+4],E=Math.max(w,T,C),v=Math.min(w,T,C);E>.9&&v<.1&&(w<.2&&(a[y+0]+=1),T<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function x(y,w){let T=y*3;w.x=e[T+0],w.y=e[T+1],w.z=e[T+2]}function m(){let y=new L,w=new L,T=new L,C=new L,E=new ke,v=new ke,b=new ke;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),T.set(r[A+6],r[A+7],r[A+8]),E.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),C.copy(y).add(w).add(T).divideScalar(3);let P=f(C);_(E,R+0,y,P),_(v,R+2,w,P),_(b,R+4,T,P)}}function _(y,w,T,C){C<0&&y.x===1&&(a[w]=y.x-1),T.x===0&&T.z===0&&(a[w]=C/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Lr=class n extends xu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Gn=class n extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,x=[],m=[],_=[],f=[];for(let g=0;g<h;g++){let y=g*d-a;for(let w=0;w<c;w++){let T=w*p-r;m.push(T,-y,0),_.push(0,0,1),f.push(w/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,T=y+c*(g+1),C=y+1+c*(g+1),E=y+1+c*g;x.push(w,T,E),x.push(T,C,E)}this.setIndex(x),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},rl=class n extends tn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/s,x=new L,m=new ke;for(let _=0;_<=s;_++){for(let f=0;f<=i;f++){let g=r+f/i*a;x.x=p*Math.cos(g),x.y=p*Math.sin(g),l.push(x.x,x.y,x.z),c.push(0,0,1),m.x=(x.x/t+1)/2,m.y=(x.y/t+1)/2,h.push(m.x,m.y)}p+=d}for(let _=0;_<s;_++){let f=_*(i+1);for(let g=0;g<i;g++){let y=g+f,w=y,T=y+i+1,C=y+i+2,E=y+1;o.push(w,T,E),o.push(T,C,E)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ki=class n extends tn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new L,d=new L,x=[],m=[],_=[],f=[];for(let g=0;g<=i;g++){let y=[],w=g/i,T=a+w*o,C=e*Math.cos(T),E=Math.sqrt(e*e-C*C),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let A=b/t,R=s+A*r;p.x=-E*Math.cos(R),p.y=C,p.z=E*Math.sin(R),m.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),f.push(A+v,1-w),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=h[g][y+1],T=h[g][y],C=h[g+1][y],E=h[g+1][y+1];(g!==0||a>0)&&x.push(w,T,E),(g!==i-1||l<Math.PI)&&x.push(T,C,E)}this.setIndex(x),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var al=class n extends tn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new L,x=new L,m=new L;for(let _=0;_<=i;_++){let f=a+_/i*o;for(let g=0;g<=s;g++){let y=g/s*r;x.x=(e+t*Math.cos(f))*Math.cos(y),x.y=(e+t*Math.cos(f))*Math.sin(y),x.z=t*Math.sin(f),c.push(x.x,x.y,x.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),m.subVectors(x,d).normalize(),h.push(m.x,m.y,m.z),p.push(g/s),p.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let g=(s+1)*_+f-1,y=(s+1)*(_-1)+f-1,w=(s+1)*(_-1)+f,T=(s+1)*_+f;l.push(g,y,T),l.push(y,w,T)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ig(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ig(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=kr(n[t]);for(let s in i)e[s]=i[s]}return e}function Ig(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Ax={clone:kr,merge:Vn},Wb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wb,this.fragmentShader=qb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=Vb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vu=class extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends xs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _u=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yu=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bu=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bf,endingEnd:Bf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Of:r=e,o=2*t-i;break;case Ff:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Of:a=e,l=2*i-t;break;case Ff:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,x=this._weightNext,m=(i-t)/(s-t),_=m*m,f=_*m,g=-d*f+2*d*_-d*m,y=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,w=(-1-x)*f+(1.5+x)*_+.5*m,T=x*f-x*_;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+y*a[c+C]+w*a[l+C]+T*a[p+C];return r}},Mu=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},Su=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Eu=class extends Qs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let m=(i-t)/(s-t),_=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*m;return r}let d=o*2,x=e-1;for(let m=0;m!==o;++m){let _=a[c+m],f=a[l+m],g=x*d+m*2,y=p[g],w=p[g+1],T=e*d+m*2,C=h[T],E=h[T+1],v=Xb(i,t,y,C,s);r[m]=Rx(v,_,w,E,f)}return r}};function Rx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function $b(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Xb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Rx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$b(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xc(e.settings)&&(i.settings={inTangents:_a(e.settings.inTangents,Array),outTangents:_a(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case lu:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case Uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return lu;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return Uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xc(this.settings)&&(Lg(this.settings.inTangents,e),Lg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xc(this.settings)&&(Dg(this.settings.inTangents,e),Dg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,x=p+i;for(let m=0;m!==i;++m){let _=t[p+m];if(_!==t[d+m]||_!==t[x+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let x=0;x!==i;++x)t[d+x]=t[p+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=lu;var er=class extends bi{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Vo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Tu.prototype.ValueTypeName="color";var wu=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};wu.prototype.ValueTypeName="number";var Au=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ol=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends bi{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Vo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ru=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Ru.prototype.ValueTypeName="vector";var Qc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ng(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ng(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ng(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let x=c[p],m=c[p+1];if(x.global&&(x.lastIndex=0),x.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wa=new Cu,Ba=class{constructor(e){this.manager=e!==void 0?e:Wa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=new WeakMap,Pu=class extends Ba{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=ya.get(a);p===void 0&&(p=[],ya.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=wa("img");function l(){h(),t&&t(this);let p=ya.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onLoad&&x.onLoad(this)}ya.delete(this),r.manager.itemEnd(e)}function c(p){h(),s&&s(p),Qc.remove(`image:${e}`);let d=ya.get(this)||[];for(let x=0;x<d.length;x++){let m=d[x];m.onError&&m.onError(p)}ya.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ll=class extends Ba{constructor(e){super(e)}load(e,t,i,s){let r=new kn,a=new Pu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Oa=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends Oa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Df=new ct,Ug=new L,Bg=new L,cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ug.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ug),Bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Df,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ta||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yc=new L,jc=new xi,ds=new L,ul=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yc,jc,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,jc,ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Yc,jc,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,jc,ds.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Js=new L,Og=new ke,Fg=new ke,In=class extends ul{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cu*2*Math.atan(Math.tan(af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,Og,Fg),t.subVectors(Fg,Og)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(af*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zf=class extends cl{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Dr=class extends Oa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hl=class extends ul{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kf=class extends cl{constructor(){super(new hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ba=-90,Ma=1,ka=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(ba,Ma,e,t);s.layers=this.layers,this.add(s);let r=new In(ba,Ma,e,t);r.layers=this.layers,this.add(r);let a=new In(ba,Ma,e,t);a.layers=this.layers,this.add(a);let o=new In(ba,Ma,e,t);o.layers=this.layers,this.add(o);let l=new In(ba,Ma,e,t);l.layers=this.layers,this.add(l);let c=new In(ba,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,x),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Iu=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xp="\\[\\]\\.:\\/",Yb=new RegExp("["+xp+"]","g"),vp="[^"+xp+"]",jb="[^"+xp.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",vp),Jb=/(WCOD+)?/.source.replace("WCOD",jb),Kb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vp),Qb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vp),eM=new RegExp("^"+Zb+Jb+Kb+Qb+"$"),tM=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],Hf=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yb,"")}static parseTrackName(e){let t=eM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(i)||Zc.includes(t.objectIndex)||Zc.includes(s)||Zc.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Hf;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KA=new Float32Array(1);var zg=new ct,Nr=class{constructor(e,t,i=0,s=1/0){this.ray=new Pr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zg),this}intersectObject(e,t=!0,i=[]){return Gf(e,this,i,t),i.sort(kg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Gf(e[s],this,i,t);return i.sort(kg),i}};function kg(n,e){return n.distance-e.distance}function Gf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Gf(r[a],e,t,!0)}}var dl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ep=class Ep{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ep.prototype.isMatrix2=!0;var Vf=Ep;function _p(n,e,t,i){let s=nM(i);switch(t){case cp:return n*e;case Fu:return n*e/s.components*s.byteLength;case zu:return n*e/s.components*s.byteLength;case sr:return n*e*2/s.components*s.byteLength;case ku:return n*e*2/s.components*s.byteLength;case up:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case Hu:return n*e*4/s.components*s.byteLength;case gl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vu:case qu:return Math.max(n,16)*Math.max(e,8)/4;case Gu:case Wu:return Math.max(n,8)*Math.max(e,8)/2;case $u:case Xu:case ju:case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yu:case yl:case Ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dh:case fh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bl:case xh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nM(n){switch(n){case ii:case rp:return{byteLength:1,components:1};case Va:case ap:case es:return{byteLength:2,components:1};case Bu:case Ou:return{byteLength:2,components:4};case Qi:case Uu:case si:return{byteLength:4,components:1};case op:case lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sM(n){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,d=h.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,h,p),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let p=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,p);else{d.sort(s);let x=0;for(let m=1;m<d.length;m++){let _=d[x],f=d[m];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++x,d[x]=f)}d.length=x+1;for(let m=0,_=d.length;m<_;m++){let f=d[m];n.bufferSubData(h,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var rM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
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
#endif`,oM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hM=`#ifdef USE_AOMAP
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
#endif`,dM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fM=`#ifdef USE_BATCHING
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
#endif`,pM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vM=`#ifdef USE_IRIDESCENCE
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
#endif`,_M=`#ifdef USE_BUMPMAP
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
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,TM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,AM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RM=`#define PI 3.141592653589793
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
} // validated`,CM=`vec3 transformedNormal = objectNormal;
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
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NM="gl_FragColor = linearToOutputTexel( gl_FragColor );",UM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,HM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qM=`#ifdef USE_GRADIENTMAP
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
}`,$M=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,XM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ZM=`#ifdef USE_ANISOTROPY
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
#endif`,JM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t1=`PhysicalMaterial material;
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
#endif`,n1=`uniform sampler2D dfgLUT;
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
}`,i1=`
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p1=`#if defined( USE_POINTS_UV )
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
#endif`,m1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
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
#endif`,_1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A1=`#ifdef USE_NORMALMAP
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
#endif`,R1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V1=`float getShadowMask() {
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
}`,W1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,Y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rS=`uniform sampler2D t2D;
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
}`,aS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oS=`uniform float backgroundBlurriness;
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
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uS=`#include <common>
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
}`,hS=`#if DEPTH_PACKING == 3200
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
}`,dS=`#define DISTANCE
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
}`,fS=`#define DISTANCE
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`uniform float scale;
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
}`,xS=`uniform vec3 diffuse;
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
}`,vS=`#include <common>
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
}`,_S=`uniform vec3 diffuse;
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
}`,yS=`#define LAMBERT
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
}`,bS=`#define LAMBERT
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
}`,MS=`#define MATCAP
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
}`,SS=`#define MATCAP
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
}`,ES=`#define NORMAL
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
}`,TS=`#define NORMAL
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
}`,wS=`#define PHONG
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
}`,AS=`#define PHONG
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
}`,RS=`#define STANDARD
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
}`,CS=`#define STANDARD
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
}`,PS=`#define TOON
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
}`,IS=`#define TOON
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
}`,LS=`uniform float size;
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
}`,DS=`uniform vec3 diffuse;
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
}`,NS=`#include <common>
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
}`,US=`uniform vec3 color;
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
}`,BS=`uniform float rotation;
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
}`,OS=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:rM,alphahash_pars_fragment:aM,alphamap_fragment:oM,alphamap_pars_fragment:lM,alphatest_fragment:cM,alphatest_pars_fragment:uM,aomap_fragment:hM,aomap_pars_fragment:dM,batching_pars_vertex:fM,batching_vertex:pM,begin_vertex:mM,beginnormal_vertex:gM,bsdfs:xM,iridescence_fragment:vM,bumpmap_pars_fragment:_M,clipping_planes_fragment:yM,clipping_planes_pars_fragment:bM,clipping_planes_pars_vertex:MM,clipping_planes_vertex:SM,color_fragment:EM,color_pars_fragment:TM,color_pars_vertex:wM,color_vertex:AM,common:RM,defaultnormal_vertex:CM,displacementmap_pars_vertex:PM,displacementmap_vertex:IM,emissivemap_fragment:LM,emissivemap_pars_fragment:DM,colorspace_fragment:NM,colorspace_pars_fragment:UM,envmap_fragment:BM,envmap_common_pars_fragment:OM,envmap_pars_fragment:FM,envmap_pars_vertex:zM,envmap_physical_pars_fragment:ZM,envmap_vertex:kM,fog_vertex:HM,fog_pars_vertex:GM,fog_fragment:VM,fog_pars_fragment:WM,gradientmap_pars_fragment:qM,lightmap_pars_fragment:$M,lights_lambert_fragment:XM,lights_lambert_pars_fragment:YM,lights_pars_begin:jM,lights_toon_fragment:JM,lights_toon_pars_fragment:KM,lights_phong_fragment:QM,lights_phong_pars_fragment:e1,lights_physical_fragment:t1,lights_physical_pars_fragment:n1,lights_fragment_begin:i1,lights_fragment_maps:s1,lights_fragment_end:r1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:u1,map_fragment:h1,map_pars_fragment:d1,map_particle_fragment:f1,map_particle_pars_fragment:p1,metalnessmap_fragment:m1,metalnessmap_pars_fragment:g1,morphinstance_vertex:x1,morphcolor_vertex:v1,morphnormal_vertex:_1,morphtarget_pars_vertex:y1,morphtarget_vertex:b1,normal_fragment_begin:M1,normal_fragment_maps:S1,normal_pars_fragment:E1,normal_pars_vertex:T1,normal_vertex:w1,normalmap_pars_fragment:A1,clearcoat_normal_fragment_begin:R1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:I1,opaque_fragment:L1,packing:D1,premultiplied_alpha_fragment:N1,project_vertex:U1,dithering_fragment:B1,dithering_pars_fragment:O1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:H1,shadowmap_vertex:G1,shadowmask_pars_fragment:V1,skinbase_vertex:W1,skinning_pars_vertex:q1,skinning_vertex:$1,skinnormal_vertex:X1,specularmap_fragment:Y1,specularmap_pars_fragment:j1,tonemapping_fragment:Z1,tonemapping_pars_fragment:J1,transmission_fragment:K1,transmission_pars_fragment:Q1,uv_pars_fragment:eS,uv_pars_vertex:tS,uv_vertex:nS,worldpos_vertex:iS,background_vert:sS,background_frag:rS,backgroundCube_vert:aS,backgroundCube_frag:oS,cube_vert:lS,cube_frag:cS,depth_vert:uS,depth_frag:hS,distance_vert:dS,distance_frag:fS,equirect_vert:pS,equirect_frag:mS,linedashed_vert:gS,linedashed_frag:xS,meshbasic_vert:vS,meshbasic_frag:_S,meshlambert_vert:yS,meshlambert_frag:bS,meshmatcap_vert:MS,meshmatcap_frag:SS,meshnormal_vert:ES,meshnormal_frag:TS,meshphong_vert:wS,meshphong_frag:AS,meshphysical_vert:RS,meshphysical_frag:CS,meshtoon_vert:PS,meshtoon_frag:IS,points_vert:LS,points_frag:DS,shadow_vert:NS,shadow_frag:US,sprite_vert:BS,sprite_frag:OS},El=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Ur});r.uniforms.tEquirect.value=t;let a=new re(s,r),o=t.minFilter;return t.minFilter===Fr&&(t.minFilter=jn),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Sh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ka(1,10,null),this._boxMesh=new re(new ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Fs||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Px(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Px(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eh(n,e,t){return new El(n,{minFilter:Fr,generateMipmaps:e,type:es,colorSpace:Wo,depthBuffer:t})}function $a(n,e,t){return new Ui({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Ln,blending:Ur,depthTest:!1,depthWrite:!1})}function Cx(n){return $a(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Px(n){return $a(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var FS=256,Ix=256,zS=512,Ap=class{constructor(e){this._cubeMapGenerator=new Sh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_h(6/r),16),FS),o=Math.min(2*a,Ix),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Eh(a,!1,!1),i.texture.minFilter=jn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kS());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fs||e.mapping===ir?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_h(s),Ix),zS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function kS(){return $a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},bs={basic:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Vn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Vn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Re(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Vn([Ee.points,Ee.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Vn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Vn([Ee.common,Ee.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Vn([Ee.sprite,Ee.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Vn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Vn([Ee.lights,Ee.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};bs.physical={uniforms:Vn([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var bh={r:0,b:0,g:0},HS=new ct,Jx=new Qe;Jx.set(-1,0,0,0,1,0,0,0,1);function GS(n,e,t,i,s,r){let a=new Re(0),o=s===!0?0:1,l,c,h=null,p=0,d=null,x=new WeakMap,m=null;function _(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let v=E.mapping;(v===Fs||v===ir||v===pl||v===ml)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(C):E=e.get(E)}return E}function f(C){let E=C.background,v=x.get(C);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},x.set(C,v));let b=C.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==b){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new Ap(n)),v.renderTarget=m.fromTexture(E,b,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(C){let E=!1,v=_(C);v===null?w(a,o):v&&v.isColor&&(w(v,1),E=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(C,E){let v=_(E);v&&v.isCubeTexture?(c===void 0&&(c=new re(new ut(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:kr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(HS.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jx),c.material.toneMapped=vt.getTransfer(v.colorSpace)!==Lt,(h!==v||p!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new re(new Gn(2,2),new Ui({name:"BackgroundMaterial",uniforms:kr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=vt.getTransfer(v.colorSpace)!==Lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,E){C.getRGB(bh,gp(n)),t.buffers.color.setClear(bh.r,bh.g,bh.b,E,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(a,o)},render:g,addToRenderList:y,dispose:T}}function VS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,D,N,O,z){let q=!1,G=p(P,O,N,D);r!==G&&(r=G,c(r.object)),q=x(P,O,N,z),q&&m(P,O,N,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,T(P,D,N,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function p(P,D,N,O){let z=O.wireframe===!0,q=i[D.id];q===void 0&&(q={},i[D.id]=q);let G=P.isInstancedMesh===!0?P.id:0,ee=q[G];ee===void 0&&(ee={},q[G]=ee);let $=ee[N.id];$===void 0&&($={},ee[N.id]=$);let K=$[z];return K===void 0&&(K=d(l()),$[z]=K),K}function d(P){let D=[],N=[],O=[];for(let z=0;z<t;z++)D[z]=0,N[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:O,object:P,attributes:{},index:null}}function x(P,D,N,O){let z=r.attributes,q=D.attributes,G=0,ee=N.getAttributes();for(let $ in ee)if(ee[$].location>=0){let _e=z[$],Pe=q[$];if(Pe===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Pe=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Pe=P.instanceColor)),_e===void 0||_e.attribute!==Pe||Pe&&_e.data!==Pe.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function m(P,D,N,O){let z={},q=D.attributes,G=0,ee=N.getAttributes();for(let $ in ee)if(ee[$].location>=0){let _e=q[$];_e===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor));let Pe={};Pe.attribute=_e,_e&&_e.data&&(Pe.data=_e.data),z[$]=Pe,G++}r.attributes=z,r.attributesNum=G,r.index=O}function _(){let P=r.newAttributes;for(let D=0,N=P.length;D<N;D++)P[D]=0}function f(P){g(P,0)}function g(P,D){let N=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;N[P]=1,O[P]===0&&(n.enableVertexAttribArray(P),O[P]=1),z[P]!==D&&(n.vertexAttribDivisor(P,D),z[P]=D)}function y(){let P=r.newAttributes,D=r.enabledAttributes;for(let N=0,O=D.length;N<O;N++)D[N]!==P[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function w(P,D,N,O,z,q,G){G===!0?n.vertexAttribIPointer(P,D,N,z,q):n.vertexAttribPointer(P,D,N,O,z,q)}function T(P,D,N,O){_();let z=O.attributes,q=N.getAttributes(),G=D.defaultAttributeValues;for(let ee in q){let $=q[ee];if($.location>=0){let K=z[ee];if(K===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let _e=K.normalized,Pe=K.itemSize,ht=e.get(K);if(ht===void 0)continue;let J=ht.buffer,Te=ht.type,Le=ht.bytesPerElement,We=Te===n.INT||Te===n.UNSIGNED_INT||K.gpuType===Uu;if(K.isInterleavedBufferAttribute){let we=K.data,st=we.isInterleavedBuffer===!0?we.stride:we.itemSize,hn=K.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let $e=0;$e<$.locationSize;$e++)g($.location+$e,we.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let $e=0;$e<$.locationSize;$e++)f($.location+$e);n.bindBuffer(n.ARRAY_BUFFER,J);for(let $e=0;$e<$.locationSize;$e++)w($.location+$e,Pe/$.locationSize,Te,_e,st*Le,(hn+Pe/$.locationSize*$e)*Le,We)}else{if(K.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)g($.location+we,K.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let we=0;we<$.locationSize;we++)f($.location+we);n.bindBuffer(n.ARRAY_BUFFER,J);for(let we=0;we<$.locationSize;we++)w($.location+we,Pe/$.locationSize,Te,_e,Pe*Le,Pe/$.locationSize*we*Le,We)}}else if(G!==void 0){let _e=G[ee];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv($.location,_e);break;case 3:n.vertexAttrib3fv($.location,_e);break;case 4:n.vertexAttrib4fv($.location,_e);break;default:n.vertexAttrib1fv($.location,_e)}}}}y()}function C(){A();for(let P in i){let D=i[P];for(let N in D){let O=D[N];for(let z in O){let q=O[z];for(let G in q)h(q[G].object),delete q[G];delete O[z]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let N in D){let O=D[N];for(let z in O){let q=O[z];for(let G in q)h(q[G].object),delete q[G];delete O[z]}}delete i[P.id]}function v(P){for(let D in i){let N=i[D];for(let O in N){let z=N[O];if(z[P.id]===void 0)continue;let q=z[P.id];for(let G in q)h(q[G].object),delete q[G];delete z[P.id]}}}function b(P){for(let D in i){let N=i[D],O=P.isInstancedMesh===!0?P.id:0,z=N[O];if(z!==void 0){for(let q in z){let G=z[q];for(let ee in G)h(G[ee].object),delete G[ee];delete z[q]}delete N[O],Object.keys(N).length===0&&delete i[D]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function WS(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let x=0;x<h;x++)d+=c[x];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Bi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ii&&v!==si&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:T,maxSamples:C,samples:E}}function $S(n){let e=this,t=null,i=0,s=!1,r=!1,a=new gi,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let x=p.length!==0||d||i!==0||s;return s=d,i=p.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,x){let m=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,g=n.get(p);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let y=r?0:i,w=y*4,T=g.clippingState||null;l.value=T,T=h(m,d,w,x);for(let C=0;C!==w;++C)T[C]=t[C];g.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,x,m){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,m!==!0||f===null){let g=x+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<g)&&(f=new Float32Array(g));for(let w=0,T=x;w!==_;++w,T+=4)a.copy(p[w]).applyMatrix4(y,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var Lx=256,XS=3,YS=20,Kx=256,Qx=16,jS=3,ZS=new L,JS=new Re,Th=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ZS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(JS));let f=new ka(i,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lx,_h(e))}_fromTexture(e,t){e.mapping===Fs||e.mapping===ir?this._setSize(e.image.length===0?Lx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Eh(e,!1,!1),i=Math.log2(e)-XS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=KS(),this._integrationMaterial=QS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-jS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function KS(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kx}u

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
	`)}function QS(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qx}},`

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
	`)}function eE(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YS}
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
	`)}function tE(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===pl||x===ml)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new El(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,m=x===pl||x===ml,_=x===Fs||x===ir;if(m||_){let f=t.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Th(n)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Th(n)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,x){return x===pl?d.mapping=Fs:x===ml&&(d.mapping=ir),d}function l(d){let x=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&x++;return x===m}function c(d){let x=d.target;x.removeEventListener("dispose",c);let m=e.get(x);m!==void 0&&(e.delete(x),m.dispose())}function h(d){let x=d.target;x.removeEventListener("dispose",h);let m=t.get(x);m!==void 0&&(t.delete(x),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function nE(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ps("WebGLRenderer: "+i+" extension not supported."),s}}}function iE(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let f in _)e.update(_[f],n.ARRAY_BUFFER)}function p(m){let _=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let y=_!==null?_.count:f.count-1,w=f.count>=65535?Zo:jo,T=new w(Math.ceil(y/3)*6,1),C=T.array;if(_!==null){let v=_.array;g=_.version;for(let b=0,A=0;b<y;b+=3){let R=v[b+0],P=v[b+1],D=v[b+2];C[A++]=R,C[A++]=P,C[A++]=P,C[A++]=D,C[A++]=D,C[A++]=R}}else{g=f.version;for(let v=0,b=0;v<y;v+=3){let A=v+0,R=v+1,P=v+2;C[b++]=A,C[b++]=R,C[b++]=R,C[b++]=P,C[b++]=P,C[b++]=A}}T.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,T)}function d(m){let _=r.get(m);if(_){let f=m.index;f!==null&&_.version<f.version&&p(m)}else p(m);return r.get(m)}function x(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:x}}function sE(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,p*a,x),t.update(d,i,x))}function h(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,x);let _=0;for(let f=0;f<x;f++)_+=d[f];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rE(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function aE(n,e,t){let i=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;x===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let T=o.attributes.position.count*w,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let E=new Float32Array(T*C*4*p),v=new Xo(E,T,C,p);v.type=si,v.needsUpdate=!0;let b=w*4;for(let R=0;R<p;R++){let P=f[R],D=g[R],N=y[R],O=T*C*4*R;for(let z=0;z<P.count;z++){let q=z*b;x===!0&&(s.fromBufferAttribute(P,z),E[O+q+0]=s.x,E[O+q+1]=s.y,E[O+q+2]=s.z,E[O+q+3]=0),m===!0&&(s.fromBufferAttribute(D,z),E[O+q+4]=s.x,E[O+q+5]=s.y,E[O+q+6]=s.z,E[O+q+7]=0),_===!0&&(s.fromBufferAttribute(N,z),E[O+q+8]=s.x,E[O+q+9]=s.y,E[O+q+10]=s.z,E[O+q+11]=N.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new ke(T,C)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];let m=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function oE(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var lE={[Zf]:"LINEAR_TONE_MAPPING",[Jf]:"REINHARD_TONE_MAPPING",[Kf]:"CINEON_TONE_MAPPING",[Qf]:"ACES_FILMIC_TONE_MAPPING",[tp]:"AGX_TONE_MAPPING",[np]:"NEUTRAL_TONE_MAPPING",[ep]:"CUSTOM_TONE_MAPPING"};function cE(n,e,t,i,s,r){let a=new Zn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let p=new vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,p),x=new hl(-1,1,1,-1,0,1),m=null,_=null,f=!1,g,y=null,w=[],T=!1,C=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let b=0;b<w.length;b++){let A=w[b];A.setSize&&A.setSize(E,v)}},this.setEffects=function(E){w=E,T=w.length>0&&w[0].isRenderPass===!0;let v=a.width,b=a.height;w.length>0&&o===null&&(o=new Zn(v,b,{type:es,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(v,b,{type:es,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Os(v,b),r===!0&&(c.format=_s,c.type=zr)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<w.length;R++){let P=w[R];P.setSize&&P.setSize(v,b),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,v){if(f||E.toneMapping===vs&&w.length===0)return!1;if(y=v,v!==null){let b=v.width,A=v.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return T===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=g,f=!0;let v=performance.now(),b=(v-C)/1e3;C=v;let A=a,R=o;for(let P=0;P<w.length;P++){let D=w[P];D.enabled!==!1&&(D.render(E,R,A,b),D.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,p.defines={},vt.getTransfer(m)===Lt&&(p.defines.SRGB_TRANSFER="");let P=lE[_];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(y),E.render(d,x),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var ev=new kn,tv=new Os(1,1),nv=new il(1),iv=new Xo,sv=new du,rv=new nl,Dx=[],Nx=[],Ux=new Float32Array(16),Bx=new Float32Array(9),Ox=new Float32Array(4);function Xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Dx[s];if(r===void 0&&(r=new Float32Array(s),Dx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ah(n,e){let t=Nx[e];t===void 0&&(t=new Int32Array(e),Nx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function dE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function fE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function pE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Ox.set(i),n.uniformMatrix2fv(this.addr,!1,Ox),_n(t,i)}}function mE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Bx.set(i),n.uniformMatrix3fv(this.addr,!1,Bx),_n(t,i)}}function gE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Ux.set(i),n.uniformMatrix4fv(this.addr,!1,Ux),_n(t,i)}}function xE(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function _E(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function yE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function bE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ME(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function SE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function EE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=fp,n.needsUpdate=!0),n}function TE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rh(tv):r=ev,t.setTexture2D(e||r,s)}function wE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sv,s)}function AE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rh(nv):r=rv,t.setTextureCube(e||r,s)}function RE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||iv,s)}function CE(n){switch(n){case 5126:return uE;case 35664:return hE;case 35665:return dE;case 35666:return fE;case 35674:return pE;case 35675:return mE;case 35676:return gE;case 5124:case 35670:return xE;case 35667:case 35671:return vE;case 35668:case 35672:return _E;case 35669:case 35673:return yE;case 5125:return bE;case 36294:return ME;case 36295:return SE;case 36296:return EE;case 35678:case 36198:case 36298:case 36306:case 35682:return TE;case 35679:case 36299:case 36307:return wE;case 35680:case 36300:case 36308:case 36293:return AE;case 36289:case 36303:case 36311:case 36292:return RE}}function PE(n,e){n.uniform1fv(this.addr,e)}function IE(n,e){let t=Xa(e,this.size,2);n.uniform2fv(this.addr,t)}function LE(n,e){let t=Xa(e,this.size,3);n.uniform3fv(this.addr,t)}function DE(n,e){let t=Xa(e,this.size,4);n.uniform4fv(this.addr,t)}function NE(n,e){let t=Xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function UE(n,e){let t=Xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function BE(n,e){let t=Xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function OE(n,e){n.uniform1iv(this.addr,e)}function FE(n,e){n.uniform2iv(this.addr,e)}function zE(n,e){n.uniform3iv(this.addr,e)}function kE(n,e){n.uniform4iv(this.addr,e)}function HE(n,e){n.uniform1uiv(this.addr,e)}function GE(n,e){n.uniform2uiv(this.addr,e)}function VE(n,e){n.uniform3uiv(this.addr,e)}function WE(n,e){n.uniform4uiv(this.addr,e)}function qE(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rh(tv):a=ev;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $E(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sv,r[a])}function XE(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rh(nv):a=rv;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function YE(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||iv,r[a])}function jE(n){switch(n){case 5126:return PE;case 35664:return IE;case 35665:return LE;case 35666:return DE;case 35674:return NE;case 35675:return UE;case 35676:return BE;case 5124:case 35670:return OE;case 35667:case 35671:return FE;case 35668:case 35672:return zE;case 35669:case 35673:return kE;case 5125:return HE;case 36294:return GE;case 36295:return VE;case 36296:return WE;case 35678:case 36198:case 36298:case 36306:case 35682:return qE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return XE;case 36289:case 36303:case 36311:case 36292:return YE}}var Rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=CE(t.type)}},Cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jE(t.type)}},Pp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Tp=/(\w+)(\])?(\[|\.)?/g;function Fx(n,e){n.seq.push(e),n.map[e.id]=e}function ZE(n,e,t){let i=n.name,s=i.length;for(Tp.lastIndex=0;;){let r=Tp.exec(i),a=Tp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fx(t,c===void 0?new Rp(o,n,e):new Cp(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Pp(o),Fx(t,p)),t=p}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ZE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function zx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var JE=37297,KE=0;function QE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var kx=new Qe;function eT(n){vt._getMatrix(kx,vt.workingColorSpace,n);let e=`mat3( ${kx.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case qo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+QE(n.getShaderSource(e),o)}else return r}function tT(n,e){let t=eT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nT={[Zf]:"Linear",[Jf]:"Reinhard",[Kf]:"Cineon",[Qf]:"ACESFilmic",[tp]:"AgX",[np]:"Neutral",[ep]:"Custom"};function iT(n,e){let t=nT[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mh=new L;function sT(){vt.getLuminanceCoefficients(Mh);let n=Mh.x.toFixed(4),e=Mh.y.toFixed(4),t=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function aT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Sl(n){return n!==""}function Gx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(n){return n.replace(lT,cT)}function cT(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ip(t)}var uT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wx(n){return n.replace(uT,hT)}function hT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var dT={[fl]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function fT(n){return dT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pT={[ir]:"ENVMAP_MODE_REFRACTION"};function mT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gT={[jf]:"ENVMAP_BLENDING_MULTIPLY",[ox]:"ENVMAP_BLENDING_MIX",[lx]:"ENVMAP_BLENDING_ADD"};function xT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gT[n.combine]||"ENVMAP_BLENDING_NONE"}function vT(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=fT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mT(t),p=xT(t),d=rT(t),x=aT(r),m=s.createProgram(),_,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sl).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sl).join(`
`),f.length>0&&(f+=`
`)):(_=[qx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),f=[qx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?ft.tonemapping_pars_fragment:"",t.toneMapping!==vs?iT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,tT("linearToOutputTexel",t.outputColorSpace),sT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sl).join(`
`)),a=Ip(a),a=Gx(a,t),a=Vx(a,t),o=Ip(o),o=Gx(o,t),o=Vx(o,t),a=Wx(a),o=Wx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+_+a,w=g+f+o,T=zx(s,s.VERTEX_SHADER,y),C=zx(s,s.FRAGMENT_SHADER,w);s.attachShader(m,T),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(C)||"",O=P.trim(),z=D.trim(),q=N.trim(),G=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,C);else{let $=Hx(s,T,"vertex"),K=Hx(s,C,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+$+`
`+K)}else O!==""?Ge("WebGLProgram: Program Info Log:",O):(z===""||q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:z,prefix:_},fragmentShader:{log:q,prefix:f}})}s.deleteShader(T),s.deleteShader(C),v=new qa(s,m),b=oT(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,JE)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KE++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=C,this}var _T=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dp(e),t.set(e,i)),i}},Dp=class{constructor(e){this.id=_T++,this.code=e,this.usedTimes=0}};function yT(n){return n===sr||n===yl||n===bl}function bT(n,e,t,i,s,r){let a=new Ca,o=new Lp,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,A,R,P,D){let N=R.fog,O=P.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||z,q),ee=d[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_e=K!==void 0?K.length:0,Pe=0;O.morphAttributes.position!==void 0&&(Pe=1),O.morphAttributes.normal!==void 0&&(Pe=2),O.morphAttributes.color!==void 0&&(Pe=3);let ht,J,Te,Le;if(ee){let Se=bs[ee];ht=Se.vertexShader,J=Se.fragmentShader}else{ht=v.vertexShader,J=v.fragmentShader;let Se=o.getVertexShaderStage(v),dt=o.getFragmentShaderStage(v);o.update(v,Se,dt),Te=Se.id,Le=dt.id}let We=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),st=P.isInstancedMesh===!0,hn=P.isBatchedMesh===!0,$e=!!v.map,Nt=!!v.matcap,Yt=!!G,gt=Yt&&G.isPMREMTexture===!0,Cn=!!v.aoMap,on=!!v.lightMap,Ci=!!v.bumpMap&&v.wireframe===!1,jt=!!v.normalMap,Wi=!!v.displacementMap,Pn=!!v.emissiveMap,fi=!!v.metalnessMap,Pi=!!v.roughnessMap,Ii=v.anisotropy>0,F=v.clearcoat>0,Li=v.diffuseRoughness>0,Zt=v.dispersion>0,Jt=v.retroreflectivity>0,pe=v.iridescence>0,gn=v.sheen>0,Xe=v.transmission>0,et=Ii&&!!v.anisotropyMap,I=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,te=Li&&!!v.diffuseRoughnessMap,Q=pe&&!!v.iridescenceMap,de=pe&&!!v.iridescenceThicknessMap,me=gn&&!!v.sheenColorMap,j=gn&&!!v.sheenRoughnessMap,Z=!!v.specularMap,fe=!!v.specularColorMap,Ie=!!v.specularIntensityMap,U=Xe&&!!v.transmissionMap,Y=Xe&&!!v.thicknessMap,ne=!!v.gradientMap,ce=!!v.alphaMap,ye=v.alphaTest>0,Me=!!v.alphaHash,Ye=!!v.extensions,ie=vs;v.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ie=n.toneMapping);let lt=gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:J,defines:v.defines,customVertexShaderID:Te,customFragmentShaderID:Le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:hn,batchingColor:hn&&P._colorsTexture!==null,instancing:st,instancingColor:st&&P.instanceColor!==null,instancingMorph:st&&P.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$e,matcap:Nt,envMap:Yt,envMapMode:Yt&&G.mapping,envMapPMREM:gt,envMapMaxLod:gt?lt.length-1:null,envMapSize:gt?lt[0].width:null,aoMap:Cn,lightMap:on,bumpMap:Ci,normalMap:jt,displacementMap:Wi,emissiveMap:Pn,normalMapObjectSpace:jt&&v.normalMapType===dx,normalMapTangentSpace:jt&&v.normalMapType===vh,packedNormalMap:jt&&v.normalMapType===vh&&yT(v.normalMap.format),metalnessMap:fi,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:et,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Li,diffuseRoughnessMap:te,dispersion:Zt,retroreflection:Jt,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:gn,sheenColorMap:me,sheenRoughnessMap:j,specularMap:Z,specularColorMap:fe,specularIntensityMap:Ie,transmission:Xe,transmissionMap:U,thicknessMap:Y,gradientMap:ne,opaque:v.transparent===!1&&v.blending===Ga&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ye,alphaHash:Me,combine:v.combine,mapUv:$e&&x(v.map.channel),aoMapUv:Cn&&x(v.aoMap.channel),lightMapUv:on&&x(v.lightMap.channel),bumpMapUv:Ci&&x(v.bumpMap.channel),normalMapUv:jt&&x(v.normalMap.channel),displacementMapUv:Wi&&x(v.displacementMap.channel),emissiveMapUv:Pn&&x(v.emissiveMap.channel),metalnessMapUv:fi&&x(v.metalnessMap.channel),roughnessMapUv:Pi&&x(v.roughnessMap.channel),anisotropyMapUv:et&&x(v.anisotropyMap.channel),clearcoatMapUv:I&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&x(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&x(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&x(v.sheenRoughnessMap.channel),specularMapUv:Z&&x(v.specularMap.channel),specularColorMapUv:fe&&x(v.specularColorMap.channel),specularIntensityMapUv:Ie&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:Y&&x(v.thicknessMap.channel),alphaMapUv:ce&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(jt||Ii),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&($e||ce),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&jt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:we,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:$e&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:Pn&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yt,flipSided:v.side===Ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||hn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(f(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function f(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let b=d[v.type],A;if(b){let R=bs[b];A=Ax.clone(R.uniforms)}else A=v.uniforms;return A}function w(v,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new vT(n,b,v,s),c.push(A),h.set(b,A)),A}function T(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:E}}function MT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ST(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $x(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function o(d,x,m,_,f,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:x,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=x,y.material=m,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=f,y.group=g),e++,y}function l(d,x,m,_,f,g,y){y.reversedDepth===!0&&(f=-f);let w=o(d,x,m,_,f,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(d,x,m,_,f,g){let y=o(d,x,m,_,f,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,x){t.length>1&&t.sort(d||ST),i.length>1&&i.sort(x||$x),s.length>1&&s.sort(x||$x)}function p(){for(let d=e,x=n.length;d<x;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function ET(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xx,n.set(i,[a])):s>=r.length?(a=new Xx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function TT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Re};break;case"SpotLight":t={position:new L,direction:new L,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function wT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var AT=0;function RT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CT(n){let e=new TT,t=wT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ct,a=new ct;function o(c){let h=0,p=0,d=0,x=0,m=0,_=0,f=0,g=0,y=0,w=0,T=0,C=0,E=0,v=0,b=0,A=0;c.sort(RT);for(let P=0,D=c.length;P<D;P++){let N=c[P],O=N.color,z=N.intensity,q=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===sr?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*z,p+=O.g*z,d+=O.b*z;else if(N.isSunLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,K=t.get(N);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=G;let _e=$.getViewportCount();for(let Pe=0;Pe<_e;Pe++)i.sunShadowMatrix[_+Pe]=$.getMatrix(Pe),i.sunShadowCascade[_+Pe]=$._cascadeData[Pe];_+=_e,m++}i.sun[x]=ee,x++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,K=t.get(N);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=N.shadow.matrix,C++}i.directional[f]=ee,f++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(O).multiplyScalar(z),ee.distance=q,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,i.spot[y]=ee;let $=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,$.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[y]=$.matrix,N.castShadow){let K=t.get(N);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=G,v++}y++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(O).multiplyScalar(z),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=ee,w++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let $=N.shadow,K=t.get(N);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=N.shadow.matrix,E++}i.point[g]=ee,g++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(z),ee.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[T]=ee,T++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==m||R.numDirectionalShadows!==C||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==b)&&(i.sun.length=x,i.directional.length=f,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=T,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,R.sunLength=x,R.directionalLength=f,R.pointLength=g,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=m,R.numDirectionalShadows=C,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=b,i.version=AT++)}function l(c,h){let p=0,d=0,x=0,m=0,_=0,f=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let T=c[y];if(T.isSunLight){let C=i.sun[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),p++}else if(T.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(T.isSpotLight){let C=i.spot[m];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let C=i.point[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),x++}else if(T.isHemisphereLight){let C=i.hemi[f];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function Yx(n){let e=new CT(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function PT(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yx(n),e.set(s,[o])):r>=a.length?(o=new Yx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var IT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LT=`uniform sampler2D shadow_pass;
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
}`,DT=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],NT=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],jx=new ct,Ml=new L,wp=new L;function UT(n,e,t){let i=new Ks,s=new ke,r=new ke,a=new wt,o=new _u,l=new yu,c={},h=t.maxTextureSize,p={[nr]:Ln,[Ln]:nr,[yt]:yt},d=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:IT,fragmentShader:LT}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let g=this.type;this.render=function(E,v,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Du&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fl);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ur),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=E.length;O<z;O++){let q=E[O],G=q.shadow;if(G===void 0){Ge("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ha){if(q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Zn(s.x,s.y,{format:sr,type:es,minFilter:jn,magFilter:jn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Os(s.x,s.y,si),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=ms,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en}else q.isPointLight?(G.map=new El(s.x),G.map.depthTexture=new il(s.x,Qi)):(G.map=new Zn(s.x,s.y),G.map.depthTexture=new Os(s.x,s.y,Qi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=ms,this.type===fl?(G.map.depthTexture.compareFunction=$?dp:hp,G.map.depthTexture.minFilter=jn,G.map.depthTexture.magFilter=jn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,b);let _e=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Pe=0;Pe<K;Pe++){let ht=G.getCamera(Pe);if(q.isPointLight){let J=G.camera,Te=G.matrix,Le=q.distance||J.far;Le!==J.far&&(J.far=Le,J.updateProjectionMatrix()),Ml.setFromMatrixPosition(q.matrixWorld),J.position.copy(Ml),wp.copy(J.position),wp.add(DT[Pe]),J.up.copy(NT[Pe]),J.lookAt(wp),J.updateMatrixWorld(),Te.makeTranslation(-Ml.x,-Ml.y,-Ml.z),jx.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jx,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(G.map),n.clear());let J=G.getViewport(Pe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}i=G.getFrustum(Pe),T(v,b,ht,q,_e,this.type)}G.isPointLightShadow!==!0&&this.type===Ha&&y(G,b),G.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(A,R,P)};function y(E,v){let b=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new Zn(s.x,s.y,{format:sr,type:es}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,b,d,_,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,b,x,_,null)}function w(E,v,b,A){let R=null,P=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=R.uuid,N=v.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let z=O[N];z===void 0&&(z=R.clone(),O[N]=z,v.addEventListener("dispose",C)),R=z}if(R.visible=v.visible,R.wireframe=v.wireframe,A===Ha?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=b}return R}function T(E,v,b,A,R,P){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Ha)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let O=e.update(E),z=E.material;if(Array.isArray(z)){let q=O.groups;for(let G=0,ee=q.length;G<ee;G++){let $=q[G],K=z[$.materialIndex];if(K&&K.visible){let _e=w(E,K,A,P);E.onBeforeShadow(n,E,v,b,O,_e,$),n.renderBufferDirect(b,null,O,_e,E,$),E.onAfterShadow(n,E,v,b,O,_e,$)}}}else if(z.visible){let q=w(E,z,A,P);E.onBeforeShadow(n,E,v,b,O,q,null),n.renderBufferDirect(b,null,O,q,E,null),E.onAfterShadow(n,E,v,b,O,q,null)}}let N=E.children;for(let O=0,z=N.length;O<z;O++)T(N[O],v,b,A,R,P)}function C(E){E.target.removeEventListener("dispose",C);for(let b in c){let A=c[b],R=E.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function BT(n,e){function t(){let U=!1,Y=new wt,ne=null,ce=new wt(0,0,0,0);return{setMask:function(ye){ne!==ye&&!U&&(n.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){U=ye},setClear:function(ye,Me,Ye,ie,lt){lt===!0&&(ye*=ie,Me*=ie,Ye*=ie),Y.set(ye,Me,Ye,ie),ce.equals(Y)===!1&&(n.clearColor(ye,Me,Ye,ie),ce.copy(Y))},reset:function(){U=!1,ne=null,ce.set(-1,0,0,0)}}}function i(){let U=!1,Y=!1,ne=null,ce=null,ye=null;return{setReversed:function(Me){if(Y!==Me){let Ye=e.get("EXT_clip_control");Me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Y=Me;let ie=ye;ye=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(Me){Me?we(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!U&&(n.depthMask(Me),ne=Me)},setFunc:function(Me){if(Y&&(Me=Mx[Me]),ce!==Me){switch(Me){case eu:n.depthFunc(n.NEVER);break;case tu:n.depthFunc(n.ALWAYS);break;case nu:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case iu:n.depthFunc(n.EQUAL);break;case su:n.depthFunc(n.GEQUAL);break;case ru:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Me}},setLocked:function(Me){U=Me},setClear:function(Me){ye!==Me&&(ye=Me,Y&&(Me=1-Me),n.clearDepth(Me))},reset:function(){U=!1,ne=null,ce=null,ye=null,Y=!1}}}function s(){let U=!1,Y=null,ne=null,ce=null,ye=null,Me=null,Ye=null,ie=null,lt=null;return{setTest:function(Be){U||(Be?we(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(Be){Y!==Be&&!U&&(n.stencilMask(Be),Y=Be)},setFunc:function(Be,Se,dt){(ne!==Be||ce!==Se||ye!==dt)&&(n.stencilFunc(Be,Se,dt),ne=Be,ce=Se,ye=dt)},setOp:function(Be,Se,dt){(Me!==Be||Ye!==Se||ie!==dt)&&(n.stencilOp(Be,Se,dt),Me=Be,Ye=Se,ie=dt)},setLocked:function(Be){U=Be},setClear:function(Be){lt!==Be&&(n.clearStencil(Be),lt=Be)},reset:function(){U=!1,Y=null,ne=null,ce=null,ye=null,Me=null,Ye=null,ie=null,lt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},d={},x=new WeakMap,m=[],_=null,f=!1,g=null,y=null,w=null,T=null,C=null,E=null,v=null,b=new Re(0,0,0),A=0,R=!1,P=null,D=null,N=null,O=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),G=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=ee>=2);let K=null,_e={},Pe=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),J=new wt().fromArray(Pe),Te=new wt().fromArray(ht);function Le(U,Y,ne,ce){let ye=new Uint8Array(4),Me=n.createTexture();n.bindTexture(U,Me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<ne;Ye++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(Y+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Me}let We={};We[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(Ea),jt(!1),Wi(Wf),we(n.CULL_FACE),on(Ur);function we(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function st(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function hn(U,Y){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Y&&d[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),d[n.DRAW_FRAMEBUFFER]=Y,d[n.READ_FRAMEBUFFER]=Y,!0):d[U]===Y?!1:(n.bindFramebuffer(U,Y),d[U]=Y,!0)}function $e(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Nt(U,Y){let ne=m,ce=!1;if(U){ne=x.get(Y),ne===void 0&&(ne=[],x.set(Y,ne));let ye=U.textures;if(ne.length!==ye.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ye=ye.length;Me<Ye;Me++)ne[Me]=n.COLOR_ATTACHMENT0+Me;ne.length=ye.length,ce=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ne)}function Yt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let gt={[Or]:n.FUNC_ADD,[Wg]:n.FUNC_SUBTRACT,[qg]:n.FUNC_REVERSE_SUBTRACT};gt[$g]=n.MIN,gt[Xg]=n.MAX;let Cn={[Yg]:n.ZERO,[jg]:n.ONE,[Zg]:n.SRC_COLOR,[Xf]:n.SRC_ALPHA,[nx]:n.SRC_ALPHA_SATURATE,[ex]:n.DST_COLOR,[Kg]:n.DST_ALPHA,[Jg]:n.ONE_MINUS_SRC_COLOR,[Yf]:n.ONE_MINUS_SRC_ALPHA,[tx]:n.ONE_MINUS_DST_COLOR,[Qg]:n.ONE_MINUS_DST_ALPHA,[ix]:n.CONSTANT_COLOR,[sx]:n.ONE_MINUS_CONSTANT_COLOR,[rx]:n.CONSTANT_ALPHA,[ax]:n.ONE_MINUS_CONSTANT_ALPHA};function on(U,Y,ne,ce,ye,Me,Ye,ie,lt,Be){if(U===Ur){f===!0&&(st(n.BLEND),f=!1);return}if(f===!1&&(we(n.BLEND),f=!0),U!==Vg){if(U!==g||Be!==R){if((y!==Or||C!==Or)&&(n.blendEquation(n.FUNC_ADD),y=Or,C=Or),Be)switch(U){case Ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Br:n.blendFunc(n.ONE,n.ONE);break;case qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $f:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",U);break}else switch(U){case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qf:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $f:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",U);break}w=null,T=null,E=null,v=null,b.set(0,0,0),A=0,g=U,R=Be}return}ye=ye||Y,Me=Me||ne,Ye=Ye||ce,(Y!==y||ye!==C)&&(n.blendEquationSeparate(gt[Y],gt[ye]),y=Y,C=ye),(ne!==w||ce!==T||Me!==E||Ye!==v)&&(n.blendFuncSeparate(Cn[ne],Cn[ce],Cn[Me],Cn[Ye]),w=ne,T=ce,E=Me,v=Ye),(ie.equals(b)===!1||lt!==A)&&(n.blendColor(ie.r,ie.g,ie.b,lt),b.copy(ie),A=lt),g=U,R=!1}function Ci(U,Y){U.side===yt?st(n.CULL_FACE):we(n.CULL_FACE);let ne=U.side===Ln;Y&&(ne=!ne),jt(ne),U.blending===Ga&&U.transparent===!1?on(Ur):on(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ce=U.stencilWrite;o.setTest(ce),ce&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fi(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function Wi(U){U!==Hg?(we(n.CULL_FACE),U!==D&&(U===Wf?n.cullFace(n.BACK):U===Gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),D=U}function Pn(U){U!==N&&(G&&n.lineWidth(U),N=U)}function fi(U,Y,ne){U?(we(n.POLYGON_OFFSET_FILL),(O!==Y||z!==ne)&&(O=Y,z=ne,a.getReversed()&&(Y=-Y,ne=-ne),n.polygonOffset(Y,ne))):st(n.POLYGON_OFFSET_FILL)}function Pi(U){U?we(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Ii(U){U===void 0&&(U=n.TEXTURE0+q-1),K!==U&&(n.activeTexture(U),K=U)}function F(U,Y,ne){ne===void 0&&(K===null?ne=n.TEXTURE0+q-1:ne=K);let ce=_e[ne];ce===void 0&&(ce={type:void 0,texture:void 0},_e[ne]=ce),(ce.type!==U||ce.texture!==Y)&&(K!==ne&&(n.activeTexture(ne),K=ne),n.bindTexture(U,Y||We[U]),ce.type=U,ce.texture=Y)}function Li(){let U=_e[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Zt(){try{n.compressedTexImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function pe(){try{n.texSubImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function gn(){try{n.texSubImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function I(){try{n.texStorage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function k(){try{n.texImage2D(...arguments)}catch(U){qe("WebGLState:",U)}}function te(){try{n.texImage3D(...arguments)}catch(U){qe("WebGLState:",U)}}function Q(U){return p[U]!==void 0?p[U]:n.getParameter(U)}function de(U,Y){p[U]!==Y&&(n.pixelStorei(U,Y),p[U]=Y)}function me(U){J.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function j(U){Te.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Te.copy(U))}function Z(U,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let ce=ne.get(U);ce===void 0&&(ce=n.getUniformBlockIndex(Y,U.name),n.uniformBlockBinding(Y,ce,ce),ne.set(U,ce))}function fe(U,Y,ne){let ye=c.get(Y).get(U);l[ye]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ne),l[ye]=ne)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},K=null,_e={},d={},l={},x=new WeakMap,m=[],_=null,f=!1,g=null,y=null,w=null,T=null,C=null,E=null,v=null,b=new Re(0,0,0),A=0,R=!1,P=null,D=null,N=null,O=null,z=null,J.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:st,bindFramebuffer:hn,getBoundFramebuffer:$e,drawBuffers:Nt,useProgram:Yt,setBlending:on,setMaterial:Ci,setFlipSided:jt,setCullFace:Wi,setLineWidth:Pn,setPolygonOffset:fi,setScissorTest:Pi,activeTexture:Ii,bindTexture:F,unbindTexture:Li,compressedTexImage2D:Zt,compressedTexImage3D:Jt,texImage2D:k,texImage3D:te,pixelStorei:de,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:fe,texStorage2D:I,texStorage3D:M,texSubImage2D:pe,texSubImage3D:gn,compressedTexSubImage2D:Xe,compressedTexSubImage3D:et,scissor:me,viewport:j,reset:Ie}}function OT(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,p=new Set,d,x=new WeakMap,m=new Set,_=new FinalizationRegistry(I=>m.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return f?new OffscreenCanvas(I,M):wa("canvas")}function y(I,M,k){let te=1,Q=et(I);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let de=Math.floor(te*Q.width),me=Math.floor(te*Q.height);d===void 0&&(d=g(de,me));let j=M?g(de,me):d;return j.width=de,j.height=me,j.getContext("2d").drawImage(I,0,0,de,me),Ge("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+me+")."),j}else return"data"in I&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function w(I){return I.type===si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){n.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,M,k,te,Q,de=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;te&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8),k===n.UNSIGNED_SHORT&&me&&(j=me.R16_EXT),k===n.SHORT&&me&&(j=me.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),M===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8),k===n.UNSIGNED_SHORT&&me&&(j=me.RG16_EXT),k===n.SHORT&&me&&(j=me.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&me&&(j=me.RGB16_EXT),k===n.SHORT&&me&&(j=me.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let Z=de?qo:vt.getTransfer(Q);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=Z===Lt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&me&&(j=me.RGBA16_EXT),k===n.SHORT&&me&&(j=me.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(I,M){let k;return I?M===null||M===Qi||M===zr?k=n.DEPTH24_STENCIL8:M===si?k=n.DEPTH32F_STENCIL8:M===Va&&(k=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===zr?k=n.DEPTH_COMPONENT24:M===si?k=n.DEPTH_COMPONENT32F:M===Va&&(k=n.DEPTH_COMPONENT16),k}function b(I,M){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==jn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function A(I){let M=new WeakRef(I);i.get(I).__ref=M,m.add(M),_.register(I,M,M)}function R(I){let M=i.get(I).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function P(I){N(I.target)}function D(I){O(I.target)}function N(I){I.removeEventListener("dispose",P),R(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function O(I){I.removeEventListener("dispose",D),R(I),ee(I)}function z(){for(let I of m){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):N(M))}m.clear(),p.clear()}function q(I){let M=i.get(I);if(M.__webglInit===void 0)return;let k=I.source,te=x.get(k);if(te){let Q=te[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(I),Object.keys(te).length===0&&x.delete(k)}i.remove(I)}function G(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let k=I.source,te=x.get(k);delete te[M.__cacheKey],a.memory.textures--}function ee(I){let M=i.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=I.depthTexture;if(k&&k.renderTarget===I&&N(k),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let de=0;de<M.__webglFramebuffer[Q].length;de++)n.deleteFramebuffer(M.__webglFramebuffer[Q][de]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=I.textures;for(let Q=0,de=te.length;Q<de;Q++){let me=i.get(te[Q]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(I)}let $=0;function K(){$=0}function _e(){return $}function Pe(I){$=I}function ht(){let I=$;return I>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function J(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Te(I,M){let k=i.get(I);if(I.isVideoTexture&&gn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let te=I.image;if(te===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{on(k,I,M);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Le(I,M){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){on(k,I,M);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function We(I,M){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){on(k,I,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function we(I,M){let k=i.get(I);if(I.version>0&&k.__version!==I.version){Ci(k,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let st={[Cr]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[ou]:n.MIRRORED_REPEAT},hn={[en]:n.NEAREST,[Nu]:n.NEAREST_MIPMAP_NEAREST,[sp]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[ux]:n.LINEAR_MIPMAP_NEAREST,[Fr]:n.LINEAR_MIPMAP_LINEAR},$e={[px]:n.NEVER,[fp]:n.ALWAYS,[mx]:n.LESS,[hp]:n.LEQUAL,[gx]:n.EQUAL,[dp]:n.GEQUAL,[xx]:n.GREATER,[vx]:n.NOTEQUAL};function Nt(I,M){let k=M.magFilter,te=M.minFilter;if(M.type===si&&M.format!==ms&&M.format!==_s&&e.has("OES_texture_float_linear")===!1&&((k!==en||te!==en&&te!==Nu)&&ps("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=en,te=te!==en&&te!==jn&&M.mipmaps.length>0?Nu:en),n.texParameteri(I,n.TEXTURE_WRAP_S,st[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,hn[k]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,hn[te]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,$e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==sp&&M.minFilter!==Fr||M.type===si&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Yt(I,M){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",P),A(M));let te=M.source,Q=x.get(te);Q===void 0&&(Q={},x.set(te,Q));let de=J(M);if(de!==I.__cacheKey){Q[de]===void 0&&(Q[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[de].usedTimes++;let me=Q[I.__cacheKey];me!==void 0&&(Q[I.__cacheKey].usedTimes--,me.usedTimes===0&&G(M)),I.__cacheKey=de,I.__webglTexture=Q[de].texture}return k}function gt(I,M,k){return Math.floor(Math.floor(I/k)/M)}function Cn(I,M,k,te){let de=I.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,te,M.data);else{de.sort((Ie,U)=>Ie.start-U.start);let me=0;for(let Ie=1;Ie<de.length;Ie++){let U=de[me],Y=de[Ie],ne=U.start+U.count,ce=gt(Y.start,M.width,4),ye=gt(U.start,M.width,4);Y.start<=ne+1&&ce===ye&&gt(Y.start+Y.count-1,M.width,4)===ce?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++me,de[me]=Y)}de.length=me+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ie=0,U=de.length;Ie<U;Ie++){let Y=de[Ie],ne=Math.floor(Y.start/4),ce=Math.ceil(Y.count/4),ye=ne%M.width,Me=Math.floor(ne/M.width),Ye=ce,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,ye,Me,Ye,ie,k,te,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function on(I,M,k){let te=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=n.TEXTURE_3D);let Q=Yt(I,M),de=M.source;t.bindTexture(te,I.__webglTexture,n.TEXTURE0+k);let me=i.get(de);if(de.version!==me.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=vt.getPrimaries(vt.workingColorSpace),lt=M.colorSpace===zs?null:vt.getPrimaries(M.colorSpace),Be=M.colorSpace===zs||ie===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=y(M.image,!1,s.maxTextureSize);Z=Xe(M,Z);let fe=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),U=E(M.internalFormat,fe,Ie,M.normalized,M.colorSpace,M.isVideoTexture);Nt(te,M);let Y,ne=M.mipmaps,ce=M.isVideoTexture!==!0,ye=me.__version===void 0||Q===!0,Me=de.dataReady,Ye=b(M,Z);if(M.isDepthTexture)U=v(M.format===_s,M.type),ye&&(ce?t.texStorage2D(n.TEXTURE_2D,1,U,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,U,Z.width,Z.height,0,fe,Ie,null));else if(M.isDataTexture)if(ne.length>0){ce&&ye&&t.texStorage2D(n.TEXTURE_2D,Ye,U,ne[0].width,ne[0].height);for(let ie=0,lt=ne.length;ie<lt;ie++)Y=ne[ie],ce?Me&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Ie,Y.data):t.texImage2D(n.TEXTURE_2D,ie,U,Y.width,Y.height,0,fe,Ie,Y.data);M.generateMipmaps=!1}else ce?(ye&&t.texStorage2D(n.TEXTURE_2D,Ye,U,Z.width,Z.height),Me&&Cn(M,Z,fe,Ie)):t.texImage2D(n.TEXTURE_2D,0,U,Z.width,Z.height,0,fe,Ie,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,U,ne[0].width,ne[0].height,Z.depth);for(let ie=0,lt=ne.length;ie<lt;ie++)if(Y=ne[ie],M.format!==Bi)if(fe!==null)if(ce){if(Me)if(M.layerUpdates.size>0){let Be=_p(Y.width,Y.height,M.format,M.type);for(let Se of M.layerUpdates){let dt=Y.data.subarray(Se*Be/Y.data.BYTES_PER_ELEMENT,(Se+1)*Be/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Se,Y.width,Y.height,1,fe,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,Z.depth,fe,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,U,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,Z.depth,fe,Ie,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,U,Y.width,Y.height,Z.depth,0,fe,Ie,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ce&&ye&&t.texStorage2D(n.TEXTURE_2D,Ye,U,ne[0].width,ne[0].height);for(let ie=0,lt=ne.length;ie<lt;ie++)Y=ne[ie],M.format!==Bi?fe!==null?ce?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,U,Y.width,Y.height,0,Y.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Ie,Y.data):t.texImage2D(n.TEXTURE_2D,ie,U,Y.width,Y.height,0,fe,Ie,Y.data)}else if(M.isDataArrayTexture)if(ce){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,U,Z.width,Z.height,Z.depth),Me)if(M.layerUpdates.size>0){let ie=_p(Z.width,Z.height,M.format,M.type);for(let lt of M.layerUpdates){let Be=Z.data.subarray(lt*ie/Z.data.BYTES_PER_ELEMENT,(lt+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,Z.width,Z.height,1,fe,Ie,Be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,fe,Ie,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,Z.width,Z.height,Z.depth,0,fe,Ie,Z.data);else if(M.isData3DTexture)ce?(ye&&t.texStorage3D(n.TEXTURE_3D,Ye,U,Z.width,Z.height,Z.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,fe,Ie,Z.data)):t.texImage3D(n.TEXTURE_3D,0,U,Z.width,Z.height,Z.depth,0,fe,Ie,Z.data);else if(M.isFramebufferTexture){if(ye)if(ce)t.texStorage2D(n.TEXTURE_2D,Ye,U,Z.width,Z.height);else{let ie=Z.width,lt=Z.height;for(let Be=0;Be<Ye;Be++)t.texImage2D(n.TEXTURE_2D,Be,U,ie,lt,0,fe,Ie,null),ie>>=1,lt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),p.add(M),ie.onpaint=dt=>{let dn=dt.changedElements;for(let qi of p)dn.includes(qi.image)&&(qi.needsUpdate=!0)},ie.requestPaint();return}let lt;try{lt=ie.getElementImageDefaultSize(Z)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;ie.requestPaint();return}let Be=Math.ceil(lt.width),Se=Math.ceil(lt.height);if(Be===0||Se===0)return;(ye||I.__width!==Be||I.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Be,I.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Be,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ce&&ye){let ie=et(ne[0]);t.texStorage2D(n.TEXTURE_2D,Ye,U,ie.width,ie.height)}for(let ie=0,lt=ne.length;ie<lt;ie++)Y=ne[ie],ce?Me&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe,Ie,Y):t.texImage2D(n.TEXTURE_2D,ie,U,fe,Ie,Y);M.generateMipmaps=!1}else if(ce){if(ye){let ie=et(Z);t.texStorage2D(n.TEXTURE_2D,Ye,U,ie.width,ie.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ie,Z)}else t.texImage2D(n.TEXTURE_2D,0,U,fe,Ie,Z);w(M)&&M.mipmapsAutoUpdate===!0&&T(te),me.__version=de.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ci(I,M,k){if(M.image.length!==6)return;let te=Yt(I,M),Q=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let de=i.get(Q);if(Q.version!==de.__version||te===!0){t.activeTexture(n.TEXTURE0+k);let me=vt.getPrimaries(vt.workingColorSpace),j=M.colorSpace===zs?null:vt.getPrimaries(M.colorSpace),Z=M.colorSpace===zs||me===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ie=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Se=0;Se<6;Se++)!fe&&!Ie?U[Se]=y(M.image[Se],!0,s.maxCubemapSize):U[Se]=Ie?M.image[Se].image:M.image[Se],U[Se]=Xe(M,U[Se]);let Y=U[0],ne=r.convert(M.format,M.colorSpace),ce=r.convert(M.type),ye=E(M.internalFormat,ne,ce,M.normalized,M.colorSpace),Me=M.isVideoTexture!==!0,Ye=de.__version===void 0||te===!0,ie=Q.dataReady,lt=b(M,Y);Nt(n.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(ye=v(M.format===_s,M.type),Ye)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,Y.width,Y.height,0,ne,ce,null)}else if(fe){Me&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,ye,Y.width,Y.height);for(let Se=0;Se<6;Se++){Be=U[Se].mipmaps;for(let dt=0;dt<Be.length;dt++){let dn=Be[dt];M.format!==Bi?ne!==null?Me?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,dn.width,dn.height,ne,dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,ye,dn.width,dn.height,0,dn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,dn.width,dn.height,ne,ce,dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,ye,dn.width,dn.height,0,ne,ce,dn.data)}}}else{if(Be=M.mipmaps,Me&&Ye){Be.length>0&&lt++;let Se=et(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,ye,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ie){Me?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U[Se].width,U[Se].height,ne,ce,U[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,U[Se].width,U[Se].height,0,ne,ce,U[Se].data);for(let dt=0;dt<Be.length;dt++){let qi=Be[dt].image[Se].image;Me?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,qi.width,qi.height,ne,ce,qi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,ye,qi.width,qi.height,0,ne,ce,qi.data)}}else{Me?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne,ce,U[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,ne,ce,U[Se]);for(let dt=0;dt<Be.length;dt++){let dn=Be[dt];Me?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,ne,ce,dn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,ye,ne,ce,dn.image[Se])}}}w(M)&&M.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),de.__version=Q.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function jt(I,M,k,te,Q,de){let me=r.convert(k.format,k.colorSpace),j=r.convert(k.type),Z=E(k.internalFormat,me,j,k.normalized,k.colorSpace),fe=i.get(M),Ie=i.get(k);if(Ie.__renderTarget=M,!fe.__hasExternalTextures){let U=Math.max(1,M.width>>de),Y=Math.max(1,M.height>>de);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,Z,U,Y,M.depth,0,me,j,null):t.texImage2D(Q,de,Z,U,Y,0,me,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,Ie.__webglTexture,0,Jt(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,Ie.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wi(I,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let te=M.depthTexture,Q=te&&te.isDepthTexture?te.type:null,de=v(M.stencilBuffer,Q),me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt(M),de,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt(M),de,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,de,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,I)}else{let te=M.textures;for(let Q=0;Q<te.length;Q++){let de=te[Q],me=r.convert(de.format,de.colorSpace),j=r.convert(de.type),Z=E(de.internalFormat,me,j,de.normalized,de.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt(M),Z,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pn(I,M,k){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let de=te?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),te?we(M.depthTexture,0):Te(M.depthTexture,0);let me=Q.__webglTexture,j=Jt(M),Z=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,fe=M.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ms)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Z,me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,Z,me,0);else if(M.depthTexture.format===_s)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Z,me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(I){let M=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=te}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Pn(M.__webglFramebuffer[te],I,te);else I.texture.mipmaps.length>0?Pn(M.__webglFramebuffer[0],I,0):Pn(M.__webglFramebuffer,I,0);else if(k){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=n.createRenderbuffer(),Wi(M.__webglDepthbuffer[te],I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Wi(M.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(I,M,k){let te=i.get(I);M!==void 0&&jt(te.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&fi(I)}function Ii(I){let M=I.texture,k=i.get(I),te=i.get(M);I.addEventListener("dispose",D),A(I);let Q=I.textures,de=I.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=M.version,a.memory.textures++),de){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[j][Z]=n.createFramebuffer()}else k.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[j]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(me)for(let j=0,Z=Q.length;j<Z;j++){let fe=i.get(Q[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&pe(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let Z=Q[j];k.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let fe=r.convert(Z.format,Z.colorSpace),Ie=r.convert(Z.type),U=E(Z.internalFormat,fe,Ie,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),Y=Jt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,U,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Wi(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)jt(k.__webglFramebuffer[j][Z],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Z);else jt(k.__webglFramebuffer[j],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(M)?T(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let j=0,Z=Q.length;j<Z;j++){let fe=Q[j],Ie=i.get(fe),U=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Ie.__webglTexture),Nt(U,fe),jt(k.__webglFramebuffer,I,fe,n.COLOR_ATTACHMENT0+j,U,0),w(fe)&&T(U)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),Nt(j,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)jt(k.__webglFramebuffer[Z],I,M,n.COLOR_ATTACHMENT0,j,Z);else jt(k.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,j,0);w(M)?T(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&fi(I)}function F(I){let M=I.textures;for(let k=0,te=M.length;k<te;k++){let Q=M[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let de=C(I),me=i.get(Q).__webglTexture;t.bindTexture(de,me),T(de),t.unbindTexture()}}}let Li=[];function Zt(I){if(I.samples>0){if(pe(I)===!1){let M=I.textures,k=I.width,te=I.height,Q=n.COLOR_BUFFER_BIT,de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(I),j=M.length>1;if(j)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,k,te,0,0,k,te,Q,n.NEAREST),l===!0&&(Li.length=0,Li.push(n.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Li.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Li))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Jt(I){return Math.min(s.maxSamples,I.samples)}function pe(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gn(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Xe(I,M){let k=I.colorSpace,te=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Wo&&k!==zs&&(vt.getTransfer(k)===Lt?(te!==Bi||Q!==ii)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",k)),M}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=K,this.getTextureUnits=_e,this.setTextureUnits=Pe,this.setTexture2D=Te,this.setTexture2DArray=Le,this.setTexture3D=We,this.setTextureCube=we,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=pe,this.dispose=z}function FT(n,e){function t(i,s=zs){let r,a=vt.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===op)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rp)return n.BYTE;if(i===ap)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===Uu)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===es)return n.HALF_FLOAT;if(i===cp)return n.ALPHA;if(i===up)return n.RGB;if(i===Bi)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===zu)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===ku)return n.RG_INTEGER;if(i===Hu)return n.RGBA_INTEGER;if(i===gl||i===xl||i===vl||i===_l)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gu||i===Vu||i===Wu||i===qu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$u||i===Xu||i===Yu||i===ju||i===Zu||i===yl||i===Ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$u||i===Xu)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ju)return r.COMPRESSED_R11_EAC;if(i===Zu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===yl)return r.COMPRESSED_RG11_EAC;if(i===Ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ku||i===Qu||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ku)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ah)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dh||i===fh||i===ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dh)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===bl||i===xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kT=`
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

}`,Np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ui({vertexShader:zT,fragmentShader:kT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Up=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,x=null,m=null,_=typeof XRWebGLBinding<"u",f=new Np,g={},y=t.getContextAttributes(),w=null,T=null,C=[],E=[],v=new ke,b=null,A=null,R=new In;R.viewport=new wt;let P=new In;P.viewport=new wt;let D=[R,P],N=new Iu,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Te=C[J];return Te===void 0&&(Te=new Pa,C[J]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(J){let Te=C[J];return Te===void 0&&(Te=new Pa,C[J]=Te),Te.getGripSpace()},this.getHand=function(J){let Te=C[J];return Te===void 0&&(Te=new Pa,C[J]=Te),Te.getHandSpace()};function q(J){let Te=E.indexOf(J.inputSource);if(Te===-1)return;let Le=C[Te];Le!==void 0&&(Le.update(J.inputSource,J.frame,c||a),Le.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<C.length;J++){let Te=E[J];Te!==null&&(E[J]=null,C[J].disconnect(Te))}O=null,z=null,f.reset();for(let J in g)delete g[J];if(e.setRenderTarget(w),x=null,d=null,p=null,s=null,T=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,We=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?_s:ms,We=y.stencil?zr:Qi);let st={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Zn(d.textureWidth,d.textureHeight,{format:Bi,type:ii,depthTexture:new Os(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new Zn(x.framebufferWidth,x.framebufferHeight,{format:Bi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ee(J){for(let Te=0;Te<J.removed.length;Te++){let Le=J.removed[Te],We=E.indexOf(Le);We>=0&&(E[We]=null,C[We].disconnect(Le))}for(let Te=0;Te<J.added.length;Te++){let Le=J.added[Te],We=E.indexOf(Le);if(We===-1){for(let st=0;st<C.length;st++)if(st>=E.length){E.push(Le),We=st;break}else if(E[st]===null){E[st]=Le,We=st;break}if(We===-1)break}let we=C[We];we&&we.connect(Le)}}function $(J,Te){Te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Te=J.near,Le=J.far;f.texture!==null&&(f.depthNear>0&&(Te=f.depthNear),f.depthFar>0&&(Le=f.depthFar)),N.near=P.near=R.near=Te,N.far=P.far=R.far=Le,(O!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,z=N.far),N.layers.mask=J.layers.mask|6,R.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let We=J.parent,we=N.cameras;$(N,We);for(let st=0;st<we.length;st++)$(we[st],We);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),K(J,N,We)};function K(J,Te,Le){Le===null?J.matrix.copy(Te.matrixWorld):(J.matrix.copy(Le.matrixWorld),J.matrix.invert(),J.matrix.multiply(Te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Te.projectionMatrix),J.projectionMatrixInverse.copy(Te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(J){return g[J]};let _e=null;function Pe(J,Te){if(h=Te.getViewerPose(c||a),m=Te,h!==null){let Le=h.views;x!==null&&(e.setRenderTargetFramebuffer(T,x.framebuffer),e.setRenderTarget(T));let We=!1;Le.length!==N.cameras.length&&(N.cameras.length=0,We=!0);for(let $e=0;$e<Le.length;$e++){let Nt=Le[$e],Yt=null;if(x!==null)Yt=x.getViewport(Nt);else{let Cn=p.getViewSubImage(d,Nt);Yt=Cn.viewport,$e===0&&(e.setRenderTargetTextures(T,Cn.colorTexture,Cn.depthStencilTexture),e.setRenderTarget(T))}let gt=D[$e];gt===void 0&&(gt=new In,gt.layers.enable($e),gt.viewport=new wt,D[$e]=gt),gt.matrix.fromArray(Nt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Nt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),$e===0&&(N.matrix.copy(gt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),We===!0&&N.cameras.push(gt)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let $e=p.getDepthInformation(Le[0]);$e&&$e.isValid&&$e.texture&&f.init($e,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let $e=0;$e<Le.length;$e++){let Nt=Le[$e].camera;if(Nt){let Yt=g[Nt];Yt||(Yt=new sl,g[Nt]=Yt);let gt=p.getCameraImage(Nt);Yt.sourceTexture=gt}}}}for(let Le=0;Le<C.length;Le++){let We=E[Le],we=C[Le];We!==null&&we!==void 0&&we.update(We,Te,c||a)}_e&&_e(J,Te),Te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Te}),m=null}let ht=new Zx;ht.setAnimationLoop(Pe),this.setAnimationLoop=function(J){_e=J},this.dispose=function(){}}},HT=new ct,av=new Qe;av.set(-1,0,0,0,1,0,0,0,1);function GT(n,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,gp(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,y,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),p(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&x(f,g,T)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),_(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,y,w):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Ln&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Ln&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,T=y.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(HT.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(av),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,y,w){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*y,f.scale.value=w*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function p(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function x(f,g,y){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function _(f,g){let y=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function VT(n,e,t,i){let s={},r={};function a(y,w){let T=w.program;i.uniformBlockBinding(y,T,s[y.id])}function o(y,w){let T=s[y.id];T===void 0&&(m(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",f));let C=w.program;i.updateUBOMapping(y,C);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=n.createBuffer(),T=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],T=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,v=T.length;E<v;E++){let b=T[E];if(Array.isArray(b))for(let A=0,R=b.length;A<R;A++)h(b[A],E,A,C);else h(b,E,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,T,C){if(d(y,w,T,C)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let A=0;A<v.length;A++){let R=v[A],P=_(R,!0);p(R,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function p(y,w,T){typeof y=="number"||typeof y=="boolean"?w[T]=y:y.isMatrix3?(w[T]=y.elements[0],w[T+1]=y.elements[1],w[T+2]=y.elements[2],w[T+3]=0,w[T+4]=y.elements[3],w[T+5]=y.elements[4],w[T+6]=y.elements[5],w[T+7]=0,w[T+8]=y.elements[6],w[T+9]=y.elements[7],w[T+10]=y.elements[8],w[T+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-T),T):y.toArray(w,T)}function d(y,w,T,C){let E=y.value,v=w+"_"+T;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);let b=C[v],A=!1;for(let R=0;R<E.length;R++)x(E[R],b,R)===!0&&(A=!0);return A}return x(E,C,v)}function x(y,w,T){if(w[T]===void 0)return typeof y=="number"||typeof y=="boolean"?w[T]=y:ArrayBuffer.isView(y)?w[T]=y.slice():w[T]=y.clone(),!0;{let C=w[T];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(y){let w=y.uniforms,T=0,C=16;for(let v=0,b=w.length;v<b;v++){let A=Array.isArray(w[v])?w[v]:[w[v]];for(let R=0,P=A.length;R<P;R++){let D=A[R],N=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(w[v])||Array.isArray(D.value),z=T;for(let G=0,ee=N.length;G<ee;G++){let $=N[G],K=_($,O),_e=T%C,Pe=_e%K.boundary,ht=_e+Pe;T+=Pe,ht!==0&&C-ht<K.storage&&(T+=C-ht),G===0&&(z=T),T+=K.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((T-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let E=T%C;return E>0&&(T+=C-E),y.__size=T,y.__cache={},this}function _(y,w){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(y){let w=y.target;w.removeEventListener("dispose",f),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var WT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function qT(){return ys===null&&(ys=new Na(WT,16,16,sr,es),ys.name="DFG_LUT",ys.minFilter=jn,ys.magFilter=jn,ys.wrapS=fs,ys.wrapT=fs,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var wh=class{constructor(e={}){let{canvas:t=_x(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:x=ii}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=x,f=new Set([Hu,ku,zu]),g=new Set([ii,Qi,Va,zr,Bu,Ou]),y=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,v=[],b=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,N=null,O=null,z=null;this._outputColorSpace=qt;let q=0,G=0,ee=null,$=-1,K=null,_e=new wt,Pe=new wt,ht=null,J=new Re(0),Te=0,Le=t.width,We=t.height,we=1,st=null,hn=null,$e=new wt(0,0,Le,We),Nt=new wt(0,0,Le,We),Yt=!1,gt=new Ks,Cn=new pu,on=!1,Ci=!1,jt=new ct,Wi=new L,Pn=new wt,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return ee===null?we:1}let F=i;function Li(S,B){return t.getContext(S,B)}let Zt,Jt,pe,gn,Xe,et,I,M,k,te,Q,de,me,j,Z,fe,Ie,U,Y,ne,ce,ye,Me;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),F===null){let B="webgl2";if(F=Li(B,S),F===null)throw Li(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(S){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),qe("WebGLRenderer: "+S.message),S}function Ye(){Zt=new nE(F),Zt.init(),ce=new FT(F,Zt),Jt=new qS(F,Zt,e,ce),pe=new BT(F,Zt),Jt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),N=F.createFramebuffer(),O=F.createFramebuffer(),z=F.createFramebuffer(),gn=new rE(F),Xe=new MT,et=new OT(F,Zt,pe,Xe,Jt,ce,gn),I=new tE(R),M=new sM(F),ye=new VS(F,M),k=new iE(F,M,gn,ye),te=new oE(F,k,M,ye,gn),U=new aE(F,Jt,et),Z=new $S(Xe),Q=new bT(R,I,Zt,Jt,ye,Z),de=new GT(R,Xe),me=new ET,j=new PT(Zt),Ie=new GS(R,I,pe,te,m,l),fe=new UT(R,te,Jt),Me=new VT(F,gn,Jt,pe),Y=new WS(F,Zt,gn),ne=new sE(F,Zt,gn),gn.programs=Q.programs,R.capabilities=Jt,R.extensions=Zt,R.properties=Xe,R.renderLists=me,R.shadowMap=fe,R.state=pe,R.info=gn}_!==ii&&(A=new cE(_,t.width,t.height,o,s,r));let ie=new Up(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(S){S===void 0||S===we||(we=S,this.setSize(Le,We,!1))},this.getSize=function(S){return S.set(Le,We)},this.setSize=function(S,B,W=!0){if(ie.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=S,We=B,t.width=Math.floor(S*we),t.height=Math.floor(B*we),W===!0&&(t.style.width=S+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Le*we,We*we).floor()},this.setDrawingBufferSize=function(S,B,W){Le=S,We=B,we=W,t.width=Math.floor(S*W),t.height=Math.floor(B*W),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(_===ii){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(_e)},this.getViewport=function(S){return S.copy($e)},this.setViewport=function(S,B,W,H){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,B,W,H),pe.viewport(_e.copy($e).multiplyScalar(Ii()).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,B,W,H){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,B,W,H),pe.scissor(Pe.copy(Nt).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(S){pe.setScissorTest(Yt=S)},this.setOpaqueSort=function(S){st=S},this.setTransparentSort=function(S){hn=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,W=!0){let H=0;if(S){let V=!1;if(ee!==null){let ge=ee.texture.format;V=f.has(ge)}if(V){let ge=ee.texture.type,De=g.has(ge),xe=Ie.getClearColor(),Ae=Ie.getClearAlpha(),He=xe.r,je=xe.g,xt=xe.b;De?(y[0]=He,y[1]=je,y[2]=xt,y[3]=Ae,F.clearBufferuiv(F.COLOR,0,y)):(w[0]=He,w[1]=je,w[2]=xt,w[3]=Ae,F.clearBufferiv(F.COLOR,0,w))}else H|=F.COLOR_BUFFER_BIT}B&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),A!==null&&A.dispose(),Ie.dispose(),me.dispose(),j.dispose(),et.dispose(),Xe.dispose(),I.dispose(),te.dispose(),k.dispose(),ye.dispose(),Me.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Gm),ie.removeEventListener("sessionend",Vm),br.stop()};function lt(S){S.preventDefault(),$o("WebGLRenderer: Context Lost."),P=!0}function Be(){$o("WebGLRenderer: Context Restored."),P=!1;let S=gn.autoReset,B=fe.enabled,W=fe.autoUpdate,H=fe.needsUpdate,V=fe.type;Ye(),gn.autoReset=S,fe.enabled=B,fe.autoUpdate=W,fe.needsUpdate=H,fe.type=V}function Se(S){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function dt(S){let B=S.target;B.removeEventListener("dispose",dt),dn(B)}function dn(S){qi(S),Xe.remove(S)}function qi(S){let B=Xe.get(S).programs;B!==void 0&&(B.forEach(function(W){Q.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,W,H,V,ge){B===null&&(B=fi);let De=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=mb(S,B,W,H,V);pe.setMaterial(H,De);let Ae=W.index,He=1;if(H.wireframe===!0){if(Ae=k.getWireframeAttribute(W),Ae===void 0)return;He=2}let je=W.drawRange,xt=W.attributes.position,Ue=je.start*He,mt=(je.start+je.count)*He;ge!==null&&(Ue=Math.max(Ue,ge.start*He),mt=Math.min(mt,(ge.start+ge.count)*He)),Ae!==null?(Ue=Math.max(Ue,0),mt=Math.min(mt,Ae.count)):xt!=null&&(Ue=Math.max(Ue,0),mt=Math.min(mt,xt.count));let ln=mt-Ue;if(ln<0||ln===1/0)return;ye.setup(V,H,xe,W,Ae);let Ht,Ft=Y;if(Ae!==null&&(Ht=M.get(Ae),Ft=ne,Ft.setIndex(Ht)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*Ii()),Ft.setMode(F.LINES)):Ft.setMode(F.TRIANGLES);else if(V.isLine){let Bn=H.linewidth;Bn===void 0&&(Bn=1),pe.setLineWidth(Bn*Ii()),V.isLineSegments?Ft.setMode(F.LINES):V.isLineLoop?Ft.setMode(F.LINE_LOOP):Ft.setMode(F.LINE_STRIP)}else V.isPoints?Ft.setMode(F.POINTS):V.isSprite&&Ft.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Bn=V._multiDrawStarts,Ne=V._multiDrawCounts,Xn=V._multiDrawCount,Pt=Ae?M.get(Ae).bytesPerElement:1,Mr=Xe.get(H).currentProgram.getUniforms();for(let On=0;On<Xn;On++)Mr.setValue(F,"_gl_DrawID",On),Ft.render(Bn[On]/Pt,Ne[On])}else if(V.isInstancedMesh)Ft.renderInstances(Ue,ln,V.count);else if(W.isInstancedBufferGeometry){let Bn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,Bn);Ft.renderInstances(Ue,ln,Ne)}else Ft.render(Ue,ln)};function Hm(S,B,W,H){D!==null&&S.isNodeMaterial&&D.setObject(H,S),on===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===yt&&S.forceSinglePass===!1?(S.side=Ln,S.needsUpdate=!0,Po(S,B,H),S.side=nr,S.needsUpdate=!0,Po(S,B,H),S.side=yt):Po(S,B,H)}this.compile=function(S,B,W=null){W===null&&(W=S),D!==null&&D.renderStart(S,B,W),E=j.get(W),E.init(B),b.push(E),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ci=this.localClippingEnabled,on=Z.init(this.clippingPlanes,Ci),on===!0&&Z.setGlobalState(this.clippingPlanes,B),D!==null&&fe.render(E.state.shadowsArray,W,B);let H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){let xe=ge[De];Hm(xe,W,B,V),H.add(xe)}else Hm(ge,W,B,V),H.add(ge)}),E=b.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(S,B,W=null){let H=this.compile(S,B,W);return new Promise(V=>{function ge(){if(H.forEach(function(De){let Ae=Xe.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(De)}),H.size===0){V(S);return}setTimeout(ge,10)}Zt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let sf=null;function fb(S){sf&&sf(S)}function Gm(){br.stop()}function Vm(){br.start()}let br=new Zx;br.setAnimationLoop(fb),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(S){sf=S,ie.setAnimationLoop(S),S===null?br.stop():br.start()},ie.addEventListener("sessionstart",Gm),ie.addEventListener("sessionend",Vm),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(S,B);let W=ie.enabled===!0&&ie.isPresenting===!0,H=A!==null&&(ee===null||W)&&A.begin(R,ee);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,B,ee),E=j.get(S,b.length),E.init(B),E.state.textureUnits=et.getTextureUnits(),b.push(E),jt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Cn.setFromArrayCamera(B):gt.setFromProjectionMatrix(jt,Ni,B.reversedDepth),Ci=this.localClippingEnabled,on=Z.init(this.clippingPlanes,Ci),C=me.get(S,v.length),C.init(),v.push(C),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&rf(De,B,-1/0,R.sortObjects)}rf(S,B,0,R.sortObjects),C.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&C.sort(st,hn),Pi=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Pi&&Ie.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),on===!0&&Z.beginShadows();let V=E.state.shadowsArray;if(fe.render(V,S,B),on===!0&&Z.endShadows(),(H&&A.hasRenderPass())===!1){let De=C.opaque,xe=C.transmissive;if(E.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(xe.length>0)for(let He=0,je=Ae.length;He<je;He++){let xt=Ae[He];qm(De,xe,S,xt)}Pi&&Ie.render(S);for(let He=0,je=Ae.length;He<je;He++){let xt=Ae[He];Wm(C,S,xt,xt.viewport)}}else xe.length>0&&qm(De,xe,S,B),Pi&&Ie.render(S),Wm(C,S,B)}ee!==null&&G===0&&(et.updateMultisampleRenderTarget(ee),et.updateRenderTargetMipmap(ee)),H&&A.end(R),S.isScene===!0&&S.onAfterRender(R,S,B),ye.resetDefaultState(),$=-1,K=null,b.pop(),b.length>0?(E=b[b.length-1],et.setTextureUnits(E.state.textureUnits),on===!0&&Z.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,D!==null&&D.renderEnd()};function rf(S,B,W,H){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let De=B.isArrayCamera?Cn:gt;if(!S.frustumCulled||S.intersectsFrustum(De)){H&&Pn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(jt);let xe=te.update(S),Ae=S.material;Ae.visible&&C.push(S,xe,Ae,W,Pn.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let De=B.isArrayCamera?Cn:gt;if(!S.frustumCulled||S.intersectsFrustum(De)){let xe=te.update(S),Ae=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pn.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pn.copy(xe.boundingSphere.center)),Pn.applyMatrix4(S.matrixWorld).applyMatrix4(jt)),Array.isArray(Ae)){let He=xe.groups;for(let je=0,xt=He.length;je<xt;je++){let Ue=He[je],mt=Ae[Ue.materialIndex];mt&&mt.visible&&C.push(S,xe,mt,W,Pn.z,Ue,B)}}else Ae.visible&&C.push(S,xe,Ae,W,Pn.z,null,B)}}}let ge=S.children;for(let De=0,xe=ge.length;De<xe;De++)rf(ge[De],B,W,H)}function Wm(S,B,W,H){let{opaque:V,transmissive:ge,transparent:De}=S;E.setupLightsView(W),on===!0&&Z.setGlobalState(R.clippingPlanes,W),H&&pe.viewport(_e.copy(H)),V.length>0&&xc(V,B,W),ge.length>0&&xc(ge,B,W),De.length>0&&xc(De,B,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qm(S,B,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Ue=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Zn(1,1,{generateMipmaps:!0,type:Ue?es:ii,minFilter:Fr,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let ge=E.state.transmissionRenderTarget[H.id],De=H.viewport||_e;ge.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Ae=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(J),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),Pi&&Ie.render(W);let je=R.toneMapping;R.toneMapping=vs;let xt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),on===!0&&Z.setGlobalState(R.clippingPlanes,H),xc(S,W,H),et.updateMultisampleRenderTarget(ge),et.updateRenderTargetMipmap(ge),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let mt=0,ln=B.length;mt<ln;mt++){let Ht=B[mt],{object:Ft,geometry:Bn,material:Ne,group:Xn}=Ht;if(Ne.side===yt&&Ft.layers.test(H.layers)){let Pt=Ne.side;Ne.side=Ln,Ne.needsUpdate=!0,$m(Ft,W,H,Bn,Ne,Xn),Ne.side=Pt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(et.updateMultisampleRenderTarget(ge),et.updateRenderTargetMipmap(ge))}R.setRenderTarget(xe,Ae,He),R.setClearColor(J,Te),xt!==void 0&&(H.viewport=xt),R.toneMapping=je}function xc(S,B,W){let H=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ge=S.length;V<ge;V++){let De=S[V],{object:xe,geometry:Ae,group:He}=De,je=De.material;je.allowOverride===!0&&H!==null&&(je=H),xe.layers.test(W.layers)&&$m(xe,B,W,Ae,je,He)}}function $m(S,B,W,H,V,ge){D!==null&&V.isNodeMaterial&&D.setObject(S,V),S.onBeforeRender(R,B,W,H,V,ge),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,B,W,H,S,ge),V.transparent===!0&&V.side===yt&&V.forceSinglePass===!1?(V.side=Ln,V.needsUpdate=!0,R.renderBufferDirect(W,B,H,V,S,ge),V.side=nr,V.needsUpdate=!0,R.renderBufferDirect(W,B,H,V,S,ge),V.side=yt):R.renderBufferDirect(W,B,H,V,S,ge),S.onAfterRender(R,B,W,H,V,ge)}function Xm(S){let B=0;for(let W of S)W.texture!==null&&B++;return B}function Po(S,B,W){B.isScene!==!0&&(B=fi);let H=Xe.get(S),V=E.state.lights,ge=E.state.shadowsArray,De=V.state.version,xe=Q.getParameters(S,V.state,ge,B,W,E.state.lightProbeGridArray),Ae=Q.getProgramCacheKey(xe),He=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=I.get(S.envMap||H.environment,je),H.envMapRotation=H.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",dt),He=new Map,H.programs=He,H.programVariants=new Map);let xt=He.get(Ae);if(xt!==void 0){if(H.currentProgram===xt&&H.lightsStateVersion===De)return jm(S,xe),xt}else xe.uniforms=Q.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,W,xe),S.onBeforeCompile(xe,R),xt=Q.acquireProgram(xe,Ae),He.set(Ae,xt),H.uniforms=xe.uniforms;let Ue=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=Z.uniform),jm(S,xe),H.needsLights=xb(S),H.lightsStateVersion=De,H.needsLights&&(Ue.ambientLightColor.value=V.state.ambient,Ue.sunLights.value=V.state.sun,Ue.sunLightShadows.value=V.state.sunShadow,Ue.directionalLights.value=V.state.directional,Ue.directionalLightShadows.value=V.state.directionalShadow,Ue.spotLights.value=V.state.spot,Ue.spotLightShadows.value=V.state.spotShadow,Ue.rectAreaLights.value=V.state.rectArea,Ue.ltc_1.value=V.state.rectAreaLTC1,Ue.ltc_2.value=V.state.rectAreaLTC2,Ue.pointLights.value=V.state.point,Ue.pointLightShadows.value=V.state.pointShadow,Ue.hemisphereLights.value=V.state.hemi,Ue.sunShadowMatrix.value=V.state.sunShadowMatrix,Ue.sunShadowCascade.value=V.state.sunShadowCascade,Ue.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ue.spotLightMatrix.value=V.state.spotLightMatrix,Ue.spotLightMap.value=V.state.spotLightMap,Ue.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Xm(E.state.lightProbeGridArray),H.currentProgram=xt,H.uniformsList=null,xt}function pb(S,B,W,H,V){let ge=Xe.get(S),De=ge.currentProgram.id+","+H+","+V,xe=ge.programVariants.get(De);return xe===void 0?(xe=Po(S,B,W),ge.programVariants.set(De,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=V),xe}function Ym(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=qa.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function jm(S,B){let W=Xe.get(S);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function mb(S,B,W,H,V){B.isScene!==!0&&(B=fi),et.resetTextureUnits();let ge=B.fog,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,xe=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vt.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,He=I.get(H.envMap||De,Ae),je=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,xt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!W.morphAttributes.position,mt=!!W.morphAttributes.normal,ln=!!W.morphAttributes.color,Ht=vs;H.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let Ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Bn=Ft!==void 0?Ft.length:0,Ne=Xe.get(H),Xn=E.state.lights;if(on===!0&&(Ci===!0||S!==K)){let Vt=S===K&&H.id===$;Z.setState(H,S,Vt)}let Pt=!1,Mr=!1;H.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Xn.state.version||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==He||H.fog===!0&&Ne.fog!==ge||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Z.numPlanes||Ne.numIntersection!==Z.numIntersection)||Ne.vertexAlphas!==je||Ne.vertexTangents!==xt||Ne.morphTargets!==Ue||Ne.morphNormals!==mt||Ne.morphColors!==ln||Ne.morphTargetsCount!==Bn||Ne.numLightProbeGrids!==Xm(E.state.lightProbeGridArray)?Pt=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Ht)&&(Mr=!0):(Pt=!0,Ne.__version=H.version);let On=Ne.currentProgram;(Pt===!0||Mr===!0)&&(On=Mr===!0?pb(H,B,V,xe,Ht):Po(H,B,V),D&&H.isNodeMaterial&&D.onUpdateProgram(H,On,Ne));let vc=!1,Xs=!1,Sr=!1,Et=On.getUniforms(),Tn=Ne.uniforms;if(pe.useProgram(On.program)&&(vc=!0,Xs=!0,Sr=!0),H.id!==$&&($=H.id,Xs=!0),vc||K!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Et.setValue(F,"projectionMatrix",S.projectionMatrix),Et.setValue(F,"viewMatrix",S.matrixWorldInverse);let xn=Et.map.cameraPosition;xn!==void 0&&xn.setValue(F,Wi.setFromMatrixPosition(S.matrixWorld)),Jt.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Et.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,Xs=!0,Sr=!0)}if(Ne.needsLights&&(Xn.state.sunShadowMap.length>0&&Et.setValue(F,"sunShadowMap",Xn.state.sunShadowMap,et),Xn.state.directionalShadowMap.length>0&&Et.setValue(F,"directionalShadowMap",Xn.state.directionalShadowMap,et),Xn.state.spotShadowMap.length>0&&Et.setValue(F,"spotShadowMap",Xn.state.spotShadowMap,et),Xn.state.pointShadowMap.length>0&&Et.setValue(F,"pointShadowMap",Xn.state.pointShadowMap,et)),V.isSkinnedMesh){Et.setOptional(F,V,"bindMatrix"),Et.setOptional(F,V,"bindMatrixInverse");let Vt=V.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Et.setValue(F,"boneTexture",Vt.boneTexture,et))}V.isBatchedMesh&&(Et.setOptional(F,V,"batchingTexture"),Et.setValue(F,"batchingTexture",V._matricesTexture,et),Et.setOptional(F,V,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",V._indirectTexture,et),Et.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",V._colorsTexture,et));let $i=W.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&U.update(V,W,On),(Xs||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Et.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Tn.envMapIntensity.value=B.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=qT()),Xs){if(Et.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&gb(Tn,Sr),ge&&H.fog===!0&&de.refreshFogUniforms(Tn,ge),de.refreshMaterialUniforms(Tn,H,we,We,E.state.transmissionRenderTarget[S.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Vt=T,xn=0;for(let us of E.state.lightProbeGridArray)us.texture!==null&&(Vt.textures[xn]=us.texture,Vt.min[xn]=us.boundingBox.min,Vt.max[xn]=us.boundingBox.max,Vt.resolution[xn]=us.resolution,Vt.intensity[xn]=us.intensity,xn++);for(let us in Vt)Vt[us].length=xn;Tn.probesSH.value=Vt.textures,Tn.probesMin.value=Vt.min,Tn.probesMax.value=Vt.max,Tn.probesResolution.value=Vt.resolution,Tn.probesIntensity.value=Vt.intensity}qa.upload(F,Ym(Ne),Tn,et)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qa.upload(F,Ym(Ne),Tn,et),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Et.setValue(F,"center",V.center),Et.setValue(F,"modelViewMatrix",V.modelViewMatrix),Et.setValue(F,"normalMatrix",V.normalMatrix),Et.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Vt=H.uniformsGroups;for(let xn=0,us=Vt.length;xn<us;xn++){let Jm=Vt[xn];Me.update(Jm,On),Me.bind(Jm,On)}}return On}function gb(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function xb(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(S,B,W){let H=Xe.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xe.get(S.texture).__webglTexture=B,Xe.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let W=Xe.get(S);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,W=0){ee=S,q=B,G=W;let H=null,V=!1,ge=!1;if(S){let xe=Xe.get(S);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),_e.copy(S.viewport),Pe.copy(S.scissor),ht=S.scissorTest,pe.viewport(_e),pe.scissor(Pe),pe.setScissorTest(ht),$=-1;return}else if(xe.__webglFramebuffer===void 0)et.setupRenderTarget(S);else if(xe.__hasExternalTextures)et.rebindTextures(S,Xe.get(S.texture).__webglTexture,Xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let je=S.depthTexture;if(xe.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(S.width!==je.image.width||S.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(S)}}let Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ge=!0);let He=Xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[B])?H=He[B][W]:H=He[B],V=!0):S.samples>0&&et.useMultisampledRTT(S)===!1?H=Xe.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[W]:H=He,_e.copy(S.viewport),Pe.copy(S.scissor),ht=S.scissorTest}else _e.copy($e).multiplyScalar(we).round(),Pe.copy(Nt).multiplyScalar(we).round(),ht=Yt;if(W!==0&&(H=N),pe.bindFramebuffer(F.FRAMEBUFFER,H)&&pe.drawBuffers(S,H),pe.viewport(_e),pe.scissor(Pe),pe.setScissorTest(ht),V){let xe=Xe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,W)}else if(ge){let xe=B;for(let Ae=0;Ae<S.textures.length;Ae++){let He=Xe.get(S.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,He.__webglTexture,W,xe)}}else if(S!==null&&W!==0){let xe=Xe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,W)}$=-1};function Zm(S){let B=Xe.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=Jt.textureFormatReadable(S.format),B.__typeReadable=Jt.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,W,H,V,ge,De,xe=0){if(!(S&&S.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let He=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{let je=S.textures[xe],xt=je.format,Ue=je.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let mt=Zm(je);if(mt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-H&&W>=0&&W<=S.height-V&&F.readPixels(B,W,H,V,ce.convert(xt),ce.convert(Ue),ge)}finally{pe.bindFramebuffer(F.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,B,W,H,V,ge,De,xe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=S.width-H&&W>=0&&W<=S.height-V){let He=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);let je=S.textures[xe],xt=je.format,Ue=je.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let mt=Zm(je);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ln),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(B,W,H,V,ce.convert(xt),ce.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(F.READ_FRAMEBUFFER,He);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bx(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ln),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ln),F.deleteSync(Ht),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,W=0){let H=Math.pow(2,-W),V=Math.floor(S.image.width*H),ge=Math.floor(S.image.height*H),De=B!==null?B.x:0,xe=B!==null?B.y:0;et.setTexture2D(S,0),pe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,De,xe,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(S,B,W=null,H=null,V=0,ge=0){let De,xe,Ae,He,je,xt,Ue,mt,ln,Ht=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(W!==null)De=W.max.x-W.min.x,xe=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,je=W.min.y,xt=W.isBox3?W.min.z:0;else{let Et=Math.pow(2,-V);De=Math.floor(S.width*Et),xe=Math.floor(S.height*Et),S.isDataArrayTexture?Ae=Ht.depth:S.isData3DTexture?Ae=Math.floor(Ht.depth*Et):Ae=1,He=0,je=0,xt=0}H!==null?(Ue=H.x,mt=H.y,ln=H.z):(Ue=0,mt=0,ln=0);let Ft=ce.convert(B.format),Bn=ce.convert(B.type),Ne;B.isData3DTexture?(et.setTexture3D(B,0),Ne=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(et.setTexture2DArray(B,0),Ne=F.TEXTURE_2D_ARRAY):(et.setTexture2D(B,0),Ne=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Xn=pe.getParameter(F.UNPACK_ROW_LENGTH),Pt=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),Mr=pe.getParameter(F.UNPACK_SKIP_PIXELS),On=pe.getParameter(F.UNPACK_SKIP_ROWS),vc=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Ht.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,He),pe.pixelStorei(F.UNPACK_SKIP_ROWS,je),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let Xs=S.isDataArrayTexture||S.isData3DTexture,Sr=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let Et=Xe.get(S),Tn=Xe.get(B),$i=Xe.get(Et.__renderTarget),Vt=Xe.get(Tn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,$i.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let xn=0;xn<Ae;xn++)Xs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(S).__webglTexture,V,xt+xn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,ge,ln+xn)),F.blitFramebuffer(He,je,He+De,je+xe,Ue,mt,Ue+De,mt+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Xe.has(S)){let Et=Xe.get(S),Tn=Xe.get(B);pe.bindFramebuffer(F.READ_FRAMEBUFFER,O),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let $i=0;$i<Ae;$i++)Xs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,V,xt+$i):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,V),Sr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tn.__webglTexture,ge,ln+$i):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tn.__webglTexture,ge),V!==0?F.blitFramebuffer(He,je,He+De,je+xe,Ue,mt,Ue+De,mt+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Sr?F.copyTexSubImage3D(Ne,ge,Ue,mt,ln+$i,He,je,De,xe):F.copyTexSubImage2D(Ne,ge,Ue,mt,He,je,De,xe);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Sr?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Ne,ge,Ue,mt,ln,De,xe,Ae,Ft,Bn,Ht.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,ge,Ue,mt,ln,Ht.width,Ht.height,Ae,Ft,Ht.data):F.texSubImage3D(Ne,ge,Ue,mt,ln,De,xe,Ae,Ft,Bn,Ht):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,Ue,mt,De,xe,Ft,Bn,Ht.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,Ue,mt,Ht.width,Ht.height,Ft,Ht.data):F.texSubImage2D(F.TEXTURE_2D,ge,Ue,mt,De,xe,Ft,Bn,Ht);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Xn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Mr),pe.pixelStorei(F.UNPACK_SKIP_ROWS,On),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,vc),ge===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),pe.unbindTexture()},this.initRenderTarget=function(S){Xe.get(S).__webglFramebuffer===void 0&&et.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?et.setTextureCube(S,0):S.isData3DTexture?et.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?et.setTexture2DArray(S,0):et.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){q=0,G=0,ee=null,pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Fp=matchMedia("(pointer: coarse)").matches,zp=navigator.userAgent,lv=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone,Bp=/iPhone|iPod/.test(zp),cv=/Android/.test(zp),$T=window!==window.top;async function ja(n,e){for(let t=0;;t++)try{let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} ${n}`);return await i[e]()}catch(i){if(t>=3)throw i;await new Promise(s=>setTimeout(s,700*2**t))}}if(Fp){let n=()=>{var s;return(((s=window.visualViewport)==null?void 0:s.scale)||1)>1.02},e={passive:!1,capture:!0},t=0,i=null;addEventListener("touchstart",s=>{let r=s.changedTouches[0];i={x:r.clientX,y:r.clientY}},{passive:!0,capture:!0}),addEventListener("touchmove",s=>{s.touches.length>1&&s.cancelable&&!n()&&s.preventDefault()},e);for(let s of["gesturestart","gesturechange"])addEventListener(s,r=>{n()||r.preventDefault()},e);if(addEventListener("touchend",s=>{var l;let r=performance.now()-t<500,a=s.changedTouches[0],o=s.target;t=performance.now(),!(!r||!s.cancelable||n()||(l=o.closest)!=null&&l.call(o,"input, textarea"))&&(s.preventDefault(),i&&Math.hypot(a.clientX-i.x,a.clientY-i.y)<12&&document.elementFromPoint(a.clientX,a.clientY)===o&&o.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,clientX:a.clientX,clientY:a.clientY})))},e),!cv&&window.visualViewport){let s=document.querySelector("meta[name=viewport]"),r=s==null?void 0:s.content,a=0;visualViewport.addEventListener("resize",()=>{!s||!n()||performance.now()-a<1500||(a=performance.now(),setTimeout(()=>{s.content="width=device-width, initial-scale=1, maximum-scale=1.01",setTimeout(()=>{s.content=r},80)},350))})}}var ar=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);e===null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}return null},Za=(ar("garbadrome-affiche")&&(ar("garbadrome-leger","1"),ar("garbadrome-affiche",null)),ar("garbadrome-leger")==="1"),uv=()=>ar("garbadrome-affiche","1"),hv=()=>setTimeout(()=>ar("garbadrome-affiche",null),2500);addEventListener("pagehide",()=>ar("garbadrome-affiche",null));function dv(n){let e=0,t=null;n.addEventListener("webglcontextlost",i=>{i.preventDefault(),ar("garbadrome-leger","1"),ks("image-coupee","Image coup\xE9e"),e=setTimeout(()=>{t=document.createElement("div"),t.id="coupee",t.innerHTML=`<b>Ton t\xE9l\xE9phone a coup\xE9 l'image.</b><span>Ferme les autres applis, puis relance le jeu.</span><button class="mb hi">Relancer</button>`,t.querySelector("button").onclick=()=>location.reload(),document.body.append(t)},2500)}),n.addEventListener("webglcontextrestored",()=>{clearTimeout(e),t==null||t.remove(),t=null})}var ov=/FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat/i.test(zp),pn={w:innerWidth||1,h:innerHeight||1};function fv(n,e){var s;let t=()=>{(scrollX||scrollY)&&scrollTo(0,0);let r=n.clientWidth||innerWidth,a=n.clientHeight||innerHeight;!r||!a||r===pn.w&&a===pn.h||(pn.w=r,pn.h=a,e())},i=()=>{t();for(let r of[80,300,800,1600])setTimeout(t,r)};try{new ResizeObserver(t).observe(n)}catch{}for(let r of["resize","orientationchange","pageshow"])addEventListener(r,i);(s=window.visualViewport)==null||s.addEventListener("resize",i),i()}var Ch=n=>{var e;return(e=window.__charge)==null?void 0:e.avance(n)},pv=()=>{var n;return(n=window.__charge)==null?void 0:n.fini()},mv=n=>{var e;throw(e=window.__charge)==null||e.rate(),n},kp=()=>Fp&&!lv&&!$T&&!!document.documentElement.requestFullscreen,Ph=()=>!!document.fullscreenElement;async function Hp(){var n,e;if(!(!kp()||Ph()))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await((e=(n=screen.orientation)==null?void 0:n.lock)==null?void 0:e.call(n,"landscape"))}catch{}}var gv=()=>{var n;return(n=document.exitFullscreen)==null?void 0:n.call(document).catch(()=>{})},Op=null,Ih=n=>{Op=n};addEventListener("pointerup",()=>{let n=Op;Op=null,n==null||n()},!0);var Ya=null,Lh=[];addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ya=n,Lh.forEach(e=>e())});addEventListener("appinstalled",()=>{Ya=null,ks("installe","Jeu install\xE9"),Lh.forEach(n=>n())});var xv=()=>!!Ya,vv=n=>Lh.push(n);async function _v(){if(!Ya)return;let n=Ya;Ya=null,n.prompt(),await n.userChoice.catch(()=>{}),Lh.forEach(e=>e())}function yv(){return Bp&&!lv&&!ov?`<p class="aide">Pour jouer en plein \xE9cran : touche Partager, puis \xAB Sur l'\xE9cran d'accueil \xBB.</p>`:ov?cv?`<a class="mb lien" target="_top" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome<small>Pour jouer en plein \xE9cran et garder ta partie</small></a>`:`<button class="mb" data-copier>Copier le lien<small>Puis colle-le tout en haut de ${Bp?"Safari":"ton navigateur"}</small></button>`:""}document.addEventListener("click",async n=>{var s,r;let e=(r=(s=n.target).closest)==null?void 0:r.call(s,"[data-copier]");if(!e)return;let t=new URL("./",location.href).href,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{let a=document.createElement("textarea");a.value=t,a.style.cssText="position:fixed;opacity:0",document.body.append(a),a.select();try{i=document.execCommand("copy")}catch{}a.remove()}e.innerHTML=i?`Lien copi\xE9<small>Ouvre ${Bp?"Safari":"ton navigateur"} et colle-le tout en haut</small>`:`<small>${t.replace("https://","")}</small>`});if(Fp){let n=document.createElement("div");n.id="tourne",n.innerHTML='<svg viewBox="0 0 100 100"><rect x="33" y="19" width="34" height="62" rx="6"/><path d="M46 73h8"/></svg><b>Tourne ton t\xE9l\xE9phone</b><button class="mb hi" data-couche>Mon \xE9cran ne tourne pas</button><button data-debout>Jouer debout</button>',document.body.append(n),n.querySelector("[data-debout]").onclick=()=>document.body.classList.add("debout"),n.querySelector("[data-couche]").onclick=()=>{if(document.getElementById("start").style.display==="none"){document.body.classList.add("debout");return}ks("couche","\xC9cran couch\xE9 par le jeu"),location.href="couche.html"}}function ks(n,e){var t,i;try{(i=(t=window.goatcounter)==null?void 0:t.count)==null||i.call(t,{path:`garbadrome/${n}`,title:`Garbadrome : ${e}`,event:!0})}catch{}}function bv(n){if(!document.documentElement.dataset.version||!("serviceWorker"in navigator))return;let e=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{e&&n()&&location.reload()}),navigator.serviceWorker.register("service-worker.js").catch(()=>{})}var Uh={};async function Mv(n){try{let[e,t]=await Promise.all([ja(`assets/models/${n}.json`,"json"),ja(`assets/models/${n}.bin`,"arrayBuffer")]),i=e.verts,s=0,r=(d,x)=>{let m=new d(t,s,x);return s+=x*d.BYTES_PER_ELEMENT,m},a=r(Float32Array,i*3),o=r(Float32Array,i*3),l=r(Uint8Array,i*4),c=r(Uint8Array,i*4),h=r(Uint8Array,i*4),p=r(Uint16Array,e.tris*3);Uh[n]={info:e,col:l,n:i,position:new $t(a,3),normal:new $t(o,3),skinIndex:new $t(c,4),skinWeight:new $t(h,4,!0),index:new $t(p,1)}}catch{}}var Tl=n=>!!Uh[n],Sv=new Fe({vertexColors:!0,roughness:.78});Sv.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      if (m != 5) diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, k); }`)};var XT=new cn(.24,.24,1.75,8).translate(0,.88,0),YT=new vi({visible:!1}),Nh=new Set,Dh=new Re,Ke=(n,e,t,i,s,r,a,o,l,c=[1,1],h={})=>({nom:n,sexe:e,profil:t,peau:i,hair:s,cheveux:r,haut:a,bas:o,pieds:l,taille:c,...h}),jT=[Ke("M. Kouadio","homme","boss",5912353,"ras",1709588,["chemise",15921902,6,10335448],["jean",2303535,0],[2759186,0],[1.16,1]),Ke("M. Traor\xE9","homme","boss",4532762,"ras",7170662,["chemise",9418720,0],["jean",3817290,0],[1380623,0],[1.12,1.03]),Ke("Mme K\xE9\xEFta","femme","boss",7226665,"chignon",1183244,["tshirt",16051680,0],["jean",1908518,0],[11741754,0],[1.08,1.04]),Ke("Junior","homme","late",8213299,"locks",1774352,["tshirt",1052692,4,15319114],["jean",2765895,5,9347780],[16053492,7,16777215]),Ke("Steph","homme","late",7226665,"casquette",12001067,["tshirt",16185078,4,12001067],["jean",1513501,0],[12001067,7,16777215],[.97,1.03]),Ke("Oc\xE9ane","femme","late",8804666,"lisse",1380366,["tshirt",15968192,4,16777215],["jean",8363206,5,13228271],[16777215,7,15968192]),Ke("Fabrice","homme","coule",4860954,"afro",1380366,["tshirt",9209207,0],["bermuda",6117962,0],[5917244,0],[.92,1.01]),Ke("Zoumana","homme","coule",4138518,"ras",1051658,["tshirt",8011832,1,11049354],["jean",7042182,5,11121344],[3814703,0],[.93,.98]),Ke("Yann","homme","normal",5978146,"degrade",1182987,["tshirt",15759898,2,1284693],["bermuda",16119285,0],[2039588,7,16777215]),Ke("Ars\xE8ne","homme","normal",6963752,"degrade",1182987,["tshirt",2050698,1,15921906],["jean",3428476,5,8363206],[15263976,7,16777215]),Ke("Ladji","homme","normal",4532762,"casquette",1447967,["tshirt",3116899,0],["bermuda",2764086,0],[2050698,7,16777215],[1.03,.97]),Ke("Aya","femme","normal",5978146,"nattes",1839631,["tshirt",15910205,0],["jean",3824268,5,9416924],[16777215,7,16777215]),Ke("Fatim","femme","normal",8015922,"foulard",2060152,["tshirt",15328474,0],["jean",2303535,0],[2060152,7,16777215]),Ke("Mariam","femme","normal",4860954,"afro",1708302,["tshirt",8142752,1,15787766],["jean",6061488,5,11847910],[16110140,7,16777215]),Ke("Gr\xE2ce","femme","coule",5978146,"chignon",1380366,["tshirt",10134394,0],["jean",7042182,5,11121344],[6969932,0],[.95,.98]),Ke("Tantie Akissi","femme","normal",4860954,"foulard",13789470,["tshirt",13789470,3,1716078],["pagne",13789470,3,1716078],[3810328,0],[1.14,1]),Ke("Isma\xEBl","homme","normal",15318946,"degrade",14267756,["tshirt",3108784,4,16777215],["jean",2765895,5,9347780],[16777215,7,16777215]),Ke("Salom\xE9","femme","late",15582890,"nattes",14728564,["tshirt",2062954,0],["jean",15789282,0],[15319114,7,16777215]),Ke("In\xE8s","femme","late",12090706,"lisse",3809042,["tshirt",1118484,0],["jean",6061488,5,12899564],[16777215,7,14707338],[.97,1.03]),Ke("Nadia","femme","normal",12618336,"chignon",2364429,["tshirt",15261940,0],["pagne",8007562,3,15910205],[12092939,0],[.98,1.02]),Ke("Kadi","femme","boss",6962982,"lisse",920330,["tshirt",13111342,0],["pagne",13111342,3,16175978],[13938487,0],[.98,1.05]),Ke("Tantie Rose","femme","normal",5978146,"chignon",1380366,["tshirt",2062938,3,16116160],["pagne",2062938,3,16116160],[3810328,0],[1.08,1],{rond:1.32}),Ke("Mama Bintou","femme","boss",8015152,"foulard",14263584,["tshirt",2768778,3,15910205],["pagne",2768778,3,15910205],[2759186,0],[1.1,.98],{rond:1.42}),Ke("Bijou","femme","normal",11039050,"afro",2758160,["tshirt",15895216,0],["jean",2042436,5,7310008],[16777215,7,16777215],[1.05,1],{rond:1.26}),Ke("Tonton Bl\xE9","homme","normal",4860954,"ras",5591114,["chemise",15910205,6,11879722],["jean",2764086,0],[2759186,0],[1.08,.98],{rond:1.34}),Ke("Kelly","femme","late",9066038,"lisse",1182987,["tshirt",16184300,0],["pagne",1006154,0],[13938487,0],[.96,1.05],{allure:"mannequin"}),Ke("Assetou","femme","normal",4006933,"nattes",985866,["tshirt",15229482,0],["pagne",15918792,3,11876127],[8014364,0],[.96,1.04],{allure:"mannequin"}),Ke("Ma\xEBva","femme","late",11104575,"afro",2889488,["tshirt",1711138,0],["jean",14275784,0],[12726074,0],[.97,1.04],{allure:"mannequin"}),Ke("C\xE9dric","homme","late",4860954,"degrade",920330,["chemise",1316637,0],["jean",13616818,0],[5911580,0],[1.04,1.04]),Ke("Didier","homme","normal",4138518,"ras",920330,["chemise",16052714,0],["jean",2568778,5,7308974],[9067058,0],[1.05,1.05],{allure:"late"}),Ke("Lo\xEFc","homme","late",10118208,"locks",2758416,["chemise",8362630,0],["bermuda",15130574,0],[16053492,7,16777215],[1,1.05]),Ke("Prisca","femme","normal",7226665,"chignon",1183244,["tshirt",14542574,0],["jean",1844272,0],[1380623,0],[.97,1.02],{allure:"presse"}),Ke("Hamed","homme","normal",5912353,"degrade",1182987,["chemise",13096934,6,6258598],["jean",2040876,0],[1380623,0],[.98,1],{allure:"presse"}),Ke("Le Vieux Sory","homme","normal",4138518,"ras",12170411,["chemise",15327951,0],["jean",9141602,0],[5917242,0],[.98,.95],{allure:"vieux"}),Ke("Wilfried","homme","normal",6963752,"degrade",1182987,["tshirt",4869975,0],["jean",3820131,5,9414344],[16053492,7,16777215],[.96,1],{allure:"tel"})],Ev=Ke("Gina la Gourmande","femme","late",10118208,"lisse",3806992,["tshirt",14892634,0],["jean",15921126,0],[16777215,7,14892634],[.97,1.05],{allure:"mannequin"}),Qn={apprenti:Ke("Apprenti","homme","",4860954,"degrade",1182987,["tshirt",14168874,0],["bermuda",2764086,0],[2039588,7,16777215],[.94,.97],{tablier:[15327954,8,8014364]}),salle:Ke("Aide","homme","",5978146,"degrade",1182987,["tshirt",2062922,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{tablier:[2109518,0]}),plonge:Ke("Plongeuse","femme","",4860954,"foulard",2781120,["tshirt",15910205,0],["pagne",2781120,3,16777215],[3810328,0],[1.06,1]),chercheur:Ke("Chercheur","homme","",5978146,"ras",1051658,["tshirt",2779786,0],["jean",3820131,5,9414344],[3814703,0]),pousseur:Ke("Pousseur","homme","",4138518,"casquette",2775706,["tshirt",14715434,0],["bermuda",4868674,0],[3814703,0],[1.05,1]),motard:Ke("Motard","homme","",5978146,"casquette",1579036,["tshirt",15921906,0],["jean",2303535,0],[2763306,7,16777215]),livreur:Ke("Livreur","homme","",4860954,"casquette",3112262,["tshirt",3112262,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{allure:"presse"}),ambulante:Ke("Ambulante","femme","",4532762,"foulard",14721072,["tshirt",3832496,0],["pagne",14721072,3,6955032],[3810328,0],[.98,1.02],{allure:"tete"}),chauffeur:Ke("Chauffeur","homme","",4138518,"casquette",1447967,["chemise",15330543,0],["jean",1447967,0],[1052688,0],[1.02,1]),coach:Ke("Le Vieux Issa","homme","",4860954,"ras",13223098,["chemise",4157272,0],["jean",3817286,0],[3810328,0],[1.04,1],{allure:"vieux"}),vendeuse:Ke("Vendeuse","femme","",5978146,"foulard",12726106,["tshirt",16117730,0],["pagne",2062938,3,15910205],[3810328,0],[1.08,1])},Vp={normal:{v:1.25,pas:.45,cad:8,han:.05,ep:.05,bras:.55,pli:.02,saut:.018},boss:{v:1,pas:.4,cad:6.4,han:.03,ep:.1,bras:.42,pli:-.09,saut:.012,tete:-.1,ecart:.05},late:{v:1.12,pas:.44,cad:6.8,han:.06,ep:.16,bras:.75,pli:-.03,saut:.045,boite:.09,tete:-.06},mannequin:{v:1.18,pas:.47,cad:7.2,han:.15,ep:.09,bras:.48,pli:-.06,saut:.015,tete:-.08,croise:.07},coule:{v:.95,pas:.27,cad:6.6,han:.03,ep:.04,bras:.25,pli:.17,saut:.006,tete:.17},ronde:{v:.98,pas:.3,cad:6.8,han:.13,ep:.12,bras:.4,pli:-.02,saut:.012,ecart:.09,bras2:.16},presse:{v:1.75,pas:.55,cad:10.5,han:.05,ep:.07,bras:.95,pli:.09,saut:.026},vieux:{v:.8,pas:.25,cad:5.8,han:.03,ep:.03,bras:.18,pli:.24,saut:.006,tete:.1},tel:{v:1,pas:.36,cad:7,han:.05,ep:.04,bras:.5,pli:.05,saut:.014,tete:.32,main:"tel"},tete:{v:.92,pas:.33,cad:6.8,han:.14,ep:.02,bras:.35,pli:-.05,saut:.004,tete:-.02,main:"bassine"}},ZT=n=>Vp[(n==null?void 0:n.allure)||(n!=null&&n.rond?"ronde":{boss:"boss",late:(n==null?void 0:n.sexe)==="femme"?"mannequin":"late",coule:"coule"}[n==null?void 0:n.profil])||"normal"],JT=n=>{for(let e of Nh)if(e.who===n&&e.off===0)return!0;return!1};function or(n=()=>!0){let e=jT.filter(s=>Tl(s.sexe)&&n(s)),t=e.filter(s=>!JT(s)),i=t.length?t:e;return i[Math.floor(Math.random()*i.length)]}var Gp=new Map;function KT(n){var T,C,E;if(Gp.has(n))return Gp.get(n);let e=Uh[n.sexe],t=new Set(["corps",n.haut[0],n.bas[0],"baskets",n.hair]);n.bas[0]==="bermuda"&&t.add("mollets"),n.tablier&&t.add("tablier");let i=new Int32Array(e.n).fill(-1),s=[],r=[];for(let v of e.info.parts)if(t.has(v.name))for(let b=v.start;b<v.start+v.count;b++){let A=e.index.array[b];i[A]<0&&(i[A]=s.length,s.push(A)),r.push(i[A])}let a=v=>(Dh.set(v),[Dh.r,Dh.g,Dh.b]),o=[n.peau,n.haut[1],n.bas[1],n.pieds[0],n.cheveux,15723236,n.cheveux,((T=n.tablier)==null?void 0:T[0])||0].map(a),l=[0,n.haut[2]||0,n.bas[2]||0,n.pieds[1]||0,0,0,0,((C=n.tablier)==null?void 0:C[1])||0],c=[0,n.haut[3]||0,n.bas[3]||0,n.pieds[2]||0,0,0,0,((E=n.tablier)==null?void 0:E[2])||0].map(a),h=s.length,p=new Float32Array(h*3),d=new Float32Array(h*3),x=new Uint16Array(h*3),m=new Uint16Array(h*3),_=new Float32Array(h),f=new Uint8Array(h*4),g=new Uint8Array(h*4);s.forEach((v,b)=>{let A=e.col[v*4+3];_[b]=l[A];let R=e.position.array[v*3+1],P=A===0&&Math.abs(e.position.array[v*3])<.21&&R>.6&&R<(n.sexe==="homme"?1.36:1.2)?.02:A===2&&R>(n.sexe==="homme"?.9:.86)?.022:0;for(let D=0;D<3;D++)p[b*3+D]=e.position.array[v*3+D]-e.normal.array[v*3+D]*P,d[b*3+D]=e.normal.array[v*3+D],x[b*3+D]=o[A][D]*(e.col[v*4+D]/255)*65535,m[b*3+D]=c[A][D]*65535;for(let D=0;D<4;D++)f[b*4+D]=e.skinIndex.array[v*4+D],g[b*4+D]=e.skinWeight.array[v*4+D]});let y=new tn,w=(v,b,A,R)=>y.setAttribute(v,new $t(b,A,R));return w("position",p,3),w("normal",d,3),w("color",x,3,!0),w("col2",m,3,!0),w("pat",_,1),w("skinIndex",f,4),w("skinWeight",g,4,!0),y.setIndex(r),Gp.set(n,y),y}function Tv(n){let e=Uh[n.sexe],t=new Ve,i=new Ko(KT(n),Sv),s={},r=e.info.bones.map(_=>{let f=new Da;return f.name=_.name,s[_.name]=f,f});e.info.bones.forEach((_,f)=>{let g=_.parent>=0?e.info.bones[_.parent].pos:[0,0,0];r[f].position.set(_.pos[0]-g[0],_.pos[1]-g[1],_.pos[2]-g[2]),(_.parent>=0?r[_.parent]:i).add(r[f])}),i.updateMatrixWorld(!0),i.bind(new Qo(r)),i.castShadow=!0,i.raycast=()=>{},i.boundingSphere=new Jn(new L(0,.9,0),1.3);let a=new It,o=new It,l=new It,c=new It;t.add(a,o,i,l,c,new re(XT,YT));let[h,p]=n.taille;i.scale.set(h,p*(n.sexe==="femme"?1.05:1),h);let d=n.rond||1,x=(n.sexe==="femme"?.88:.95)/Math.sqrt(h);if(d>1){let _=1+(d-1)*1;s.pelvis.scale.set(_,1,_*1.03);for(let f of["L","R"])s["arm."+f].scale.set(1.12/_,1,1.12/_),s["thigh."+f].scale.set((1+(d-1)*.75)/_,1,(1+(d-1)*.75)/_)}s.head.scale.set(x*Math.min(1.08,d)/d,x,x*Math.min(1.08,d)/(d*1.03)),t.userData.legs=[a,o];let m={g:t,mesh:i,B:s,who:n,legR:a,legL:o,armR:l,armL:c,A:ZT(n),t:Math.random()*10,sit:0,off:0};return t.userData.char=m,t.userData.who=n,Nh.add(m),wv(m,0),t}var ts=(n,e,t)=>n+(e-n)*t,QT=new Fe({color:1316378,roughness:.2,emissive:10470632,emissiveIntensity:0});function e2(n){if(n.tel)return n.tel;let e=new re(new ut(.072,.145,.01),QT);return e.position.set(-.03,-.3,.06),e.rotation.x=.5,n.B["fore.R"].add(e),n.tel=e}function wv(n,e){let{B:t}=n,i=n.A,s=n.g.userData;n.t+=e,n.sit=ts(n.sit,n.g.position.y<-.2||s.sit?1:0,e?Math.min(1,e*8):1);let r=n.legR.rotation.x,a=n.marche=ts(n.marche||0,Math.min(1,(Math.abs(r)+Math.abs(n.legL.rotation.x))/.25),e?Math.min(1,e*7):1)*(1-n.sit),o=i.pas?Math.max(-1,Math.min(1,r/i.pas)):0,l=n.han=ts(n.han||0,o,e?Math.min(1,e*14):1);n.idle=(n.idle||Math.random()*6)+e;let c=(1-a)*(1-n.sit),h=Math.sin(n.idle*.45+n.g.id)*c;(n.geste||0)<=0&&e&&c>.8&&!n.armR.rotation.x&&Math.random()<e*.09&&(n.geste=2.6+Math.random()*3,n.type=i.main==="tel"?"tel":["tel","hanche","nuque","hanche"][Math.floor(Math.random()*4)]),n.geste>0&&(n.geste-=e),a>.3&&i.main!=="tel"&&(n.geste=0);let p=n.tenir=ts(n.tenir||0,n.geste>.3&&!n.armR.rotation.x?1:0,e?Math.min(1,e*5):1),d=n.type==="tel"&&p>.4||i.main==="tel"&&!n.armR.rotation.x&&n.sit<.5;d?e2(n).visible=!0:n.tel&&(n.tel.visible=!1);for(let[y,w,T,C]of[["R",n.legR,n.armR,1],["L",n.legL,n.armL,-1]]){let E=w.rotation.x*(1-n.sit);t["thigh."+y].rotation.x=ts(E,-1.45,n.sit),t["thigh."+y].rotation.z=((i.ecart||0)*-C+(i.croise||0)*C*a)*(1-n.sit)-h*.05,t["shin."+y].rotation.x=ts(Math.max(0,E)*.9+Math.abs(E)*.25+Math.max(0,h*-C)*.22,1.45,n.sit);let v=T.rotation.x,b=-.18,A=0,R=.27+(i.bras2||0);if(Math.abs(v)>2)v=v-Math.PI-2.75,b=-.25,R=.12;else if(v!==0)b=s.coude??-1.35-v*.4;else if(v=-E*i.bras,b=-.18-a*.16,n.sit>.5&&(v=-.45,b=-.9),i.main==="bassine"&&y==="L")v=-2.75,b=-.55,R=.1;else if(y==="R"&&i.main==="tel"&&n.sit<.5)v=-.62,b=-1.45;else if(y==="R"&&p>.01){let P=n.type==="tel"?[-.62,-1.45,.22]:n.type==="nuque"?[-2.5,-1.5,.05]:[.28,-1.15,.62];v=ts(v,P[0],p),b=ts(b,P[1],p),R=ts(R,P[2],p)}t["arm."+y].rotation.set(v,A,C*R),t["fore."+y].rotation.x=b}let x=n.rit=Math.max(0,(n.rit||0)-e),m=s.parle>0?(s.parle-=e,1):0;t.pelvis&&(n.py??=t.pelvis.position.y,t.pelvis.position.y=n.py+(Math.abs(l)*-i.saut+i.saut*.5)*a,t.pelvis.rotation.set(0,-l*.12*a,l*i.han*a+h*.05+(i.boite||0)*Math.max(0,l)*a)),t.spine.rotation.set(.02+i.pli*(1-n.sit)+Math.sin(n.t*1.6)*.012+n.sit*.12+(x>0?Math.abs(Math.sin(n.t*13))*.09:0)+(n.pli=ts(n.pli||0,n.armR.rotation.x&&s.penche||0,e?Math.min(1,e*6):1)),l*i.ep*a*1.4,-l*i.han*a*1.25-h*.04);let _=d?.34:0,f=s.regarde,g=Math.sin(n.t*.43)*.22*(1-_*2);if(f){let y=Math.atan2(f.x-n.g.position.x,f.z-n.g.position.z)-n.g.rotation.y;y=Math.atan2(Math.sin(y),Math.cos(y)),g=Math.max(-.95,Math.min(.95,y))}n.ry=ts(n.ry||0,g,e?Math.min(1,e*5):1),t.head.rotation.set((i.tete||0)*(1-n.sit)-i.pli*.6+Math.sin(n.t*.7)*.05+_+(m?Math.sin(n.t*9)*.05:0)-(x>0?.18:0),n.ry,m?Math.sin(n.t*5)*.05:0)}var Bh=(n,e=1.8)=>{let t=n==null?void 0:n.userData.char;t&&(t.rit=e)};function Av(n,e){for(let t of Nh){let i=t.g;for(;i.parent;)i=i.parent;if(i!==e){t.off+=n,t.off>5&&(t.mesh.skeleton.dispose(),Nh.delete(t));continue}t.off=0,wv(t,n)}}var wl={},Rv=new Set;async function $p(n,e=!1){try{let[t,i]=await Promise.all([ja(`assets/models/${n}.json`,"json"),ja(`assets/models/${n}.bin`,"arrayBuffer")]),s=new Float32Array(i,0,t.verts*3),r=new Int8Array(i,t.verts*12,t.verts*4),a=new Uint16Array(i,t.verts*16,t.idx);if(e)for(let o of t.parts)Rv.add(o.model),wl[o.model]=[];for(let o of t.parts){if(!e&&Rv.has(o.model))continue;let l=new tn;l.setAttribute("position",new $t(s.slice(o.v0*3,(o.v0+o.vn)*3),3)),l.setAttribute("normal",new $t(r.slice(o.v0*4,(o.v0+o.vn)*4),4,!0)),l.setIndex(new $t(a.slice(o.start,o.start+o.count),1)),(wl[o.model]||=[]).push({piece:o.piece,geo:l})}}catch{}}var At=n=>!!wl[n],Ms=(n,e)=>{var t,i;return(i=(t=wl[n])==null?void 0:t.find(s=>!e||s.piece===e))==null?void 0:i.geo};function Ja(n,e,t=!0){let i=new Ve;for(let s of wl[n]){let r=new re(s.geo,e[s.piece]||e.default);r.castShadow=t,r.receiveShadow=t,i.add(r)}return i}var t2=`float hh(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float nn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function Ce(n,e,t){let i=new Fe(n);return i.onBeforeCompile=s=>{t&&Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; float rugo = 1.0;
${t?Object.keys(t).map(r=>`uniform float ${r};`).join(" "):""}
${t2}`).replace("#include <color_fragment>",`#include <color_fragment>
{ ${e} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rugo, 0.05, 1.0);`)},i.customProgramCacheKey=()=>e,i}var Al=n=>Ce({color:n,roughness:.9,side:yt},`
  float a = nn(vB*7.0), b = nn(vB*19.0); diffuseColor.rgb *= 0.55 + 0.55*a + 0.35*step(0.55,b);
  float bord = abs(dot(normalize(vNormal), normalize(vViewPosition))); if (bord < 0.42 && nn(vB*11.0) > 0.25 + bord*1.6) discard;`),Cv=Ce({color:7033144,roughness:1},"diffuseColor.rgb *= 0.65 + 0.6*nn(vB*vec3(22.0,5.0,22.0));"),Oh=Ce({color:16777215,roughness:.6},"float r = length(vB.xy); diffuseColor.rgb = r > 0.21 ? vec3(0.018) : mix(vec3(0.05), vec3(0.62), step(0.055, abs(vB.z)));"),n2=new Fe({color:1054749,roughness:.08,metalness:.4}),Xp={value:0},i2=Ce({color:16777215,roughness:.2},"diffuseColor.rgb = vB.x > 0.0 ? vec3(0.95,0.95,0.88) : vec3(0.55,0.02,0.02); totalEmissiveRadiance += diffuseColor.rgb * uNuit * 2.2;",{uNuit:Xp}),Wp=new Map;function s2(n,e){let t=`${n}-${e}`;if(!Wp.has(t)){let i=new Re(e||0);Wp.set(t,Ce({color:n,roughness:.32,metalness:.15},`if (vB.y < 0.36) diffuseColor.rgb = vec3(0.03);${e?` else if (abs(vB.y-1.06) < 0.13) diffuseColor.rgb = vec3(${i.r.toFixed(3)},${i.g.toFixed(3)},${i.b.toFixed(3)});`:""}`))}return Wp.get(t)}var r2={Citadine:[-1.18,1.2,.72,.32],SUV:[-1.42,1.45,.81,.39],Gbaka:[-1.65,1.75,.78,.36]};function Rl(n,e,t){let i=Ja(n,{caisse:s2(e,t),verre:n2,phares:i2}),[s,r,a,o]=r2[n],l=Ms("Roue");i.userData.roues=[];for(let c of[s,r])for(let h of[1,-1]){let p=new re(l,Oh);p.scale.setScalar(o/.32),p.position.set(c,o,a*h),i.add(p),i.userData.roues.push(p)}return i}function Pv(n){let e=Ja("Moto",{caisse:Ce({color:n,roughness:.4,metalness:.2},"if (vB.x < 0.02 && vB.y > 0.76) diffuseColor.rgb = vec3(0.02); else if (vB.y < 0.55 || vB.x > 0.42) diffuseColor.rgb = vec3(0.07);")});e.userData.roues=[];for(let t of[-.62,.68]){let i=new re(Ms("Roue"),Oh);i.scale.set(.95,.95,.42),i.position.set(t,.3,0),i.castShadow=!0,e.add(i),e.userData.roues.push(i)}return e}var qp=new Map;function Ze(n,e,t,i){let s=Ms(e);if(!s)return n;if(!t){n.geometry.computeBoundingBox();let a=n.geometry.boundingBox;t=[a.max.x-a.min.x,a.max.y-a.min.y,a.max.z-a.min.z,a.min.y]}let r=e+t.map(a=>a.toFixed(3)).join();if(!qp.has(r)){s.computeBoundingBox();let a=s.boundingBox,o=s.clone(),l=a.getSize(new L),c=a.getCenter(new L);o.translate(-c.x,-a.min.y,-c.z).scale(t[0]/l.x,t[1]/l.y,t[2]/l.z).translate(0,t[3],0),qp.set(r,o)}return n.geometry=qp.get(r),i&&(n.material=i),n}var ri=Ce({color:10119738,roughness:.85},"float g = nn(vec3(vB.x*3.0, vB.y*30.0, vB.z*45.0)); diffuseColor.rgb *= 0.62 + 0.55*g; diffuseColor.rgb *= 0.85 + 0.3*nn(vec3(1.0, floor(vB.z*7.15), 3.0));"),dP=Ce({color:16777215,roughness:.55},"float a = nn(vB*55.0), b = nn(vB*160.0); diffuseColor.rgb = mix(vec3(0.20,0.07,0.02), vec3(0.56,0.25,0.06), smoothstep(0.25,0.75,a*0.7+b*0.4)); if (vB.z < -0.030) diffuseColor.rgb *= 0.35;"),Iv=Ce({color:9277588,roughness:.35,metalness:.75},"diffuseColor.rgb *= mix(0.12, 1.0, smoothstep(-0.10, 0.06, vB.y + 0.05*nn(vB*14.0)));"),Cl=Ce({color:15852472,roughness:1},"float a = nn(vB*150.0); diffuseColor.rgb *= 0.78 + 0.32*a;"),Yp=Ce({color:15776030,roughness:.45},"if (vB.y > 0.165 && vB.x > 0.03) diffuseColor.rgb = vec3(0.6,0.04,0.03);");var jp={value:0},Nv=n=>new Fe({color:16777215,transparent:!0,opacity:.24,roughness:.1,depthWrite:!1,...n}),a2=Nv(),Zp=Ce({color:16777215,roughness:.5},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.028,0.016,0.010), vec3(0.17,0.065,0.022), smoothstep(0.45,0.85,a*0.7+b*0.4));
  vec3 chair = mix(vec3(0.24,0.085,0.022), vec3(0.62,0.30,0.095), smoothstep(0.2,0.8,a*0.55+b*0.5)); chair *= 0.75 + 0.25*sin(r*420.0);
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r));`),Ka=Ce({color:16777215,roughness:.25,metalness:.1},`float a = nn(vB*40.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.62,0.67,0.70), vec3(0.055,0.09,0.15), smoothstep(-0.02,0.02,vB.y+0.01*a));
  vec3 chair = mix(vec3(0.30,0.035,0.035), vec3(0.55,0.12,0.10), a); 
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.050,0.057,abs(vB.x)) * smoothstep(0.050,0.044,r));`),o2=Ce({color:16777215,roughness:.24,metalness:.18},`float a = nn(vB*55.0), b = nn(vB*vec3(12.0,70.0,70.0)), t = clamp((vB.x+0.2)/0.36, 0.0, 1.0), h = 0.049*pow(sin(3.14159*pow(t,0.62)),0.72)+0.004;
  float y = vB.y/h, dos = smoothstep(0.10, 0.46, y + 0.16*(b-0.5) + 0.10*sin(vB.x*34.0));
  vec3 c = mix(vec3(0.66,0.70,0.73)*(0.86+0.26*b), vec3(0.030,0.052,0.105)*(0.8+0.6*a), dos);
  float raie = smoothstep(0.30,0.12,abs(fract(y*3.4+0.15)-0.5)) * smoothstep(-0.92,-0.80,y) * smoothstep(0.10,-0.02,y) * smoothstep(-0.085,-0.045,vB.x) * smoothstep(0.150,0.115,vB.x);
  c = mix(c, vec3(0.06,0.085,0.13), 0.78*raie);
  float ouie = abs(vB.x - (-0.1010 - 15.0*(vB.y+0.005)*(vB.y+0.005))); c *= 1.0 - 0.55*smoothstep(0.0032,0.0008,ouie)*step(abs(vB.y+0.002),0.036);
  float o = length(vB.xy - vec2(-0.1665,0.0085)); c = mix(c, vec3(0.80,0.78,0.66), smoothstep(0.0098,0.0086,o)); c = mix(c, vec3(0.012), smoothstep(0.0062,0.0052,o));
  float nag = max(smoothstep(0.163,0.170,vB.x), step(0.030,abs(vB.z))*step(vB.x,-0.045)*step(-0.105,vB.x)*step(abs(vB.y+0.010),0.012)); nag = max(nag, smoothstep(1.06,1.16,abs(y))*smoothstep(-0.11,-0.09,vB.x)); c = mix(c, vec3(0.075,0.085,0.10)*(0.8+0.5*a), nag);
  diffuseColor.rgb = c;`),Uv=(n,e)=>Ce({color:16777215,roughness:.6},`float an = atan(vB.z, vB.x)*0.16; vec2 q = vec2(an + vB.y, an - vB.y) * 62.0; vec2 l = abs(fract(q)-0.5);
  ${n} float haut = smoothstep(0.30, 0.36, vB.y + 0.2);
  diffuseColor.rgb = mix(c, vec3(0.045,0.012,0.008), haut*0.75);
  if (max(l.x,l.y) > 0.38) diffuseColor.rgb = ${e};`),l2=Uv("float a = nn(vB*26.0), b = nn(vec3(vB.x*90.0,vB.y*22.0,vB.z*90.0)); vec3 c = mix(vec3(0.30,0.085,0.018), vec3(0.78,0.36,0.085), a*0.75+b*0.3);","vec3(0.80,0.075,0.02)"),c2=Uv("float a = nn(vB*vec3(60.0,40.0,60.0)), b = nn(vB*30.0+7.0); vec3 c = b > 0.62 ? vec3(0.09,0.30,0.03) : mix(vec3(0.40,0.012,0.008), vec3(0.85,0.07,0.015), a);","vec3(0.06,0.32,0.09)"),Jp=Ce({color:16777215,roughness:.4},"float a = nn(vec3(vB.x*120.0,vB.y*14.0,vB.z*120.0)); diffuseColor.rgb = mix(vec3(0.42,0.14,0.03), vec3(0.85,0.45,0.13), a); if (vB.y > 0.04) diffuseColor.rgb = vec3(0.50,0.33,0.14);"),Kp=Ce({color:16777215,roughness:.22},"float a = nn(vB*30.0); diffuseColor.rgb = mix(vec3(0.62,0.018,0.008), vec3(0.86,0.10,0.015), a); float r = length(vB.xz), t = atan(vB.z,vB.x); if (vB.y > 0.02 && r < 0.012+0.013*abs(sin(t*2.5))) diffuseColor.rgb = vec3(0.07,0.24,0.03);"),Qp=Ce({color:16777215,roughness:.25},"diffuseColor.rgb = vB.x < -0.036 ? vec3(0.09,0.28,0.03) : vec3(0.76,0.03,0.01);"),u2=Ce({color:16777215,roughness:.95},`float a = nn(vB*9.0), b = nn(vB*70.0); vec3 c = vec3(0.50,0.31,0.155) * (0.8 + 0.25*b); c *= 0.94 + 0.06*step(0.5, fract(vB.y*95.0));
  float eau = smoothstep(0.02, -0.05, vB.y - 0.13*a + 0.045); diffuseColor.rgb = mix(c, c*vec3(0.36,0.33,0.32), eau);
  if (vB.z > 0.12 && abs(vB.x) < 0.10 && abs(vB.y-0.035) < 0.020) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.14,0.32), 0.7*step(0.35, nn(vB*vec3(110.0,30.0,1.0))));`),Bv=Ce({color:16777215,roughness:.3,metalness:.62,side:yt},`
  vec2 q = vB.xz - vec2(-0.196, 0.0); float r = length(q), i = floor(r/0.0155), rr = max(0.0001,(i+0.5)*0.0155), n = max(1.0, floor(6.2832*rr/0.0165)), c = fract(atan(q.y,q.x)/6.2832*n + 0.5*mod(i,2.0)) - 0.5;
  float d = length(vec2(c*6.2832*rr/n, r-rr)), z = step(r,0.076)*step(0.004,r); if (z > 0.5 && d < 0.0043) discard;
  float br = nn(vec3(vB.x*30.0,vB.z*900.0,vB.y*300.0)); vec3 col = vec3(0.66,0.67,0.69)*(0.82+0.26*br)*(1.0-0.35*z*(1.0-smoothstep(0.0043,0.0060,d)));
  col = mix(col, vec3(0.52,0.30,0.07), 0.55*step(r,0.09)*smoothstep(0.35,0.75,nn(vB*60.0))); col *= 1.0 - 0.35*smoothstep(-0.12,-0.06,vB.x)*smoothstep(0.06,-0.02,vB.x); diffuseColor.rgb = col;`),ns=n=>new Fe({color:n,roughness:.38,side:yt}),h2=Ce({color:16777215,roughness:1},"float a = nn(vB*170.0); diffuseColor.rgb = (vB.y > 0.006 ? vec3(0.06,0.32,0.08) : vec3(0.95,0.68,0.06)) * (0.62 + 0.5*a);"),d2=Ce({color:16777215,roughness:1},"float a = nn(vB*30.0); vec2 q = fract(vB.xz*26.0); diffuseColor.rgb = mix(vec3(0.74,0.72,0.66), vec3(0.62,0.07,0.06), 0.8*step(0.80, max(q.x,q.y))) * (0.72 + 0.4*a);"),f2=Ce({color:16777215,roughness:1},"float a = nn(vec3(vB.x*150.0,vB.y*9.0,vB.z*150.0)); diffuseColor.rgb = mix(vec3(0.30,0.17,0.05), vec3(0.78,0.56,0.22), a); if (vB.y > 0.06 && vB.y < 0.11) diffuseColor.rgb = vec3(0.55,0.03,0.03);"),Ov=Ce({color:16777215,roughness:.9},"float r = length(vB.xz), a = nn(vB*30.0); vec3 c = mix(vec3(0.40,0.21,0.085), vec3(0.66,0.42,0.20), 0.5+0.5*sin(r*190.0+a*3.0)); diffuseColor.rgb = vB.y > 0.05 ? mix(c, vec3(0.33,0.045,0.03), 0.6*smoothstep(0.55,0.8,nn(vB*17.0))) : c*0.55;"),p2=Ce({color:16777215,roughness:.25,metalness:.55},"diffuseColor.rgb = vB.x < -0.075 ? vec3(0.05,0.03,0.02) : vec3(0.72,0.74,0.76) * (0.85+0.2*nn(vB*60.0));"),kh=Ce({color:16183522,roughness:1},"diffuseColor.rgb *= 0.86 + 0.16*nn(vB*90.0);"),ei=(n,e,t)=>{let i=Ze(new re(new ut(.1,.1,.1),t),n,e,t);return i.castShadow=i.receiveShadow=!0,i};function e0(n,e,t,i=1){let s=new Ve;if(!At(n))return s;let r=new _i(Ms(n),e,t.length),a=new It;return t.forEach(([o,l,c],h)=>{a.position.set(o,l,c),a.rotation.set(Math.sin(h*7)*.9,h*2.4,Math.cos(h*5)*.9),a.scale.setScalar(i*(.9+.2*Math.abs(Math.sin(h*3)))),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!0,r.frustumCulled=!1,s.add(r),s}function Fv(){let n=new Ve;return n.add(ei("Boudin",[.6,.255,.255,-.13],Cl),ei("Boudin",[.64,.275,.275,-.14],a2)),n}function zv(){let n=new Ve;return n.add(ei("Filet",[.36,.38,.29,-.19],l2),e0("Oignon",Jp,[[-.06,.17,.02],[.03,.185,-.03],[.09,.17,.03],[0,.18,.05]],.85)),n}function kv(){let n=new Ve;return n.add(ei("Filet",[.26,.29,.21,-.145],c2),e0("Piment",Qp,[[-.04,.14,.01],[.03,.145,-.02],[.06,.14,.03],[0,.15,.03],[-.02,.145,-.03]],.8)),n}function Hv(){let n=new Ve,e=[];for(let t=0;t<16;t++){let i=Math.floor(t/6),s=t*1.05+i*.5,r=[.085,.105,.075][i];e.push(t%6===5?[0,-.1+i*.065,0]:[Math.cos(s)*r,-.105+i*.065,Math.sin(s)*r*.85])}return n.add(e0("Tomate",Kp,e),ei("Sachet",[.38,.32,.34,-.16],Nv({side:yt,opacity:.26}))),n}function Gv(){let n=new Ve;return n.add(ei("Carton",[.46,.21,.34,-.105],u2)),[[-.006,.026,-.084,0,1.12],[.006,.036,-.028,Math.PI,1],[-.004,.03,.034,.03,1.08],[.008,.036,.086,Math.PI+.03,1.05]].forEach(([e,t,i,s,r])=>{let a=t0();a.position.set(e,t,i),a.rotation.set(r,s,0,"YXZ"),a.scale.setScalar(.95),n.add(a)}),n}var t0=()=>{let n=ei("Thon_Entier",[.405,.135,.08,-.0675],o2);return n.name="thon",n},Hh=(n,e)=>n.children.filter(t=>t.name==="thon").forEach((t,i)=>{t.visible=i<e});function n0(){let n=new Ve,e=ei("Balai_Manche",[.03,1.15,.03,.24],ri),t=ei("Balai_Tete",[.34,.3,.1,0],f2);return n.add(e,t),n}var Il=()=>ei("Eponge",[.13,.045,.085,-.022],h2),i0=()=>ei("Torchon",[.26,.055,.2,0],d2),Gh=()=>ei("Couteau",[.36,.05,.022,-.025],p2);function Vv(){let n={uCuit:{value:0}},e=Ce({color:16777215,roughness:.42},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
    float chair = smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r);
    vec3 cru = mix(vec3(0.60,0.60,0.58), vec3(0.62,0.26,0.20), chair) ; cru = mix(cru, vec3(0.86,0.82,0.74), 0.55*a);
    vec3 dore = mix(vec3(0.42,0.20,0.05), vec3(0.86,0.52,0.16), a*0.6+b*0.4);
    vec3 noir = mix(mix(vec3(0.03,0.016,0.010), vec3(0.17,0.065,0.022), a), mix(vec3(0.24,0.085,0.022), vec3(0.58,0.27,0.08), a), chair);
    float k = uCuit + (a-0.5)*0.25; diffuseColor.rgb = mix(mix(cru, dore, smoothstep(0.05,0.6,k)), noir, smoothstep(0.65,1.15,k));`,n);return e.customProgramCacheKey=()=>"cuisson",e.userData.cuit=n.uCuit,e}var Lv=[15984367,14168090,15323106,14827551,16248806,13182991,12063764,4165418];function Vh(n,e,t,i=1,s=1){let r=new Ve;if(!At("De"))return r;let a=new _i(Ms("De"),new Fe({roughness:.32}),n),o=new It,l=new Re;for(let c=0;c<n;c++){let h=Math.sin((c+i)*12.9898)*43758.5453,p=h-Math.floor(h),d=c*2.4+i,x=e*Math.sqrt((c+.5)/n);o.position.set(Math.cos(d)*x,t*(1-(x/e)**2)*(.55+.45*p),Math.sin(d)*x),o.rotation.set(p*6,c*1.7,p*3),o.scale.setScalar(s*(.75+p*.5)),o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,l.set(Lv[c%Lv.length]))}return a.castShadow=!0,a.frustumCulled=!1,r.add(a),r.userData.des=a,r}var Wv=Ce({color:16777215,roughness:.3},"float r = length(vB.xz); vec3 c = mix(vec3(0.95,0.90,0.93), vec3(0.62,0.30,0.52), smoothstep(0.55,0.95,0.5+0.5*sin(r*620.0))); diffuseColor.rgb = vB.y > 0.030 ? c : mix(vec3(0.42,0.10,0.20), vec3(0.62,0.22,0.34), nn(vB*vec3(90.0,12.0,90.0)));"),qv=Ce({color:16777215,roughness:.2},"float r = length(vB.xz), t = atan(vB.z,vB.x); vec3 c = vec3(0.86,0.16,0.07); if (r > 0.010 && r < 0.028 && abs(sin(t*2.5)) > 0.35) c = mix(vec3(0.80,0.30,0.06), vec3(0.95,0.80,0.45), step(0.66, nn(vB*300.0))); diffuseColor.rgb = vB.y > 0.030 ? c : vec3(0.78,0.05,0.015);"),Ll=new Fe({color:13626101,transparent:!0,opacity:.42,roughness:.08,side:yt,depthWrite:!1});var ot=ei,m2=new Fe({color:11843771,roughness:.38,metalness:.6});function $v(n,e,t,i){let s={uL:{value:n},uH:{value:e},uP:{value:t},uY:{value:i},gras:{value:.35}},r=Ce({color:16777215,roughness:.34,metalness:.62,side:yt},`
    vec2 q = vec2(vB.x/uL, vB.z/uP)*0.547; float y = (vB.y-uY)/uH*0.144, r = length(q), a = atan(q.y,q.x);
    float t = r + 0.53*max(0.0,y-0.004), i = floor(t/0.0170), tc = (i+0.5)*0.0170, rr = tc < 0.16 ? tc : 0.16+(tc-0.16)*0.60, n = max(1.0, floor(6.2832*rr/0.0190));
    float c = fract(a/6.2832*n + 0.5*mod(i,2.0)) - 0.5, d = length(vec2(c*6.2832*rr/n, t-tc)), w = fwidth(t)*0.9;
    float zone = step(t,0.272)*(1.0-step(0.144,t)*step(t,0.166)), trou = zone*(1.0-smoothstep(0.0054-w*0.5,0.0054+w*0.5,d)), bord = zone*(1.0-smoothstep(0.0054,0.0074,d));
    if (w < 0.0045 && zone > 0.5 && d < 0.0054) discard;
    float tour = nn(vec3(t*620.0,a*2.0,1.0)), ray = smoothstep(0.80,0.95,nn(vec3(q.x*30.0+q.y*160.0,q.y*26.0,3.0))), tache = nn(vec3(q*26.0,2.0)), fond = smoothstep(0.075,0.0,y);
    vec3 col = vec3(0.66,0.67,0.68)*(0.86+0.20*tour) + 0.10*ray; col *= 1.0 - 0.42*bord;
    float huile = gras*clamp(fond*1.15 + 0.55*smoothstep(0.52,0.75,tache) - 0.12, 0.0, 1.0); col = mix(col, vec3(0.50,0.27,0.055)*(0.75+0.5*tache), huile*0.78); rugo = mix(1.0+0.5*ray, 0.32, huile);
    float miette = smoothstep(0.735,0.80,nn(vec3(q*150.0,5.0)))*fond*gras; col = mix(col, vec3(0.42,0.20,0.05), miette);
    diffuseColor.rgb = mix(col, vec3(0.045,0.035,0.025), trou*step(0.0045,w)*0.75);`,s),a=ei("Passoire",[n,e,t,i],r);a.userData.gras=s.gras;for(let o of[-1,1])if(At("Anse_Passoire")){let l=new Ve,c=ei("Anse_Passoire",[.135,.068,.017,-.012],m2);c.rotation.x=1.02,l.add(c),l.position.set(o*(n/2-.02),i+e*.8,0),l.rotation.y=o*Math.PI/2,a.add(l)}return a}var Xv=(n,e)=>{let t=new re(new yi(.5,28).rotateX(-Math.PI/2),new Fe({color:10116882,roughness:.06,metalness:.15}));return t.scale.set(n,1,e),t};function Wh(n,e,t){let i={sale:{value:0},mousse:{value:t},onde:{value:0}},s=new Fe({color:e,roughness:.06,metalness:.12,transparent:!0,opacity:.86});s.onBeforeCompile=a=>{Object.assign(a.uniforms,{uT:jp,uSale:i.sale,uMousse:i.mousse,uOnde:i.onde}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        c = mix(c, m, f * step(0.01, uMousse)); diffuseColor.rgb = c; diffuseColor.a = mix(0.82 + 0.15*uSale, 1.0, f*step(0.01,uMousse)); }`)};let r=new re(new yi(n,40).rotateX(-Math.PI/2),s);return r.userData.eau=i,r}var Pl=140,Gr=new It,Dv=new Re,Fh=class{constructor(e){this.m=new _i(new Lr(1,1),new Fe({roughness:.3,transparent:!0,opacity:.85}),Pl),this.m.frustumCulled=!1,this.p=Array.from({length:Pl},()=>({v:0})),this.i=0,e.add(this.m);for(let t=0;t<Pl;t++)Gr.scale.setScalar(0),Gr.updateMatrix(),this.m.setMatrixAt(t,Gr.matrix),this.m.setColorAt(t,Dv)}jet(e,t,i,s,r=8,{force:a=1,taille:o=.008,monte:l=1.1,chute:c=4}={}){for(let h=0;h<r;h++){let p=this.p[this.i],d=Math.random()*6.28,x=Math.random()*.6*a;Object.assign(p,{x:e,y:t,z:i,vx:Math.cos(d)*x,vz:Math.sin(d)*x,vy:l*(.4+Math.random()*.8),v:.5+Math.random()*.5,t:o*(.5+Math.random()),g:c}),this.m.setColorAt(this.i,Dv.set(s)),this.i=(this.i+1)%Pl}this.m.instanceColor.needsUpdate=!0}update(e){let t=!1;for(let i=0;i<Pl;i++){let s=this.p[i];s.v<=0||(t=!0,s.v-=e,s.vy-=s.g*e,s.x+=s.vx*e,s.y=Math.max(.01,s.y+s.vy*e),s.z+=s.vz*e,Gr.position.set(s.x,s.y,s.z),Gr.scale.setScalar(s.v>0?s.t*Math.min(1,s.v*4):0),Gr.updateMatrix(),this.m.setMatrixAt(i,Gr.matrix))}t&&(this.m.instanceMatrix.needsUpdate=!0)}};function Yv(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,32);return n.forEach(([s,r])=>i.addColorStop(s,r)),t.fillStyle=i,t.fillRect(0,0,64,64),new Kn(e)}var zh=class{constructor(e,t=26){let i=Yv([[0,"rgba(255,255,255,.55)"],[.5,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]);this.p=Array.from({length:t},()=>{let s=new Bs(new Us({map:i,transparent:!0,depthWrite:!1,opacity:0}));return s.visible=!1,e.add(s),{s,v:0}}),this.i=0}souffle(e,t,i,{taille:s=.16,vie:r=1.8,monte:a=.35,force:o=.4,couleur:l=16777215}={}){let c=this.p[this.i];this.i=(this.i+1)%this.p.length,Object.assign(c,{v:r,vie:r,taille:s,monte:a,force:o,dx:(Math.random()-.5)*.12}),c.s.position.set(e,t,i),c.s.material.color.set(l),c.s.material.rotation=Math.random()*6,c.s.visible=!0}update(e){for(let t of this.p){if(t.v<=0)continue;if(t.v-=e,t.v<=0){t.s.visible=!1;continue}let i=1-t.v/t.vie;t.s.position.y+=t.monte*e,t.s.position.x+=t.dx*e,t.s.scale.setScalar(t.taille*(.5+i*1.6)),t.s.material.opacity=t.force*Math.min(1,i*5)*(1-i)}}};function jv(n,e,t=[5213439,10274047]){let i=Yv([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.7)"],[1,"rgba(255,255,255,0)"]]),s=new Ve;for(let r=0;r<n;r++){let a=new Bs(new Us({map:i,color:t[r%t.length],transparent:!0,depthWrite:!1,blending:Br}));a.position.set(Math.cos(r/n*6.283)*e,0,Math.sin(r/n*6.283)*e),s.add(a)}return s.userData.vif=(r,a=1)=>s.children.forEach((o,l)=>{let c=.75+.25*Math.sin(r*19+l*2.1)+.15*Math.sin(r*31+l);o.scale.set(.055*a,.1*c*a,1),o.position.y=.03*c*a,o.material.opacity=.85*c}),s}var nn=ot,g2=(n,e,t)=>new L(n,e,t),mn=(n,e=.32)=>new Fe({color:n,roughness:e}),$h=Ce({color:12830923,roughness:.26,metalness:.62,side:yt},"diffuseColor.rgb *= 0.82 + 0.22*nn(vec3(vB.x*6.0, vB.y*120.0, vB.z*6.0));"),Zv=Ce({color:16777215,roughness:.34},`vec2 q = vB.xz*9.0; q.x += 0.5*mod(floor(q.y),2.0); vec2 f = fract(q)-0.5; float r = length(f), t = atan(f.y,f.x);
  vec3 c = vec3(0.80,0.78,0.72); vec2 g = abs(fract(vB.xz*4.5)-0.5); if (max(g.x,g.y) > 0.47) c = vec3(0.10,0.30,0.42); if (r < 0.24+0.09*cos(t*5.0)) c = vec3(0.62,0.05,0.05); if (r < 0.09) c = vec3(0.85,0.62,0.12); if (abs(t-0.9) < 0.22 && r > 0.30 && r < 0.46) c = vec3(0.06,0.28,0.10); diffuseColor.rgb = c;`),x2=Ce({color:16777215,roughness:.14},"vec2 q = vec2(vB.x + vB.z, vB.y) / 0.115; vec2 i = floor(q), f = abs(fract(q)-0.5); float m = mod(i.x + i.y, 2.0); vec3 c = mix(vec3(0.84,0.86,0.82), vec3(0.035,0.24,0.15), m*step(1.0, mod(i.y,3.0))*step(mod(i.y,3.0),1.5)); c *= 0.95 + 0.06*nn(vB*8.0); if (max(f.x,f.y) > 0.475) c = vec3(0.45,0.44,0.40); diffuseColor.rgb = c;"),v2=Ce({color:16777215,roughness:.16},"float a = nn(vB*7.0), b = nn(vB*23.0 + a*3.0); diffuseColor.rgb = mix(vec3(0.70,0.69,0.66), vec3(0.42,0.40,0.38), smoothstep(0.55,0.62,b)*0.6) * (0.92+0.1*a);"),_2=Ce({color:16777215,roughness:.35},"float l = floor(vB.x*11.0), g = nn(vec3(vB.x*70.0, 1.0, vB.z*3.0 + l*5.0)); diffuseColor.rgb = mix(vec3(0.30,0.135,0.045), vec3(0.56,0.31,0.12), g) * (0.86 + 0.22*fract(sin(l*7.7)*43.0));"),y2=Ce({color:16777215,roughness:.55,side:yt},"vec2 q = fract(vB.xz*55.0); float a = nn(vB*3.0); diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.35*a) * (0.9 + 0.12*step(0.5,q.x)*step(0.5,q.y));"),b2=(n,e)=>Ce({color:16777215,roughness:.8,side:yt},`float t = atan(vB.z, vB.x) / 6.2832 * 8.0; diffuseColor.rgb = mix(vec3(${n}), vec3(${e}), step(0.5, fract(t*0.5))) * (0.85+0.2*nn(vB*9.0));`),M2=Ce({color:16777215,roughness:.9,side:yt},"diffuseColor.rgb = vec3(0.42,0.16,0.075) * (0.75+0.45*nn(vB*16.0));"),qh=Ce({color:6963232,roughness:.7},"float g = nn(vec3(vB.x*4.0, vB.y*50.0, vB.z*50.0)); diffuseColor.rgb *= 0.6 + 0.6*g;"),Jv={value:0},eo=Ce({color:16777215,roughness:.24},"float r = length(vB.xz); vec3 bleu = vec3(0.028,0.21,0.63), por = vec3(0.86,0.86,0.84); if (r > 0.098 && r < 0.112) por = vec3(0.03,0.10,0.38); if (r > 0.117) por = vec3(0.05,0.16,0.48); diffuseColor.rgb = mix(bleu, por, uPorc);",{uPorc:Jv});eo.customProgramCacheKey=()=>"assiette";function Dl(n,e,t,i,s,r=2.35){let a=new Ve;a.position.set(e,0,t),a.add(nn("Balai_Manche",[.045,r,.045,0],mn(14211284,.5)));let o=nn("Parasol",[2.34,.465,2.39,0],b2(i,s));return o.position.y=r-.42,a.add(o),n.add(a),a}function r0(n,e,t,i=1,s="Badamier"){let r=new Ve;r.position.set(e,0,t),r.add(nn("Pot",[.34*i,.284*i,.34*i,0],M2));let a=nn("Attieke",[.27*i,.05,.27*i,0],mn(2759184,1));if(a.position.y=.21*i,r.add(a),At(s)){let o=Ja(s,{feuilles:Al(s==="Badamier"?4164154:3108661),tronc:qh}),l=new Hn().setFromObject(o),c=l.max.y-l.min.y;o.scale.set(1*i/c,1.05*i/c,1*i/c),o.position.y=.2*i,r.add(o)}return n.add(r),r}function a0(n,e,t,i=384){let s=document.createElement("canvas");s.width=i,s.height=Math.round(i*e/n),t(s.getContext("2d"),s.width,s.height);let r=new Kn(s);return r.colorSpace=qt,r.anisotropy=4,new re(new Gn(n,e,6,6),new Fe({map:r,roughness:.75}))}var Qa=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.textAlign="center",n.fillText(e,t,i)};function Kv(n,e){let{scene:t,box:i,cyl:s,label:r,mat:a,solids:o,CT:l,TOP:c,W:h,D:p,COV:d,WALL_H:x,tables:m,carafes:_}=e;if(n==="lampes"&&e.lumieres.poserLampes(),n==="toile"){e.toileCiree.material=Zv;for(let f of m){let g=nn("Bache",[1.27,.022,.77,0],Zv);g.position.set(f.x,.708,-2.8),g.visible=f.enabled,t.add(g),f.parts.push(g)}}if(n==="affiches"){let f=a0(.52,.72,(w,T,C)=>{w.fillStyle="#efe6cf",w.fillRect(0,0,T,C),w.fillStyle="#8f1f17",w.fillRect(0,0,T,C*.17),Qa(w,"CR\xC9DIT EST MORT",T/2,C*.115,"bold 38px sans-serif","#fff"),["Mauvais payeur","l'a tu\xE9.","Paie cash ou Wave,","on reste amis."].forEach((E,v)=>Qa(w,E,T/2,C*(.36+v*.13),`${v%2?"italic":"bold"} 36px sans-serif`,"#2b2320"))}),g=a0(.62,.44,(w,T,C)=>{w.fillStyle="#2d6e3a",w.fillRect(0,0,T,C);for(let E=0;E<8;E++)w.fillStyle=E%2?"#2d6e3a":"#347a42",w.fillRect(E*T/8,0,T/8,C);w.fillStyle="#e8801f",w.beginPath(),w.arc(T*.3,C*.42,34,0,7),w.fill(),w.fillRect(T*.22,C*.52,T*.16,C*.32),w.fillStyle="#fff",w.beginPath(),w.arc(T*.56,C*.8,17,0,7),w.fill(),Qa(w,"ALLEZ",T*.7,C*.34,"bold 48px sans-serif","#fff"),Qa(w,"LES \xC9L\xC9PHANTS",T*.7,C*.52,"bold 27px sans-serif","#fff")}),y=a0(.4,.58,(w,T,C)=>{w.fillStyle="#fbfaf5",w.fillRect(0,0,T,C);let E=w.createLinearGradient(0,0,0,C*.45);E.addColorStop(0,"#5f94b4"),E.addColorStop(1,"#c9b98d"),w.fillStyle=E,w.fillRect(0,0,T,C*.45),w.fillStyle="#3c5a35",w.fillRect(0,C*.36,T,C*.09),Qa(w,"2026",T/2,C*.24,"bold 84px sans-serif","#fff");for(let v=0;v<35;v++)Qa(w,`${v%31+1}`,T*(.1+v%7*.133),C*(.56+Math.floor(v/7)*.09),"bold 22px sans-serif",v%7===6?"#b3261e":"#333")});[[f,2.75,1.72],[g,.95,1.92],[y,-2.05,1.72]].forEach(([w,T,C],E)=>{w.position.set(T,C,-p/2+.115),w.rotation.z=[.02,-.025,.015][E],t.add(w)})}if(n==="bassines"){e.washBasin.material=mn(2067082,.25),e.rinseBasin.material=mn(15265006,.22);for(let f of[e.washBasin,e.rinseBasin])f.material.side=yt}if(n==="savon"){let f=new Ve;f.position.set(2.6,.6,3.1),f.add(nn("Bouteille",[.075,.17,.075,0],new Fe({color:5221957,transparent:!0,opacity:.82,roughness:.1})));let g=nn("Robinet",[.05,.075,.018,0],mn(16053492,.3));g.position.y=.155,f.add(g),t.add(f),e.savon.visible=!1,e.savonLiquide=f}if(n==="etagere"){let f=new Ve;f.position.set(h/2-.19,1.18,-.55),f.rotation.y=-Math.PI/2,f.add(nn("Etagere",[1.2,.62,.24,0],qh));let g=[12088348,9051924,14205850,4157226,13214247],y=new Fe({color:14675696,transparent:!0,opacity:.32,roughness:.05,depthWrite:!1});for(let w=0;w<9;w++){let T=new Ve,C=w<5?.045:.36,E=w<5?-.44+w*.17:-.42+(w-5)*.19;T.add(nn("Bocal",[.095,.1,.095,.008],mn(g[w%5],.8)),nn("Bocal",[.112,.15,.112,0],y)),T.position.set(E,C,.01),T.rotation.y=w,f.add(T)}for(let[w,T]of[[.42,.36],[.44,.045]]){let C=nn("Carton",[.24,.17,.17,0],mn(10119996,.95));C.position.set(w,T,0),f.add(C)}t.add(f)}if(n==="bache"){let f=new Ve;for(let g of[-1,1]){let y=nn("Bache",[3.66,.24,2.35,0],y2);y.position.set(g*1.76,0,0),g>0&&(y.rotation.y=Math.PI),f.add(y)}f.position.set(0,2.42,d+1.12),f.rotation.x=.17,t.add(f),f.userData.poteaux=[-1,1].map(g=>{let y=nn("Poteau",[.09,2.36,.09,0],qh);return y.position.set(g*3.28,0,p/2-.12),t.add(y),y}),e.bacheDevant=f,e.state.up.vitres&&o0(e)}if(n==="plantes"&&(r0(t,3.08,-3.55,1.15),r0(t,-3.08,-1.35,.95,"Manguier"),r0(t,3.12,3.72,.85)),n==="sono"){let f=nn("Enceinte",[.34,.56,.305,0],Ce({color:16777215,roughness:.6},"float r = min(length(vB.xy-vec2(0.0,0.17)), length(vB.xy-vec2(0.0,0.40))*1.5); vec3 c = vec3(0.022); if (vB.z > 0.10 && r < 0.115) c = mix(vec3(0.05), vec3(0.16), step(0.5, fract(r*42.0))); diffuseColor.rgb = c;"));f.position.set(-3.18,1.66,-3.62),f.rotation.y=.75,t.add(f);let g=nn("Etagere",[.46,.1,.34,0],qh);g.position.set(-3.18,1.57,-3.66),g.rotation.y=.75,t.add(g),e.enceinte=f}if(n==="lambris"){let g=(h+.05)/4,y=(d+p/2)/4,w=new _i(Ms("Lambris")||new ut(1.8,.05,1.6),_2,16),T=new It;w.geometry.computeBoundingBox();let C=w.geometry.boundingBox.getSize(g2(0,0,0));for(let E=0;E<4;E++)for(let v=0;v<4;v++)T.position.set((E+.5-4/2)*g,0,(v+.5-4/2)*y),T.scale.set(g/C.x,1,y/C.z),T.updateMatrix(),w.setMatrixAt(E*4+v,T.matrix);w.position.set(0,x-.07,(d-p/2)/2),w.receiveShadow=!0,w.frustumCulled=!1,t.add(w)}if(n==="facade"){let f=Ce({color:16777215,roughness:.6},"vec3 c = vB.y < 0.17 ? vec3(0.035,0.23,0.14) : vec3(0.80,0.76,0.64); diffuseColor.rgb = c * (0.88 + 0.18*nn(vB*12.0));"),g=Ce({color:16777215,roughness:.5},"diffuseColor.rgb = (vB.y < -0.55 ? vec3(0.035,0.23,0.14) : vec3(0.82,0.78,0.67)) * (0.9 + 0.14*nn(vB*14.0));");e.murets.forEach(w=>{w.material=f}),e.poteaux.forEach(w=>{w.material=g});let y=nn("Bache",[h+.5,.05,.62,0],Ce({color:16777215,roughness:.75,side:yt},"diffuseColor.rgb = mix(vec3(0.80,0.77,0.68), vec3(0.035,0.23,0.14), step(0.5, fract(vB.x*1.9))) * (0.88+0.16*nn(vB*8.0));"));y.position.set(0,x-.34,d+.42),y.rotation.x=.42,t.add(y)}if(n==="evier"){e.tableEau.visible=!1,e.washBasin.visible=e.rinseBasin.visible=!1;let f=nn("Evier",[1.52,.86,.62,0],$h);f.position.set(2.6,-.02,3),t.add(f),e.evier=f;let g=nn("Robinet",[.24,.42,.06,0],mn(13685975,.2));g.material.metalness=.7,g.rotation.y=-Math.PI/2,g.position.set(2.6,.8,3.22),g.rotation.y=Math.PI/2,t.add(g)}if(n==="bacs"&&e.bins.forEach(f=>{f.material=$h}),n==="porcelaine"&&(Jv.value=1),n==="comptoir"&&(e.devantComptoir.material=x2,e.toileCiree.material=v2,e.toileCiree.scale.set(1.015,1.4,1.03)),n==="terrasse"){Dl(t,-2.55,5.05,"0.80,0.77,0.68","0.55,0.07,0.05");let f=nn("Banc",[1.35,.44,.32,0],ri);f.position.set(-2.55,0,5.32),t.add(f),o.push({x0:-3.25,x1:-1.85,z0:5.15,z1:5.5}),e.terrasse=!0}}function o0(n){n.bacheDevant&&(n.scene.remove(n.bacheDevant),n.bacheDevant.userData.poteaux.forEach(e=>n.scene.remove(e)),n.bacheDevant=null)}var Xh=class{constructor(e,t){this.scene=e,this.h=t,this.niveau=1,this.bulbes=[],this.verre=new Fe({color:16774104,emissive:16763258,emissiveIntensity:0,roughness:.2}),this.halo=new Us({map:this.rond(),color:16767392,transparent:!0,opacity:0,depthWrite:!1,blending:Br}),this.salle=new Dr(16765600,0,9,1.4),this.salle.position.set(.1,2.15,-2.3),this.devant=new Dr(16765600,0,9,1.4),this.devant.position.set(-.4,2.2,.9),this.rue=new Dr(16757610,0,20,1.3),this.rue.position.set(1.5,5,7.4),e.add(this.salle,this.devant,this.rue),this.ampoule(-.4,.75)}rond(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,1,32,32,32);return i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.25,"rgba(255,255,255,.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new Kn(e)}ampoule(e,t,i=this.h-.52,s=1){let r=nn("Ampoule",[.085*s,.15*s,.085*s,-.15*s],this.verre),a=nn("Balai_Manche",[.012,this.h+.1-i,.012,0],mn(1710618,.8)),o=nn("Gobelet",[.045,.05,.045,-.015],mn(1513498,.4)),l=new Bs(this.halo);r.castShadow=!1,r.position.set(e,i,t),a.position.set(e,i,t),o.position.set(e,i,t),l.position.set(e,i-.09,t),l.scale.setScalar(.75),this.scene.add(r,a,o,l),this.bulbes.push(r)}poserLampes(){this.niveau=2.1,[[-1.75,-2.2],[1.75,-2.2],[1.7,.75]].forEach(([e,t])=>this.ampoule(e,t,this.h-.55,1.25))}lampadaire(e,t){let i=nn("Bouteille",[.16,.42,.13,-.21],mn(5922659,.5)),s=new re(i.geometry,this.verreRue||=new Fe({color:16773328,emissive:16756816,emissiveIntensity:0})),r=new Bs(this.haloRue||=this.halo.clone());i.rotation.z=Math.PI/2-.15,i.position.set(e,5.55,t+.55),i.rotation.y=Math.PI/2,s.scale.set(.8,.8,.8),s.rotation.copy(i.rotation),s.position.set(e,5.5,t+.55),r.position.copy(s.position),r.scale.setScalar(2.4),this.scene.add(i,s,r)}regler(e,t,i){let s=Math.max(e,t*.55),r=this.niveau;this.salle.intensity=s*(r>1.5?8.5:2.6),this.devant.intensity=s*(r>1.5?9:5.2),this.verre.emissiveIntensity=s*2.2,this.halo.opacity=s*.8,this.rue.intensity=e*34,this.verreRue&&(this.verreRue.emissiveIntensity=e*2.4,this.haloRue.opacity=e*.85)}};var lr=(n,e)=>new L(n,0,e),Yh=n=>n[Math.floor(Math.random()*n.length)];function Qv(n){let{scene:e,state:t}=n,i={gares:[],passants:[],gensT:4,ambT:25,vendT:7},s={auto:{x:5.7,z:8.05,sortie:[lr(4.6,6.85),lr(2.7,5.3)],libre:!0},moto:{x:-5,z:7.55,sortie:[lr(-4.6,6.7),lr(-3.6,4.62)],libre:!0}};i.place=A=>s[A].libre,i.garer=(A,R,P)=>{let D=s[A];D.libre=!1;let N=n.makeVehicle(R);N.position.set(60,0,D.z),N.rotation.y=Math.PI,R==="moto"&&N.traverse(z=>{z.userData.who&&(z.visible=!1)});let O={g:N,p:D,k:A,mode:"vient",v:9,quand:P,solide:null};return i.gares.push(O),O},i.repartir=A=>{if(!(!A||A.mode==="part")&&(A.mode="part",A.v=.2,n.sfx("porte"),A.solide)){let R=n.solids.indexOf(A.solide);R>=0&&n.solids.splice(R,1)}};let r=(A,R)=>{var P;A.g.position.x-=A.v*R,(P=A.g.userData.roues)==null||P.forEach(D=>{D.rotation.z-=A.v*R/.34})};function a(A){var R;for(let P of[...i.gares])if(P.mode==="vient"){let D=P.g.position.x-P.p.x;P.v=Math.max(.5,Math.min(9,D*.75)),P.g.position.z=P.p.z+Math.min(1.15,Math.max(0,(D-2)*.12)),P.g.rotation.y=Math.PI+(D>2&&D<11?.09:0),r(P,A),P.g.position.x<=P.p.x+.02&&(P.mode="gare",P.g.rotation.y=Math.PI,P.attente=.9,P.k==="auto"&&(P.solide={x0:P.p.x-2.1,x1:P.p.x+2.1,z0:P.p.z-.9,z1:P.p.z+.9},n.solids.push(P.solide)))}else P.mode==="gare"&&P.attente>0?(P.attente-=A,P.attente<=0&&(n.sfx("porte"),(R=P.quand)==null||R.call(P,P))):P.mode==="part"&&(P.v=Math.min(9,P.v+A*2.6),P.g.position.x<P.p.x-2&&(P.p.libre=!0,P.g.position.z=Math.min(9.2,P.g.position.z+A*.8)),r(P,A),P.g.position.x<-85&&(e.remove(P.g),i.gares.splice(i.gares.indexOf(P),1)))}i.decale=A=>i.gares.some(R=>R.k==="auto"&&R.g.position.x<30&&A>R.g.position.x-5.5&&A<R.g.position.x+8)?.75:0;let o=Ce({color:16777215,roughness:.55},"float t = atan(vB.y, vB.z)*9.0, r = vB.x*170.0; float g = 0.5+0.5*sin(r)*sin(t); vec3 c = mix(vec3(0.52,0.29,0.04), vec3(0.86,0.60,0.14), g); c = mix(c, vec3(0.05,0.03,0.02), smoothstep(0.50,0.68,nn(vB*42.0))*0.85); diffuseColor.rgb = c;"),l=Ce({color:1380624,roughness:1},"float a = nn(vB*36.0), b = nn(vB*90.0); diffuseColor.rgb = mix(vec3(0.03), vec3(0.22,0.20,0.19), b); totalEmissiveRadiance += vec3(1.6,0.28,0.03) * smoothstep(0.52,0.70,a) * uFeu;",i.uFeu={uFeu:{value:.6}}),c=-5.35,h=5.55,p=new Ve;p.position.set(c,0,h),p.rotation.y=.3,e.add(p);let d=(A,R,P,D,N=0)=>(A.position.set(R,P,D),A.rotation.y=N,p.add(A),A);d(ot("Fourneau",[.46,.36,.46,0],Ce({color:16777215,roughness:.9},"diffuseColor.rgb = mix(vec3(0.30,0.12,0.06), vec3(0.10,0.07,0.06), smoothstep(0.18,0.34,vB.y + 0.05*nn(vB*20.0)));")),.05,0,0);let x=d(new re(new yi(.17,24).rotateX(-Math.PI/2),l),.05,.325,0);x.castShadow=!1;let m=[0,1,2,3].map(A=>d(ot("Mais",[.25,.048,.048,-.024],o),.05+A%2*.02,.385,-.095+A*.063,A%2?.05:-.06));d(ot("Billot",[.34,.36,.34,0],ri),.05,0,.62);let _=d(ot("Bac",[.52,.24,.36,0],ns(3108768)),.72,0,.18,.2);for(let A=0;A<7;A++){let R=ot("Mais",[.25,.05,.05,-.025],mn(A%3?8363082:14200906,.8));R.position.set(-.12+A%3*.12,.2+Math.floor(A/3)*.045,.02*(A%2)),R.rotation.y=Math.PI/2+A*.1,_.add(R)}Dl(e,c+.55,h+.35,"0.78,0.52,0.08","0.08,0.24,0.38",2.3);let f=n.makeBody(Qn.vendeuse);f.position.set(.05,-.16,.62),f.userData.sit=!0,f.rotation.y=Math.PI,p.add(f);let g=new Ve;{let A=ot("Planche",[.26,.008,.2,0],mn(12159562,.9));g.add(A)}g.rotation.set(.5,0,.2),n.mainDe(f,g),f.userData.coude=-1.05,n.solids.push({x0:c-.75,x1:c+1.15,z0:h-.45,z1:h+1});let y=0,w=9;function T(A,R){let P=n.pluie()<.4;if(f.children[3].rotation.x=P?-.55+Math.sin(R*9)*.16:0,i.uFeu.uFeu.value=P?.75+.35*Math.sin(R*9):.12,y-=A,y<=0&&P&&(y=3.5+Math.random()*2,i.epi={m:Yh(m),t:0}),i.epi){let D=i.epi;D.t+=A/.6,D.m.rotation.x=D.t*Math.PI,D.m.position.y=.385+Math.sin(Math.min(1,D.t)*Math.PI)*.03,D.t>=1&&(i.epi=null)}i.fum=(i.fum||0)-A,i.fum<=0&&P&&(i.fum=.55,n.vapeur.souffle(c+.05,.45,h,{taille:.22,vie:2.4,monte:.45,force:.22,couleur:12170414})),f.userData.regarde=n.pres(c,h,5)?n.player:null,w-=A,w<=0&&(w=22+Math.random()*22,P&&n.pres(c,h,9)&&n.papoter(f,n.line("VENDEUSE_MAIS"),3.2))}let C=[lr(0,7.05),lr(0,7.25),lr(0,13.6),lr(0,13.95)];function E(){var N;let A=or(O=>!O.rond||Math.random()<.5);if(!A)return;let R=n.makeBody(A),P=Math.random()<.5?1:-1,D=Yh(C).z;R.position.set(-P*24,0,D),e.add(R),i.passants.push({g:R,dir:P,z:D,t:0,salue:!1,v:((N=R.userData.char)==null?void 0:N.A.v)||1.2})}function v(){let A=n.makeBody(Qn.ambulante),R=Math.random()<.5?1:-1,P=A.userData.char;if(A.position.set(-R*24,0,7),e.add(A),P){let D=new Ve,N=Yh(["eau","banane","arachide"]);D.add(ot("Bassine",[.44,.13,.44,0],ns(Yh([14205498,4165466,13159632]))));for(let O=0;O<(N==="eau"?9:11);O++){let z=O*2.4,q=.155*Math.sqrt((O+.4)/11),G=N==="eau"?ot("Bouteille",[.065,.2,.065,0],Ll):N==="banane"?ot("Mais",[.17,.042,.042,0],mn(15121710,.55)):ot("Sachet",[.08,.12,.05,0],mn(11104570,.7));G.position.set(Math.cos(z)*q,N==="banane"?.1+O%3*.025:.06,Math.sin(z)*q),G.rotation.set(0,z,N==="banane"?.35:Math.sin(O)*.1),D.add(G)}D.position.set(0,.265,0),D.scale.setScalar(1/P.B.head.scale.x),P.B.head.add(D)}i.passants.push({g:A,dir:R,z:7,t:0,v:.92,amb:!0,stop:0})}function b(A){i.gensT-=A,i.gensT<=0&&(i.gensT=(6+Math.random()*8)/n.affluence(),i.passants.length<3&&E()),i.ambT-=A,i.ambT<=0&&(i.ambT=55+Math.random()*50,n.pluie()<.2&&!i.passants.some(P=>P.amb)&&v());let R=n.pluie()>.4;for(let P of[...i.passants]){let D=P.g,N=D.userData.char,O=(N==null?void 0:N.A)||{pas:.45,cad:8};if(P.amb&&!P.fait&&Math.abs(D.position.x)<1.6&&!R&&(P.fait=!0,P.stop=5,n.papoter(D,n.line("VENDEUSE_RUE"),3.6)),P.stop>0){P.stop-=A,D.userData.legs.forEach(q=>{q.rotation.x*=.8}),D.rotation.y+=(Math.PI-D.rotation.y)*Math.min(1,A*4);continue}let z=P.v*(R?1.9:1);D.position.x+=P.dir*z*A,D.position.z=P.z,P.t+=A*O.cad*(R?1.6:1),D.rotation.y=P.dir*Math.PI/2,D.userData.legs.forEach((q,G)=>{q.rotation.x=Math.sin(P.t+G*Math.PI)*O.pas*(R?1.25:1)}),!P.salue&&!P.amb&&t.level>=3&&P.z<8&&Math.abs(D.position.x)<3&&n.pres(D.position.x,P.z,8)&&(P.salue=!0,Math.random()<.55&&(n.papoter(D,n.line("SALUT_PASSANT"),2.8),P.bras=2)),D.userData.regarde=P.salue&&Math.abs(D.position.x)<5?n.player:null,P.bras>0&&(P.bras-=A,D.children[3].rotation.x=P.bras>0?Math.PI+Math.sin(P.bras*12)*.3:0),Math.abs(D.position.x)>25&&(e.remove(D),i.passants.splice(i.passants.indexOf(P),1))}}return i.update=(A,R)=>{a(A),T(A,R),b(A)},i}var jh=512,is=.2;function e_(n){let e=new Ve;e.visible=!1,n.scene.add(e);let t=Ze(new re(new cn(is,is*.8,.03,40),eo),"Assiette",[is*2,.045,is*2,-.02]),i=document.createElement("canvas");i.width=i.height=jh;let s=i.getContext("2d"),r=new Kn(i);r.colorSpace=qt;let a=new re(new yi(is*.97,48).rotateX(-Math.PI/2),new Fe({map:r,transparent:!0,roughness:.4,depthWrite:!1}));a.position.y=.027,a.renderOrder=3;let o=Il();o.renderOrder=4,o.scale.setScalar(1.05),e.add(t,a,o);let l={on:!1,phase:"frotte",taches:[],mousse:[],doigt:null,t:0,faites:0,slide:0},c=new gi(new L(0,1,0),0),h=new Nr,p=new ke,d=new L,x=new L,m=new L,_=(b,A)=>b+Math.random()*(A-b);function f(){l.taches=[],l.mousse=[];let b=(A,R,P,D)=>{for(let N=0;N<R;N++){let O=_(0,6.28),z=Math.sqrt(Math.random())*.8;l.taches.push({sorte:A,x:Math.cos(O)*z,y:Math.sin(O)*z,r:_(P,D),pv:1,a:_(0,6.28),f:_(0,99)})}};b("huile",6,.26,.44),b("sauce",5,.14,.26),b("noir",4,.08,.14),b("grain",11,.05,.08)}let g=()=>l.phase==="frotte"?l.taches.reduce((b,A)=>b+Math.max(0,A.pv),0)/26:l.mousse.length/Math.max(1,l.mousse0);function y(){s.clearRect(0,0,jh,jh);let b=jh/2;for(let A of l.taches){if(A.pv<=0)continue;let R=b+A.x*b,P=b+A.y*b,D=A.r*b;if(s.globalAlpha=Math.min(1,A.pv*1.1),A.sorte==="grain"){s.fillStyle="#f3e6bd";for(let z=0;z<7;z++){let q=A.f+z*2.1;s.beginPath(),s.arc(R+Math.cos(q)*D*.7*(z%3)/2,P+Math.sin(q)*D*.7*(z%3)/2,4.2,0,7),s.fill()}continue}let N={huile:["rgba(224,150,30,.75)","rgba(190,110,20,.25)"],sauce:["rgba(190,40,18,.95)","rgba(150,40,20,.45)"],noir:["rgba(50,26,14,.95)","rgba(60,30,16,.5)"]}[A.sorte],O=s.createRadialGradient(R,P,D*.1,R,P,D);O.addColorStop(0,N[0]),O.addColorStop(.75,N[1]),O.addColorStop(1,"rgba(120,60,20,0)"),s.fillStyle=O,s.beginPath();for(let z=0;z<=14;z++){let q=z/14*6.283,G=D*(.8+.2*Math.sin(q*3+A.f)+.1*Math.sin(q*5+A.f*2));s.lineTo(R+Math.cos(q)*G,P+Math.sin(q)*G)}s.fill()}s.globalAlpha=1;for(let A of l.mousse){let R=b+A.x*b,P=b+A.y*b,D=A.r*b,N=s.createRadialGradient(R-D*.3,P-D*.35,D*.1,R,P,D);N.addColorStop(0,"rgba(255,255,255,.98)"),N.addColorStop(.6,"rgba(240,248,252,.78)"),N.addColorStop(.92,"rgba(190,215,228,.75)"),N.addColorStop(1,"rgba(160,195,212,.0)"),s.fillStyle=N,s.beginPath(),s.arc(R,P,D,0,7),s.fill()}r.needsUpdate=!0}let w=()=>l.phase==="frotte"?n.bassins.savon:n.bassins.clair;function T(){let b=Math.round((1-g())*100);n.el.innerHTML=`<div class="lt"><b>${l.phase==="frotte"?`<img src="assets/market/savon.webp" alt="">Frotte l'assiette`:'<img src="assets/market/eau.webp" alt="">Rince la mousse'}</b><span>${n.reste()+1} \xE0 laver</span></div><div class="lb"><i style="width:${b}%"></i></div><button data-stop>Arr\xEAter</button>`,n.el.querySelector("[data-stop]").onpointerdown=A=>{A.stopPropagation(),l.stop()}}function C(){if(!n.prendre())return l.stop(!0);l.phase="frotte",l.slide=1,f(),y(),T()}l.start=()=>{l.on||(l.on=!0,l.faites=0,e.visible=!0,n.el.style.display="block",document.body.classList.add("lave"),C())},l.stop=b=>{l.on&&(l.on=!1,l.doigt=null,e.visible=!1,n.el.style.display="none",document.body.classList.remove("lave"),b||n.rendre(),n.fermer(l.faites))};function E(b,A,R,P){var ee,$;let D=Math.hypot(R,P);if(D<.004)return;let N=w().eau,O=Math.min(.5,D)*(1.25-.55*N.sale.value)*(((ee=n.force)==null?void 0:ee.call(n))||1),z=(($=n.salit)==null?void 0:$.call(n))??1,q=!1;if(l.phase==="frotte"){for(let K of l.taches)K.pv>0&&Math.hypot(K.x-b,K.y-A)<.3+K.r*.5&&(K.pv-=O*{huile:1.5,sauce:1.7,noir:1,grain:3}[K.sorte],q=!0);if(Math.hypot(b,A)<.95&&l.mousse.length<190)for(let K=0;K<2;K++){let _e=_(0,6.28),Pe=_(0,.24),ht=b+Math.cos(_e)*Pe,J=A+Math.sin(_e)*Pe;Math.hypot(ht,J)<.9&&l.mousse.push({x:ht,y:J,r:_(.04,.12)})}}else{let K=l.mousse.length;l.mousse=l.mousse.filter(_e=>Math.hypot(_e.x-b,_e.y-A)>.27?!0:(_e.y+=.05,Math.random()>O*4)),q=l.mousse.length<K}let G=m;Math.random()<.35&&n.eclats.jet(G.x+b*is,G.y+.05,G.z+A*is,l.phase==="frotte"?16055295:11066608,2,{force:.5,taille:l.phase==="frotte"?.007:.005,monte:.6,chute:l.phase==="frotte"?1.2:4}),l.bruit=(l.bruit||0)-D,l.bruit<0&&(l.bruit=.35,n.sfx(l.phase==="frotte"?"frotte":"eau")),N.onde.value=1,q&&(y(),T()),g()<.04&&(l.phase==="frotte"?(l.taches=[],N.sale.value=Math.min(1,N.sale.value+.09*z),l.phase="rince",l.mousse0=Math.max(1,l.mousse.length),l.slide=1,y(),T(),n.sfx("pop")):(l.mousse=[],y(),N.sale.value=Math.min(1,N.sale.value+.05*z),l.faites++,n.propre(),n.eclats.jet(G.x,G.y+.08,G.z,16777215,16,{force:1,taille:.006,monte:1.6}),n.sfx("coin"),C()))}let v=b=>(p.set(b.clientX/pn.w*2-1,1-b.clientY/pn.h*2),h.setFromCamera(p,n.camera),c.constant=-(m.y+.05),h.ray.intersectPlane(c,d)?[(d.x-m.x)/is,(d.z-m.z)/is]:null);return addEventListener("pointerdown",b=>{var A,R;l.on&&!((R=(A=b.target).closest)!=null&&R.call(A,"button"))&&(l.doigt=v(b))},!0),addEventListener("pointermove",b=>{if(!l.on||!l.doigt)return;let A=v(b);if(!A)return;let[R,P]=A,[D,N]=l.doigt,O=Math.max(1,Math.ceil(Math.hypot(R-D,P-N)/.15));for(let z=1;z<=O&&l.on;z++)E(D+(R-D)*z/O,N+(P-N)*z/O,(R-D)/O,(P-N)/O);l.on&&(l.doigt=A)},!0),addEventListener("pointerup",()=>{l.doigt=null},!0),addEventListener("pointercancel",()=>{l.doigt=null},!0),l.update=b=>{for(let D of Object.values(n.bassins))D.eau.onde.value=Math.max(0,D.eau.onde.value-b*.8);if(!l.on)return;l.t+=b,l.slide=Math.max(0,l.slide-b*2.2);let A=w().pos;m.set(A.x,A.y+.045-l.slide*.09+Math.sin(l.t*2.1)*.004,A.z),e.position.copy(m),t.rotation.z=Math.sin(l.t*1.7)*.02;let[R,P]=l.doigt||[.95,.35];o.visible=l.phase==="frotte",o.position.x+=(R*is-o.position.x)*Math.min(1,b*22),o.position.z+=(P*is-o.position.z)*Math.min(1,b*22),o.position.y=l.doigt?.052:.075,o.rotation.y=.5+(l.doigt?Math.sin(l.t*9)*.25:0),x.set(A.x,A.y+.47,A.z-.25),n.camera.position.lerp(x,Math.min(1,b*7)),n.camera.rotation.set(-1.1,Math.PI,0,"YXZ")},l._frotter=E,l}var Hs={CLIENT_PAS_POISSON:["Issa, tu as oubli\xE9 mon poisson ?","Atti\xE9k\xE9 seul c'est pour qui ?","Patron, le thon est parti o\xF9 ?"],CLIENT_MAUVAIS_BAC:["J'ai demand\xE9 {prix}, pas \xE7a !","C'est pas le bac de {prix} \xE7a.","Eh, {prix} c'est l\xE0-bas, pas ici."],CLIENT_TROP_PETIT_REFUS:["{prix} pour \xE7a ? Je prends pas !","Trop petit pour {prix}, garde \xE7a.","Je vais pas payer {prix} pour \xE7a."],CLIENT_PETIT_RALE:["Petit hein, mais bon je paie.","Tu as serr\xE9, mais je prends.","\xC7a a r\xE9tr\xE9ci, mais c'est bon."],CLIENT_MANQUE_ATTIEKE:["J'ai demand\xE9 {att} d'atti\xE9k\xE9, compl\xE8te !","C'est pas assez pour {att}, patron.","Ajoute un peu sur mon {att}."],CLIENT_MANQUE_GARNITURE:["Oignon-tomate est o\xF9, chef ?","Mets un peu oignon-tomate dessus.","Garba sans oignon-tomate, \xE7a manque."],CLIENT_MANQUE_CUBE:["J'ai pay\xE9 cube, mets dedans !","Mon cube est rest\xE9 o\xF9 ?","N'oublie pas mon cube, patron."],CLIENT_MANQUE_MAYO:["Et ma mayo alors ?","Mets un sachet de mayo.","J'ai besoin de mayo dessus."],CLIENT_MANQUE_HUILE:["Arrose avec l'huile du poisson.","Un peu d'huile dessus, stp.","C'est sec, mets l'huile."],CLIENT_VEUT_ASSIETTE:["Je mange ici, donne assiette.","Pas sachet, mets sur assiette.","Je vais m'asseoir, donne assiette."],CLIENT_VEUT_SACHET:["C'est pour emporter, mets en sachet.","Donne sachet, je mange \xE0 la maison.","Pas assiette, je pars avec."],CLIENT_ATTACHER:["Attache \xE7a dans sachet noir, patron.","Mets dans le sachet noir et noue.","Emballe-moi \xE7a bien, chef."],CLIENT_MERCI:["Merci Issa, c'est carr\xE9 !","Dieu te b\xE9nisse, \xE0 demain.","Propre, je vais me r\xE9galer."],CLIENT_GROS_MORCEAU:["Ah, tu as gros c\u0153ur !","\xC7a c'est du garba de lat\xE9 !","Merci patron, \xE7a d\xE9passe m\xEAme."],CLIENT_FACHE_PART:["Trop long, je vais ailleurs !","J'ai attendu pour rien, bye.","C'est bon, je mange plus."],CLIENT_PAS_EAU:["La carafe est vide, chef.","Y a plus d'eau ici.","Remplis la carafe, on a soif."],CLIENT_PAS_CARAFE:["Y a m\xEAme pas carafe ici.","Pose une carafe sur la table.","L'eau est o\xF9, patron ?"],APPRENTI_PLUS_THON:["Patron, y a plus de thon.","Stock fini, faut ravitailler.","Plus rien \xE0 couper ici."],APPRENTI_PLATEAU_PLEIN:["Passoire pleine, faut ranger dans bacs.","\xC7a d\xE9borde, viens vider \xE7a.","Range les poissons, patron."],APPRENTI_VIRE:["D'accord patron, je vais me chercher.","C'est comme \xE7a ? Bonne chance.","Ok, merci pour tout."],APPRENTI_FORME:["Maintenant je vais vite, chef !","J'ai compris le coup, patron.","Regarde comment je g\xE8re \xE7a."],CHERCHEUR_TRAVAIL:["Patron, y a pas petite place ?","Je peux couper poisson pour toi.","Donne-moi travail, je vais pas mentir."],EMBAUCHE:["Merci patron, je te d\xE9\xE7ois pas !","C'est valid\xE9, je commence tout de suite.","On est ensemble, chef."],PLUS_ASSIETTES:["Y a plus d'assiette propre ici !","Cuvette vide, faut laver vite.","Assiettes finies, on sert sur quoi ?","Patron, z\xE9ro assiette propre l\xE0."],EAU_SALE:["Eau de vaisselle est trop noire.","Change l'eau, \xE7a lave plus.","Trop de gras, faut vider \xE7a.","Eau l\xE0 d\xE9go\xFBte, mets propre."],POUBELLE_PLEINE:["Poubelle d\xE9borde, faut aller vider !","\xC7a tombe d\xE9j\xE0, sortez \xE7a.","Ordures montent, \xE7a pue ici.","Poubelle pleine, faut attacher sac."],TABLE_PROPRE:["Table brille, pr\xEAt pour client.","Essuy\xE9e nickel, z\xE9ro miette.","Propre comme miroir, au suivant.","Voil\xE0, table est bien nette."],PLONGEUSE_EMBAUCHE:["Merci patron, vaisselle va briller !","Je g\xE8re la cuvette, chef.","Pr\xEAte \xE0 frotter, on commence.","C'est valid\xE9, z\xE9ro assiette sale."],SALLE_EMBAUCHE:["Merci chef, je range les tables !","Je veille sur les bancs.","Salle propre, clients vont kiffer."],CLIENT_VITRES:["Oh, clim et vitres ? Classe !","Garbadrome a chang\xE9, c'est chic.","Frais ici, on reste longtemps."],VIDER_ASSIETTE:["Perte s\xE8che, on jette \xE7a.","Tant pis, \xE7a part \xE0 poubelle.","Dommage, on recommence propre."],CLIENT_MANQUE_OEUF:["J'ai pay\xE9 \u0153uf bouilli, il est o\xF9 ?","Et mon \u0153uf alors, patron ?","Tu as oubli\xE9 mon \u0153uf dessus."],CLIENT_MANQUE_EAU:["Mon sachet d'eau de 50 F !","Et mon eau fra\xEEche, chef ?","Tu as oubli\xE9 mon sachet d'eau."],CLIENT_MANQUE_BIDON:["J'ai demand\xE9 bidon de 100 F.","Mon bidon d'eau est rest\xE9 o\xF9 ?","Donne mon bidon d'eau, patron."],WAVE_ENVOIE:["Je fais Wave de {prix}.","Patron, je t'envoie {prix} par Wave.","Attends, je balance {prix} sur Wave."],WAVE_RESEAU_LENT:["Calme-toi, r\xE9seau est lent mais j'ai pay\xE9 !","C'est d\xE9j\xE0 parti, regarde bien.","Minute, notification va tomber bient\xF4t."],WAVE_PRIS_LA_MAIN:["Pardon chef, voil\xE0 ton cash !","Eh, j'avais oubli\xE9 d'appuyer, tiens.","C'\xE9tait blague hein, prends esp\xE8ces."],WAVE_FUIT:["Il a pris la fuite avec le garba !","Le malin a couru sans payer !","Disparu ! Il a mang\xE9 \xE0 l'\u0153il !"],POURBOIRE:["Tiens, garde {prix} pour le courage.","Prends {prix} dessus, c'est propre.","Voil\xE0 {prix}, tu g\xE8res trop."],AMELIORATION:["Nouveau mat\xE9riel pos\xE9, le garbadrome monte !","C'est carr\xE9 maintenant, au travail !"],CLIENT_SE_SERT:["Je me sers moi-m\xEAme, c'est {prix} hein !","Regarde, j'ai pris dans {prix} direct.","Patron, j'ai choisi dans {prix}, \xE7a va."],TRICHEUR_DEMASQUE:["Pardon Issa, j'ai pris dans {prix} sans faire expr\xE8s.","Ok, tu m'as vu, je paie {prix} alors.","Pardon chef, mon \u0153il a gliss\xE9 sur {prix}."],FAUSSE_ACCUSATION:["Moi tricheur ? Tu m'insultes, je pars !","Regarde bien avant de parler, c'est fini.","Je suis pas voleur, garde ton garba !"],VOLEUR_CUBE_ATTRAPE:["Eh, pose ce cube l\xE0 tout de suite !","Mon cube est pas gratuit, l\xE2che \xE7a !","Tu crois je te vois pas prendre cube ?"],VOLEUR_CUBE_REUSSI:["Un cube a disparu pendant le rush.","Le comptoir a perdu un cube sans bruit.","Un malin a fil\xE9 avec un cube."],GROUPE_COMMANDE:["On a 700 F, fais un seul garba.","Cinq personnes, 700 F, on va partager \xE7a.","Garba de 700 F avec deux fourchettes, stp."],GROUPE_MERCI:["Merci chef, on va partager \xE7a bien !","C'est carr\xE9, chacun va go\xFBter son coin.","Dieu te b\xE9nisse, on revient avec monnaie."],RAJOUT_DEMANDE:["Patron, rajoute un peu de {quoi} stp !","Garbatigui, j'ai besoin de {quoi} encore.","Chef, envoie un petit {quoi} l\xE0-bas."],RAJOUT_MERCI:["Voil\xE0 ! Maintenant le garba est complet.","Merci patron, \xE7a va caler le ventre.","Tu as gros c\u0153ur, merci pour le {quoi}."],POISSON_CADEAU:["Oh, cadeau ? Je vais jamais t'oublier !","Merci Issa, demain je ram\xE8ne mes amis.","Trop gentil, c'est toi mon garbatigui officiel."],NIVEAU_SUPERIEUR:["Niveau valid\xE9 ! Le carrefour parle de toi !","Nouveau niveau, la marmite chauffe encore plus !","Bravo Issa, le garbadrome passe au sup\xE9rieur !"],OBJECTIF_RATE:["Objectif rat\xE9, mais demain on fait casser !","Caisse serr\xE9e aujourd'hui, garde courage pour demain.","Pas grave, m\xEAme le thon a mauvais jours."],CLIENT_MOI_DABORD:["Issa, c'est moi d'abord !","Patron, l\xE8ve les yeux sur moi !","Garbatigui, sers-moi vite, je pars !","Eh chef, je suis press\xE9 l\xE0 !","C'est moi j'ai lev\xE9 main !"],CLIENT_ARRIVE_AVANT:["Eh, je suis l\xE0 avant lui !","Pourquoi il passe avant moi ?","Tu vois pas mon visage ici ?","C'est quel d\xE9sordre \xE7a, Issa ?","Moi j'ai attendu pour rien ?"],CLIENT_POUSSE:["Pardon, laissez-moi toucher comptoir !","Petit passage, je paie cash !","D\xE9calez un peu, on est ensemble !","Je glisse devant, c'est bon !","Poussez pas, je commande vite !"],APPRENTI_PLUS_GAZ:["Patron, bouteille gaz a fini !","Feu coup\xE9, y a plus gaz !","R\xE9chaud froid, gaz est sec !","Chef, faut changer le gaz !"],BOSS_COMMANDE:["Gros thon direct, je paie cash !","Je suis press\xE9, envoie le lourd !"],LATE_COMMANDE:["Garba chic, mets gros thon svp.","Je go\xFBte ton spot, fais propre.","Donne le meilleur bac, chef."],COULE_COMMANDE:["Atti\xE9k\xE9 plus, poisson timide svp.","Y a pas cr\xE9dit aujourd'hui ?","Je partage avec mon gars."],PLUIE:["La pluie tombe, serre sous b\xE2che !","Ciel a perc\xE9, acc\xE9l\xE8re Issa !","Vite, mon garba va prendre eau !","Pluie l\xE0, \xE7a rafra\xEEchit le ventre."],PLUIE_VENDEUR:["Attention, la boue va g\xE2ter sol !","Essuyez les pieds, \xE7a glisse !","Boue monte, levez les bancs !","Gardez vos chaussures, \xE7a va salir."],APPRENTI_PLUS_HUILE:["Plus d'huile pour frire, chef !","Marmite s\xE8che, huile a fini !"],BLAGUE_ATTENTE:["Mon ventre gronde plus fort que les travaux du m\xE9tro.","En 2026, le garba reste la seule valeur s\xFBre ici.","M\xEAme avec la 5G, ton atti\xE9k\xE9 met trop longtemps !","Tu attends ton thon ou tu attends le pont ?","Petit piment seulement, sinon mon estomac va crier.","On dirait tu vas \xE9pouser ce morceau de thon.","\xC0 Abidjan, midi sans garba c'est une journ\xE9e perdue.","J'ai faim depuis la saison des pluies pass\xE9e !"],BLAGUE_TABLE:["Ce thon est tellement frais qu'il va nager encore.","Ajoute l'huile, mon moral est d\xE9j\xE0 bas aujourd'hui.","L'oignon cru l\xE0, c'est mon bouclier contre le stress.","Manger avec les mains, c'est \xE7a le vrai luxe.","Attention, ne regarde pas mon dernier morceau de poisson.","Le piment l\xE0 pique comme un message sans r\xE9ponse.","Mon docteur interdit, mais mon c\u0153ur r\xE9clame ce garba.","C'est plus bon que le buffet d'un grand mariage !"],BLAGUE_REPONSE:["Haha, toi tu connais trop bien le quartier !","Arr\xEAte \xE7a, tu vas me faire \xE9touffer de rire.","Ah oui, l\xE0 tu as frapp\xE9 fort vraiment !","Mon ami, tu m\xE9rites une m\xE9daille de la blague.","Vraiment, Abidjan a ses propres com\xE9diens gratuits !","Haha, dis \xE7a encore quand le chef aura le dos tourn\xE9."],BLAGUE_BAKARY:["Je grille le thon, je grille pas les c\u0153urs !","Si \xE7a br\xFBle, c'est que tu as parl\xE9 trop.","Mon poignet est rapide comme le r\xE9seau fibre optique.","L'huile est chaude, recule ton joli bazin un peu !","Ici, je tourne le poisson mieux qu'un DJ.","Doucement, chef, je suis en plein mode turbo !"],STATUTS:["Apprenti coupeur d'oignons","Plongeur de bassines","Ma\xEEtre du petit piment","As de la spatule","Souffleur de braise","Doseur d'atti\xE9k\xE9","Ma\xEEtre friteur","Chef de l'huile chaude","Patron de la table","Boss du carrefour","Roi du garbadrome","L\xE9gende d'Abidjan 2026"],NIVEAU_GAGNE:["Bravo chef, tout le quartier parle de ton thon !","Tu g\xE8res le carrefour mieux que le maire !","F\xE9licitations patron, ta table ne d\xE9semplit jamais !","Respect, m\xEAme en 2026 personne ne te bat ici.","Tu es pass\xE9 grand ma\xEEtre du sachet noir !","Longue vie au meilleur garbadrome de toute la commune !"],CLIENT_CHIC:["Faites-moi un garba propre, sans tacher ma chemise.","Je veux le meilleur poisson, le prix importe peu.","Un peu de piment, j'ai une r\xE9union apr\xE8s midi.","Vos serviettes sont o\xF9 ? Ma tenue est toute neuve.","M\xEAme \xE0 Abidjan 2026, rien ne vaut ce plat.","Emballez bien le tout pour le bureau, s'il vous pla\xEEt."],BOSS_VOITURE:["Garde la voiture, je prends mon thon bien chaud.","Chef, mets-moi le gros thon pour la route.","M\xEAme dans mon gros 4x4, je pense au garba.","Mon chauffeur m'a dit que ton garba est propre.","Fais vite, le chauffeur attend moteur tournant dehors."],VENDEUSE_RUE:["Eau glac\xE9e, fra\xEEche comme la clim !","Bananes douces, venez prendre !","Arachides grill\xE9es toutes chaudes !","Glace, eau pure, rafra\xEEchis-toi !","Prends tes arachides pour la route !","Belles bananes m\xFBres, pas cher !"],VENDEUSE_MAIS:["Ma\xEFs brais\xE9 tout chaud, viens go\xFBter !","Bon ma\xEFs grill\xE9 au charbon !","Ma\xEFs doux et bien craquant ici !","Qui veut du ma\xEFs bien chaud ?"],PLUIE_SACS:["Vite, rentrez les sacs, la pluie arrive !","Attention, le ciel noircit, sauvez les sacs !","L'orage gronde, les sacs sont dehors !","Rentre les marchandises avant les premi\xE8res gouttes !"],SAC_MOUILLE:["A\xEFe, le sac est tout mouill\xE9 !","L'eau a touch\xE9 le sac, vite !","Oh non, la pluie a tremp\xE9 \xE7a !"],SAC_GATE:["C'est g\xE2t\xE9, le sac est perdu.","Trop tard, ce sac est bon pour la poubelle.","Dommage, l'eau a tout d\xE9truit ici."],HEURE_MIDI:["Midi sonne, la foule arrive !","Pr\xE9parez les bacs, c'est le grand rush !","Tout le quartier a faim maintenant !"],HEURE_SOIR:["La nuit tombe, allumez les lampes !","Le soleil se couche, l'ambiance monte !","Soir\xE9e \xE0 Abidjan, les clients reviennent !"],HEURE_FERME:["Il est 22 heures, on ferme !","Rideau baiss\xE9, merci \xE0 demain !","Fin de service, rangez la table !"],ASSIETTES_POSEES:["Pose ici, on lavera tout apr\xE8s.","Empile l\xE0, pas le temps maintenant.","Laisse dans le coin, priorit\xE9 aux clients !"],ASSIETTES_TROP:["Attention, la pile va tomber !","Trop d'assiettes sales, il faut laver !","\xC7a d\xE9passe la table, au lavage vite !"],OIGNON_COUPE:["A\xEFe, cet oignon me pique les yeux !","Je pleure, mais c'est pas le chagrin !","Ces oignons d'Abidjan sont trop forts !","Vite un mouchoir, mes yeux br\xFBlent !"],LIVREUR:["Vite chef, le client m'attend en haut !","Emballe rapide, mon moteur tourne !","Priorit\xE9 livraison, le trafic va bloquer !","C'est pr\xEAt ? Je dois tracer !"],CRITIQUE:["Attends, je filme d'abord pour mes abonn\xE9s !","Trop styl\xE9 ce thon, regardez ce croustillant !","Faites un joli plat bien photog\xE9nique !","Abidjan 2026 valide fort ce garbadrome !"],MATCH:["Allez les \xC9l\xE9phants, tirez au but !","Oh non, comment il a rat\xE9 \xE7a !","Goooal ! Le quartier va trembler ce soir !","Silence, c'est le penalty d\xE9cisif !"],SALUT_PASSANT:["Bon courage chef, bonne journ\xE9e !","On dit quoi le patron ?","\xC0 tout \xE0 l'heure, garde ma part !","Que la journ\xE9e soit bonne, chef !","Salut le boss, \xE7a chauffe bien !"],COACH:["Bienvenue petit, ici commence ta vraie vie.","Va vite chercher les sacs dehors.","Range bien le thon, chaque pi\xE8ce compte.","Coupe l'oignon et la tomate bien fin.","Balaie \xE7a bien, le garba aime la propret\xE9.","Vide la pelle, sors \xE7a au grand bac.","Remplis la carafe, le client a d\xE9j\xE0 soif.","Cherche l'eau au robinet, la barrique crie famine.","Classe le poisson proprement dans les bacs.","Regarde ton t\xE9l\xE9phone, v\xE9rifie ce qui reste l\xE0.","Ouvre la boutique, le quartier attend.","Sers le client avec un grand sourire.","Lave les assiettes, la propret\xE9 attire.","Essuie la table, autre client va s'asseoir.","Ferme tout et compte ton argent."],LECON:["","","","","","","Mets huile dedans, le poisson va coller.","Change cette eau, c'est devenu bouillon de vaisselle.","Commande au march\xE9 maintenant, sinon rupture assur\xE9e.","Gaz va finir, pr\xE9vois bouteille de secours.","V\xE9rifie ton t\xE9l\xE9phone, on ne devine jamais.","Coupe oignon et tomate, piment attend pas."],FIN_JOURNEE:["Bilan du jour \xB7 Les comptes","Fin de journ\xE9e \xB7 Caisse d'Issa","Cl\xF4ture \xB7 Recette et pertes"]};function be(n,e={}){let t=Hs[n];return t[Math.floor(Math.random()*t.length)].replace(/\{(\w+)\}/g,(s,r)=>e[r]===void 0?"":typeof e[r]=="number"?`${e[r]} F`:e[r])}var t_={2:[{img:"ui/mobilemoney",t:"Paiements Wave",d:"V\xE9rifie sur ton t\xE9l\xE9phone que l'argent est arriv\xE9"},{img:"shop/bache",t:"B\xE2che, bassines, \xE9tag\xE8re\u2026",d:"De nouveaux articles \xE0 la Boutique"},{img:"market/attieke",t:"Rajouts",d:"Les clients redemandent pendant le repas"}],3:[{img:"ui/fish",t:"Ils se servent seuls",d:"Regarde bien dans quel bac ils prennent"},{img:"shop/table3",t:"Une 3e table",d:"Et les plantes, la sono, le cong\xE9lateur"},{img:"shop/plateau",t:"Grand plateau",d:"Quatre assiettes d'un coup"}],4:[{img:"ui/cube_box",t:"Voleurs de cubes",d:"Garde un \u0153il sur la bo\xEEte"},{img:"shop/lambris",t:"Lambris et carrelage",d:"Le lieu devient propre"},{img:"ui/shop",t:"Les boss viennent en voiture",d:"Ils sont press\xE9s mais paient bien"}],5:[{img:"ui/staff",t:"Aides \xE0 engager",d:"Salle et vaisselle"},{img:"market/billets",t:"Bandes de cinq",d:"700 F pour tout le monde"},{img:"shop/tele",t:"T\xE9l\xE9 et \xE9vier",d:"Les soirs de match, \xE7a d\xE9borde"}],6:[{img:"ui/market",t:"Livreurs \xE0 moto",d:"Commandes \xE0 emporter, pay\xE9es 40 % de plus"},{img:"shop/comptoir",t:"Comptoir carrel\xE9",d:"Et la porcelaine, la terrasse"}],7:[{img:"ui/goal",t:"Soirs de match",d:"Double affluence quand la t\xE9l\xE9 marche"},{img:"shop/facade",t:"Le quartier te conna\xEEt",d:"Les passants te saluent"}],8:[{img:"shop/vitres",t:"Vitrer le garbadrome",d:"La pluie et la poussi\xE8re restent dehors"}],9:[{img:"ui/goal",t:"La critique du garba",d:"Elle filme tout : sers-la vite et bien"}],10:[{img:"shop/clim",t:"Le climatiseur",d:"Une fois le lieu vitr\xE9"}],11:[{img:"market/billets",t:"Client\xE8le de bureau",d:"Plus de boss, plus de pourboires"}],12:[{img:"ui/level",t:"Grand patron",d:"Tout Abidjan conna\xEEt ton nom"}]},St=(n,e,t,i,s,r)=>({id:n,lvl:e,price:t,name:i,desc:s,needs:r}),to=[St("affiches",1,4e3,"Affiches et calendrier","\xC7a habille les murs et \xE7a fait rire (+3 % patience)"),St("toile",1,6e3,"Toile cir\xE9e neuve","Sur le comptoir et les tables (+3 % patience)"),St("assiettes",1,8e3,"4 assiettes en plus","Tu tiens plus longtemps avant la vaisselle"),St("lampes",1,1e4,"Trois ampoules","Le soir, on y voit et les clients restent"),St("glaciere",1,12e3,"Glaci\xE8re et eau en sachet","Sachets d'eau fra\xEEche \xE0 50 F"),St("savon",2,9e3,"Savon liquide","La graisse part deux fois plus vite"),St("bassines",2,14e3,"Bassines neuves","L'eau se salit deux fois moins vite"),St("etagere",2,15e3,"\xC9tag\xE8re murale","Cubes et mayo rang\xE9s : moins de vols"),St("oeufs",2,15e3,"\u0152ufs bouillis","Des clients ajoutent un \u0153uf (100 F)"),St("bidons",2,18e3,"Bidons d'eau","Petites bouteilles \xE0 100 F","glaciere"),St("ventilo",2,25e3,"Ventilateur","Les clients patientent plus (+15 %)"),St("bache",2,28e3,"B\xE2che de devant","La pluie ne g\xE2te plus les sacs ni la cour"),St("plantes",3,12e3,"Plantes vertes","Un peu de fra\xEEcheur (+4 % patience)"),St("plateau",3,28e3,"Grand plateau","Tu portes 4 assiettes au lieu de 2"),St("peinture",3,35e3,"Peinture neuve","Murs propres (+10 % patience)"),St("table3",3,4e4,"3e table et bancs","Deux places assises en plus"),St("sono",3,42e3,"Sono","Musique : \xE7a danse et \xE7a attire du monde"),St("enseigne",3,45e3,"Enseigne lumineuse","On te voit de loin, surtout le soir"),St("congel",3,11e4,"Cong\xE9lateur","Eau glac\xE9e, et le thon ne se g\xE2te plus la nuit"),St("tables",4,48e3,"Belles tables","Des clients laissent un pourboire"),St("facade",4,55e3,"Fa\xE7ade repeinte","Muret, poteaux et devanture (+ de clients)","peinture"),St("lavabo",4,6e4,"Lavabo","Les clients se lavent les mains (+10 % patience)"),St("lambris",4,7e4,"Plafond en lambris","Fini la t\xF4le au-dessus de la t\xEAte (+5 % patience)","peinture"),St("distrib",4,75e3,"Distributeur d'eau","Carafes remplies sans aller au robinet","bidons"),St("carreaux",4,9e4,"Carrelage neuf","Le sol se salit moins (+5 % patience)"),St("evier",5,95e3,"\xC9vier inox","Eau courante : plus de seau pour la vaisselle","bassines"),St("tele",5,11e4,"T\xE9l\xE9vision","Le foot passe : on patiente (+20 %) et on revient"),St("machine",5,12e4,"Machine \xE0 d\xE9couper","Bakary d\xE9coupe deux fois plus vite"),St("porcelaine",6,65e3,"Assiettes en porcelaine","4 assiettes de plus, et \xE7a donne du pourboire","assiettes"),St("bacs",6,85e3,"Bacs inox","Le poisson reste chaud (+5 % patience)"),St("terrasse",6,9e4,"Terrasse","Banc et parasol : on attend dehors \xE0 l'ombre"),St("comptoir",6,13e4,"Comptoir carrel\xE9","Un vrai comptoir de restaurant (+8 % patience)","bacs"),St("vitres",8,35e4,"Vitrer le garbadrome","Fa\xE7ade vitr\xE9e et devanture couverte (+10 % patience)","carreaux"),St("clim",10,6e5,"Climatiseur","Le grand luxe (+25 % patience)","vitres")],n_={affiches:.03,toile:.03,lampes:.02,plantes:.04,ventilo:.15,peinture:.1,sono:.06,lavabo:.1,lambris:.05,carreaux:.05,congel:.05,tele:.2,bacs:.05,terrasse:.08,comptoir:.08,vitres:.1,clim:.25},l0=n=>4e3*n,S2={8:.85,9:.75,10:.85,11:1.15,12:1.7,13:1.6,14:1,15:.75,16:.8,17:1,18:1.25,19:1.6,20:1.4,21:.8},E2={1:{n:2,lent:2.8,pat:1.6,mot:"Premier jour : peu de monde, le quartier ne te conna\xEEt pas encore."},2:{n:3,lent:2.1,pat:1.35,mot:"Le bouche-\xE0-oreille commence, un peu plus de monde aujourd'hui."},3:{n:3,lent:1.7,pat:1.25,mot:"Ton nom commence \xE0 tourner dans le quartier."},4:{n:4,lent:1.4,pat:1.15},5:{n:4,lent:1.2,pat:1.1}},Jh=(n,e)=>E2[n]??{n:Math.min(8,4+Math.floor(e/2.5)),lent:1,pat:1},c0=n=>S2[Math.floor(n/60)]??.6,no=n=>`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,cr=480,Kh=1320,Zh=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Qh=n=>Zh(1080,1160,n)+(1-Zh(350,410,n)),i_=n=>Zh(1e3,1090,n)*(1-Zh(1105,1155,n));Ch(45);{let n=0,e=t=>t.then(()=>Ch(45+6*++n));await Promise.all([...["homme","femme"].map(t=>e(Mv(t))),...["rue","articles","atelier","resto","thon"].map(t=>e($p(t))),e($p("details",!0))]),(!Tl("homme")||!Tl("femme")||!At("Passoire"))&&mv(new Error("mod\xE8les non charg\xE9s"))}uv();var sn=new wh({antialias:!Za,powerPreference:"high-performance"});sn.setPixelRatio(Math.min(window.devicePixelRatio,Za?1:1.6));sn.setSize(pn.w,pn.h,!1);sn.shadowMap.enabled=!Za;sn.shadowMap.type=Du;sn.shadowMap.autoUpdate=!1;sn.outputColorSpace=qt;document.body.prepend(sn.domElement);dv(sn.domElement);var X=new Ia;X.background=new Re(11127776);X.fog=new Yo(13162204,26,78);var Je=new In(70,pn.w/pn.h,.05,160),B_=()=>{Je.aspect=pn.w/pn.h,Je.fov=Je.aspect<1?88:70,Je.updateProjectionMatrix()};B_();X.add(Je);var gd=new Fa(16774368,7033920,1.1);X.add(gd);var Es=new za(16773072,2.2);Es.position.set(6,10,8);Es.castShadow=!0;Es.shadow.mapSize.set(1024,1024);Object.assign(Es.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});X.add(Es);var $n=[],oe=[];function tt(n,e=.85){return new Fe({color:n,roughness:e})}function ze(n,e,t,i,s,r,a,{solid:o=!1,parent:l=X}={}){let c=new re(new ut(n,e,t),typeof i=="number"?tt(i):i);return c.position.set(s,r+e/2,a),c.castShadow=c.receiveShadow=!0,l.add(c),o&&$n.push({x0:s-n/2,x1:s+n/2,z0:a-t/2,z1:a+t/2}),c}function rn(n,e,t,i,s,r,a,{solid:o=!1,seg:l=24,parent:c=X}={}){let h=new re(new cn(n,e,t,l),typeof i=="number"?tt(i):i);return h.position.set(s,r+t/2,a),h.castShadow=h.receiveShadow=!0,c.add(h),o&&$n.push({x0:s-e,x1:s+e,z0:a-e,z1:a+e}),h}function Yl(n,{w:e=512,h:t=256,bg:i="#fff7e0",fg:s="#3a210b",font:r="bold 64px sans-serif",border:a=null}={}){let o=document.createElement("canvas");o.width=e,o.height=t;let l=o.getContext("2d");l.fillStyle=i,l.fillRect(0,0,e,t),a&&(l.strokeStyle=a,l.lineWidth=14,l.strokeRect(7,7,e-14,t-14)),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";let c=Array.isArray(n)?n:[n];c.forEach((p,d)=>{l.font=typeof r=="string"?r:r[d],l.fillText(p,e/2,t*(d+1)/(c.length+1))});let h=new Kn(o);return h.colorSpace=qt,h.anisotropy=4,h}function jl(n,e,t,i,s,r,a=0,o={}){let l=new re(new Gn(e,t),new Fe({map:Yl(n,o),roughness:.9}));return l.position.set(i,s,r),l.rotation.y=a,X.add(l),l}var Ot=7,at=8,wi=2.7,L0=1.75;function T2(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#6e5a44",t.fillRect(0,0,256,256);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*64,o=r*64;n&&(s*7+r*3)%5===0||(t.fillStyle=n?(s+r)%2?"#bcae92":"#a8977a":(s+r)%2?"#d9c9a8":"#bfa985",t.beginPath(),n&&(s+r*2)%3===0?(t.moveTo(a+2,o+2),t.lineTo(a+62,o+2),t.lineTo(a+62,o+40),t.lineTo(a+38,o+62),t.lineTo(a+2,o+62)):t.rect(a+2,o+2,60,60),t.fill(),n&&(t.strokeStyle="rgba(60,45,30,.8)",t.lineWidth=1.5,t.beginPath(),t.moveTo(a+10+s*13%40,o+4),t.lineTo(a+30,o+30),t.lineTo(a+50-r*11%30,o+60),t.stroke()))}let i=new Kn(e);return i.wrapS=i.wrapT=Cr,i.colorSpace=qt,i}function s_(n,e,t){let i=T2(t);i.repeat.set(Ot/1.2,(e-n)/1.2);let s=new re(new Gn(Ot,e-n),new Fe({map:i,roughness:t?.95:.7}));return s.rotation.x=-Math.PI/2,s.position.set(0,0,(n+e)/2),s.receiveShadow=!0,X.add(s),s}var w2=[s_(-at/2,L0,!1),s_(L0,at/2,!0)],un=L0+.15,Ud=un+at/2,Bd=(un-at/2)/2,A2=Ce({color:14256730,roughness:.95},`float a = nn(vB*3.2), b = nn(vB*17.0), y = vB.y; diffuseColor.rgb *= 0.74 + 0.30*a + 0.12*b;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20,0.125,0.08), 0.60*smoothstep(0.42,0.0,y + 0.22*a));
  diffuseColor.rgb *= 1.0 - 0.28*smoothstep(2.1,2.7,y)*smoothstep(0.45,0.7,nn(vec3(vB.x*9.0,y*0.8,vB.z*9.0)));
  float xx = vB.z > 0.0 ? -vB.x : vB.x; float w = 0.07*nn(vB*13.0);
  if (y < 0.64+w && xx > 0.98-w && xx < 1.74-0.78*(y-0.1)+w) { vec2 q = vec2((xx + (mod(floor(y*10.0),2.0))*0.06)/0.12, y*10.0); vec2 f = abs(fract(q)-0.5); diffuseColor.rgb = max(f.x*1.0, f.y) > 0.42 ? vec3(0.30,0.27,0.23) : vec3(0.36,0.115,0.055)*(0.7+0.6*nn(vec3(floor(q),2.0)*3.1)); }`),R2=Ce({color:16777215,roughness:.6},"float a = nn(vB*4.0); vec3 c = vB.y < 1.05 ? vec3(0.05,0.30,0.19) : vB.y < 1.10 ? vec3(0.80,0.52,0.08) : vec3(0.90,0.80,0.58); diffuseColor.rgb = c * (0.93 + 0.09*a);"),O_=[],F_=[],z_=[];function rm(n,e,t,i){for(let s of[-.25,.25]){let r=new re(new ut(t/2,wi,.12).translate(0,wi/2,0),A2);Ze(r,"Mur",[t/2,wi,.125,0]),r.rotation.y=i,r.position.set(n+Math.cos(i)*t*s,0,e-Math.sin(i)*t*s),r.castShadow=r.receiveShadow=!0,X.add(r),O_.push(r)}}rm(0,-at/2,Ot,0);rm(-Ot/2,Bd,Ud,Math.PI/2);rm(Ot/2,Bd,Ud,-Math.PI/2);$n.push({x0:-Ot/2,x1:Ot/2,z0:-at/2-.06,z1:-at/2+.06},{x0:-Ot/2-.06,x1:-Ot/2+.06,z0:-at/2,z1:un},{x0:Ot/2-.06,x1:Ot/2+.06,z0:-at/2,z1:un});var C2=Ce({color:16777215,roughness:1},"float a = nn(vB*12.0), b = nn(vB*50.0); diffuseColor.rgb = mix(vec3(0.42,0.37,0.31), vec3(0.62,0.55,0.46), a) * (0.8+0.3*b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24,0.11,0.06), 0.6*smoothstep(0.16,0.0,vB.y+0.05*a));");for(let n of[-1,1]){let e=at/2-un,t=Ze(new re(new ut(e,.38,.13).translate(0,.19,0),tt(10127992)),"Muret",null,At("Muret")&&C2);t.rotation.y=Math.PI/2,t.position.set(n*Ot/2,0,(un+at/2)/2),t.castShadow=t.receiveShadow=!0,X.add(t),F_.push(t),$n.push({x0:n*Ot/2-.06,x1:n*Ot/2+.06,z0:un,z1:at/2})}var Od=Ce({color:8015402,roughness:1},"float g = nn(vec3(vB.x*45.0, vB.y*3.0, vB.z*45.0)); diffuseColor.rgb *= 0.55 + 0.75*g; diffuseColor.rgb *= 0.6 + 0.4*smoothstep(0.0,0.35,vB.y);");for(let n of[-Ot/2+.1,Ot/2-.1])z_.push(Ze(ze(.13,wi+.3,.13,8014374,n,0,un),"Poteau",[.13,wi+.3,.13,-(wi+.3)/2],At("Poteau")&&Od));{let n=new Ve,e=Ud+.5,t=Ot+.6,i=4,s=4,r=Ce({color:16777215,roughness:.55,metalness:.45},"float a = nn(vec3(vB.x*2.0,1.0,vB.z*1.3)), b = nn(vB*vec3(9.0,9.0,3.0)); vec3 c = vec3(0.50,0.52,0.53)*(0.75+0.35*b); diffuseColor.rgb = mix(c, vec3(0.30,0.105,0.035)*(0.6+0.7*b), smoothstep(0.40,0.72,a*0.7+b*0.35));");if(At("Tole")){let a=Ze(new re(new ut(1,1,1)),"Tole",[t/i+.06,.06,e/s+.12,0]),o=new _i(a.geometry,r,i*s),l=new It;for(let c=0;c<i;c++)for(let h=0;h<s;h++)l.position.set((c+.5-i/2)*t/i,(c+h)%2*.012,(h+.5-s/2)*e/s),l.updateMatrix(),o.setMatrixAt(c*s+h,l.matrix);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,n.add(o)}else{let a=new re(new Gn(t,e).rotateX(-Math.PI/2),new Fe({color:10132122,side:yt}));a.castShadow=!0,n.add(a)}for(let a of[-2.6,-.9,.8]){let o=new re(new ut(t,.09,.07),Od);o.position.set(0,-.05,a),n.add(o)}n.rotation.x=.03,n.position.set(0,wi+.17,Bd+.25),X.add(n)}var k_={w:1024,h:288,bg:"#eeece4",fg:"#b0221b",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#1f6b3a"},H_={w:1024,h:288,bg:"#fbfbf7",fg:"#c8201a",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#c9cdcf"},Ts="Garba chez ISSA",$r=null;function xd(n){let e=n.trim().split(/\s+/);return e.length>1?[e[0].toUpperCase(),e.slice(1).join(" ")]:[n.toUpperCase(),""]}var oc=un+.46,lc=wi+.6,P2=ze(3.28,.96,.05,Od,0,lc-.48,oc-.035);for(let n of[-1.2,1.2])ze(.06,.9,.05,Od,n,lc-.55,oc-.08);var D0=jl(xd(Ts),3.2,.9,0,lc,oc,0,k_);function G_(){let n=!!u.up.vitres,e=n?3.36:lc,t=n?at/2+.12:oc;P2.position.set(0,e,t-.035),D0.position.set(0,e,t),$r&&$r.position.set(0,e,t+.015)}function am(n){if(Ts=(n||"").trim().slice(0,24)||"Garba chez ISSA",D0.material.map=Yl(xd(Ts),k_),D0.material.needsUpdate=!0,$r){let e=Yl(xd(Ts),H_);$r.material.map=e,$r.material.emissiveMap=e,$r.material.needsUpdate=!0}}var An=[150,200,250,300,500],ue={x:.15,z:1.2,w:3.5,d:.9,h:.88};if(At("Comptoir"))Ze(ze(ue.w,ue.h,ue.d,8018490,ue.x,0,ue.z),"Comptoir",null,ri);else{ze(ue.w,.05,ue.d,8018490,ue.x,ue.h-.05,ue.z);for(let n of[-1,1])for(let e of[-1,1])ze(.06,ue.h-.05,.06,5913120,ue.x+n*(ue.w/2-.05),0,ue.z+e*(ue.d/2-.05))}var I2=ze(ue.w+.04,.03,ue.d+.04,Ce({color:16777215,roughness:.5},"vec2 q = fract(vB.xz*vec2(7.0,7.0)) - 0.5; float r = length(q), t = atan(q.y,q.x); vec3 c = vec3(0.36,0.52,0.045); if (r < 0.20+0.07*cos(t*5.0)) c = vec3(0.86,0.80,0.20); if (r < 0.08) c = vec3(0.62,0.08,0.03); diffuseColor.rgb = c;"),ue.x,ue.h,ue.z),L2=ze(ue.w,ue.h-.12,.02,3095082,ue.x,.05,ue.z+ue.d/2);$n.push({x0:ue.x-ue.w/2,x1:ue.x+ue.w/2,z0:ue.z-ue.d/2,z1:ue.z+ue.d/2});var Ut=ue.h+.03,D2=[2068302,2781120,14172202,14721056,8007562];function Fd(n,e,t,i,s,r,a,o=!0){let l=ze(n,e,t,ns(i),s,r,a);if(Ze(l,"Bac",[n,e,t,-e/2]),o){let c=$v(n*.93,e*.86,t*.93,-e/2+.03),h=Xv(n*.58,t*.58);h.position.y=-e/2+.018,l.add(c,h),l.userData.passoire=c,l.userData.flaque=h}return l}var Vi=An.map((n,e)=>{let t=ue.x-ue.w/2+.42+e*.66,i=Fd(.6,.17,.46,D2[e],t,Ut,ue.z+.19);return jl(`${n} F`,.3,.12,t,Ut+.07,ue.z+.455,0,{w:256,h:96,font:"bold 66px sans-serif",bg:"#fff3c4",fg:"#7a1a0a",border:"#7a1a0a"}),jl(`${n}`,.16,.07,t,Ut+.07,ue.z-.035,Math.PI,{w:192,h:84,font:"bold 62px sans-serif",bg:"#fff3c4",fg:"#7a1a0a"}),i}),zd=rn(.36,.28,.2,ns(8007454),ue.x-1.1,Ut,ue.z-.22);Ze(zd,"Bassine");Ze(rn(.33,.33,.04,15985362,ue.x-1.1,Ut+.17,ue.z-.22),"Attieke",[.64,.15,.64,-.03],At("Attieke")&&Cl);var Zl=ue.x-.585,bn=new L(ue.x-.225,Ut,ue.z-.27),kd=rn(.13,.1,.085,2071130,Zl,Ut,ue.z-.27);Ze(kd,"Bol");var qr=Vh(70,.1,.045,3);qr.position.set(Zl,Ut+.045,ue.z-.27);X.add(qr);var Hd=ot("Planche",[.36,.022,.23,0],ri);Hd.position.copy(bn);X.add(Hd);var Wr={oignon:ot("Rondelle",[.082,.045,.082,0],Wv),tomate:ot("Rondelle",[.08,.043,.08,0],qv),piment:ot("Piment",[.09,.022,.024,0],Qp),entier:ot("Oignon",null,Jp),entiere:ot("Tomate",null,Kp)};{let n={oignon:[-.05,.022,.03],tomate:[.06,.022,.05],piment:[0,.024,-.075],entier:[.225,0,.08],entiere:[.225,0,-.02]};for(let[e,t]of Object.entries(Wr))t.position.copy(bn).add(new L(...n[e])),t.rotation.y=n[e][0]*9,X.add(t);for(let e of["entier","entiere"]){Wr[e].geometry.computeBoundingBox();let t=Wr[e].geometry.boundingBox;Wr[e].scale.setScalar(.075/(t.max.x-t.min.x)),Wr[e].position.y=Ut-t.min.y*Wr[e].scale.x}}var Ss=Gh();Ss.scale.setScalar(.72);Ss.rotation.set(Math.PI/2,0,.12);Ss.position.set(bn.x+.02,Ut+.034,bn.z-.035);X.add(Ss);var Mo=new Ve;X.add(Mo);var N0=14,U0=()=>6+(u.up.assiettes?4:0)+(u.up.porcelaine?4:0);for(let n=0;n<N0;n++)Ze(rn(.12,.1,.022,eo,ue.x+.5,Ut+n*.022,ue.z-.25,{parent:Mo}),"Assiette",[.25,.024,.25,-.011]);var om=ze(.18,.04,.14,new Fe({color:16777215,transparent:!0,opacity:.55,roughness:.2}),ue.x+.2,Ut,ue.z-.25),lm=ze(.2,.05,.14,1118481,ue.x+.8,Ut,ue.z-.25),Gs=ze(.45,.42,.34,3108816,ue.x+2.05,0,ue.z+.15),cm=ze(.47,.05,.36,16119285,ue.x+2.05,.42,ue.z+.15);Ze(Gs,"Glaciere",[.46,.46,.35,-.21],At("Glaciere")&&Ce({color:16777215,roughness:.45},"diffuseColor.rgb = vB.y > 0.165 ? vec3(0.88,0.89,0.88) : vec3(0.03,0.15,0.55);"));At("Glaciere")&&X.remove(cm);Gs.visible=cm.visible=!1;var V_=new ll;function um(n,e){let t=new Fe({color:e,roughness:.6});return V_.load(n,i=>{i.colorSpace=qt,t.map=i,t.color.set(16777215),t.needsUpdate=!0}),t}var N2=um("assets/ui/cube_wrap.webp",14694699),U2=um("assets/ui/mayo_sachet.webp",16117712);for(let[n,e,t]of[[om,Ll,7],[lm,new Fe({color:855312,roughness:.32}),8]])if(At("Sachet")){n.material=new vi({visible:!1}),n.castShadow=!1;for(let i=0;i<t;i++){let s=ot("Torchon",[.175+i%3*.008,.012,.135,0],e);s.position.set(n.position.x+Math.sin(i*3)*.008,Ut+.002+i*.0065,n.position.z+Math.cos(i*5)*.007),s.rotation.y=Math.sin(i*7)*.16,s.castShadow=!1,X.add(s)}}var hm=ze(.24,.02,.18,14211288,ue.x+1.1,Ut,ue.z-.25),W_=[];for(let n=0;n<14;n++){let e=new re(new ut(.035,.006,.065),U2);e.position.set(ue.x+1.02+n%4*.05+Math.sin(n*7)*.01,Ut+.025+Math.floor(n/4)*.007,ue.z-.31+Math.floor(n/4%2)*.06+Math.cos(n*3)*.02),e.rotation.y=Math.sin(n*5)*.8,X.add(e),W_.push(e)}var cc=ze(.16,.07,.12,0,ue.x+1.45,Ut,ue.z-.25);cc.material=um("assets/ui/cube_wrap.webp",15909424);var B0=[];for(let n=0;n<12;n++){let e=new re(new ut(.03,.03,.03),N2);e.position.set(ue.x+1.395+n%4*.035,Ut+.085+Math.floor(n/8)*.03,ue.z-.285+Math.floor(n/4%2)*.04),e.rotation.y=Math.sin(n*3)*.3,X.add(e),B0.push(e)}Ze(ze(1.3,.85,.7,9067058,-2.55,0,2.9,{solid:!0}),"Poste",null,At("Poste")&&ri);Ze(ze(.42,.09,.42,14267002,-2.55,.85,2.85),"Billot",null,At("Billot")&&Ov);var Gd=Gh();Gd.rotation.set(Math.PI/2,0,.5);Gd.position.set(-2.32,.952,2.73);X.add(Gd);var as=ot("Thon_C",[.2,.09,.11,-.045],Ka);as.position.set(-2.55,.985,2.86);as.rotation.y=.2;as.visible=!1;X.add(as);var dr=t0();dr.position.set(-2.55,.985,2.84);dr.rotation.set(1.42,.25,0,"YXZ");dr.visible=!1;X.add(dr);var q_=[];Fd(.44,.15,.4,12597547,-3,.85,2.92,!1);for(let n=0;n<6;n++){let e=ot("Thon_"+"ABC"[n%3],[.15,.085,.095,-.04],Ka);e.position.set(-3+[-.07,.07,0,-.05,.06,0][n],.915+(n>2?.055:0),2.92+[-.05,-.04,.06,.03,.02,-.03][n]),e.rotation.y=n*1.3,X.add(e),q_.push(e)}{Fd(.4,.13,.38,15921898,-2.09,.85,2.96,!1);let n=Ze(rn(.15,.15,.06,kh,-2.09,.885,2.96),"Attieke",[.31,.075,.3,-.03]);n.castShadow=!1;let e=Ze(rn(.07,.05,.05,4165466,-2.3,.85,3.13),"Bol"),t=Ze(rn(.055,.055,.02,kh,-2.3,.88,3.13),"Attieke",[.11,.03,.11,-.01]);e.castShadow=t.castShadow=!1,Ze(ze(.27,.25,.27,ns(1909808),-1.72,0,3.05),"Seau");for(let i=0;i<4;i++){let s=ot("Thon_A",[.09,.03,.06,0],Ka);s.position.set(-1.72+Math.sin(i*2)*.05,.18+i*.012,3.05+Math.cos(i*2)*.05),s.rotation.set(i,i*2,0),X.add(s)}}var $_=rn(.17,.17,.55,15909424,-3.15,0,3.6,{solid:!0});Ze($_,"Bidon",[.36,.55,.26,-.275],At("Bidon")&&Yp);Ze(rn(.16,.16,.45,3112912,-2.9,0,.6,{solid:!0}),"Gaz",[.34,.6,.34,-.225]);var ia=Ze(rn(.32,.26,.32,3815994,-2.9,.45,.6),"Wok",[.72,.2,.72,-.03],At("Wok")&&Iv),B2=new Fe({color:12089628,roughness:.08,metalness:.2});rn(.3,.3,.02,B2,-2.9,.74,.6);var jr=[0,1].map(n=>{let e=ot("Thon_"+"AB"[n],[.15,.085,.1,-.045],Zp);return e.position.set(-2.98+n*.17,.62,.55+n*.1),e.visible=!1,X.add(e),e}),ui=[],X_=[-1.6,1.4,-.1];for(let n of X_){let e=n!==-.1,t={x:n,enabled:e,mesh:ze(1.2,.72,.7,10119738,n,0,-2.8,{solid:e}),dirty:!1,seats:[n-.3,n+.3].map(i=>({x:i,taken:null})),parts:[]};t.parts.push(t.mesh,ze(1.2,.42,.28,8014374,n,0,-2.15,{solid:e}),ze(1.2,.42,.28,8014374,n,0,-3.5,{solid:e})),t.parts.slice(0,3).forEach((i,s)=>Ze(i,s?"Banc":"Table",null,At("Table")&&ri)),ui.push(t)}var Y_=Ze(ze(1.5,.6,.6,9067058,2.6,0,3,{solid:!0}),"Table_Eau",null,At("Table_Eau")&&ri),j_=Ze(rn(.35,.28,.21,ns(8006172),2.24,.6,3),"Bassine"),Z_=Ze(rn(.35,.28,.21,ns(2060213),2.96,.6,3),"Bassine"),Mn=Wh(.305,11128020,.5),os=Wh(.305,9425124,0);Mn.position.set(2.24,.765,3);os.position.set(2.96,.765,3);X.add(Mn,os);var O2=Ze(ze(.4,.6,.4,9067058,1.62,0,3.02,{solid:!0}),"Table_Eau",null,At("Table_Eau")&&ri),J_=Ce({color:16777215,roughness:.4},"float a = nn(vB*45.0), b = nn(vB*110.0), r = length(vB.xz); vec3 c = vec3(0.028,0.21,0.63); if (a > 0.52 && r < 0.10) c = mix(vec3(0.55,0.24,0.03), vec3(0.88,0.80,0.58), step(0.55,b)); diffuseColor.rgb = c;"),K_=[];for(let n=0;n<14;n++){let e=Ze(new re(new cn(.12,.1,.022,24),J_),"Assiette",[.25,.028,.25,0]);e.position.set(1.62+Math.sin(n*2.7)*.014,.6+n*.026,3.02+Math.cos(n*1.9)*.014),e.rotation.set(Math.sin(n*3)*.04,n*1.3,Math.cos(n*2)*.04),e.castShadow=!0,e.visible=!1,X.add(e),K_.push(e)}var Q_=[];for(let n=0;n<5;n++){let e=Ze(new re(new cn(.12,.1,.022,24),J_),"Assiette",[.25,.03,.25,-.011]);e.position.set(2.24+Math.sin(n*2.2)*.1,.755+n*.012,3+Math.cos(n*2.2)*.09),e.rotation.set(.5+Math.sin(n)*.25,n,.3),e.castShadow=!0,X.add(e),Q_.push(e)}var So=Il();So.position.set(2.6,.625,2.76);So.rotation.y=.4;X.add(So);var Vd=ot("Savon",[.085,.045,.055,0],Ce({color:16777215,roughness:.45},"diffuseColor.rgb = vec3(0.72,0.60,0.34) * (0.86 + 0.2*nn(vB*60.0));"));Vd.position.set(2.6,.6,2.9);Vd.rotation.y=.3;X.add(Vd);var Wd=Ze(ze(.46,.6,.46,ns(2831424),3.18,0,1.55,{solid:!0}),"Poubelle"),u0=Ze(rn(.18,.18,.05,Ce({color:16777215,roughness:1},"float a = nn(vB*30.0), b = nn(vB*65.0); diffuseColor.rgb = b > 0.62 ? vec3(0.85,0.82,0.74) : mix(vec3(0.16,0.09,0.04), vec3(0.36,0.30,0.10), a);"),3.18,.2,1.55),"Attieke",[.36,.13,.36,-.04]),dm=Ze(ze(.8,1.05,.8,ns(3112250),4.6,0,6.6,{solid:!0}),"Poubelle"),go=[-3.05,-2.5].map(n=>{let e=rn(.27,.27,.85,3104688,n,0,-3.6,{solid:!0});return e.userData.water=rn(.25,.25,.02,8370392,n,.85,-3.6),Ze(e,"Barrique"),e.userData.level=.6,e}),_r=[];for(let n of X_){let e=ui.find(s=>s.x===n),t=rn(.06,.075,.24,new Fe({color:16748464,transparent:!0,opacity:.55,roughness:.3}),n,.72,-2.8),i=new re(new cn(.05,.065,1,14),new Fe({color:10474464,transparent:!0,opacity:.8}));t.add(i),Ze(t,"Pichet",[.19,.24,.16,-.12]),t.userData={kind:"carafe",icon:"\u{1F4A7}",name:"Carafe",h:.24,level:1,water:i,home:t.position.clone(),table:n},_r.push(t),e.parts.push(t);for(let s of[-.3,.3])e.parts.push(Ze(rn(.04,.032,.09,new Fe({color:s<0?3112888:14197532,roughness:.4,side:yt}),n+s,.72,-2.75),"Gobelet",[.084,.092,.083,-.045]));e.enabled||e.parts.forEach(s=>{s.visible=!1})}var O0={closed:new Fe({map:Yl("FERM\xC9",{bg:"#c0392b",fg:"#fff",font:"bold 120px sans-serif"})}),open:new Fe({map:Yl("OUVERT",{bg:"#27ae60",fg:"#fff",font:"bold 120px sans-serif"})})},$s=new re(new ut(.7,.35,.03),O0.closed);$s.position.set(Ot/2-.1,1.3,un+.08);$s.castShadow=!0;X.add($s);var u={min:cr,garnis:3,second:[],trempe:0,pelle:0,ordures:0,emp:{},kg:{Atti\u00E9k\u00E9:.5,Oignons:.3,Tomates:.3,Huile:0,Piment:.25},cubes:14,mayoSachets:8,gas:3.2,potOil:1.2,hier:0,tut:{binned:0,washed:0},level:1,fidelity:0,stolenFish:0,stolenCubes:0,caught:0,up:{},waterSachets:0,bottles:0,day:1,cash:0,waveIn:0,lostWave:0,waveLog:[],dayStarted:!1,epargne:0,poche:0,complaints:0,money:5e3,recette:0,served:0,angry:0,open:!1,carrying:null,stock:{Atti\u00E9k\u00E9:0,Oignons:0,Tomates:0,Huile:0,Thon:0}},ae=n=>document.getElementById(n);function Ct(){if(ae("money").textContent=F0(u.money),ae("state").textContent=u.open?"Ouvert":"Ferm\xE9",ae("stateAct").textContent=u.open?"Fermer":"Ouvrir",ae("stateBox").classList.toggle("on",u.open),ae("lvl").textContent=u.level,ae("titre").textContent=fm(),ae("carry").style.display=u.carrying?"":"none",u.carrying&&["plate","sachet"].includes(u.carrying.userData.kind))ae("carry").className="ord plat",ae("carry").innerHTML=nw(u.carrying.userData);else if(u.carrying){let t=u.carrying.userData;ae("carry").className="",ae("carry").textContent=`${t.name==="Thon"?`Carton de ${hc("Thon",t.qty)}`:`${t.name}${t.unit?`, ${t.qty} ${t.unit}`:""}`}${t.gate?" : g\xE2t\xE9, \xE0 jeter dans la grande poubelle":""}`}let n=typeof u_=="function"?u_():6;ae("plates").textContent=`${n}`,ae("platesBox").classList.toggle("low",n===0),ae("pelleBox").style.display=u.pelle?"":"none",ae("pelle").textContent=`${u.pelle}/4`,ae("day").textContent=`Jour ${u.day}`,ae("heure").textContent=no(u.min);let e=qd();ae("goalA").textContent=`${u.served}/${e.served} servis`,ae("goalA").className=u.served>=e.served?"ok":"",ae("goalB").textContent=`${Math.round(u.recette).toLocaleString("fr-FR")}/${F0(e.recette)}`,ae("goalB").className=u.recette>=e.recette?"ok":"",ae("goalC").textContent=u.angry?`${u.angry} f\xE2ch\xE9${u.angry>1?"s":""} sur ${e.angry}`:"",ae("goalC").className=u.angry>e.angry?"non":"",ae("goalBar").style.width=`${Math.min(100,(Math.min(1,u.served/e.served)+Math.min(1,u.recette/e.recette))*50)}%`}var qd=()=>({served:6+2*(u.level-1),recette:2e3+1e3*(u.level-1),angry:3+Math.floor(u.level/4)}),ey=()=>{let n=qd();return u.served>=n.served&&u.recette>=n.recette&&u.angry<=n.angry},F0=n=>`${n.toLocaleString("fr-FR")} F`,r_=Hs.STATUTS,fm=(n=u.level)=>r_[Math.min(r_.length,n)-1],z0=0,Xr=[],F2=new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"),z2=n=>n.replace(F2,"").replace(/\s+/g," ").trim(),k2={"\u{1F37D}":"shop/assiettes","\u{1F41F}":"ui/fish","\u{1F9FD}":"market/savon","\u{1FAA3}":"market/seau","\u{1F4F1}":"ui/phone","\u{1F4A7}":"market/eau","\u{1F9C2}":"ui/cube_wrap","\u{1F35A}":"market/attieke","\u{1F6E2}":"market/bidon","\u{1FAD7}":"market/huile","\u{1F525}":"market/gaz","\u2600":"ui/day","\u{1F4E6}":"ui/market","\u{1F6FA}":"ui/market","\u{1F9F9}":"market/balai","\u{1F9C5}":"market/oignon","\u{1F345}":"market/tomate","\u{1F336}":"market/piment","\u{1F95A}":"market/oeufs","\u{1F393}":"ui/goal","\u{1F389}":"ui/level","\u2B50":"ui/level","\u{1F4B0}":"ui/money","\u{1F4B5}":"market/billets","\u{1FAA7}":"ui/open","\u{1F6CD}":"ui/sachet_noir","\u{1F5D1}":"ui/poubelle","\u{1F327}":"ui/pluie","\u2614":"ui/pluie","\u{1F381}":"ui/cadeau","\u{1F49B}":"ui/pieces","\u{1F55B}":"ui/horloge","\u{1F306}":"ui/horloge","\u{1F4F2}":"ui/mobilemoney","\u{1F975}":"market/eau","\u{1F64B}":"shop/assiettes","\u{1F4A6}":"market/seau","\u2728":"market/savon","\u{1F440}":"ui/fish","\u{1F468}":"ui/staff","\u{1F6E0}":"ui/shop","\u{1F4CA}":"ui/accounts","\u2744":"market/eau","\u26BD":"ui/ballon","\u{1F3CD}":"ui/moto","\u{1F4AA}":"ui/staff","\u{1F922}":"ui/fish","\u{1F98A}":"ui/mobilemoney","\u{1F605}":"market/billets","\u{1F622}":"market/oignon","\u{1F4C8}":"ui/level","\u{1F964}":"market/eau","\u{1F3EA}":"ui/shop","\u{1F477}":"ui/staff","\u{1F64F}":"ui/staff","\u{1F9FE}":"ui/receipt","\u{1F319}":"ui/closed","\u{1F9CA}":"shop/congel","\u{1F4FA}":"shop/tele"};function le(n,e=2.2){let t=[...n.matchAll(new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"))].map(h=>h[0]),i=t.map(h=>k2[h.replace(/\uFE0F/g,"")]).find(Boolean)||(/[+]\s?\d.*F/.test(n)?"market/billets":""),s=n;t.forEach(h=>{s=s.replace(h,"")}),s=s.replace(/\s+/g," ").trim();let r=/[+]\s?\d/.test(s)?"gain":/😠|😤|🤢|🦊|🚨/.test(n)?"mal":s.includes("\xAB")?"dit":"",a=Xr.find(h=>h.t===s);if(a){a.reste=Math.max(a.reste,e+.6);return}let o=document.createElement("div");o.className=`notif ${r}`;let l=document.createElement("i"),c=document.createElement("span");for(i&&(l.innerHTML=`<img src="assets/${i}.webp" alt="">`),c.textContent=s,i&&o.append(l),o.append(c),ae("toast").prepend(o),Xr.unshift({el:o,t:s,reste:e+.6});Xr.length>(pr.matches?document.body.classList.contains("cmd")?1:2:3);)Xr.pop().el.remove();z0=e}function H2(n){z0>0&&(z0-=n);for(let e of[...Xr])e.reste-=n,e.reste<.3&&e.el.classList.add("fin"),e.reste<=0&&(e.el.remove(),Xr.splice(Xr.indexOf(e),1))}var li=new L(.4,0,6.3),ty=-60,Ti=new Ve,k0=[];Ti.position.copy(li);X.add(Ti);var H0={x0:li.x-1.7,x1:li.x+.7,z0:li.z-.55,z1:li.z+.55};{let n=tt(6965802),e={parent:Ti};if(At("Charrette")){let t=Ce({color:16777215,roughness:.95},"float g = nn(vec3(vB.x*4.0, vB.y*40.0, vB.z*40.0)), a = nn(vB*5.0); vec3 c = mix(vec3(0.20,0.105,0.045), vec3(0.47,0.30,0.155), g); c = mix(c, vec3(0.05,0.17,0.30), 0.75*smoothstep(0.52,0.60,a)*step(0.06,vB.y)); diffuseColor.rgb = c * (0.75 + 0.35*nn(vB*70.0));"),i=ot("Charrette",[1.33,.41,.91,.44],t),s=ot("Brancard",[1.42,.05,.8,0],Ce({color:9211794,roughness:.5,metalness:.5},"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.10,0.04), smoothstep(0.45,0.7,nn(vB*26.0)));"));s.position.set(-1.25,.72,0),s.rotation.z=.03,Ti.add(i,s);for(let r of[-.52,.52]){let a=new re(Ms("Roue"),Oh);a.scale.set(.98,.98,.55),a.position.set(0,.31,r),a.castShadow=!0,a.userData.z=!0,Ti.add(a),k0.push(a)}ze(.06,.06,1,5593180,0,.29,0,e);for(let r of[-.36,.36])ze(.08,.14,.06,5593180,0,.33,r,e)}else{ze(1.3,.05,.85,n,0,.45,0,e),ze(1.3,.35,.04,n,0,.5,-.42,e),ze(1.3,.35,.04,n,0,.5,.42,e),ze(.04,.35,.85,n,.63,.5,0,e),ze(.04,.35,.85,n,-.63,.5,0,e);for(let t of[-.5,.5]){let i=new re(new cn(.3,.3,.1,20),tt(1710618));i.rotation.x=Math.PI/2,i.position.set(0,.3,t),i.castShadow=!0,Ti.add(i),k0.push(i),ze(1.1,.04,.04,9079434,-1.1,.75,t*.75,e)}}$n.push(H0)}var Qr={Atti\u00E9k\u00E9:{make:Fv,h:.28,zone:"comptoir",ry:Math.PI/2},Oignons:{make:zv,h:.38,zone:"comptoir"},Tomates:{make:Hv,h:.32,zone:"comptoir"},Piment:{make:kv,h:.29,zone:"comptoir"},Huile:{make:()=>G2(),h:.42,zone:"huile"},Thon:{make:Gv,h:.21,zone:"poisson"}};function G2(){let n=new Ve;if(At("Bidon"))return n.add(Ze(new re,"Bidon",[.28,.42,.2,-.2],Yp)),n;let e=new re(new ut(.28,.38,.18),tt(15909424,.5));n.add(e);let t=new re(new cn(.035,.035,.05,10),tt(12597547));t.position.set(.08,.21,0),n.add(t);let i=new re(new al(.05,.012,6,12,Math.PI),tt(15909424));return i.position.set(-.05,.19,0),n.add(i),n}var $d={Thon:"thons",Atti\u00E9k\u00E9:"kg",Oignons:"kg",Tomates:"kg",Piment:"kg",Huile:"L"},uc={Thon:4,Atti\u00E9k\u00E9:5,Oignons:1,Tomates:1,Piment:.25,Huile:1},hc=(n,e)=>n==="Thon"?`${e} thon${e>1?"s":""}`:`${n} ${e} ${$d[n]}`;function G0(n,e,t){let i=Qr[n],s=i.make();s.traverse(o=>{o.castShadow=o.receiveShadow=!0});let r=t||uc[n],a=n==="Thon"?1:Math.min(1.25,Math.max(.72,Math.cbrt(r/({Atti\u00E9k\u00E9:5,Huile:3,Piment:.6}[n]||2.4))));return s.scale.setScalar(a),s.position.copy(e).add(new L(0,i.h*a/2,0)),n==="Thon"&&Hh(s,r),s.userData={name:n,sc:a,h:i.h*a,qty:r,unit:$d[n],mouille:0},X.add(s),oe.push({obj:s,label:()=>s.userData.gate?`Ramasser : ${n} g\xE2t\xE9`:`Prendre : ${hc(n,s.userData.qty)}${s.userData.mouille>.3?" (mouill\xE9)":s.userData.nuits?" (\xE0 cuire aujourd'hui)":""}`,action:()=>W2(s),canUse:()=>!u.carrying&&!(Dt.has(s)&&Gi.state!=="here")}),Dt.add(s),s}var Un={comptoir:{label:"Ranger sous le comptoir",box:[ue.x+.3,.3,ue.z+.1,ue.w-.6,.6,.7],slots:[-1.45,-1.04,-.63,-.22,.19,.6,1.01,1.42].map(n=>new L(ue.x+n,At("Comptoir")?.115:0,ue.z-.02))},huile:{label:"Ranger l'huile",box:[-3.1,.3,1.5,.5,.6,.6],slots:[-.18,.18].map(n=>new L(-3.1,0,1.5+n))},poisson:{label:"Poser le carton de thon",box:[-2.55,.62,2.9,1.3,.9,.72],slots:[new L(-2.26,.225,2.9),new L(-2.84,.225,2.9)]}},xr=new Map;for(let[n,e]of Object.entries(Un)){e.items=e.slots.map(()=>null);let[t,i,s,r,a,o]=e.box,l=new re(new ut(r,a,o),new vi({visible:!1}));l.position.set(t,i,s),X.add(l),oe.push({obj:l,label:()=>e.label,action:()=>q2(n),canUse:()=>{var c;return u.carrying&&!u.carrying.userData.gate&&((c=Qr[u.carrying.userData.name])==null?void 0:c.zone)===n&&e.items.includes(null)}}),oe.push({obj:l,label:()=>"Plus de place ici",action:()=>le(n==="huile"?"\u{1F6E2}\uFE0F C'est plein ici : verse le bidon dans le faitout.":"\u{1F4E6} C'est plein. Pose le sac au sec, il servira quand une place se lib\xE8re.",3),canUse:()=>{var c;return u.carrying&&((c=Qr[u.carrying.userData.name])==null?void 0:c.zone)===n&&!e.items.includes(null)}})}var a_=n=>new L(li.x-.42+n%3*.42,.48+Math.floor(n/6)*.42,li.z-.18+Math.floor(n%6/3)*.36),Dt=new Set,ws=new Set;function Xd(n){let e=new Set([...Dt].map(i=>i.userData.place)),t=0;for(let i of n){for(;e.has(t);)t++;e.add(t);let s=typeof i=="string"?G0(i,a_(t)):G0(i.name,a_(t),i.qty);s.userData.place=t}}var o_=["Thon","Tomates","Oignons","Piment","Atti\xE9k\xE9","Huile"],V2=n=>n.slice().sort((e,t)=>o_.indexOf(e.name)-o_.indexOf(t.name));Xd(["Tomates","Thon","Oignons","Atti\xE9k\xE9","Huile"]);function W2(n){u.carrying=n;let e=xr.get(n);e&&(Un[e.zone].items[e.i]=null,xr.delete(n),u.stock[n.userData.name]--,n.userData.name in u.kg&&(u.kg[n.userData.name]=Math.max(0,u.kg[n.userData.name]-(n.userData.qty||0)))),Dt.delete(n),ws.delete(n),Je.add(n),n.scale.setScalar(n.userData.sc*.5),n.position.set(.2,-.33,-.66),n.rotation.set(.15,n.userData.name==="Atti\xE9k\xE9"?.5:-.3,0),Ct()}function q2(n){let e=u.carrying,t=Un[n],i=t.items.indexOf(null);if(Je.remove(e),X.add(e),e.position.copy(t.slots[i]).add(new L(0,e.userData.h/2,0)),e.scale.setScalar(e.userData.sc),e.rotation.set(0,(Qr[e.userData.name].ry||0)+Math.random()*.2-.1,0),t.items[i]=e,xr.set(e,{zone:n,i}),e.userData.mouille){let s=+(e.userData.qty*Math.max(0,e.userData.mouille-sm)*.6).toFixed(e.userData.name==="Thon"?0:1);e.userData.qty=+(e.userData.qty-s).toFixed(2),e.userData.name==="Thon"&&Hh(e,e.userData.qty),e.userData.mouille=0,Id(e),s>0&&le(`\u{1F4A7} ${be("SAC_MOUILLE")} \u2212${s} ${$d[e.userData.name]}`,3.5)}u.carrying=null,u.stock[e.userData.name]=(u.stock[e.userData.name]||0)+1,e.userData.name in u.kg&&(u.kg[e.userData.name]+=e.userData.qty||0),le(`Rang\xE9 : ${e.userData.name} \u2714`),Ct()}function ny(){let n=u.carrying;if(n.userData.kind){iw(n);return}Je.remove(n),X.add(n),n.scale.setScalar(n.userData.sc||1);let e=new L;Je.getWorldDirection(e),e.y=0,e.normalize(),n.position.set(se.x+e.x*.8,n.userData.h/2,se.z+e.z*.8),n.rotation.set(0,Math.atan2(e.x,e.z),0),ws.add(n),u.carrying=null,Ct()}function pm(n=!u.open){if(n&&u.dayStarted&&u.min>=Kh-5){le("\u{1F319} Il est tard. T\xE9l\xE9phone \u2192 Comptes, puis va dormir.",3);return}if(u.open=n,$s.material=n?O0.open:O0.closed,so=1,it(n?"level":"pop"),n){if(Fl=3,!u.dayStarted){let e=Jh(u.day,u.level).mot;e&&setTimeout(()=>le(`\u{1F4C8} ${e}`,5),1800)}u.dayStarted=!0,le(`\u{1FAA7} ${Ts} est ouvert !`)}else le(pt.length?"\u{1FAA7} Ferm\xE9. Sers les derniers clients, puis fais les comptes.":"\u{1FAA7} Ferm\xE9.");Ct()}var so=0,mm=new re(new ut(.75,.75,.4),new vi({visible:!1}));mm.position.copy($s.position);X.add(mm);for(let n of[$s,mm])oe.push({obj:n,label:()=>u.open?"Fermer la boutique":"Ouvrir la boutique",action:()=>pm(),canUse:()=>!u.carrying||!u.open});ae("stateBox").addEventListener("pointerdown",n=>{n.stopPropagation(),it("tap"),pm()});oe.push({obj:ia,label:()=>`Remplir le faitout (${Math.round(u.potOil/ls*100)} %) \xB7 r\xE9serve ${u.kg.Huile.toFixed(1)} L`,action:()=>{let n=Math.min(ls-u.potOil,u.kg.Huile);if(n<=0){le("Plus d'huile en r\xE9serve : commande au March\xE9 \u{1F4F1}");return}Kd("Huile",n),u.potOil+=n,To(),le(`Faitout rempli \u{1F6E2}\uFE0F (+${n.toFixed(1)} L)`)},canUse:()=>!u.carrying&&u.potOil<ls*.85});oe.push({obj:ia,label:()=>`Verser l'huile dans le faitout (${Math.round(u.potOil/ls*100)} %)`,action:()=>{let n=u.carrying,e=Math.min(ls-u.potOil,n.userData.qty);u.potOil+=e,n.userData.qty=+(n.userData.qty-e).toFixed(2),To(),n.userData.qty<.05&&(Je.remove(n),u.carrying=null,oe.splice(oe.findIndex(t=>t.obj===n),1)),le(`Faitout rempli \u{1F6E2}\uFE0F (+${e.toFixed(1)} L)${u.carrying?`, il reste ${n.userData.qty} L dans le bidon`:""}`),Ct()},canUse:()=>{var n;return((n=u.carrying)==null?void 0:n.userData.name)==="Huile"&&!u.carrying.userData.kind&&!u.carrying.userData.gate&&u.potOil<ls-.05}});oe.push({obj:ia,label:()=>"Poste friture",action:()=>le(nt?"C'est l'apprenti qui grille \u{1F525}":"Pas d'apprenti\u2026 personne pour griller !"),canUse:()=>!u.carrying});oe.push({obj:$_,label:()=>`R\xE9serve d'huile : ${u.kg.Huile.toFixed(1)} L`,action:()=>le("Pour remplir le faitout, vise le faitout les mains vides \u{1F6E2}\uFE0F"),canUse:()=>!u.carrying});Vi.forEach((n,e)=>oe.push({obj:n,label:()=>`Bac \xE0 ${An[e]} F (${kt[e].length} morceaux)`,action:()=>le(kt[e].length?"Prends d'abord une assiette \u{1F37D}\uFE0F":"Bac vide : prends le poisson grill\xE9 dans la passoire"),canUse:()=>!u.carrying}));var se={x:.2,z:.2,yaw:Math.PI,pitch:-.35,r:.28,eye:1.62,speed:2.4},xo={x:0,y:0},Oi={};function $2(){let n=Ot/2-.2-se.r;se.dehors&&Math.abs(se.x)>n&&(se.z=Math.max(at/2+se.r,se.z));let e=se.dehors?11:n;se.x=Math.max(-e,Math.min(e,se.x)),se.z=Math.max(-at/2+.15+se.r,Math.min(di-.3,se.z));for(let t of $n){let i=Math.max(t.x0,Math.min(t.x1,se.x)),s=Math.max(t.z0,Math.min(t.z1,se.z)),r=se.x-i,a=se.z-s,o=r*r+a*a;if(o<se.r*se.r){let l=Math.sqrt(o)||1e-4;se.x=i+r/l*se.r,se.z=s+a/l*se.r}}se.dehors=se.z>at/2}var Zr=ae("joy"),od=ae("joyBase"),vd=ae("joyKnob"),_d=null,Bl={x:0,y:0};Zr.addEventListener("pointerdown",n=>{_d=n.pointerId,Zr.setPointerCapture(n.pointerId),Bl={x:n.clientX,y:n.clientY},od.style.display=vd.style.display="block",od.style.left=`${n.clientX-60}px`,od.style.top=`${n.clientY-60-Zr.getBoundingClientRect().top}px`,iy(n)});function iy(n){let e=n.clientX-Bl.x,t=n.clientY-Bl.y,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),xo.x=e/s,xo.y=t/s,vd.style.left=`${Bl.x+e-27}px`,vd.style.top=`${Bl.y+t-27-Zr.getBoundingClientRect().top}px`}Zr.addEventListener("pointermove",n=>{n.pointerId===_d&&iy(n)});var sy=n=>{n.pointerId===_d&&(_d=null,xo.x=xo.y=0,od.style.display=vd.style.display="none")};Zr.addEventListener("pointerup",sy);Zr.addEventListener("pointercancel",sy);var Jl=ae("look"),yd=null,ld=null;Jl.addEventListener("pointerdown",n=>{yd=n.pointerId,Jl.setPointerCapture(n.pointerId),ld={x:n.clientX,y:n.clientY}});Jl.addEventListener("pointermove",n=>{if(n.pointerId!==yd)return;let e=n.pointerType==="touch"?.0055:.004;se.yaw-=(n.clientX-ld.x)*e,se.pitch=Math.max(-1.3,Math.min(1.2,se.pitch-(n.clientY-ld.y)*e)),ld={x:n.clientX,y:n.clientY}});var ry=n=>{n.pointerId===yd&&(yd=null)};Jl.addEventListener("pointerup",ry);Jl.addEventListener("pointercancel",ry);window.addEventListener("keydown",n=>{Oi[n.key.toLowerCase()]=!0,n.key.toLowerCase()==="e"&&(!Si&&vr(u.carrying)?ly():gm()),n.key.toLowerCase()==="r"&&xm()});window.addEventListener("keyup",n=>{Oi[n.key.toLowerCase()]=!1});var V0=new Nr;V0.far=2.6;var h0=new L,l_=new L;function X2(){let n=null,e=.26;Je.getWorldDirection(l_);for(let t of[...Dt,...ws]){if(t.getWorldPosition(h0).sub(Je.position),h0.length()>2.9)continue;let i=l_.angleTo(h0);i<e&&(e=i,n=t)}return n&&oe.find(t=>t.obj===n&&t.canUse())}var Si=null;function ay(){if(Y2(!bt&&!Ri.on&&vr(u.carrying)),bt||Ri.on){Si=null,ae("act").style.display="none";return}V0.setFromCamera(new ke(0,0),Je);let n=oe.filter(i=>i.obj!==u.carrying&&i.obj.visible!==!1).map(i=>i.obj),e=V0.intersectObjects(n,!0);Si=null;for(let i of e){let s=i.object;for(;s&&!oe.some(a=>a.obj===s);)s=s.parent;let r=oe.find(a=>a.obj===s&&a.canUse());if(r){Si=r;break}}!Si&&!u.carrying&&(Si=X2()||null);let t=ae("act");if(Si)t.textContent=z2(Si.label()),t.classList.toggle("long",t.textContent.length>30),t.style.display="block",ae("target").textContent="";else if(u.carrying){let i=u.carrying.userData.kind,s=u.carrying.userData.refillOf?null:{plate:null,sachet:null,carafe:"Remettre la carafe",seau:"Vider le seau",dirty:"Poser les assiettes ici",ordures:null,fish:"Remettre dans la passoire"}[i]||(i?null:"Poser");t.textContent=s||"",t.style.display=s?"block":"none",ae("target").textContent=""}else t.style.display="none",ae("target").textContent=""}function gm(){bt||Ri.on||(it("tap"),Si?Si.action():u.carrying&&ny())}var c_="",cd=0,oy=n=>["fish","att","garni","oil","cube","mayo","egg","water","bottle"].some(e=>n.userData[e]);function Y2(n){let e=u.carrying,t=n?oy(e)?performance.now()<cd?"sur":"vide":"pose":"";t!==c_&&(c_=t,ae("pose").className=t,ae("pose").setAttribute("aria-label",t==="pose"?"Reposer":"Vider"))}function ly(){if(!(bt||Ri.on||!vr(u.carrying))){if(it("tap"),oy(u.carrying)&&performance.now()>=cd){cd=performance.now()+2200;return}cd=0,ny()}}ae("pose").addEventListener("pointerdown",n=>{n.stopPropagation(),ly()});ae("swap").addEventListener("pointerdown",n=>{n.stopPropagation(),xm()});ae("act").addEventListener("pointerdown",n=>{n.stopPropagation(),gm()});var j2=At("Thon_A")?Zp:tt(11887914,.6),Z2=0,Eo=()=>Ze(new re(new ut(.13,.05,.08),j2),"Thon_"+"ABC"[Z2++%3],[.125,.082,.094,-.036]),bd=[.78,.98,1.18,1.38],dc=n=>{let e=0;for(;e<bd.length&&n>=bd[e];)e++;return e},J2=n=>["tout petit","petit","moyen","gros","tr\xE8s gros"][dc(n)],K2=[1,2,2,2,1],d0=[[.62,.77],[.79,.97],[.99,1.17],[1.19,1.37],[1.39,1.6]];function Q2(){let n=An.map((r,a)=>kt[a].length+an.filter(o=>dc(o)===a).length),e=An.map(r=>pt.filter(a=>{var o;return a.mode==="wait"&&((o=a.order)==null?void 0:o.fish)===r}).length),t=K2.map((r,a)=>r*Math.max(n[a]>=ea?.004:.12,4.5-n[a])+3*Math.max(0,e[a]-n[a])),i=Math.random()*t.reduce((r,a)=>r+a,0),s=0;for(;s<4&&(i-=t[s])>0;)s++;return d0[s][0]+Math.random()*(d0[s][1]-d0[s][0])}function vo(n,e){n.scale.setScalar(.72+e*.45)}var ea=6,kt=An.map((n,e)=>[0,1,2].map(()=>e===0?.7:e===4?1.45:(bd[e-1]+bd[e])/2)),ew=Vi.map((n,e)=>{let t=[];for(let i=0;i<ea;i++){let s=Eo();s.position.set(n.position.x+[-.1,.09,-.08,.1,0,.02][i],Ut+[.09,.09,.09,.09,.145,.15][i],ue.z+.19+[-.065,-.07,.07,.06,-.03,.06][i]),s.rotation.set(0,(i*1.7+e)%3-1.5,i%3===2?.2:1.05+.3*Math.sin(i*5+e),"YXZ"),s.castShadow=!0,X.add(s),t.push(s)}return t}),Md=8,an=[];Ze(ze(.66,.8,.52,8014374,-2.2,0,-.25,{solid:!0}),"Poste",null,At("Poste")&&ri);var Ws=Fd(.62,.19,.54,2068302,-2.2,.8,-.25),fc=[];for(let n=0;n<Md;n++){let e=Eo();e.position.set(-2.2+[-.12,.08,-.05,.13,0,-.1,.1,.01][n],.8+(n<4?.095:n<7?.155:.205),-.25+[-.07,-.09,.08,.06,0,.03,-.02,.02][n]),e.rotation.set(0,n*1.9%3-1.5,n%3===2?.2:1.1+.3*Math.sin(n*5),"YXZ"),e.castShadow=!0,X.add(e),fc.push(e)}function cy(n){let e=Eo();return vo(e,n),e.userData={kind:"fish",icon:"\u{1F41F}",name:`Morceau ${J2(n)}`,h:.05,size:n},e}var Sn=6;function u_(){return Sn}var tw=()=>(1+.035*Object.keys(u.up).length+(u.up.enseigne?.12:0)+(u.up.sono?.08:0)+(u.up.facade?.1:0)+Math.min(.3,.03*u.fidelity)+.06*(u.level-1))*c0(u.min)*(ci.rain>.5?.8:1)*(hy()?1.5:1),uy=()=>1+Object.keys(u.up).reduce((n,e)=>n+(n_[e]||0),0)-(Qh(u.min)>.5&&!u.up.lampes?.12:0),hy=()=>!!u.up.tele&&u.level>=7&&u.day%3===0&&u.min>1140;function Bt(){ew.forEach((n,e)=>n.forEach((t,i)=>{t.visible=i<kt[e].length,t.visible&&vo(t,kt[e][i])})),fc.forEach((n,e)=>{n.visible=e<an.length,n.visible&&vo(n,an[e])});{let n=Math.min(1,.25+u.served*.05+(u.min-cr)/900);for(let e of[...Vi,Ws])if(e.userData.passoire){let t=e===Ws?Math.min(1,n+.35):n;e.userData.passoire.userData.gras.value=t,e.userData.flaque.scale.set(.36*(.55+.45*t),1,.27*(.55+.45*t))}}Mo.children.forEach((n,e)=>{n.visible=e<Sn}),Q_.forEach((n,e)=>{n.visible=e<u.trempe&&!document.body.classList.contains("lave")}),K_.forEach((n,e)=>{n.visible=e+5<u.trempe}),qr.visible=u.garnis>0,qr.userData.des&&(qr.userData.des.count=Math.min(70,Math.round(u.garnis*9))),qr.scale.y=.5+Math.min(1,u.garnis/8)*.8,qr.position.y=Ut+.018+Math.min(1,u.garnis/8)*.03,typeof B0<"u"&&(B0.forEach((n,e)=>{n.visible=e<Math.ceil(u.cubes/3)}),W_.forEach((n,e)=>{n.visible=e<Math.ceil(u.mayoSachets/2)}))}Bt();function nw(n){let e=[Dn(n.kind==="sachet"?"ui/sachet_garba":"shop/assiettes")];return n.fish&&e.push(Dn("ui/fish",n.fish)),n.gift&&e.push(Dn("ui/cadeau")),n.att&&e.push(Dn("market/attieke",n.att)),n.garni&&e.push(Dn("market/oignon")+Dn("market/tomate")),n.cube&&e.push(Dn("ui/cube_wrap",`\xD7${n.cube}`)),n.mayo&&e.push(Dn("ui/mayo_sachet",`\xD7${n.mayo}`)),n.egg&&e.push(Dn("market/oeufs",`\xD7${n.egg}`)),n.water&&e.push(Dn("market/eau",`\xD7${n.water}`)),n.bottle&&e.push(Dn("market/bidon",`\xD7${n.bottle}`)),n.oil&&e.push(Dn("market/huile")),n.tied&&(e[0]=Dn("ui/sachet_noir")),e.length>1?e.join(""):`${e[0]}<b>vide</b>`}function dy(n){let e=[];n.fish&&e.push(`\u{1F41F} ${n.fish}`),n.gift&&e.push("\u{1F381}"),n.att&&e.push(`atti\xE9k\xE9 ${n.att}`),n.garni&&e.push("\u{1F9C5}\u{1F345}"),n.cube&&e.push(`cube\xD7${n.cube}`),n.mayo&&e.push(`mayo\xD7${n.mayo}`),n.egg&&e.push(`\u0153uf\xD7${n.egg}`),n.water&&e.push(`eau\xD7${n.water}`),n.bottle&&e.push(`bidon\xD7${n.bottle}`),n.oil&&e.push("huile");let t=n.tied?"Sachet noir \u{1F6CD}\uFE0F":n.kind==="sachet"?"Sachet":"Assiette";return n.tied?`${t} : ${e.join(" \xB7 ")}`:e.length?`${t} : ${e.join(" \xB7 ")}`:`${t} vide`}function fy(n="plate"){let e=new Ve,t=n==="plate"?new re(new cn(.13,.1,.025,24),eo):new re(new cn(.15,.12,.2,16,1,!0),new Fe({color:16777215,transparent:!0,opacity:.35,roughness:.15,side:yt}));n==="plate"?Ze(t,"Assiette",[.27,.032,.27,-.0125]):t.position.y=.09,e.add(t);let i=new re(new cn(.1,.1,.004,16),new Fe({color:14195242,transparent:!0,opacity:.7,roughness:.1}));i.position.y=.1,i.visible=!1,e.add(i);let s=new re(new Ki(.16,14,10),tt(1118481,.35));s.scale.set(1,.9,.8),s.position.y=.1,s.visible=!1,e.add(s);let r=new re(new Ki(.1,16,10,0,Math.PI*2,0,Math.PI/2),tt(15985362,.9));Ze(r,"Attieke",[.2,.085,.2,0],At("Attieke")&&Cl),r.position.y=.012,r.visible=!1,e.add(r);let a=Eo();a.position.set(.02,.06,0),a.visible=!1,e.add(a);let o=Vh(26,.062,.016,9,.75);return o.position.set(-.012,.082,.012),o.visible=!1,e.add(o),e.userData={kind:n,icon:n==="plate"?"\u{1F37D}\uFE0F":"\u{1F6CD}\uFE0F",name:"",h:.03,fish:0,att:0,garni:!1,cube:0,mayo:0,egg:0,water:0,bottle:0,oil:!1,tied:!1,parts:{mound:r,fish:a,garni:o,oil:i,bag:s,disc:t}},e.userData.name=dy(e.userData),e.traverse(l=>{l.castShadow=!0}),e}function Ai(n){let e=n.userData;e.parts.mound.visible=e.att>0,e.parts.mound.scale.setScalar(.7+e.att/300),e.parts.fish.visible=e.fish>0,e.fish&&vo(e.parts.fish,e.fishSize),e.parts.garni.visible=e.garni&&!e.tied,e.parts.oil.visible=e.oil&&!e.tied,e.parts.bag.visible=e.tied;for(let t of["mound","fish","disc"])e.tied&&(e.parts[t].visible=!1);e.parts.gift&&(e.parts.gift.visible=!e.tied),e.name=dy(e),Ct()}var W0=()=>2+(u.up.plateau?2:0);function Yd(){u.second.forEach((n,e)=>{n.position.set(-.27+e*.03,-.36+e*.09,-.62-e*.03),n.rotation.set(.3,.4,0)}),ae("swap").style.display=u.second.length?"flex":"none",ae("swapN").textContent=u.second.length}function Rs(n){u.carrying&&u.carrying!==n&&u.second.unshift(u.carrying),u.carrying=n,Je.add(n),n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),Yd(),Ct()}function py(n){u.carrying=n,n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),Yd(),Ct()}function ti(){let n=u.carrying;return n.userData.kind==="seau"&&(qs.visible=!0),Je.remove(n),u.carrying=null,u.second.length?py(u.second.shift()):(Yd(),Ct()),n}function xm(){if(!u.second.length)return;let n=u.carrying,e=u.second.pop();u.second.unshift(n),py(e),it("tap")}var vm=()=>!u.carrying||["plate","sachet"].includes(u.carrying.userData.kind)&&1+u.second.length<W0();function Kl(n){let e=n.userData;(e.pileMeshes||=[]).forEach(t=>n.remove(t)),e.pileMeshes=[];for(let t=1;t<e.pile;t++){let i=new re(e.parts.disc.geometry,e.parts.disc.material);i.position.set(Math.sin(t*3)*.012,-.034*t,0),i.rotation.y=t,n.add(i),e.pileMeshes.push(i)}e.name=e.pile>1?`${e.pile} assiettes sales`:"Assiette sale",Ct()}function _m(n){let e=n.userData;delete e.refillOf,Object.assign(e,{kind:"dirty",pile:1,icon:"\u{1F37D}\uFE0F",name:"Assiette sale"}),e.parts.garni.visible=e.parts.oil.visible=!1,e.parts.gift&&(e.parts.gift.visible=!1),e.parts.fish.scale.set(.5,.4,.3),e.parts.mound.scale.setScalar(.35)}function iw(n){if(n.userData.refillOf){le("Rapporte son assiette au client qui attend \u{1F64B}");return}if(n.userData.kind==="fish"){ti(),an.push(n.userData.size),Bt();return}if(n.userData.kind==="carafe"){ti(),Vy(n);return}if(n.userData.kind==="seau"){ti(),le("Seau vid\xE9 par terre\u2026 \u{1F4A6}");return}if(n.userData.kind==="sachet"){ti(),le(be("VIDER_ASSIETTE"));return}if(n.userData.kind==="ordures"){le("Va jeter le sac dans le grand bac vert de la rue \u{1F5D1}\uFE0F");return}if(n.userData.kind==="dirty"){let t=new L;Je.getWorldDirection(t),t.y=0,t.normalize(),my(se.x+t.x*.6,.012,se.z+t.z*.6);return}let e=n.userData;if(e.fish||e.att||e.garni||e.oil){_m(n),e.parts.fish.visible=e.parts.mound.visible=!1,bm(1),le(be("VIDER_ASSIETTE")),Ct();return}ti(),Sn++,Bt()}var ni=()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet")&&!u.carrying.userData.tied;oe.push({obj:om,label:()=>"Prendre un sachet (\xE0 emporter)",action:()=>Rs(fy("sachet")),canUse:vm});oe.push({obj:ia,label:()=>"Verser l'huile du poisson",action:()=>{u.carrying.userData.oil=!0,u.potOil=Math.max(0,u.potOil-K0),To(),Ai(u.carrying)},canUse:()=>ni()&&!u.carrying.userData.oil&&u.carrying.userData.fish>0&&u.potOil>=K0});oe.push({obj:lm,label:()=>"Attacher + sachet noir",action:()=>{u.carrying.userData.tied=!0,u.carrying.userData.icon="\u{1F6CD}\uFE0F",Ai(u.carrying)},canUse:()=>ni()&&u.carrying.userData.kind==="sachet"&&u.carrying.userData.fish>0});oe.push({obj:Mo,label:()=>`${u.carrying?"Prendre une 2e assiette":"Prendre une assiette"} (${Sn})`,action:()=>{Sn--,Bt(),Rs(fy())},canUse:()=>vm()&&Sn>0});oe.push({obj:Mo,label:()=>"Plus d'assiette propre !",action:()=>le(`\u{1F37D}\uFE0F ${be("PLUS_ASSIETTES")} ${u.trempe?"Va \xE0 la bassine \u{1F9FD}":"D\xE9barrasse les tables"}`,3),canUse:()=>vm()&&Sn<=0});Vi.forEach((n,e)=>oe.push({obj:n,label:()=>`Poisson de ${An[e]} F (${kt[e].length})`,action:()=>{let t=kt[e].shift();Bt(),u.carrying.userData.fish=An[e],u.carrying.userData.fishSize=t,Ai(u.carrying)},canUse:()=>ni()&&!u.carrying.userData.fish&&kt[e].length>0}));oe.push({obj:Vi[0],label:()=>"\u{1F381} Ajouter un poisson cadeau",action:()=>{let n=kt[0].shift();Bt();let e=u.carrying.userData;e.gift=1;let t=Eo();vo(t,n),t.position.set(.07,.07,.04),t.rotation.y=.8,u.carrying.add(t),e.parts.gift=t,Ai(u.carrying)},canUse:()=>ni()&&u.carrying.userData.fish>0&&!u.carrying.userData.gift&&!u.carrying.userData.refillOf&&kt[0].length>0});oe.push({obj:Ws,label:()=>`Prendre un morceau (${an.length})`,action:()=>{let n=an.shift();Bt();let e=cy(n);Rs(e),e.position.set(.1,-.3,-.5)},canUse:()=>!u.carrying&&an.length>0});fc.forEach(n=>oe.push({obj:n,label:()=>`Prendre un morceau (${an.length})`,action:()=>{let e=an.shift();Bt();let t=cy(e);Rs(t),t.position.set(.1,-.3,-.5)},canUse:()=>!u.carrying&&an.length>0}));Vi.forEach((n,e)=>oe.push({obj:n,label:()=>`Mettre au bac de ${An[e]} F`,action:()=>{let t=ti();kt[e].push(t.userData.size),u.tut.binned++,Bt()},canUse:()=>u.carrying&&u.carrying.userData.kind==="fish"&&kt[e].length<ea}));Vi.forEach((n,e)=>oe.push({obj:n,label:()=>`Bac \xE0 ${An[e]} F plein`,action:()=>le("Ce bac est plein : mets-le dans le bac d'\xE0 c\xF4t\xE9 \u{1F41F}",3),canUse:()=>{var t;return((t=u.carrying)==null?void 0:t.userData.kind)==="fish"&&kt[e].length>=ea}}));oe.push({obj:zd,label:()=>`Atti\xE9k\xE9 +50 F (${u.carrying.userData.att} F)`,action:()=>{u.carrying.userData.att+=50,Kd("Atti\xE9k\xE9",wd),Ai(u.carrying)},canUse:()=>ni()&&u.carrying.userData.att<300&&u.kg.Atti\u00E9k\u00E9>=wd});oe.push({obj:zd,label:()=>"\u{1F35A} Plus d'atti\xE9k\xE9 !",action:()=>le("La bassine est vide : range un sac d'atti\xE9k\xE9 sous le comptoir ou commande au March\xE9 \u{1F4F1}"),canUse:()=>ni()&&u.kg.Atti\u00E9k\u00E9<wd});var jd=4,sw=12,Ol=()=>Object.keys(ec).filter(n=>u.kg[n]<ec[n]*jd),ym=new re(new ut(.46,.12,.3),new vi({visible:!1}));ym.position.copy(bn).add(new L(.05,.05,0));X.add(ym);oe.push({obj:kd,label:()=>`Oignon-tomate-piment (${u.garnis})`,action:()=>{let n=u.carrying.userData;n.garni=!0,n.tombe=.45,u.garnis--,Bt(),Ai(u.carrying),it("frotte"),En.jet(Zl+.05,Ut+.14,ue.z-.36,15323106,4,{force:.5,monte:.8,taille:.007}),En.jet(Zl+.05,Ut+.14,ue.z-.36,14168090,4,{force:.5,monte:.8,taille:.007})},canUse:()=>ni()&&!u.carrying.userData.garni&&u.garnis>0});for(let n of[ym,kd])oe.push({obj:n,label:()=>`Couper oignon et tomate (${u.garnis} au bol)`,action:()=>rw(),canUse:()=>(!u.carrying||ni())&&u.garnis+jd<=sw&&!Ol().length}),oe.push({obj:n,label:()=>Ol().length?`Plus assez : ${Ol().join(", ").toLowerCase()}`:`Bol plein (${u.garnis} parts)`,action:()=>le(Ol().length?"\u{1F9C5} Commande au March\xE9 et range les sacs sous le comptoir":"\u{1F9C5} Le bol est plein, sers d'abord"),canUse:()=>!u.carrying||ni()});oe.push({obj:cc,label:()=>`Cube +1 (${u.carrying.userData.cube})`,action:()=>{u.carrying.userData.cube++,u.cubes--,Bt(),Ai(u.carrying)},canUse:()=>ni()&&u.carrying.userData.cube<3&&u.cubes>0});oe.push({obj:Gs,label:()=>`Sachet d'eau +1 (${u.waterSachets} dans la glaci\xE8re)`,action:()=>{u.waterSachets--,u.carrying.userData.water=(u.carrying.userData.water||0)+1,Ai(u.carrying)},canUse:()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet")&&u.waterSachets>0&&(u.carrying.userData.water||0)<3});oe.push({obj:Gs,label:()=>`Glaci\xE8re : ${u.waterSachets} sachets d'eau`,action:()=>le(u.waterSachets?"Prends une assiette ou un sachet d'abord":"Plus d'eau ! Commande des sachets au March\xE9 \u{1F4F1}"),canUse:()=>!u.carrying});oe.push({obj:hm,label:()=>`Mayo +1 (${u.carrying.userData.mayo})`,action:()=>{u.carrying.userData.mayo++,u.mayoSachets--,Bt(),Ai(u.carrying)},canUse:()=>ni()&&u.carrying.userData.mayo<2&&u.mayoSachets>0});oe.push({obj:cc,label:()=>"Plus de cubes !",action:()=>le("Commande une bo\xEEte de cubes au March\xE9 \u{1F4F1}"),canUse:()=>ni()&&u.cubes<=0});oe.push({obj:hm,label:()=>"Plus de mayo !",action:()=>le("Commande un paquet de sachets de mayo au March\xE9 \u{1F4F1}"),canUse:()=>ni()&&u.mayoSachets<=0});var ud=[];function my(n,e,t){let i=ti(),s=i.userData;X.add(i),i.position.set(n,e+.034*(s.pile-1),t),i.rotation.set(0,Math.random()*3,0),i.scale.setScalar(1),ud.push(i),it("pop"),Math.random()<.5&&le(`\u{1F37D}\uFE0F ${be("ASSIETTES_POSEES")}`);let r={obj:i,label:()=>`Reprendre la vaisselle (${s.pile})`,canUse:()=>!u.carrying||u.carrying.userData.kind==="dirty"&&u.carrying.userData.pile+s.pile<=6,action:()=>{oe.splice(oe.indexOf(r),1),ud.splice(ud.indexOf(i),1),X.remove(i),u.carrying?(u.carrying.userData.pile+=s.pile,Kl(u.carrying)):(Rs(i),Kl(i))}};return oe.push(r),i}function Zd(n){u.trempe+=n,u.trempe>=9&&le(`\u{1F37D}\uFE0F ${be("ASSIETTES_TROP")}`,3),Bt(),Mn.userData.eau.onde.value=1,it("eau"),En.jet(2.24,.8,3,15398651,12,{force:1,monte:1.4})}var En=new Fh(X),Jd=new zh(X),Ri=e_({camera:Je,scene:X,eclats:En,sfx:it,el:ae("lave"),force:()=>u.up.savon?1.8:1,salit:()=>u.up.evier?0:u.up.bassines?.5:1,bassins:{savon:{pos:new L(2.24,.765,3),eau:Mn.userData.eau},clair:{pos:new L(2.96,.765,3),eau:os.userData.eau}},reste:()=>u.trempe,prendre:()=>u.trempe<=0?!1:(u.trempe--,Bt(),!0),propre:()=>{Sn++,u.tut.washed++,Bt(),Ct()},rendre:()=>{u.trempe++,Bt()},fermer:n=>{vy(),So.visible=!0,Bt(),n&&le(`\u2728 ${n} assiette${n>1?"s":""} propre${n>1?"s":""}`),Mn.userData.eau.sale.value>.75&&le(`\u{1FAA3} ${be("EAU_SALE")} Prends le seau`,3)}}),Vl=()=>Mn.userData.eau.sale.value>=.95;for(let n of[j_,Mn,Z_,os,Y_,O2])oe.push({obj:n,label:()=>`Poser \xE0 tremper (${u.carrying.userData.pile})`,action:()=>{let e=ti();Zd(e.userData.pile),u.trempe<9&&Math.random()<.6&&le(`\u{1F37D}\uFE0F ${be("ASSIETTES_POSEES")}`)},canUse:()=>{var e;return((e=u.carrying)==null?void 0:e.userData.kind)==="dirty"}}),oe.push({obj:n,label:()=>Vl()?"\u{1FAA3} Eau trop sale !":`Laver la vaisselle (${u.trempe})`,action:()=>{Vl()?le(`\u{1FAA3} ${be("EAU_SALE")} Remplis le seau au robinet`,3):(So.visible=!1,Ri.start())},canUse:()=>!u.carrying&&(u.trempe>0||Vl())}),oe.push({obj:n,label:()=>"Changer l'eau des bassines",action:()=>{ti(),Mn.userData.eau.sale.value=os.userData.eau.sale.value=0,Mn.userData.eau.onde.value=os.userData.eau.onde.value=1,En.jet(2.6,.85,3,11066608,26,{force:1.6,monte:1.8,taille:.012}),it("eau"),le("\u{1F4A7} Eau propre dans les bassines")},canUse:()=>{var e;return((e=u.carrying)==null?void 0:e.userData.kind)==="seau"&&Mn.userData.eau.sale.value>.1}});ui.forEach(n=>oe.push({obj:n.mesh,label:()=>`Poser la pile ici (${u.carrying.userData.pile})`,action:()=>my(n.x+(Math.random()-.5)*.5,.735,-2.72),canUse:()=>{var e;return((e=u.carrying)==null?void 0:e.userData.kind)==="dirty"&&n.enabled}}));var co=10,q0=4;function pc(){let n=u.ordures/co;u0.visible=n>.02,u0.position.y=.08+n*.5,u0.scale.setScalar(.82+n*.25)}function bm(n){let e=u.ordures;u.ordures=Math.min(co,u.ordures+n),pc(),u.ordures>=co&&e<co&&le(`\u{1F5D1}\uFE0F ${be("POUBELLE_PLEINE")}`,3)}pc();oe.push({obj:Wd,label:()=>"Vider la pelle",action:()=>{bm(u.pelle),u.pelle=0,En.jet(3.18,.65,1.55,6967344,14,{force:.5,monte:.8}),it("balai"),Ct()},canUse:()=>!u.carrying&&u.pelle>0&&u.ordures<co});oe.push({obj:Wd,label:()=>u.ordures>=co?"Pleine ! Sortir le sac":`Sortir le sac (${u.ordures*10} %)`,action:()=>{let n=new Ve,e=ot("Sac_Legumes",[.34,.42,.32,-.2],new Fe({color:789518,roughness:.28}));n.add(e),n.userData={kind:"ordures",icon:"\u{1F5D1}\uFE0F",name:"Sac d'ordures",h:.4},u.ordures=0,pc(),Rs(n),n.scale.setScalar(.55),n.position.set(.22,-.34,-.62)},canUse:()=>!u.carrying&&u.ordures>=5});oe.push({obj:Wd,label:()=>`Poubelle ${u.ordures*10} %`,action:()=>le("\u{1F5D1}\uFE0F On y vide la pelle. \xC0 moiti\xE9 pleine, tu peux sortir le sac."),canUse:()=>!u.carrying&&u.ordures<5&&!u.pelle});oe.push({obj:dm,label:()=>"Jeter le sac g\xE2t\xE9",action:()=>{let n=u.carrying;Je.remove(n),u.carrying=null;let e=oe.findIndex(t=>t.obj===n);e>=0&&oe.splice(e,1),it("pop"),Ct(),le("\u{1F5D1}\uFE0F Jet\xE9. La prochaine fois, rentre les sacs avant la pluie.",3)},canUse:()=>{var n;return(n=u.carrying)==null?void 0:n.userData.gate}});oe.push({obj:dm,label:()=>"Jeter le sac d'ordures",action:()=>{ti(),u.tut.sac=1,it("pop"),le("\u{1F5D1}\uFE0F Ordures jet\xE9es, c'est propre !")},canUse:()=>{var n;return((n=u.carrying)==null?void 0:n.userData.kind)==="ordures"}});var bt=null,uo=n0(),ho=i0();uo.visible=ho.visible=!1;X.add(uo,ho);var f0=12,Ei=Vh(44,.07,.022,21,.9);Ei.visible=!1;X.add(Ei);var gy=new L,xy=new xi,h_=new L,d_=new xi,f_=new Ji(0,0,0,"YXZ"),hd=0;function vy(){gy.copy(Je.position),xy.copy(Je.quaternion),hd=.35}function rw(){u.carrying&&(u.carrying.visible=!1),u.second.forEach(n=>{n.visible=!1});for(let n in ec)Kd(n,ec[n]*jd);bt={type:"coupe",t:0,duree:99,coups:0,lame:0,auto:.5,verse:0},document.body.classList.add("coupe"),Ei.visible=!0,Ei.position.copy(bn).add(new L(-.02,.022,.02)),Ei.userData.des&&(Ei.userData.des.count=0)}addEventListener("pointerdown",()=>{(bt==null?void 0:bt.type)==="coupe"&&bt.t>.25&&(bt.tape=!0)},!0);function aw(n,e){let t=Wr,i=n.coups<5?0:n.coups<10?1:2,s=[t.oignon,t.tomate,t.piment][i],r=[[-.05,.03],[.06,.05],[0,-.075]][i],a=(n.coups-i*5)/(i<2?5:2);n.auto-=e,n.lame<=0&&n.coups<f0&&(n.tape||n.auto<=0)&&(n.lame=.16,n.auto=.42,n.frappe=!1),n.tape=!1;let o=bn.x+r[0]-.038+a*.07,l=bn.z+r[1]-.075;if(n.coups<f0){let h=.075;if(n.lame>0){n.lame-=e;let p=1-n.lame/.16;if(h=p<.45?.075*(1-p/.45):.075*((p-.45)/.55),p>=.45&&!n.frappe){n.frappe=!0,n.coups++,it("coupe");let d=i===1?14697770:i?12063764:15785194;En.jet(o,Ut+.05,bn.z+r[1],d,5,{force:.55,monte:.7,taille:.006});let x=Math.max(.06,1-(n.coups-i*5)/(i<2?5:2));s.scale.x=x,s.position.x=bn.x+r[0]+(1-x)*.04,Ei.userData.des&&(Ei.userData.des.count=Math.round(n.coups/f0*44)),x<.1&&(s.visible=!1),n.coups===5&&Math.random()<.45&&le(`\u{1F622} ${be("OIGNON_COUPE")}`,2.6)}}Ss.position.set(o,Ut+.045+h,l),Ss.rotation.set(0,-Math.PI/2,h*1.6)}else{n.verse+=e/.7;let h=Math.min(1,n.verse),p=h*h*(3-2*h);if(Ei.position.set(bn.x-.02+(Zl-bn.x+.02)*p,Ut+.022+Math.sin(p*Math.PI)*.09+p*.03,bn.z+.02*(1-p)),Ei.scale.setScalar(1-p*.2),Ss.position.set(Ei.position.x+.09,Ut+.05+Math.sin(p*Math.PI)*.08,bn.z-.05),Ss.rotation.set(0,-Math.PI/2,0),h>=1){bt=null,document.body.classList.remove("coupe"),vy(),Ei.visible=!1,Ei.scale.setScalar(1),u.garnis+=jd,u.tut.coupe=(u.tut.coupe||0)+1,Bt(),it("pop"),[t.oignon,t.tomate,t.piment].forEach((d,x)=>{d.visible=!0,d.scale.x=1,d.position.x=bn.x+[-.05,.06,0][x]}),Ss.rotation.set(Math.PI/2,0,.12),Ss.position.set(bn.x+.02,Ut+.034,bn.z-.035),u.carrying&&(u.carrying.visible=!0),u.second.forEach(d=>{d.visible=!0});return}}h_.set(bn.x+.02,Ut+.44,bn.z-.27),f_.set(-1.02,Math.PI,0),d_.setFromEuler(f_);let c=Math.min(1,e*8);Je.position.lerp(h_,c),Je.quaternion.slerp(d_,c)}function _y(n){jp.value+=n,En.update(n),Jd.update(n),Ri.update(n);for(let i of[u.carrying,...u.second])if((i==null?void 0:i.userData.tombe)>0){let s=i.userData;s.tombe=Math.max(0,s.tombe-n),s.parts.garni.position.y=.082+(s.tombe/.45)**2*.16}if(so>0&&(so=Math.max(0,so-n*1.6),$s.rotation.y=so*so*Math.PI*2),!bt)return;if(bt.type==="coupe"){bt.t+=n,aw(bt,n);return}let e=bt;e.t+=n;let t=Math.min(1,e.t/e.duree);if(e.type==="robinet")Kr.visible=!0,Kr.scale.set(1+Math.sin(e.t*30)*.12,.62-t*.12,1),qs.userData.niveau(t),qs.userData.eau.userData.eau.onde.value=1,Math.floor(e.t*7)!==e.coup&&(e.coup=Math.floor(e.t*7),En.jet(Kr.position.x,.08+t*.16,na.z,13627130,3,{force:.5,monte:.8,taille:.006}),e.coup%2&&it("eau"));else if(e.type==="balai"){let i=Math.sin(e.t*9),s=se.yaw;uo.position.set(e.x+Math.cos(s)*i*.2,.005+Math.max(0,Math.cos(e.t*9))*.03,e.z-Math.sin(s)*i*.2),uo.rotation.set(.42,s,-i*.24,"YXZ"),e.m.scale.setScalar(1-t*.92),e.m.position.x=e.x+Math.cos(s)*i*.05,Math.floor(e.t*2.86)!==e.coup&&(e.coup=Math.floor(e.t*2.86),it("balai"),En.jet(e.x,.03,e.z,e.mud?8010782:10521192,7,{force:.9,monte:.5,taille:.007,chute:2}))}else{let i=e.table,s=t*6,r=i.x-.5+(s%2<1?s%1:1-s%1),a=-3.06+t*.5;ho.position.set(r,.725,a),ho.rotation.y=Math.sin(e.t*8)*.5,i.crumbs.children.forEach(o=>{o.visible&&Math.hypot(o.position.x-r,o.position.z-a)<.18&&(o.visible=!1,En.jet(o.position.x,.74,o.position.z,15259816,2,{force:.7,monte:.5,taille:.006}))}),Math.floor(e.t*3)!==e.coup&&(e.coup=Math.floor(e.t*3),it("frotte"))}t>=1&&(bt=null,uo.visible=ho.visible=!1,e.fin())}function yy(n,e,t){bt={type:"balai",m:n,x:n.position.x,z:n.position.z,t:0,duree:1.4,mud:t,coup:-1,fin:()=>{by(n,e),u.pelle++,u.tut.balaye=1,Ct(),u.pelle>=q0&&le("\u{1F9F9} Pelle pleine : vide-la dans la poubelle \u{1F5D1}\uFE0F",3)}},uo.visible=!0}function by(n,e){ki.includes(n)&&(X.remove(n),ki.splice(ki.indexOf(n),1),oe.splice(oe.indexOf(e),1))}var ow=tt(14272928);ui.forEach(n=>{n.crumbs=new Ve;for(let e=0;e<10;e++){let t=new re(new ut(.03,.008,.03),ow);t.position.set(n.x-.45+Math.random()*.9,.724,-2.8+Math.random()*.5-.25),n.crumbs.add(t)}n.crumbs.visible=!1,X.add(n.crumbs),n.dirtyPlates=[],oe.push({obj:n.mesh,label:()=>"Essuyer la table (chiffon)",action:()=>{ho.visible=!0,bt={type:"chiffon",table:n,t:0,duree:1.9,coup:-1,fin:()=>{My(n),u.tut.essuye=1,bm(1),le(`\u2728 ${be("TABLE_PROPRE")}`)}}},canUse:()=>!u.carrying&&n.dirty&&n.dirtyPlates.length===0})});function My(n){n.dirty=!1,n.crumbs.visible=!1,n.crumbs.children.forEach(e=>{e.visible=!0})}function Sy(n,e,t){X.add(e),e.position.set(t,.735,-2.62),e.rotation.set(0,0,0),_m(e),n.dirty=!0,n.crumbs.visible=!0,n.dirtyPlates.push(e);let i=()=>{n.dirtyPlates.splice(n.dirtyPlates.indexOf(e),1),oe.splice(oe.indexOf(s),1),X.remove(e)},s={obj:e,label:()=>u.carrying?`Empiler (${u.carrying.userData.pile+1}/${Math.max(4,W0())})`:"D\xE9barrasser l'assiette",action:()=>{i(),u.carrying?(u.carrying.userData.pile++,Kl(u.carrying)):(Rs(e),Kl(e))},canUse:()=>!u.carrying||u.carrying.userData.kind==="dirty"&&u.carrying.userData.pile<Math.max(4,W0())};e.userData.oter=i,oe.push(s)}var lw=[5913122,7029800,4861466,8015920],cw=[14694699,3116890,15909424,3829712,16777215,9058992,15895087],uw=[2763322,3820138,5917242,1710618],Qt=n=>n[Math.floor(Math.random()*n.length)],Ey=ue.z+ue.d/2+.45,Mm=[[-1.35,0],[-.6,.05],[.2,-.03],[.95,.06],[1.65,0],[-1,.6],[-.2,.68],[.6,.58],[1.35,.7]].map(([n,e],t)=>({x:ue.x+n,z:Ey+e,row:t<5?0:1,taken:null})),Sd=0,p0=6,pt=[],Fl=0,Fi=[],pr=matchMedia("(max-height: 430px)"),p_=0,Ty=()=>!vr(u.carrying)&&!bt&&!ae("tuto").offsetParent;function zi(n,e,t=3){return Fi.length||performance.now()<p_||!Ty()?!1:(hi(n,e,t),p_=performance.now()+(t+(pr.matches?9:5))*1e3,!0)}function hi(n,e,t=3){let i=e.replace(/[«»]/g,"").replace(new RegExp("\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic}|[\\u{1F3FB}-\\u{1F3FF}])*","gu"),"").trim();if(!n||!i)return;let s=Fi.find(a=>a.g===n);for(s&&(s.el.remove(),Fi.splice(Fi.indexOf(s),1));Fi.length>(pr.matches?0:1);)Fi.shift().el.remove();let r=document.createElement("div");r.className="bubble parle",r.textContent=i,ae("hud").prepend(r),Fi.push({g:n,el:r,reste:t+i.length*.02}),n.userData.parle=Math.min(t,2.2)}function Ed(n,e,t="R"){let i=n.userData.char;if(!i){n.children[4].add(e);return}let s=i.B["fore."+t];e.position.set(t==="R"?-.035:.035,-.27,.045),s.add(e)}function cs(n){if(n||(n=or()),n&&Tl(n.sexe))return Tv(n);let e=new Ve,t=tt(Qt(uw)),i=tt(Qt(cw)),s=tt(Qt(lw),.6),r=[];for(let l of[-.08,.08]){let c=new re(new ut(.11,.8,.13),t);c.geometry.translate(0,-.4,0),c.position.set(l,.82,0),e.add(c),r.push(c)}let a=new re(new cn(.19,.17,.6,14),i);a.position.y=1.12,e.add(a);for(let l of[-.24,.24]){let c=new re(new ut(.08,.55,.09),i);c.position.set(l,1.12,0),e.add(c)}let o=new re(new Ki(.13,16,12),s);return o.position.y=1.56,e.add(o),e.traverse(l=>{l.castShadow=!0}),e.userData.legs=r,e}function hw(n="normal",e="normal"){if(n==="group")return{fish:300,fishBase:300,att:300,garni:!0,cube:2,mayo:1,eatIn:!1,wave:!1,egg:0,water:0,bottle:0,total:700};let t=e==="boss",i=e==="late",s=e==="coule",r=Qt(t?[300,500,500]:i?[250,300,500]:s?[150,150,200]:[150,200,200,250,250,300,300,500]),a=Qt(t?[150,200,200]:i?[100,150,200]:s?[50,100,100]:[50,100,100,150,200]),o=Math.random()<.75,l=Math.random()<(s?.1:t?.6:.35)?Qt([1,1,2]):0,c=Math.random()<(i?.6:s?0:.25)?1:0,h=!s&&u.up.glaciere&&Math.random()<(u.up.congel?.55:.35)?Qt([1,1,2]):0,p=u.up.bidons&&Math.random()<.25?1:0,d=u.up.oeufs&&Math.random()<.3?1:0,x=Math.random()<.5,m=u.level>=2&&Math.random()<(i?.85:t?.5:s?.1:.35);return{fish:r,fishBase:r,att:a,garni:o,cube:l,mayo:c,eatIn:x,wave:m,egg:d,water:h,bottle:p,total:r+a+l*25+c*50+d*100+h*50+p*100}}function dw(n){let e=pt.filter(t=>t.mode==="wait"&&!t.followers);for(let t of e)t.sway=(t.sway||Math.random()*6)+n,t.body.position.x=t.slot.x+Math.sin(t.sway*.9)*.05;if(p0-=n,p0<=0&&e.length>=2){p0=9+Math.random()*9;let t=e.slice().sort((s,r)=>s.patience/s.maxPatience-r.patience/r.maxPatience)[0],i=Mm.find(s=>!s.taken&&s.row===0);t.slot.row===1&&i&&Math.random()<.6?(t.slot.taken=null,i.taken=t,t.slot=i,t.mode="toSlot",t.path=[new L(i.x,0,i.z)],zi(t.body,be("CLIENT_POUSSE"),2.2)):(t.handUp=1.4,zi(t.body,be("CLIENT_MOI_DABORD"),2.2))}}function wy(n){let e=!1;for(let t of pt)t===n||t.mode!=="wait"||t.arrivedAt>=n.arrivedAt||Sd-t.arrivedAt<20||Math.random()<.6||(t.patience-=t.maxPatience*.08,t.handUp=1.2,e||(e=!0,setTimeout(()=>zi(t.body,be("CLIENT_ARRIVE_AVANT"),2.6),1300)))}function fw(){let n=u.level,e=Math.random();return n>=9&&!u.critiqueVue&&u.min>660&&e<.12?(u.critiqueVue=!0,"critique"):n>=6&&e>.88&&gr.place("moto")?"livreur":n>=5&&e<.1?"group":n>=4&&e<.22?"thief":n>=3&&e<.34?"cheat":n>=3&&e<.44?"self":"normal"}var pw=()=>Math.max(.7,1-.05*(u.level-1));function Ay(n=fw()){let e=Mm.filter(g=>!g.taken);if(!e.length)return null;let t=Qt(e),i=-1,s=0;if(n==="cheat")i=[4,3].find(g=>kt[g].length)??-1,i<0?n="normal":s=Qt(An.slice(0,i).slice(-3));else if(n==="self"){let g=An.map((y,w)=>w).filter(y=>kt[y].length);g.length?(i=Qt(g),s=An[i]):n="normal"}let r=n==="livreur"?Qn.livreur:n==="critique"?Ev:n==="group"?or(g=>g.profil==="coule"||g.nom==="Yann"):n==="cheat"||n==="thief"?or(g=>g.profil!=="boss"&&g.nom!=="Tantie Akissi"):Math.random()<Math.min(.3,.05*(u.level-3))?or(g=>g.profil==="boss"):or(),a=(r==null?void 0:r.profil)||"normal",o=cs(r),l=n==="livreur"?"moto":a==="boss"&&u.level>=4&&gr.place("auto")&&Math.random()<.75||a==="late"&&u.level>=6&&gr.place("auto")&&Math.random()<.3?"auto":"",c=Math.random()<.5?-1:1,h=6.9+Math.random()*.3,p=l?new L(l==="moto"?-4.6:5.3,0,6.95):new L(c*13,0,h);o.position.copy(p),X.add(o);let d=95*uy()*pw()*Jh(u.day,u.level).pat*(n==="group"?.9:1)*({boss:.85,late:.95,coule:1.25}[a]||1)*({livreur:.85,critique:.85}[n]||1),x=hw(n,a);if(!ve.done&&ve.el&&u.day===1&&u.tut.washed<1&&n==="normal"&&(x.eatIn=!0,x.wave=!1),n==="livreur"&&(x.eatIn=!1,x.wave=!0,x.total=Math.round(x.total*1.4/25)*25),n==="critique"){let g=x.fish;x.fish=x.fishBase=500,x.garni=!0,x.eatIn=!0,x.wave=!1,x.total+=500-g}i>=0&&(x.fish=s,x.selfFish=!0,x.realFish=An[i],x.total=x.total-x.fishBase+s);let m={body:o,who:r,profil:a,kind:n,order:x,slot:t,mode:"arrive",patience:d,maxPatience:d,t:0,its:[],grabBin:i,moyen:l,sortie:l?[new L(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3),p.clone()]:[new L(2.4,0,5.4),new L(Math.random()<.5?-13:13,0,h)],path:[...l?[new L(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3)]:[new L(c*4.2,0,h),new L(2.3,0,5.4)],new L(1.6,0,4.4),new L(i>=0?Vi[i].position.x:t.x,0,i>=0?Ey:t.z)]};m.arrivedAt=Sd,n==="thief"&&(m.stealIn=5+Math.random()*8),n==="group"&&(m.followers=[[-.45,.5],[.45,.5],[-.3,1],[.3,1]].map(([g,y])=>{let w=cs();return w.userData.off=new L(g,0,y),w.position.copy(p).add(w.userData.off),X.add(w),w})),t.taken=m;let _=document.createElement("div");_.className="bubble",ae("hud").prepend(_),m.bubble=_,Sm(m);let f=()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet");return m.its.push({obj:o,label:()=>"Tu as pris plus cher que \xE7a !",action:()=>vw(m),canUse:()=>m.order.selfFish&&!m.accused&&m.mode==="wait"&&!u.carrying}),m.its.push({obj:o,label:()=>"Rends le cube !",action:()=>_w(m),canUse:()=>(m.mode==="steal"||m.stoleT>0)&&!m.caught}),m.its.push({obj:o,label:()=>`Mettre son poisson (\xAB ${m.order.fish} F \xBB) sur l'assiette`,action:()=>xw(m),canUse:()=>m.mode==="wait"&&m.handFish&&ni()&&!u.carrying.userData.fish}),m.its.push({obj:o,label:()=>m.mode==="wavePay"?"V\xE9rifier le Wave":`Servir le n\xB0\xA0${m.n||""} (${m.order.total}\xA0F)`,action:()=>m.mode==="wavePay"?Ao("wave"):Ew(m),canUse:()=>m.mode==="wait"&&!m.handFish&&f()||m.mode==="wavePay"&&!u.carrying}),m.its.push({obj:o,label:()=>{var g;return`Prendre son assiette (rajout : ${(g=Em[m.need])==null?void 0:g.name})`},action:()=>yw(m),canUse:()=>m.mode==="refill"&&!u.carrying}),m.its.push({obj:o,label:()=>`Rendre l'assiette${j0(m)?` (+${j0(m)} F)`:""}`,action:()=>Mw(m),canUse:()=>m.mode==="waitRefill"&&u.carrying===m.plate}),m.it=m.its[3],l&&(o.visible=!1,m.mode="route",m.engin=gr.garer(l,l==="moto"?"moto":a==="boss"?"suv":"auto",()=>{o.visible=!0,m.mode="arrive",zi(o,be(n==="livreur"?"LIVREUR":"BOSS_VOITURE"),3)})),oe.push(...m.its),pt.push(m),m}var Dn=(n,e)=>`<img src="assets/${n}.webp" alt="">${e?`<b>${e}</b>`:""}`;function Sm(n){n.bubble.innerHTML=`<b class="nb">${n.n||""}</b><div class="pat"><i></i></div>`}var vr=n=>!!n&&["plate","sachet"].includes(n.userData.kind)&&!n.userData.refillOf,oi=n=>!!n&&!!n.bubble&&!!n.n&&["wait","steal","toSlot"].includes(n.mode)&&pt.includes(n),Ry=(n,e)=>n.order.eatIn===(e.kind==="plate");function Cy(n,e){let t=(i,s,r)=>{let a=n[s]||0,o=(e==null?void 0:e[s])||0;return a||o?{img:[i],t:r?o&&o<a?`${o}/${a}`:a:a>1?o&&o<a?`${o}/${a}`:`\xD7${a}`:"",ok:a>0&&o===a,mal:o>a}:null};return[{img:[n.eatIn?"shop/assiettes":"ui/sachet_garba"],ok:!!e},{img:["ui/fish"],t:n.fish,ok:(e==null?void 0:e.fish)===n.fish,mal:!!(e!=null&&e.fish)&&e.fish!==n.fish},t("market/attieke","att",!0),n.garni||e!=null&&e.garni?{img:["market/oignon","market/tomate"],ok:!!(e!=null&&e.garni)&&!!n.garni}:null,t("ui/cube_wrap","cube"),t("ui/mayo_sachet","mayo"),t("market/oeufs","egg"),t("market/eau","water"),t("market/bidon","bottle"),{img:["market/huile"],ok:!!(e!=null&&e.oil)},n.eatIn?null:{img:["ui/sachet_noir"],ok:!!(e!=null&&e.tied)}].filter(Boolean)}var qn=null,$0=0,m_="",X0=0;function mw(n){let e=o=>o.slice().sort((l,c)=>l.patience/l.maxPatience-c.patience/c.maxPatience)[0]||null,t=pt.filter(oi);if(!vr(u.carrying))return performance.now()<$0&&oi(qn)?qn:n||(oi(qn)?qn:e(t));let i=u.carrying.userData,s=u.second.filter(vr).map(o=>o.userData.pour),r=t.filter(o=>Ry(o,i)&&!s.includes(o)),a=i.fish||i.att||i.garni||i.cube||i.mayo;return oi(i.pour)||(i.pour=null),i.pour&&!a&&performance.now()>=$0&&r.includes(n)&&(i.pour=n),i.pour||(i.pour=[qn,n].find(o=>r.includes(o))||e(r.filter(o=>!Cy(o.order,i).some(l=>l.mal)))||e(r)),i.pour}function gw(n){for(let o of pt)o.mode==="wait"&&!o.n&&o.bubble&&(o.n=u.ticket=(u.ticket||0)+1,Sm(o));if(qn=mw(n),performance.now()<X0)return;X0=performance.now()+120;let e=ae("tickets"),t=pt.filter(oi).sort((o,l)=>o.n-l.n),i=vr(u.carrying)?u.carrying.userData:null;oi(qn)&&t.unshift(t.splice(t.indexOf(qn),1)[0]);let s=o=>t.map(l=>{let c=l.order,h=l===qn,p=h?Cy(c,i):null,d=p==null?void 0:p.every(x=>x.ok);return`<button class="tk${h?" moi":""}${d?" pret":""}" data-tk="${l.n}"><b class="nb">${l.n}</b>${h?(d&&pr.matches?"<strong>Pr\xEAt</strong>":"")+p.filter(x=>!(x.ok&&pr.matches)).map(x=>`<span class="${x.mal?"mal":x.ok?"ok":""}">${x.img.map(m=>Dn(m)).join("")}${x.t?`<b>${x.t}</b>`:""}</span>`).join("")+(c.wave?"<em>Wave</em>":""):o>1?"":`<span>${Dn("ui/fish")}<b>${c.fish}</b></span>${o?"":`<span>${Dn(c.eatIn?"shop/assiettes":"ui/sachet_noir")}</span>`}`}<u><i></i></u></button>`}).join(""),r=pr.matches?2:0,a=s(r);if(a!==m_){m_=a,document.body.classList.toggle("cmd",t.length>0);for(let o=r;o<4&&(e.innerHTML=o>r?s(o):a,e.classList.toggle("dense",o===3),!(e.scrollWidth<=e.clientWidth+1));o++);}t.forEach((o,l)=>{var p;let c=Math.max(0,o.patience/o.maxPatience),h=(p=e.children[l])==null?void 0:p.querySelector("u i");h&&(h.style.width=`${c*100}%`,h.style.background=Y0(c))})}var Y0=n=>n>.5?"#6fbf73":n>.25?"#e0b13a":"#d5483c";ae("tickets").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-tk]"),t=e&&pt.find(s=>s.n===+e.dataset.tk&&oi(s));if(!t)return;n.stopPropagation(),it("tap");let i=vr(u.carrying)?u.carrying.userData:null;if(i&&!Ry(t,i)){le(t.order.eatIn?`\u{1F37D}\uFE0F Le n\xB0 ${t.n} mange ici : il lui faut une assiette`:`\u{1F6CD}\uFE0F Le n\xB0 ${t.n} emporte : il lui faut un sachet`);return}i&&([u.carrying,...u.second].forEach(s=>{s.userData.pour===t&&(s.userData.pour=null)}),i.pour=t),qn=t,$0=performance.now()+9e3,X0=0});function Py(n){var t;if(!n.handFish)return;let e=n.grabBin;kt[e].length<ea?kt[e].push(n.handFish.size):an.push(n.handFish.size),(t=n.handFish.mesh.parent)==null||t.remove(n.handFish.mesh),n.handFish=null,Bt()}function xw(n){var t;let e=u.carrying.userData;e.fish=n.order.fish,e.fishSize=n.handFish.size,(t=n.handFish.mesh.parent)==null||t.remove(n.handFish.mesh),n.handFish=null,Ai(u.carrying)}function vw(n){if(n.accused=!0,n.order.realFish>n.order.fish){let e=n.order.realFish-n.order.fish;n.order.fish=n.order.realFish,n.order.total+=e,u.caught++,Sm(n),hi(n.body,be("TRICHEUR_DEMASQUE",{prix:n.order.fish}),3),le(`\u{1F440} Bien vu : +${e} F`,2.4)}else u.angry++,u.complaints++,hi(n.body,be("FAUSSE_ACCUSATION"),3),it("bad"),Py(n),n.slot.taken=null,n.bubble.remove(),n.bubble=null,_o(n)}function _w(n){var e,t;n.caught=!0,n.stoleT=0,n.mode==="steal"?(n.mode="wait",n.body.rotation.y=Math.PI):(u.stolenCubes-=25,u.cubes++,Bt()),n.body.children[4].rotation.set(0,0,0),(t=(e=n.cubeMesh)==null?void 0:e.parent)==null||t.remove(n.cubeMesh),u.money+=25,u.cash+=25,u.recette+=25,u.caught++,le(`\u{1F9C2} ${be("VOLEUR_CUBE_ATTRAPE")} +25 F`,3),Ct()}var Em={att:{name:"atti\xE9k\xE9 +50",img:["market/attieke","+50"],price:50},oil:{name:"huile",img:["market/huile"],price:0},fish:{name:"poisson 150",img:["ui/fish","150"],price:150}},j0=n=>{var e;return((e=Em[n.need])==null?void 0:e.price)||0},Z0=n=>({att:"atti\xE9k\xE9",oil:"huile",fish:"poisson"})[n.need];function Iy(n){n.mode="refill",n.need=Qt(["att","att","oil","fish"]),n.patience=n.maxPatience=45*uy(),n.body.children[4].rotation.x=Math.PI;let e=document.createElement("div");e.className="bubble",ae("hud").prepend(e),n.bubble=e,e.innerHTML=`<div class="ord">${Dn(...Em[n.need].img)}</div><div class="pat"><i></i></div>`,hi(n.body,be("RAJOUT_DEMANDE",{quoi:Z0(n)}),3.4)}function yw(n){let e=n.plate.userData;X.remove(n.plate),n.need==="att"&&(e.att=0),n.need==="oil"&&(e.oil=!1),n.need==="fish"&&(e.fish=0),e.refillOf=n,Rs(n.plate),Ai(n.plate),n.mode="waitRefill"}function bw(n){let e=n.plate.userData;return n.need==="att"?e.att>=50:n.need==="oil"?e.oil:e.fish===150}function Mw(n){if(!bw(n)){hi(n.body,be("RAJOUT_DEMANDE",{quoi:Z0(n)}));return}ti(),delete n.plate.userData.refillOf,X.add(n.plate),n.plate.position.set(n.seat.x,.735,-2.62),n.plate.rotation.set(0,0,0);let e=j0(n);u.money+=e,u.recette+=e,u.cash+=e,hi(n.body,be("RAJOUT_MERCI",{quoi:Z0(n)})),e&&(le(`+${e} F`),it("coin")),n.body.children[4].rotation.x=0,n.bubble.remove(),n.bubble=null,n.mode="eat",n.eat=10+Math.random()*6,Ct()}function Sw(n){u.angry++,hi(n.body,be("CLIENT_FACHE_PART"),3),it("bad"),n.body.children[4].rotation.x=0,n.body.position.y=0,n.bubble&&(n.bubble.remove(),n.bubble=null),u.carrying===n.plate||u.second.includes(n.plate)?(_m(n.plate),Kl(n.plate)):(X.remove(n.plate),Sy(n.table,n.plate,n.seat.x)),n.seat.taken=null,_o(n)}var Vr=new L;function J0(n){return Vr.copy(n.body.position),Vr.y=1.2,Vr.distanceTo(Je.position)>7?!1:(Vr.project(Je),Vr.z<1&&Math.abs(Vr.x)<.75&&Math.abs(Vr.y)<.95)}function ai(n,e){hi(n.body,e,3),it("bad"),n.body.userData.regarde=se}function Ew(n){let e=u.carrying.userData,t=n.order;if(!e.fish)return ai(n,`\xAB ${be("CLIENT_PAS_POISSON")} \xBB`);if(e.fish!==t.fish)return ai(n,`\xAB ${be("CLIENT_MAUVAIS_BAC",{prix:t.fish})} \xBB`);let i=An.indexOf(t.fish)-dc(e.fishSize);if(i>=2)return u.complaints=(u.complaints||0)+1,ai(n,`\xAB ${be("CLIENT_TROP_PETIT_REFUS",{prix:t.fish})} \xBB \u{1F624}`);if(e.att<t.att)return ai(n,`\xAB ${be("CLIENT_MANQUE_ATTIEKE",{att:t.att})} \xBB`);if(t.garni&&!e.garni)return ai(n,`\xAB ${be("CLIENT_MANQUE_GARNITURE")} \xBB`);if(e.cube<t.cube)return ai(n,`\xAB ${be("CLIENT_MANQUE_CUBE")} \xBB`);if(e.mayo<t.mayo)return ai(n,`\xAB ${be("CLIENT_MANQUE_MAYO")} \xBB`);if((e.egg||0)<(t.egg||0))return ai(n,`\xAB ${be("CLIENT_MANQUE_OEUF")} \xBB`);if((e.water||0)<(t.water||0))return ai(n,`\xAB ${be("CLIENT_MANQUE_EAU")} \xBB`);if((e.bottle||0)<(t.bottle||0))return ai(n,`\xAB ${be("CLIENT_MANQUE_BIDON")} \xBB`);if(!e.oil)return ai(n,`\xAB ${be("CLIENT_MANQUE_HUILE")} \xBB`);if(t.eatIn&&e.kind!=="plate")return ai(n,`\xAB ${be("CLIENT_VEUT_ASSIETTE")} \xBB`);if(!t.eatIn&&e.kind!=="sachet")return ai(n,`\xAB ${be("CLIENT_VEUT_SACHET")} \xBB`);if(!t.eatIn&&!e.tied)return ai(n,`\xAB ${be("CLIENT_ATTACHER")} \xBB`);let s=ti(),r=i<0||e.att>t.att||e.cube>t.cube||e.mayo>t.mayo;i===1&&(u.complaints=(u.complaints||0)+1);let a=`\xAB ${be(i===1?"CLIENT_PETIT_RALE":r?"CLIENT_GROS_MORCEAU":"CLIENT_MERCI")} \xBB${i===1?" \u{1F612}":""}`;if(n.kind==="group"&&(a=`\xAB ${be("GROUPE_MERCI")} \xBB \u{1F465}`),e.gift&&(u.fidelity++,a=`\xAB ${be("POISSON_CADEAU")} \xBB \u{1F381}`),t.selfFish&&t.realFish>t.fish&&!n.accused&&(u.stolenFish+=t.realFish-t.fish),wy(n),n.kind==="critique"&&(u.fidelity+=3,hi(n.body,be("CRITIQUE"),3.5),setTimeout(()=>le("\u{1F4C8} Sa vid\xE9o tourne partout : plus de clients viennent te voir !",4),3500)),t.wave){dA(n,s,a);return}u.money+=t.total,u.recette+=t.total,u.cash+=t.total,u.served++,le(`+${F0(t.total)}`),hi(n.body,a,3.2),it("coin"),Td(n,s)}function Td(n,e){let t=n.order;if(n.slot.taken=null,t.eatIn&&g_()){let{t:i,seat:s}=g_();s.taken=n,n.table=i,n.seat=s,n.plate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0),n.mode="toTable",n.path=[new L(2.5,0,n.body.position.z),new L(2.5,0,-1.6),new L(s.x,0,-1.7),new L(s.x,0,-2.12)]}else{e.parent&&e.parent.remove(e),e.userData.kind==="plate"&&(u.trempe++,Bt(),le("\u{1F6CD}\uFE0F Plus de place assise : il emporte dans un sachet noir"));let i=new re(new Ki(.1,10,8),tt(1118481,.4));i.position.set(.26,.8,.05),n.body.add(i),_o(n)}n.bubble&&(n.bubble.remove(),n.bubble=null),Ct()}function g_(){for(let n of ui)if(n.enabled){for(let e of n.seats)if(!e.taken)return{t:n,seat:e}}return null}function _o(n){n.mode="leave";let e=n.body.position;n.path=e.z<1.8?[new L(e.x,0,-1.6),new L(2.5,0,-1.6),new L(2.5,0,2.1),new L(1.6,0,4.4),...n.sortie]:[new L(1.6,0,4.4),...n.sortie],n.sortie=n.sortie.map(t=>t.clone())}function ed(n,e){var h;let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=((h=n.body.userData.char)==null?void 0:h.A)||Vp.normal,l=ci.rain>.4&&i.z>4.2?1.7:i.z>5.6||i.x>5?1.35:1,c=o.v*l*e;if(n.t+=e*o.cad*l,n.body.userData.legs.forEach((p,d)=>{p.rotation.x=Math.sin(n.t+d*Math.PI)*o.pas}),a<=c)i.x=t.x,i.z=t.z,n.path.shift();else{i.x+=s/a*c,i.z+=r/a*c;{let p=Math.atan2(s,r)-n.body.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),n.body.rotation.y+=p*Math.min(1,e*9)}}return n.path.length?!1:(n.body.userData.legs.forEach(p=>{p.rotation.x=0}),!0)}function Tw(n){var e;X.remove(n.body),(e=n.followers)==null||e.forEach(t=>X.remove(t)),n.engin&&gr.repartir(n.engin),n.bubble&&n.bubble.remove(),n.its.forEach(t=>oe.splice(oe.indexOf(t),1)),pt.splice(pt.indexOf(n),1)}function Ly(n){var e,t,i,s;if(Sd+=n,dw(n),u.open&&(Fl-=n,Fl<=0)){let r=Jh(u.day,u.level);pt.filter(o=>!["eat","toTable","leave"].includes(o.mode)).length<r.n?(Ay(),Fl=Math.min(38,(11+Math.random()*10)*r.lent/tw())):Fl=3}for(let r of[...pt]){oo=r;let a=r.body.children[4];if(r.versT>0&&(r.versT-=n),r.body.userData.regarde=r.versT>0&&((e=r.vers)!=null&&e.body.parent)?r.vers.body.position:r.mode==="wait"&&(r.handUp>0||r.patience<r.maxPatience*.5||Math.sin(Sd*.5+r.arrivedAt)>-.3)?se:null,r.mode==="arrive"){if(ed(r,n))if(r.body.rotation.y=Math.PI+(Math.random()-.5)*.5,r.grabBin>=0)r.mode="grab",r.timer=1.8;else{r.mode="wait";let o=r.kind==="critique"?"CRITIQUE":{boss:"BOSS_COMMANDE",late:Math.random()<.5?"LATE_COMMANDE":"CLIENT_CHIC",coule:"COULE_COMMANDE"}[r.profil];r.kind==="group"&&(r.dit=!0,zi(r.body,be("GROUPE_COMMANDE"),3)),r.kind==="critique"&&le("\u{1F4F2} Une critique du garba te filme : sers-la vite et bien !",4),u.up.vitres&&u.up.clim&&!r.dit&&Math.random()<.12?(r.dit=!0,zi(r.body,be("CLIENT_VITRES"))):o&&["normal","critique"].includes(r.kind)&&!r.dit&&(r.dit=!0,zi(r.body,be(o)))}}else if(r.mode==="grab"){if(r.timer-=n,a.rotation.x=-1.3-Math.sin(r.timer*6)*.15,r.timer<.9&&!r.handFish){let o=kt[r.grabBin].shift();if(o===void 0)r.order.selfFish=!1,r.grabBin=-1,r.timer=0;else{let l=Eo();vo(l,o),l.position.set(0,-.3,.06),a.add(l),Ed(r.body,l,"L"),r.handFish={size:o,mesh:l}}Bt()}r.timer<=0&&(a.rotation.x=-.5,r.mode="toSlot",r.path=[new L(r.slot.x,0,r.slot.z)],r.handFish&&hi(r.body,be("CLIENT_SE_SERT",{prix:r.order.fish}),3))}else if(r.mode==="toSlot")ed(r,n)&&(r.mode="wait",r.body.rotation.y=Math.PI+(Math.random()-.5)*.5);else if(r.mode==="wait"||r.mode==="steal")r.handUp>0&&(r.handUp-=n,a.rotation.x=r.handUp>0?Math.PI+Math.sin(r.handUp*14)*.25:r.handFish?-.5:0),r.stoleT>0&&(r.stoleT-=n,r.stoleT<=0&&(a.rotation.set(0,0,0),(i=(t=r.cubeMesh)==null?void 0:t.parent)==null||i.remove(r.cubeMesh))),r.kind==="thief"&&!r.stolen&&!r.caught&&r.mode==="wait"&&(r.stealIn-=n,r.stealIn<=0&&!J0(r)&&(r.mode="steal",r.timer=1.6)),r.mode==="steal"&&(r.timer-=n,r.body.rotation.y=Math.PI+Math.atan2(cc.position.x-r.body.position.x,1)*.6,a.rotation.x=-1.4,a.rotation.z=.5,r.timer<=0&&(r.mode="wait",r.stolen=!0,r.stoleT=6,r.body.rotation.y=Math.PI,a.rotation.x=-.4,a.rotation.z=0,r.cubeMesh=new re(new ut(.04,.04,.04),tt(14694699)),Ed(r.body,r.cubeMesh,"L"),u.stolenCubes+=25,u.cubes=Math.max(0,u.cubes-1),Bt(),J0(r)||le(`${be("VOLEUR_CUBE_REUSSI")} \u{1F9C2}`,2.5))),r.patience-=n*(ki.length>4?1.35:1)*(r===qn&&["plate","sachet"].includes((s=u.carrying)==null?void 0:s.userData.kind)?.5:1),r.patience<=0&&(u.angry++,hi(r.body,be("CLIENT_FACHE_PART"),3),Ct(),it("bad"),Py(r),r.slot.taken=null,r.bubble.remove(),r.bubble=null,_o(r));else if(r.mode==="toTable")ed(r,n)&&(r.mode="eat",r.eat=r.eatTotal=25+Math.random()*15+(u.up.tele?8:0),Vw(r.table),r.body.rotation.y=Math.PI,r.body.position.y=-.38,r.body.remove(r.plate),X.add(r.plate),r.plate.position.set(r.seat.x,.735,-2.62));else if(r.mode==="eat"){if(r.eat-=n,r.body.children[3].rotation.x=Math.sin(performance.now()/300)*.5-.6,u.level>=2&&!r.refillAsked&&r.eat<r.eatTotal/2&&(r.refillAsked=!0,Math.random()<.4)){r.body.children[3].rotation.x=0,Iy(r);continue}r.eat<=0&&(r.body.children[3].rotation.x=0,r.body.position.y=0,X.remove(r.plate),Sy(r.table,r.plate,r.seat.x),r.profil==="boss"&&Math.random()<.6?(u.money+=100,u.recette+=100,u.cash+=100,le(`${r.who.nom} : \xAB ${be("POURBOIRE",{prix:100})} \xBB +100 F \u{1F49B}`),Ct()):r.profil!=="coule"&&u.up.tables&&Math.random()<.4&&(u.money+=50,u.recette+=50,u.cash+=50,le(`\xAB ${be("POURBOIRE",{prix:50})} \xBB +50 F \u{1F49B}`),Ct()),ta(r.seat.x+(Math.random()-.5),-1.8+Math.random()*.6),r.seat.taken=null,_o(r))}else r.mode==="refill"||r.mode==="waitRefill"?(r.patience-=n,r.patience<=0&&Sw(r)):r.mode==="leave"&&ed(r,n)&&Tw(r);if(r.followers){let o=r.mode==="arrive"||r.mode==="leave";r.followers.forEach(l=>{l.position.copy(r.body.position).add(l.userData.off),l.rotation.y=r.body.rotation.y,l.userData.legs.forEach((c,h)=>{c.rotation.x=o?Math.sin(r.t+h*Math.PI+l.userData.off.x*3)*.45:0})})}}}var Gt=new L,ww=["wait","steal","wavePay","refill","waitRefill"];function Dy(){let n=[],e=pn.w,t=pn.h,i=document.body.classList.contains("cmd"),s=pr.matches?i?84:78:i?106:92,r=(h,p,d,x)=>{Gt.copy(p.position),p.parent&&p.parent!==X&&p.getWorldPosition(Gt);let m=Gt.y;Gt.y+=d;let _=Gt.distanceTo(Je.position);if(Gt.project(Je),(h.classList.contains("num")||h.classList.contains("parle"))&&Gt.z<1&&_<5&&(1-Gt.y)/2*t<s+(h.offsetHeight||30)&&(Gt.copy(p.position),Gt.y=m+1.05*(p.scale.y||1),Gt.project(Je)),!x||Gt.z>=1||Math.abs(Gt.x)>1.02||_>13){h.style.display="none";return}h.style.display="block";let f=h.offsetWidth,g=Math.max(f/2+66,Math.min(e-f/2-6,(Gt.x+1)/2*e));n.push({el:h,x:g,y:Math.max(s+h.offsetHeight,(1-Gt.y)/2*t),w:f,h:h.offsetHeight})},a=null,o=.45;for(let h of pt)if(!(!oi(h)&&h.mode!=="wait")&&(Gt.copy(h.body.position),Gt.y+=1.5,Gt.project(Je),Gt.z<1)){let p=Math.abs(Gt.x)-(h===qn?.05:0)-(Si&&Si.obj===h.body?1:0);p<o&&(o=p,a=h)}gw(oi(a)?a:null);for(let h of pt){if(!h.bubble)continue;h.bubble.classList.toggle("moi",h===qn),h.bubble.classList.toggle("num",oi(h)),r(h.bubble,h.body,1.92+(h.slot&&h.slot.row&&h.mode!=="eat"?.22:0),(ww.includes(h.mode)||oi(h))&&!(oi(h)&&Fi.some(m=>m.g===h.body)));let p=h.patience/h.maxPatience,d=h.bubble.querySelector(".nb"),x=h.bubble.querySelector(".pat i");d&&(d.style.borderColor=Y0(p)),x&&(x.style.width=`${h.mode==="wavePay"?100:p*100}%`,x.style.background=Y0(p))}for(let h of Fi){let p=pt.find(x=>x.body===h.g),d=oi(p)?String(p.n):"";(h.el.dataset.n||"")!==d&&(d?h.el.dataset.n=d:delete h.el.dataset.n),r(h.el,h.g,2.02,!!h.g.parent)}n.sort((h,p)=>p.y-h.y);let l=[];for(let h of n){let p=h.y;for(let d=0;d<12;d++){let x=l.find(m=>Math.abs(m.x-h.x)<(m.w+h.w)/2+2&&p>m.y-m.h-2&&p-h.h<m.y+2);if(!x)break;p=x.y-x.h-3}h.y=p,l.push(h)}let c=l.length?Math.max(0,(pr.matches?i?84:48:i?108:64)-Math.min(...l.map(h=>h.y-h.h))):0;for(let h of l)h.el.style.left=`${h.x}px`,h.el.style.top=`${h.y+c}px`}function Aw(n){for(let e of[...Fi])e.reste-=n,e.reste<=0&&(e.el.remove(),Fi.splice(Fi.indexOf(e),1))}var Ql=6,Rn=0,nt=null,ss=null,zl=0,Tm=new L(-2.55,0,2.38),Rw=new L(-2.35,0,.6),Ny=["Zi\xE9","Moussa","Kouam\xE9","Drissa","Yao","Bakary"],m0=9,g0=30,x0=10;function Cw(n){m0-=n,g0-=n;let e=t=>t.body.position.distanceTo(Je.position)<9;if(m0<=0){m0=13+Math.random()*12;let t=Math.random()<.5,i=pt.filter(r=>r.mode===(t?"eat":"wait")&&e(r)&&!r.followers),s=i.length?i:pt.filter(r=>r.mode===(t?"wait":"eat")&&e(r));if(s.length){let r=Qt(s),a=s.filter(l=>l!==r).sort((l,c)=>l.body.position.distanceTo(r.body.position)-c.body.position.distanceTo(r.body.position))[0],o=zi(r.body,be(r.mode==="eat"?"BLAGUE_TABLE":r.profil==="late"&&Math.random()<.3?"CLIENT_CHIC":"BLAGUE_ATTENTE"),3.6);a&&(r.vers=a,a.vers=r,r.versT=a.versT=6,setTimeout(()=>{if(a.body.parent){Bh(a.body,2);for(let l of s)l.patience=Math.min(l.maxPatience,l.patience+5),Math.random()<.5&&Bh(l.body,1.4);it("rire"),o&&Ty()&&hi(a.body,be("BLAGUE_REPONSE"),3)}},2600))}}if(g0<=0&&(g0=34+Math.random()*30,nt&&["fry","cut"].includes(nt.mode)&&nt.body.position.distanceTo(Je.position)<7&&zi(nt.body,be("BLAGUE_BAKARY"),3.6)),hy()&&u.open&&(x0-=n,x0<=0)){x0=15+Math.random()*14;let t=Qt(pt.filter(i=>["wait","eat"].includes(i.mode)).concat([null]));if(t){let i=be("MATCH");zi(t.body,i,3.4),i.startsWith("Goo")&&(it("fete"),pt.forEach(s=>{s.mode==="wait"&&(s.handUp=2.4),Bh(s.body,2.4),s.patience=Math.min(s.maxPatience,s.patience+14)}))}}}function Kd(n,e){u.kg[n]=Math.max(0,+(u.kg[n]-e).toFixed(3));let t=0,i=[];for(let r of Object.values(Un))r.items.forEach((a,o)=>{a&&a.userData.name===n&&(t+=a.userData.qty,i.push({z:r,i:o,g:a}))});let s=t-u.kg[n];for(let{z:r,i:a,g:o}of i.reverse()){if(s<=1e-6)break;o.userData.qty<=s+1e-6?(s-=o.userData.qty,r.items[a]=null,xr.delete(o),X.remove(o),oe.splice(oe.findIndex(l=>l.obj===o),1),u.stock[n]=Math.max(0,(u.stock[n]||0)-1)):(o.userData.qty=+(o.userData.qty-s).toFixed(2),s=0)}}var wd=.06,ec={Oignons:.04,Tomates:.04,Piment:.008},Wl=.1,K0=.015,lo=.2,ls=2,tc=6,v0=X.children.find(n=>n.isMesh&&Math.abs(n.position.x+2.9)<.01&&Math.abs(n.position.y-.74)<.01);function To(){if(!v0)return;let n=u.potOil/ls;v0.visible=n>.02,v0.position.y=.48+n*.26}var nc=0;function Uy(){if(u.up.congel)return"";let n=0,e=0,t=!1,i=Un.poisson;return Rn&&++nc>1?(Rn=nc=0,t=!0):Rn&&e++,i.items.forEach((s,r)=>{if(!(!s||s.userData.name!=="Thon")){if(s.userData.nuits=(s.userData.nuits||0)+1,s.userData.nuits<2){e++;return}n+=s.userData.qty||uc.Thon,i.items[r]=null,xr.delete(s),oe.splice(oe.findIndex(a=>a.obj===s),1),X.remove(s),u.stock.Thon=Math.max(0,(u.stock.Thon||0)-1)}}),n?`\u{1F922} Deux nuits sans cong\xE9lateur : ${hc("Thon",n)} g\xE2t\xE9${n>1?"s":""}.`:t?"\u{1F922} Le thon entam\xE9 avait deux jours, il s'est g\xE2t\xE9.":e?"\u{1F41F} Le thon a tenu la nuit sur la glace. Cuis-le aujourd'hui, demain il sera g\xE2t\xE9.":""}function Pw(){if(Rn>0)return!0;let n=Un.poisson,e=n.items.reduce((i,s,r)=>s&&(i<0||(s.userData.nuits||0)>(n.items[i].userData.nuits||0))?r:i,-1);if(e<0)return!1;let t=n.items[e];return nc=t.userData.nuits||0,Rn=Ql,t.userData.qty=Math.ceil(t.userData.qty||uc.Thon)-1,Hh(t,t.userData.qty),t.userData.qty>0||(n.items[e]=null,xr.delete(t),oe.splice(oe.findIndex(i=>i.obj===t),1),X.remove(t),u.stock.Thon=Math.max(0,u.stock.Thon-1)),!0}function By(n,e,t){let i=cs(Qn.apprenti);if(!i.userData.char){let o=new re(new ut(.3,.5,.02),tt(16118506));o.position.set(0,1,.18),i.add(o)}let s=Gh(),r=ot("Ecumoire",[.573,.086,.176,-.02],Bv);s.visible=r.visible=!1,X.add(s,r),i.position.copy(e),X.add(i);let a={lame:s,louche:r,body:i,speed:n,name:t||Qt(Ny.slice(0,5)),mode:"toCut",timer:0,path:[Tm.clone()],t:0,carry:0,lastMoan:0};return a.it={obj:i,label:()=>`${a.name} (vitesse ${a.speed})`,action:()=>Fw(a),canUse:()=>!u.carrying},oe.push(a.it),a}nt=By(1,Tm.clone(),"Bakary");var x_=n=>[.36,.65,1.1,1.75][Math.min(4,n.speed)-1];function ro(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=[.75,.95,1.15,1.35][Math.min(4,n.speed||3)-1],l=o*e;return n.t+=e*7.3*o,n.body.userData.legs.forEach((c,h)=>{c.rotation.x=Math.sin(n.t+h*Math.PI)*.45}),a<=l?(i.x=t.x,i.z=t.z,n.path.shift()):(i.x+=s/a*l,i.z+=r/a*l,n.body.rotation.y=Math.atan2(s,r)),n.path.length?!1:(n.body.userData.legs.forEach(c=>{c.rotation.x=0}),!0)}var Iw=()=>.48+u.potOil/ls*.26,Ad=[0,1].map(n=>{let e=ot("Thon_"+"AB"[n],[.15,.085,.1,-.045],Ka);return e.visible=!1,X.add(e),e});jr.forEach(n=>{n.material=Vv()});var ic=jv(16,.12);ic.position.set(-2.9,.4,.6);ic.visible=!1;X.add(ic);var Jr=new _i(new Ki(1,7,5),new Fe({color:16178326,transparent:!0,opacity:.75,roughness:.1}),46),td=new It;Jr.frustumCulled=!1;Jr.visible=!1;X.add(Jr);var sc=(n,e,t)=>Math.hypot(se.x-n,se.z-e)<t,hr=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Rd=new L,_0=new L,Nl=new L,y0=new L,nd=new L,v_=new ct;function Cd(n,e,t,i,s){let r=e.userData.char;if(!r)return;r.B["fore.R"].localToWorld(_0.set(-.035,-.35,.03)),Nl.copy(t).sub(_0).normalize(),nd.set(0,1,0).cross(Nl).normalize(),y0.copy(Nl).cross(nd).normalize();let a=Nl.clone().multiplyScalar(i);nd.copy(a).cross(y0),v_.makeBasis(a,y0,nd),n.quaternion.setFromRotationMatrix(v_),n.position.copy(i>0?_0:t).addScaledVector(Nl,s)}function Lw(n,e){let t=Math.min(5,Math.floor(e/.13)),i=e%.13/.13,s=n.body.children[3],r=n.body.children[4];if(e<.65){let a=-2.62+t*.028,o=i<.45?hr(i/.45):i<.6?1-(i-.45)/.15:0;s.rotation.x=-.55-o*.62+(i>.6?Math.sin(i*60)*.035:0),r.rotation.x=-.72,Cd(n.lame,n.body,Rd.set(a,1+o*.16,2.93+(i>.6?Math.sin(i*60)*.02:0)),1,.12),i>.6&&n.coup!==t&&(n.coup=t,sc(-2.55,2.38,5)&&it("hache"),En.jet(-2.55,1.02,2.84,9051928,5,{force:.5,monte:.7,taille:.007}));let l=Math.max(.15,1-e/.65);as.visible=!0,as.scale.x=l,as.position.x=-2.55-(1-l)*.06,Ad.forEach((c,h)=>{let p=(e-.2-h*.26)/.1;c.visible=p>0;let d=hr(p);c.position.set(-2.5+h*.05+d*.05,.985,2.8+h*.09),c.rotation.set(0,.4+h,d*.25)})}else{as.visible=!1,n.coup=-1;let a=hr((e-.65)/.14);Cd(n.lame,n.body,Rd.set(-2.6,.985,3),1,.12),s.rotation.x=-.7+Math.sin(e*90)*.12,r.rotation.x=-.8+Math.sin(e*80+1)*.12,Ad.forEach((o,l)=>{o.visible=!0,o.position.set(-2.45+l*.05+a*(.33-l*.02),.985+Math.sin(a*Math.PI)*.16-a*.06,2.8+l*.09+a*(.12-l*.03)),o.rotation.set(a*3+Math.sin(e*70)*.25*a,.4+l,a*2.4),a>.9&&(o.material=kh)}),a>.9&&Math.floor(e*60)!==n.pou&&(n.pou=Math.floor(e*60),Jd.souffle(-2.09,.96,2.95,{taille:.14,vie:.9,monte:.12,force:.35,couleur:16774886}),e>.86&&En.jet(-2.09,1.16,2.95,16777215,3,{force:.12,monte:.1,taille:.003}))}}function Dw(n,e,t){let i=Iw(),s=performance.now()/1e3,r=n.body.children[3];jr.forEach((h,p)=>{let d=-2.99+p*.18,x=.54+p*.12,m=hr((e-.02-p*.03)/.06),_=hr((e-.9-p*.02)/.07);m>.9&&!h.userData.plouf&&(h.userData.plouf=!0,En.jet(d,i+.03,x,16765562,14,{force:.8,monte:1.5,taille:.007}),sc(-2.9,.6,6)&&it("plouf"));let f=hr((e-.42-p*.05)/.05),g=hr((e-.7-p*.05)/.05),y=Math.sin(f*Math.PI)+Math.sin(g*Math.PI);h.visible=e>.02+p*.03,h.material.userData.cuit.value=e*1.12,h.position.set(d+Math.sin(s*.7+p*3)*.02+(1-m)*.12,i+.012+Math.sin(s*8+p*2)*.004+(1-m)*.34+y*.05+_*.3,x+Math.cos(s*.6+p)*.02),h.rotation.set((f+g)*Math.PI+Math.sin(s*5+p)*.05,s*.18*(1-_)+p*1.4,Math.sin(s*6+p)*.05),_>.2&&Math.random()<t*14&&En.jet(h.position.x,h.position.y-.04,h.position.z,15773760,1,{force:.05,monte:0,taille:.006})}),Jr.visible=e>.07&&e<.95;for(let h=0;h<46;h++){let p=jr[h%2].position,d=(s*(.9+h%5*.22)+h*.37)%1,x=h*2.4;td.position.set(p.x+Math.cos(x)*(.055+d*.05),i+.012,p.z+Math.sin(x)*(.045+d*.05)),td.scale.setScalar(Math.sin(d*Math.PI)*(.006+h%4*.0028)),td.updateMatrix(),Jr.setMatrixAt(h,td.matrix)}Jr.instanceMatrix.needsUpdate=!0,n.vap=(n.vap||0)-t,n.vap<=0&&(n.vap=.32,Jd.souffle(-2.9+(Math.random()-.5)*.3,i+.1,.6+(Math.random()-.5)*.3,{taille:.26,vie:2.2,monte:.42,force:e<.15?.5:.26})),Math.random()<t*12&&En.jet(-2.9+Math.random()*.3-.15,i+.02,.6+Math.random()*.3-.15,16765562,1,{force:.35,monte:1,taille:.005});let a=e>.38&&e<.56||e>.66&&e<.84||e>.88?1:.35;r.rotation.x=-.24+Math.sin(s*(a>.5?6:2))*.13*a,n.body.children[4].rotation.x=0;let o=jr[e>.5&&e<.6||e>.75&&e<.88?1:0].position,l=hr((e-.9)/.07),c=a>.5?.02:.1;Cd(n.louche,n.body,Rd.set(a>.5||l?o.x:-2.9+Math.cos(s*1.5)*c,i+.045+l*.24+(a>.5?Math.sin(s*6)*.015:0),a>.5||l?o.z+l*.05:.6+Math.sin(s*1.5)*c),-1,-.21)}var ao=0,Nw=fc.map(n=>n.position.y);function dd(n){if(ao<=0)return;ao=Math.max(0,ao-n/1.5);let e=performance.now()/1e3,t=Math.sin(ao*Math.PI),i=Ws.userData.passoire;i&&(i.position.set(Math.sin(e*26)*.01*t,.035*t+Math.abs(Math.sin(e*13))*.012*t,0),i.rotation.z=Math.sin(e*26)*.035*t),fc.forEach((s,r)=>{s.position.y=Nw[r]+(.035+Math.abs(Math.sin(e*13+r))*.022)*t}),Math.random()<n*30&&En.jet(Ws.position.x+(Math.random()-.5)*.36,Ws.position.y+.02,Ws.position.z+(Math.random()-.5)*.28,14721072,1,{force:.03,monte:0,taille:.005}),!dd.s&&t>.3&&(dd.s=!0,sc(-2.2,-.25,6)&&it("secoue")),ao===0&&(dd.s=!1)}var kl=[];function Uw(n){if(!(Oe.open||!kl.length))for(let e=kl.length-1;e>=0;e--){let t=kl[e];if(t.t===0){t.y=t.o.position.y;let r=Q0.setFromObject(t.o).getCenter(new L);t.c=r}t.t+=n;let i=Math.min(1,t.t/.9),s=i<.45?1-(i/.45)**2:Math.abs(Math.sin((i-.45)/.55*Math.PI*2))*.16*(1-i);t.o.position.y=t.y+s*.7,i>=.45&&!t.pose&&(t.pose=!0,it("porte"),En.jet(t.c.x,.12,t.c.z,13350807,14,{force:.8,taille:.012,monte:.5})),i>=1&&(t.o.position.y=t.y,kl.splice(e,1))}}var Q0=new Hn,Bw=new L;function Oy(n){var i;dd(n),Uw(n);let e=nt,t=!!e&&e.mode==="fry"&&u.gas>=lo&&u.potOil>=Wl;if(!t&&(e==null?void 0:e.mode)!=="toTray"&&jr.forEach(s=>{s.visible=!1,s.userData.plouf=!1}),t||(Jr.visible=!1),(!e||e.mode!=="cut")&&Ad.forEach(s=>{s.visible=!1,s.material=Ka}),ic.visible=t,t&&ic.userData.vif(performance.now()/1e3),e){let s=e.body.children[3];if(e.body.userData.regarde=!t&&e.mode!=="cut"&&sc(e.body.position.x,e.body.position.z,2.2)?se:null,e.body.userData.coude=e.mode==="cut"?-.85:e.mode==="fry"?-1.3:-.95,e.body.userData.penche=e.mode==="cut"?.2:.12,e.lame.visible=e.mode==="cut"&&Rn>0,Gd.visible=!e.lame.visible,as.visible=e.lame.visible&&as.visible,e.louche.visible=e.mode==="fry"||e.mode==="toTray",e.mode==="toTray"){let r=e.body.rotation.y,a=Rd.set(e.body.position.x+Math.sin(r)*.72-Math.cos(r)*.12,1.06+Math.sin(performance.now()/120)*.004,e.body.position.z+Math.cos(r)*.72+Math.sin(r)*.12);Cd(e.louche,e.body,a,-1,-.21),jr.forEach((o,l)=>{o.visible=!0,o.position.set(a.x+Math.cos(r)*(l-.5)*.07,a.y+.045,a.z-Math.sin(r)*(l-.5)*.07),o.rotation.set(.2,r+l,.15)})}if(e.mode!=="cut"&&(dr.visible=!1),q_.forEach((r,a)=>{r.visible=!dr.visible&&a<Rn}),e.mode==="toCut")ro(e,n)&&(e.mode="cut",e.timer=u.up.machine?4:9,e.body.rotation.y=0);else if(e.mode==="cut")if(!Pw())e.lastMoan-=n,e.lastMoan<=0&&![...Dt].some(r=>r.userData.name==="Thon")&&((i=u.carrying)==null?void 0:i.userData.name)!=="Thon"&&(le(`${e.name} : \xAB ${be("APPRENTI_PLUS_THON")} \xBB`),e.lastMoan=25);else{e.timer-=n*x_(e);let r=u.up.machine?4:9;Lw(e,Math.max(0,Math.min(.999,1-e.timer/r))),dr.visible=Rn===Ql&&1-e.timer/r<.26,dr.visible&&(as.visible=Ad[0].visible=!1),nm&&(nm.position.x=-2.93+Math.sin(performance.now()/18)*.0015),e.timer<=0&&(s.rotation.x=0,e.body.children[4].rotation.x=0,Rn-=2,e.carry=2,e.mode="toFry",e.path=[Rw.clone()])}else if(e.mode==="toFry")ro(e,n)&&(e.mode="fry",e.timer=13,e.body.rotation.y=-Math.PI/2);else if(e.mode==="fry"&&(u.gas<lo||u.potOil<Wl))e.lastMoan-=n,e.lastMoan<=0&&(le(`${e.name} : \xAB ${be(u.gas<lo?"APPRENTI_PLUS_GAZ":"APPRENTI_PLUS_HUILE")} \xBB`,3),e.lastMoan=20);else if(e.mode==="fry")e.timer-=n*x_(e),Dw(e,Math.max(0,Math.min(1,1-e.timer/13)),n),e.timer<=0&&(s.rotation.x=0,u.gas=Math.max(0,u.gas-lo),u.potOil=Math.max(0,u.potOil-Wl),To(),e.mode="toTray",s.rotation.x=-.5,e.path=[new L(-2.2,0,.2)]);else if(e.mode==="toTray"){if(ro(e,n)){if(e.body.rotation.y=Math.PI,an.length+e.carry>Md){e.lastMoan-=n,e.lastMoan<=0&&(le(`${e.name} : \xAB ${be("APPRENTI_PLATEAU_PLEIN")} \xBB`),e.lastMoan=25);return}for(let r=0;r<e.carry;r++)an.push(Q2());e.carry=0,Bt(),ao=1,s.rotation.x=0,sc(-2.2,0,6)&&it("pop"),jr.forEach(r=>{r.visible=!1,r.userData.plouf=!1}),e.mode="toCut",e.path=[new L(-2.35,0,1.75),Tm.clone()]}}else e.mode==="fired"&&ro(e,n)&&(X.remove(e.body,e.lame,e.louche),nt=null,zl=20)}!nt&&!ss&&zl>0&&(zl-=n,zl<=0&&(ss=Ow())),ss&&ss.mode==="arrive"&&ro(ss,n)&&(ss.mode="wait",ss.body.rotation.y=Math.PI,le(`${ss.name} : \xAB ${be("CHERCHEUR_TRAVAIL")} \xBB \u{1F64F}`,3))}function Ow(){let n=cs(Qn.chercheur);n.position.set(-1.6,0,8.5),X.add(n);let e={body:n,speed:Math.random()<.6?1:2,name:Qt(Ny),mode:"arrive",path:[new L(-1.5,0,2.6)],t:0};return e.it={obj:n,label:()=>`Embaucher ${e.name} (vitesse ${e.speed})`,action:()=>Fy(),canUse:()=>!u.carrying&&e.mode==="wait"},oe.push(e.it),e}function Fy(){let n=ss;X.remove(n.body),oe.splice(oe.indexOf(n.it),1),ss=null,nt=By(n.speed,n.body.position.clone()),nt.name=n.name,le(`${n.name} : \xAB ${be("EMBAUCHE")} \xBB \u{1F468}\u{1F3FE}\u200D\u{1F373}`)}function zy(n){closeStaffPanel(),oe.splice(oe.indexOf(n.it),1),n.mode="fired",n.path=[new L(-1.9,0,n.body.position.z),new L(-1.6,0,3),new L(-1.6,0,9)],n.carry&&(n.carry=0),le(`${n.name} : \xAB ${be("APPRENTI_VIRE")} \xBB \u2026 il s'en va.`)}var b0=n=>n.speed*1500;function Fw(){Ao("staff")}var ky=500,__=5,ql={salle:{titre:"Aide de salle",fait:"D\xE9barrasse, essuie les tables et balaie",prime:3e3,who:()=>Qn.salle,noms:["Issouf","Modeste","Lacina"]},plonge:{titre:"Plongeuse",fait:"Lave et rince la vaisselle qui trempe",prime:3e3,who:()=>Qn.plonge,noms:["Affou\xE9","Rokia","Delphine"]}},fd=2.5,zw=new L(2.6,0,2.48),y_=new L(2.75,0,-.6);function wm(n,e){if(u.emp[n])return;let t=cs(ql[n].who()),i={k:n,body:t,name:e||Qt(ql[n].noms),mode:"libre",path:[],t:0,timer:0,pile:0};t.position.set(1.6,0,5),i.path=[new L(1.6,0,3.6),(n==="plonge"?zw:new L(fd,0,2.2)).clone()],i.mode="va",i.puis="libre",i.outil=n==="plonge"?Il():i0(),i.outil.scale.setScalar(.8),Ed(t,i.outil),i.outil.visible=!1,n==="salle"&&(i.balai=n0(),i.balai.visible=!1,X.add(i.balai)),X.add(t),u.emp[n]=i,i.it={obj:t,label:()=>`${i.name} \xB7 ${ql[n].titre}`,action:()=>Ao("staff"),canUse:()=>!u.carrying},oe.push(i.it)}function Hy(n){let e=u.emp[n];e&&(e.pile&&Zd(e.pile),X.remove(e.body),e.balai&&X.remove(e.balai),oe.splice(oe.indexOf(e.it),1),delete u.emp[n])}function kw(n,e){let t=n.body.position,i=(a,o)=>new L(a,0,o),s=a=>a.z>1.9?0:1,r=[];return(s(t)!==s(e)||s(t)===1)&&(t.z<1.9?r.push(i(fd,Math.max(-1.55,t.z))):r.push(i(fd,2.25)),r.push(i(fd,e.z>1.9?2.25:Math.max(-1.55,e.z)))),e.z<-1.6&&r.push(i(e.x,-1.62)),r.push(e.clone()),r}function Ul(n,e,t){n.path=kw(n,e),n.mode="va",n.puis=t}function Gy(n){for(let e of Object.values(u.emp)){if(!e)continue;let t=e.body.children[3],i=performance.now()/1e3;if(e.body.userData.coude=-.55,e.body.userData.penche=e.mode==="balaie"?.3:.38,e.mode==="va"){ro(e,n)&&(e.mode=e.puis,e.timer=0);continue}if(e.k==="plonge"){e.body.rotation.y=0;let s=Mn.userData.eau.sale;u.trempe>0&&!Ri.on?(e.outil.visible=!0,e.timer+=n,t.rotation.x=-.62+Math.sin(i*9)*.2,Math.random()<n*3&&En.jet(2.24,.8,2.95,16055295,2,{force:.5,monte:.7,chute:1.5}),e.timer>9&&(e.timer=0,u.trempe--,Sn++,s.value=Math.min(1,s.value+.05),Bt(),Ct(),s.value>=.9&&(s.value=os.userData.eau.sale.value=0,Mn.userData.eau.onde.value=1))):(e.outil.visible=!1,t.rotation.x=0);continue}if(e.mode==="libre"){if(e.timer+=n,t.rotation.x=0,e.timer<.6)continue;let s=ui.find(a=>a.enabled&&a.dirtyPlates.length&&e.pile<4),r=ui.find(a=>a.enabled&&a.dirty&&!a.dirtyPlates.length&&(bt==null?void 0:bt.table)!==a);if(s)e.table=s,Ul(e,new L(s.x,0,-1.72),"debarrasse");else if(e.pile)Ul(e,new L(2.1,0,2.48),"depose");else if(r)e.table=r,Ul(e,new L(r.x,0,-1.72),"essuie");else if(ki.length){let a=ki.find(o=>o!==(bt==null?void 0:bt.m)&&Math.abs(o.position.x)<3.2&&(o.position.z>2.1||o.position.z<-1)&&o.position.z<at/2);if(a){e.cible=a;let o=a.position;Ul(e,new L(o.x,0,o.z>1.9?Math.max(2.25,o.z-.45):Math.min(-1.55,o.z+.45)),"balaie")}}else e.body.position.distanceTo(y_)>.5&&Ul(e,y_,"libre")}else if(e.mode==="debarrasse"){let s=e.table.dirtyPlates[0];s&&e.pile<4&&(s.userData.oter(),e.pile++),(!e.table.dirtyPlates.length||e.pile>=4)&&(e.mode="libre")}else if(e.mode==="depose")Zd(e.pile),e.pile=0,e.mode="libre";else if(e.mode==="essuie")e.body.rotation.y=Math.PI,e.outil.visible=!0,e.timer+=n,t.rotation.x=-.8+Math.sin(i*8)*.3,e.timer>3&&(e.table.dirtyPlates.length||My(e.table),e.outil.visible=!1,e.mode="libre",e.timer=0);else if(e.mode==="balaie"){let s=e.cible;if(!ki.includes(s)){e.balai.visible=!1,e.mode="libre";continue}e.timer+=n;let r=s.position;e.body.rotation.y=Math.atan2(r.x-e.body.position.x,r.z-e.body.position.z),t.rotation.x=-.7+Math.sin(i*6)*.25,e.balai.visible=!0,e.balai.position.set(r.x+Math.sin(i*6)*.15,.01,r.z),e.balai.rotation.set(-.35,e.body.rotation.y,0,"YXZ"),s.scale.setScalar(Math.max(.1,1-e.timer/2.5)),e.timer>2.5&&(by(s,s.userData.it),e.balai.visible=!1,e.mode="libre",e.timer=0)}}}var ki=[],Hw=Ce({color:16777215,transparent:!0,roughness:.4,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = mix(vec3(0.17,0.055,0.02), vec3(0.36,0.14,0.055), b); diffuseColor.a = 1.4 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);"),Gw=Ce({color:16777215,transparent:!0,roughness:1,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = b > 0.66 ? vec3(0.80,0.72,0.52) : mix(vec3(0.07,0.045,0.025), vec3(0.22,0.15,0.08), a); diffuseColor.a = 1.3 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);");function ta(n,e,t=!1){if(ki.length>=(t?18:12)||u.up.carreaux&&Math.random()<.45||t&&u.up.vitres&&e<at/2&&Math.random()<.8)return;let i=new re(new yi(.2+Math.random()*.1,20),t?Hw:Gw);i.rotation.x=-Math.PI/2,i.position.set(n,.006,e),X.add(i),ki.push(i);let s={obj:i,label:()=>u.pelle>=q0?"Pelle pleine \u{1F5D1}\uFE0F":"Balayer",action:()=>{u.pelle>=q0?le("\u{1F5D1}\uFE0F Vide d'abord la pelle dans la poubelle"):yy(i,s,t)},canUse:()=>!u.carrying};i.userData.it=s,oe.push(s)}setInterval(()=>{u.open&&pt.length&&ta(-1.2+Math.random()*3,2.2+Math.random()*1.4)},2e4);function mc(n){let e=Math.max(.02,n.userData.level);n.userData.water.scale.y=.22*e,n.userData.water.position.y=-.11+.11*e,n.userData.water.visible=n.userData.level>.01}_r.forEach(mc);function Vw(n){let e=_r.find(t=>t.userData.table===n.x);if(!e||e.parent!==X)return le(`\xAB ${be("CLIENT_PAS_CARAFE")} \xBB \u{1F975}`);if(e.userData.level<=.01)return le(`\xAB ${be("CLIENT_PAS_EAU")} \xBB \u{1F975}`);e.userData.level=Math.max(0,e.userData.level-.34),mc(e)}function Vy(n){X.add(n),n.position.copy(n.userData.home),n.rotation.set(0,0,0)}_r.forEach(n=>oe.push({obj:n,label:()=>"Prendre la carafe",action:()=>{X.remove(n),Rs(n),n.position.set(.2,-.35,-.6),n.rotation.set(0,0,0)},canUse:()=>!u.carrying&&n.userData.level<.99}));ui.forEach(n=>oe.push({obj:n.mesh,label:()=>"Poser la carafe",action:()=>{let e=ti();Vy(e)},canUse:()=>u.carrying&&u.carrying.userData.kind==="carafe"&&u.carrying.userData.table===n.x}));function M0(n){n.userData.water.position.y=.05+.78*n.userData.level,n.userData.water.visible=n.userData.level>.02}go.forEach(n=>{M0(n),oe.push({obj:n,label:()=>`Remplir la carafe (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{if(n.userData.level<.1)return le("La barrique est vide : va chercher l'eau au robinet \u{1FAA3}");n.userData.level-=.08,M0(n),u.carrying.userData.level=1,mc(u.carrying),u.tut.carafe=1,le("Carafe pleine \u{1F4A7}")},canUse:()=>u.carrying&&u.carrying.userData.kind==="carafe"&&u.carrying.userData.level<.99}),oe.push({obj:n,label:()=>`Verser le seau (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{ti(),n.userData.level=Math.min(1,n.userData.level+.3),M0(n),u.tut.barrique=1,le("Barrique remplie \u{1FAA3}")},canUse:()=>u.carrying&&u.carrying.userData.kind==="seau"&&n.userData.level<.98}),oe.push({obj:n,label:()=>`Barrique ${Math.round(n.userData.level*100)} %`,action:()=>le(n.userData.level<.3?"Il faut la remplir au robinet avec le seau \u{1FAA3}":"Encore de l'eau \u{1F44D}"),canUse:()=>!u.carrying})});var na={x:3.27,z:2.18},Ww=Ce({color:12172477,roughness:.32,metalness:.65},"if (vB.y > 0.62) diffuseColor.rgb = vec3(0.62,0.44,0.16); if (vB.y > 0.765) diffuseColor.rgb = vec3(0.55,0.05,0.04); diffuseColor.rgb *= 0.8 + 0.3*nn(vB*30.0);"),wo=ot("Robinet",[.185,.82,.052,0],Ww);wo.rotation.y=Math.PI;wo.position.set(na.x+.09,.05,na.z);X.add(wo);var qw=Ce({color:16777215,roughness:.34,side:yt},"float a = nn(vB*18.0), b = nn(vB*60.0); vec3 c = vec3(0.56,0.030,0.022); c = mix(c, vec3(0.70,0.10,0.08), 0.5*smoothstep(0.6,0.8,b)); c *= 0.82 + 0.25*a; c = mix(c, vec3(0.20,0.10,0.06), 0.55*smoothstep(0.045,0.0,vB.y+0.03*a)); diffuseColor.rgb = c;"),$w=new Fe({color:12106944,roughness:.35,metalness:.6});function Wy(n=0){let e=new Ve,t=ot("Seau",[.31,.24,.32,0],qw),i=new Ve,s=ot("Anse",[.3,.18,.03,0],$w),r=Wh(.128,9425124,0);return i.position.y=.215,i.rotation.x=1.35,i.add(s),r.position.y=.19,e.add(t,i,r),e.userData={kind:"seau",icon:"\u{1FAA3}",name:"Seau d'eau",h:.26,anse:i,eau:r},e.userData.niveau=a=>{r.visible=a>.03,r.position.y=.02+a*.185,r.scale.setScalar(.72+.28*a)},e.userData.niveau(n),e}var qs=Wy(0);qs.position.set(na.x-.13,0,na.z);X.add(qs);var Kr=new re(new cn(.011,.015,1,8).translate(0,-.5,0),new Fe({color:13167864,transparent:!0,opacity:.7,roughness:.05}));Kr.position.set(na.x-.04,.7,na.z);Kr.visible=!1;X.add(Kr);function Xw(){let n=Wy(1);return n.userData.anse.rotation.x=.1,n}[wo,qs].forEach(n=>oe.push({obj:n,label:()=>"Remplir le seau",action:()=>{bt={type:"robinet",t:0,duree:1.9,coup:-1,fin:()=>{Kr.visible=!1,qs.userData.niveau(0);let e=Xw();Rs(e),e.position.set(.2,-.52,-.62),e.rotation.set(.1,.5,0),qs.visible=!1}}},canUse:()=>!u.carrying&&qs.visible}));var Mt=n=>`${Math.round(n).toLocaleString("fr-FR")} F`,Oe={open:!1,app:"home"},Rt={},Wn=[{name:"Thon",label:"Thon",sub:"Carton de 4 thons",img:"thon",price:2400,unit:"carton",step:1,max:2},{name:"Atti\xE9k\xE9",label:"Atti\xE9k\xE9",sub:"Grand sachet, au kilo",img:"attieke",price:400,unit:"kg",step:5,max:10},{name:"Oignons",label:"Oignons",sub:"Sac filet, au kilo",img:"oignon",price:600,unit:"kg",step:1,max:4},{name:"Tomates",label:"Tomates",sub:"Cagette, au kilo",img:"tomate",price:740,unit:"kg",step:1,max:4},{name:"Piment",label:"Piment frais",sub:"Au kilo",img:"piment",price:680,unit:"kg",step:.25,max:1},{name:"Huile",label:"Huile de friture",sub:"Bidon, au litre",img:"huile",price:1060,unit:"L",step:1,max:5},{name:"Gaz",label:"Gaz butane",sub:"Petite bouteille de 6 kg",img:"gaz",price:2e3,unit:"bouteille",step:1,max:1},{name:"Cubes",label:"Cubes de bouillon",sub:"Petite bo\xEEte de 20",img:"../ui/cube_box",price:350,unit:"bo\xEEte",step:1,max:3},{name:"Mayo",label:"Mayonnaise",sub:"Paquet de 10 sachets",img:"../ui/mayo_pile",price:300,unit:"paquet",step:1,max:3}],rs={};Wn.forEach(n=>{rs[n.name]=n.step,Rt[n.name]=0});var mr=0,pd=[],Yw=()=>(nt?400+nt.speed*200:0)+Object.keys(u.emp).filter(n=>u.emp[n]).length*ky,jw=["Koffi","Awa","Adama","Fanta","Serge","Mariam","Ibrahim","Christelle","Yao","Aminata","Drissa","Gr\xE2ce"],Hi=[],em=()=>no(u.min),Zw=1.1,Jw=[[720,"HEURE_MIDI","\u{1F55B}"],[1090,"HEURE_SOIR","\u{1F306}"],[Kh,"HEURE_FERME","\u{1F319}"]];function Kw(n){if(!u.dayStarted||ae("start").style.display!=="none"&&ae("start").style.display)return;let e=u.min;u.min=Math.min(1439,u.min+n*Zw);for(let[t,i,s]of Jw)e<t&&u.min>=t&&(le(`${s} ${be(i)}`,4),it(i==="HEURE_FERME"?"level":"pop"),i==="HEURE_FERME"&&u.open&&pm(!1));Math.floor(e)!==Math.floor(u.min)&&(ae("heure").textContent=no(u.min),ae("jourBarre").style.width=`${Math.max(0,Math.min(1,(u.min-cr)/(Kh-cr)))*100}%`)}function Ao(n="home"){var e;Oe.open=!0,Oe.app=n,document.body.classList.add("tel"),n==="stock"&&(u.tut.stock=1),ae("phone").classList.add("on"),ae("act").style.visibility="hidden",(e=history.state)!=null&&e.tel||history.pushState({tel:1},""),Kt()}function yr(){Oe.open=!1,document.body.classList.remove("tel"),ae("phone").classList.remove("on"),ae("act").style.visibility=""}ae("phoneX").addEventListener("click",n=>{n.stopPropagation(),yr(),it("tap")});ae("phone").addEventListener("pointerdown",n=>{n.stopPropagation(),Oe.dehors=n.target===ae("phone")});ae("phone").addEventListener("click",n=>{n.target===ae("phone")&&Oe.dehors&&yr()});addEventListener("popstate",()=>{Oe.open&&yr()});ae("phoneBtn").addEventListener("pointerdown",n=>{n.stopPropagation(),Oe.open?yr():Ao("home")});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="p"||n.key==="Tab")&&(n.preventDefault(),Oe.open?yr():Ao("home"))});var Qw={stock:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',staff:'<circle cx="9" cy="8.5" r="3.4"/><path d="M3 19.5c.4-3.6 2.8-5.4 6-5.4s5.600 1.800 6 5.400"/><path d="M16 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2 .6 3.200 2.200 3.500 4.900"/>',accounts:'<path d="M5 3.500h14v17l-2.300-1.500L14.300 20.500 12 19l-2.300 1.500L7.300 19 5 20.500z"/><path d="M8.500 8.500h7M8.500 12.500h7"/>',settings:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'},eA=[{id:"market",img:"market/tomate",name:"March\xE9"},{id:"shop",img:"shop/bassines",name:"Boutique"},{id:"wave",img:"ui/mobilemoney",name:"Wave"},{id:"accounts",name:"Comptes"},{id:"stock",name:"Stock"},{id:"staff",name:"\xC9quipe"},{id:"settings",name:"R\xE9glages"}],tA=n=>n.img?`<img src="assets/${n.img}.webp" alt="">`:`<svg viewBox="0 0 24 24">${Qw[n.id]}</svg>`,b_=n=>`<img src="assets/market/${n}.webp" alt="">`,nA='<svg viewBox="0 0 18 12"><path d="M0 9h3v3H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg><svg viewBox="0 0 26 12"><path d="M0 1.500A1.500 1.500 0 0 1 1.500 0h20A1.500 1.500 0 0 1 23 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-20A1.500 1.500 0 0 1 0 10.500zM1.500 1.500v9h20v-9zM3 3h13v6H3zM24 4h1.500v4H24z" fill-rule="evenodd"/></svg>',iA=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],S0={};function tm(n){if(S0[n.nom])return S0[n.nom];let e=124,t=new Ia,i=cs(n),s=new Zn(e,e,{samples:4}),r=new In(20,1,.1,10),a=new za(16774372,2.4),o=sn.getRenderTarget();t.background=new Re(12174530),a.position.set(1,2,3),t.add(i,a,new Fa(16777215,10127994,1.5)),i.scale.setScalar(1),i.updateMatrixWorld(!0);let l=new Hn().setFromObject(i),c=l.max.y;r.position.set(.25,c-.14,1.75),r.lookAt(0,c-.19,0);let h=sn.shadowMap.autoUpdate;sn.shadowMap.autoUpdate=!1,sn.setRenderTarget(s),sn.render(t,r);let p=new Uint8Array(e*e*4);sn.readRenderTargetPixels(s,0,0,e,e,p),sn.setRenderTarget(o),sn.shadowMap.autoUpdate=h,s.dispose();let d=document.createElement("canvas");d.width=d.height=e;let x=d.getContext("2d"),m=x.createImageData(e,e);for(let _=0;_<e;_++)for(let f=0;f<e;f++){let g=((e-1-_)*e+f)*4,y=(_*e+f)*4;for(let w=0;w<3;w++){let T=p[g+w]/255;m.data[y+w]=255*(T<=.0031308?T*12.92:1.055*T**(1/2.4)-.055)}m.data[y+3]=255}return x.putImageData(m,0,0),S0[n.nom]=d.toDataURL()}function Kt(){var p,d,x;if(!Oe.open)return;let n=ae("phoneScreen"),e=((p=n.querySelector(".liste,.acc,.staff,.wave"))==null?void 0:p.scrollTop)||0,t=Hi.length,i=`<div class="pbar"><span>${em()}</span><span>${Ts}</span><span class="sig">${nA}</span></div>`,s=m=>`<div class="phead"><button class="back" data-go="home" aria-label="Retour">\u2039</button><b>${m}</b><span class="cash">${Mt(Oe.app==="shop"?u.epargne:u.money)}</span></div>`,r="";if(n.classList.toggle("accueil",Oe.app==="home"),Oe.app==="home")r=`<div class="home"><div class="hh"><b>${em()}</b><span>${iA[(u.day-1)%7]}, jour ${u.day}<br>${fm()}, niveau ${u.level}</span></div>
      <div class="apps">${eA.map(m=>`<button class="app" data-go="${m.id}"><span class="ico">${tA(m)}${m.id==="wave"&&t?`<i class="badge">${t}</i>`:""}</span>${m.name}</button>`).join("")}</div></div>`;else if(Oe.app==="market"){let m=Wn.reduce((f,g)=>f+Rt[g.name]*g.price,0),_=Wn.filter(f=>Rt[f.name]).length;r=s("March\xE9")+`<div class="outils"><span>Panier : <b>${_?`${_} article${_>1?"s":""}, ${Mt(m)}`:"touche \xAB Ajouter \xBB"}</b></span>${_?'<button class="vb red" data-vide>Vider</button>':""}<button class="buy r" data-buy ${!_||m>u.money||mr>0?"disabled":""}>${mr>0?"Livraison en route":m>u.money?"Caisse trop juste":"Commander"}</button></div>
      <div class="liste">${Wn.map(f=>`<div class="art"><img src="assets/market/${f.img}.webp" alt=""><div><h4>${f.label}</h4><p>${f.sub} \xB7 en stock : ${cA(f.name)}</p><div class="px">${Mt(f.price)} / ${f.unit}</div></div>
        <div class="dr"><span class="qty"><button data-m="${f.name}">\u2212</button><b>${rs[f.name]} ${f.unit}</b><button data-p="${f.name}">+</button></span><button class="add" data-add="${f.name}"${Rt[f.name]>=f.max?" disabled":""}>${Rt[f.name]>=f.max?`${+Rt[f.name].toFixed(2)} : pour 2 jours`:Rt[f.name]?`Panier : ${+Rt[f.name].toFixed(2)}`:`Ajouter ${Mt(rs[f.name]*f.price)}`}</button></div></div>`).join("")}</div>`}else if(Oe.app==="wave")r=s("Wave")+`<div class="wave"><div class="wbal">Re\xE7u aujourd'hui, en argent du jeu<b>${Mt(u.waveIn)}</b></div>
      ${Hi.length?'<div class="wsub">Ils disent avoir pay\xE9</div>':""}
      ${Hi.map((m,_)=>`<div class="wrow pend"><span>${m.from}<br><small>${Mt(m.amount)} \xB7 ${m.arrived?"re\xE7u":"rien re\xE7u pour l'instant"}</small></span>
        <span>${m.arrived?"":`<button class="red" data-claim="${_}">R\xE9clamer</button>`}<button data-ok="${_}">Laisser partir</button></span></div>`).join("")}
      <div class="wsub">Transactions</div>
      ${u.waveLog.length?u.waveLog.slice(-8).reverse().map(m=>`<div class="wrow"><span>${m.from}<br><small>${m.time}</small></span><b class="in">+${Mt(m.amount)}</b></div>`).join(""):`<div class="empty">Aucun paiement pour l'instant.</div>`}</div>`;else if(Oe.app==="accounts"){let m=Yw(),_=u.recette-m,f=u.dayStarted&&!u.open&&pt.length===0,g=Math.max(0,_),y=qd(),w=Math.max(0,u.money-m),T=Math.min(w,Math.round(g*Oe.ep/100/25)*25),C=Math.min(w-T,Math.round(g*Oe.pay/100/25)*25),E=(v,b,A="")=>`<div class="row ${A}"><span>${v}</span><b>${b}</b></div>`;r=s(`Comptes du jour ${u.day}`)+`<div class="acc"><div class="col">${E("Recette",Mt(u.recette),"big")}${E(`${b_("billets")}Esp\xE8ces`,Mt(u.cash))}${E('<img src="assets/ui/mobilemoney.webp" alt="">Wave',Mt(u.waveIn))}
      ${u.lostWave?E("Wave jamais re\xE7us",`\u2212${Mt(u.lostWave)}`,"neg"):""}${u.stolenFish?E("Poisson pay\xE9 moins cher",`\u2212${Mt(u.stolenFish)}`,"neg"):""}${u.stolenCubes?E("Cubes vol\xE9s",`\u2212${Mt(u.stolenCubes)}`,"neg"):""}
      ${E("Clients servis",u.served)}${E("Partis f\xE2ch\xE9s",u.angry,u.angry?"neg":"")}${u.complaints?E("Plaintes",u.complaints):""}${u.caught?E("Malins attrap\xE9s",u.caught):""}${E("Salaires",`\u2212${Mt(m)}`)}${E("B\xE9n\xE9fice",Mt(_),`big ${_<0?"neg":""}`)}</div>
      <div class="col"><div class="sub">Objectif du niveau ${u.level} ${ey()?"atteint":""}</div>${E("Clients servis",`${u.served} / ${y.served}`,u.served>=y.served?"":"neg")}${E("Recette",`${Mt(u.recette)} / ${Mt(y.recette)}`,u.recette>=y.recette?"":"neg")}${E("F\xE2ch\xE9s au maximum",`${u.angry} / ${y.angry}`,u.angry<=y.angry?"":"neg")}
      ${f?`<label>J'\xE9pargne ${Oe.ep} % <b>${Mt(T)}</b><input id="rEp" type="range" min="0" max="100" step="10" value="${Oe.ep}"></label>
        <label>Je me paie ${Oe.pay} % <b>${Mt(C)}</b><input id="rPay" type="range" min="0" max="100" step="10" value="${Oe.pay}"></label>
        ${E("\xC9pargne en tout",Mt(u.epargne+T))}${E("Caisse demain matin",Mt(Math.max(0,u.money-m-T-C)),"big")}
        <button class="sleep" data-sleep>Aller dormir</button>`:`${E(`${b_("portemonnaie")}\xC9pargne`,Mt(u.epargne))}${E("Ma poche",Mt(u.poche))}
        <div class="hint">${u.open?"Ferme la boutique et sers les derniers clients pour faire les comptes.":u.dayStarted?"Il reste des clients \xE0 servir.":"Ouvre la boutique pour commencer la journ\xE9e."}</div>`}</div></div>`,Oe.salary=m,Oe.epAmt=T,Oe.payAmt=C}else if(Oe.app==="staff"){let m=nt,_=f=>`<span class="jauge">${[1,2,3,4].map(g=>`<i class="${g<=f?"on":""}"></i>`).join("")}</span>`;r=s("\xC9quipe")+`<div class="staff">${m?`<div class="emp"><img class="vide" src="${tm(Qn.apprenti)}" alt=""><div><b>${m.name}</b>, d\xE9coupe et friture<br>Vitesse ${_(m.speed)}<br><small>${Mt(400+m.speed*200)} par jour</small></div>
      <div class="bt"><button data-train ${m.speed>=4||u.money<b0(m)?"disabled":""}>${m.speed>=4?"Au maximum":`Former, ${Mt(b0(m))}`}</button><button class="red" data-fire>Virer</button></div></div>`:`<div class="empty">Personne \xE0 la friture.${ss?" Un jeune attend devant pour demander du travail.":""}</div>`}
      ${Object.entries(ql).map(([f,g])=>{let y=u.emp[f],w=u.level<__;return`<div class="emp"><img class="vide" src="${tm(g.who())}" alt=""><div><b>${y?y.name:g.titre}</b>${y?`, ${g.titre.toLowerCase()}`:""}<br>${g.fait}<br><small>${Mt(ky)} par jour</small></div>
        <div class="bt">${y?`<button class="red" data-vire="${f}">Virer</button>`:`<button data-engage="${f}" ${w||u.money<g.prime?"disabled":""}>${w?`Au niveau ${__}`:`Engager, ${Mt(g.prime)}`}</button>`}</div></div>`}).join("")}</div>`}else Oe.app==="settings"?r=s("R\xE9glages")+`<div class="acc"><div class="col">
      <label class="tog"><span>Sons</span><input type="checkbox" data-aud="sfx" ${he.on.sfx?"checked":""}></label>
      <label class="tog"><span>Musique</span><input type="checkbox" data-aud="music" ${he.on.music?"checked":""}></label>
      ${kp()?`<button class="sleep" data-plein>${Ph()?"Quitter le plein \xE9cran":"Plein \xE9cran"}</button>`:""}
      <button class="sleep" data-tuto>Revoir le tutoriel</button></div>
      <div class="col"><div class="hint">La partie se sauvegarde chaque soir, quand tu vas dormir.</div>
      <button class="sleep red" data-reset>Effacer la partie et recommencer</button></div></div>`:Oe.app==="stock"?r=s("Stock")+uA():Oe.app==="shop"&&(r=s("Boutique")+hA());n.innerHTML=i+r;{let m=n.querySelector(".liste,.acc,.staff,.wave");m&&Oe.vu===Oe.app&&(m.scrollTop=e),Oe.vu=Oe.app}n.querySelectorAll("[data-go]").forEach(m=>{m.onclick=()=>{Oe.app=m.dataset.go,Oe.app==="stock"&&(u.tut.stock=1),Kt()}}),n.querySelectorAll("[data-m]").forEach(m=>{m.onclick=()=>{{let _=Wn.find(f=>f.name===m.dataset.m);rs[_.name]=Math.max(_.step,rs[_.name]-_.step)}Kt()}}),n.querySelectorAll("[data-p]").forEach(m=>{m.onclick=()=>{{let _=Wn.find(f=>f.name===m.dataset.p);rs[_.name]=Math.min(_.max,rs[_.name]+_.step)}Kt()}}),n.querySelectorAll("[data-add]").forEach(m=>{m.onclick=()=>{let _=Wn.find(g=>g.name===m.dataset.add),f=Rt[_.name]+rs[_.name];Rt[_.name]=Math.min(_.max,f),Kt()}}),n.querySelectorAll("[data-filtre]").forEach(m=>{m.onclick=()=>{Oe.filtre=m.dataset.filtre,Oe.vu="",Kt()}});{let m=n.querySelector("[data-vide]");m&&(m.onclick=()=>{Wn.forEach(_=>{Rt[_.name]=0}),Kt()})}let a=n.querySelector("[data-buy]");a&&(a.onclick=sA),(d=n.querySelector("[data-plein]"))==null||d.addEventListener("click",async()=>{Ph()?await gv():await Hp(),Kt()}),n.querySelectorAll("[data-ok]").forEach(m=>{m.onclick=()=>mA(+m.dataset.ok)}),n.querySelectorAll("[data-claim]").forEach(m=>{m.onclick=()=>gA(+m.dataset.claim)}),ae("rEp")&&(ae("rEp").oninput=m=>{Oe.ep=+m.target.value,Kt()},ae("rPay").oninput=m=>{Oe.pay=+m.target.value,Kt()}),n.querySelectorAll("[data-aud]").forEach(m=>{m.onchange=()=>ab(m.dataset.aud,m.checked)}),(x=n.querySelector("[data-tuto]"))==null||x.addEventListener("click",()=>{yr(),km()});let o=n.querySelector("[data-reset]");o&&(o.onclick=()=>{if(!o.dataset.sure){o.dataset.sure=1,o.textContent="Appuie encore pour tout effacer";return}localStorage.removeItem(Nd),location.reload()}),n.querySelectorAll("[data-shop]").forEach(m=>{m.onclick=()=>$y(m.dataset.shop)});let l=n.querySelector("[data-sleep]");l&&(l.onclick=vA);let c=n.querySelector("[data-train]");c&&(c.onclick=()=>{u.money-=b0(nt),nt.speed++,Ct(),le(`${nt.name} : \xAB ${be("APPRENTI_FORME")} \xBB \u{1F4AA}`),Kt()}),n.querySelectorAll("[data-engage]").forEach(m=>{m.onclick=()=>{let _=m.dataset.engage;u.money-=ql[_].prime,wm(_),le(`${u.emp[_].name} : \xAB ${be(_==="plonge"?"PLONGEUSE_EMBAUCHE":"SALLE_EMBAUCHE")} \xBB`,3),Ct(),Kt()}}),n.querySelectorAll("[data-vire]").forEach(m=>{m.onclick=()=>{let _=u.emp[m.dataset.vire].name;Hy(m.dataset.vire),le(`${_} : \xAB ${be("APPRENTI_VIRE")} \xBB`),Kt()}});let h=n.querySelector("[data-fire]");h&&(h.onclick=()=>{zy(nt),Kt()})}Oe.ep=20;Oe.pay=20;function sA(){let n=Wn.reduce((e,t)=>e+Rt[t.name]*t.price,0);u.money-=n,pd=[];for(let e of Wn){if(Rt[e.name]&&e.name==="\u0152ufs")u.eggs=(u.eggs||0)+15*Rt[e.name];else if(Rt[e.name]&&e.name==="Eau")u.waterSachets+=20*Rt[e.name];else if(Rt[e.name]&&e.name==="Bidons")u.bottles+=12*Rt[e.name];else if(Rt[e.name]&&e.name==="Cubes")u.cubes+=20*Rt[e.name];else if(Rt[e.name]&&e.name==="Mayo")u.mayoSachets+=10*Rt[e.name];else if(Rt[e.name]&&e.name==="Gaz")u.gas=Math.min(2*tc,u.gas+tc*Rt[e.name]);else if(e.name==="Thon")for(let t=0;t<Rt.Thon;t++)pd.push({name:"Thon",qty:uc.Thon});else Rt[e.name]&&pd.push({name:e.name,qty:Rt[e.name]});Rt[e.name]=0}mr=20,Bt(),Ct(),Kt(),le("Commande pay\xE9e \u2714 Le pousse-pousse arrive \u{1F6FA}")}var ur=null,Hl=null,$l=null,id=0;function qy(n){let e=Hl.getContext("2d");e.fillStyle="#2f8f3a",e.fillRect(0,0,256,144),e.strokeStyle="#e8f5e8",e.lineWidth=2,e.strokeRect(8,8,240,128),e.beginPath(),e.moveTo(128,8),e.lineTo(128,136),e.stroke(),e.beginPath(),e.arc(128,72,18,0,Math.PI*2),e.stroke();for(let t=0;t<10;t++){let i=128+Math.sin(n*.7+t*1.7)*100,s=72+Math.cos(n*.9+t*2.3)*50;e.fillStyle=t<5?"#f28a2f":"#ffffff",e.fillRect(i-3,s-4,6,8)}e.fillStyle="#fff",e.beginPath(),e.arc(128+Math.sin(n*1.3)*90,72+Math.sin(n*1.7)*45,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(6,6,74,16),e.fillStyle="#fff",e.font="bold 12px sans-serif",e.fillText("CIV 1 - 0 ",10,18),$l.needsUpdate=!0}var rA=n=>Ce({color:16777215,roughness:n?.5:.16,metalness:.02},`vec2 q = vB.xy / 0.40, i = floor(q), f = fract(q) - 0.5; float d = abs(f.x) + abs(f.y), r = length(f), m = mod(i.x + i.y, 2.0);
  vec3 c = ${n?"mix(vec3(0.33,0.34,0.35), vec3(0.43,0.44,0.45), m)":"mix(vec3(0.86,0.83,0.76), vec3(0.80,0.77,0.69), m)"};
  ${n?"c *= 0.92 + 0.1*step(0.5, fract((f.x+f.y)*9.0));":"if (abs(d-0.36) < 0.025 || abs(r-0.13) < 0.018) c = vec3(0.09,0.26,0.36); if (r < 0.06) c = vec3(0.70,0.33,0.07); if (d > 0.80) c = vec3(0.09,0.26,0.36);"}
  c *= 0.95 + 0.07*nn(vec3(vB.xy*5.0,1.0)); if (max(abs(f.x),abs(f.y)) > 0.488) c = vec3(0.42,0.40,0.36); diffuseColor.rgb = c;`),aA=new Fe({color:12574952,transparent:!0,opacity:.17,roughness:.03,metalness:.35,side:yt,depthWrite:!1}),sd=new Fe({color:12896717,roughness:.35,metalness:.5});function oA(){let n=(a,o,l,c,h=2.75,p=0)=>{let d=new Ve;d.position.set(a,p,o),d.rotation.y=c,d.add(ot("Chassis",[l,h,.07,0],sd));let x=new re(new ut(l-.06,h-.08,.012).translate(0,h/2,0),aA);return d.add(x),X.add(d),d},e=at/2,t=[-3.5,-2.45,-1.4,-.35,.7],i=[.7,2.45];for(let a=0;a<4;a++)n((t[a]+t[a+1])/2,e,t[a+1]-t[a],0);n(2.975,e,1.05,0),$n.push({x0:-3.5,x1:i[0],z0:e-.04,z1:e+.04},{x0:i[1],x1:3.5,z0:e-.04,z1:e+.04}),n(i[0],e+.42,.86,Math.PI/2,2.2),n(i[1],e+.42,.86,Math.PI/2,2.2);for(let a of[-1,1])for(let o of[0,1])n(a*Ot/2,un+.525+o*1.05,1.05,Math.PI/2,2.37,.38);ze(Ot+.14,.12,.12,sd,0,2.75,e);for(let a of[-1,1])ze(.12,.12,e-un,sd,a*Ot/2,2.75,(e+un)/2);let s=new re(new Gn(Ot+.2,e-un+.35).rotateX(-Math.PI/2+.03),new Fe({color:13625066,transparent:!0,opacity:.38,roughness:.3,side:yt}));s.position.set(0,2.92,(e+un)/2),X.add(s);for(let a=-3;a<=3;a+=1.5)ze(.05,.06,e-un,sd,a,2.84,(e+un)/2);let r=tt(14864290,.8);ze(Ot,.32,.1,r,0,wi-.02,-at/2);for(let a of[-1,1])ze(.1,.26,Ud,r,a*Ot/2,wi-.02,Bd);G_()}var Am=new Xh(X,wi),Yr={scene:X,box:ze,cyl:rn,label:jl,mat:tt,solids:$n,CT:ue,TOP:Ut,W:Ot,D:at,COV:un,WALL_H:wi,tables:ui,carafes:_r,state:u,toileCiree:I2,devantComptoir:L2,washBasin:j_,rinseBasin:Z_,savon:Vd,bins:Vi,murets:F_,poteaux:z_,tableEau:Y_,lumieres:Am};function Rm(n){if(u.up[n]=!0,Kv(n,Yr),n==="porcelaine"&&(Sn=Math.min(N0,Sn+4),Bt()),n==="evier"&&([Mn,os].forEach(e=>{e.userData.eau.sale.value=0}),oe.push({obj:Yr.evier,label:()=>`Poser \xE0 tremper (${u.carrying.userData.pile})`,action:()=>{let e=ti();Zd(e.userData.pile)},canUse:()=>{var e;return((e=u.carrying)==null?void 0:e.userData.kind)==="dirty"}},{obj:Yr.evier,label:()=>`Laver la vaisselle (${u.trempe})`,action:()=>{So.visible=!1,Ri.start()},canUse:()=>!u.carrying&&u.trempe>0})),n==="assiettes"&&(Sn=Math.min(N0,Sn+4),Bt()),n==="peinture"&&O_.forEach(e=>{e.material=R2}),n==="carreaux"&&w2.forEach((e,t)=>{e.material=rA(t===1)}),n==="vitres"&&(o0(Yr),oA()),n==="ventilo"){ur=new Ve;let e=new re(new cn(.02,.02,.5,8),tt(14540253));e.position.y=-.25,ur.add(e);let t=new Ve;t.position.y=-.5,ur.add(t);for(let i=0;i<4;i++){let s=ot("Pale",[.56,.04,.13,-.02],tt(16118506,.5));s.position.x=.3;let r=new Ve;r.rotation.y=i*Math.PI/2,r.add(s),t.add(r)}ur.userData.hub=t,ur.position.set(0,wi,-2.6),X.add(ur)}if(n==="tele"){{let t=ot("Tele",[.98,.6,.06,0],mn(789775,.25));t.position.set(-.1,1.74,-at/2+.12),X.add(t)}Hl=document.createElement("canvas"),Hl.width=256,Hl.height=144,$l=new Kn(Hl),$l.colorSpace=qt;let e=new re(new Gn(.86,.49),new vi({map:$l}));e.position.set(-.1,2.05,-at/2+.158),X.add(e),qy(0)}if(n==="glaciere"&&(Gs.visible=cm.visible=!0,$n.push({x0:Gs.position.x-.225,x1:Gs.position.x+.225,z0:Gs.position.z-.17,z1:Gs.position.z+.17}),u.waterSachets=20,Wn.find(e=>e.name==="Eau")||(Wn.push({name:"Eau",label:"Eau en sachet",sub:"Paquet de 20 sachets",img:"eau",price:500,unit:"paquet",step:1,max:3}),rs.Eau=1,Rt.Eau=0)),n==="bidons"){let e=new Ve;X.add(e);for(let t=0;t<6;t++){let i=ot("Bouteille",[.068,.2,.068,0],Ll),s=ot("Bouteille",[.03,.026,.03,0],mn(2060213,.4));i.position.set(ue.x+1.92+t%3*.12,.45,ue.z+.09+Math.floor(t/3)*.11),s.position.copy(i.position).add(new L(0,.186,0)),e.add(i,s)}oe.push({obj:e,label:()=>`Bidon d'eau +1 (${u.bottles})`,action:()=>{u.bottles--,u.carrying.userData.bottle=(u.carrying.userData.bottle||0)+1,Ai(u.carrying)},canUse:()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet")&&u.bottles>0&&(u.carrying.userData.bottle||0)<2}),u.bottles=12,Wn.find(t=>t.name==="Bidons")||(Wn.push({name:"Bidons",label:"Bidons d'eau",sub:"Pack de 12",img:"bidon",price:900,unit:"pack",step:1,max:2}),rs.Bidons=1,Rt.Bidons=0)}if(n==="distrib"){let e=Ze(ze(.33,.98,.32,mn(15659248,.3),-3.24,0,-2.3,{solid:!0}),"Fontaine");e.rotation.y=Math.PI/2;{let t=ot("Bonbonne",[.27,.4,.27,0],new Fe({color:5940956,transparent:!0,opacity:.55,roughness:.08}));t.rotation.x=Math.PI,t.position.set(-3.24,1.36,-2.3),X.add(t)}oe.push({obj:e,label:()=>"Remplir la carafe (eau fra\xEEche)",action:()=>{u.carrying.userData.level=1,mc(u.carrying),le("Carafe pleine d'eau fra\xEEche \u2744\uFE0F\u{1F4A7}")},canUse:()=>u.carrying&&u.carrying.userData.kind==="carafe"&&u.carrying.userData.level<.99})}if(n==="congel"){{let e=ze(.98,.89,.63,tt(15856886,.3),-1.9,0,3.55,{solid:!0});Ze(e,"Congel"),e.rotation.y=Math.PI}ze(.06,.06,.01,2273354,-1.55,.7,3.245)}if(n==="clim"&&Ze(ze(.95,.31,.24,tt(16250869,.35),1.4,2,-at/2+.19),"Clim"),n==="table3"){let e=ui[2];e.enabled=!0,e.parts.forEach(t=>{t.visible=!0}),$n.push({x0:e.x-.6,x1:e.x+.6,z0:-3.15,z1:-2.45},{x0:e.x-.6,x1:e.x+.6,z0:-2.29,z1:-2.01},{x0:e.x-.6,x1:e.x+.6,z0:-3.64,z1:-3.36})}if(n==="tables"&&ui.forEach(e=>{e.mesh.material=tt(3112912,.4),e.parts[1].material=e.parts[2].material=tt(15263976,.4)}),n==="lavabo"&&(Ze(ze(.2,.8,.2,tt(16053488,.2),-1,0,3.6,{solid:!0}),"Lavabo_Pied"),Ze(rn(.25,.18,.15,new Fe({color:16316660,roughness:.15,side:yt}),-1,.78,3.6),"Lavabo"),ze(.05,.25,.05,11579568,-1,.94,3.42)),n==="machine"){let e=ot("Machine",[.34,.3,.25,0],$h);e.position.set(-2.93,.85,2.7),e.rotation.y=.35,X.add(e),nm=e}if(n==="oeufs"){ze(.45,.85,.45,9067058,ue.x+2.05,0,ue.z-.55,{solid:!0}),M_=rn(.17,.13,.1,16118506,ue.x+2.05,.85,ue.z-.55);for(let e=0;e<6;e++){let t=new re(new Ki(.035,10,8),tt(15983555));t.scale.y=1.3,t.position.set(ue.x+2+e%3*.05,.98,ue.z-.59+Math.floor(e/3)*.07),X.add(t)}u.eggs=15,oe.push({obj:M_,label:()=>`\u0152uf +1 (${u.eggs} restants)`,action:()=>{u.eggs--,u.carrying.userData.egg=(u.carrying.userData.egg||0)+1,Ai(u.carrying)},canUse:()=>ni()&&u.eggs>0&&(u.carrying.userData.egg||0)<2}),Wn.find(e=>e.name==="\u0152ufs")||(Wn.push({name:"\u0152ufs",label:"\u0152ufs",sub:"Demi-plaquette de 15",img:"oeufs",price:1200,unit:"plaq.",step:1,max:2}),rs.\u0152ufs=1,Rt.\u0152ufs=0)}if(n==="enseigne"){let e=$r=jl(xd(Ts),3.2,.9,0,lc,oc+.015,0,H_);e.material.emissive=new Re(16774368),e.material.emissiveIntensity=.55,e.material.emissiveMap=e.material.map,G_()}}var M_=null,nm=null;function lA(n){if(ur&&(ur.userData.hub.rotation.y+=n*9),Yr.enceinte&&u.open){let e=1+Math.max(0,Math.sin(performance.now()/1e3*11.5))*.03;Yr.enceinte.scale.setScalar(e)}$l&&(id+=n,Math.floor(id*12)!==Math.floor((id-n)*12)&&qy(id))}function $y(n){let e=to.find(t=>t.id===n);if(!(u.up[n]||u.epargne<e.price||e.needs&&!u.up[e.needs]||u.level<(e.lvl||1))){u.epargne-=e.price,Rm(n),it("level"),le(`\u{1F6E0}\uFE0F ${e.name} : ${be("AMELIORATION")}`,3);{let t=Yr[n];t!=null&&t.isObject3D&&Q0.setFromObject(t).getSize(Bw).length()<3.2&&!Q0.isEmpty()&&kl.push({o:t,t:0})}Ct(),Kt()}}function cA(n){return{Eau:`${u.waterSachets} sachets`,Bidons:`${u.bottles} bidons`,\u0152ufs:`${u.eggs||0} \u0153ufs`,Cubes:`${u.cubes} cubes`,Mayo:`${u.mayoSachets} sachets`,Gaz:`${Math.round(u.gas/tc*100)} % bouteille`,Thon:hc("Thon",fo("Thon"))}[n]??`${+fo(n).toFixed(2)} ${$d[n]||"kg"}`}function fo(n){if(n in u.kg)return u.kg[n];let e=uc,t=0,i=0;for(let s of Object.values(Un))for(let r of s.items)r&&r.userData.name===n&&(t+=r.userData.qty||e[n],i++);return t+=Math.max(0,(u.stock[n]||0)-i)*e[n],t}function io(n){let e=Math.max(12,u.hier||20),t={Thon:(fo("Thon")*Ql+Rn+an.length+kt.reduce((i,s)=>i+s.length,0))/e,Atti\u00E9k\u00E9:u.kg.Atti\u00E9k\u00E9/(e*wd*2.4),Huile:(u.kg.Huile+u.potOil)/(e*(Wl/2+K0)),Gaz:u.gas/(e*lo/2),Cubes:u.cubes/(e*.45),Mayo:u.mayoSachets/(e*.25)}[n]??(u.garnis+u.kg[n]/ec[n])/(e*.75);return t<.35?'<i class="mal">\xE0 racheter</i>':t<.8?"<i>pas toute la journ\xE9e</i>":t<1.6?"<i>1 jour</i>":"<i>2 jours</i>"}function uA(){let n=(i,s,r,a)=>`<div class="row${a?" neg":""}"><span><img src="assets/${i}.webp" alt="">${s}</span><b>${r}</b></div>`,e=fo("Thon"),t=(i,s,r)=>n(`market/${r}`,i,`${io(i)}${+fo(i).toFixed(2)} kg`,fo(i)<s);return`<div class="acc"><div class="col"><div class="sub">R\xE9serve</div>
    ${n("market/thon","Thon",`${io("Thon")}${e||!Rn?hc("Thon",e):""}${Rn?`${e?", ":""}${Rn} morceaux`:""}`,e===0&&Rn===0)}${t("Atti\xE9k\xE9",.5,"attieke")}${t("Oignons",.2,"oignon")}${t("Tomates",.2,"tomate")}${t("Piment",.05,"piment")}
    ${n("market/huile","Huile",`${io("Huile")}${+u.kg.Huile.toFixed(1)} L, faitout ${Math.round(u.potOil/ls*100)} %`,u.kg.Huile<.3)}${n("market/gaz","Gaz",`${io("Gaz")}${Math.round(u.gas/tc*100)} %`,u.gas<1)}
    ${n("ui/cube_box","Cubes",`${io("Cubes")}${u.cubes}`,u.cubes<4)}${n("ui/mayo_pile","Mayonnaise",`${io("Mayo")}${u.mayoSachets}`,u.mayoSachets<3)}
    ${u.up.glaciere?n("market/eau","Sachets d'eau",u.waterSachets,u.waterSachets<5):""}${u.up.bidons?n("market/bidon","Bidons d'eau",u.bottles,u.bottles<3):""}${u.up.oeufs?n("market/oeufs","\u0152ufs bouillis",u.eggs||0,(u.eggs||0)<5):""}
    </div><div class="col"><div class="sub">Au comptoir</div>
    ${An.map((i,s)=>n("ui/fish",`Bac de ${i} F`,`${kt[s].length} morceaux`,kt[s].length===0)).join("")}
    ${n("ui/fish","Dans la passoire",`${an.length} morceaux`)}${n("market/oignon","Bol oignon-tomate",`${u.garnis} parts`,u.garnis<2)}
    ${n("shop/assiettes","Assiettes propres",`${Sn} / ${U0()}`,Sn<2)}${n("market/savon","Vaisselle \xE0 laver",u.trempe,u.trempe>5)}
    ${n("market/balai","Poubelle",`${u.ordures*10} %`,u.ordures>=8)}${n("market/seau","Barriques d'eau",go.map(i=>`${Math.round(i.userData.level*100)} %`).join(" et "),go.some(i=>i.userData.level<.2))}</div></div>`}function hA(){let n=Oe.filtre||"dispo",e=Object.keys(u.up).length,t=s=>u.level<s.lvl||s.needs&&!u.up[s.needs],i=to.filter(s=>n==="pose"?u.up[s.id]:n==="bientot"?!u.up[s.id]&&t(s):!u.up[s.id]&&!t(s));return`<div class="outils"><div class="filtres">${[["dispo","\xC0 acheter"],["bientot","Plus tard"],["pose","Install\xE9"]].map(([s,r])=>`<button class="${n===s?"on":""}" data-filtre="${s}">${r}</button>`).join("")}</div><span class="r">Pay\xE9 avec l'\xE9pargne \xB7 <b>${e}/${to.length}</b></span></div>
    <div class="liste">${i.map(s=>`<div class="art ${n==="bientot"?"ferme":""}"><img src="assets/shop/${s.id}.webp" alt=""><div><h4>${s.name}</h4><p>${s.desc}</p><div class="px">${Mt(s.price)}</div></div>
      <div class="dr">${u.up[s.id]?'<span class="fait">Install\xE9</span>':u.level<s.lvl?`<span class="ver">Niveau ${s.lvl}</span>`:t(s)?`<span class="ver">Apr\xE8s :<br>${to.find(r=>r.id===s.needs).name}</span>`:`<button class="add" data-shop="${s.id}" ${u.epargne<s.price?"disabled":""}>${u.epargne<s.price?`Manque ${Mt(s.price-u.epargne)}`:"Acheter"}</button>`}</div></div>`).join("")||`<div class="art"><i></i><div><h4>${n==="pose"?"Rien d'install\xE9 pour l'instant":"Tout est achet\xE9 \xE0 ce niveau"}</h4><p>${n==="pose"?"Mets de l'argent dans l'\xE9pargne le soir, puis ach\xE8te ici.":"De nouveaux articles arrivent au prochain niveau."}</p></div></div>`}</div>`}function dA(n,e,t){n.mode="wavePay",n.waitPlate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0);let i=Math.random()<.2,s={c:n,amount:n.order.total,from:Qt(jw),arriveIn:i?1/0:2+Math.random()*6,arrived:!1,cheat:i,reply:t};Hi.push(s),n.bubble.innerHTML=`<div class="ord"><span class="wv">Wave</span><b>${Mt(s.amount)}</b></div><div class="pat"><i></i></div>`,hi(n.body,be("WAVE_ENVOIE",{prix:s.amount}),3),Kt()}function fA(n){for(let e of Hi)e.arrived||(e.arriveIn-=n,e.arriveIn<=0&&(e.arrived=!0,u.waveIn+=e.amount,u.money+=e.amount,u.recette+=e.amount,u.waveLog.push({from:e.from,amount:e.amount,time:em()}),le(`\u{1F4F2} Wave : +${Mt(e.amount)} de ${e.from}`),it("wave"),Ct(),Kt()));mr>0&&(mr-=n,mr<=0&&(rb(pd)==="here"&&le("\u{1F6FA} Ta commande est sur le pousse-pousse !"),Kt()))}function pA(n){let e=Hi.splice(n,1)[0];return u.served++,e}function mA(n){let e=pA(n);e.arrived?le(e.reply):(u.lostWave+=e.amount,setTimeout(()=>le(`\u{1F98A} Le Wave de ${e.from} (${Mt(e.amount)}) n'est jamais arriv\xE9\u2026 tu t'es fait avoir !`,3.5),6e3)),Td(e.c,e.c.waitPlate),Kt()}function gA(n){let e=Hi[n];if(!e.cheat){le(`\xAB ${be("WAVE_RESEAU_LENT")} \xBB`);return}Hi.splice(n,1),Math.random()<.6?(u.money+=e.amount,u.recette+=e.amount,u.cash+=e.amount,u.served++,le(`\xAB ${be("WAVE_PRIS_LA_MAIN")} \xBB +${Mt(e.amount)} en esp\xE8ces \u{1F605}`,3),Td(e.c,e.c.waitPlate)):(u.lostWave+=e.amount,le(`${be("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),Td(e.c,e.c.waitPlate)),Ct(),Kt()}var im=!1;function xA(n){fA(n),u.dayStarted&&!u.open&&pt.length===0&&!im&&(im=!0,le("\u{1F319} Journ\xE9e finie ! Sors ton t\xE9l\xE9phone \u2192 Comptes \u{1F4CA}",4),Oe.open&&Oe.app==="accounts"&&Kt())}function vA(){u.money-=Oe.salary+Oe.epAmt+Oe.payAmt,u.epargne+=Oe.epAmt,u.poche+=Oe.payAmt,u.money<0&&(u.epargne=Math.max(0,u.epargne+u.money),u.money=0),u.day++,u.min=cr,u.ticket=0,u.day<=10&&ks(`jour-${u.day}`,`Jour ${u.day} atteint`);let n=ey();n&&(u.level++,u.epargne+=l0(u.level)),u.hier=u.served,u.recette=0,u.served=0,u.angry=0,u.complaints=0,u.stolenFish=0,u.stolenCubes=0,u.caught=0,u.critiqueVue=!1,u.cash=0,u.waveIn=0,u.lostWave=0,u.waveLog=[],u.dayStarted=!1,im=!1,yr(),Ct(),ci.target&&Math.random()<.6&&(ci.target=0,ci.timer=100);let e=Uy();Fm(),_A(n),e&&setTimeout(()=>le(e,4),5200),n||setTimeout(()=>le(`${be("OBJECTIF_RATE")}`,5),2600)}function _A(n){let e=ae("nuit");e.innerHTML=`<div><small>Jour</small><b>${u.day}</b><i>${no(cr)}</i></div>`,e.classList.add("on"),ae("heure").textContent=no(u.min),ae("jourBarre").style.width="0%",se.x=1.6,se.z=3.2,se.yaw=Math.PI,se.pitch=0,setTimeout(()=>{e.classList.remove("on"),n&&yA()},1900)}function yA(){let n=t_[u.level]||[],e=to.filter(i=>i.lvl===u.level).length,t=ae("fete");t.innerHTML=`<div class="fc"><div class="fn"><span>Niveau</span><b>${u.level}</b></div><div class="ft"><small>Ton nouveau titre</small><h2>${fm()}</h2><p>\xAB ${be("NIVEAU_GAGNE")} \xBB</p>
    <div class="fl">${n.map(i=>`<div><img src="assets/${i.img}.webp" alt=""><b>${i.t}</b><small>${i.d}</small></div>`).join("")}</div>
    <div class="fb"><span>Le quartier cotise : <b>+${Mt(l0(u.level))}</b> d'\xE9pargne${e?` \xB7 ${e} article${e>1?"s":""} de plus \xE0 la Boutique`:""}</span><button data-ok>Au travail</button></div></div></div>`,t.classList.add("on"),it("fete"),Xy(),t.querySelector("[data-ok]").addEventListener("pointerdown",i=>{i.stopPropagation(),it("tap"),t.classList.remove("on"),Fm()})}function Xy(n=46){let e=ae("fete");for(let t=0;t<n;t++){let i=document.createElement("u");i.style.cssText=`left:${Math.random()*100}%;background:${["#e8edf0","#2f8f4e","#d8a31c","#c0392b","#2f7fb8"][t%5]};animation-delay:${Math.random()*.9}s;animation-duration:${1.9+Math.random()*1.6}s`,e.appendChild(i)}}setInterval(()=>{Oe.open&&Oe.app==="wave"&&Kt()},1e3);var di=7.4,As=7.8,yo=12.8,bo=14.6;function Cm(n,e,t,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Kn(r);return a.wrapS=a.wrapT=Cr,a.repeat.set(i,s),a.colorSpace=qt,a}var Pm=(n,e,t,i,s,r=3)=>{for(let a=0;a<i;a++)n.fillStyle=s[a%s.length],n.fillRect(Math.random()*e,Math.random()*t,r,r)},Im=Cm(256,256,(n,e,t)=>{n.fillStyle="#b0623a",n.fillRect(0,0,e,t),Pm(n,e,t,2500,["#9a5030","#c27248","#8a4a2a","#d08a5a"],3)},12,2),bA=Cm(512,256,(n,e,t)=>{n.fillStyle="#4a4744",n.fillRect(0,0,e,t),Pm(n,e,t,6e3,["#3e3b39","#57534f","#35322f"],2);for(let i=0;i<7;i++)n.fillStyle="rgba(30,28,26,.55)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,8+Math.random()*22,5+Math.random()*12,Math.random()*3,0,7),n.fill();for(let i=0;i<5;i++)n.fillStyle="rgba(176,98,58,.5)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()<.5?6:t-6,30,10,0,0,7),n.fill();n.fillStyle="rgba(235,225,200,.75)";for(let i=10;i<e;i+=64)n.fillRect(i,t/2-3,34,6)},6,1);function Qd(n,e,t,i,s,r=0){let a=new re(new Gn(n,e),t);return a.rotation.x=-Math.PI/2,a.position.set(i,r,s),a.receiveShadow=!0,X.add(a),a}var Ro=200,Yy=[];function ef(n,e,t,i){let s=n.clone();s.repeat.set(e,t),s.needsUpdate=!0;let r=new Fe({map:s,roughness:i});return Yy.push(r),r}Qd(Ro,di-at/2+.2,ef(Im,30,1),0,(at/2-.2+di)/2,-.01);Qd(Ro,yo-As,ef(bA,15,1),0,(As+yo)/2,.005);Qd(Ro,bo-yo+1,ef(Im,30,1),0,(yo+bo+1)/2,-.01);Qd(Ro,at+20,ef(Im,30,4),0,at/2-.2-(at+20)/2,-.03);ze(Ro,.02,As-di,2762274,0,-.05,(di+As)/2);for(let n of[di,As])ze(Ro,.1,.06,9077880,0,-.04,n);ze(2.2,.06,As-di+.1,10130570,.4,0,(di+As)/2);ze(1.6,.06,As-di+.1,10130570,-9,0,(di+As)/2);var MA=Al(4160053),SA=Al(6065978);function jy(n,e,t,i,s){let r=Ja(n,{feuilles:s,tronc:Cv});r.position.set(e,0,t),r.scale.setScalar(i),r.rotation.y=e*2.3,X.add(r)}function Lm(n,e,t=1){if(At("Manguier"))return jy("Manguier",n,e,t,MA);rn(.14*t,.2*t,2.2*t,5913122,n,0,e,{solid:Math.abs(n)<8&&e<di});let i=tt(3107370,.9),s=tt(4030256,.9);[[0,2.7,0,1.3],[.8,2.4,.3,.9],[-.7,2.5,-.2,1],[.2,3.3,-.4,.9],[-.3,2.3,.7,.8]].forEach(([r,a,o,l],c)=>{let h=new re(new Lr(l*t,1),c%2?i:s);h.position.set(n+r*t,a*t,e+o*t),h.castShadow=!0,X.add(h)})}function Dm(n,e,t=1){if(At("Badamier"))return jy("Badamier",n,e,t,SA);let i=tt(8020032,.9);for(let a=0;a<7;a++){let o=new re(new cn(.11*t,.14*t,.75*t,8),i);o.position.set(n+Math.sin(a*.25)*.25*t,(.37+a*.72)*t,e),o.rotation.z=-.06*a,o.castShadow=!0,X.add(o)}let s=new L(n+.45*t,5.2*t,e),r=new Fe({color:4164146,side:yt,roughness:.9});for(let a=0;a<8;a++){let o=new re(new Gn(.5*t,2.4*t),r);o.geometry.translate(0,1.2*t,0),o.position.copy(s),o.rotation.set(0,a/8*Math.PI*2,1.15+Math.sin(a)*.15,"YXZ"),o.castShadow=!0,X.add(o)}}Lm(-6.2,5,1.1);Lm(8.5,13.8,1.3);Lm(-14,14,1.2);Dm(8.6,6.6);Dm(-11,4.9,.95);Dm(16,6.2,1.05);var Pd=[];for(let n=-84;n<=84;n+=8)Pd.push(n);for(let n of Pd)ze(.16,6.5,.16,6965802,n,0,di-.25),ze(1.4,.1,.1,5913120,n,6.1,di-.25);var EA=new Ir({color:1710618});for(let n of[-.6,0,.6]){let e=[];for(let t=0;t<Pd.length-1;t++)for(let i=0;i<=1;i+=.1)e.push(new L(Pd[t]+i*8+n*0,6.15-Math.sin(i*Math.PI)*.45,di-.25+n));X.add(new Ua(new tn().setFromPoints(e),EA))}var E0={},S_={},Nm=n=>S_[n]||(S_[n]=Ce({color:n,roughness:.96},`float a = nn(vB*1.6), b = nn(vB*11.0), f = nn(vB*46.0), g = nn(vec3((vB.x+vB.z)*7.0, vB.y*0.45, (vB.x-vB.z)*7.0)), p = nn(vB*0.95+4.0);
  vec3 c = diffuseColor.rgb*(0.74+0.26*a+0.10*b+0.10*f); c = mix(c, vec3(0.27,0.26,0.24)*(0.75+0.4*b), 0.75*smoothstep(0.635,0.665,p+0.05*b)); c *= 1.0-0.38*smoothstep(0.52,0.80,g); c *= 1.0-0.5*smoothstep(0.012,0.0,abs(nn(vB*2.3+9.0)-0.5))*step(0.5,a); diffuseColor.rgb = c;`));function Zy(n,e,t={}){if(E0[n])return E0[n];let i=E0[n]=new Fe({color:e,roughness:.9,...t});return V_.load(n,s=>{s.colorSpace=qt,i.map=s,i.color.set(16777215),i.needsUpdate=!0}),i}function gc(n,e,t,i,s,r,a,o){let l=e-n,c=l*i,h=new re(new Gn(l,c),Zy(r,a,{alphaTest:.5,side:yt}));h.position.set((n+e)/2,c/2,t+.01),h.receiveShadow=!0,X.add(h);let p=o??c*.8,d=new re(new ut(l-.1,p,s),Nm(a));d.position.set((n+e)/2,p/2,t-s/2),d.castShadow=d.receiveShadow=!0,X.add(d),$n.push({x0:n,x1:e,z0:t-s,z1:t})}gc(-8.3,-3.7,at/2,.714,.3,"assets/street/voisin_0.webp",10132104,2.5);gc(-15,-8.6,at/2-.6,.602,6,"assets/street/voisin_2.webp",13154456,2.6);gc(3.7,11.5,at/2-.4,.924,7,"assets/street/voisin_1.webp",13154456,6.6);gc(11.9,18,at/2,.775,.3,"assets/street/voisin_3.webp",15259808,2.6);for(let[n,e]of[[-8.7,-8.2],[-3.8,-3.5],[3.5,3.8],[11.4,12]])ze(e-n,2.6,.3,Nm(11049604),(n+e)/2,0,at/2-.55,{solid:!0});{let n=[[4.6,.714,.3,2.5,10132104,0],[6.4,.602,6,2.6,13154456,2],[7.8,.924,7,6.6,13154456,1],[6.1,.775,.3,2.6,15259808,3]],e=(t,i,s)=>{for(;Math.abs(t)<88;){let[r,a,o,l,c,h]=n[s++%4];gc(i>0?t:t-r,i>0?t+r:t,at/2,a,o,`assets/street/voisin_${h}.webp`,c,l),t+=i*r}};e(-15,-1,2),e(18,1,1)}ze(.2,2.6,at/2-un,Nm(11049604),-Ot/2-.2,0,(un+at/2)/2);{let n=Cm(256,256,(o,l,c)=>{o.fillStyle="#d6cbb8",o.fillRect(0,0,l,c),Pm(o,l,c,1800,["#cabda6","#ddd3c2","#bfb19a"],4);for(let h=0;h<3;h++)for(let p=0;p<3;p++){let d=18+p*82,x=16+h*82;o.fillStyle="#8d8069",o.fillRect(d-4,x-4,58,54),o.fillStyle="#39424a",o.fillRect(d,x,50,46),o.strokeStyle="#a89a80",o.lineWidth=3;for(let m=1;m<5;m++)o.beginPath(),o.moveTo(d+m*10,x),o.lineTo(d+m*10,x+46),o.stroke();o.fillStyle="rgba(70,55,40,.25)",o.fillRect(d+6,x+50,8,24)}}),e=[15259832,14198920,13160640,15255704,12109004,14207160].map(o=>new Re(o)),t=[[-5,-1,4.6,3.2],[bo+3.2,1,5.6,3.2],[bo+9,1,8,4],[-11,-1,7.5,4]],i=30,s=new _i(new ut(1,1,1),new Fe({map:n,roughness:.95}),i*t.length),r=new ct,a=0;t.forEach(([o,l,c,h],p)=>{for(let d=0;d<i;d++){let x=c+(d*7+p*5)%5/4*h;r.makeScale(6.4,x,5).setPosition(-i*3.1+d*6.2+3.1,x/2-.05,o+l*2.5),s.setMatrixAt(a,r),s.setColorAt(a++,e[(d*5+p)%e.length])}}),s.frustumCulled=!1,s.receiveShadow=!0,X.add(s)}{let e=yo+.9;ze(1.1,.75,.6,9067058,-3.5,0,e),Dl(X,-3.5+.4,e,"0.62,0.08,0.06","0.82,0.78,0.68");for(let i=0;i<5;i++)rn(.09,.07,.08,[13777450,3116858,15909424][i%3],-3.5-.4+i*.2,.75,e);let t=cs(Qn.vendeuse);t.position.set(-3.5,0,e+.55),t.rotation.y=Math.PI,X.add(t)}var E_=[{w:6,h:4.2,c:14711370},{w:5,h:3.4,c:5939400},{w:7,h:5.5,c:15782e3},{w:5,h:3.6,c:8044666},{w:6,h:4,c:14196928},{w:6,h:3.4,c:15261904},{w:5,h:4.6,c:13134410},{w:7,h:3.8,c:6992040}];{let n=-88;for(let e=0;n<88;e++){let t=E_[e%E_.length],i=tt(t.c),s=Zy(`assets/street/facade_${e%4}.webp`,t.c),r=new re(new ut(t.w,t.h,3),[i,i,tt(9079434),i,i,s]);r.position.set(n+t.w/2,t.h/2,bo+1.5),r.receiveShadow=!0,X.add(r);let a=ze(t.w,.06,1.2,9080724,n+t.w/2,t.h-.6,bo-.1);a.rotation.x=-.15,n+=t.w}}var md=[];function Jy(n){let e=new Ve,t=(i,s,r=.32)=>{let a=new re(new cn(r,r,.22,14),tt(1447446));a.rotation.x=Math.PI/2,a.position.set(i,r,s),e.add(a)};if(At("Citadine")){let i=n==="moto"?Pv(Qt([12595242,1842208,2773152])):n==="taxi"?Rl("Citadine",15754266):n==="gbaka"?Rl("Gbaka",15921902,Qt([2062922,14196768,2777008])):n==="suv"?Rl("SUV",Qt([1382171,15330028,5922920,3804948])):Rl("Citadine",Qt([15909424,3108816,13225684,9051940]));if(n==="taxi"){let s=new re(new ut(.2,.13,.5),tt(16777215));s.position.set(-.4,1.57,0),i.add(s)}if(n==="moto"){let s=cs(Qn.motard);s.userData.sit=!0,s.position.set(-.32,.03,0),s.rotation.y=Math.PI/2,i.add(s)}return e.add(i),e.userData.roues=i.userData.roues,X.add(e),e}if(n==="moto"){let i=new re(new ut(1.5,.35,.3),tt(Qt([12595242,2236962,2773152])));i.position.y=.65,e.add(i),t(-.6,0,.3),t(.6,0,.3);let s=cs(Qn.motard);s.userData.sit=!0,s.scale.setScalar(.95),s.position.set(-.1,-.15,0),s.rotation.y=Math.PI/2,e.add(s)}else{let i=n==="gbaka"?4.6:3.9,s=n==="gbaka"?1.9:1.05,r={taxi:15895066,woro:Qt([3108816,3119690,15909424]),gbaka:3115594}[n],a=new re(new ut(i,s*.55,1.7),tt(r,.5));a.position.y=.35+s*.27,e.add(a);let o=new re(new ut(n==="gbaka"?i*.95:i*.55,s*.45,1.6),[tt(2503226,.2),tt(2503226,.2),tt(r,.5),tt(r,.5),tt(2503226,.2),tt(2503226,.2)]);if(o.position.set(n==="gbaka"?0:-.15,.35+s*.77,0),e.add(o),n==="gbaka"){let l=new re(new ut(i,.18,1.72),tt(15909424));l.position.y=.35+s*.5,e.add(l)}if(n==="taxi"){let l=new re(new ut(.4,.15,.25),tt(16777215));l.position.set(-.15,.35+s+.08,0),e.add(l)}t(-i*.32,.8),t(i*.32,.8),t(-i*.32,-.8),t(i*.32,-.8)}return e.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),X.add(e),e}function TA(n){let e=Qt(["taxi","taxi","woro","woro","suv","gbaka","moto","moto"]),t=Jy(e),i=n<0?As+1.4:yo-1.3;t.position.set(n>0?-84:84,0,i),t.rotation.y=n>0?0:Math.PI,md.push({g:t,dir:n,lane:i,speed:(e==="moto"?9:e==="gbaka"?6:7.5)+Math.random()*2,honk:Math.random()<.25})}var T0=[1,4],gr=Qv({scene:X,state:u,player:se,solids:$n,makeVehicle:Jy,makeBody:cs,mainDe:Ed,papoter:zi,line:be,vapeur:Jd,sfx:n=>it(n),pluie:()=>ci.rain,pres:(n,e,t)=>Math.hypot(se.x-n,se.z-e)<t,affluence:()=>c0(u.min)});[[-14,13.2],[6.5,13.2],[27,13.2],[-34,13.2]].forEach(([n,e])=>Am.lampadaire(n,e));function wA(n){var e;gr.update(n,performance.now()/1e3);for(let t=0;t<2;t++)T0[t]-=n*(1-.45*Qh(u.min)),T0[t]<=0&&(TA(t?-1:1),T0[t]=4+Math.random()*9);for(let t of[...md]){t.g.position.x+=t.dir*t.speed*n;{let i=t.lane+(t.dir<0?gr.decale(t.g.position.x):gr.decale(t.g.position.x)*.35),s=(i-t.g.position.z)*Math.min(1,n*1.6);t.g.position.z+=s}(e=t.g.userData.roues)==null||e.forEach(i=>{i.rotation.z-=t.speed*n/.34}),t.honk&&Math.abs(t.g.position.x)<6&&(t.honk=!1,it("honk")),Math.abs(t.g.position.x)>85&&(X.remove(t.g),md.splice(md.indexOf(t),1))}}var yn={clear:{top:new Re(4163272),hor:new Re(14475224),cloud:new Re(16777215),sun:2.2,hemi:1.1,cover:.42},soir:{top:new Re(4874126),hor:new Re(15770728),cloud:new Re(16168330)},nuit:{top:new Re(461592),hor:new Re(1778227),cloud:new Re(2304570),sun:.1,hemi:.3},nuitPluie:new Re(1317412),rain:{top:new Re(5002847),hor:new Re(10002854),cloud:new Re(7239550),sun:.35,hemi:.95,cover:.95}},Ky=new Ui({side:Ln,depthWrite:!1,fog:!1,uniforms:{top:{value:yn.clear.top.clone()},hor:{value:yn.clear.hor.clone()},cloud:{value:yn.clear.cloud.clone()},cover:{value:.42},nuit:{value:0},time:{value:0},sunDir:{value:Es.position.clone().normalize()},sunI:{value:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`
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
    }`}),tf=new re(new Ki(100,24,16),Ky);tf.frustumCulled=!1;tf.renderOrder=10;X.add(tf);var ci={rain:0,target:0,wet:0,timer:60+Math.random()*120,mud:0,mudTimer:5,walk:0,warned:!1};function Qy(n){ci.target=n?1:0,ci.timer=n?45+Math.random()*60:120+Math.random()*180,n&&(le(`\u{1F327}\uFE0F \xAB ${be("PLUIE_VENDEUR")} \xBB \u{1F9F9}`,4),pt.some(e=>e.mode==="wait")&&setTimeout(()=>{var e;return zi((e=pt.find(t=>t.mode==="wait"))==null?void 0:e.body,be("PLUIE"),3)},4200))}var Um=800,eb=new Float32Array(Um*6),tb=[];for(let n=0;n<Um;n++)tb.push({x:Math.random()*24-12,y:Math.random()*9,z:Math.random()*24-12,v:9+Math.random()*4});var Bm=new tn;Bm.setAttribute("position",new $t(eb,3));var nb=new Ir({color:14674416,transparent:!0,opacity:0,depthWrite:!1}),rc=new tl(Bm,nb);rc.frustumCulled=!1;rc.visible=!1;X.add(rc);var ib=new Fe({color:5063224,roughness:.06,metalness:.35,transparent:!0,opacity:0});[[-2.4,5.2,.7],[1.9,5.7,.55],[-5,6.4,.8],[5.2,5.4,.75],[-1,9.4,1.1],[4.5,11.2,1.3],[-7,10.6,1.2],[9,9.2,.9],[2.6,2.9,.35],[-1.7,3.3,.4]].forEach(([n,e,t])=>{let i=new re(new yi(t,20),ib);i.rotation.x=-Math.PI/2,i.scale.y=.6,i.position.set(n,.012,e),X.add(i)});var Om=(n,e)=>Math.abs(n)<Ot/2+.3&&e<(u.up.vitres?at/2+.05:u.up.bache?at/2+.15:un+.45)&&e>-at/2-.3,AA=Es.color.clone(),T_=new Re(16754533),w_=new Re(9414360),RA=gd.color.clone(),CA=new Set(["Thon","Atti\xE9k\xE9","Oignons","Tomates","Piment"]),PA=new Re(5919048),IA=new Re(5069356),LA=(n,e,t)=>Om(e,t)||u.up.bache&&(t<at/2+.3||Dt.has(n));function Id(n){let e=n.userData.mouille;n.traverse(t=>{!t.isMesh||t.material.transparent||(t.userData.sec||(t.userData.sec=t.material,t.material=t.material.clone(),t.material.onBeforeCompile=t.userData.sec.onBeforeCompile,t.material.customProgramCacheKey=t.userData.sec.customProgramCacheKey),t.material.color.copy(t.userData.sec.color).lerp(n.userData.gate?IA:PA,n.userData.gate?.8:e*.65),t.material.roughness=t.userData.sec.roughness*(1-e*.5))})}var DA=150,sm=.5,rd=0,w0=new L;function NA(n){if(rd-=n,nf.visible=!!u.up.bache&&ci.rain>.2&&Dt.size>0&&Gi.state!=="away",!(ci.rain<.35))for(let e of new Set([...Dt,...ws,u.carrying].filter(t=>t&&CA.has(t.userData.name)&&!t.userData.gate))){if(e.getWorldPosition(w0),LA(e,w0.x,w0.z))continue;let t=e.userData,i=t.mouille;t.mouille=Math.min(1,i+n*ci.rain/DA),Math.floor(i*12)!==Math.floor(t.mouille*12)&&Id(e),rd<=0&&(rd=35,le(`\u{1F327}\uFE0F ${be("PLUIE_SACS")}`,4),it("bad")),i<sm&&t.mouille>=sm&&(rd=35,le(`\u{1F327}\uFE0F ${t.name} : ${be("SAC_MOUILLE")}`,4),it("bad")),t.mouille>=1&&(t.gate=!0,Id(e),le(`\u{1F327}\uFE0F\u{1F922} ${t.name} : ${be("SAC_GATE")}`,4),it("bad"))}}var FP=new Re;function UA(n){let e=ci;e.timer-=n,e.timer<=0&&Qy(e.target===0&&Math.random()<.6),e.rain+=Math.sign(e.target-e.rain)*Math.min(Math.abs(e.target-e.rain),n/6),e.wet=Math.max(0,Math.min(1,e.wet+(e.rain>.5?n/15:-n/60)));let t=e.rain,i=Ky.uniforms;i.time.value+=n*(1+t*3);let s=Qh(u.min),r=i_(u.min);for(let c of["top","hor","cloud"])i[c].value.copy(yn.clear[c]).lerp(yn.soir[c],r).lerp(yn.rain[c],t).lerp(yn.nuit[c],s);t>0&&s>0&&i.top.value.lerp(yn.nuitPluie,t*s*.6),i.cover.value=yn.clear.cover+(yn.rain.cover-yn.clear.cover)*t,i.sunI.value=1-t,i.nuit.value=s,Xp.value=Math.max(s,t*.5);{let c=Math.max(0,Math.min(1,(u.min-360)/744)),h=Math.PI*c;Es.position.set(6+Math.cos(h)*9,3.2+Math.sin(h)*8.5,8),i.sunDir.value.set(Math.cos(h)*1.1,.1+Math.sin(h)*.95-s*.6,.75).normalize()}X.fog.color.copy(i.hor.value),X.background.copy(i.hor.value),X.fog.near=26-t*14,X.fog.far=78-t*20;let a=yn.clear.sun+(yn.rain.sun-yn.clear.sun)*t,o=yn.clear.hemi+(yn.rain.hemi-yn.clear.hemi)*t;if(Es.intensity=a*(1-.25*r)+(yn.nuit.sun-a*(1-.25*r))*s,Es.color.copy(AA).lerp(T_,r).lerp(w_,s),gd.intensity=o+(yn.nuit.hemi-o)*s,gd.color.copy(RA).lerp(T_,r*.35).lerp(w_,s*.8),Am.regler(s,t,u.open),ib.opacity=e.wet*.75,NA(n),Yy.forEach(c=>{c.roughness=1-e.wet*.45,c.color.setScalar(1-e.wet*.32)}),tf.position.copy(Je.position),rc.visible=t>.05,nb.opacity=t*.5,rc.visible){let c=Je.position.x,h=Je.position.z;for(let p=0;p<Um;p++){let d=tb[p];d.y-=d.v*n,d.y<0&&(d.y=8+Math.random(),d.x=Math.random()*24-12,d.z=Math.random()*24-12);let x=c+d.x,m=h+d.z,_=Om(x,m)&&d.y<3.1?-20:d.y;eb.set([x,_,m,x+.03,_+.32,m],p*6)}Bm.attributes.position.needsUpdate=!0}e.wet>.25&&(e.mudTimer-=n,e.mudTimer<=0&&(e.mudTimer=(u.up.vitres?26:u.up.bache?13:5)+Math.random()*4,ta(-2.4+Math.random()*4.8,2+Math.random()*1.8,!0)),se.z>at/2+.3&&(e.mud=4));let l=Math.hypot(se.x-(e.px??se.x),se.z-(e.pz??se.z));e.px=se.x,e.pz=se.z,e.mud>0&&se.z<at/2&&l<1&&(e.walk+=l,e.walk>1.1&&(e.walk=0,e.mud--,ta(se.x,se.z,!0)))}var Ld=[],Gi={state:"here",x:li.x,speed:1.9,wait:0},po=cs(Qn.pousseur);po.position.set(-1.95,0,0);po.rotation.y=Math.PI/2;Ti.add(po);var nf=ot("Bache",[1.45,.16,1.02,0],Ce({color:16777215,roughness:.4,side:yt},"diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.4*nn(vB*4.0));"));nf.position.y=1.12;nf.visible=!1;Ti.add(nf);function Dd(n){let e=$n.indexOf(H0);n&&e<0&&$n.push(H0),!n&&e>=0&&$n.splice(e,1)}function sb(){Gi.state="away",Gi.x=ty,Ti.visible=!1,Dd(!1)}function rb(n){let e=V2(n);return Gi.state==="here"&&Dt.size?(Xd(e),"here"):(Ld.push(e),"coming")}function BA(n){let e=Gi;if(e.state==="here")Dt.size?e.wait=0:(e.wait+=n,e.wait>1.5&&(e.state="leaving",e.wait=0,Dd(!1),le("\u{1F6FA} Tout est d\xE9charg\xE9, le pousse-pousse repart.")));else if(e.state==="leaving")po.rotation.y=-Math.PI/2,e.x-=e.speed*n,e.x<ty&&sb();else if(e.state==="away"&&Ld.length){e.state="arriving",Ti.visible=!0,po.rotation.y=Math.PI/2,e.x=-16,Xd(Ld.shift());for(let i of Dt)i.position.x+=e.x-li.x}else if(e.state==="arriving"){let i=Math.min(li.x,e.x+e.speed*1.6*n);if(Math.abs(se.z-li.z)<.95&&se.x>i-2.2&&se.x<i+1.3)return;for(let s of Dt)s.position.x+=i-e.x;e.x=i,e.x>=li.x&&(e.state="here",Dd(!0),le("\u{1F6FA} Le pousse-pousse a livr\xE9 dans la rue !"))}let t=e.state==="leaving"||e.state==="arriving";Ti.position.x=e.x,k0.forEach(i=>{i.userData.z?i.rotation.z=-e.x/.31:i.rotation.y=-e.x/.3}),po.userData.legs.forEach((i,s)=>{i.rotation.x=t?Math.sin(e.x*5+s*Math.PI)*.5:0})}var he={ctx:null,on:JSON.parse(localStorage.getItem("garbadrome-audio")||'{"sfx":true,"music":true}')};function A_(){if(he.ctx){Co();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let n=he.ctx=new(window.AudioContext||window.webkitAudioContext);he.master=n.createGain(),he.master.gain.value=.9,he.master.connect(n.destination),he.sfx=n.createGain(),he.sfx.gain.value=he.on.sfx?.6:0,he.sfx.connect(he.master),he.music=n.createGain(),he.music.gain.value=he.on.music?.16:0,he.music.connect(he.master);let e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;he.noise=e;let i=(s,r,a)=>{let o=n.createBufferSource();o.buffer=e,o.loop=!0;let l=n.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=n.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(he.sfx),o.start(),{g:c,f:l}};he.fry=i("highpass",2500,.7),he.rain=i("lowpass",1400,.4),he.crowd=i("bandpass",420,1.2),OA()}var R_=.42;function OA(){let n=he.piste=new Audio("assets/son/maquis.m4a");n.preload="auto",n.playsInline=!0,he.volMusique=R_,he.ctx.createMediaElementSource(n).connect(he.music),he.music.gain.value=0,he.music.gain.linearRampToValueAtTime(he.on.music?R_:0,he.ctx.currentTime+2),n.onended=()=>{he.souffle=!0,setTimeout(()=>{he.souffle=!1,Co()},4e3)},n.onerror=()=>{he.secours||(he.secours=!0,he.volMusique=.16,he.music.gain.cancelScheduledValues(0),he.music.gain.value=he.on.music?.16:0,FA())}}function Co(){var n;!he.ctx||document.hidden||(he.ctx.state!=="running"&&he.ctx.resume().catch(()=>{}),he.on.music&&!he.secours&&!he.souffle&&((n=he.piste)!=null&&n.paused)&&he.piste.play().catch(()=>{}))}["pointerup","touchend","click","keydown"].forEach(n=>addEventListener(n,Co,!0));function ab(n,e){var i;if(he.on[n]=e,localStorage.setItem("garbadrome-audio",JSON.stringify(he.on)),!he.ctx)return;let t=(n==="sfx"?he.sfx:he.music).gain;t.cancelScheduledValues(0),t.value=e?n==="sfx"?.6:he.volMusique||.16:0,n==="music"&&(e?Co():(i=he.piste)==null||i.pause())}function zt(n,e,t,i="sine",s=.3,r=he.sfx,a=0){let o=he.ctx,l=o.createOscillator(),c=o.createGain();l.type=i,l.frequency.setValueAtTime(n,e),a&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*a),e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(s,e+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(c),c.connect(r),l.start(e),l.stop(e+t+.05)}function Mi(n,e,t,i,s=he.sfx){let r=he.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=he.noise,o.type="bandpass",o.frequency.value=t,o.Q.value=1.5,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(1e-4,n+e),a.connect(o),o.connect(l),l.connect(s),a.start(n,Math.random()),a.stop(n+e+.05)}function it(n){if(!he.ctx||!he.on.sfx)return;let e=he.ctx.currentTime;n==="tap"&&zt(660,e,.06,"triangle",.12),n==="pop"&&(zt(520,e,.08,"sine",.15),zt(780,e+.05,.08,"sine",.1)),n==="coin"&&(zt(1320,e,.12,"triangle",.22),zt(1760,e+.07,.22,"triangle",.2)),n==="wave"&&(zt(880,e,.12,"sine",.22),zt(1175,e+.1,.12,"sine",.22),zt(1568,e+.2,.25,"sine",.2)),n==="bad"&&zt(220,e,.25,"sawtooth",.12,he.sfx,.7),n==="level"&&[523,659,784,1047].forEach((t,i)=>zt(t,e+i*.11,.3,"triangle",.22)),n==="step"&&Mi(e,.08,1800,.25),n==="frotte"&&Mi(e,.12,2600,.16),n==="balai"&&(Mi(e,.22,3400,.22),Mi(e+.1,.15,2200,.12)),n==="eau"&&(Mi(e,.25,900,.22),zt(420,e,.1,"sine",.06,he.sfx,1.8),zt(620,e+.08,.09,"sine",.05,he.sfx,1.6)),n==="coupe"&&(Mi(e,.04,2400,.3),zt(190,e,.06,"triangle",.18,he.sfx,.6)),n==="hache"&&(Mi(e,.06,900,.3),zt(120,e,.1,"triangle",.25,he.sfx,.5)),n==="plouf"&&(Mi(e,.55,5200,.24),Mi(e,.25,1600,.16)),n==="secoue"&&[0,.13,.26,.4].forEach(t=>{Mi(e+t,.07,3200,.16),zt(1150+Math.random()*200,e+t,.06,"triangle",.05)}),n==="porte"&&(Mi(e,.07,420,.4),zt(95,e,.12,"sine",.35,he.sfx,.6)),n==="rire"&&[0,.16,.31,.45].forEach((t,i)=>zt(300-i*22+Math.random()*40,e+t,.1,"triangle",.06,he.sfx,.85)),n==="fete"&&([523,659,784,1047,784,1047,1319].forEach((t,i)=>zt(t,e+i*.12,.28,"triangle",.2)),[0,.12,.24,.36,.48,.6].forEach(t=>{Mi(e+t,.06,5200,.16),zt(150,e+t,.1,"sine",.3,he.sfx,.6)})),n==="honk"&&(zt(415,e,.18,"square",.08),zt(415,e+.25,.3,"square",.08))}function FA(){let n=he.ctx,e=108,t=60/e/4,i=[392,440,523,587,659,784,880],s=[0,-1,2,-1,4,3,-1,2,0,-1,2,4,5,-1,4,2,3,-1,2,-1,0,2,-1,1,0,-1,-1,2,4,-1,2,-1],r=[196,0,0,196,0,0,262,0,220,0,0,220,0,0,175,0],a=0,o=n.currentTime+.1;setInterval(()=>{for(;o<n.currentTime+.25;){let l=a%16,c=he.music;(l===0||l===6||l===10)&&zt(70,o,.25,"sine",.7,c,.5),l%2===1&&Mi(o,.05,6e3,l%4===3?.35:.18,c),[0,3,6,8,11,14].includes(l)&&zt(1250,o,.07,"square",.06,c),[4,12].includes(l)&&zt(180,o,.18,"sine",.45,c,.7),[7,15].includes(l)&&zt(240,o,.12,"sine",.35,c,.8),r[l]&&zt(r[l]/2,o,t*2.5,"triangle",.35,c);let h=s[a%32];h>=0&&a%64>=16&&zt(i[h]*2,o,.22,"sine",.12,c),a++,o+=t}},60)}function zA(){if(!he.ctx)return;let n=nt&&nt.mode==="fry"&&u.gas>=lo&&u.potOil>=Wl,e=Math.hypot(se.x+2.9,se.z-.6),t=n?Math.max(0,.5-e*.06)*(.7+Math.random()*.6):0;he.fry.g.gain.value+=(t-he.fry.g.gain.value)*.2,he.rain.g.gain.value+=(ci.rain*(Om(se.x,se.z)?.4:.28)-he.rain.g.gain.value)*.05;let i=pt.filter(s=>s.mode==="wait").length;he.crowd.g.gain.value+=(Math.min(.3,i*.05)-he.crowd.g.gain.value)*.05,he.crowd.f.frequency.value=380+Math.sin(performance.now()/700)*80}var Nd="garbadrome-save-v1";function Fm(){let n={v:2,hier:u.hier,day:u.day,level:u.level,money:u.money,epargne:u.epargne,poche:u.poche,fidelity:u.fidelity,up:Object.keys(u.up),kg:u.kg,cubes:u.cubes,mayoSachets:u.mayoSachets,gas:u.gas,potOil:u.potOil,waterSachets:u.waterSachets,bottles:u.bottles,eggs:u.eggs||0,binFish:kt,tray:an,cleanPlates:Sn,thonLeft:Rn,thonNuits:nc,ordures:u.ordures,emp:Object.fromEntries(Object.entries(u.emp).filter(([,e])=>e).map(([e,t])=>[e,{nom:t.name}])),eau:[Mn.userData.eau.sale.value,os.userData.eau.sale.value],zones:Object.fromEntries(Object.entries(Un).map(([e,t])=>[e,t.items.filter(Boolean).map(i=>({name:i.userData.name,qty:i.userData.qty,n:i.userData.nuits||void 0}))])),rue:[...Dt,...ws,u.carrying].filter(e=>e&&Qr[e.userData.name]).map(e=>({name:e.userData.name,qty:e.userData.qty,m:+e.userData.mouille.toFixed(2),n:e.userData.nuits||void 0})),garnis:u.garnis,apprentice:nt?{speed:nt.speed,name:nt.name}:null,tutoDone:ve.done,lecons:ve.vues,resto:Ts};localStorage.setItem(Nd,JSON.stringify(n))}function ob(n,e,t,i=0){let s=Un[n],r=s.items.indexOf(null);if(r<0)return;let a=G0(e,s.slots[r],t);Dt.delete(a),a.userData.nuits=i,a.position.copy(s.slots[r]).add(new L(0,a.userData.h/2,0)),s.items[r]=a,xr.set(a,{zone:n,i:r}),u.stock[e]=(u.stock[e]||0)+1}function lb(n){var e;if(!n.v){for(let i of["poisson"])n.zones[i]=(n.zones[i]||[]).flatMap(s=>{let r=Math.ceil(s.qty*10/Ql),a=[];for(;r>0;)a.push({...s,qty:Math.min(4,r)}),r-=4;return a}).slice(0,2);(n.rue||[]).forEach(i=>{i.name==="Thon"&&(i.qty=4)}),n.thonLeft=Math.min(Ql,n.thonLeft),n.gas=Math.min(2*tc,n.gas);let t=Math.max(0,n.potOil-ls);n.potOil-=t,n.kg.Huile+=t}for(let t of Dt)X.remove(t),oe.splice(oe.findIndex(i=>i.obj===t),1);Dt.clear(),sb();for(let t of Object.values(Un))t.items.forEach((i,s)=>{i&&(X.remove(i),xr.delete(i),t.items[s]=null,oe.splice(oe.findIndex(r=>r.obj===i),1))});n.up.forEach(t=>Rm(t)),Object.assign(u,{day:n.day,level:n.level,money:n.money,epargne:n.epargne,poche:n.poche,fidelity:n.fidelity,kg:n.kg,cubes:n.cubes,mayoSachets:n.mayoSachets,gas:n.gas,potOil:n.potOil,waterSachets:n.waterSachets,bottles:n.bottles,eggs:n.eggs,hier:n.hier||0}),kt.forEach((t,i)=>{t.length=0,t.push(...n.binFish[i])}),an.length=0,an.push(...n.tray),Sn=Math.min(n.cleanPlates,U0()),Rn=n.thonLeft,nc=n.thonNuits||0,u.trempe=U0()-Sn,u.ordures=n.ordures||0,pc(),[Mn,os].forEach((t,i)=>{var s;t.userData.eau.sale.value=((s=n.eau)==null?void 0:s[i])||0});for(let[t,i]of Object.entries(n.emp||{}))wm(t,i.nom);for(let t in u.stock)u.stock[t]=0;for(let[t,i]of Object.entries(n.zones))i.forEach(s=>ob(t,s.name,s.qty,s.n));for(let t in u.kg){let i=Object.values(Un).flatMap(s=>s.items).filter(s=>s&&s.userData.name===t).reduce((s,r)=>s+r.userData.qty,0);u.kg[t]=Math.max(u.kg[t],i)}!n.apprentice&&nt?(X.remove(nt.body,nt.lame,nt.louche),nt=null,zl=20):n.apprentice&&nt&&(nt.speed=n.apprentice.speed,nt.name=n.apprentice.name),ve.done=n.tutoDone||n.day>1,ve.vues=n.lecons||[],u.garnis=n.garnis??3,u.min=cr,(e=n.rue)!=null&&e.length&&(Gi.state="here",Gi.x=li.x,Ti.visible=!0,Ti.position.x=li.x,Dd(!0),Xd(n.rue),[...Dt].forEach((t,i)=>{let s=n.rue[i];s&&(t.userData.mouille=s.m||0,t.userData.nuits=s.n||0,t.userData.mouille>=1&&(t.userData.gate=!0),t.userData.mouille&&Id(t))})),am(n.resto),Bt(),To(),Ct()}var ve={done:!1,i:0,el:null},rt=(n,e=0)=>{let t=new L;return n.getWorldPosition(t),t.y+=e,t},Xt=()=>{var n;return(n=u.carrying)==null?void 0:n.userData},kA=n=>[...Dt,...ws].find(e=>e.userData.name===n);function C_(){var t,i;if(((t=Xt())==null?void 0:t.kind)==="dirty"||u.trempe>0)return{p:rt(Mn,.1),t:((i=Xt())==null?void 0:i.kind)==="dirty"?"Poser \xE0 tremper":"Laver"};let n=ui.filter(s=>s.dirtyPlates.length).sort((s,r)=>Math.abs(s.x-se.x)-Math.abs(r.x-se.x))[0];if(n)return{p:rt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"};let e=ud[0];return e?{p:rt(e.g||e,.1),t:"Reprendre"}:null}function A0(){let n=oi(qn)&&!qn.followers?qn:ve.client;if((!n||!pt.includes(n)||n.mode!=="wait")&&(n=ve.client=pt.filter(i=>i.mode==="wait"&&!i.followers).sort((i,s)=>i.patience-s.patience)[0]),!n){let i=pt.find(s=>s.body.visible);return i?{p:rt(i.body,1.95),t:"Il arrive"}:null}let e=n.order,t=Xt();return!t||!["plate","sachet"].includes(t.kind)?e.eatIn?{p:rt(Mo,.18),t:"Assiette"}:{p:rt(om,.08),t:"Sachet"}:t.fish?t.att<e.att?{p:rt(zd,.3),t:`Atti\xE9k\xE9 ${e.att} F`}:e.garni&&!t.garni?{p:rt(kd,.12),t:"Oignon-tomate"}:t.cube<e.cube?{p:rt(cc,.08),t:"Cube"}:t.mayo<e.mayo?{p:rt(hm,.1),t:"Mayo"}:t.oil?t.kind==="sachet"&&!t.tied?{p:rt(lm,.08),t:"Attacher"}:{p:rt(n.body,1.95),t:"Donne-lui"}:{p:rt(ia,.36),t:"Huile du poisson"}:{p:rt(Vi[An.indexOf(e.fish)],.24),t:`Poisson \xE0 ${e.fish} F`}}var Nn=(...n)=>!u.carrying||n.includes(Xt().kind),Vs="Pose d'abord ce que tu tiens.",cb=(n,e)=>n.slice().sort((t,i)=>e(t).distanceTo(Je.position)-e(i).distanceTo(Je.position))[0],HA=()=>_r.find(n=>n.visible&&n.parent===X&&n.userData.level<.99),GA=()=>go.slice().sort((n,e)=>n.userData.level-e.userData.level)[0],VA=()=>go.slice().sort((n,e)=>e.userData.level-n.userData.level)[0],ac=(n,e)=>()=>Oe.app===n?e?e():"#phoneX":`[data-go="${Oe.app==="home"?n:"home"}"]`,zm=[{fait:()=>ve.i0.pas<1.4?"Glisse ton pouce \xE0 gauche pour marcher.":"Glisse \xE0 droite pour regarder autour de toi.",main:()=>ve.i0.pas<1.4?"marche":"regarde",done:()=>ve.i0.pas>=1.4&&ve.i0.tour>=1.1},{fait:"Prends le carton de thon sur la charrette.",cible:()=>{let n=kA("Thon");return n&&{p:rt(n,.22),t:"Thon"}},main:()=>"tape",done:()=>{var n;return((n=Xt())==null?void 0:n.name)==="Thon"||Un.poisson.items.some(Boolean)||Rn>0}},{fait:()=>{var n;return(n=Xt())!=null&&n.kind?"Finis ce que tu tiens.":u.carrying?"Pose-le \xE0 sa place.":`Range tous les sacs, encore ${Dt.size+ws.size}.`},cible:()=>{var t;let n=(t=Xt())==null?void 0:t.name;if(u.carrying&&!Xt().kind){let i=Un[n==="Thon"?"poisson":n==="Huile"?"huile":"comptoir"].box;return{p:new L(i[0],Math.min(1.05,i[1]+i[4]/2),i[2]),t:"Pose ici"}}let e=[...Dt,...ws].sort((i,s)=>rt(i).distanceTo(Je.position)-rt(s).distanceTo(Je.position))[0];return e&&{p:rt(e,.22),t:e.userData.name}},main:()=>"tape",done:()=>!u.carrying&&(Dt.size+ws.size===0||Dt.size===0&&!Un.comptoir.items.includes(null))},{fait:"Va \xE0 la planche et tape pour donner les coups de couteau.",cible:()=>({p:rt(Hd,.1),t:"Planche"}),main:()=>"tape",done:()=>(u.tut.coupe||0)>=1},{fait:()=>Nn()?"Baisse les yeux et balaie la salet\xE9.":Vs,cible:()=>{let n=cb(ki,e=>rt(e));return Nn()&&n&&{p:rt(n,.05),t:"Balayer"}},main:()=>"tape",done:()=>u.tut.balaye&&!bt},{fait:()=>{var n;return((n=Xt())==null?void 0:n.kind)==="ordures"?"Jette le sac dans le grand bac vert de la rue.":Nn()?u.pelle?"Vide la pelle dans la poubelle.":"La poubelle est pleine, sors le sac.":Vs},cible:()=>{var n;return((n=Xt())==null?void 0:n.kind)==="ordures"?{p:rt(dm,.7),t:"Grand bac"}:Nn()?{p:rt(Wd,.42),t:u.pelle?"Vider la pelle":"Sortir le sac"}:null},done:()=>u.tut.sac},{fait:()=>{var n;return Nn("carafe")?((n=Xt())==null?void 0:n.kind)!=="carafe"?"Prends la carafe vide sur la table.":Xt().level<.99?"Remplis-la \xE0 la barrique bleue, au fond.":"Repose-la sur sa table.":Vs},cible:()=>{if(!Nn("carafe"))return null;let n=Xt();if(!n){let e=HA();return e&&{p:rt(e,.16),t:"Carafe"}}return n.level<.99?{p:rt(VA(),.5),t:"Barrique"}:{p:n.home.clone().add(new L(0,.1,0)),t:"Poser ici"}},done:()=>{var n;return u.tut.carafe&&((n=Xt())==null?void 0:n.kind)!=="carafe"}},{fait:()=>{var n;return Nn("seau")?((n=Xt())==null?void 0:n.kind)==="seau"?"Verse le seau dans une barrique, au fond.":"Remplis le seau au robinet, \xE0 droite de l'entr\xE9e.":Vs},cible:()=>{var n;return Nn("seau")?((n=Xt())==null?void 0:n.kind)==="seau"?{p:rt(GA(),.5),t:"Verser"}:{p:rt(wo,.86),t:"Robinet"}:null},done:()=>u.tut.barrique},{fait:()=>{var n;return((n=Xt())==null?void 0:n.kind)==="fish"?"Mets-le dans le bac de son prix.":an.length?"Prends un morceau dans la passoire.":`Regarde ${(nt==null?void 0:nt.name)||"Bakary"} d\xE9couper et griller.`},cible:()=>{let n=Xt();if((n==null?void 0:n.kind)==="fish"){let e=dc(n.size);return{p:rt(Vi[e],.24),t:`Bac \xE0 ${An[e]} F`}}return an.length?{p:rt(Ws,.14),t:"Passoire"}:nt&&{p:rt(nt.body,1.95),t:nt.name}},done:()=>u.tut.binned>=2},{fait:"Ouvre le t\xE9l\xE9phone, touche Stock, puis la croix rouge pour le ranger.",bouton:()=>"phoneBtn",tel:ac("stock"),done:()=>u.tut.stock&&!Oe.open},{fait:"Touche le bouton rouge, ou la pancarte de l'entr\xE9e.",bouton:()=>"stateBox",cible:()=>({p:rt($s,.25),t:"Ouvrir"}),done:()=>u.open||u.served>0},{fait:"Le ticket en haut montre la commande du client. Suis le rep\xE8re.",cible:A0,done:()=>u.served>=1},{fait:()=>C_()?"D\xE9barrasse la table, pose \xE0 tremper, puis frotte et rince.":pt.some(n=>["eat","toTable"].includes(n.mode))?"Laisse le client finir de manger.":"Sers le prochain, il mange sur place.",cible:()=>C_()||(pt.some(n=>n.mode==="wait")?A0():null),done:()=>u.tut.washed>=1},{fait:()=>{var n;return Nn("dirty")?(n=R0())!=null&&n.dirtyPlates.length?"D\xE9barrasse d'abord l'assiette.":"Passe le chiffon sur la table.":Vs},cible:()=>{let n=R0();return!n||!Nn("dirty")?null:n.dirtyPlates.length?{p:rt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"}:Xt()?{p:rt(Mn,.1),t:"Poser \xE0 tremper"}:{p:new L(n.x,.8,-2.75),t:"Essuyer"}},done:()=>!bt&&(u.tut.essuye||!R0())},{fait:()=>u.open?"Sers encore ! Quand tu es pr\xEAt, ferme la boutique.":pt.length?"Sers les derniers clients.":"Ouvre le t\xE9l\xE9phone, puis Comptes, et va dormir.",bouton:()=>u.open?u.min>1020?"stateBox":"":pt.length?"":"phoneBtn",tel:ac("accounts",()=>"[data-sleep]"),cible:()=>!u.open&&pt.length?A0():null,done:()=>u.day>=2}],P_=(n,e,t)=>({id:t,mot:n,si:e,encore:200,fait:"Ouvre le t\xE9l\xE9phone, puis March\xE9 : ajoute ce qu'il faut et commande.",bouton:()=>"phoneBtn",tel:ac("market",()=>Object.values(Rt).some(Boolean)?"[data-buy]":`[data-add="${t==="gaz"?"Gaz":ub()||"Thon"}"]`),done:()=>mr>0||!e()}),ub=()=>mr>0||Dt.size||ws.size||Gi.state==="arriving"||Ld.length?"":["Atti\xE9k\xE9","Oignons","Tomates","Piment","Huile"].find(n=>u.kg[n]<{Atti\u00E9k\u00E9:.8,Oignons:.2,Tomates:.2,Piment:.05,Huile:.1}[n])||(Rn<=0&&!Un.poisson.items.some(Boolean)?"Thon":""),WA=[{id:"ouvrir",dit:()=>Hs.COACH[10],encore:60,si:()=>ve.ferme>(u.day===1?8:35),fait:"Personne ne vient tant que c'est ferm\xE9 : touche le bouton rouge, ou la pancarte.",bouton:()=>"stateBox",cible:()=>({p:rt($s,.25),t:"Ouvrir"}),done:()=>u.open},{id:"dormir",dit:()=>Hs.COACH[14],encore:70,si:()=>!u.open&&u.dayStarted&&!pt.length&&u.min>=1140,fait:"Touche le t\xE9l\xE9phone, puis Comptes, puis \xAB Aller dormir \xBB.",bouton:()=>"phoneBtn",tel:ac("accounts",()=>"[data-sleep]"),done:()=>!u.dayStarted||u.open},{id:"passoire",dit:()=>Hs.COACH[8],encore:90,si:()=>(nt==null?void 0:nt.mode)==="toTray"&&an.length+nt.carry>Md,fait:()=>{var n;return((n=Xt())==null?void 0:n.kind)==="fish"?"Mets-le dans le bac de ton choix.":Nn()?`La passoire est pleine, ${(nt==null?void 0:nt.name)||"Bakary"} attend. Range le poisson dans les bacs.`:Vs},cible:()=>{let n=Xt();if((n==null?void 0:n.kind)==="fish"){let e=dc(n.size);return kt[e].length>=ea&&(e=[e+1,e-1,0,1,2,3,4].find(t=>kt[t]&&kt[t].length<ea)??e),{p:rt(Vi[e],.24),t:`Bac \xE0 ${An[e]} F`}}return Nn()?{p:rt(Ws,.14),t:"Passoire"}:null},done:()=>!u.carrying&&an.length<=Md-4},{id:"ranger",dit:()=>Hs.COACH[1],encore:120,si:()=>Gi.state==="here"&&Dt.size>0&&!u.carrying&&ve.charrette>25,fait:()=>u.carrying&&!Xt().kind?"Pose-le \xE0 sa place.":Nn()?`Prends les sacs sur le pousse-pousse, encore ${Dt.size}.`:Vs,cible:()=>{if(u.carrying)return null;let n=cb([...Dt],e=>rt(e));return n&&{p:rt(n,.22),t:n.userData.name}},done:()=>!Dt.size&&!u.carrying},{id:"wave",mot:10,encore:200,si:()=>Hi.length>0,fait:"Ouvre Wave dans le t\xE9l\xE9phone et regarde si l'argent est arriv\xE9.",bouton:()=>"phoneBtn",tel:ac("wave",()=>Hi.some(n=>n.arrived)?"[data-ok]":""),done:()=>!Hi.length},{id:"huile",mot:6,encore:150,si:()=>u.potOil<.45&&u.kg.Huile>.3,fait:()=>Nn()?"Vise le faitout et remplis-le.":Vs,cible:()=>Nn()?{p:rt(ia,.36),t:"Remplir"}:null,done:()=>u.potOil>.7},{id:"bassines",mot:7,si:()=>Vl(),fait:()=>{var n;return((n=Xt())==null?void 0:n.kind)==="seau"?"Verse le seau dans la bassine.":Nn()?"Remplis le seau au robinet.":Vs},cible:()=>{var n;return((n=Xt())==null?void 0:n.kind)==="seau"?{p:rt(Mn,.1),t:"Verser"}:Nn()?{p:rt(wo,.86),t:"Robinet"}:null},done:()=>!Vl()},{id:"garni",mot:11,encore:200,si:()=>u.garnis<=0&&!Ol().length,fait:"Va \xE0 la planche et coupe oignon et tomate.",cible:()=>({p:rt(Hd,.1),t:"Planche"}),done:()=>u.garnis>0},P_(9,()=>u.gas<1,"gaz"),P_(8,()=>!!ub(),"marche")];ve.vues=[];ve.pause=6;ve.horloge=ve.ferme=ve.charrette=0;ve.revu={};var qA=n=>(n.encore?!(ve.revu[n.id]>ve.horloge):!ve.vues.includes(n.id))&&n.si();function I_(){let n=Xt(),e=n&&!n.kind&&!n.gate&&Qr[n.name]&&Un[Qr[n.name].zone];return e?e.items.includes(null)?{p:new L(e.box[0],Math.min(1.05,e.box[1]+e.box[4]/2),e.box[2]),t:"Pose ici"}:n.name==="Huile"&&u.potOil<ls-.05?{p:rt(ia,.36),t:"Verse ici"}:null:null}var mo=()=>ve.done?ve.lecon:zm[ve.i],R0=()=>ui.filter(n=>n.enabled&&n.dirty).sort((n,e)=>Math.abs(n.x-se.x)-Math.abs(e.x-se.x))[0],hb=()=>{let n=mo().fait;return typeof n=="function"?n():n},fr=new re(new rl(.3,.38,36).rotateX(-Math.PI/2),new vi({color:16777215,transparent:!0,opacity:.7,depthWrite:!1}));fr.visible=!1;fr.renderOrder=3;X.add(fr);function km(){ve.i=0,ve.done=!1,ve.client=null,ve.el=ae("tuto"),ve.i0={pas:0,tour:0,x:se.x,z:se.z,yaw:se.yaw},Object.assign(u.tut,{balaye:0,sac:0,carafe:0,barrique:0,essuye:0,stock:0}),ki.length||(ta(.7,2.75),ta(.2,3.1)),u.ordures<5&&(u.ordures=5,pc());let n=_r.find(e=>e.visible&&e.parent===X);n&&(n.userData.level=0,mc(n)),setTimeout(Xl,700)}function $A(){let n=ae("tuto");n.style.display="none",n.classList.remove("arrive"),ae("guide").style.display="none",ae("main1").className="",fr.visible=!1,document.body.classList.remove("tuto"),document.querySelectorAll(".appel").forEach(e=>e.classList.remove("appel"))}function Xl(){var e,t;if(ve.el||=ae("tuto"),!mo()){$A();return}let n=ae("tuto");document.body.classList.add("tuto"),n.style.display="flex",n.classList.remove("arrive","petit"),n.offsetWidth,n.classList.add("arrive"),ve.texte=hb(),ve.t=0,n.innerHTML=`<img class="tete" src="${tm(Qn.coach)}" alt="Le vieux Issa"><div class="t"><b>${ve.done?((t=(e=mo()).dit)==null?void 0:t.call(e))||Hs.LECON[mo().mot]:Hs.COACH[ve.i]}</b><span>${ve.texte}</span>${ve.done?"":`<div class="pts">${zm.map((i,s)=>`<i class="${s<=ve.i?"on":""}"></i>`).join("")}</div>`}</div><button id="tutoSkip">${ve.done?"Compris":"Passer"}</button>`,ae("tutoSkip").onpointerdown=i=>{var s;i.stopPropagation(),(s=ve.lecon)!=null&&s.encore&&(ve.revu[ve.lecon.id]=ve.horloge+ve.lecon.encore*2),ve.lecon=null,ve.pause=12,ve.done=!0,Xl()}}function XA(n=.016){var p,d,x,m,_;if(ae("start").style.display==="none"&&(ve.horloge+=n,ve.ferme=!u.open&&!pt.length&&u.min<1140?ve.ferme+n:0,ve.charrette=Gi.state==="here"&&Dt.size?ve.charrette+n:0),ve.done&&!ve.lecon){if(ae("start").style.display!=="none"||(L_(bt||Ri.on||Oe.open?null:I_()),(ve.pause-=n)>0))return;ve.pause=1;let f=WA.find(qA);if(!f)return;ve.lecon=f,f.encore?ve.revu[f.id]=ve.horloge+f.encore:ve.vues.push(f.id),Xl();return}if(!ve.el||!mo())return;let e=mo(),t=ve.i0||={pas:0,tour:0,x:se.x,z:se.z,yaw:se.yaw};if(ve.t=(ve.t||0)+n,ve.lecon&&(ve.t>1.2&&e.done()||ve.t>60&&!Oe.open)){ve.lecon=null,ve.pause=10,Xl();return}if(t.pas+=Math.hypot(se.x-t.x,se.z-t.z),t.tour+=Math.abs(se.yaw-t.yaw),t.x=se.x,t.z=se.z,t.yaw=se.yaw,!ve.done&&ve.t>1.2&&e.done()){ve.i++,it("level"),Xy(14),ve.i>=zm.length&&(ve.done=!0,ve.pause=20,le("\u{1F393} Tu connais le m\xE9tier. \xC0 toi de faire grandir la maison !",4)),Xl();return}ve.t>4.5&&ae("tuto").classList.add("petit");let i=hb();if(i!==ve.texte){ve.texte=i;let f=ae("tuto").querySelector(".t span");f&&(f.textContent=i)}let s=bt||Ri.on||Oe.open,r=!s&&((p=e.bouton)==null?void 0:p.call(e)),a=Oe.open&&((d=e.tel)==null?void 0:d.call(e)),o=a?document.querySelector(`#phone ${a}`):r?ae(r):null;document.querySelectorAll(".appel").forEach(f=>{f!==o&&f.classList.remove("appel")}),o==null||o.classList.add("appel");let l=!s&&(((x=e.cible)==null?void 0:x.call(e))||ve.done&&I_()),c=ae("main1"),h=ae("act").style.display!=="none";c.className=s?"":((m=e.main)==null?void 0:m.call(e))==="tape"?h&&Si?"tape":"":((_=e.main)==null?void 0:_.call(e))||"",L_(l)}function L_(n){let e=ae("guide");if(!n){e.style.display!=="none"&&(e.style.display="none"),fr.visible=!1;return}let t=pn.w,i=pn.h;fr.visible=Math.hypot(n.p.x-se.x,n.p.z-se.z)>1.7,fr.position.set(n.p.x,.02,n.p.z),fr.scale.setScalar(1+Math.sin(performance.now()/220)*.12),Gt.copy(n.p).project(Je);let s=Gt.z>1,r=s?-Gt.x:Gt.x,a=s?-Gt.y:Gt.y,o=s||Math.abs(r)>.94||a>.72||a<-.86;if(e.style.display="block",e.classList.toggle("bord",o),e.querySelector("b").textContent=o?"":n.t,o){let l=Math.atan2(r*t,a*i),c=Math.min((t/2-46)/Math.max(.001,Math.abs(Math.sin(l))),(i/2-84)/Math.max(.001,Math.abs(Math.cos(l))));e.style.left=`${t/2+Math.sin(l)*c}px`,e.style.top=`${i/2-Math.cos(l)*c}px`,e.style.setProperty("--a",`${l*180/Math.PI+180}deg`)}else{e.style.left=`${(r+1)/2*t}px`;let l=ae("tuto").getBoundingClientRect(),c=(r+1)/2*t,h=(1-a)/2*i;l.width&&c>l.left-20&&c<l.right+20&&(h=Math.min(h,l.top-18)),e.style.top=`${h}px`}}var YA=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function jA(){let n=localStorage.getItem(Nd),e=n?JSON.parse(n):null,t=ae("start");t.style.display="flex";let i=()=>`<div class="cote"><h1><span>${e?YA(e.resto||"Garba chez ISSA"):"Abidjan, 2026"}</span>Garbadrome Simulator</h1>
      ${e?`<button class="mb hi" data-cont>Continuer<small>Jour ${e.day}, niveau ${e.level}, ${Mt(e.money)} en caisse</small></button>`:""}
      <button class="mb ${e?"":"hi"}" data-new>${e?"Nouvelle partie":"Jouer"}</button>
      ${xv()?'<button class="mb" data-installer>Installer sur le t\xE9l\xE9phone<small>Une ic\xF4ne, et \xE7a marche sans r\xE9seau</small></button>':""}
      <button class="mb" data-set>R\xE9glages</button>${yv()}</div>`,s=()=>`<div class="cote"><h1>R\xE9glages</h1>
      <button class="mb" data-tog="sfx">Sons <b>${he.on.sfx?"activ\xE9s":"coup\xE9s"}</b></button>
      <button class="mb" data-tog="music">Musique <b>${he.on.music?"activ\xE9e":"coup\xE9e"}</b></button>
      <button class="mb" data-back>Retour</button><p class="aide">L'argent du jeu n'est pas du vrai argent : on ne peut pas le retirer.</p></div>`,r=()=>`<div class="cote"><label for="restoIn">Le nom de ton garbadrome ?</label>
      <input id="restoIn" maxlength="24" placeholder="Garba chez ISSA" autocomplete="off">
      <div class="sugs">${["Garba chez ISSA","Le Garba du Carrefour","Chez Tantie Awa","Garba 2000"].map(o=>`<span data-sug="${o}">${o}</span>`).join("")}</div>
      <button class="mb hi" data-go>Ouvrir mon garbadrome</button>
      <button class="mb" data-back>Retour</button></div>`,a=o=>{var h,p,d,x,m;t.innerHTML=o,t.querySelectorAll("button").forEach(_=>_.addEventListener("pointerenter",()=>t.querySelectorAll("button").forEach(f=>f.classList.toggle("sel",f===_)))),(h=t.querySelector("[data-installer]"))==null||h.addEventListener("click",()=>_v()),(p=t.querySelector("[data-cont]"))==null||p.addEventListener("pointerdown",_=>{_.stopPropagation(),A_(),Ih(C0),ks("continue","Partie reprise"),lb(e),t.style.display="none",le(`Jour ${u.day} \u2600\uFE0F Bon retour, patron !`,3)});let l=t.querySelector("[data-new]");l==null||l.addEventListener("pointerdown",_=>{if(_.stopPropagation(),e&&!l.dataset.sure){l.dataset.sure=1,l.textContent="S\xFBr ? Ta partie sera effac\xE9e";return}A_(),Ih(C0),a(r())});let c=t.querySelector("#restoIn");if(c){matchMedia("(pointer: coarse)").matches||c.focus(),t.querySelectorAll("[data-sug]").forEach(f=>f.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),c.value=f.dataset.sug}));let _=f=>{f==null||f.stopPropagation(),c.value.trim()||(c.value=c.placeholder||"Garba chez ISSA"),localStorage.removeItem(Nd),am(c.value),c.blur(),t.style.display="none",Ct(),km(),Ih(C0),ks("partie","Partie lanc\xE9e"),le(`\u{1F389} Bienvenue chez \xAB ${Ts} \xBB !`,3)};t.querySelector("[data-go]").addEventListener("pointerdown",_),c.addEventListener("keydown",f=>{f.stopPropagation(),f.key==="Enter"&&_(f)}),c.addEventListener("pointerdown",f=>f.stopPropagation())}(d=t.querySelector("[data-set]"))==null||d.addEventListener("pointerdown",_=>{_.stopPropagation(),a(s())}),(x=t.querySelector("[data-back]"))==null||x.addEventListener("pointerdown",_=>{_.stopPropagation(),a(i())}),t.querySelectorAll("[data-tog]").forEach(_=>_.addEventListener("pointerdown",f=>{f.stopPropagation(),ab(_.dataset.tog,!he.on[_.dataset.tog]),a(s())})),(m=t.querySelector("button"))==null||m.classList.add("sel")};a(i()),vv(()=>{t.style.display!=="none"&&t.querySelector("[data-set]")&&a(i())})}var C0=()=>{Co(),Hp()};document.addEventListener("visibilitychange",()=>{var n,e;document.hidden?((n=he.ctx)==null||n.suspend(),(e=he.piste)==null||e.pause()):Co()});var ZA=new dl,D_=0,N_=(Za?[1,.85,.75]:[1.6,1.35,1.15,1]).filter((n,e)=>e===0||n<window.devicePixelRatio),U_=0,Gl=0,P0=0,ad=0;{let n=new Jn;X.updateMatrixWorld(!0),X.traverse(e=>{!e.isMesh||e.isSkinnedMesh||e.isInstancedMesh||!e.castShadow||(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),n.copy(e.geometry.boundingSphere).applyMatrix4(e.matrixWorld),n.radius<.085&&(e.castShadow=!1))})}function JA(n){Gl++,(Gl<4||Gl%3===0)&&(sn.shadowMap.needsUpdate=!0),!(n>.25||document.hidden||Gl<300)&&(ad+=n,n>1/34&&(P0+=n),ad>4&&(P0>ad*.6&&U_<N_.length-1&&sn.setPixelRatio(Math.min(window.devicePixelRatio,N_[++U_])),ad=P0=0))}var oo=null,I0=window.__fautes={};function wn(n,e,...t){try{e(...t)}catch(i){if(I0[n]||(I0[n]=0,console.error(`panne ${n}`,i),ks(`panne-${n}`,`Panne : ${n}`)),I0[n]++,n==="clients"&&oo&&oo.mode!=="leave")try{_o(oo)}catch{pt.splice(pt.indexOf(oo),1),X.remove(oo.body)}}}function db(){requestAnimationFrame(db);let n=ZA.getDelta(),e=Math.min(n,.05);JA(n);let t=xo.x,i=xo.y;Ri.on||bt?se.fige=!0:se.fige=!1,(Oi.w||Oi.z||Oi.arrowup)&&(i-=1),(Oi.s||Oi.arrowdown)&&(i+=1),(Oi.a||Oi.q||Oi.arrowleft)&&(t-=1),(Oi.d||Oi.arrowright)&&(t+=1),se.fige&&(t=i=0);let s=Math.hypot(t,i);s>1&&(t/=s,i/=s);let r=Math.sin(se.yaw),a=Math.cos(se.yaw);if(se.x+=(t*a+i*r)*se.speed*e,se.z+=(-t*r+i*a)*se.speed*e,$2(),s>.1&&(D_+=e*9),!Ri.on&&(bt==null?void 0:bt.type)!=="coupe"&&(Je.position.set(se.x,se.eye+Math.sin(D_)*.025,se.z),Je.rotation.set(se.pitch,se.yaw,0,"YXZ"),hd>0)){hd-=e;let o=Math.max(0,hd/.35);Je.position.lerp(gy,o*o*(3-2*o)),Je.quaternion.slerp(xy,o*o*(3-2*o))}wn("gestes",_y,e),wn("equipe",Gy,e),wn("clients",Ly,e),wn("blagues",Cw,e),wn("paroles",Aw,e),wn("apprenti",Oy,e),wn("jour",xA,e),wn("heure",Kw,e),wn("boutique",lA,e),wn("son",zA),wn("rue",wA,e),wn("livraison",BA,e),wn("corps",Av,e,X),wn("meteo",UA,e),wn("tutoriel",XA,e),wn("visee",ay),wn("bulles",Dy),wn("messages",H2,e),sn.render(X,Je)}fv(sn.domElement,()=>{B_(),sn.setSize(pn.w,pn.h,!1)});[["Atti\xE9k\xE9",.5],["Oignons",.3],["Tomates",.3],["Piment",.25]].forEach(([n,e])=>ob("comptoir",n,e));Ct();To();Yd();jA();{Ch(92);let n=performance.now(),e=()=>{Gl>3&&(Wa.itemsFini||performance.now()-n>8e3)?(pv(),hv(),ks("pret",Za?"Jeu charg\xE9 (l\xE9ger)":"Jeu charg\xE9"),setTimeout(()=>bv(()=>ae("start").style.display!=="none"&&!ae("restoIn")),1500)):setTimeout(e,120)};Wa.onLoad=()=>{Wa.itemsFini=!0},setTimeout(e,200)}window.__rien=0&&{lavage:Ri,eauSavon:Mn,eauClaire:os,balayer:yy,dirtyFloor:ta,engager:wm,renvoyer:Hy,updateEquipe:Gy,updateGestes:_y,changerMain:xm,interactables:oe,toast:le,get geste(){return bt},get cleanPlates(){return Sn},state:u,player:se,camera:Je,scene:X,doAction:gm,clients:pt,spawnClient:Ay,updateClients:Ly,tables:ui,updateApprentice:Oy,get apprentice(){return nt},binFish:kt,tray:an,dirtSpots:ki,openPhone:Ao,closePhone:yr,phone:Oe,pendingWave:Hi,SLOTS:Mm,audio:he,setRestoName:am,get restoName(){return Ts},saveGame:Fm,loadGame:lb,tuto:ve,startTuto:km,consume:Kd,sfx:it,weather:ci,setWeather:Qy,cart3d:Gi,sendCart:rb,renderer:sn,streetGoods:Dt,ZONES:Un,crowdServed:wy,spoilThon:Uy,buyUpgrade:$y,applyUpgrade:Rm,startRefill:Iy,playerSees:J0,goal:qd,renderPhone:Kt,carafes:_r,barrels:go,fire:zy,hireSeeker:Fy,step:()=>{Je.position.set(se.x,se.eye,se.z),Je.rotation.set(se.pitch,se.yaw,0,"YXZ"),Je.updateMatrixWorld(),ay(),Dy(),sn.render(X,Je)}};db();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
