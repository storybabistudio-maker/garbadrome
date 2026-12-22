var vg=0,If=1,_g=2;var Jo=1,yu=2,Pa=3,Xs=0,Pn=1,vt=2,Er=0,Ia=1,Tr=2,Lf=3,Df=4,yg=5;var wr=100,bg=101,Mg=102,Sg=103,Eg=104,Tg=200,wg=201,Ag=202,Rg=203,Nf=204,Uf=205,Cg=206,Pg=207,Ig=208,Lg=209,Dg=210,Ng=211,Ug=212,Bg=213,Og=214,Gc=0,Vc=1,Wc=2,fa=3,qc=4,$c=5,Xc=6,Yc=7,Bf=0,Fg=1,zg=2,cs=0,Of=1,Ff=2,zf=3,kf=4,Hf=5,Gf=6,Vf=7,bf="attached",kg="detached",Wf=300,Ds=301,Ys=302,Ko=303,Qo=304,vr=1e3,ss=1001,jc=1002,Kt=1003,bu=1004;var qf=1005;var qn=1006,Hg=1007;var Ar=1008;var ei=1009,$f=1010,Xf=1011,La=1012,Mu=1013,qi=1014,ti=1015,$i=1016,Su=1017,Eu=1018,Rr=1020,Yf=35902,jf=35899,Zf=1021,Jf=1022,Ii=1023,as=1026,us=1027,Tu=1028,wu=1029,js=1030,Au=1031;var Ru=1033,el=33776,tl=33777,nl=33778,il=33779,Cu=35840,Pu=35841,Iu=35842,Lu=35843,Du=36196,Nu=37492,Uu=37496,Bu=37488,Ou=37489,sl=37490,Fu=37491,zu=37808,ku=37809,Hu=37810,Gu=37811,Vu=37812,Wu=37813,qu=37814,$u=37815,Xu=37816,Yu=37817,ju=37818,Zu=37819,Ju=37820,Ku=37821,Qu=36492,eh=36494,th=36495,nh=36283,ih=36284,rl=36285,sh=36286;var Ao=2300,Zc=2301,zc=2302,Mf=2303,Sf=2400,Ef=2401,Tf=2402;var Gg=3200;var rh=0,Vg=1,Ns="",Gt="srgb",Ro="srgb-linear",Co="linear",It="srgb";var kc=7680;var Wg=519,qg=512,$g=513,Xg=514,Kf=515,Yg=516,jg=517,Qf=518,ep=519,tp=35044;var np="300 es",Ri=2e3,pa=2001;function By(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Oy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Oy.Float16Array=Float16Array);function Fy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zg(){let n=ma("canvas");return n.style.display="block",n}var Cm={},ga=null;function Po(...n){let e="THREE."+n.shift();ga?ga("log",e,...n):console.log(e,...n)}function Jg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Jg(n);let e="THREE."+n.shift();if(ga)ga("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Jg(n);let e="THREE."+n.shift();if(ga)ga("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function rs(...n){let e=n.join(" ");e in Cm||(Cm[e]=!0,Ge(...n))}function Kg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qg={[Gc]:Gc,[Wc]:Xc,[qc]:qc,[fa]:$c,[Vc]:Vc,[Xc]:Wc,[Yc]:Yc,[$c]:fa},os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $d=Math.PI/180,Jc=180/Math.PI;function Zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function zy(n,e){return(n%e+e)%e}function Xd(n,e,t){return(1-t)*n+t*e}function ah(n){return Math.pow(2,Math.floor(Math.log2(n)))}function oh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ex(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],p=r[a+1],v=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==p||h!==v){let m=l*d+c*p+h*v+f*y;m<0&&(d=-d,p=-p,v=-v,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T,l=l*g+d*o,c=c*g+p*o,h=h*g+v*o,f=f*g+y*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+v*o,f=f*g+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+h*f+l*p-c*d,e[t+1]=l*v+h*d+c*f-o*p,e[t+2]=c*v+h*p+o*d-l*f,e[t+3]=h*v-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"YXZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"ZXY":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"ZYX":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"YZX":this._x=d*h*f+c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f-d*p*v;break;case"XZY":this._x=d*h*f-c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f+d*p*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yd.copy(this).projectOnVector(e),this.sub(Yd)}reflect(e){return this.sub(Yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yd=new I,Pm=new pi,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],v=i[8],y=s[0],m=s[3],g=s[6],_=s[1],T=s[4],S=s[7],C=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*C,r[3]=a*m+o*T+l*w,r[6]=a*g+o*S+l*x,r[1]=c*y+h*_+f*C,r[4]=c*m+h*T+f*w,r[7]=c*g+h*S+f*x,r[2]=d*y+p*_+v*C,r[5]=d*m+p*T+v*w,r[8]=d*g+p*S+v*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,v=t*f+i*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jd.makeScale(e,t)),this}rotate(e){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jd=new Ke,Im=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ky(){let n={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=da(s.r),s.g=da(s.g),s.b=da(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ro]:{primaries:e,whitePoint:i,transfer:Co,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:It,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var gt=ky();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,Kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=ma("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cs(t[i]/255)*255):t[i]=Cs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hy=0,xa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zd(s[a].image)):r.push(Zd(s[a]))}else r=Zd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Zd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Gy=0,Jd=new I,Bn=class n extends os{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ss,s=ss,r=qn,a=Ar,o=Ii,l=ei,c=n.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Zs(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jd).x}get height(){return this.source.getSize(Jd).y}get depth(){return this.source.getSize(Jd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Wf;Bn.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],v=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(p+1)/2,C=(g+1)/2,w=(h+d)/4,x=(f+y)/4,b=(v+m)/4;return T>S&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=x/i):S>C?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=b/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=x/r,s=b/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-v)*(m-v)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(f-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends os{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Io=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eu=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,f,d,p,v,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,d,p,v,y,m)}set(e,t,i,s,r,a,o,l,c,h,f,d,p,v,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=v,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,v=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+v*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,v=c*h,y=c*f;t[0]=d+y*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-v,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,v=c*h,y=c*f;t[0]=d-y*o,t[4]=-a*f,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*f,v=o*h,y=o*f;t[0]=l*h,t[4]=v*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*h,t[4]=y-d*f,t[8]=v*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+v,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+y,t[5]=a*h,t[9]=p*f-v,t[2]=v*f-p,t[6]=o*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vy,e,Wy)}lookAt(e,t,i){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),zs.crossVectors(i,hi),zs.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),zs.crossVectors(i,hi)),zs.normalize(),oc.crossVectors(hi,zs),s[0]=zs.x,s[4]=oc.x,s[8]=hi.x,s[1]=zs.y,s[5]=oc.y,s[9]=hi.y,s[2]=zs.z,s[6]=oc.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],v=i[2],y=i[6],m=i[10],g=i[14],_=i[3],T=i[7],S=i[11],C=i[15],w=s[0],x=s[4],b=s[8],R=s[12],A=s[1],L=s[5],N=s[9],U=s[13],F=s[2],z=s[6],q=s[10],G=s[14],J=s[3],$=s[7],ee=s[11],Me=s[15];return r[0]=a*w+o*A+l*F+c*J,r[4]=a*x+o*L+l*z+c*$,r[8]=a*b+o*N+l*q+c*ee,r[12]=a*R+o*U+l*G+c*Me,r[1]=h*w+f*A+d*F+p*J,r[5]=h*x+f*L+d*z+p*$,r[9]=h*b+f*N+d*q+p*ee,r[13]=h*R+f*U+d*G+p*Me,r[2]=v*w+y*A+m*F+g*J,r[6]=v*x+y*L+m*z+g*$,r[10]=v*b+y*N+m*q+g*ee,r[14]=v*R+y*U+m*G+g*Me,r[3]=_*w+T*A+S*F+C*J,r[7]=_*x+T*L+S*z+C*$,r[11]=_*b+T*N+S*q+C*ee,r[15]=_*R+T*U+S*G+C*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],v=e[3],y=e[7],m=e[11],g=e[15],_=l*p-c*d,T=o*p-c*f,S=o*d-l*f,C=a*p-c*h,w=a*d-l*h,x=a*f-o*h;return t*(y*_-m*T+g*S)-i*(v*_-m*C+g*w)+s*(v*T-y*C+g*x)-r*(v*S-y*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],v=e[12],y=e[13],m=e[14],g=e[15],_=t*o-i*a,T=t*l-s*a,S=t*c-r*a,C=i*l-s*o,w=i*c-r*o,x=s*c-r*l,b=h*y-f*v,R=h*m-d*v,A=h*g-p*v,L=f*m-d*y,N=f*g-p*y,U=d*g-p*m,F=_*U-T*N+S*L+C*A-w*R+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(o*U-l*N+c*L)*z,e[1]=(s*N-i*U-r*L)*z,e[2]=(y*x-m*w+g*C)*z,e[3]=(d*w-f*x-p*C)*z,e[4]=(l*A-a*U-c*R)*z,e[5]=(t*U-s*A+r*R)*z,e[6]=(m*S-v*x-g*T)*z,e[7]=(h*x-d*S+p*T)*z,e[8]=(a*N-o*A+c*b)*z,e[9]=(i*A-t*N-r*b)*z,e[10]=(v*w-y*S+g*_)*z,e[11]=(f*S-h*w-p*_)*z,e[12]=(o*R-a*L-l*b)*z,e[13]=(t*L-i*R+s*b)*z,e[14]=(y*T-v*C-m*_)*z,e[15]=(h*C-f*T+d*_)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,v=r*f,y=a*h,m=a*f,g=o*f,_=l*c,T=l*h,S=l*f,C=i.x,w=i.y,x=i.z;return s[0]=(1-(y+g))*C,s[1]=(p+S)*C,s[2]=(v-T)*C,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(d+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(v+T)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zi.copy(this);let c=1/a,h=1/o,f=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,t.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ri,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===Ri)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===pa)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ri,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===Ri)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===pa)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yr=new I,zi=new ot,Vy=new I(0,0,0),Wy=new I(1,1,1),zs=new I,oc=new I,hi=new I,Dm=new ot,Nm=new pi,Vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qy=0,Um=new I,jr=new pi,Es=new ot,lc=new I,mo=new I,$y=new I,Xy=new pi,Bm=new I(1,0,0),Om=new I(0,1,0),Fm=new I(0,0,1),zm={type:"added"},Yy={type:"removed"},Zr={type:"childadded",child:null},Kd={type:"childremoved",child:null},Qd=!0,ef=!0,Ct=class n extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Vi,i=new pi,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ke}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Qd,this.matrixWorldAutoUpdate=ef,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Um.copy(e).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lc.copy(e):lc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(mo,lc,this.up):Es.lookAt(lc,mo,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(Es),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zm),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yy),Kd.child=e,this.dispatchEvent(Kd),Kd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Es.multiply(e.parent.matrixWorld)),e.applyMatrix4(Es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zm),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,$y),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Xy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ef}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ef=e}};Ct.DEFAULT_UP=new I(0,1,0);var Ve=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},jy={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},fr={h:0,s:0,l:0};function tf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=zy(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=tf(a,r,e+1/3),this.g=tf(a,r,e),this.b=tf(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=nx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return gt.workingToColorSpace(Un.copy(this),e),Math.round(xt(Un.r*255,0,255))*65536+Math.round(xt(Un.g*255,0,255))*256+Math.round(xt(Un.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Gt){gt.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(fr),ki.s===0&&(ki.h=fr.h),fr.s===0&&(fr.h=ki.h);let i=Xd(ki.h,fr.h,t),s=Xd(ki.s,fr.s,t),r=Xd(ki.l,fr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ae;Ae.NAMES=nx;var Lo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ya=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new I,Ts=new I,nf=new I,ws=new I,Jr=new I,Kr=new I,km=new I,sf=new I,rf=new I,af=new I,of=new Tt,lf=new Tt,cf=new Tt,ba=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hi.subVectors(e,t),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hi.subVectors(s,t),Ts.subVectors(i,t),nf.subVectors(e,t);let a=Hi.dot(Hi),o=Hi.dot(Ts),l=Hi.dot(nf),c=Ts.dot(Ts),h=Ts.dot(nf),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-p-v,v,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(a,ws.y),l.addScaledVector(o,ws.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return of.setScalar(0),lf.setScalar(0),cf.setScalar(0),of.fromBufferAttribute(e,t),lf.fromBufferAttribute(e,i),cf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(of,r.x),a.addScaledVector(lf,r.y),a.addScaledVector(cf,r.z),a}static isFrontFacing(e,t,i,s){return Hi.subVectors(i,t),Ts.subVectors(e,t),Hi.cross(Ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Hi.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,i),Kr.subVectors(r,i),sf.subVectors(e,i);let l=Jr.dot(sf),c=Kr.dot(sf);if(l<=0&&c<=0)return t.copy(i);rf.subVectors(e,s);let h=Jr.dot(rf),f=Kr.dot(rf);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Jr,a);af.subVectors(e,r);let p=Jr.dot(af),v=Kr.dot(af);if(v>=0&&p<=v)return t.copy(r);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Kr,o);let m=h*v-p*f;if(m<=0&&f-h>=0&&p-v>=0)return km.subVectors(r,s),o=(f-h)/(f-h+(p-v)),t.copy(s).addScaledVector(km,o);let g=1/(m+y+d);return a=y*g,o=d*g,t.copy(i).addScaledVector(Jr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(go),uc.subVectors(this.max,go),Qr.subVectors(e.a,go),ea.subVectors(e.b,go),ta.subVectors(e.c,go),!uf(Zy,Qr,ea,ta,uc)))return!1;ks.subVectors(ea,Qr),Hs.subVectors(ta,ea),pr.subVectors(Qr,ta);let t=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-pr.z,pr.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,pr.z,0,-pr.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-pr.y,pr.x,0];return uf(t,Qr,ea,ta,uc)?(hc.crossVectors(ks,Hs),t=[hc.x,hc.y,hc.z],uf(t,Qr,ea,ta,uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new I,new I,new I,new I,new I,new I,new I,new I],Gi=new I,cc=new On,Qr=new I,ea=new I,ta=new I,ks=new I,Hs=new I,pr=new I,go=new I,uc=new I,hc=new I,mr=new I,Zy=[1,0,0,0,1,0,0,0,1];function uf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mr.fromArray(n,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new I,dc=new ke,Jy=0,Vt=class extends os{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tp,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ex(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tx(e,this.array)}};var Do=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var No=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ky=new On,xo=new I,hf=new I,Xn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ky.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(hf)),this.expandByPoint(xo.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qy=0,Ai=new ot,df=new Ct,na=new I,di=new On,vo=new On,ns=new I,fc=new I,pc=new I,Qt=class n extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(By(e)?No:Do)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(fc.addVectors(this.boundingBox.min,di.min),pc.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(fc),this.boundingBox.expandByPoint(pc)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(fc.addVectors(di.min,vo.min),pc.addVectors(di.max,vo.max),di.expandByPoint(fc),di.expandByPoint(pc)):(di.expandByPoint(vo.min),di.expandByPoint(vo.max))}di.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ns.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ns));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ns.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(e,c),ns.add(na)),s=Math.max(s,i.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;let h=new I,f=new I,d=new I,p=new ke,v=new ke,y=new ke,m=new I,g=new I;function _(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),f.sub(h),d.sub(h),v.sub(p),y.sub(p);let N=1/(v.x*y.y-y.x*v.y);isFinite(N)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(d,-v.y).multiplyScalar(N),g.copy(d).multiplyScalar(v.x).addScaledVector(f,-y.x).multiplyScalar(N),o[R].add(m),o[A].add(m),o[L].add(m),l[R].add(g),l[A].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){let L=T[R],N=L.start,U=L.count;for(let F=N,z=Math.min(e.count,N+U);F<z;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new I,C=new I,w=new I,x=new I;function b(R){w.fromBufferAttribute(s,R),x.copy(w);let A=o[R];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),C.crossVectors(x,A);let N=C.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,N)}for(let R=0,A=i.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ns.fromBufferAttribute(e,t),ns.normalize(),e.setXYZ(t,ns.x,ns.y,ns.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,v=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let g=0;g<h;g++)d[v++]=c[p++]}return new Vt(d,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tp,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Hm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new I,Uo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ex(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tx(e,this.data.array)}},ff=new I,eb=new I,tb=new Ke,fi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ff.subVectors(i,t).cross(eb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tb.getNormalMatrix(e),s=this.coplanarPoint(ff).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nb=0,ls=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Ia,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Uf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ps=class extends ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia,_o=new I,sa=new I,ra=new I,aa=new ke,yo=new ke,ix=new ot,mc=new I,bo=new I,gc=new I,Gm=new ke,pf=new ke,Vm=new ke,Is=class extends Ct{constructor(e=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tu(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Uo(i,3,0,!1)),ia.setAttribute("uv",new Uo(i,2,3,!1))}this.geometry=ia,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),ix.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;xc(mc.set(-.5,-.5,0),ra,a,sa,s,r),xc(bo.set(.5,-.5,0),ra,a,sa,s,r),xc(gc.set(.5,.5,0),ra,a,sa,s,r),Gm.set(0,0),pf.set(1,0),Vm.set(1,1);let o=e.ray.intersectTriangle(mc,bo,gc,!1,_o);if(o===null&&(xc(bo.set(-.5,.5,0),ra,a,sa,s,r),pf.set(0,1),o=e.ray.intersectTriangle(mc,gc,bo,!1,_o),o===null))return;let l=e.ray.origin.distanceTo(_o);l<e.near||l>e.far||t.push({distance:l,point:_o.clone(),uv:ba.getInterpolation(_o,mc,bo,gc,Gm,pf,Vm,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function xc(n,e,t,i,s,r){aa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(yo.x=r*aa.x-s*aa.y,yo.y=s*aa.x+r*aa.y):yo.copy(aa),n.copy(e),n.x+=yo.x,n.y+=yo.y,n.applyMatrix4(ix)}var Rs=new I,mf=new I,vc=new I,_c=new I,_r=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,t),Rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){mf.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),_c.copy(this.origin).sub(mf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vc),o=_c.dot(this.direction),l=-_c.dot(vc),c=_c.lengthSq(),h=Math.abs(1-a*a),f,d,p,v;if(h>0)if(f=a*l-o,d=a*o-l,v=r*h,f>=0)if(d>=-v)if(d<=v){let y=1/h;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mf).addScaledVector(vc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Rs.subVectors(e.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,v=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,T=i.z-a.z,S=Math.abs(l),C=Math.abs(c),w=Math.abs(h),x,b,R,A,L,N,U,F,z,q,G,J;if(S>=C&&S>=w?(R=l,N=f,z=v,J=g,l>=0?(x=c,b=h,A=d,L=p,U=y,F=m,q=_,G=T):(x=h,b=c,A=p,L=d,U=m,F=y,q=T,G=_)):C>=w?(R=c,N=d,z=y,J=_,c>=0?(x=h,b=l,A=p,L=f,U=m,F=v,q=T,G=g):(x=l,b=h,A=f,L=p,U=v,F=m,q=g,G=T)):(R=h,N=p,z=m,J=T,h>=0?(x=l,b=c,A=f,L=d,U=v,F=y,q=g,G=_):(x=c,b=l,A=d,L=f,U=y,F=v,q=_,G=g)),R===0)return null;let $=x/R,ee=b/R,Me=1/R,Ce=A-$*N,dt=L-ee*N,K=U-$*z,Ee=F-ee*z,Ie=q-$*J,We=G-ee*J,Te=Ie*Ee-We*K,nt=Ce*We-dt*Ie,hn=K*dt-Ee*Ce;if(s){if(Te<0||nt<0||hn<0)return null}else if((Te<0||nt<0||hn<0)&&(Te>0||nt>0||hn>0))return null;let $e=Te+nt+hn;if($e===0)return null;let Lt=Me*(Te*N+nt*z+hn*J);return($e>0?Lt<0:Lt>0)?null:this.at(Lt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wm=new ot,gr=new _r,yc=new Xn,qm=new I,bc=new I,Mc=new I,Sc=new I,$m=new I,Xm=new I,Ym=new I,Ec=new ke,Tc=new ke,wc=new ke,gf=new Tt,Ac=new Tt,jm=new I,Rc=new I,re=class extends Ct{constructor(e=new Qt,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ac.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(gf.fromBufferAttribute(a[c],t),o?Ac.addScaledVector(gf,f):Ac.addScaledVector(gf.sub(i),f))}i.add(Ac)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(yc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(yc,qm)===null||gr.origin.distanceToSquared(qm)>(e.far-e.near)**2))&&(Wm.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Wm),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let m=d[v],g=a[m.materialIndex],_=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,C=T;S<C;S+=3){let w=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=Cc(this,g,e,i,c,h,f,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=v,g=y;m<g;m+=3){let _=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=Cc(this,a,e,i,c,h,f,_,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let m=d[v],g=a[m.materialIndex],_=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,C=T;S<C;S+=3){let w=S,x=S+1,b=S+2;s=Cc(this,g,e,i,c,h,f,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=v,g=y;m<g;m+=3){let _=m,T=m+1,S=m+2;s=Cc(this,a,e,i,c,h,f,_,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ib(n,e,t,i,s,r,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xs,o),l===null)return null;Rc.copy(o),Rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rc);return c<t.near||c>t.far?null:{distance:c,point:Rc.clone(),object:n}}function Cc(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,bc),n.getVertexAttribute("position",l,Mc),n.getVertexAttribute("position",c,Sc);let h=ib(n,e,t,i,bc,Mc,Sc,jm);if(h){let f=new I;ba.getBarycoord(jm,bc,Mc,Sc,f),s&&(n.getVertexAttribute("uv",o,Ec),n.getVertexAttribute("uv",l,Tc),n.getVertexAttribute("uv",c,wc),h.uv=new ke().addScaledVector(Ec,f.x).addScaledVector(Tc,f.y).addScaledVector(wc,f.z)),r&&(n.getVertexAttribute("uv1",o,Ec),n.getVertexAttribute("uv1",l,Tc),n.getVertexAttribute("uv1",c,wc),h.uv1=new ke().addScaledVector(Ec,f.x).addScaledVector(Tc,f.y).addScaledVector(wc,f.z)),a&&(n.getVertexAttribute("normal",o,$m),n.getVertexAttribute("normal",l,Xm),n.getVertexAttribute("normal",c,Ym),h.normal=new I().addScaledVector($m,f.x).addScaledVector(Xm,f.y).addScaledVector(Ym,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};ba.getNormal(bc,Mc,Sc,d.normal),h.face=d,h.barycoord=f}return h}var Mo=new Tt,Zm=new Tt,Jm=new Tt,Km=new Tt,So=new Tt,Pc=new I,xf=new Xn,Qm=new ot,vf=new _r,Bo=class extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pc),this.boundingBox.expandByPoint(Pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pc),this.boundingSphere.expandByPoint(Pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xf.copy(this.boundingSphere),xf.applyMatrix4(s),e.ray.intersectsSphere(xf)!==!1&&(Qm.copy(s).invert(),vf.copy(e.ray).applyMatrix4(Qm),!(this.boundingBox!==null&&vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(So.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,So),i.x=So.x,i.y=So.y,i.z=So.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Zm.fromBufferAttribute(s.attributes.skinIndex,e),Jm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jm.getComponent(r);if(a!==0){let o=Zm.getComponent(r);Km.copy(Mo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Km,a)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ma=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sa=class extends Bn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Kt,h=Kt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eg=new ot,sb=new ot,Oo=class n{constructor(e=[],t=[]){this.uuid=Zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:sb;eg.multiplyMatrices(o,t[r]),eg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Sa(t,e,e,Ii,ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Ma),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Fo=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new ot,tg=new ot,Ic=[],ng=new On,rb=new ot,Eo=new re,To=new Xn,mi=class extends re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),ng.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(ng)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),To.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),e.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),tg.multiplyMatrices(i,oa),Eo.matrixWorld=tg,Eo.raycast(e,Ic);for(let a=0,o=Ic.length;a<o;a++){let l=Ic[a];l.instanceId=r,l.object=this,t.push(l)}Ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,Tu,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new Xn,ab=new ke(.5,.5),Lc=new I,Vs=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],v=r[8],y=r[9],m=r[10],g=r[11],_=r[12],T=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,g-v,C-_).normalize(),s[1].setComponents(c+a,p+h,g+v,C+_).normalize(),s[2].setComponents(c+o,p+f,g+y,C+T).normalize(),s[3].setComponents(c-o,p-f,g-y,C-T).normalize(),i)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,p-d,g-m,C-S).normalize();else if(s[4].setComponents(c-l,p-d,g-m,C-S).normalize(),t===Ri)s[5].setComponents(c+l,p+d,g+m,C+S).normalize();else if(t===pa)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=ab.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Lc.x=s.normal.x>0?e.max.x:e.min.x,Lc.y=s.normal.y>0?e.max.y:e.min.y,Lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ig=new ot,nu=class n{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ig.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vs),i[s].setFromProjectionMatrix(ig,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var yr=class extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},iu=new I,su=new I,sg=new ot,wo=new _r,Dc=new Xn,_f=new I,rg=new I,Ea=class extends Ct{constructor(e=new Qt,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)iu.fromBufferAttribute(t,s-1),su.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=iu.distanceTo(su);e.setAttribute("lineDistance",new Et(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,e.ray.intersectsSphere(Dc)===!1)return;sg.copy(s).invert(),wo.copy(e.ray).applyMatrix4(sg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let y=p,m=v-1;y<m;y+=c){let g=h.getX(y),_=h.getX(y+1),T=Nc(this,e,wo,l,g,_,y);T&&t.push(T)}if(this.isLineLoop){let y=h.getX(v-1),m=h.getX(p),g=Nc(this,e,wo,l,y,m,v-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let y=p,m=v-1;y<m;y+=c){let g=Nc(this,e,wo,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Nc(this,e,wo,l,v-1,p,v-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(iu.fromBufferAttribute(o,s),su.fromBufferAttribute(o,r),t.distanceSqToSegment(iu,su,_f,rg)>i)return;_f.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_f);if(!(c<e.near||c>e.far))return{distance:c,point:rg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ag=new I,og=new I,zo=class extends Ea{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ag.fromBufferAttribute(t,s),og.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ag.distanceTo(og);e.setAttribute("lineDistance",new Et(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ko=class extends Bn{constructor(e=[],t=Ds,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends Bn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends Bn{constructor(e,t,i=qi,s,r,a,o=Kt,l=Kt,c,h=as,f=1){if(h!==as&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ho=class extends Ls{constructor(e,t=qi,i=Ds,s,r,a=Kt,o=Kt,l,c=as){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Go=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ct=class n extends Qt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2));function v(y,m,g,_,T,S,C,w,x,b,R){let A=S/x,L=C/b,N=S/2,U=C/2,F=w/2,z=x+1,q=b+1,G=0,J=0,$=new I;for(let ee=0;ee<q;ee++){let Me=ee*L-U;for(let Ce=0;Ce<z;Ce++){let dt=Ce*A-N;$[y]=dt*_,$[m]=Me*T,$[g]=F,c.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[g]=w>0?1:-1,h.push($.x,$.y,$.z),f.push(Ce/x),f.push(1-ee/b),G+=1}}for(let ee=0;ee<b;ee++)for(let Me=0;Me<x;Me++){let Ce=d+Me+z*ee,dt=d+Me+z*(ee+1),K=d+(Me+1)+z*(ee+1),Ee=d+(Me+1)+z*ee;l.push(Ce,dt,Ee),l.push(dt,K,Ee),J+=6}o.addGroup(p,J,R),p+=J,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gi=class n extends Qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=i+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rn=class n extends Qt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],v=0,y=[],m=i/2,g=0;_(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(p,2));function _(){let S=new I,C=new I,w=0,x=(t-e)/i;for(let b=0;b<=r;b++){let R=[],A=b/r,L=A*(t-e)+e;for(let N=0;N<=s;N++){let U=N/s,F=U*l+o,z=Math.sin(F),q=Math.cos(F);C.x=L*z,C.y=-A*i+m,C.z=L*q,f.push(C.x,C.y,C.z),S.set(z,x,q).normalize(),d.push(S.x,S.y,S.z),p.push(U,1-A),R.push(v++)}y.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let A=y[R][b],L=y[R+1][b],N=y[R+1][b+1],U=y[R][b+1];(e>0||R!==0)&&(h.push(A,L,U),w+=3),(t>0||R!==r-1)&&(h.push(L,N,U),w+=3)}c.addGroup(g,w,0),g+=w}function T(S){let C=v,w=new ke,x=new I,b=0,R=S===!0?e:t,A=S===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),v++;let L=v;for(let N=0;N<=s;N++){let F=N/s*l+o,z=Math.cos(F),q=Math.sin(F);x.x=R*q,x.y=m*A,x.z=R*z,f.push(x.x,x.y,x.z),d.push(0,A,0),w.x=z*.5+.5,w.y=q*.5*A+.5,p.push(w.x,w.y),v++}for(let N=0;N<s;N++){let U=C+N,F=L+N;S===!0?h.push(F,F+1,U):h.push(F+1,F,U),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ru=class n extends Qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new I,S=new I,C=new I;for(let w=0;w<t.length;w+=3)p(t[w+0],T),p(t[w+1],S),p(t[w+2],C),l(T,S,C,_)}function l(_,T,S,C){let w=C+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let R=_.clone().lerp(S,b/w),A=T.clone().lerp(S,b/w),L=w-b;for(let N=0;N<=L;N++)N===0&&b===w?x[b][N]=R:x[b][N]=R.clone().lerp(A,N/L)}for(let b=0;b<w;b++)for(let R=0;R<2*(w-b)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[b][A+1]),d(x[b+1][A]),d(x[b][A])):(d(x[b][A+1]),d(x[b+1][A+1]),d(x[b+1][A]))}}function c(_){let T=new I;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(_),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let _=new I;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let S=m(_)/2/Math.PI+.5,C=g(_)/Math.PI+.5;a.push(S,1-C)}v(),f()}function f(){for(let _=0;_<a.length;_+=6){let T=a[_+0],S=a[_+2],C=a[_+4],w=Math.max(T,S,C),x=Math.min(T,S,C);w>.9&&x<.1&&(T<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,T){let S=_*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function v(){let _=new I,T=new I,S=new I,C=new I,w=new ke,x=new ke,b=new ke;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),C.copy(_).add(T).add(S).divideScalar(3);let L=m(C);y(w,A+0,_,L),y(x,A+2,T,L),y(b,A+4,S,L)}}function y(_,T,S,C){C<0&&_.x===1&&(a[T]=_.x-1),S.x===0&&S.z===0&&(a[T]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var br=class n extends ru{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Fn=class n extends Qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,p=[],v=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let T=0;T<c;T++){let S=T*f-r;v.push(S,-_,0),y.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let T=_+c*g,S=_+c*(g+1),C=_+1+c*(g+1),w=_+1+c*g;p.push(T,S,w),p.push(S,C,w)}this.setIndex(p),this.setAttribute("position",new Et(v,3)),this.setAttribute("normal",new Et(y,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Vo=class n extends Qt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,p=new I,v=new ke;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}f+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let _=g+m,T=_,S=_+i+1,C=_+i+2,w=_+1;o.push(T,S,w),o.push(S,C,w)}}this.setIndex(o),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wi=class n extends Qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new I,d=new I,p=[],v=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],T=g/i,S=a+T*o,C=e*Math.cos(S),w=Math.sqrt(e*e-C*C),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,A=s+R*r;f.x=-w*Math.cos(A),f.y=C,f.z=w*Math.sin(A),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(R+x,1-T),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let T=h[g][_+1],S=h[g][_],C=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&p.push(T,S,w),(g!==i-1||l<Math.PI)&&p.push(S,C,w)}this.setIndex(p),this.setAttribute("position",new Et(v,3)),this.setAttribute("normal",new Et(y,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wo=class n extends Qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new I,p=new I,v=new I;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),v.subVectors(p,d).normalize(),h.push(v.x,v.y,v.z),f.push(g/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,S=(s+1)*y+m;l.push(g,_,S),l.push(_,T,S)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(lg(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function zn(n){let e={};for(let t=0;t<n.length;t++){let i=Cr(n[t]);for(let s in i)e[s]=i[s]}return e}function lg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ob(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ip(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var sx={clone:Cr,merge:zn},lb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lb,this.fragmentShader=cb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=ob(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},au=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ou=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cu=class extends Ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ef:r=e,o=2*t-i;break;case Tf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ef:a=e,l=2*i-t;break;case Tf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(i-t)/(s-t),y=v*v,m=y*v,g=-d*m+2*d*y-d*v,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*v+1,T=(-1-p)*m+(1.5+p)*y+.5*v,S=p*m-p*y;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+_*a[c+C]+T*a[l+C]+S*a[f+C];return r}},uu=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},hu=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},du=class extends Ws{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(i-t)/(s-t),y=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*v;return r}let d=o*2,p=e-1;for(let v=0;v!==o;++v){let y=a[c+v],m=a[l+v],g=p*d+v*2,_=f[g],T=f[g+1],S=e*d+v*2,C=h[S],w=h[S+1],x=hb(i,t,_,C,s);r[v]=rx(x,y,T,w,m)}return r}};function rx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ub(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=rx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ub(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Uc(e.settings)&&(i.settings={inTangents:la(e.settings.inTangents,Array),outTangents:la(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new du(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Zc:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break;case Mf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Uc(this.settings)&&(cg(this.settings.inTangents,e),cg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Uc(this.settings)&&(ug(this.settings.inTangents,e),ug(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Fy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let v=0;v!==i;++v){let y=t[f+v];if(y!==t[d+v]||y!==t[p+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ug(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Zc;var qs=class extends xi{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ao;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};fu.prototype.ValueTypeName="color";var pu=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};pu.prototype.ValueTypeName="number";var mu=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},qo=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends xi{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Ao;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};gu.prototype.ValueTypeName="vector";var Hc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(hg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!hg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function hg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Da=new xu,Ta=class{constructor(e){this.manager=e!==void 0?e:Da,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new WeakMap,vu=class extends Ta{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ca.get(a);f===void 0&&(f=[],ca.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ma("img");function l(){h(),t&&t(this);let f=ca.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}ca.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Hc.remove(`image:${e}`);let d=ca.get(this)||[];for(let p=0;p<d.length;p++){let v=d[p];v.onError&&v.onError(f)}ca.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var $o=class extends Ta{constructor(e){super(e)}load(e,t,i,s){let r=new Bn,a=new vu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},wa=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Aa=class extends wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yf=new ot,dg=new I,fg=new I,Xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dg.setFromMatrixPosition(e.matrixWorld),t.position.copy(dg),fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bc=new I,Oc=new pi,is=new I,Yo=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,Oc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Oc,is.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Bc,Oc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Oc,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new I,pg=new ke,mg=new ke,Cn=class extends Yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($d*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jc*2*Math.atan(Math.tan($d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,pg,mg),t.subVectors(mg,pg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($d*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wf=class extends Xo{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},Mr=class extends wa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},jo=class extends Yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Af=class extends Xo{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ua=-90,ha=1,Ca=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(ua,ha,e,t);s.layers=this.layers,this.add(s);let r=new Cn(ua,ha,e,t);r.layers=this.layers,this.add(r);let a=new Cn(ua,ha,e,t);a.layers=this.layers,this.add(a);let o=new Cn(ua,ha,e,t);o.layers=this.layers,this.add(o);let l=new Cn(ua,ha,e,t);l.layers=this.layers,this.add(l);let c=new Cn(ua,ha,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},_u=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sp="\\[\\]\\.:\\/",db=new RegExp("["+sp+"]","g"),rp="[^"+sp+"]",fb="[^"+sp.replace("\\.","")+"]",pb=/((?:WC+[\/:])*)/.source.replace("WC",rp),mb=/(WCOD+)?/.source.replace("WCOD",fb),gb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rp),xb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rp),vb=new RegExp("^"+pb+mb+gb+xb+"$"),_b=["material","materials","bones","map"],Fc=["__proto__","constructor","prototype"],Rf=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(db,"")}static parseTrackName(e){let t=vb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_b.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fc.includes(i)||Fc.includes(t.objectIndex)||Fc.includes(s)||Fc.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Rf;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fA=new Float32Array(1);var gg=new ot,Sr=class{constructor(e,t,i=0,s=1/0){this.ray=new _r(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gg),this}intersectObject(e,t=!0,i=[]){return Cf(e,this,i,t),i.sort(xg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Cf(e[s],this,i,t);return i.sort(xg),i}};function xg(n,e){return n.distance-e.distance}function Cf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Cf(r[a],e,t,!0)}}var Zo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Pf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ap(n,e,t,i){let s=yb(i);switch(t){case Zf:return n*e;case Tu:return n*e/s.components*s.byteLength;case wu:return n*e/s.components*s.byteLength;case js:return n*e*2/s.components*s.byteLength;case Au:return n*e*2/s.components*s.byteLength;case Jf:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case Ru:return n*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:case Lu:return Math.max(n,16)*Math.max(e,8)/4;case Cu:case Iu:return Math.max(n,8)*Math.max(e,8)/2;case Du:case Nu:case Bu:case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uu:case sl:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ju:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qu:case eh:case th:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rl:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yb(n){switch(n){case ei:case $f:return{byteLength:1,components:1};case La:case Xf:case $i:return{byteLength:2,components:1};case Su:case Eu:return{byteLength:2,components:4};case qi:case Mu:case ti:return{byteLength:4,components:1};case Yf:case jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ax(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mb(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=n.HALF_FLOAT;else if(h instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=n.SHORT;else if(h instanceof Uint32Array)v=n.UNSIGNED_INT;else if(h instanceof Int32Array)v=n.INT;else if(h instanceof Int8Array)v=n.BYTE;else if(h instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let v=1;v<d.length;v++){let y=d[p],m=d[v];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,d[p]=m)}d.length=p+1;for(let v=0,y=d.length;v<y;v++){let m=d[v];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Sb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eb=`#ifdef USE_ALPHAHASH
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
#endif`,Tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ab=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cb=`#ifdef USE_AOMAP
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
#endif`,Pb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ib=`#ifdef USE_BATCHING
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
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Db=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ub=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Ob=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$b=`#define PI 3.141592653589793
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
} // validated`,Xb=`vec3 transformedNormal = objectNormal;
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
#endif`,Yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nM=`#ifdef USE_ENVMAP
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
#endif`,iM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sM=`#ifdef USE_ENVMAP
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
#endif`,rM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cM=`#ifdef USE_GRADIENTMAP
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
}`,uM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pM=`#ifdef USE_ANISOTROPY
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
#endif`,mM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_M=`PhysicalMaterial material;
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
#endif`,yM=`uniform sampler2D dfgLUT;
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
}`,bM=`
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,EM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,TM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LM=`#if defined( USE_POINTS_UV )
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
#endif`,DM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,UM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BM=`#if defined( USE_MORPHCOLORS )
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
#endif`,OM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FM=`#ifdef USE_MORPHTARGETS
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
#endif`,zM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qM=`#ifdef USE_NORMALMAP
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
#endif`,$M=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ZM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,H1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,Y1=`#define TOON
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
}`,j1=`#define TOON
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
}`,Z1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,eS=`uniform float rotation;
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
}`,tS=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Sb,alphahash_pars_fragment:Eb,alphamap_fragment:Tb,alphamap_pars_fragment:wb,alphatest_fragment:Ab,alphatest_pars_fragment:Rb,aomap_fragment:Cb,aomap_pars_fragment:Pb,batching_pars_vertex:Ib,batching_vertex:Lb,begin_vertex:Db,beginnormal_vertex:Nb,bsdfs:Ub,iridescence_fragment:Bb,bumpmap_pars_fragment:Ob,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:zb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Hb,color_fragment:Gb,color_pars_fragment:Vb,color_pars_vertex:Wb,color_vertex:qb,common:$b,defaultnormal_vertex:Xb,displacementmap_pars_vertex:Yb,displacementmap_vertex:jb,emissivemap_fragment:Zb,emissivemap_pars_fragment:Jb,colorspace_fragment:Kb,colorspace_pars_fragment:Qb,envmap_fragment:eM,envmap_common_pars_fragment:tM,envmap_pars_fragment:nM,envmap_pars_vertex:iM,envmap_physical_pars_fragment:pM,envmap_vertex:sM,fog_vertex:rM,fog_pars_vertex:aM,fog_fragment:oM,fog_pars_fragment:lM,gradientmap_pars_fragment:cM,lightmap_pars_fragment:uM,lights_lambert_fragment:hM,lights_lambert_pars_fragment:dM,lights_pars_begin:fM,lights_toon_fragment:mM,lights_toon_pars_fragment:gM,lights_phong_fragment:xM,lights_phong_pars_fragment:vM,lights_physical_fragment:_M,lights_physical_pars_fragment:yM,lights_fragment_begin:bM,lights_fragment_maps:MM,lights_fragment_end:SM,lightprobes_pars_fragment:EM,logdepthbuf_fragment:TM,logdepthbuf_pars_fragment:wM,logdepthbuf_pars_vertex:AM,logdepthbuf_vertex:RM,map_fragment:CM,map_pars_fragment:PM,map_particle_fragment:IM,map_particle_pars_fragment:LM,metalnessmap_fragment:DM,metalnessmap_pars_fragment:NM,morphinstance_vertex:UM,morphcolor_vertex:BM,morphnormal_vertex:OM,morphtarget_pars_vertex:FM,morphtarget_vertex:zM,normal_fragment_begin:kM,normal_fragment_maps:HM,normal_pars_fragment:GM,normal_pars_vertex:VM,normal_vertex:WM,normalmap_pars_fragment:qM,clearcoat_normal_fragment_begin:$M,clearcoat_normal_fragment_maps:XM,clearcoat_pars_fragment:YM,iridescence_pars_fragment:jM,opaque_fragment:ZM,packing:JM,premultiplied_alpha_fragment:KM,project_vertex:QM,dithering_fragment:e1,dithering_pars_fragment:t1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:a1,shadowmask_pars_fragment:o1,skinbase_vertex:l1,skinning_pars_vertex:c1,skinning_vertex:u1,skinnormal_vertex:h1,specularmap_fragment:d1,specularmap_pars_fragment:f1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:v1,uv_pars_vertex:_1,uv_vertex:y1,worldpos_vertex:b1,background_vert:M1,background_frag:S1,backgroundCube_vert:E1,backgroundCube_frag:T1,cube_vert:w1,cube_frag:A1,depth_vert:R1,depth_frag:C1,distance_vert:P1,distance_frag:I1,equirect_vert:L1,equirect_frag:D1,linedashed_vert:N1,linedashed_frag:U1,meshbasic_vert:B1,meshbasic_frag:O1,meshlambert_vert:F1,meshlambert_frag:z1,meshmatcap_vert:k1,meshmatcap_frag:H1,meshnormal_vert:G1,meshnormal_frag:V1,meshphong_vert:W1,meshphong_frag:q1,meshphysical_vert:$1,meshphysical_frag:X1,meshtoon_vert:Y1,meshtoon_frag:j1,points_vert:Z1,points_frag:J1,shadow_vert:K1,shadow_frag:Q1,sprite_vert:eS,sprite_frag:tS},ll=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Er});r.uniforms.tEquirect.value=t;let a=new re(s,r),o=t.minFilter;return t.minFilter===Ar&&(t.minFilter=qn),new Ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},uh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new re(new ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ds||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=ox(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ax(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ox(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(n,e,t){return new ll(n,{minFilter:Ar,generateMipmaps:e,type:$i,colorSpace:Ro,depthBuffer:t})}function Ua(n,e,t){return new Pi({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Pn,blending:Er,depthTest:!1,depthWrite:!1})}function ax(n){return Ua(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ox(n){return Ua(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nS=256,lx=256,iS=512,cp=class{constructor(e){this._cubeMapGenerator=new uh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ah(6/r),16),nS),o=Math.min(2*a,lx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hh(a,!1,!1),i.texture.minFilter=qn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sS());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ds||e.mapping===Ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ah(s),lx),iS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sS(){return Ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ds={basic:{uniforms:zn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:zn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:zn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:zn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:zn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:zn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:zn([Se.points,Se.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:zn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:zn([Se.common,Se.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:zn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:zn([Se.sprite,Se.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:zn([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:zn([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ds.physical={uniforms:zn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var lh={r:0,b:0,g:0},rS=new ot,Rx=new Ke;Rx.set(-1,0,0,0,1,0,0,0,1);function aS(n,e,t,i,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,v=null;function y(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ds||x===Ys||x===Ko||x===Qo)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(C):w=e.get(w)}return w}function m(C){let w=C.background,x=p.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(C,x));let b=C.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new cp(n)),x.renderTarget=v.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(C){let w=!1,x=y(C);x===null?T(a,o):x&&x.isColor&&(T(x,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(C,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new re(new ct(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Cr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rS.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rx),c.material.toneMapped=gt.getTransfer(x.colorSpace)!==It,(h!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new re(new Fn(2,2),new Pi({name:"BackgroundMaterial",uniforms:Cr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=gt.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,w){C.getRGB(lh,ip(n)),t.buffers.color.setClear(lh.r,lh.g,lh.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:g,addToRenderList:_,dispose:S}}function oS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,N,U,F,z){let q=!1,G=f(L,F,U,N);r!==G&&(r=G,c(r.object)),q=p(L,F,U,z),q&&v(L,F,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(L,N,U,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,N,U,F){let z=F.wireframe===!0,q=i[N.id];q===void 0&&(q={},i[N.id]=q);let G=L.isInstancedMesh===!0?L.id:0,J=q[G];J===void 0&&(J={},q[G]=J);let $=J[U.id];$===void 0&&($={},J[U.id]=$);let ee=$[z];return ee===void 0&&(ee=d(l()),$[z]=ee),ee}function d(L){let N=[],U=[],F=[];for(let z=0;z<t;z++)N[z]=0,U[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:F,object:L,attributes:{},index:null}}function p(L,N,U,F){let z=r.attributes,q=N.attributes,G=0,J=U.getAttributes();for(let $ in J)if(J[$].location>=0){let Me=z[$],Ce=q[$];if(Ce===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),Me===void 0||Me.attribute!==Ce||Ce&&Me.data!==Ce.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function v(L,N,U,F){let z={},q=N.attributes,G=0,J=U.getAttributes();for(let $ in J)if(J[$].location>=0){let Me=q[$];Me===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor));let Ce={};Ce.attribute=Me,Me&&Me.data&&(Ce.data=Me.data),z[$]=Ce,G++}r.attributes=z,r.attributesNum=G,r.index=F}function y(){let L=r.newAttributes;for(let N=0,U=L.length;N<U;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let U=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;U[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),z[L]!==N&&(n.vertexAttribDivisor(L,N),z[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let U=0,F=N.length;U<F;U++)N[U]!==L[U]&&(n.disableVertexAttribArray(U),N[U]=0)}function T(L,N,U,F,z,q,G){G===!0?n.vertexAttribIPointer(L,N,U,z,q):n.vertexAttribPointer(L,N,U,F,z,q)}function S(L,N,U,F){y();let z=F.attributes,q=U.getAttributes(),G=N.defaultAttributeValues;for(let J in q){let $=q[J];if($.location>=0){let ee=z[J];if(ee===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let Me=ee.normalized,Ce=ee.itemSize,dt=e.get(ee);if(dt===void 0)continue;let K=dt.buffer,Ee=dt.type,Ie=dt.bytesPerElement,We=Ee===n.INT||Ee===n.UNSIGNED_INT||ee.gpuType===Mu;if(ee.isInterleavedBufferAttribute){let Te=ee.data,nt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,hn=ee.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<$.locationSize;$e++)g($.location+$e,Te.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<$.locationSize;$e++)m($.location+$e);n.bindBuffer(n.ARRAY_BUFFER,K);for(let $e=0;$e<$.locationSize;$e++)T($.location+$e,Ce/$.locationSize,Ee,Me,nt*Ie,(hn+Ce/$.locationSize*$e)*Ie,We)}else{if(ee.isInstancedBufferAttribute){for(let Te=0;Te<$.locationSize;Te++)g($.location+Te,ee.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Te=0;Te<$.locationSize;Te++)m($.location+Te);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Te=0;Te<$.locationSize;Te++)T($.location+Te,Ce/$.locationSize,Ee,Me,Ce*Ie,Ce/$.locationSize*Te*Ie,We)}}else if(G!==void 0){let Me=G[J];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv($.location,Me);break;case 3:n.vertexAttrib3fv($.location,Me);break;case 4:n.vertexAttrib4fv($.location,Me);break;default:n.vertexAttrib1fv($.location,Me)}}}}_()}function C(){R();for(let L in i){let N=i[L];for(let U in N){let F=N[U];for(let z in F){let q=F[z];for(let G in q)h(q[G].object),delete q[G];delete F[z]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let U in N){let F=N[U];for(let z in F){let q=F[z];for(let G in q)h(q[G].object),delete q[G];delete F[z]}}delete i[L.id]}function x(L){for(let N in i){let U=i[N];for(let F in U){let z=U[F];if(z[L.id]===void 0)continue;let q=z[L.id];for(let G in q)h(q[G].object),delete q[G];delete z[L.id]}}}function b(L){for(let N in i){let U=i[N],F=L.isInstancedMesh===!0?L.id:0,z=U[F];if(z!==void 0){for(let q in z){let G=z[q];for(let J in G)h(G[J].object),delete G[J];delete z[q]}delete U[F],Object.keys(U).length===0&&delete i[N]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function lS(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ii&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ei&&x!==ti&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:w}}function uS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new fi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let v=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,T=_*4,S=g.clippingState||null;l.value=S,S=h(v,d,T,p);for(let C=0;C!==T;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,v){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,v!==!0||m===null){let g=p+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=p;T!==y;++T,S+=4)a.copy(f[T]).applyMatrix4(_,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var cx=256,hS=3,dS=20,Cx=256,Px=16,fS=3,pS=new I,mS=new Ae,dh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=pS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(mS));let m=new Ca(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=v,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cx,ah(e))}_fromTexture(e,t){e.mapping===Ds||e.mapping===Ys?this._setSize(e.image.length===0?cx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),i=Math.log2(e)-hS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gS(),this._integrationMaterial=xS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Px);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-fS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function gS(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cx}u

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
	`)}function xS(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Px}},`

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
	`)}function vS(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dS}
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
	`)}function _S(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ko||p===Qo)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let y=new ll(v.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,v=p===Ko||p===Qo,y=p===Ds||p===Ys;if(v||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new dh(n)),m=v?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return v&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new dh(n)),m=v?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Ko?d.mapping=Ds:p===Qo&&(d.mapping=Ys),d}function l(d){let p=0,v=6;for(let y=0;y<v;y++)d[y]!==void 0&&p++;return p===v}function c(d){let p=d.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function yS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rs("WebGLRenderer: "+i+" extension not supported."),s}}}function bS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(v){let y=v.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function f(v){let y=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,T=m.count>=65535?No:Do,S=new T(Math.ceil(_/3)*6,1),C=S.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,R=0;b<_;b+=3){let A=x[b+0],L=x[b+1],N=x[b+2];C[R++]=A,C[R++]=L,C[R++]=L,C[R++]=N,C[R++]=N,C[R++]=A}}else{g=m.version;for(let x=0,b=0;x<_;x+=3){let R=x+0,A=x+1,L=x+2;C[b++]=R,C[b++]=A,C[b++]=A,C[b++]=L,C[b++]=L,C[b++]=R}}S.version=g;let w=r.get(v);w&&e.remove(w),r.set(v,S)}function d(v){let y=r.get(v);if(y){let m=v.index;m!==null&&y.version<m.version&&f(v)}else f(v);return r.get(v)}function p(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function MS(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*a,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=d[m];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function SS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ES(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;p===!0&&(T=1),v===!0&&(T=2),y===!0&&(T=3);let S=o.attributes.position.count*T,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*C*4*f),x=new Io(w,S,C,f);x.type=ti,x.needsUpdate=!0;let b=T*4;for(let A=0;A<f;A++){let L=m[A],N=g[A],U=_[A],F=S*C*4*A;for(let z=0;z<L.count;z++){let q=z*b;p===!0&&(s.fromBufferAttribute(L,z),w[F+q+0]=s.x,w[F+q+1]=s.y,w[F+q+2]=s.z,w[F+q+3]=0),v===!0&&(s.fromBufferAttribute(N,z),w[F+q+4]=s.x,w[F+q+5]=s.y,w[F+q+6]=s.z,w[F+q+7]=0),y===!0&&(s.fromBufferAttribute(U,z),w[F+q+8]=s.x,w[F+q+9]=s.y,w[F+q+10]=s.z,w[F+q+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new ke(S,C)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function TS(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var wS={[Of]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[zf]:"CINEON_TONE_MAPPING",[kf]:"ACES_FILMIC_TONE_MAPPING",[Gf]:"AGX_TONE_MAPPING",[Vf]:"NEUTRAL_TONE_MAPPING",[Hf]:"CUSTOM_TONE_MAPPING"};function AS(n,e,t,i,s,r){let a=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qt;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));let f=new au({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,f),p=new jo(-1,1,1,-1,0,1),v=null,y=null,m=!1,g,_=null,T=[],S=!1,C=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<T.length;b++){let R=T[b];R.setSize&&R.setSize(w,x)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,b=a.height;T.length>0&&o===null&&(o=new $n(x,b,{type:$i,depthBuffer:!1,stencilBuffer:!1}),l=new $n(x,b,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ls(x,b),r===!0&&(c.format=us,c.type=Rr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(x,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===cs&&T.length===0)return!1;if(_=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return S===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=cs,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),b=(x-C)/1e3;C=x;let R=a,A=o;for(let L=0;L<T.length;L++){let N=T[L];N.enabled!==!1&&(N.render(w,A,R,b),N.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(v!==w.outputColorSpace||y!==w.toneMapping){v=w.outputColorSpace,y=w.toneMapping,f.defines={},gt.getTransfer(v)===It&&(f.defines.SRGB_TRANSFER="");let L=wS[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(_),w.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ix=new Bn,Lx=new Ls(1,1),Dx=new Ho(1),Nx=new Io,Ux=new eu,Bx=new ko,ux=[],hx=[],dx=new Float32Array(16),fx=new Float32Array(9),px=new Float32Array(4);function Ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ux[s];if(r===void 0&&(r=new Float32Array(s),ux[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ph(n,e){let t=hx[e];t===void 0&&(t=new Int32Array(e),hx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function RS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function CS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function PS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function IS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function LS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;px.set(i),n.uniformMatrix2fv(this.addr,!1,px),_n(t,i)}}function DS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;fx.set(i),n.uniformMatrix3fv(this.addr,!1,fx),_n(t,i)}}function NS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;dx.set(i),n.uniformMatrix4fv(this.addr,!1,dx),_n(t,i)}}function US(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function BS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function OS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function FS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function zS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function HS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function GS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function mh(n){return n.version===0&&(n.compareFunction=ep,n.needsUpdate=!0),n}function VS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mh(Lx):r=Ix,t.setTexture2D(e||r,s)}function WS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ux,s)}function qS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mh(Dx):r=Bx,t.setTextureCube(e||r,s)}function $S(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Nx,s)}function XS(n){switch(n){case 5126:return RS;case 35664:return CS;case 35665:return PS;case 35666:return IS;case 35674:return LS;case 35675:return DS;case 35676:return NS;case 5124:case 35670:return US;case 35667:case 35671:return BS;case 35668:case 35672:return OS;case 35669:case 35673:return FS;case 5125:return zS;case 36294:return kS;case 36295:return HS;case 36296:return GS;case 35678:case 36198:case 36298:case 36306:case 35682:return VS;case 35679:case 36299:case 36307:return WS;case 35680:case 36300:case 36308:case 36293:return qS;case 36289:case 36303:case 36311:case 36292:return $S}}function YS(n,e){n.uniform1fv(this.addr,e)}function jS(n,e){let t=Ba(e,this.size,2);n.uniform2fv(this.addr,t)}function ZS(n,e){let t=Ba(e,this.size,3);n.uniform3fv(this.addr,t)}function JS(n,e){let t=Ba(e,this.size,4);n.uniform4fv(this.addr,t)}function KS(n,e){let t=Ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function QS(n,e){let t=Ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eE(n,e){let t=Ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tE(n,e){n.uniform1iv(this.addr,e)}function nE(n,e){n.uniform2iv(this.addr,e)}function iE(n,e){n.uniform3iv(this.addr,e)}function sE(n,e){n.uniform4iv(this.addr,e)}function rE(n,e){n.uniform1uiv(this.addr,e)}function aE(n,e){n.uniform2uiv(this.addr,e)}function oE(n,e){n.uniform3uiv(this.addr,e)}function lE(n,e){n.uniform4uiv(this.addr,e)}function cE(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=mh(Lx):a=Ix;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function uE(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ux,r[a])}function hE(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=mh(Dx):a=Bx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function dE(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nx,r[a])}function fE(n){switch(n){case 5126:return YS;case 35664:return jS;case 35665:return ZS;case 35666:return JS;case 35674:return KS;case 35675:return QS;case 35676:return eE;case 5124:case 35670:return tE;case 35667:case 35671:return nE;case 35668:case 35672:return iE;case 35669:case 35673:return sE;case 5125:return rE;case 36294:return aE;case 36295:return oE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return uE;case 35680:case 36300:case 36308:case 36293:return hE;case 36289:case 36303:case 36311:case 36292:return dE}}var up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=XS(t.type)}},hp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fE(t.type)}},dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},op=/(\w+)(\])?(\[|\.)?/g;function mx(n,e){n.seq.push(e),n.map[e.id]=e}function pE(n,e,t){let i=n.name,s=i.length;for(op.lastIndex=0;;){let r=op.exec(i),a=op.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mx(t,c===void 0?new up(o,n,e):new hp(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new dp(o),mx(t,f)),t=f}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);pE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function gx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mE=37297,gE=0;function xE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var xx=new Ke;function vE(n){gt._getMatrix(xx,gt.workingColorSpace,n);let e=`mat3( ${xx.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Co:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xE(n.getShaderSource(e),o)}else return r}function _E(n,e){let t=vE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yE={[Of]:"Linear",[Ff]:"Reinhard",[zf]:"Cineon",[kf]:"ACESFilmic",[Gf]:"AgX",[Vf]:"Neutral",[Hf]:"Custom"};function bE(n,e){let t=yE[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ch=new I;function ME(){gt.getLuminanceCoefficients(ch);let n=ch.x.toFixed(4),e=ch.y.toFixed(4),t=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function EE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function TE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ol(n){return n!==""}function _x(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wE=/^[ \t]*#include +<([\w\d./]+)>/gm;function fp(n){return n.replace(wE,AE)}function AE(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fp(t)}var RE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bx(n){return n.replace(RE,CE)}function CE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var PE={[Jo]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function IE(n){return PE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var LE={[Ys]:"ENVMAP_MODE_REFRACTION"};function DE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":LE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NE={[Bf]:"ENVMAP_BLENDING_MULTIPLY",[Fg]:"ENVMAP_BLENDING_MIX",[zg]:"ENVMAP_BLENDING_ADD"};function UE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":NE[n.combine]||"ENVMAP_BLENDING_NONE"}function BE(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=IE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=DE(t),f=UE(t),d=SE(t),p=EE(r),v=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ol).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ol).join(`
`),m.length>0&&(m+=`
`)):(y=[Mx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),m=[Mx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?ut.tonemapping_pars_fragment:"",t.toneMapping!==cs?bE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_E("linearToOutputTexel",t.outputColorSpace),ME(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),a=fp(a),a=_x(a,t),a=yx(a,t),o=fp(o),o=_x(o,t),o=yx(o,t),a=bx(a),o=bx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===np?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,T=g+m+o,S=gx(s,s.VERTEX_SHADER,_),C=gx(s,s.FRAGMENT_SHADER,T);s.attachShader(v,S),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(C)||"",F=L.trim(),z=N.trim(),q=U.trim(),G=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,C);else{let $=vx(s,S,"vertex"),ee=vx(s,C,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+$+`
`+ee)}else F!==""?Ge("WebGLProgram: Program Info Log:",F):(z===""||q==="")&&(J=!1);J&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:z,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(S),s.deleteShader(C),x=new Na(s,v),b=TE(s,v)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,mE)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gE++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=C,this}var OE=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mp(e),t.set(e,i)),i}},mp=class{constructor(e){this.id=OE++,this.code=e,this.usedTimes=0}};function FE(n){return n===js||n===sl||n===rl}function zE(n,e,t,i,s,r){let a=new va,o=new pp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,b,R,A,L,N){let U=A.fog,F=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||z,q),J=d[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Me=ee!==void 0?ee.length:0,Ce=0;F.morphAttributes.position!==void 0&&(Ce=1),F.morphAttributes.normal!==void 0&&(Ce=2),F.morphAttributes.color!==void 0&&(Ce=3);let dt,K,Ee,Ie;if(J){let be=ds[J];dt=be.vertexShader,K=be.fragmentShader}else{dt=x.vertexShader,K=x.fragmentShader;let be=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,be,lt),Ee=be.id,Ie=lt.id}let We=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,hn=L.isBatchedMesh===!0,$e=!!x.map,Lt=!!x.matcap,qt=!!G,pt=qt&&G.isPMREMTexture===!0,An=!!x.aoMap,nn=!!x.lightMap,Si=!!x.bumpMap&&x.wireframe===!1,$t=!!x.normalMap,Bi=!!x.displacementMap,Rn=!!x.emissiveMap,ui=!!x.metalnessMap,Ei=!!x.roughnessMap,Ti=x.anisotropy>0,O=x.clearcoat>0,wi=x.diffuseRoughness>0,Xt=x.dispersion>0,Yt=x.retroreflectivity>0,pe=x.iridescence>0,gn=x.sheen>0,Xe=x.transmission>0,Qe=Ti&&!!x.anisotropyMap,P=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,te=wi&&!!x.diffuseRoughnessMap,Q=pe&&!!x.iridescenceMap,de=pe&&!!x.iridescenceThicknessMap,me=gn&&!!x.sheenColorMap,j=gn&&!!x.sheenRoughnessMap,Z=!!x.specularMap,fe=!!x.specularColorMap,Pe=!!x.specularIntensityMap,D=Xe&&!!x.transmissionMap,X=Xe&&!!x.thicknessMap,ne=!!x.gradientMap,ae=!!x.alphaMap,ve=x.alphaTest>0,ye=!!x.alphaHash,Ye=!!x.extensions,ie=cs;x.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ie=n.toneMapping);let at=pt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:K,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:hn,batchingColor:hn&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:Lt,envMap:qt,envMapMode:qt&&G.mapping,envMapPMREM:pt,envMapMaxLod:pt?at.length-1:null,envMapSize:pt?at[0].width:null,aoMap:An,lightMap:nn,bumpMap:Si,normalMap:$t,displacementMap:Bi,emissiveMap:Rn,normalMapObjectSpace:$t&&x.normalMapType===Vg,normalMapTangentSpace:$t&&x.normalMapType===rh,packedNormalMap:$t&&x.normalMapType===rh&&FE(x.normalMap.format),metalnessMap:ui,roughnessMap:Ei,anisotropy:Ti,anisotropyMap:Qe,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:wi,diffuseRoughnessMap:te,dispersion:Xt,retroreflection:Yt,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:gn,sheenColorMap:me,sheenRoughnessMap:j,specularMap:Z,specularColorMap:fe,specularIntensityMap:Pe,transmission:Xe,transmissionMap:D,thicknessMap:X,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Ia&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ve,alphaHash:ye,combine:x.combine,mapUv:$e&&p(x.map.channel),aoMapUv:An&&p(x.aoMap.channel),lightMapUv:nn&&p(x.lightMap.channel),bumpMapUv:Si&&p(x.bumpMap.channel),normalMapUv:$t&&p(x.normalMap.channel),displacementMapUv:Bi&&p(x.displacementMap.channel),emissiveMapUv:Rn&&p(x.emissiveMap.channel),metalnessMapUv:ui&&p(x.metalnessMap.channel),roughnessMapUv:Ei&&p(x.roughnessMap.channel),anisotropyMapUv:Qe&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(x.sheenRoughnessMap.channel),specularMapUv:Z&&p(x.specularMap.channel),specularColorMapUv:fe&&p(x.specularColorMap.channel),specularIntensityMapUv:Pe&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:X&&p(x.thicknessMap.channel),alphaMapUv:ae&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||Ti),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&($e||ae),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&$t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:Rn&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vt,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||hn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=d[x.type],R;if(b){let A=ds[b];R=sx.clone(A.uniforms)}else R=x.uniforms;return R}function T(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new BE(n,b,x,s),c.push(R),h.set(b,R)),R}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:w}}function kE(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function HE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ex(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,v,y,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:v,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=v,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,p,v,y,m,g,_){_.reversedDepth===!0&&(m=-m);let T=o(d,p,v,y,m,g);v.transmission>0?i.push(T):v.transparent===!0?s.push(T):t.push(T)}function c(d,p,v,y,m,g){let _=o(d,p,v,y,m,g);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||HE),i.length>1&&i.sort(p||Sx),s.length>1&&s.sort(p||Sx)}function f(){for(let d=e,p=n.length;d<p;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function GE(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Ex,n.set(i,[a])):s>=r.length?(a=new Ex,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function VE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function WE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qE=0;function $E(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function XE(n){let e=new VE,t=WE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ot,a=new ot;function o(c){let h=0,f=0,d=0,p=0,v=0,y=0,m=0,g=0,_=0,T=0,S=0,C=0,w=0,x=0,b=0,R=0;c.sort($E);for(let L=0,N=c.length;L<N;L++){let U=c[L],F=U.color,z=U.intensity,q=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===js?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=F.r*z,f+=F.g*z,d+=F.b*z;else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[v]=ee,i.sunShadowMap[v]=G;let Me=$.getViewportCount();for(let Ce=0;Ce<Me;Ce++)i.sunShadowMatrix[y+Ce]=$.getMatrix(Ce),i.sunShadowCascade[y+Ce]=$._cascadeData[Ce];y+=Me,v++}i.sun[p]=J,p++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=U.shadow.matrix,C++}i.directional[m]=J,m++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(F).multiplyScalar(z),J.distance=q,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[_]=J;let $=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,$.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[_]=$.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=G,x++}_++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(F).multiplyScalar(z),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[T]=J,T++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let $=U.shadow,ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=U.shadow.matrix,w++}i.point[g]=J,g++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(z),J.groundColor.copy(U.groundColor).multiplyScalar(z),i.hemi[S]=J,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==T||A.hemiLength!==S||A.numSunShadows!==v||A.numDirectionalShadows!==C||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=m,i.spot.length=_,i.rectArea.length=T,i.point.length=g,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=T,A.hemiLength=S,A.numSunShadows=v,A.numDirectionalShadows=C,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=b,i.version=qE++)}function l(c,h){let f=0,d=0,p=0,v=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let S=c[_];if(S.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(S.isSpotLight){let C=i.spot[v];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),v++}else if(S.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Tx(n){let e=new XE(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function YE(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Tx(n),e.set(s,[o])):r>=a.length?(o=new Tx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var jE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZE=`uniform sampler2D shadow_pass;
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
}`,JE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],KE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],wx=new ot,al=new I,lp=new I;function QE(n,e,t){let i=new Vs,s=new ke,r=new ke,a=new Tt,o=new ou,l=new lu,c={},h=t.maxTextureSize,f={[Xs]:Pn,[Pn]:Xs,[vt]:vt},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:jE,fragmentShader:ZE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new Qt;v.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new re(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===yu&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jo);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Er),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=w.length;F<z;F++){let q=w[F],G=q.shadow;if(G===void 0){Ge("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let J=G.getFrameExtents();s.multiply(J),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,G.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Pa){if(q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new $n(s.x,s.y,{format:js,type:$i,minFilter:qn,magFilter:qn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Ls(s.x,s.y,ti),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=as,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt}else q.isPointLight?(G.map=new ll(s.x),G.map.depthTexture=new Ho(s.x,qi)):(G.map=new $n(s.x,s.y),G.map.depthTexture=new Ls(s.x,s.y,qi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=as,this.type===Jo?(G.map.depthTexture.compareFunction=$?Qf:Kf,G.map.depthTexture.minFilter=qn,G.map.depthTexture.magFilter=qn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,b);let Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Ce=0;Ce<ee;Ce++){let dt=G.getCamera(Ce);if(q.isPointLight){let K=G.camera,Ee=G.matrix,Ie=q.distance||K.far;Ie!==K.far&&(K.far=Ie,K.updateProjectionMatrix()),al.setFromMatrixPosition(q.matrixWorld),K.position.copy(al),lp.copy(K.position),lp.add(JE[Ce]),K.up.copy(KE[Ce]),K.lookAt(lp),K.updateMatrixWorld(),Ee.makeTranslation(-al.x,-al.y,-al.z),wx.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(wx,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(G.map),n.clear());let K=G.getViewport(Ce);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}i=G.getFrustum(Ce),S(x,b,dt,q,Me,this.type)}G.isPointLightShadow!==!0&&this.type===Pa&&_(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,L)};function _(w,x){let b=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new $n(s.x,s.y,{format:js,type:$i}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,b,p,y,null)}function T(w,x,b,R){let A=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,U=x.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let z=F[U];z===void 0&&(z=A.clone(),F[U]=z,x.addEventListener("dispose",C)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Pa?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=b}return A}function S(w,x,b,R,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Pa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=e.update(w),z=w.material;if(Array.isArray(z)){let q=F.groups;for(let G=0,J=q.length;G<J;G++){let $=q[G],ee=z[$.materialIndex];if(ee&&ee.visible){let Me=T(w,ee,R,L);w.onBeforeShadow(n,w,x,b,F,Me,$),n.renderBufferDirect(b,null,F,Me,w,$),w.onAfterShadow(n,w,x,b,F,Me,$)}}}else if(z.visible){let q=T(w,z,R,L);w.onBeforeShadow(n,w,x,b,F,q,null),n.renderBufferDirect(b,null,F,q,w,null),w.onAfterShadow(n,w,x,b,F,q,null)}}let U=w.children;for(let F=0,z=U.length;F<z;F++)S(U[F],x,b,R,A,L)}function C(w){w.target.removeEventListener("dispose",C);for(let b in c){let R=c[b],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function eT(n,e){function t(){let D=!1,X=new Tt,ne=null,ae=new Tt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){D=ve},setClear:function(ve,ye,Ye,ie,at){at===!0&&(ve*=ie,ye*=ie,Ye*=ie),X.set(ve,ye,Ye,ie),ae.equals(X)===!1&&(n.clearColor(ve,ye,Ye,ie),ae.copy(X))},reset:function(){D=!1,ne=null,ae.set(-1,0,0,0)}}}function i(){let D=!1,X=!1,ne=null,ae=null,ve=null;return{setReversed:function(ye){if(X!==ye){let Ye=e.get("EXT_clip_control");ye?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),X=ye;let ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return X},setTest:function(ye){ye?Te(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!D&&(n.depthMask(ye),ne=ye)},setFunc:function(ye){if(X&&(ye=Qg[ye]),ae!==ye){switch(ye){case Gc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case fa:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case $c:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=ye}},setLocked:function(ye){D=ye},setClear:function(ye){ve!==ye&&(ve=ye,X&&(ye=1-ye),n.clearDepth(ye))},reset:function(){D=!1,ne=null,ae=null,ve=null,X=!1}}}function s(){let D=!1,X=null,ne=null,ae=null,ve=null,ye=null,Ye=null,ie=null,at=null;return{setTest:function(Oe){D||(Oe?Te(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Oe){X!==Oe&&!D&&(n.stencilMask(Oe),X=Oe)},setFunc:function(Oe,be,lt){(ne!==Oe||ae!==be||ve!==lt)&&(n.stencilFunc(Oe,be,lt),ne=Oe,ae=be,ve=lt)},setOp:function(Oe,be,lt){(ye!==Oe||Ye!==be||ie!==lt)&&(n.stencilOp(Oe,be,lt),ye=Oe,Ye=be,ie=lt)},setLocked:function(Oe){D=Oe},setClear:function(Oe){at!==Oe&&(n.clearStencil(Oe),at=Oe)},reset:function(){D=!1,X=null,ne=null,ae=null,ve=null,ye=null,Ye=null,ie=null,at=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,v=[],y=null,m=!1,g=null,_=null,T=null,S=null,C=null,w=null,x=null,b=new Ae(0,0,0),R=0,A=!1,L=null,N=null,U=null,F=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),G=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=J>=2);let ee=null,Me={},Ce=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),K=new Tt().fromArray(Ce),Ee=new Tt().fromArray(dt);function Ie(D,X,ne,ae){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(D,ye),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<ne;Ye++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(X+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let We={};We[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(fa),$t(!1),Bi(If),Te(n.CULL_FACE),nn(Er);function Te(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function nt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function hn(D,X){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===X&&d[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),d[n.DRAW_FRAMEBUFFER]=X,d[n.READ_FRAMEBUFFER]=X,!0):d[D]===X?!1:(n.bindFramebuffer(D,X),d[D]=X,!0)}function $e(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function Lt(D,X){let ne=v,ae=!1;if(D){ne=p.get(X),ne===void 0&&(ne=[],p.set(X,ne));let ve=D.textures;if(ne.length!==ve.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ye=ve.length;ye<Ye;ye++)ne[ye]=n.COLOR_ATTACHMENT0+ye;ne.length=ve.length,ae=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ne)}function qt(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let pt={[wr]:n.FUNC_ADD,[bg]:n.FUNC_SUBTRACT,[Mg]:n.FUNC_REVERSE_SUBTRACT};pt[Sg]=n.MIN,pt[Eg]=n.MAX;let An={[Tg]:n.ZERO,[wg]:n.ONE,[Ag]:n.SRC_COLOR,[Nf]:n.SRC_ALPHA,[Dg]:n.SRC_ALPHA_SATURATE,[Ig]:n.DST_COLOR,[Cg]:n.DST_ALPHA,[Rg]:n.ONE_MINUS_SRC_COLOR,[Uf]:n.ONE_MINUS_SRC_ALPHA,[Lg]:n.ONE_MINUS_DST_COLOR,[Pg]:n.ONE_MINUS_DST_ALPHA,[Ng]:n.CONSTANT_COLOR,[Ug]:n.ONE_MINUS_CONSTANT_COLOR,[Bg]:n.CONSTANT_ALPHA,[Og]:n.ONE_MINUS_CONSTANT_ALPHA};function nn(D,X,ne,ae,ve,ye,Ye,ie,at,Oe){if(D===Er){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(Te(n.BLEND),m=!0),D!==yg){if(D!==g||Oe!==A){if((_!==wr||C!==wr)&&(n.blendEquation(n.FUNC_ADD),_=wr,C=wr),Oe)switch(D){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case Lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lf:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",D);break}T=null,S=null,w=null,x=null,b.set(0,0,0),R=0,g=D,A=Oe}return}ve=ve||X,ye=ye||ne,Ye=Ye||ae,(X!==_||ve!==C)&&(n.blendEquationSeparate(pt[X],pt[ve]),_=X,C=ve),(ne!==T||ae!==S||ye!==w||Ye!==x)&&(n.blendFuncSeparate(An[ne],An[ae],An[ye],An[Ye]),T=ne,S=ae,w=ye,x=Ye),(ie.equals(b)===!1||at!==R)&&(n.blendColor(ie.r,ie.g,ie.b,at),b.copy(ie),R=at),g=D,A=!1}function Si(D,X){D.side===vt?nt(n.CULL_FACE):Te(n.CULL_FACE);let ne=D.side===Pn;X&&(ne=!ne),$t(ne),D.blending===Ia&&D.transparent===!1?nn(Er):nn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ui(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Bi(D){D!==vg?(Te(n.CULL_FACE),D!==N&&(D===If?n.cullFace(n.BACK):D===_g?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),N=D}function Rn(D){D!==U&&(G&&n.lineWidth(D),U=D)}function ui(D,X,ne){D?(Te(n.POLYGON_OFFSET_FILL),(F!==X||z!==ne)&&(F=X,z=ne,a.getReversed()&&(X=-X,ne=-ne),n.polygonOffset(X,ne))):nt(n.POLYGON_OFFSET_FILL)}function Ei(D){D?Te(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Ti(D){D===void 0&&(D=n.TEXTURE0+q-1),ee!==D&&(n.activeTexture(D),ee=D)}function O(D,X,ne){ne===void 0&&(ee===null?ne=n.TEXTURE0+q-1:ne=ee);let ae=Me[ne];ae===void 0&&(ae={type:void 0,texture:void 0},Me[ne]=ae),(ae.type!==D||ae.texture!==X)&&(ee!==ne&&(n.activeTexture(ne),ee=ne),n.bindTexture(D,X||We[D]),ae.type=D,ae.texture=X)}function wi(){let D=Me[ee];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xt(){try{n.compressedTexImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function pe(){try{n.texSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function gn(){try{n.texSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function P(){try{n.texStorage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function M(){try{n.texStorage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function k(){try{n.texImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function te(){try{n.texImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Q(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function de(D,X){f[D]!==X&&(n.pixelStorei(D,X),f[D]=X)}function me(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function j(D){Ee.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ee.copy(D))}function Z(D,X){let ne=c.get(X);ne===void 0&&(ne=new WeakMap,c.set(X,ne));let ae=ne.get(D);ae===void 0&&(ae=n.getUniformBlockIndex(X,D.name),n.uniformBlockBinding(X,ae,ae),ne.set(D,ae))}function fe(D,X,ne){let ve=c.get(X).get(D);l[ve]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,Me={},d={},l={},p=new WeakMap,v=[],y=null,m=!1,g=null,_=null,T=null,S=null,C=null,w=null,x=null,b=new Ae(0,0,0),R=0,A=!1,L=null,N=null,U=null,F=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:nt,bindFramebuffer:hn,getBoundFramebuffer:$e,drawBuffers:Lt,useProgram:qt,setBlending:nn,setMaterial:Si,setFlipSided:$t,setCullFace:Bi,setLineWidth:Rn,setPolygonOffset:ui,setScissorTest:Ei,activeTexture:Ti,bindTexture:O,unbindTexture:wi,compressedTexImage2D:Xt,compressedTexImage3D:Yt,texImage2D:k,texImage3D:te,pixelStorei:de,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:fe,texStorage2D:P,texStorage3D:M,texSubImage2D:pe,texSubImage3D:gn,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Qe,scissor:me,viewport:j,reset:Pe}}function tT(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,f=new Set,d,p=new WeakMap,v=new Set,y=new FinalizationRegistry(P=>v.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return m?new OffscreenCanvas(P,M):ma("canvas")}function _(P,M,k){let te=1,Q=Qe(P);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let de=Math.floor(te*Q.width),me=Math.floor(te*Q.height);d===void 0&&(d=g(de,me));let j=M?g(de,me):d;return j.width=de,j.height=me,j.getContext("2d").drawImage(P,0,0,de,me),Ge("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+me+")."),j}else return"data"in P&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function T(P){return P.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){n.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,M,k,te,Q,de=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me;te&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8),k===n.UNSIGNED_SHORT&&me&&(j=me.R16_EXT),k===n.SHORT&&me&&(j=me.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),M===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8),k===n.UNSIGNED_SHORT&&me&&(j=me.RG16_EXT),k===n.SHORT&&me&&(j=me.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&me&&(j=me.RGB16_EXT),k===n.SHORT&&me&&(j=me.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let Z=de?Co:gt.getTransfer(Q);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=Z===It?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&me&&(j=me.RGBA16_EXT),k===n.SHORT&&me&&(j=me.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,M){let k;return P?M===null||M===qi||M===Rr?k=n.DEPTH24_STENCIL8:M===ti?k=n.DEPTH32F_STENCIL8:M===La&&(k=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===Rr?k=n.DEPTH_COMPONENT24:M===ti?k=n.DEPTH_COMPONENT32F:M===La&&(k=n.DEPTH_COMPONENT16),k}function b(P,M){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kt&&P.minFilter!==qn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function R(P){let M=new WeakRef(P);i.get(P).__ref=M,v.add(M),y.register(P,M,M)}function A(P){let M=i.get(P).__ref;M!==void 0&&(v.delete(M),y.unregister(M))}function L(P){U(P.target)}function N(P){F(P.target)}function U(P){P.removeEventListener("dispose",L),A(P),q(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function F(P){P.removeEventListener("dispose",N),A(P),J(P)}function z(){for(let P of v){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):U(M))}v.clear(),f.clear()}function q(P){let M=i.get(P);if(M.__webglInit===void 0)return;let k=P.source,te=p.get(k);if(te){let Q=te[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(P),Object.keys(te).length===0&&p.delete(k)}i.remove(P)}function G(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let k=P.source,te=p.get(k);delete te[M.__cacheKey],a.memory.textures--}function J(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&U(k),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let de=0;de<M.__webglFramebuffer[Q].length;de++)n.deleteFramebuffer(M.__webglFramebuffer[Q][de]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=P.textures;for(let Q=0,de=te.length;Q<de;Q++){let me=i.get(te[Q]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(P)}let $=0;function ee(){$=0}function Me(){return $}function Ce(P){$=P}function dt(){let P=$;return P>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function K(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function Ee(P,M){let k=i.get(P);if(P.isVideoTexture&&gn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let te=P.image;if(te===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{nn(k,P,M);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Ie(P,M){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){nn(k,P,M);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function We(P,M){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){nn(k,P,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function Te(P,M){let k=i.get(P);if(P.version>0&&k.__version!==P.version){Si(k,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let nt={[vr]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[jc]:n.MIRRORED_REPEAT},hn={[Kt]:n.NEAREST,[bu]:n.NEAREST_MIPMAP_NEAREST,[qf]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[Hg]:n.LINEAR_MIPMAP_NEAREST,[Ar]:n.LINEAR_MIPMAP_LINEAR},$e={[qg]:n.NEVER,[ep]:n.ALWAYS,[$g]:n.LESS,[Kf]:n.LEQUAL,[Xg]:n.EQUAL,[Qf]:n.GEQUAL,[Yg]:n.GREATER,[jg]:n.NOTEQUAL};function Lt(P,M){let k=M.magFilter,te=M.minFilter;if(M.type===ti&&M.format!==as&&M.format!==us&&e.has("OES_texture_float_linear")===!1&&((k!==Kt||te!==Kt&&te!==bu)&&rs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Kt,te=te!==Kt&&te!==qn&&M.mipmaps.length>0?bu:Kt),n.texParameteri(P,n.TEXTURE_WRAP_S,nt[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,nt[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,nt[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,hn[k]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,hn[te]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kt||M.minFilter!==qf&&M.minFilter!==Ar||M.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function qt(P,M){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",L),R(M));let te=M.source,Q=p.get(te);Q===void 0&&(Q={},p.set(te,Q));let de=K(M);if(de!==P.__cacheKey){Q[de]===void 0&&(Q[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[de].usedTimes++;let me=Q[P.__cacheKey];me!==void 0&&(Q[P.__cacheKey].usedTimes--,me.usedTimes===0&&G(M)),P.__cacheKey=de,P.__webglTexture=Q[de].texture}return k}function pt(P,M,k){return Math.floor(Math.floor(P/k)/M)}function An(P,M,k,te){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,te,M.data);else{de.sort((Pe,D)=>Pe.start-D.start);let me=0;for(let Pe=1;Pe<de.length;Pe++){let D=de[me],X=de[Pe],ne=D.start+D.count,ae=pt(X.start,M.width,4),ve=pt(D.start,M.width,4);X.start<=ne+1&&ae===ve&&pt(X.start+X.count-1,M.width,4)===ae?D.count=Math.max(D.count,X.start+X.count-D.start):(++me,de[me]=X)}de.length=me+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Pe=0,D=de.length;Pe<D;Pe++){let X=de[Pe],ne=Math.floor(X.start/4),ae=Math.ceil(X.count/4),ve=ne%M.width,ye=Math.floor(ne/M.width),Ye=ae,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ve,ye,Ye,ie,k,te,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function nn(P,M,k){let te=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=n.TEXTURE_3D);let Q=qt(P,M),de=M.source;t.bindTexture(te,P.__webglTexture,n.TEXTURE0+k);let me=i.get(de);if(de.version!==me.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=gt.getPrimaries(gt.workingColorSpace),at=M.colorSpace===Ns?null:gt.getPrimaries(M.colorSpace),Oe=M.colorSpace===Ns||ie===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=_(M.image,!1,s.maxTextureSize);Z=Xe(M,Z);let fe=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),D=w(M.internalFormat,fe,Pe,M.normalized,M.colorSpace,M.isVideoTexture);Lt(te,M);let X,ne=M.mipmaps,ae=M.isVideoTexture!==!0,ve=me.__version===void 0||Q===!0,ye=de.dataReady,Ye=b(M,Z);if(M.isDepthTexture)D=x(M.format===us,M.type),ve&&(ae?t.texStorage2D(n.TEXTURE_2D,1,D,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,D,Z.width,Z.height,0,fe,Pe,null));else if(M.isDataTexture)if(ne.length>0){ae&&ve&&t.texStorage2D(n.TEXTURE_2D,Ye,D,ne[0].width,ne[0].height);for(let ie=0,at=ne.length;ie<at;ie++)X=ne[ie],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,fe,Pe,X.data):t.texImage2D(n.TEXTURE_2D,ie,D,X.width,X.height,0,fe,Pe,X.data);M.generateMipmaps=!1}else ae?(ve&&t.texStorage2D(n.TEXTURE_2D,Ye,D,Z.width,Z.height),ye&&An(M,Z,fe,Pe)):t.texImage2D(n.TEXTURE_2D,0,D,Z.width,Z.height,0,fe,Pe,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,D,ne[0].width,ne[0].height,Z.depth);for(let ie=0,at=ne.length;ie<at;ie++)if(X=ne[ie],M.format!==Ii)if(fe!==null)if(ae){if(ye)if(M.layerUpdates.size>0){let Oe=ap(X.width,X.height,M.format,M.type);for(let be of M.layerUpdates){let lt=X.data.subarray(be*Oe/X.data.BYTES_PER_ELEMENT,(be+1)*Oe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,be,X.width,X.height,1,fe,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Z.depth,fe,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,D,X.width,X.height,Z.depth,0,X.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Z.depth,fe,Pe,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,D,X.width,X.height,Z.depth,0,fe,Pe,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&ve&&t.texStorage2D(n.TEXTURE_2D,Ye,D,ne[0].width,ne[0].height);for(let ie=0,at=ne.length;ie<at;ie++)X=ne[ie],M.format!==Ii?fe!==null?ae?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,fe,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,D,X.width,X.height,0,X.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,fe,Pe,X.data):t.texImage2D(n.TEXTURE_2D,ie,D,X.width,X.height,0,fe,Pe,X.data)}else if(M.isDataArrayTexture)if(ae){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,D,Z.width,Z.height,Z.depth),ye)if(M.layerUpdates.size>0){let ie=ap(Z.width,Z.height,M.format,M.type);for(let at of M.layerUpdates){let Oe=Z.data.subarray(at*ie/Z.data.BYTES_PER_ELEMENT,(at+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,Z.width,Z.height,1,fe,Pe,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,fe,Pe,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Z.width,Z.height,Z.depth,0,fe,Pe,Z.data);else if(M.isData3DTexture)ae?(ve&&t.texStorage3D(n.TEXTURE_3D,Ye,D,Z.width,Z.height,Z.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,fe,Pe,Z.data)):t.texImage3D(n.TEXTURE_3D,0,D,Z.width,Z.height,Z.depth,0,fe,Pe,Z.data);else if(M.isFramebufferTexture){if(ve)if(ae)t.texStorage2D(n.TEXTURE_2D,Ye,D,Z.width,Z.height);else{let ie=Z.width,at=Z.height;for(let Oe=0;Oe<Ye;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,D,ie,at,0,fe,Pe,null),ie>>=1,at>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),f.add(M),ie.onpaint=lt=>{let dn=lt.changedElements;for(let Oi of f)dn.includes(Oi.image)&&(Oi.needsUpdate=!0)},ie.requestPaint();return}let at;try{at=ie.getElementImageDefaultSize(Z)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ie.requestPaint();return}let Oe=Math.ceil(at.width),be=Math.ceil(at.height);if(Oe===0||be===0)return;(ve||P.__width!==Oe||P.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,be,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Oe,P.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Oe,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&ve){let ie=Qe(ne[0]);t.texStorage2D(n.TEXTURE_2D,Ye,D,ie.width,ie.height)}for(let ie=0,at=ne.length;ie<at;ie++)X=ne[ie],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe,Pe,X):t.texImage2D(n.TEXTURE_2D,ie,D,fe,Pe,X);M.generateMipmaps=!1}else if(ae){if(ve){let ie=Qe(Z);t.texStorage2D(n.TEXTURE_2D,Ye,D,ie.width,ie.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Pe,Z)}else t.texImage2D(n.TEXTURE_2D,0,D,fe,Pe,Z);T(M)&&M.mipmapsAutoUpdate===!0&&S(te),me.__version=de.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Si(P,M,k){if(M.image.length!==6)return;let te=qt(P,M),Q=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let de=i.get(Q);if(Q.version!==de.__version||te===!0){t.activeTexture(n.TEXTURE0+k);let me=gt.getPrimaries(gt.workingColorSpace),j=M.colorSpace===Ns?null:gt.getPrimaries(M.colorSpace),Z=M.colorSpace===Ns||me===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!fe&&!Pe?D[be]=_(M.image[be],!0,s.maxCubemapSize):D[be]=Pe?M.image[be].image:M.image[be],D[be]=Xe(M,D[be]);let X=D[0],ne=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),ve=w(M.internalFormat,ne,ae,M.normalized,M.colorSpace),ye=M.isVideoTexture!==!0,Ye=de.__version===void 0||te===!0,ie=Q.dataReady,at=b(M,X);Lt(n.TEXTURE_CUBE_MAP,M);let Oe;if(M.isDepthTexture){if(ve=x(M.format===us,M.type),Ye)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,X.width,X.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,X.width,X.height,0,ne,ae,null)}else if(fe){ye&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,ve,X.width,X.height);for(let be=0;be<6;be++){Oe=D[be].mipmaps;for(let lt=0;lt<Oe.length;lt++){let dn=Oe[lt];M.format!==Ii?ne!==null?ye?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,0,0,dn.width,dn.height,ne,dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,ve,dn.width,dn.height,0,dn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,0,0,dn.width,dn.height,ne,ae,dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,ve,dn.width,dn.height,0,ne,ae,dn.data)}}}else{if(Oe=M.mipmaps,ye&&Ye){Oe.length>0&&at++;let be=Qe(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,ve,be.width,be.height)}for(let be=0;be<6;be++)if(Pe){ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,ne,ae,D[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,D[be].width,D[be].height,0,ne,ae,D[be].data);for(let lt=0;lt<Oe.length;lt++){let Oi=Oe[lt].image[be].image;ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,0,0,Oi.width,Oi.height,ne,ae,Oi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,ve,Oi.width,Oi.height,0,ne,ae,Oi.data)}}else{ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne,ae,D[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,ne,ae,D[be]);for(let lt=0;lt<Oe.length;lt++){let dn=Oe[lt];ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,0,0,ne,ae,dn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,ve,ne,ae,dn.image[be])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function $t(P,M,k,te,Q,de){let me=r.convert(k.format,k.colorSpace),j=r.convert(k.type),Z=w(k.internalFormat,me,j,k.normalized,k.colorSpace),fe=i.get(M),Pe=i.get(k);if(Pe.__renderTarget=M,!fe.__hasExternalTextures){let D=Math.max(1,M.width>>de),X=Math.max(1,M.height>>de);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,Z,D,X,M.depth,0,me,j,null):t.texImage2D(Q,de,Z,D,X,0,me,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,Pe.__webglTexture,0,Yt(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,Pe.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bi(P,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let te=M.depthTexture,Q=te&&te.isDepthTexture?te.type:null,de=x(M.stencilBuffer,Q),me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(M),de,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(M),de,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,de,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,P)}else{let te=M.textures;for(let Q=0;Q<te.length;Q++){let de=te[Q],me=r.convert(de.format,de.colorSpace),j=r.convert(de.type),Z=w(de.internalFormat,me,j,de.normalized,de.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(M),Z,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rn(P,M,k){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let de=te?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),te?Te(M.depthTexture,0):Ee(M.depthTexture,0);let me=Q.__webglTexture,j=Yt(M),Z=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,fe=M.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===as)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Z,me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,Z,me,0);else if(M.depthTexture.format===us)pe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Z,me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ui(P){let M=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let te=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=te}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Rn(M.__webglFramebuffer[te],P,te);else P.texture.mipmaps.length>0?Rn(M.__webglFramebuffer[0],P,0):Rn(M.__webglFramebuffer,P,0);else if(k){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=n.createRenderbuffer(),Bi(M.__webglDepthbuffer[te],P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Bi(M.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ei(P,M,k){let te=i.get(P);M!==void 0&&$t(te.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ui(P)}function Ti(P){let M=P.texture,k=i.get(P),te=i.get(M);P.addEventListener("dispose",N),R(P);let Q=P.textures,de=P.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=M.version,a.memory.textures++),de){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[j][Z]=n.createFramebuffer()}else k.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[j]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(me)for(let j=0,Z=Q.length;j<Z;j++){let fe=i.get(Q[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&pe(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let Z=Q[j];k.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let fe=r.convert(Z.format,Z.colorSpace),Pe=r.convert(Z.type),D=w(Z.internalFormat,fe,Pe,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),X=Yt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Bi(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)$t(k.__webglFramebuffer[j][Z],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Z);else $t(k.__webglFramebuffer[j],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let j=0,Z=Q.length;j<Z;j++){let fe=Q[j],Pe=i.get(fe),D=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),Lt(D,fe),$t(k.__webglFramebuffer,P,fe,n.COLOR_ATTACHMENT0+j,D,0),T(fe)&&S(D)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),Lt(j,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)$t(k.__webglFramebuffer[Z],P,M,n.COLOR_ATTACHMENT0,j,Z);else $t(k.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,j,0);T(M)?S(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ui(P)}function O(P){let M=P.textures;for(let k=0,te=M.length;k<te;k++){let Q=M[k];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let de=C(P),me=i.get(Q).__webglTexture;t.bindTexture(de,me),S(de),t.unbindTexture()}}}let wi=[];function Xt(P){if(P.samples>0){if(pe(P)===!1){let M=P.textures,k=P.width,te=P.height,Q=n.COLOR_BUFFER_BIT,de=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(P),j=M.length>1;if(j)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Pe=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,k,te,0,0,k,te,Q,n.NEAREST),l===!0&&(wi.length=0,wi.push(n.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&wi.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Pe=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Yt(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gn(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Xe(P,M){let k=P.colorSpace,te=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ro&&k!==Ns&&(gt.getTransfer(k)===It?(te!==Ii||Q!==ei)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",k)),M}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=ee,this.getTextureUnits=Me,this.setTextureUnits=Ce,this.setTexture2D=Ee,this.setTexture2DArray=Ie,this.setTexture3D=We,this.setTextureCube=Te,this.rebindTextures=Ei,this.setupRenderTarget=Ti,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ui,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=pe,this.dispose=z}function nT(n,e){function t(i,s=Ns){let r,a=gt.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===Su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$f)return n.BYTE;if(i===Xf)return n.SHORT;if(i===La)return n.UNSIGNED_SHORT;if(i===Mu)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===$i)return n.HALF_FLOAT;if(i===Zf)return n.ALPHA;if(i===Jf)return n.RGB;if(i===Ii)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===wu)return n.RED_INTEGER;if(i===js)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===el||i===tl||i===nl||i===il)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cu||i===Pu||i===Iu||i===Lu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Du||i===Nu||i===Uu||i===Bu||i===Ou||i===sl||i===Fu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Du||i===Nu)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bu)return r.COMPRESSED_R11_EAC;if(i===Ou)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sl)return r.COMPRESSED_RG11_EAC;if(i===Fu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zu||i===ku||i===Hu||i===Gu||i===Vu||i===Wu||i===qu||i===$u||i===Xu||i===Yu||i===ju||i===Zu||i===Ju||i===Ku)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ku)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ju)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zu)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ju)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ku)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qu||i===eh||i===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qu)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===ih||i===rl||i===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var iT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sT=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pi({vertexShader:iT,fragmentShader:sT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends os{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,v=null,y=typeof XRWebGLBinding<"u",m=new gp,g={},_=t.getContextAttributes(),T=null,S=null,C=[],w=[],x=new ke,b=null,R=null,A=new Cn;A.viewport=new Tt;let L=new Cn;L.viewport=new Tt;let N=[A,L],U=new _u,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Ee=C[K];return Ee===void 0&&(Ee=new _a,C[K]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(K){let Ee=C[K];return Ee===void 0&&(Ee=new _a,C[K]=Ee),Ee.getGripSpace()},this.getHand=function(K){let Ee=C[K];return Ee===void 0&&(Ee=new _a,C[K]=Ee),Ee.getHandSpace()};function q(K){let Ee=w.indexOf(K.inputSource);if(Ee===-1)return;let Ie=C[Ee];Ie!==void 0&&(Ie.update(K.inputSource,K.frame,c||a),Ie.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let K=0;K<C.length;K++){let Ee=w[K];Ee!==null&&(w[K]=null,C[K].disconnect(Ee))}F=null,z=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(T),p=null,d=null,f=null,s=null,S=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,We=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=_.stencil?us:as,We=_.stencil?Rr:qi);let nt={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new $n(d.textureWidth,d.textureHeight,{format:Ii,type:ei,depthTexture:new Ls(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new $n(p.framebufferWidth,p.framebufferHeight,{format:Ii,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(K){for(let Ee=0;Ee<K.removed.length;Ee++){let Ie=K.removed[Ee],We=w.indexOf(Ie);We>=0&&(w[We]=null,C[We].disconnect(Ie))}for(let Ee=0;Ee<K.added.length;Ee++){let Ie=K.added[Ee],We=w.indexOf(Ie);if(We===-1){for(let nt=0;nt<C.length;nt++)if(nt>=w.length){w.push(Ie),We=nt;break}else if(w[nt]===null){w[nt]=Ie,We=nt;break}if(We===-1)break}let Te=C[We];Te&&Te.connect(Ie)}}function $(K,Ee){Ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Ee=K.near,Ie=K.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),U.near=L.near=A.near=Ee,U.far=L.far=A.far=Ie,(F!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,z=U.far),U.layers.mask=K.layers.mask|6,A.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let We=K.parent,Te=U.cameras;$(U,We);for(let nt=0;nt<Te.length;nt++)$(Te[nt],We);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,U,We)};function ee(K,Ee,Ie){Ie===null?K.matrix.copy(Ee.matrixWorld):(K.matrix.copy(Ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(Ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Ee.projectionMatrix),K.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Jc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return g[K]};let Me=null;function Ce(K,Ee){if(h=Ee.getViewerPose(c||a),v=Ee,h!==null){let Ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let We=!1;Ie.length!==U.cameras.length&&(U.cameras.length=0,We=!0);for(let $e=0;$e<Ie.length;$e++){let Lt=Ie[$e],qt=null;if(p!==null)qt=p.getViewport(Lt);else{let An=f.getViewSubImage(d,Lt);qt=An.viewport,$e===0&&(e.setRenderTargetTextures(S,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(S))}let pt=N[$e];pt===void 0&&(pt=new Cn,pt.layers.enable($e),pt.viewport=new Tt,N[$e]=pt),pt.matrix.fromArray(Lt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Lt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(qt.x,qt.y,qt.width,qt.height),$e===0&&(U.matrix.copy(pt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),We===!0&&U.cameras.push(pt)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let $e=f.getDepthInformation(Ie[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let $e=0;$e<Ie.length;$e++){let Lt=Ie[$e].camera;if(Lt){let qt=g[Lt];qt||(qt=new Go,g[Lt]=qt);let pt=f.getCameraImage(Lt);qt.sourceTexture=pt}}}}for(let Ie=0;Ie<C.length;Ie++){let We=w[Ie],Te=C[Ie];We!==null&&Te!==void 0&&Te.update(We,Ee,c||a)}Me&&Me(K,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),v=null}let dt=new Ax;dt.setAnimationLoop(Ce),this.setAnimationLoop=function(K){Me=K},this.dispose=function(){}}},rT=new ot,Ox=new Ke;Ox.set(-1,0,0,0,1,0,0,0,1);function aT(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ip(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),T=_.envMap,S=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(rT.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ox),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oT(n,e,t,i){let s={},r={};function a(_,T){let S=T.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,T){let S=s[_.id];S===void 0&&(v(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(_,C);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let T=n.createBuffer(),S=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],S=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,x=S.length;w<x;w++){let b=S[w];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],w,R,C);else h(b,w,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,S,C){if(d(_,T,S,C)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],L=y(A,!0);f(A,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function f(_,T,S){typeof _=="number"||typeof _=="boolean"?T[S]=_:_.isMatrix3?(T[S]=_.elements[0],T[S+1]=_.elements[1],T[S+2]=_.elements[2],T[S+3]=0,T[S+4]=_.elements[3],T[S+5]=_.elements[4],T[S+6]=_.elements[5],T[S+7]=0,T[S+8]=_.elements[6],T[S+9]=_.elements[7],T[S+10]=_.elements[8],T[S+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-S),S):_.toArray(T,S)}function d(_,T,S,C){let w=_.value,x=T+"_"+S;if(Array.isArray(w)){C[x]===void 0&&(C[x]=[]);let b=C[x],R=!1;for(let A=0;A<w.length;A++)p(w[A],b,A)===!0&&(R=!0);return R}return p(w,C,x)}function p(_,T,S){if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:ArrayBuffer.isView(_)?T[S]=_.slice():T[S]=_.clone(),!0;{let C=T[S];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return T[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function v(_){let T=_.uniforms,S=0,C=16;for(let x=0,b=T.length;x<b;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,L=R.length;A<L;A++){let N=R[A],U=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(T[x])||Array.isArray(N.value),z=S;for(let G=0,J=U.length;G<J;G++){let $=U[G],ee=y($,F),Me=S%C,Ce=Me%ee.boundary,dt=Me+Ce;S+=Ce,dt!==0&&C-dt<ee.storage&&(S+=C-dt),G===0&&(z=S),S+=ee.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((S-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let w=S%C;return w>0&&(S+=C-w),_.__size=S,_.__cache={},this}function y(_,T){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let T=_.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var lT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function cT(){return hs===null&&(hs=new Sa(lT,16,16,js,$i),hs.name="DFG_LUT",hs.minFilter=qn,hs.magFilter=qn,hs.wrapS=ss,hs.wrapT=ss,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var fh=class{constructor(e={}){let{canvas:t=Zg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ei}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let y=p,m=new Set([Ru,Au,wu]),g=new Set([ei,qi,La,Rr,Su,Eu]),_=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,U=null,F=null,z=null;this._outputColorSpace=Gt;let q=0,G=0,J=null,$=-1,ee=null,Me=new Tt,Ce=new Tt,dt=null,K=new Ae(0),Ee=0,Ie=t.width,We=t.height,Te=1,nt=null,hn=null,$e=new Tt(0,0,Ie,We),Lt=new Tt(0,0,Ie,We),qt=!1,pt=new Vs,An=new nu,nn=!1,Si=!1,$t=new ot,Bi=new I,Rn=new Tt,ui={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ei=!1;function Ti(){return J===null?Te:1}let O=i;function wi(E,B){return t.getContext(E,B)}let Xt,Yt,pe,gn,Xe,Qe,P,M,k,te,Q,de,me,j,Z,fe,Pe,D,X,ne,ae,ve,ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let B="webgl2";if(O=wi(B,E),O===null)throw wi(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(E){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),qe("WebGLRenderer: "+E.message),E}function Ye(){Xt=new yS(O),Xt.init(),ae=new nT(O,Xt),Yt=new cS(O,Xt,e,ae),pe=new eT(O,Xt),Yt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),U=O.createFramebuffer(),F=O.createFramebuffer(),z=O.createFramebuffer(),gn=new SS(O),Xe=new kE,Qe=new tT(O,Xt,pe,Xe,Yt,ae,gn),P=new _S(A),M=new Mb(O),ve=new oS(O,M),k=new bS(O,M,gn,ve),te=new TS(O,k,M,ve,gn),D=new ES(O,Yt,Qe),Z=new uS(Xe),Q=new zE(A,P,Xt,Yt,ve,Z),de=new aT(A,Xe),me=new GE,j=new YE(Xt),Pe=new aS(A,P,pe,te,v,l),fe=new QE(A,te,Yt),ye=new oT(O,gn,Yt,pe),X=new lS(O,Xt,gn),ne=new MS(O,Xt,gn),gn.programs=Q.programs,A.capabilities=Yt,A.extensions=Xt,A.properties=Xe,A.renderLists=me,A.shadowMap=fe,A.state=pe,A.info=gn}y!==ei&&(R=new AS(y,t.width,t.height,o,s,r));let ie=new xp(A,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(E){E===void 0||E===Te||(Te=E,this.setSize(Ie,We,!1))},this.getSize=function(E){return E.set(Ie,We)},this.setSize=function(E,B,W=!0){if(ie.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=E,We=B,t.width=Math.floor(E*Te),t.height=Math.floor(B*Te),W===!0&&(t.style.width=E+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Ie*Te,We*Te).floor()},this.setDrawingBufferSize=function(E,B,W){Ie=E,We=B,Te=W,t.width=Math.floor(E*W),t.height=Math.floor(B*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(y===ei){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Me)},this.getViewport=function(E){return E.copy($e)},this.setViewport=function(E,B,W,H){E.isVector4?$e.set(E.x,E.y,E.z,E.w):$e.set(E,B,W,H),pe.viewport(Me.copy($e).multiplyScalar(Ti()).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,B,W,H){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,B,W,H),pe.scissor(Ce.copy(Lt).multiplyScalar(Ti()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){pe.setScissorTest(qt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){hn=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,W=!0){let H=0;if(E){let V=!1;if(J!==null){let ge=J.texture.format;V=m.has(ge)}if(V){let ge=J.texture.type,Le=g.has(ge),xe=Pe.getClearColor(),we=Pe.getClearAlpha(),He=xe.r,je=xe.g,mt=xe.b;Le?(_[0]=He,_[1]=je,_[2]=mt,_[3]=we,O.clearBufferuiv(O.COLOR,0,_)):(T[0]=He,T[1]=je,T[2]=mt,T[3]=we,O.clearBufferiv(O.COLOR,0,T))}else H|=O.COLOR_BUFFER_BIT}B&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),R!==null&&R.dispose(),Pe.dispose(),me.dispose(),j.dispose(),Qe.dispose(),Xe.dispose(),P.dispose(),te.dispose(),k.dispose(),ve.dispose(),ye.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",_m),ie.removeEventListener("sessionend",ym),ur.stop()};function at(E){E.preventDefault(),Po("WebGLRenderer: Context Lost."),L=!0}function Oe(){Po("WebGLRenderer: Context Restored."),L=!1;let E=gn.autoReset,B=fe.enabled,W=fe.autoUpdate,H=fe.needsUpdate,V=fe.type;Ye(),gn.autoReset=E,fe.enabled=B,fe.autoUpdate=W,fe.needsUpdate=H,fe.type=V}function be(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let B=E.target;B.removeEventListener("dispose",lt),dn(B)}function dn(E){Oi(E),Xe.remove(E)}function Oi(E){let B=Xe.get(E).programs;B!==void 0&&(B.forEach(function(W){Q.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,H,V,ge){B===null&&(B=ui);let Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=Dy(E,B,W,H,V);pe.setMaterial(H,Le);let we=W.index,He=1;if(H.wireframe===!0){if(we=k.getWireframeAttribute(W),we===void 0)return;He=2}let je=W.drawRange,mt=W.attributes.position,Ne=je.start*He,ht=(je.start+je.count)*He;ge!==null&&(Ne=Math.max(Ne,ge.start*He),ht=Math.min(ht,(ge.start+ge.count)*He)),we!==null?(Ne=Math.max(Ne,0),ht=Math.min(ht,we.count)):mt!=null&&(Ne=Math.max(Ne,0),ht=Math.min(ht,mt.count));let sn=ht-Ne;if(sn<0||sn===1/0)return;ve.setup(V,H,xe,W,we);let Ft,Bt=X;if(we!==null&&(Ft=M.get(we),Bt=ne,Bt.setIndex(Ft)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*Ti()),Bt.setMode(O.LINES)):Bt.setMode(O.TRIANGLES);else if(V.isLine){let Ln=H.linewidth;Ln===void 0&&(Ln=1),pe.setLineWidth(Ln*Ti()),V.isLineSegments?Bt.setMode(O.LINES):V.isLineLoop?Bt.setMode(O.LINE_LOOP):Bt.setMode(O.LINE_STRIP)}else V.isPoints?Bt.setMode(O.POINTS):V.isSprite&&Bt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ln=V._multiDrawStarts,De=V._multiDrawCounts,Vn=V._multiDrawCount,Rt=we?M.get(we).bytesPerElement:1,hr=Xe.get(H).currentProgram.getUniforms();for(let Dn=0;Dn<Vn;Dn++)hr.setValue(O,"_gl_DrawID",Dn),Bt.render(Ln[Dn]/Rt,De[Dn])}else if(V.isInstancedMesh)Bt.renderInstances(Ne,sn,V.count);else if(W.isInstancedBufferGeometry){let Ln=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Ln);Bt.renderInstances(Ne,sn,De)}else Bt.render(Ne,sn)};function vm(E,B,W,H){N!==null&&E.isNodeMaterial&&N.setObject(H,E),nn===!0&&Z.setState(E,W,!1),E.transparent===!0&&E.side===vt&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,po(E,B,H),E.side=Xs,E.needsUpdate=!0,po(E,B,H),E.side=vt):po(E,B,H)}this.compile=function(E,B,W=null){W===null&&(W=E),N!==null&&N.renderStart(E,B,W),w=j.get(W),w.init(B),b.push(w),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==W&&E.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Si=this.localClippingEnabled,nn=Z.init(this.clippingPlanes,Si),nn===!0&&Z.setGlobalState(this.clippingPlanes,B),N!==null&&fe.render(w.state.shadowsArray,W,B);let H=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let Le=0;Le<ge.length;Le++){let xe=ge[Le];vm(xe,W,B,V),H.add(xe)}else vm(ge,W,B,V),H.add(ge)}),w=b.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(E,B,W=null){let H=this.compile(E,B,W);return new Promise(V=>{function ge(){if(H.forEach(function(Le){let we=Xe.get(Le).currentProgram;(we===void 0||we.isReady())&&H.delete(Le)}),H.size===0){V(E);return}setTimeout(ge,10)}Xt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Wd=null;function Iy(E){Wd&&Wd(E)}function _m(){ur.stop()}function ym(){ur.start()}let ur=new Ax;ur.setAnimationLoop(Iy),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(E){Wd=E,ie.setAnimationLoop(E),E===null?ur.stop():ur.start()},ie.addEventListener("sessionstart",_m),ie.addEventListener("sessionend",ym),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,B);let W=ie.enabled===!0&&ie.isPresenting===!0,H=R!==null&&(J===null||W)&&R.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,J),w=j.get(E,b.length),w.init(B),w.state.textureUnits=Qe.getTextureUnits(),b.push(w),$t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?An.setFromArrayCamera(B):pt.setFromProjectionMatrix($t,Ri,B.reversedDepth),Si=this.localClippingEnabled,nn=Z.init(this.clippingPlanes,Si),C=me.get(E,x.length),C.init(),x.push(C),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Le=A.xr.getDepthSensingMesh();Le!==null&&qd(Le,B,-1/0,A.sortObjects)}qd(E,B,0,A.sortObjects),C.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&C.sort(nt,hn),Ei=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ei&&Pe.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),nn===!0&&Z.beginShadows();let V=w.state.shadowsArray;if(fe.render(V,E,B),nn===!0&&Z.endShadows(),(H&&R.hasRenderPass())===!1){let Le=C.opaque,xe=C.transmissive;if(w.setupLights(),B.isArrayCamera){let we=B.cameras;if(xe.length>0)for(let He=0,je=we.length;He<je;He++){let mt=we[He];Mm(Le,xe,E,mt)}Ei&&Pe.render(E);for(let He=0,je=we.length;He<je;He++){let mt=we[He];bm(C,E,mt,mt.viewport)}}else xe.length>0&&Mm(Le,xe,E,B),Ei&&Pe.render(E),bm(C,E,B)}J!==null&&G===0&&(Qe.updateMultisampleRenderTarget(J),Qe.updateRenderTargetMipmap(J)),H&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),ve.resetDefaultState(),$=-1,ee=null,b.pop(),b.length>0?(w=b[b.length-1],Qe.setTextureUnits(w.state.textureUnits),nn===!0&&Z.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,N!==null&&N.renderEnd()};function qd(E,B,W,H){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Le=B.isArrayCamera?An:pt;if(!E.frustumCulled||E.intersectsFrustum(Le)){H&&Rn.setFromMatrixPosition(E.matrixWorld).applyMatrix4($t);let xe=te.update(E),we=E.material;we.visible&&C.push(E,xe,we,W,Rn.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=B.isArrayCamera?An:pt;if(!E.frustumCulled||E.intersectsFrustum(Le)){let xe=te.update(E),we=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rn.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Rn.copy(xe.boundingSphere.center)),Rn.applyMatrix4(E.matrixWorld).applyMatrix4($t)),Array.isArray(we)){let He=xe.groups;for(let je=0,mt=He.length;je<mt;je++){let Ne=He[je],ht=we[Ne.materialIndex];ht&&ht.visible&&C.push(E,xe,ht,W,Rn.z,Ne,B)}}else we.visible&&C.push(E,xe,we,W,Rn.z,null,B)}}}let ge=E.children;for(let Le=0,xe=ge.length;Le<xe;Le++)qd(ge[Le],B,W,H)}function bm(E,B,W,H){let{opaque:V,transmissive:ge,transparent:Le}=E;w.setupLightsView(W),nn===!0&&Z.setGlobalState(A.clippingPlanes,W),H&&pe.viewport(Me.copy(H)),V.length>0&&rc(V,B,W),ge.length>0&&rc(ge,B,W),Le.length>0&&rc(Le,B,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Mm(E,B,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Ne=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new $n(1,1,{generateMipmaps:!0,type:Ne?$i:ei,minFilter:Ar,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let ge=w.state.transmissionRenderTarget[H.id],Le=H.viewport||Me;ge.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),we=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(K),Ee=A.getClearAlpha(),Ee<1&&A.setClearColor(16777215,.5),A.clear(),Ei&&Pe.render(W);let je=A.toneMapping;A.toneMapping=cs;let mt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),nn===!0&&Z.setGlobalState(A.clippingPlanes,H),rc(E,W,H),Qe.updateMultisampleRenderTarget(ge),Qe.updateRenderTargetMipmap(ge),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ht=0,sn=B.length;ht<sn;ht++){let Ft=B[ht],{object:Bt,geometry:Ln,material:De,group:Vn}=Ft;if(De.side===vt&&Bt.layers.test(H.layers)){let Rt=De.side;De.side=Pn,De.needsUpdate=!0,Sm(Bt,W,H,Ln,De,Vn),De.side=Rt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Qe.updateMultisampleRenderTarget(ge),Qe.updateRenderTargetMipmap(ge))}A.setRenderTarget(xe,we,He),A.setClearColor(K,Ee),mt!==void 0&&(H.viewport=mt),A.toneMapping=je}function rc(E,B,W){let H=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ge=E.length;V<ge;V++){let Le=E[V],{object:xe,geometry:we,group:He}=Le,je=Le.material;je.allowOverride===!0&&H!==null&&(je=H),xe.layers.test(W.layers)&&Sm(xe,B,W,we,je,He)}}function Sm(E,B,W,H,V,ge){N!==null&&V.isNodeMaterial&&N.setObject(E,V),E.onBeforeRender(A,B,W,H,V,ge),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,B,W,H,E,ge),V.transparent===!0&&V.side===vt&&V.forceSinglePass===!1?(V.side=Pn,V.needsUpdate=!0,A.renderBufferDirect(W,B,H,V,E,ge),V.side=Xs,V.needsUpdate=!0,A.renderBufferDirect(W,B,H,V,E,ge),V.side=vt):A.renderBufferDirect(W,B,H,V,E,ge),E.onAfterRender(A,B,W,H,V,ge)}function Em(E){let B=0;for(let W of E)W.texture!==null&&B++;return B}function po(E,B,W){B.isScene!==!0&&(B=ui);let H=Xe.get(E),V=w.state.lights,ge=w.state.shadowsArray,Le=V.state.version,xe=Q.getParameters(E,V.state,ge,B,W,w.state.lightProbeGridArray),we=Q.getProgramCacheKey(xe),He=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=P.get(E.envMap||H.environment,je),H.envMapRotation=H.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",lt),He=new Map,H.programs=He,H.programVariants=new Map);let mt=He.get(we);if(mt!==void 0){if(H.currentProgram===mt&&H.lightsStateVersion===Le)return wm(E,xe),mt}else xe.uniforms=Q.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,W,xe),E.onBeforeCompile(xe,A),mt=Q.acquireProgram(xe,we),He.set(we,mt),H.uniforms=xe.uniforms;let Ne=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=Z.uniform),wm(E,xe),H.needsLights=Uy(E),H.lightsStateVersion=Le,H.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.sunLights.value=V.state.sun,Ne.sunLightShadows.value=V.state.sunShadow,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.sunShadowMatrix.value=V.state.sunShadowMatrix,Ne.sunShadowCascade.value=V.state.sunShadowCascade,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Em(w.state.lightProbeGridArray),H.currentProgram=mt,H.uniformsList=null,mt}function Ly(E,B,W,H,V){let ge=Xe.get(E),Le=ge.currentProgram.id+","+H+","+V,xe=ge.programVariants.get(Le);return xe===void 0?(xe=po(E,B,W),ge.programVariants.set(Le,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=V),xe}function Tm(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Na.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function wm(E,B){let W=Xe.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Dy(E,B,W,H,V){B.isScene!==!0&&(B=ui),Qe.resetTextureUnits();let ge=B.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,xe=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gt.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,He=P.get(H.envMap||Le,we),je=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,mt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,sn=!!W.morphAttributes.color,Ft=cs;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ln=Bt!==void 0?Bt.length:0,De=Xe.get(H),Vn=w.state.lights;if(nn===!0&&(Si===!0||E!==ee)){let kt=E===ee&&H.id===$;Z.setState(H,E,kt)}let Rt=!1,hr=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==Vn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==He||H.fog===!0&&De.fog!==ge||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==je||De.vertexTangents!==mt||De.morphTargets!==Ne||De.morphNormals!==ht||De.morphColors!==sn||De.morphTargetsCount!==Ln||De.numLightProbeGrids!==Em(w.state.lightProbeGridArray)?Rt=!0:(De.outputColorSpace!==xe||De.toneMapping!==Ft)&&(hr=!0):(Rt=!0,De.__version=H.version);let Dn=De.currentProgram;(Rt===!0||hr===!0)&&(Dn=hr===!0?Ly(H,B,V,xe,Ft):po(H,B,V),N&&H.isNodeMaterial&&N.onUpdateProgram(H,Dn,De));let ac=!1,Fs=!1,dr=!1,St=Dn.getUniforms(),Tn=De.uniforms;if(pe.useProgram(Dn.program)&&(ac=!0,Fs=!0,dr=!0),H.id!==$&&($=H.id,Fs=!0),ac||ee!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(O,"projectionMatrix",E.projectionMatrix),St.setValue(O,"viewMatrix",E.matrixWorldInverse);let xn=St.map.cameraPosition;xn!==void 0&&xn.setValue(O,Bi.setFromMatrixPosition(E.matrixWorld)),Yt.logarithmicDepthBuffer&&St.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&St.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,Fs=!0,dr=!0)}if(De.needsLights&&(Vn.state.sunShadowMap.length>0&&St.setValue(O,"sunShadowMap",Vn.state.sunShadowMap,Qe),Vn.state.directionalShadowMap.length>0&&St.setValue(O,"directionalShadowMap",Vn.state.directionalShadowMap,Qe),Vn.state.spotShadowMap.length>0&&St.setValue(O,"spotShadowMap",Vn.state.spotShadowMap,Qe),Vn.state.pointShadowMap.length>0&&St.setValue(O,"pointShadowMap",Vn.state.pointShadowMap,Qe)),V.isSkinnedMesh){St.setOptional(O,V,"bindMatrix"),St.setOptional(O,V,"bindMatrixInverse");let kt=V.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),St.setValue(O,"boneTexture",kt.boneTexture,Qe))}V.isBatchedMesh&&(St.setOptional(O,V,"batchingTexture"),St.setValue(O,"batchingTexture",V._matricesTexture,Qe),St.setOptional(O,V,"batchingIdTexture"),St.setValue(O,"batchingIdTexture",V._indirectTexture,Qe),St.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&St.setValue(O,"batchingColorTexture",V._colorsTexture,Qe));let Fi=W.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&D.update(V,W,Dn),(Fs||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,St.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Tn.envMapIntensity.value=B.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=cT()),Fs){if(St.setValue(O,"toneMappingExposure",A.toneMappingExposure),De.needsLights&&Ny(Tn,dr),ge&&H.fog===!0&&de.refreshFogUniforms(Tn,ge),de.refreshMaterialUniforms(Tn,H,Te,We,w.state.transmissionRenderTarget[E.id]),De.needsLights&&De.numLightProbeGrids>0){let kt=S,xn=0;for(let ts of w.state.lightProbeGridArray)ts.texture!==null&&(kt.textures[xn]=ts.texture,kt.min[xn]=ts.boundingBox.min,kt.max[xn]=ts.boundingBox.max,kt.resolution[xn]=ts.resolution,kt.intensity[xn]=ts.intensity,xn++);for(let ts in kt)kt[ts].length=xn;Tn.probesSH.value=kt.textures,Tn.probesMin.value=kt.min,Tn.probesMax.value=kt.max,Tn.probesResolution.value=kt.resolution,Tn.probesIntensity.value=kt.intensity}Na.upload(O,Tm(De),Tn,Qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Na.upload(O,Tm(De),Tn,Qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&St.setValue(O,"center",V.center),St.setValue(O,"modelViewMatrix",V.modelViewMatrix),St.setValue(O,"normalMatrix",V.normalMatrix),St.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let kt=H.uniformsGroups;for(let xn=0,ts=kt.length;xn<ts;xn++){let Rm=kt[xn];ye.update(Rm,Dn),ye.bind(Rm,Dn)}}return Dn}function Ny(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Uy(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,B,W){let H=Xe.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xe.get(E.texture).__webglTexture=B,Xe.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let W=Xe.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){J=E,q=B,G=W;let H=null,V=!1,ge=!1;if(E){let xe=Xe.get(E);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),Me.copy(E.viewport),Ce.copy(E.scissor),dt=E.scissorTest,pe.viewport(Me),pe.scissor(Ce),pe.setScissorTest(dt),$=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(E);else if(xe.__hasExternalTextures)Qe.rebindTextures(E,Xe.get(E.texture).__webglTexture,Xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let je=E.depthTexture;if(xe.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(E.width!==je.image.width||E.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(E)}}let we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let He=Xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[B])?H=He[B][W]:H=He[B],V=!0):E.samples>0&&Qe.useMultisampledRTT(E)===!1?H=Xe.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[W]:H=He,Me.copy(E.viewport),Ce.copy(E.scissor),dt=E.scissorTest}else Me.copy($e).multiplyScalar(Te).round(),Ce.copy(Lt).multiplyScalar(Te).round(),dt=qt;if(W!==0&&(H=U),pe.bindFramebuffer(O.FRAMEBUFFER,H)&&pe.drawBuffers(E,H),pe.viewport(Me),pe.scissor(Ce),pe.setScissorTest(dt),V){let xe=Xe.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,W)}else if(ge){let xe=B;for(let we=0;we<E.textures.length;we++){let He=Xe.get(E.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,He.__webglTexture,W,xe)}}else if(E!==null&&W!==0){let xe=Xe.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,W)}$=-1};function Am(E){let B=Xe.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Yt.textureFormatReadable(E.format),B.__typeReadable=Yt.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,W,H,V,ge,Le,xe=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we){let He=pe.getBoundFramebuffer(O.READ_FRAMEBUFFER);pe.bindFramebuffer(O.READ_FRAMEBUFFER,we);try{let je=E.textures[xe],mt=je.format,Ne=je.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let ht=Am(je);if(ht.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-H&&W>=0&&W<=E.height-V&&O.readPixels(B,W,H,V,ae.convert(mt),ae.convert(Ne),ge)}finally{pe.bindFramebuffer(O.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,H,V,ge,Le,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we)if(B>=0&&B<=E.width-H&&W>=0&&W<=E.height-V){let He=pe.getBoundFramebuffer(O.READ_FRAMEBUFFER);pe.bindFramebuffer(O.READ_FRAMEBUFFER,we);let je=E.textures[xe],mt=je.format,Ne=je.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let ht=Am(je);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,sn),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(B,W,H,V,ae.convert(mt),ae.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(O.READ_FRAMEBUFFER,He);let Ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kg(O,Ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,sn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(sn),O.deleteSync(Ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,W=0){let H=Math.pow(2,-W),V=Math.floor(E.image.width*H),ge=Math.floor(E.image.height*H),Le=B!==null?B.x:0,xe=B!==null?B.y:0;Qe.setTexture2D(E,0),pe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Le,xe,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,H=null,V=0,ge=0){let Le,xe,we,He,je,mt,Ne,ht,sn,Ft=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(W!==null)Le=W.max.x-W.min.x,xe=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,je=W.min.y,mt=W.isBox3?W.min.z:0;else{let St=Math.pow(2,-V);Le=Math.floor(E.width*St),xe=Math.floor(E.height*St),E.isDataArrayTexture?we=Ft.depth:E.isData3DTexture?we=Math.floor(Ft.depth*St):we=1,He=0,je=0,mt=0}H!==null?(Ne=H.x,ht=H.y,sn=H.z):(Ne=0,ht=0,sn=0);let Bt=ae.convert(B.format),Ln=ae.convert(B.type),De;B.isData3DTexture?(Qe.setTexture3D(B,0),De=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qe.setTexture2DArray(B,0),De=O.TEXTURE_2D_ARRAY):(Qe.setTexture2D(B,0),De=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Vn=pe.getParameter(O.UNPACK_ROW_LENGTH),Rt=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),hr=pe.getParameter(O.UNPACK_SKIP_PIXELS),Dn=pe.getParameter(O.UNPACK_SKIP_ROWS),ac=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Ft.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,He),pe.pixelStorei(O.UNPACK_SKIP_ROWS,je),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,mt);let Fs=E.isDataArrayTexture||E.isData3DTexture,dr=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let St=Xe.get(E),Tn=Xe.get(B),Fi=Xe.get(St.__renderTarget),kt=Xe.get(Tn.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Fi.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let xn=0;xn<we;xn++)Fs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.get(E).__webglTexture,V,mt+xn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,ge,sn+xn)),O.blitFramebuffer(He,je,He+Le,je+xe,Ne,ht,Ne+Le,ht+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Xe.has(E)){let St=Xe.get(E),Tn=Xe.get(B);pe.bindFramebuffer(O.READ_FRAMEBUFFER,F),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Fi=0;Fi<we;Fi++)Fs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,V,mt+Fi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,V),dr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,ge,sn+Fi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,ge),V!==0?O.blitFramebuffer(He,je,He+Le,je+xe,Ne,ht,Ne+Le,ht+xe,O.COLOR_BUFFER_BIT,O.NEAREST):dr?O.copyTexSubImage3D(De,ge,Ne,ht,sn+Fi,He,je,Le,xe):O.copyTexSubImage2D(De,ge,Ne,ht,He,je,Le,xe);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else dr?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(De,ge,Ne,ht,sn,Le,xe,we,Bt,Ln,Ft.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(De,ge,Ne,ht,sn,Ft.width,Ft.height,we,Bt,Ft.data):O.texSubImage3D(De,ge,Ne,ht,sn,Le,xe,we,Bt,Ln,Ft):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,Ne,ht,Le,xe,Bt,Ln,Ft.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,Ne,ht,Ft.width,Ft.height,Bt,Ft.data):O.texSubImage2D(O.TEXTURE_2D,ge,Ne,ht,Le,xe,Bt,Ln,Ft);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Vn),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,hr),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Dn),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,ac),ge===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(De),pe.unbindTexture()},this.initRenderTarget=function(E){Xe.get(E).__webglFramebuffer===void 0&&Qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qe.setTextureCube(E,0):E.isData3DTexture?Qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qe.setTexture2DArray(E,0):Qe.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){q=0,G=0,J=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var vh={};async function Fx(n){try{let[e,t]=await Promise.all([fetch(`assets/models/${n}.json`).then(d=>{if(!d.ok)throw 0;return d.json()}),fetch(`assets/models/${n}.bin`).then(d=>d.arrayBuffer())]),i=e.verts,s=0,r=(d,p)=>{let v=new d(t,s,p);return s+=p*d.BYTES_PER_ELEMENT,v},a=r(Float32Array,i*3),o=r(Float32Array,i*3),l=r(Uint8Array,i*4),c=r(Uint8Array,i*4),h=r(Uint8Array,i*4),f=r(Uint16Array,e.tris*3);vh[n]={info:e,col:l,n:i,position:new Vt(a,3),normal:new Vt(o,3),skinIndex:new Vt(c,4),skinWeight:new Vt(h,4,!0),index:new Vt(f,1)}}catch{}}var cl=n=>!!vh[n],zx=new Fe({vertexColors:!0,roughness:.78});zx.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      if (m != 5) diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, k); }`)};var uT=new rn(.24,.24,1.75,8).translate(0,.88,0),hT=new Ci({visible:!1}),xh=new Set,gh=new Ae,Je=(n,e,t,i,s,r,a,o,l,c=[1,1],h={})=>({nom:n,sexe:e,profil:t,peau:i,hair:s,cheveux:r,haut:a,bas:o,pieds:l,taille:c,...h}),dT=[Je("M. Kouadio","homme","boss",5912353,"ras",1709588,["chemise",15921902,6,10335448],["jean",2303535,0],[2759186,0],[1.16,1]),Je("M. Traor\xE9","homme","boss",4532762,"ras",7170662,["chemise",9418720,0],["jean",3817290,0],[1380623,0],[1.12,1.03]),Je("Mme K\xE9\xEFta","femme","boss",7226665,"chignon",1183244,["tshirt",16051680,0],["jean",1908518,0],[11741754,0],[1.08,1.04]),Je("Junior","homme","late",8213299,"locks",1774352,["tshirt",1052692,4,15319114],["jean",2765895,5,9347780],[16053492,7,16777215]),Je("Steph","homme","late",7226665,"casquette",12001067,["tshirt",16185078,4,12001067],["jean",1513501,0],[12001067,7,16777215],[.97,1.03]),Je("Oc\xE9ane","femme","late",8804666,"lisse",1380366,["tshirt",15968192,4,16777215],["jean",8363206,5,13228271],[16777215,7,15968192]),Je("Fabrice","homme","coule",4860954,"afro",1380366,["tshirt",9209207,0],["bermuda",6117962,0],[5917244,0],[.92,1.01]),Je("Zoumana","homme","coule",4138518,"ras",1051658,["tshirt",8011832,1,11049354],["jean",7042182,5,11121344],[3814703,0],[.93,.98]),Je("Yann","homme","normal",5978146,"degrade",1182987,["tshirt",15759898,2,1284693],["bermuda",16119285,0],[2039588,7,16777215]),Je("Ars\xE8ne","homme","normal",6963752,"degrade",1182987,["tshirt",2050698,1,15921906],["jean",3428476,5,8363206],[15263976,7,16777215]),Je("Ladji","homme","normal",4532762,"casquette",1447967,["tshirt",3116899,0],["bermuda",2764086,0],[2050698,7,16777215],[1.03,.97]),Je("Aya","femme","normal",5978146,"nattes",1839631,["tshirt",15910205,0],["jean",3824268,5,9416924],[16777215,7,16777215]),Je("Fatim","femme","normal",8015922,"foulard",2060152,["tshirt",15328474,0],["jean",2303535,0],[2060152,7,16777215]),Je("Mariam","femme","normal",4860954,"afro",1708302,["tshirt",8142752,1,15787766],["jean",6061488,5,11847910],[16110140,7,16777215]),Je("Gr\xE2ce","femme","coule",5978146,"chignon",1380366,["tshirt",10134394,0],["jean",7042182,5,11121344],[6969932,0],[.95,.98]),Je("Tantie Akissi","femme","normal",4860954,"foulard",13789470,["tshirt",13789470,3,1716078],["pagne",13789470,3,1716078],[3810328,0],[1.14,1]),Je("Isma\xEBl","homme","normal",15318946,"degrade",14267756,["tshirt",3108784,4,16777215],["jean",2765895,5,9347780],[16777215,7,16777215]),Je("Salom\xE9","femme","late",15582890,"nattes",14728564,["tshirt",2062954,0],["jean",15789282,0],[15319114,7,16777215]),Je("In\xE8s","femme","late",12090706,"lisse",3809042,["tshirt",1118484,0],["jean",6061488,5,12899564],[16777215,7,14707338],[.97,1.03]),Je("Nadia","femme","normal",12618336,"chignon",2364429,["tshirt",15261940,0],["pagne",8007562,3,15910205],[12092939,0],[.98,1.02]),Je("Kadi","femme","boss",6962982,"lisse",920330,["tshirt",13111342,0],["pagne",13111342,3,16175978],[13938487,0],[.98,1.05]),Je("Tantie Rose","femme","normal",5978146,"chignon",1380366,["tshirt",2062938,3,16116160],["pagne",2062938,3,16116160],[3810328,0],[1.08,1],{rond:1.32}),Je("Mama Bintou","femme","boss",8015152,"foulard",14263584,["tshirt",2768778,3,15910205],["pagne",2768778,3,15910205],[2759186,0],[1.1,.98],{rond:1.42}),Je("Bijou","femme","normal",11039050,"afro",2758160,["tshirt",15895216,0],["jean",2042436,5,7310008],[16777215,7,16777215],[1.05,1],{rond:1.26}),Je("Tonton Bl\xE9","homme","normal",4860954,"ras",5591114,["chemise",15910205,6,11879722],["jean",2764086,0],[2759186,0],[1.08,.98],{rond:1.34}),Je("Kelly","femme","late",9066038,"lisse",1182987,["tshirt",16184300,0],["pagne",1006154,0],[13938487,0],[.96,1.05],{allure:"mannequin"}),Je("Assetou","femme","normal",4006933,"nattes",985866,["tshirt",15229482,0],["pagne",15918792,3,11876127],[8014364,0],[.96,1.04],{allure:"mannequin"}),Je("Ma\xEBva","femme","late",11104575,"afro",2889488,["tshirt",1711138,0],["jean",14275784,0],[12726074,0],[.97,1.04],{allure:"mannequin"}),Je("C\xE9dric","homme","late",4860954,"degrade",920330,["chemise",1316637,0],["jean",13616818,0],[5911580,0],[1.04,1.04]),Je("Didier","homme","normal",4138518,"ras",920330,["chemise",16052714,0],["jean",2568778,5,7308974],[9067058,0],[1.05,1.05],{allure:"late"}),Je("Lo\xEFc","homme","late",10118208,"locks",2758416,["chemise",8362630,0],["bermuda",15130574,0],[16053492,7,16777215],[1,1.05]),Je("Prisca","femme","normal",7226665,"chignon",1183244,["tshirt",14542574,0],["jean",1844272,0],[1380623,0],[.97,1.02],{allure:"presse"}),Je("Hamed","homme","normal",5912353,"degrade",1182987,["chemise",13096934,6,6258598],["jean",2040876,0],[1380623,0],[.98,1],{allure:"presse"}),Je("Le Vieux Sory","homme","normal",4138518,"ras",12170411,["chemise",15327951,0],["jean",9141602,0],[5917242,0],[.98,.95],{allure:"vieux"}),Je("Wilfried","homme","normal",6963752,"degrade",1182987,["tshirt",4869975,0],["jean",3820131,5,9414344],[16053492,7,16777215],[.96,1],{allure:"tel"})],kx=Je("Gina la Gourmande","femme","late",10118208,"lisse",3806992,["tshirt",14892634,0],["jean",15921126,0],[16777215,7,14892634],[.97,1.05],{allure:"mannequin"}),jn={apprenti:Je("Apprenti","homme","",4860954,"degrade",1182987,["tshirt",14168874,0],["bermuda",2764086,0],[2039588,7,16777215],[.94,.97],{tablier:[15327954,8,8014364]}),salle:Je("Aide","homme","",5978146,"degrade",1182987,["tshirt",2062922,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{tablier:[2109518,0]}),plonge:Je("Plongeuse","femme","",4860954,"foulard",2781120,["tshirt",15910205,0],["pagne",2781120,3,16777215],[3810328,0],[1.06,1]),chercheur:Je("Chercheur","homme","",5978146,"ras",1051658,["tshirt",2779786,0],["jean",3820131,5,9414344],[3814703,0]),pousseur:Je("Pousseur","homme","",4138518,"casquette",2775706,["tshirt",14715434,0],["bermuda",4868674,0],[3814703,0],[1.05,1]),motard:Je("Motard","homme","",5978146,"casquette",1579036,["tshirt",15921906,0],["jean",2303535,0],[2763306,7,16777215]),livreur:Je("Livreur","homme","",4860954,"casquette",3112262,["tshirt",3112262,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{allure:"presse"}),ambulante:Je("Ambulante","femme","",4532762,"foulard",14721072,["tshirt",3832496,0],["pagne",14721072,3,6955032],[3810328,0],[.98,1.02],{allure:"tete"}),chauffeur:Je("Chauffeur","homme","",4138518,"casquette",1447967,["chemise",15330543,0],["jean",1447967,0],[1052688,0],[1.02,1]),coach:Je("Le Vieux Issa","homme","",4860954,"ras",13223098,["chemise",4157272,0],["jean",3817286,0],[3810328,0],[1.04,1],{allure:"vieux"}),vendeuse:Je("Vendeuse","femme","",5978146,"foulard",12726106,["tshirt",16117730,0],["pagne",2062938,3,15910205],[3810328,0],[1.08,1])},_p={normal:{v:1.25,pas:.45,cad:8,han:.05,ep:.05,bras:.55,pli:.02,saut:.018},boss:{v:1,pas:.4,cad:6.4,han:.03,ep:.1,bras:.42,pli:-.09,saut:.012,tete:-.1,ecart:.05},late:{v:1.12,pas:.44,cad:6.8,han:.06,ep:.16,bras:.75,pli:-.03,saut:.045,boite:.09,tete:-.06},mannequin:{v:1.18,pas:.47,cad:7.2,han:.15,ep:.09,bras:.48,pli:-.06,saut:.015,tete:-.08,croise:.07},coule:{v:.95,pas:.27,cad:6.6,han:.03,ep:.04,bras:.25,pli:.17,saut:.006,tete:.17},ronde:{v:.98,pas:.3,cad:6.8,han:.13,ep:.12,bras:.4,pli:-.02,saut:.012,ecart:.09,bras2:.16},presse:{v:1.75,pas:.55,cad:10.5,han:.05,ep:.07,bras:.95,pli:.09,saut:.026},vieux:{v:.8,pas:.25,cad:5.8,han:.03,ep:.03,bras:.18,pli:.24,saut:.006,tete:.1},tel:{v:1,pas:.36,cad:7,han:.05,ep:.04,bras:.5,pli:.05,saut:.014,tete:.32,main:"tel"},tete:{v:.92,pas:.33,cad:6.8,han:.14,ep:.02,bras:.35,pli:-.05,saut:.004,tete:-.02,main:"bassine"}},fT=n=>_p[n?.allure||(n?.rond?"ronde":{boss:"boss",late:n?.sexe==="femme"?"mannequin":"late",coule:"coule"}[n?.profil])||"normal"],pT=n=>{for(let e of xh)if(e.who===n&&e.off===0)return!0;return!1};function Js(n=()=>!0){let e=dT.filter(s=>cl(s.sexe)&&n(s)),t=e.filter(s=>!pT(s)),i=t.length?t:e;return i[Math.floor(Math.random()*i.length)]}var vp=new Map;function mT(n){if(vp.has(n))return vp.get(n);let e=vh[n.sexe],t=new Set(["corps",n.haut[0],n.bas[0],"baskets",n.hair]);n.bas[0]==="bermuda"&&t.add("mollets"),n.tablier&&t.add("tablier");let i=new Int32Array(e.n).fill(-1),s=[],r=[];for(let S of e.info.parts)if(t.has(S.name))for(let C=S.start;C<S.start+S.count;C++){let w=e.index.array[C];i[w]<0&&(i[w]=s.length,s.push(w)),r.push(i[w])}let a=S=>(gh.set(S),[gh.r,gh.g,gh.b]),o=[n.peau,n.haut[1],n.bas[1],n.pieds[0],n.cheveux,15723236,n.cheveux,n.tablier?.[0]||0].map(a),l=[0,n.haut[2]||0,n.bas[2]||0,n.pieds[1]||0,0,0,0,n.tablier?.[1]||0],c=[0,n.haut[3]||0,n.bas[3]||0,n.pieds[2]||0,0,0,0,n.tablier?.[2]||0].map(a),h=s.length,f=new Float32Array(h*3),d=new Float32Array(h*3),p=new Uint16Array(h*3),v=new Uint16Array(h*3),y=new Float32Array(h),m=new Uint8Array(h*4),g=new Uint8Array(h*4);s.forEach((S,C)=>{let w=e.col[S*4+3];y[C]=l[w];let x=e.position.array[S*3+1],b=w===0&&Math.abs(e.position.array[S*3])<.21&&x>.6&&x<(n.sexe==="homme"?1.36:1.2)?.02:w===2&&x>(n.sexe==="homme"?.9:.86)?.022:0;for(let R=0;R<3;R++)f[C*3+R]=e.position.array[S*3+R]-e.normal.array[S*3+R]*b,d[C*3+R]=e.normal.array[S*3+R],p[C*3+R]=o[w][R]*(e.col[S*4+R]/255)*65535,v[C*3+R]=c[w][R]*65535;for(let R=0;R<4;R++)m[C*4+R]=e.skinIndex.array[S*4+R],g[C*4+R]=e.skinWeight.array[S*4+R]});let _=new Qt,T=(S,C,w,x)=>_.setAttribute(S,new Vt(C,w,x));return T("position",f,3),T("normal",d,3),T("color",p,3,!0),T("col2",v,3,!0),T("pat",y,1),T("skinIndex",m,4),T("skinWeight",g,4,!0),_.setIndex(r),vp.set(n,_),_}function Hx(n){let e=vh[n.sexe],t=new Ve,i=new Bo(mT(n),zx),s={},r=e.info.bones.map(y=>{let m=new Ma;return m.name=y.name,s[y.name]=m,m});e.info.bones.forEach((y,m)=>{let g=y.parent>=0?e.info.bones[y.parent].pos:[0,0,0];r[m].position.set(y.pos[0]-g[0],y.pos[1]-g[1],y.pos[2]-g[2]),(y.parent>=0?r[y.parent]:i).add(r[m])}),i.updateMatrixWorld(!0),i.bind(new Oo(r)),i.castShadow=!0,i.raycast=()=>{},i.boundingSphere=new Xn(new I(0,.9,0),1.3);let a=new Ct,o=new Ct,l=new Ct,c=new Ct;t.add(a,o,i,l,c,new re(uT,hT));let[h,f]=n.taille;i.scale.set(h,f*(n.sexe==="femme"?1.05:1),h);let d=n.rond||1,p=(n.sexe==="femme"?.88:.95)/Math.sqrt(h);if(d>1){let y=1+(d-1)*1;s.pelvis.scale.set(y,1,y*1.03);for(let m of["L","R"])s["arm."+m].scale.set(1.12/y,1,1.12/y),s["thigh."+m].scale.set((1+(d-1)*.75)/y,1,(1+(d-1)*.75)/y)}s.head.scale.set(p*Math.min(1.08,d)/d,p,p*Math.min(1.08,d)/(d*1.03)),t.userData.legs=[a,o];let v={g:t,mesh:i,B:s,who:n,legR:a,legL:o,armR:l,armL:c,A:fT(n),t:Math.random()*10,sit:0,off:0};return t.userData.char=v,t.userData.who=n,xh.add(v),Gx(v,0),t}var Xi=(n,e,t)=>n+(e-n)*t,gT=new Fe({color:1316378,roughness:.2,emissive:10470632,emissiveIntensity:0});function xT(n){if(n.tel)return n.tel;let e=new re(new ct(.072,.145,.01),gT);return e.position.set(-.03,-.3,.06),e.rotation.x=.5,n.B["fore.R"].add(e),n.tel=e}function Gx(n,e){let{B:t}=n,i=n.A,s=n.g.userData;n.t+=e,n.sit=Xi(n.sit,n.g.position.y<-.2||s.sit?1:0,e?Math.min(1,e*8):1);let r=n.legR.rotation.x,a=n.marche=Xi(n.marche||0,Math.min(1,(Math.abs(r)+Math.abs(n.legL.rotation.x))/.25),e?Math.min(1,e*7):1)*(1-n.sit),o=i.pas?Math.max(-1,Math.min(1,r/i.pas)):0,l=n.han=Xi(n.han||0,o,e?Math.min(1,e*14):1);n.idle=(n.idle||Math.random()*6)+e;let c=(1-a)*(1-n.sit),h=Math.sin(n.idle*.45+n.g.id)*c;(n.geste||0)<=0&&e&&c>.8&&!n.armR.rotation.x&&Math.random()<e*.09&&(n.geste=2.6+Math.random()*3,n.type=i.main==="tel"?"tel":["tel","hanche","nuque","hanche"][Math.floor(Math.random()*4)]),n.geste>0&&(n.geste-=e),a>.3&&i.main!=="tel"&&(n.geste=0);let f=n.tenir=Xi(n.tenir||0,n.geste>.3&&!n.armR.rotation.x?1:0,e?Math.min(1,e*5):1),d=n.type==="tel"&&f>.4||i.main==="tel"&&!n.armR.rotation.x&&n.sit<.5;d?xT(n).visible=!0:n.tel&&(n.tel.visible=!1);for(let[_,T,S,C]of[["R",n.legR,n.armR,1],["L",n.legL,n.armL,-1]]){let w=T.rotation.x*(1-n.sit);t["thigh."+_].rotation.x=Xi(w,-1.45,n.sit),t["thigh."+_].rotation.z=((i.ecart||0)*-C+(i.croise||0)*C*a)*(1-n.sit)-h*.05,t["shin."+_].rotation.x=Xi(Math.max(0,w)*.9+Math.abs(w)*.25+Math.max(0,h*-C)*.22,1.45,n.sit);let x=S.rotation.x,b=-.18,R=0,A=.27+(i.bras2||0);if(Math.abs(x)>2)x=x-Math.PI-2.75,b=-.25,A=.12;else if(x!==0)b=s.coude??-1.35-x*.4;else if(x=-w*i.bras,b=-.18-a*.16,n.sit>.5&&(x=-.45,b=-.9),i.main==="bassine"&&_==="L")x=-2.75,b=-.55,A=.1;else if(_==="R"&&i.main==="tel"&&n.sit<.5)x=-.62,b=-1.45;else if(_==="R"&&f>.01){let L=n.type==="tel"?[-.62,-1.45,.22]:n.type==="nuque"?[-2.5,-1.5,.05]:[.28,-1.15,.62];x=Xi(x,L[0],f),b=Xi(b,L[1],f),A=Xi(A,L[2],f)}t["arm."+_].rotation.set(x,R,C*A),t["fore."+_].rotation.x=b}let p=n.rit=Math.max(0,(n.rit||0)-e),v=s.parle>0?(s.parle-=e,1):0;t.pelvis&&(n.py??=t.pelvis.position.y,t.pelvis.position.y=n.py+(Math.abs(l)*-i.saut+i.saut*.5)*a,t.pelvis.rotation.set(0,-l*.12*a,l*i.han*a+h*.05+(i.boite||0)*Math.max(0,l)*a)),t.spine.rotation.set(.02+i.pli*(1-n.sit)+Math.sin(n.t*1.6)*.012+n.sit*.12+(p>0?Math.abs(Math.sin(n.t*13))*.09:0)+(n.pli=Xi(n.pli||0,n.armR.rotation.x&&s.penche||0,e?Math.min(1,e*6):1)),l*i.ep*a*1.4,-l*i.han*a*1.25-h*.04);let y=d?.34:0,m=s.regarde,g=Math.sin(n.t*.43)*.22*(1-y*2);if(m){let _=Math.atan2(m.x-n.g.position.x,m.z-n.g.position.z)-n.g.rotation.y;_=Math.atan2(Math.sin(_),Math.cos(_)),g=Math.max(-.95,Math.min(.95,_))}n.ry=Xi(n.ry||0,g,e?Math.min(1,e*5):1),t.head.rotation.set((i.tete||0)*(1-n.sit)-i.pli*.6+Math.sin(n.t*.7)*.05+y+(v?Math.sin(n.t*9)*.05:0)-(p>0?.18:0),n.ry,v?Math.sin(n.t*5)*.05:0)}var _h=(n,e=1.8)=>{let t=n?.userData.char;t&&(t.rit=e)};function Vx(n,e){for(let t of xh){let i=t.g;for(;i.parent;)i=i.parent;if(i!==e){t.off+=n,t.off>5&&(t.mesh.skeleton.dispose(),xh.delete(t));continue}t.off=0,Gx(t,n)}}var ul={},Wx=new Set;async function Mp(n,e=!1){try{let[t,i]=await Promise.all([fetch(`assets/models/${n}.json`).then(o=>{if(!o.ok)throw 0;return o.json()}),fetch(`assets/models/${n}.bin`).then(o=>o.arrayBuffer())]),s=new Float32Array(i,0,t.verts*3),r=new Int8Array(i,t.verts*12,t.verts*4),a=new Uint16Array(i,t.verts*16,t.idx);if(e)for(let o of t.parts)Wx.add(o.model),ul[o.model]=[];for(let o of t.parts){if(!e&&Wx.has(o.model))continue;let l=new Qt;l.setAttribute("position",new Vt(s.slice(o.v0*3,(o.v0+o.vn)*3),3)),l.setAttribute("normal",new Vt(r.slice(o.v0*4,(o.v0+o.vn)*4),4,!0)),l.setIndex(new Vt(a.slice(o.start,o.start+o.count),1)),(ul[o.model]||=[]).push({piece:o.piece,geo:l})}}catch{}}var wt=n=>!!ul[n],fs=(n,e)=>ul[n]?.find(t=>!e||t.piece===e)?.geo;function Oa(n,e,t=!0){let i=new Ve;for(let s of ul[n]){let r=new re(s.geo,e[s.piece]||e.default);r.castShadow=t,r.receiveShadow=t,i.add(r)}return i}var vT=`float hh(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float nn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function Re(n,e,t){let i=new Fe(n);return i.onBeforeCompile=s=>{t&&Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; float rugo = 1.0;
${t?Object.keys(t).map(r=>`uniform float ${r};`).join(" "):""}
${vT}`).replace("#include <color_fragment>",`#include <color_fragment>
{ ${e} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rugo, 0.05, 1.0);`)},i.customProgramCacheKey=()=>e,i}var hl=n=>Re({color:n,roughness:.9,side:vt},`
  float a = nn(vB*7.0), b = nn(vB*19.0); diffuseColor.rgb *= 0.55 + 0.55*a + 0.35*step(0.55,b);
  float bord = abs(dot(normalize(vNormal), normalize(vViewPosition))); if (bord < 0.42 && nn(vB*11.0) > 0.25 + bord*1.6) discard;`),qx=Re({color:7033144,roughness:1},"diffuseColor.rgb *= 0.65 + 0.6*nn(vB*vec3(22.0,5.0,22.0));"),yh=Re({color:16777215,roughness:.6},"float r = length(vB.xy); diffuseColor.rgb = r > 0.21 ? vec3(0.018) : mix(vec3(0.05), vec3(0.62), step(0.055, abs(vB.z)));"),_T=new Fe({color:1054749,roughness:.08,metalness:.4}),Sp={value:0},yT=Re({color:16777215,roughness:.2},"diffuseColor.rgb = vB.x > 0.0 ? vec3(0.95,0.95,0.88) : vec3(0.55,0.02,0.02); totalEmissiveRadiance += diffuseColor.rgb * uNuit * 2.2;",{uNuit:Sp}),yp=new Map;function bT(n,e){let t=`${n}-${e}`;if(!yp.has(t)){let i=new Ae(e||0);yp.set(t,Re({color:n,roughness:.32,metalness:.15},`if (vB.y < 0.36) diffuseColor.rgb = vec3(0.03);${e?` else if (abs(vB.y-1.06) < 0.13) diffuseColor.rgb = vec3(${i.r.toFixed(3)},${i.g.toFixed(3)},${i.b.toFixed(3)});`:""}`))}return yp.get(t)}var MT={Citadine:[-1.18,1.2,.72,.32],SUV:[-1.42,1.45,.81,.39],Gbaka:[-1.65,1.75,.78,.36]};function dl(n,e,t){let i=Oa(n,{caisse:bT(e,t),verre:_T,phares:yT}),[s,r,a,o]=MT[n],l=fs("Roue");i.userData.roues=[];for(let c of[s,r])for(let h of[1,-1]){let f=new re(l,yh);f.scale.setScalar(o/.32),f.position.set(c,o,a*h),i.add(f),i.userData.roues.push(f)}return i}function $x(n){let e=Oa("Moto",{caisse:Re({color:n,roughness:.4,metalness:.2},"if (vB.x < 0.02 && vB.y > 0.76) diffuseColor.rgb = vec3(0.02); else if (vB.y < 0.55 || vB.x > 0.42) diffuseColor.rgb = vec3(0.07);")});e.userData.roues=[];for(let t of[-.62,.68]){let i=new re(fs("Roue"),yh);i.scale.set(.95,.95,.42),i.position.set(t,.3,0),i.castShadow=!0,e.add(i),e.userData.roues.push(i)}return e}var bp=new Map;function Ze(n,e,t,i){let s=fs(e);if(!s)return n;if(!t){n.geometry.computeBoundingBox();let a=n.geometry.boundingBox;t=[a.max.x-a.min.x,a.max.y-a.min.y,a.max.z-a.min.z,a.min.y]}let r=e+t.map(a=>a.toFixed(3)).join();if(!bp.has(r)){s.computeBoundingBox();let a=s.boundingBox,o=s.clone(),l=a.getSize(new I),c=a.getCenter(new I);o.translate(-c.x,-a.min.y,-c.z).scale(t[0]/l.x,t[1]/l.y,t[2]/l.z).translate(0,t[3],0),bp.set(r,o)}return n.geometry=bp.get(r),i&&(n.material=i),n}var ni=Re({color:10119738,roughness:.85},"float g = nn(vec3(vB.x*3.0, vB.y*30.0, vB.z*45.0)); diffuseColor.rgb *= 0.62 + 0.55*g; diffuseColor.rgb *= 0.85 + 0.3*nn(vec3(1.0, floor(vB.z*7.15), 3.0));"),EC=Re({color:16777215,roughness:.55},"float a = nn(vB*55.0), b = nn(vB*160.0); diffuseColor.rgb = mix(vec3(0.20,0.07,0.02), vec3(0.56,0.25,0.06), smoothstep(0.25,0.75,a*0.7+b*0.4)); if (vB.z < -0.030) diffuseColor.rgb *= 0.35;"),Xx=Re({color:9277588,roughness:.35,metalness:.75},"diffuseColor.rgb *= mix(0.12, 1.0, smoothstep(-0.10, 0.06, vB.y + 0.05*nn(vB*14.0)));"),fl=Re({color:15852472,roughness:1},"float a = nn(vB*150.0); diffuseColor.rgb *= 0.78 + 0.32*a;"),Ep=Re({color:15776030,roughness:.45},"if (vB.y > 0.165 && vB.x > 0.03) diffuseColor.rgb = vec3(0.6,0.04,0.03);");var Tp={value:0},Zx=n=>new Fe({color:16777215,transparent:!0,opacity:.24,roughness:.1,depthWrite:!1,...n}),ST=Zx(),wp=Re({color:16777215,roughness:.5},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.028,0.016,0.010), vec3(0.17,0.065,0.022), smoothstep(0.45,0.85,a*0.7+b*0.4));
  vec3 chair = mix(vec3(0.24,0.085,0.022), vec3(0.62,0.30,0.095), smoothstep(0.2,0.8,a*0.55+b*0.5)); chair *= 0.75 + 0.25*sin(r*420.0);
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r));`),Fa=Re({color:16777215,roughness:.25,metalness:.1},`float a = nn(vB*40.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.62,0.67,0.70), vec3(0.055,0.09,0.15), smoothstep(-0.02,0.02,vB.y+0.01*a));
  vec3 chair = mix(vec3(0.30,0.035,0.035), vec3(0.55,0.12,0.10), a); 
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.050,0.057,abs(vB.x)) * smoothstep(0.050,0.044,r));`),ET=Re({color:16777215,roughness:.24,metalness:.18},`float a = nn(vB*55.0), b = nn(vB*vec3(12.0,70.0,70.0)), t = clamp((vB.x+0.2)/0.36, 0.0, 1.0), h = 0.049*pow(sin(3.14159*pow(t,0.62)),0.72)+0.004;
  float y = vB.y/h, dos = smoothstep(0.10, 0.46, y + 0.16*(b-0.5) + 0.10*sin(vB.x*34.0));
  vec3 c = mix(vec3(0.66,0.70,0.73)*(0.86+0.26*b), vec3(0.030,0.052,0.105)*(0.8+0.6*a), dos);
  float raie = smoothstep(0.30,0.12,abs(fract(y*3.4+0.15)-0.5)) * smoothstep(-0.92,-0.80,y) * smoothstep(0.10,-0.02,y) * smoothstep(-0.085,-0.045,vB.x) * smoothstep(0.150,0.115,vB.x);
  c = mix(c, vec3(0.06,0.085,0.13), 0.78*raie);
  float ouie = abs(vB.x - (-0.1010 - 15.0*(vB.y+0.005)*(vB.y+0.005))); c *= 1.0 - 0.55*smoothstep(0.0032,0.0008,ouie)*step(abs(vB.y+0.002),0.036);
  float o = length(vB.xy - vec2(-0.1665,0.0085)); c = mix(c, vec3(0.80,0.78,0.66), smoothstep(0.0098,0.0086,o)); c = mix(c, vec3(0.012), smoothstep(0.0062,0.0052,o));
  float nag = max(smoothstep(0.163,0.170,vB.x), step(0.030,abs(vB.z))*step(vB.x,-0.045)*step(-0.105,vB.x)*step(abs(vB.y+0.010),0.012)); nag = max(nag, smoothstep(1.06,1.16,abs(y))*smoothstep(-0.11,-0.09,vB.x)); c = mix(c, vec3(0.075,0.085,0.10)*(0.8+0.5*a), nag);
  diffuseColor.rgb = c;`),Jx=(n,e)=>Re({color:16777215,roughness:.6},`float an = atan(vB.z, vB.x)*0.16; vec2 q = vec2(an + vB.y, an - vB.y) * 62.0; vec2 l = abs(fract(q)-0.5);
  ${n} float haut = smoothstep(0.30, 0.36, vB.y + 0.2);
  diffuseColor.rgb = mix(c, vec3(0.045,0.012,0.008), haut*0.75);
  if (max(l.x,l.y) > 0.38) diffuseColor.rgb = ${e};`),TT=Jx("float a = nn(vB*26.0), b = nn(vec3(vB.x*90.0,vB.y*22.0,vB.z*90.0)); vec3 c = mix(vec3(0.30,0.085,0.018), vec3(0.78,0.36,0.085), a*0.75+b*0.3);","vec3(0.80,0.075,0.02)"),wT=Jx("float a = nn(vB*vec3(60.0,40.0,60.0)), b = nn(vB*30.0+7.0); vec3 c = b > 0.62 ? vec3(0.09,0.30,0.03) : mix(vec3(0.40,0.012,0.008), vec3(0.85,0.07,0.015), a);","vec3(0.06,0.32,0.09)"),Ap=Re({color:16777215,roughness:.4},"float a = nn(vec3(vB.x*120.0,vB.y*14.0,vB.z*120.0)); diffuseColor.rgb = mix(vec3(0.42,0.14,0.03), vec3(0.85,0.45,0.13), a); if (vB.y > 0.04) diffuseColor.rgb = vec3(0.50,0.33,0.14);"),Rp=Re({color:16777215,roughness:.22},"float a = nn(vB*30.0); diffuseColor.rgb = mix(vec3(0.62,0.018,0.008), vec3(0.86,0.10,0.015), a); float r = length(vB.xz), t = atan(vB.z,vB.x); if (vB.y > 0.02 && r < 0.012+0.013*abs(sin(t*2.5))) diffuseColor.rgb = vec3(0.07,0.24,0.03);"),Cp=Re({color:16777215,roughness:.25},"diffuseColor.rgb = vB.x < -0.036 ? vec3(0.09,0.28,0.03) : vec3(0.76,0.03,0.01);"),AT=Re({color:16777215,roughness:.95},`float a = nn(vB*9.0), b = nn(vB*70.0); vec3 c = vec3(0.50,0.31,0.155) * (0.8 + 0.25*b); c *= 0.94 + 0.06*step(0.5, fract(vB.y*95.0));
  float eau = smoothstep(0.02, -0.05, vB.y - 0.13*a + 0.045); diffuseColor.rgb = mix(c, c*vec3(0.36,0.33,0.32), eau);
  if (vB.z > 0.12 && abs(vB.x) < 0.10 && abs(vB.y-0.035) < 0.020) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.14,0.32), 0.7*step(0.35, nn(vB*vec3(110.0,30.0,1.0))));`),Kx=Re({color:16777215,roughness:.3,metalness:.62,side:vt},`
  vec2 q = vB.xz - vec2(-0.196, 0.0); float r = length(q), i = floor(r/0.0155), rr = max(0.0001,(i+0.5)*0.0155), n = max(1.0, floor(6.2832*rr/0.0165)), c = fract(atan(q.y,q.x)/6.2832*n + 0.5*mod(i,2.0)) - 0.5;
  float d = length(vec2(c*6.2832*rr/n, r-rr)), z = step(r,0.076)*step(0.004,r); if (z > 0.5 && d < 0.0043) discard;
  float br = nn(vec3(vB.x*30.0,vB.z*900.0,vB.y*300.0)); vec3 col = vec3(0.66,0.67,0.69)*(0.82+0.26*br)*(1.0-0.35*z*(1.0-smoothstep(0.0043,0.0060,d)));
  col = mix(col, vec3(0.52,0.30,0.07), 0.55*step(r,0.09)*smoothstep(0.35,0.75,nn(vB*60.0))); col *= 1.0 - 0.35*smoothstep(-0.12,-0.06,vB.x)*smoothstep(0.06,-0.02,vB.x); diffuseColor.rgb = col;`),Yi=n=>new Fe({color:n,roughness:.38,side:vt}),RT=Re({color:16777215,roughness:1},"float a = nn(vB*170.0); diffuseColor.rgb = (vB.y > 0.006 ? vec3(0.06,0.32,0.08) : vec3(0.95,0.68,0.06)) * (0.62 + 0.5*a);"),CT=Re({color:16777215,roughness:1},"float a = nn(vB*30.0); vec2 q = fract(vB.xz*26.0); diffuseColor.rgb = mix(vec3(0.74,0.72,0.66), vec3(0.62,0.07,0.06), 0.8*step(0.80, max(q.x,q.y))) * (0.72 + 0.4*a);"),PT=Re({color:16777215,roughness:1},"float a = nn(vec3(vB.x*150.0,vB.y*9.0,vB.z*150.0)); diffuseColor.rgb = mix(vec3(0.30,0.17,0.05), vec3(0.78,0.56,0.22), a); if (vB.y > 0.06 && vB.y < 0.11) diffuseColor.rgb = vec3(0.55,0.03,0.03);"),Qx=Re({color:16777215,roughness:.9},"float r = length(vB.xz), a = nn(vB*30.0); vec3 c = mix(vec3(0.40,0.21,0.085), vec3(0.66,0.42,0.20), 0.5+0.5*sin(r*190.0+a*3.0)); diffuseColor.rgb = vB.y > 0.05 ? mix(c, vec3(0.33,0.045,0.03), 0.6*smoothstep(0.55,0.8,nn(vB*17.0))) : c*0.55;"),IT=Re({color:16777215,roughness:.25,metalness:.55},"diffuseColor.rgb = vB.x < -0.075 ? vec3(0.05,0.03,0.02) : vec3(0.72,0.74,0.76) * (0.85+0.2*nn(vB*60.0));"),Sh=Re({color:16183522,roughness:1},"diffuseColor.rgb *= 0.86 + 0.16*nn(vB*90.0);"),Zn=(n,e,t)=>{let i=Ze(new re(new ct(.1,.1,.1),t),n,e,t);return i.castShadow=i.receiveShadow=!0,i};function Pp(n,e,t,i=1){let s=new Ve;if(!wt(n))return s;let r=new mi(fs(n),e,t.length),a=new Ct;return t.forEach(([o,l,c],h)=>{a.position.set(o,l,c),a.rotation.set(Math.sin(h*7)*.9,h*2.4,Math.cos(h*5)*.9),a.scale.setScalar(i*(.9+.2*Math.abs(Math.sin(h*3)))),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.castShadow=!0,r.frustumCulled=!1,s.add(r),s}function ev(){let n=new Ve;return n.add(Zn("Boudin",[.6,.255,.255,-.13],fl),Zn("Boudin",[.64,.275,.275,-.14],ST)),n}function tv(){let n=new Ve;return n.add(Zn("Filet",[.36,.38,.29,-.19],TT),Pp("Oignon",Ap,[[-.06,.17,.02],[.03,.185,-.03],[.09,.17,.03],[0,.18,.05]],.85)),n}function nv(){let n=new Ve;return n.add(Zn("Filet",[.26,.29,.21,-.145],wT),Pp("Piment",Cp,[[-.04,.14,.01],[.03,.145,-.02],[.06,.14,.03],[0,.15,.03],[-.02,.145,-.03]],.8)),n}function iv(){let n=new Ve,e=[];for(let t=0;t<16;t++){let i=Math.floor(t/6),s=t*1.05+i*.5,r=[.085,.105,.075][i];e.push(t%6===5?[0,-.1+i*.065,0]:[Math.cos(s)*r,-.105+i*.065,Math.sin(s)*r*.85])}return n.add(Pp("Tomate",Rp,e),Zn("Sachet",[.38,.32,.34,-.16],Zx({side:vt,opacity:.26}))),n}function sv(){let n=new Ve;return n.add(Zn("Carton",[.46,.21,.34,-.105],AT)),[[-.006,.026,-.084,0,1.12],[.006,.036,-.028,Math.PI,1],[-.004,.03,.034,.03,1.08],[.008,.036,.086,Math.PI+.03,1.05]].forEach(([e,t,i,s,r])=>{let a=Ip();a.position.set(e,t,i),a.rotation.set(r,s,0,"YXZ"),a.scale.setScalar(.95),n.add(a)}),n}var Ip=()=>{let n=Zn("Thon_Entier",[.405,.135,.08,-.0675],ET);return n.name="thon",n},Eh=(n,e)=>n.children.filter(t=>t.name==="thon").forEach((t,i)=>{t.visible=i<e});function Lp(){let n=new Ve,e=Zn("Balai_Manche",[.03,1.15,.03,.24],ni),t=Zn("Balai_Tete",[.34,.3,.1,0],PT);return n.add(e,t),n}var ml=()=>Zn("Eponge",[.13,.045,.085,-.022],RT),Dp=()=>Zn("Torchon",[.26,.055,.2,0],CT),Th=()=>Zn("Couteau",[.36,.05,.022,-.025],IT);function rv(){let n={uCuit:{value:0}},e=Re({color:16777215,roughness:.42},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
    float chair = smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r);
    vec3 cru = mix(vec3(0.60,0.60,0.58), vec3(0.62,0.26,0.20), chair) ; cru = mix(cru, vec3(0.86,0.82,0.74), 0.55*a);
    vec3 dore = mix(vec3(0.42,0.20,0.05), vec3(0.86,0.52,0.16), a*0.6+b*0.4);
    vec3 noir = mix(mix(vec3(0.03,0.016,0.010), vec3(0.17,0.065,0.022), a), mix(vec3(0.24,0.085,0.022), vec3(0.58,0.27,0.08), a), chair);
    float k = uCuit + (a-0.5)*0.25; diffuseColor.rgb = mix(mix(cru, dore, smoothstep(0.05,0.6,k)), noir, smoothstep(0.65,1.15,k));`,n);return e.customProgramCacheKey=()=>"cuisson",e.userData.cuit=n.uCuit,e}var Yx=[15984367,14168090,15323106,14827551,16248806,13182991,12063764,4165418];function wh(n,e,t,i=1,s=1){let r=new Ve;if(!wt("De"))return r;let a=new mi(fs("De"),new Fe({roughness:.32}),n),o=new Ct,l=new Ae;for(let c=0;c<n;c++){let h=Math.sin((c+i)*12.9898)*43758.5453,f=h-Math.floor(h),d=c*2.4+i,p=e*Math.sqrt((c+.5)/n);o.position.set(Math.cos(d)*p,t*(1-(p/e)**2)*(.55+.45*f),Math.sin(d)*p),o.rotation.set(f*6,c*1.7,f*3),o.scale.setScalar(s*(.75+f*.5)),o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,l.set(Yx[c%Yx.length]))}return a.castShadow=!0,a.frustumCulled=!1,r.add(a),r.userData.des=a,r}var av=Re({color:16777215,roughness:.3},"float r = length(vB.xz); vec3 c = mix(vec3(0.95,0.90,0.93), vec3(0.62,0.30,0.52), smoothstep(0.55,0.95,0.5+0.5*sin(r*620.0))); diffuseColor.rgb = vB.y > 0.030 ? c : mix(vec3(0.42,0.10,0.20), vec3(0.62,0.22,0.34), nn(vB*vec3(90.0,12.0,90.0)));"),ov=Re({color:16777215,roughness:.2},"float r = length(vB.xz), t = atan(vB.z,vB.x); vec3 c = vec3(0.86,0.16,0.07); if (r > 0.010 && r < 0.028 && abs(sin(t*2.5)) > 0.35) c = mix(vec3(0.80,0.30,0.06), vec3(0.95,0.80,0.45), step(0.66, nn(vB*300.0))); diffuseColor.rgb = vB.y > 0.030 ? c : vec3(0.78,0.05,0.015);"),gl=new Fe({color:13626101,transparent:!0,opacity:.42,roughness:.08,side:vt,depthWrite:!1});var rt=Zn,LT=new Fe({color:11843771,roughness:.38,metalness:.6});function lv(n,e,t,i){let s={uL:{value:n},uH:{value:e},uP:{value:t},uY:{value:i},gras:{value:.35}},r=Re({color:16777215,roughness:.34,metalness:.62,side:vt},`
    vec2 q = vec2(vB.x/uL, vB.z/uP)*0.547; float y = (vB.y-uY)/uH*0.144, r = length(q), a = atan(q.y,q.x);
    float t = r + 0.53*max(0.0,y-0.004), i = floor(t/0.0170), tc = (i+0.5)*0.0170, rr = tc < 0.16 ? tc : 0.16+(tc-0.16)*0.60, n = max(1.0, floor(6.2832*rr/0.0190));
    float c = fract(a/6.2832*n + 0.5*mod(i,2.0)) - 0.5, d = length(vec2(c*6.2832*rr/n, t-tc)), w = fwidth(t)*0.9;
    float zone = step(t,0.272)*(1.0-step(0.144,t)*step(t,0.166)), trou = zone*(1.0-smoothstep(0.0054-w*0.5,0.0054+w*0.5,d)), bord = zone*(1.0-smoothstep(0.0054,0.0074,d));
    if (w < 0.0045 && zone > 0.5 && d < 0.0054) discard;
    float tour = nn(vec3(t*620.0,a*2.0,1.0)), ray = smoothstep(0.80,0.95,nn(vec3(q.x*30.0+q.y*160.0,q.y*26.0,3.0))), tache = nn(vec3(q*26.0,2.0)), fond = smoothstep(0.075,0.0,y);
    vec3 col = vec3(0.66,0.67,0.68)*(0.86+0.20*tour) + 0.10*ray; col *= 1.0 - 0.42*bord;
    float huile = gras*clamp(fond*1.15 + 0.55*smoothstep(0.52,0.75,tache) - 0.12, 0.0, 1.0); col = mix(col, vec3(0.50,0.27,0.055)*(0.75+0.5*tache), huile*0.78); rugo = mix(1.0+0.5*ray, 0.32, huile);
    float miette = smoothstep(0.735,0.80,nn(vec3(q*150.0,5.0)))*fond*gras; col = mix(col, vec3(0.42,0.20,0.05), miette);
    diffuseColor.rgb = mix(col, vec3(0.045,0.035,0.025), trou*step(0.0045,w)*0.75);`,s),a=Zn("Passoire",[n,e,t,i],r);a.userData.gras=s.gras;for(let o of[-1,1])if(wt("Anse_Passoire")){let l=new Ve,c=Zn("Anse_Passoire",[.135,.068,.017,-.012],LT);c.rotation.x=1.02,l.add(c),l.position.set(o*(n/2-.02),i+e*.8,0),l.rotation.y=o*Math.PI/2,a.add(l)}return a}var cv=(n,e)=>{let t=new re(new gi(.5,28).rotateX(-Math.PI/2),new Fe({color:10116882,roughness:.06,metalness:.15}));return t.scale.set(n,1,e),t};function Ah(n,e,t){let i={sale:{value:0},mousse:{value:t},onde:{value:0}},s=new Fe({color:e,roughness:.06,metalness:.12,transparent:!0,opacity:.86});s.onBeforeCompile=a=>{Object.assign(a.uniforms,{uT:Tp,uSale:i.sale,uMousse:i.mousse,uOnde:i.onde}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        c = mix(c, m, f * step(0.01, uMousse)); diffuseColor.rgb = c; diffuseColor.a = mix(0.82 + 0.15*uSale, 1.0, f*step(0.01,uMousse)); }`)};let r=new re(new gi(n,40).rotateX(-Math.PI/2),s);return r.userData.eau=i,r}var pl=140,Ir=new Ct,jx=new Ae,bh=class{constructor(e){this.m=new mi(new br(1,1),new Fe({roughness:.3,transparent:!0,opacity:.85}),pl),this.m.frustumCulled=!1,this.p=Array.from({length:pl},()=>({v:0})),this.i=0,e.add(this.m);for(let t=0;t<pl;t++)Ir.scale.setScalar(0),Ir.updateMatrix(),this.m.setMatrixAt(t,Ir.matrix),this.m.setColorAt(t,jx)}jet(e,t,i,s,r=8,{force:a=1,taille:o=.008,monte:l=1.1,chute:c=4}={}){for(let h=0;h<r;h++){let f=this.p[this.i],d=Math.random()*6.28,p=Math.random()*.6*a;Object.assign(f,{x:e,y:t,z:i,vx:Math.cos(d)*p,vz:Math.sin(d)*p,vy:l*(.4+Math.random()*.8),v:.5+Math.random()*.5,t:o*(.5+Math.random()),g:c}),this.m.setColorAt(this.i,jx.set(s)),this.i=(this.i+1)%pl}this.m.instanceColor.needsUpdate=!0}update(e){let t=!1;for(let i=0;i<pl;i++){let s=this.p[i];s.v<=0||(t=!0,s.v-=e,s.vy-=s.g*e,s.x+=s.vx*e,s.y=Math.max(.01,s.y+s.vy*e),s.z+=s.vz*e,Ir.position.set(s.x,s.y,s.z),Ir.scale.setScalar(s.v>0?s.t*Math.min(1,s.v*4):0),Ir.updateMatrix(),this.m.setMatrixAt(i,Ir.matrix))}t&&(this.m.instanceMatrix.needsUpdate=!0)}};function uv(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,32);return n.forEach(([s,r])=>i.addColorStop(s,r)),t.fillStyle=i,t.fillRect(0,0,64,64),new Yn(e)}var Mh=class{constructor(e,t=26){let i=uv([[0,"rgba(255,255,255,.55)"],[.5,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]);this.p=Array.from({length:t},()=>{let s=new Is(new Ps({map:i,transparent:!0,depthWrite:!1,opacity:0}));return s.visible=!1,e.add(s),{s,v:0}}),this.i=0}souffle(e,t,i,{taille:s=.16,vie:r=1.8,monte:a=.35,force:o=.4,couleur:l=16777215}={}){let c=this.p[this.i];this.i=(this.i+1)%this.p.length,Object.assign(c,{v:r,vie:r,taille:s,monte:a,force:o,dx:(Math.random()-.5)*.12}),c.s.position.set(e,t,i),c.s.material.color.set(l),c.s.material.rotation=Math.random()*6,c.s.visible=!0}update(e){for(let t of this.p){if(t.v<=0)continue;if(t.v-=e,t.v<=0){t.s.visible=!1;continue}let i=1-t.v/t.vie;t.s.position.y+=t.monte*e,t.s.position.x+=t.dx*e,t.s.scale.setScalar(t.taille*(.5+i*1.6)),t.s.material.opacity=t.force*Math.min(1,i*5)*(1-i)}}};function hv(n,e,t=[5213439,10274047]){let i=uv([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.7)"],[1,"rgba(255,255,255,0)"]]),s=new Ve;for(let r=0;r<n;r++){let a=new Is(new Ps({map:i,color:t[r%t.length],transparent:!0,depthWrite:!1,blending:Tr}));a.position.set(Math.cos(r/n*6.283)*e,0,Math.sin(r/n*6.283)*e),s.add(a)}return s.userData.vif=(r,a=1)=>s.children.forEach((o,l)=>{let c=.75+.25*Math.sin(r*19+l*2.1)+.15*Math.sin(r*31+l);o.scale.set(.055*a,.1*c*a,1),o.position.y=.03*c*a,o.material.opacity=.85*c}),s}var en=rt,DT=(n,e,t)=>new I(n,e,t),pn=(n,e=.32)=>new Fe({color:n,roughness:e}),Ch=Re({color:12830923,roughness:.26,metalness:.62,side:vt},"diffuseColor.rgb *= 0.82 + 0.22*nn(vec3(vB.x*6.0, vB.y*120.0, vB.z*6.0));"),dv=Re({color:16777215,roughness:.34},`vec2 q = vB.xz*9.0; q.x += 0.5*mod(floor(q.y),2.0); vec2 f = fract(q)-0.5; float r = length(f), t = atan(f.y,f.x);
  vec3 c = vec3(0.80,0.78,0.72); vec2 g = abs(fract(vB.xz*4.5)-0.5); if (max(g.x,g.y) > 0.47) c = vec3(0.10,0.30,0.42); if (r < 0.24+0.09*cos(t*5.0)) c = vec3(0.62,0.05,0.05); if (r < 0.09) c = vec3(0.85,0.62,0.12); if (abs(t-0.9) < 0.22 && r > 0.30 && r < 0.46) c = vec3(0.06,0.28,0.10); diffuseColor.rgb = c;`),NT=Re({color:16777215,roughness:.14},"vec2 q = vec2(vB.x + vB.z, vB.y) / 0.115; vec2 i = floor(q), f = abs(fract(q)-0.5); float m = mod(i.x + i.y, 2.0); vec3 c = mix(vec3(0.84,0.86,0.82), vec3(0.035,0.24,0.15), m*step(1.0, mod(i.y,3.0))*step(mod(i.y,3.0),1.5)); c *= 0.95 + 0.06*nn(vB*8.0); if (max(f.x,f.y) > 0.475) c = vec3(0.45,0.44,0.40); diffuseColor.rgb = c;"),UT=Re({color:16777215,roughness:.16},"float a = nn(vB*7.0), b = nn(vB*23.0 + a*3.0); diffuseColor.rgb = mix(vec3(0.70,0.69,0.66), vec3(0.42,0.40,0.38), smoothstep(0.55,0.62,b)*0.6) * (0.92+0.1*a);"),BT=Re({color:16777215,roughness:.35},"float l = floor(vB.x*11.0), g = nn(vec3(vB.x*70.0, 1.0, vB.z*3.0 + l*5.0)); diffuseColor.rgb = mix(vec3(0.30,0.135,0.045), vec3(0.56,0.31,0.12), g) * (0.86 + 0.22*fract(sin(l*7.7)*43.0));"),OT=Re({color:16777215,roughness:.55,side:vt},"vec2 q = fract(vB.xz*55.0); float a = nn(vB*3.0); diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.35*a) * (0.9 + 0.12*step(0.5,q.x)*step(0.5,q.y));"),FT=(n,e)=>Re({color:16777215,roughness:.8,side:vt},`float t = atan(vB.z, vB.x) / 6.2832 * 8.0; diffuseColor.rgb = mix(vec3(${n}), vec3(${e}), step(0.5, fract(t*0.5))) * (0.85+0.2*nn(vB*9.0));`),zT=Re({color:16777215,roughness:.9,side:vt},"diffuseColor.rgb = vec3(0.42,0.16,0.075) * (0.75+0.45*nn(vB*16.0));"),Rh=Re({color:6963232,roughness:.7},"float g = nn(vec3(vB.x*4.0, vB.y*50.0, vB.z*50.0)); diffuseColor.rgb *= 0.6 + 0.6*g;"),fv={value:0},ka=Re({color:16777215,roughness:.24},"float r = length(vB.xz); vec3 bleu = vec3(0.028,0.21,0.63), por = vec3(0.86,0.86,0.84); if (r > 0.098 && r < 0.112) por = vec3(0.03,0.10,0.38); if (r > 0.117) por = vec3(0.05,0.16,0.48); diffuseColor.rgb = mix(bleu, por, uPorc);",{uPorc:fv});ka.customProgramCacheKey=()=>"assiette";function xl(n,e,t,i,s,r=2.35){let a=new Ve;a.position.set(e,0,t),a.add(en("Balai_Manche",[.045,r,.045,0],pn(14211284,.5)));let o=en("Parasol",[2.34,.465,2.39,0],FT(i,s));return o.position.y=r-.42,a.add(o),n.add(a),a}function Up(n,e,t,i=1,s="Badamier"){let r=new Ve;r.position.set(e,0,t),r.add(en("Pot",[.34*i,.284*i,.34*i,0],zT));let a=en("Attieke",[.27*i,.05,.27*i,0],pn(2759184,1));if(a.position.y=.21*i,r.add(a),wt(s)){let o=Oa(s,{feuilles:hl(s==="Badamier"?4164154:3108661),tronc:Rh}),l=new On().setFromObject(o),c=l.max.y-l.min.y;o.scale.set(1*i/c,1.05*i/c,1*i/c),o.position.y=.2*i,r.add(o)}return n.add(r),r}function Bp(n,e,t,i=384){let s=document.createElement("canvas");s.width=i,s.height=Math.round(i*e/n),t(s.getContext("2d"),s.width,s.height);let r=new Yn(s);return r.colorSpace=Gt,r.anisotropy=4,new re(new Fn(n,e,6,6),new Fe({map:r,roughness:.75}))}var za=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.textAlign="center",n.fillText(e,t,i)};function pv(n,e){let{scene:t,box:i,cyl:s,label:r,mat:a,solids:o,CT:l,TOP:c,W:h,D:f,COV:d,WALL_H:p,tables:v,carafes:y}=e;if(n==="lampes"&&e.lumieres.poserLampes(),n==="toile"){e.toileCiree.material=dv;for(let m of v){let g=en("Bache",[1.27,.022,.77,0],dv);g.position.set(m.x,.708,-2.8),g.visible=m.enabled,t.add(g),m.parts.push(g)}}if(n==="affiches"){let m=Bp(.52,.72,(T,S,C)=>{T.fillStyle="#efe6cf",T.fillRect(0,0,S,C),T.fillStyle="#8f1f17",T.fillRect(0,0,S,C*.17),za(T,"CR\xC9DIT EST MORT",S/2,C*.115,"bold 38px sans-serif","#fff"),["Mauvais payeur","l'a tu\xE9.","Paie cash ou Wave,","on reste amis."].forEach((w,x)=>za(T,w,S/2,C*(.36+x*.13),`${x%2?"italic":"bold"} 36px sans-serif`,"#2b2320"))}),g=Bp(.62,.44,(T,S,C)=>{T.fillStyle="#2d6e3a",T.fillRect(0,0,S,C);for(let w=0;w<8;w++)T.fillStyle=w%2?"#2d6e3a":"#347a42",T.fillRect(w*S/8,0,S/8,C);T.fillStyle="#e8801f",T.beginPath(),T.arc(S*.3,C*.42,34,0,7),T.fill(),T.fillRect(S*.22,C*.52,S*.16,C*.32),T.fillStyle="#fff",T.beginPath(),T.arc(S*.56,C*.8,17,0,7),T.fill(),za(T,"ALLEZ",S*.7,C*.34,"bold 48px sans-serif","#fff"),za(T,"LES \xC9L\xC9PHANTS",S*.7,C*.52,"bold 27px sans-serif","#fff")}),_=Bp(.4,.58,(T,S,C)=>{T.fillStyle="#fbfaf5",T.fillRect(0,0,S,C);let w=T.createLinearGradient(0,0,0,C*.45);w.addColorStop(0,"#5f94b4"),w.addColorStop(1,"#c9b98d"),T.fillStyle=w,T.fillRect(0,0,S,C*.45),T.fillStyle="#3c5a35",T.fillRect(0,C*.36,S,C*.09),za(T,"2026",S/2,C*.24,"bold 84px sans-serif","#fff");for(let x=0;x<35;x++)za(T,`${x%31+1}`,S*(.1+x%7*.133),C*(.56+Math.floor(x/7)*.09),"bold 22px sans-serif",x%7===6?"#b3261e":"#333")});[[m,2.75,1.72],[g,.95,1.92],[_,-2.05,1.72]].forEach(([T,S,C],w)=>{T.position.set(S,C,-f/2+.115),T.rotation.z=[.02,-.025,.015][w],t.add(T)})}if(n==="bassines"){e.washBasin.material=pn(2067082,.25),e.rinseBasin.material=pn(15265006,.22);for(let m of[e.washBasin,e.rinseBasin])m.material.side=vt}if(n==="savon"){let m=new Ve;m.position.set(2.6,.6,3.1),m.add(en("Bouteille",[.075,.17,.075,0],new Fe({color:5221957,transparent:!0,opacity:.82,roughness:.1})));let g=en("Robinet",[.05,.075,.018,0],pn(16053492,.3));g.position.y=.155,m.add(g),t.add(m),e.savon.visible=!1,e.savonLiquide=m}if(n==="etagere"){let m=new Ve;m.position.set(h/2-.19,1.18,-.55),m.rotation.y=-Math.PI/2,m.add(en("Etagere",[1.2,.62,.24,0],Rh));let g=[12088348,9051924,14205850,4157226,13214247],_=new Fe({color:14675696,transparent:!0,opacity:.32,roughness:.05,depthWrite:!1});for(let T=0;T<9;T++){let S=new Ve,C=T<5?.045:.36,w=T<5?-.44+T*.17:-.42+(T-5)*.19;S.add(en("Bocal",[.095,.1,.095,.008],pn(g[T%5],.8)),en("Bocal",[.112,.15,.112,0],_)),S.position.set(w,C,.01),S.rotation.y=T,m.add(S)}for(let[T,S]of[[.42,.36],[.44,.045]]){let C=en("Carton",[.24,.17,.17,0],pn(10119996,.95));C.position.set(T,S,0),m.add(C)}t.add(m)}if(n==="bache"){let m=new Ve;for(let g of[-1,1]){let _=en("Bache",[3.66,.24,2.35,0],OT);_.position.set(g*1.76,0,0),g>0&&(_.rotation.y=Math.PI),m.add(_)}m.position.set(0,2.42,d+1.12),m.rotation.x=.17,t.add(m),m.userData.poteaux=[-1,1].map(g=>{let _=en("Poteau",[.09,2.36,.09,0],Rh);return _.position.set(g*3.28,0,f/2-.12),t.add(_),_}),e.bacheDevant=m,e.state.up.vitres&&Op(e)}if(n==="plantes"&&(Up(t,3.08,-3.55,1.15),Up(t,-3.08,-1.35,.95,"Manguier"),Up(t,3.12,3.72,.85)),n==="sono"){let m=en("Enceinte",[.34,.56,.305,0],Re({color:16777215,roughness:.6},"float r = min(length(vB.xy-vec2(0.0,0.17)), length(vB.xy-vec2(0.0,0.40))*1.5); vec3 c = vec3(0.022); if (vB.z > 0.10 && r < 0.115) c = mix(vec3(0.05), vec3(0.16), step(0.5, fract(r*42.0))); diffuseColor.rgb = c;"));m.position.set(-3.18,1.66,-3.62),m.rotation.y=.75,t.add(m);let g=en("Etagere",[.46,.1,.34,0],Rh);g.position.set(-3.18,1.57,-3.66),g.rotation.y=.75,t.add(g),e.enceinte=m}if(n==="lambris"){let g=(h+.05)/4,_=(d+f/2)/4,T=new mi(fs("Lambris")||new ct(1.8,.05,1.6),BT,16),S=new Ct;T.geometry.computeBoundingBox();let C=T.geometry.boundingBox.getSize(DT(0,0,0));for(let w=0;w<4;w++)for(let x=0;x<4;x++)S.position.set((w+.5-4/2)*g,0,(x+.5-4/2)*_),S.scale.set(g/C.x,1,_/C.z),S.updateMatrix(),T.setMatrixAt(w*4+x,S.matrix);T.position.set(0,p-.07,(d-f/2)/2),T.receiveShadow=!0,T.frustumCulled=!1,t.add(T)}if(n==="facade"){let m=Re({color:16777215,roughness:.6},"vec3 c = vB.y < 0.17 ? vec3(0.035,0.23,0.14) : vec3(0.80,0.76,0.64); diffuseColor.rgb = c * (0.88 + 0.18*nn(vB*12.0));"),g=Re({color:16777215,roughness:.5},"diffuseColor.rgb = (vB.y < -0.55 ? vec3(0.035,0.23,0.14) : vec3(0.82,0.78,0.67)) * (0.9 + 0.14*nn(vB*14.0));");e.murets.forEach(T=>{T.material=m}),e.poteaux.forEach(T=>{T.material=g});let _=en("Bache",[h+.5,.05,.62,0],Re({color:16777215,roughness:.75,side:vt},"diffuseColor.rgb = mix(vec3(0.80,0.77,0.68), vec3(0.035,0.23,0.14), step(0.5, fract(vB.x*1.9))) * (0.88+0.16*nn(vB*8.0));"));_.position.set(0,p-.34,d+.42),_.rotation.x=.42,t.add(_)}if(n==="evier"){e.tableEau.visible=!1,e.washBasin.visible=e.rinseBasin.visible=!1;let m=en("Evier",[1.52,.86,.62,0],Ch);m.position.set(2.6,-.02,3),t.add(m),e.evier=m;let g=en("Robinet",[.24,.42,.06,0],pn(13685975,.2));g.material.metalness=.7,g.rotation.y=-Math.PI/2,g.position.set(2.6,.8,3.22),g.rotation.y=Math.PI/2,t.add(g)}if(n==="bacs"&&e.bins.forEach(m=>{m.material=Ch}),n==="porcelaine"&&(fv.value=1),n==="comptoir"&&(e.devantComptoir.material=NT,e.toileCiree.material=UT,e.toileCiree.scale.set(1.015,1.4,1.03)),n==="terrasse"){xl(t,-2.55,5.05,"0.80,0.77,0.68","0.55,0.07,0.05");let m=en("Banc",[1.35,.44,.32,0],ni);m.position.set(-2.55,0,5.32),t.add(m),o.push({x0:-3.25,x1:-1.85,z0:5.15,z1:5.5}),e.terrasse=!0}}function Op(n){n.bacheDevant&&(n.scene.remove(n.bacheDevant),n.bacheDevant.userData.poteaux.forEach(e=>n.scene.remove(e)),n.bacheDevant=null)}var Ph=class{constructor(e,t){this.scene=e,this.h=t,this.niveau=1,this.bulbes=[],this.verre=new Fe({color:16774104,emissive:16763258,emissiveIntensity:0,roughness:.2}),this.halo=new Ps({map:this.rond(),color:16767392,transparent:!0,opacity:0,depthWrite:!1,blending:Tr}),this.salle=new Mr(16765600,0,9,1.4),this.salle.position.set(.1,2.15,-2.3),this.devant=new Mr(16765600,0,9,1.4),this.devant.position.set(-.4,2.2,.9),this.rue=new Mr(16757610,0,20,1.3),this.rue.position.set(1.5,5,7.4),e.add(this.salle,this.devant,this.rue),this.ampoule(-.4,.75)}rond(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,1,32,32,32);return i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.25,"rgba(255,255,255,.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new Yn(e)}ampoule(e,t,i=this.h-.52,s=1){let r=en("Ampoule",[.085*s,.15*s,.085*s,-.15*s],this.verre),a=en("Balai_Manche",[.012,this.h+.1-i,.012,0],pn(1710618,.8)),o=en("Gobelet",[.045,.05,.045,-.015],pn(1513498,.4)),l=new Is(this.halo);r.castShadow=!1,r.position.set(e,i,t),a.position.set(e,i,t),o.position.set(e,i,t),l.position.set(e,i-.09,t),l.scale.setScalar(.75),this.scene.add(r,a,o,l),this.bulbes.push(r)}poserLampes(){this.niveau=2.1,[[-1.75,-2.2],[1.75,-2.2],[1.7,.75]].forEach(([e,t])=>this.ampoule(e,t,this.h-.55,1.25))}lampadaire(e,t){let i=en("Bouteille",[.16,.42,.13,-.21],pn(5922659,.5)),s=new re(i.geometry,this.verreRue||=new Fe({color:16773328,emissive:16756816,emissiveIntensity:0})),r=new Is(this.haloRue||=this.halo.clone());i.rotation.z=Math.PI/2-.15,i.position.set(e,5.55,t+.55),i.rotation.y=Math.PI/2,s.scale.set(.8,.8,.8),s.rotation.copy(i.rotation),s.position.set(e,5.5,t+.55),r.position.copy(s.position),r.scale.setScalar(2.4),this.scene.add(i,s,r)}regler(e,t,i){let s=Math.max(e,t*.55),r=this.niveau;this.salle.intensity=s*(r>1.5?8.5:2.6),this.devant.intensity=s*(r>1.5?9:5.2),this.verre.emissiveIntensity=s*2.2,this.halo.opacity=s*.8,this.rue.intensity=e*34,this.verreRue&&(this.verreRue.emissiveIntensity=e*2.4,this.haloRue.opacity=e*.85)}};var Ks=(n,e)=>new I(n,0,e),Ih=n=>n[Math.floor(Math.random()*n.length)];function mv(n){let{scene:e,state:t}=n,i={gares:[],passants:[],gensT:4,ambT:25,vendT:7},s={auto:{x:5.7,z:8.05,sortie:[Ks(4.6,6.85),Ks(2.7,5.3)],libre:!0},moto:{x:-5,z:7.55,sortie:[Ks(-4.6,6.7),Ks(-3.6,4.62)],libre:!0}};i.place=R=>s[R].libre,i.garer=(R,A,L)=>{let N=s[R];N.libre=!1;let U=n.makeVehicle(A);U.position.set(60,0,N.z),U.rotation.y=Math.PI,A==="moto"&&U.traverse(z=>{z.userData.who&&(z.visible=!1)});let F={g:U,p:N,k:R,mode:"vient",v:9,quand:L,solide:null};return i.gares.push(F),F},i.repartir=R=>{if(!(!R||R.mode==="part")&&(R.mode="part",R.v=.2,n.sfx("porte"),R.solide)){let A=n.solids.indexOf(R.solide);A>=0&&n.solids.splice(A,1)}};let r=(R,A)=>{R.g.position.x-=R.v*A,R.g.userData.roues?.forEach(L=>{L.rotation.z-=R.v*A/.34})};function a(R){for(let A of[...i.gares])if(A.mode==="vient"){let L=A.g.position.x-A.p.x;A.v=Math.max(.5,Math.min(9,L*.75)),A.g.position.z=A.p.z+Math.min(1.15,Math.max(0,(L-2)*.12)),A.g.rotation.y=Math.PI+(L>2&&L<11?.09:0),r(A,R),A.g.position.x<=A.p.x+.02&&(A.mode="gare",A.g.rotation.y=Math.PI,A.attente=.9,A.k==="auto"&&(A.solide={x0:A.p.x-2.1,x1:A.p.x+2.1,z0:A.p.z-.9,z1:A.p.z+.9},n.solids.push(A.solide)))}else A.mode==="gare"&&A.attente>0?(A.attente-=R,A.attente<=0&&(n.sfx("porte"),A.quand?.(A))):A.mode==="part"&&(A.v=Math.min(9,A.v+R*2.6),A.g.position.x<A.p.x-2&&(A.p.libre=!0,A.g.position.z=Math.min(9.2,A.g.position.z+R*.8)),r(A,R),A.g.position.x<-85&&(e.remove(A.g),i.gares.splice(i.gares.indexOf(A),1)))}i.decale=R=>i.gares.some(A=>A.k==="auto"&&A.g.position.x<30&&R>A.g.position.x-5.5&&R<A.g.position.x+8)?.75:0;let o=Re({color:16777215,roughness:.55},"float t = atan(vB.y, vB.z)*9.0, r = vB.x*170.0; float g = 0.5+0.5*sin(r)*sin(t); vec3 c = mix(vec3(0.52,0.29,0.04), vec3(0.86,0.60,0.14), g); c = mix(c, vec3(0.05,0.03,0.02), smoothstep(0.50,0.68,nn(vB*42.0))*0.85); diffuseColor.rgb = c;"),l=Re({color:1380624,roughness:1},"float a = nn(vB*36.0), b = nn(vB*90.0); diffuseColor.rgb = mix(vec3(0.03), vec3(0.22,0.20,0.19), b); totalEmissiveRadiance += vec3(1.6,0.28,0.03) * smoothstep(0.52,0.70,a) * uFeu;",i.uFeu={uFeu:{value:.6}}),c=-5.35,h=5.55,f=new Ve;f.position.set(c,0,h),f.rotation.y=.3,e.add(f);let d=(R,A,L,N,U=0)=>(R.position.set(A,L,N),R.rotation.y=U,f.add(R),R);d(rt("Fourneau",[.46,.36,.46,0],Re({color:16777215,roughness:.9},"diffuseColor.rgb = mix(vec3(0.30,0.12,0.06), vec3(0.10,0.07,0.06), smoothstep(0.18,0.34,vB.y + 0.05*nn(vB*20.0)));")),.05,0,0);let p=d(new re(new gi(.17,24).rotateX(-Math.PI/2),l),.05,.325,0);p.castShadow=!1;let v=[0,1,2,3].map(R=>d(rt("Mais",[.25,.048,.048,-.024],o),.05+R%2*.02,.385,-.095+R*.063,R%2?.05:-.06));d(rt("Billot",[.34,.36,.34,0],ni),.05,0,.62);let y=d(rt("Bac",[.52,.24,.36,0],Yi(3108768)),.72,0,.18,.2);for(let R=0;R<7;R++){let A=rt("Mais",[.25,.05,.05,-.025],pn(R%3?8363082:14200906,.8));A.position.set(-.12+R%3*.12,.2+Math.floor(R/3)*.045,.02*(R%2)),A.rotation.y=Math.PI/2+R*.1,y.add(A)}xl(e,c+.55,h+.35,"0.78,0.52,0.08","0.08,0.24,0.38",2.3);let m=n.makeBody(jn.vendeuse);m.position.set(.05,-.16,.62),m.userData.sit=!0,m.rotation.y=Math.PI,f.add(m);let g=new Ve;{let R=rt("Planche",[.26,.008,.2,0],pn(12159562,.9));g.add(R)}g.rotation.set(.5,0,.2),n.mainDe(m,g),m.userData.coude=-1.05,n.solids.push({x0:c-.75,x1:c+1.15,z0:h-.45,z1:h+1});let _=0,T=9;function S(R,A){let L=n.pluie()<.4;if(m.children[3].rotation.x=L?-.55+Math.sin(A*9)*.16:0,i.uFeu.uFeu.value=L?.75+.35*Math.sin(A*9):.12,_-=R,_<=0&&L&&(_=3.5+Math.random()*2,i.epi={m:Ih(v),t:0}),i.epi){let N=i.epi;N.t+=R/.6,N.m.rotation.x=N.t*Math.PI,N.m.position.y=.385+Math.sin(Math.min(1,N.t)*Math.PI)*.03,N.t>=1&&(i.epi=null)}i.fum=(i.fum||0)-R,i.fum<=0&&L&&(i.fum=.55,n.vapeur.souffle(c+.05,.45,h,{taille:.22,vie:2.4,monte:.45,force:.22,couleur:12170414})),m.userData.regarde=n.pres(c,h,5)?n.player:null,T-=R,T<=0&&(T=22+Math.random()*22,L&&n.pres(c,h,9)&&n.parler(m,n.line("VENDEUSE_MAIS"),3.2))}let C=[Ks(0,7.05),Ks(0,7.25),Ks(0,13.6),Ks(0,13.95)];function w(){let R=Js(U=>!U.rond||Math.random()<.5);if(!R)return;let A=n.makeBody(R),L=Math.random()<.5?1:-1,N=Ih(C).z;A.position.set(-L*24,0,N),e.add(A),i.passants.push({g:A,dir:L,z:N,t:0,salue:!1,v:A.userData.char?.A.v||1.2})}function x(){let R=n.makeBody(jn.ambulante),A=Math.random()<.5?1:-1,L=R.userData.char;if(R.position.set(-A*24,0,7),e.add(R),L){let N=new Ve,U=Ih(["eau","banane","arachide"]);N.add(rt("Bassine",[.44,.13,.44,0],Yi(Ih([14205498,4165466,13159632]))));for(let F=0;F<(U==="eau"?9:11);F++){let z=F*2.4,q=.155*Math.sqrt((F+.4)/11),G=U==="eau"?rt("Bouteille",[.065,.2,.065,0],gl):U==="banane"?rt("Mais",[.17,.042,.042,0],pn(15121710,.55)):rt("Sachet",[.08,.12,.05,0],pn(11104570,.7));G.position.set(Math.cos(z)*q,U==="banane"?.1+F%3*.025:.06,Math.sin(z)*q),G.rotation.set(0,z,U==="banane"?.35:Math.sin(F)*.1),N.add(G)}N.position.set(0,.265,0),N.scale.setScalar(1/L.B.head.scale.x),L.B.head.add(N)}i.passants.push({g:R,dir:A,z:7,t:0,v:.92,amb:!0,stop:0})}function b(R){i.gensT-=R,i.gensT<=0&&(i.gensT=(6+Math.random()*8)/n.affluence(),i.passants.length<3&&w()),i.ambT-=R,i.ambT<=0&&(i.ambT=55+Math.random()*50,n.pluie()<.2&&!i.passants.some(L=>L.amb)&&x());let A=n.pluie()>.4;for(let L of[...i.passants]){let N=L.g,U=N.userData.char,F=U?.A||{pas:.45,cad:8};if(L.amb&&!L.fait&&Math.abs(N.position.x)<1.6&&!A&&(L.fait=!0,L.stop=5,n.parler(N,n.line("VENDEUSE_RUE"),3.6)),L.stop>0){L.stop-=R,N.userData.legs.forEach(q=>{q.rotation.x*=.8}),N.rotation.y+=(Math.PI-N.rotation.y)*Math.min(1,R*4);continue}let z=L.v*(A?1.9:1);N.position.x+=L.dir*z*R,N.position.z=L.z,L.t+=R*F.cad*(A?1.6:1),N.rotation.y=L.dir*Math.PI/2,N.userData.legs.forEach((q,G)=>{q.rotation.x=Math.sin(L.t+G*Math.PI)*F.pas*(A?1.25:1)}),!L.salue&&!L.amb&&t.level>=3&&L.z<8&&Math.abs(N.position.x)<3&&n.pres(N.position.x,L.z,8)&&(L.salue=!0,Math.random()<.55&&(n.parler(N,n.line("SALUT_PASSANT"),2.8),L.bras=2)),N.userData.regarde=L.salue&&Math.abs(N.position.x)<5?n.player:null,L.bras>0&&(L.bras-=R,N.children[3].rotation.x=L.bras>0?Math.PI+Math.sin(L.bras*12)*.3:0),Math.abs(N.position.x)>25&&(e.remove(N),i.passants.splice(i.passants.indexOf(L),1))}}return i.update=(R,A)=>{a(R),S(R,A),b(R)},i}var vv=matchMedia("(pointer: coarse)").matches,zp=navigator.userAgent,_v=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone,gv=/iPhone|iPod/.test(zp),kT=/Android/.test(zp),xv=/FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat/i.test(zp),Lh=n=>window.__charge?.avance(n),yv=()=>window.__charge?.fini(),bv=n=>{throw window.__charge?.rate(),n},kp=()=>vv&&!_v&&!!document.documentElement.requestFullscreen,Dh=()=>!!document.fullscreenElement;async function Hp(){if(!(!kp()||Dh()))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}}var Mv=()=>document.exitFullscreen?.().catch(()=>{}),Fp=null,Nh=n=>{Fp=n};addEventListener("pointerup",()=>{let n=Fp;Fp=null,n?.()},!0);var Ha=null,Uh=[];addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ha=n,Uh.forEach(e=>e())});addEventListener("appinstalled",()=>{Ha=null,Ga("installe","Jeu install\xE9"),Uh.forEach(n=>n())});var Sv=()=>!!Ha,Ev=n=>Uh.push(n);async function Tv(){if(!Ha)return;let n=Ha;Ha=null,n.prompt(),await n.userChoice.catch(()=>{}),Uh.forEach(e=>e())}function wv(){return gv&&!_v&&!xv?`<p class="aide">Pour jouer en plein \xE9cran : touche Partager, puis \xAB Sur l'\xE9cran d'accueil \xBB.</p>`:xv?kT?`<a class="mb lien" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome<small>Pour jouer en plein \xE9cran et garder ta partie</small></a>`:`<p class="aide">Ouvre ce lien dans ${gv?"Safari":"ton navigateur"} pour garder ta partie.</p>`:""}if(vv){let n=document.createElement("div");n.id="tourne",n.innerHTML='<svg viewBox="0 0 100 100"><rect x="33" y="19" width="34" height="62" rx="6"/><path d="M46 73h8"/></svg><b>Tourne ton t\xE9l\xE9phone</b><button>Jouer debout</button>',document.body.append(n),n.querySelector("button").onclick=()=>document.body.classList.add("debout")}function Ga(n,e){try{window.goatcounter?.count?.({path:`garbadrome/${n}`,title:`Garbadrome : ${e}`,event:!0})}catch{}}function Av(n){if(!document.documentElement.dataset.version||!("serviceWorker"in navigator))return;let e=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{e&&n()&&location.reload()}),navigator.serviceWorker.register("service-worker.js").catch(()=>{})}var Bh=512,ji=.2;function Rv(n){let e=new Ve;e.visible=!1,n.scene.add(e);let t=Ze(new re(new rn(ji,ji*.8,.03,40),ka),"Assiette",[ji*2,.045,ji*2,-.02]),i=document.createElement("canvas");i.width=i.height=Bh;let s=i.getContext("2d"),r=new Yn(i);r.colorSpace=Gt;let a=new re(new gi(ji*.97,48).rotateX(-Math.PI/2),new Fe({map:r,transparent:!0,roughness:.4,depthWrite:!1}));a.position.y=.027,a.renderOrder=3;let o=ml();o.renderOrder=4,o.scale.setScalar(1.05),e.add(t,a,o);let l={on:!1,phase:"frotte",taches:[],mousse:[],doigt:null,t:0,faites:0,slide:0},c=new fi(new I(0,1,0),0),h=new Sr,f=new ke,d=new I,p=new I,v=new I,y=(b,R)=>b+Math.random()*(R-b);function m(){l.taches=[],l.mousse=[];let b=(R,A,L,N)=>{for(let U=0;U<A;U++){let F=y(0,6.28),z=Math.sqrt(Math.random())*.8;l.taches.push({sorte:R,x:Math.cos(F)*z,y:Math.sin(F)*z,r:y(L,N),pv:1,a:y(0,6.28),f:y(0,99)})}};b("huile",6,.26,.44),b("sauce",5,.14,.26),b("noir",4,.08,.14),b("grain",11,.05,.08)}let g=()=>l.phase==="frotte"?l.taches.reduce((b,R)=>b+Math.max(0,R.pv),0)/26:l.mousse.length/Math.max(1,l.mousse0);function _(){s.clearRect(0,0,Bh,Bh);let b=Bh/2;for(let R of l.taches){if(R.pv<=0)continue;let A=b+R.x*b,L=b+R.y*b,N=R.r*b;if(s.globalAlpha=Math.min(1,R.pv*1.1),R.sorte==="grain"){s.fillStyle="#f3e6bd";for(let z=0;z<7;z++){let q=R.f+z*2.1;s.beginPath(),s.arc(A+Math.cos(q)*N*.7*(z%3)/2,L+Math.sin(q)*N*.7*(z%3)/2,4.2,0,7),s.fill()}continue}let U={huile:["rgba(224,150,30,.75)","rgba(190,110,20,.25)"],sauce:["rgba(190,40,18,.95)","rgba(150,40,20,.45)"],noir:["rgba(50,26,14,.95)","rgba(60,30,16,.5)"]}[R.sorte],F=s.createRadialGradient(A,L,N*.1,A,L,N);F.addColorStop(0,U[0]),F.addColorStop(.75,U[1]),F.addColorStop(1,"rgba(120,60,20,0)"),s.fillStyle=F,s.beginPath();for(let z=0;z<=14;z++){let q=z/14*6.283,G=N*(.8+.2*Math.sin(q*3+R.f)+.1*Math.sin(q*5+R.f*2));s.lineTo(A+Math.cos(q)*G,L+Math.sin(q)*G)}s.fill()}s.globalAlpha=1;for(let R of l.mousse){let A=b+R.x*b,L=b+R.y*b,N=R.r*b,U=s.createRadialGradient(A-N*.3,L-N*.35,N*.1,A,L,N);U.addColorStop(0,"rgba(255,255,255,.98)"),U.addColorStop(.6,"rgba(240,248,252,.78)"),U.addColorStop(.92,"rgba(190,215,228,.75)"),U.addColorStop(1,"rgba(160,195,212,.0)"),s.fillStyle=U,s.beginPath(),s.arc(A,L,N,0,7),s.fill()}r.needsUpdate=!0}let T=()=>l.phase==="frotte"?n.bassins.savon:n.bassins.clair;function S(){let b=Math.round((1-g())*100);n.el.innerHTML=`<div class="lt"><b>${l.phase==="frotte"?`<img src="assets/market/savon.webp" alt="">Frotte l'assiette`:'<img src="assets/market/eau.webp" alt="">Rince la mousse'}</b><span>${n.reste()+1} \xE0 laver</span></div><div class="lb"><i style="width:${b}%"></i></div><button data-stop>Arr\xEAter</button>`,n.el.querySelector("[data-stop]").onpointerdown=R=>{R.stopPropagation(),l.stop()}}function C(){if(!n.prendre())return l.stop(!0);l.phase="frotte",l.slide=1,m(),_(),S()}l.start=()=>{l.on||(l.on=!0,l.faites=0,e.visible=!0,n.el.style.display="block",document.body.classList.add("lave"),C())},l.stop=b=>{l.on&&(l.on=!1,l.doigt=null,e.visible=!1,n.el.style.display="none",document.body.classList.remove("lave"),b||n.rendre(),n.fermer(l.faites))};function w(b,R,A,L){let N=Math.hypot(A,L);if(N<.004)return;let U=T().eau,F=Math.min(.5,N)*(1.25-.55*U.sale.value)*(n.force?.()||1),z=n.salit?.()??1,q=!1;if(l.phase==="frotte"){for(let J of l.taches)J.pv>0&&Math.hypot(J.x-b,J.y-R)<.3+J.r*.5&&(J.pv-=F*{huile:1.5,sauce:1.7,noir:1,grain:3}[J.sorte],q=!0);if(Math.hypot(b,R)<.95&&l.mousse.length<190)for(let J=0;J<2;J++){let $=y(0,6.28),ee=y(0,.24),Me=b+Math.cos($)*ee,Ce=R+Math.sin($)*ee;Math.hypot(Me,Ce)<.9&&l.mousse.push({x:Me,y:Ce,r:y(.04,.12)})}}else{let J=l.mousse.length;l.mousse=l.mousse.filter($=>Math.hypot($.x-b,$.y-R)>.27?!0:($.y+=.05,Math.random()>F*4)),q=l.mousse.length<J}let G=v;Math.random()<.35&&n.eclats.jet(G.x+b*ji,G.y+.05,G.z+R*ji,l.phase==="frotte"?16055295:11066608,2,{force:.5,taille:l.phase==="frotte"?.007:.005,monte:.6,chute:l.phase==="frotte"?1.2:4}),l.bruit=(l.bruit||0)-N,l.bruit<0&&(l.bruit=.35,n.sfx(l.phase==="frotte"?"frotte":"eau")),U.onde.value=1,q&&(_(),S()),g()<.04&&(l.phase==="frotte"?(l.taches=[],U.sale.value=Math.min(1,U.sale.value+.09*z),l.phase="rince",l.mousse0=Math.max(1,l.mousse.length),l.slide=1,_(),S(),n.sfx("pop")):(l.mousse=[],_(),U.sale.value=Math.min(1,U.sale.value+.05*z),l.faites++,n.propre(),n.eclats.jet(G.x,G.y+.08,G.z,16777215,16,{force:1,taille:.006,monte:1.6}),n.sfx("coin"),C()))}let x=b=>(f.set(b.clientX/innerWidth*2-1,1-b.clientY/innerHeight*2),h.setFromCamera(f,n.camera),c.constant=-(v.y+.05),h.ray.intersectPlane(c,d)?[(d.x-v.x)/ji,(d.z-v.z)/ji]:null);return addEventListener("pointerdown",b=>{l.on&&!b.target.closest?.("button")&&(l.doigt=x(b))},!0),addEventListener("pointermove",b=>{if(!l.on||!l.doigt)return;let R=x(b);if(!R)return;let[A,L]=R,[N,U]=l.doigt,F=Math.max(1,Math.ceil(Math.hypot(A-N,L-U)/.15));for(let z=1;z<=F&&l.on;z++)w(N+(A-N)*z/F,U+(L-U)*z/F,(A-N)/F,(L-U)/F);l.on&&(l.doigt=R)},!0),addEventListener("pointerup",()=>{l.doigt=null},!0),addEventListener("pointercancel",()=>{l.doigt=null},!0),l.update=b=>{for(let N of Object.values(n.bassins))N.eau.onde.value=Math.max(0,N.eau.onde.value-b*.8);if(!l.on)return;l.t+=b,l.slide=Math.max(0,l.slide-b*2.2);let R=T().pos;v.set(R.x,R.y+.045-l.slide*.09+Math.sin(l.t*2.1)*.004,R.z),e.position.copy(v),t.rotation.z=Math.sin(l.t*1.7)*.02;let[A,L]=l.doigt||[.95,.35];o.visible=l.phase==="frotte",o.position.x+=(A*ji-o.position.x)*Math.min(1,b*22),o.position.z+=(L*ji-o.position.z)*Math.min(1,b*22),o.position.y=l.doigt?.052:.075,o.rotation.y=.5+(l.doigt?Math.sin(l.t*9)*.25:0),p.set(R.x,R.y+.47,R.z-.25),n.camera.position.lerp(p,Math.min(1,b*7)),n.camera.rotation.set(-1.1,Math.PI,0,"YXZ")},l._frotter=w,l}var vl={CLIENT_PAS_POISSON:["Issa, tu as oubli\xE9 mon poisson ?","Atti\xE9k\xE9 seul c'est pour qui ?","Patron, le thon est parti o\xF9 ?"],CLIENT_MAUVAIS_BAC:["J'ai demand\xE9 {prix}, pas \xE7a !","C'est pas le bac de {prix} \xE7a.","Eh, {prix} c'est l\xE0-bas, pas ici."],CLIENT_TROP_PETIT_REFUS:["{prix} pour \xE7a ? Je prends pas !","Trop petit pour {prix}, garde \xE7a.","Je vais pas payer {prix} pour \xE7a."],CLIENT_PETIT_RALE:["Petit hein, mais bon je paie.","Tu as serr\xE9, mais je prends.","\xC7a a r\xE9tr\xE9ci, mais c'est bon."],CLIENT_MANQUE_ATTIEKE:["J'ai demand\xE9 {att} d'atti\xE9k\xE9, compl\xE8te !","C'est pas assez pour {att}, patron.","Ajoute un peu sur mon {att}."],CLIENT_MANQUE_GARNITURE:["Oignon-tomate est o\xF9, chef ?","Mets un peu oignon-tomate dessus.","Garba sans oignon-tomate, \xE7a manque."],CLIENT_MANQUE_CUBE:["J'ai pay\xE9 cube, mets dedans !","Mon cube est rest\xE9 o\xF9 ?","N'oublie pas mon cube, patron."],CLIENT_MANQUE_MAYO:["Et ma mayo alors ?","Mets un sachet de mayo.","J'ai besoin de mayo dessus."],CLIENT_MANQUE_HUILE:["Arrose avec l'huile du poisson.","Un peu d'huile dessus, stp.","C'est sec, mets l'huile."],CLIENT_VEUT_ASSIETTE:["Je mange ici, donne assiette.","Pas sachet, mets sur assiette.","Je vais m'asseoir, donne assiette."],CLIENT_VEUT_SACHET:["C'est pour emporter, mets en sachet.","Donne sachet, je mange \xE0 la maison.","Pas assiette, je pars avec."],CLIENT_ATTACHER:["Attache \xE7a dans sachet noir, patron.","Mets dans le sachet noir et noue.","Emballe-moi \xE7a bien, chef."],CLIENT_MERCI:["Merci Issa, c'est carr\xE9 !","Dieu te b\xE9nisse, \xE0 demain.","Propre, je vais me r\xE9galer."],CLIENT_GROS_MORCEAU:["Ah, tu as gros c\u0153ur !","\xC7a c'est du garba de lat\xE9 !","Merci patron, \xE7a d\xE9passe m\xEAme."],CLIENT_FACHE_PART:["Trop long, je vais ailleurs !","J'ai attendu pour rien, bye.","C'est bon, je mange plus."],CLIENT_PAS_EAU:["La carafe est vide, chef.","Y a plus d'eau ici.","Remplis la carafe, on a soif."],CLIENT_PAS_CARAFE:["Y a m\xEAme pas carafe ici.","Pose une carafe sur la table.","L'eau est o\xF9, patron ?"],APPRENTI_PLUS_THON:["Patron, y a plus de thon.","Stock fini, faut ravitailler.","Plus rien \xE0 couper ici."],APPRENTI_PLATEAU_PLEIN:["Passoire pleine, faut ranger dans bacs.","\xC7a d\xE9borde, viens vider \xE7a.","Range les poissons, patron."],APPRENTI_VIRE:["D'accord patron, je vais me chercher.","C'est comme \xE7a ? Bonne chance.","Ok, merci pour tout."],APPRENTI_FORME:["Maintenant je vais vite, chef !","J'ai compris le coup, patron.","Regarde comment je g\xE8re \xE7a."],CHERCHEUR_TRAVAIL:["Patron, y a pas petite place ?","Je peux couper poisson pour toi.","Donne-moi travail, je vais pas mentir."],EMBAUCHE:["Merci patron, je te d\xE9\xE7ois pas !","C'est valid\xE9, je commence tout de suite.","On est ensemble, chef."],PLUS_ASSIETTES:["Y a plus d'assiette propre ici !","Cuvette vide, faut laver vite.","Assiettes finies, on sert sur quoi ?","Patron, z\xE9ro assiette propre l\xE0."],EAU_SALE:["Eau de vaisselle est trop noire.","Change l'eau, \xE7a lave plus.","Trop de gras, faut vider \xE7a.","Eau l\xE0 d\xE9go\xFBte, mets propre."],POUBELLE_PLEINE:["Poubelle d\xE9borde, faut aller vider !","\xC7a tombe d\xE9j\xE0, sortez \xE7a.","Ordures montent, \xE7a pue ici.","Poubelle pleine, faut attacher sac."],TABLE_PROPRE:["Table brille, pr\xEAt pour client.","Essuy\xE9e nickel, z\xE9ro miette.","Propre comme miroir, au suivant.","Voil\xE0, table est bien nette."],PLONGEUSE_EMBAUCHE:["Merci patron, vaisselle va briller !","Je g\xE8re la cuvette, chef.","Pr\xEAte \xE0 frotter, on commence.","C'est valid\xE9, z\xE9ro assiette sale."],SALLE_EMBAUCHE:["Merci chef, je range les tables !","Je veille sur les bancs.","Salle propre, clients vont kiffer."],CLIENT_VITRES:["Oh, clim et vitres ? Classe !","Garbadrome a chang\xE9, c'est chic.","Frais ici, on reste longtemps."],VIDER_ASSIETTE:["Perte s\xE8che, on jette \xE7a.","Tant pis, \xE7a part \xE0 poubelle.","Dommage, on recommence propre."],CLIENT_MANQUE_OEUF:["J'ai pay\xE9 \u0153uf bouilli, il est o\xF9 ?","Et mon \u0153uf alors, patron ?","Tu as oubli\xE9 mon \u0153uf dessus."],CLIENT_MANQUE_EAU:["Mon sachet d'eau de 50 F !","Et mon eau fra\xEEche, chef ?","Tu as oubli\xE9 mon sachet d'eau."],CLIENT_MANQUE_BIDON:["J'ai demand\xE9 bidon de 100 F.","Mon bidon d'eau est rest\xE9 o\xF9 ?","Donne mon bidon d'eau, patron."],WAVE_ENVOIE:["Je fais Wave de {prix}.","Patron, je t'envoie {prix} par Wave.","Attends, je balance {prix} sur Wave."],WAVE_RESEAU_LENT:["Calme-toi, r\xE9seau est lent mais j'ai pay\xE9 !","C'est d\xE9j\xE0 parti, regarde bien.","Minute, notification va tomber bient\xF4t."],WAVE_PRIS_LA_MAIN:["Pardon chef, voil\xE0 ton cash !","Eh, j'avais oubli\xE9 d'appuyer, tiens.","C'\xE9tait blague hein, prends esp\xE8ces."],WAVE_FUIT:["Il a pris la fuite avec le garba !","Le malin a couru sans payer !","Disparu ! Il a mang\xE9 \xE0 l'\u0153il !"],POURBOIRE:["Tiens, garde {prix} pour le courage.","Prends {prix} dessus, c'est propre.","Voil\xE0 {prix}, tu g\xE8res trop."],AMELIORATION:["Nouveau mat\xE9riel pos\xE9, le garbadrome monte !","C'est carr\xE9 maintenant, au travail !"],CLIENT_SE_SERT:["Je me sers moi-m\xEAme, c'est {prix} hein !","Regarde, j'ai pris dans {prix} direct.","Patron, j'ai choisi dans {prix}, \xE7a va."],TRICHEUR_DEMASQUE:["Pardon Issa, j'ai pris dans {prix} sans faire expr\xE8s.","Ok, tu m'as vu, je paie {prix} alors.","Pardon chef, mon \u0153il a gliss\xE9 sur {prix}."],FAUSSE_ACCUSATION:["Moi tricheur ? Tu m'insultes, je pars !","Regarde bien avant de parler, c'est fini.","Je suis pas voleur, garde ton garba !"],VOLEUR_CUBE_ATTRAPE:["Eh, pose ce cube l\xE0 tout de suite !","Mon cube est pas gratuit, l\xE2che \xE7a !","Tu crois je te vois pas prendre cube ?"],VOLEUR_CUBE_REUSSI:["Un cube a disparu pendant le rush.","Le comptoir a perdu un cube sans bruit.","Un malin a fil\xE9 avec un cube."],GROUPE_COMMANDE:["On a 700 F, fais un seul garba.","Cinq personnes, 700 F, on va partager \xE7a.","Garba de 700 F avec deux fourchettes, stp."],GROUPE_MERCI:["Merci chef, on va partager \xE7a bien !","C'est carr\xE9, chacun va go\xFBter son coin.","Dieu te b\xE9nisse, on revient avec monnaie."],RAJOUT_DEMANDE:["Patron, rajoute un peu de {quoi} stp !","Garbatigui, j'ai besoin de {quoi} encore.","Chef, envoie un petit {quoi} l\xE0-bas."],RAJOUT_MERCI:["Voil\xE0 ! Maintenant le garba est complet.","Merci patron, \xE7a va caler le ventre.","Tu as gros c\u0153ur, merci pour le {quoi}."],POISSON_CADEAU:["Oh, cadeau ? Je vais jamais t'oublier !","Merci Issa, demain je ram\xE8ne mes amis.","Trop gentil, c'est toi mon garbatigui officiel."],NIVEAU_SUPERIEUR:["Niveau valid\xE9 ! Le carrefour parle de toi !","Nouveau niveau, la marmite chauffe encore plus !","Bravo Issa, le garbadrome passe au sup\xE9rieur !"],OBJECTIF_RATE:["Objectif rat\xE9, mais demain on fait casser !","Caisse serr\xE9e aujourd'hui, garde courage pour demain.","Pas grave, m\xEAme le thon a mauvais jours."],CLIENT_MOI_DABORD:["Issa, c'est moi d'abord !","Patron, l\xE8ve les yeux sur moi !","Garbatigui, sers-moi vite, je pars !","Eh chef, je suis press\xE9 l\xE0 !","C'est moi j'ai lev\xE9 main !"],CLIENT_ARRIVE_AVANT:["Eh, je suis l\xE0 avant lui !","Pourquoi il passe avant moi ?","Tu vois pas mon visage ici ?","C'est quel d\xE9sordre \xE7a, Issa ?","Moi j'ai attendu pour rien ?"],CLIENT_POUSSE:["Pardon, laissez-moi toucher comptoir !","Petit passage, je paie cash !","D\xE9calez un peu, on est ensemble !","Je glisse devant, c'est bon !","Poussez pas, je commande vite !"],APPRENTI_PLUS_GAZ:["Patron, bouteille gaz a fini !","Feu coup\xE9, y a plus gaz !","R\xE9chaud froid, gaz est sec !","Chef, faut changer le gaz !"],BOSS_COMMANDE:["Gros thon direct, je paie cash !","Je suis press\xE9, envoie le lourd !"],LATE_COMMANDE:["Garba chic, mets gros thon svp.","Je go\xFBte ton spot, fais propre.","Donne le meilleur bac, chef."],COULE_COMMANDE:["Atti\xE9k\xE9 plus, poisson timide svp.","Y a pas cr\xE9dit aujourd'hui ?","Je partage avec mon gars."],PLUIE:["La pluie tombe, serre sous b\xE2che !","Ciel a perc\xE9, acc\xE9l\xE8re Issa !","Vite, mon garba va prendre eau !","Pluie l\xE0, \xE7a rafra\xEEchit le ventre."],PLUIE_VENDEUR:["Attention, la boue va g\xE2ter sol !","Essuyez les pieds, \xE7a glisse !","Boue monte, levez les bancs !","Gardez vos chaussures, \xE7a va salir."],APPRENTI_PLUS_HUILE:["Plus d'huile pour frire, chef !","Marmite s\xE8che, huile a fini !"],BLAGUE_ATTENTE:["Mon ventre gronde plus fort que les travaux du m\xE9tro.","En 2026, le garba reste la seule valeur s\xFBre ici.","M\xEAme avec la 5G, ton atti\xE9k\xE9 met trop longtemps !","Tu attends ton thon ou tu attends le pont ?","Petit piment seulement, sinon mon estomac va crier.","On dirait tu vas \xE9pouser ce morceau de thon.","\xC0 Abidjan, midi sans garba c'est une journ\xE9e perdue.","J'ai faim depuis la saison des pluies pass\xE9e !"],BLAGUE_TABLE:["Ce thon est tellement frais qu'il va nager encore.","Ajoute l'huile, mon moral est d\xE9j\xE0 bas aujourd'hui.","L'oignon cru l\xE0, c'est mon bouclier contre le stress.","Manger avec les mains, c'est \xE7a le vrai luxe.","Attention, ne regarde pas mon dernier morceau de poisson.","Le piment l\xE0 pique comme un message sans r\xE9ponse.","Mon docteur interdit, mais mon c\u0153ur r\xE9clame ce garba.","C'est plus bon que le buffet d'un grand mariage !"],BLAGUE_REPONSE:["Haha, toi tu connais trop bien le quartier !","Arr\xEAte \xE7a, tu vas me faire \xE9touffer de rire.","Ah oui, l\xE0 tu as frapp\xE9 fort vraiment !","Mon ami, tu m\xE9rites une m\xE9daille de la blague.","Vraiment, Abidjan a ses propres com\xE9diens gratuits !","Haha, dis \xE7a encore quand le chef aura le dos tourn\xE9."],BLAGUE_BAKARY:["Je grille le thon, je grille pas les c\u0153urs !","Si \xE7a br\xFBle, c'est que tu as parl\xE9 trop.","Mon poignet est rapide comme le r\xE9seau fibre optique.","L'huile est chaude, recule ton joli bazin un peu !","Ici, je tourne le poisson mieux qu'un DJ.","Doucement, chef, je suis en plein mode turbo !"],STATUTS:["Apprenti coupeur d'oignons","Plongeur de bassines","Ma\xEEtre du petit piment","As de la spatule","Souffleur de braise","Doseur d'atti\xE9k\xE9","Ma\xEEtre friteur","Chef de l'huile chaude","Patron de la table","Boss du carrefour","Roi du garbadrome","L\xE9gende d'Abidjan 2026"],NIVEAU_GAGNE:["Bravo chef, tout le quartier parle de ton thon !","Tu g\xE8res le carrefour mieux que le maire !","F\xE9licitations patron, ta table ne d\xE9semplit jamais !","Respect, m\xEAme en 2026 personne ne te bat ici.","Tu es pass\xE9 grand ma\xEEtre du sachet noir !","Longue vie au meilleur garbadrome de toute la commune !"],CLIENT_CHIC:["Faites-moi un garba propre, sans tacher ma chemise.","Je veux le meilleur poisson, le prix importe peu.","Un peu de piment, j'ai une r\xE9union apr\xE8s midi.","Vos serviettes sont o\xF9 ? Ma tenue est toute neuve.","M\xEAme \xE0 Abidjan 2026, rien ne vaut ce plat.","Emballez bien le tout pour le bureau, s'il vous pla\xEEt."],BOSS_VOITURE:["Garde la voiture, je prends mon thon bien chaud.","Chef, mets-moi le gros thon pour la route.","M\xEAme dans mon gros 4x4, je pense au garba.","Mon chauffeur m'a dit que ton garba est propre.","Fais vite, le chauffeur attend moteur tournant dehors."],VENDEUSE_RUE:["Eau glac\xE9e, fra\xEEche comme la clim !","Bananes douces, venez prendre !","Arachides grill\xE9es toutes chaudes !","Glace, eau pure, rafra\xEEchis-toi !","Prends tes arachides pour la route !","Belles bananes m\xFBres, pas cher !"],VENDEUSE_MAIS:["Ma\xEFs brais\xE9 tout chaud, viens go\xFBter !","Bon ma\xEFs grill\xE9 au charbon !","Ma\xEFs doux et bien craquant ici !","Qui veut du ma\xEFs bien chaud ?"],PLUIE_SACS:["Vite, rentrez les sacs, la pluie arrive !","Attention, le ciel noircit, sauvez les sacs !","L'orage gronde, les sacs sont dehors !","Rentre les marchandises avant les premi\xE8res gouttes !"],SAC_MOUILLE:["A\xEFe, le sac est tout mouill\xE9 !","L'eau a touch\xE9 le sac, vite !","Oh non, la pluie a tremp\xE9 \xE7a !"],SAC_GATE:["C'est g\xE2t\xE9, le sac est perdu.","Trop tard, ce sac est bon pour la poubelle.","Dommage, l'eau a tout d\xE9truit ici."],HEURE_MIDI:["Midi sonne, la foule arrive !","Pr\xE9parez les bacs, c'est le grand rush !","Tout le quartier a faim maintenant !"],HEURE_SOIR:["La nuit tombe, allumez les lampes !","Le soleil se couche, l'ambiance monte !","Soir\xE9e \xE0 Abidjan, les clients reviennent !"],HEURE_FERME:["Il est 22 heures, on ferme !","Rideau baiss\xE9, merci \xE0 demain !","Fin de service, rangez la table !"],ASSIETTES_POSEES:["Pose ici, on lavera tout apr\xE8s.","Empile l\xE0, pas le temps maintenant.","Laisse dans le coin, priorit\xE9 aux clients !"],ASSIETTES_TROP:["Attention, la pile va tomber !","Trop d'assiettes sales, il faut laver !","\xC7a d\xE9passe la table, au lavage vite !"],OIGNON_COUPE:["A\xEFe, cet oignon me pique les yeux !","Je pleure, mais c'est pas le chagrin !","Ces oignons d'Abidjan sont trop forts !","Vite un mouchoir, mes yeux br\xFBlent !"],LIVREUR:["Vite chef, le client m'attend en haut !","Emballe rapide, mon moteur tourne !","Priorit\xE9 livraison, le trafic va bloquer !","C'est pr\xEAt ? Je dois tracer !"],CRITIQUE:["Attends, je filme d'abord pour mes abonn\xE9s !","Trop styl\xE9 ce thon, regardez ce croustillant !","Faites un joli plat bien photog\xE9nique !","Abidjan 2026 valide fort ce garbadrome !"],MATCH:["Allez les \xC9l\xE9phants, tirez au but !","Oh non, comment il a rat\xE9 \xE7a !","Goooal ! Le quartier va trembler ce soir !","Silence, c'est le penalty d\xE9cisif !"],SALUT_PASSANT:["Bon courage chef, bonne journ\xE9e !","On dit quoi le patron ?","\xC0 tout \xE0 l'heure, garde ma part !","Que la journ\xE9e soit bonne, chef !","Salut le boss, \xE7a chauffe bien !"],COACH:["Bienvenue petit, ici commence ta vraie vie.","Va vite chercher les sacs dehors.","Range bien le thon, chaque pi\xE8ce compte.","Coupe l'oignon et la tomate bien fin.","Balaie \xE7a bien, le garba aime la propret\xE9.","Vide la pelle, sors \xE7a au grand bac.","Remplis la carafe, le client a d\xE9j\xE0 soif.","Cherche l'eau au robinet, la barrique crie famine.","Classe le poisson proprement dans les bacs.","Regarde ton t\xE9l\xE9phone, v\xE9rifie ce qui reste l\xE0.","Ouvre la boutique, le quartier attend.","Sers le client avec un grand sourire.","Lave les assiettes, la propret\xE9 attire.","Essuie la table, autre client va s'asseoir.","Ferme tout et compte ton argent."],LECON:["","","","","","","Mets huile dedans, le poisson va coller.","Change cette eau, c'est devenu bouillon de vaisselle.","Commande au march\xE9 maintenant, sinon rupture assur\xE9e.","Gaz va finir, pr\xE9vois bouteille de secours.","V\xE9rifie ton t\xE9l\xE9phone, on ne devine jamais.","Coupe oignon et tomate, piment attend pas."],FIN_JOURNEE:["Bilan du jour \xB7 Les comptes","Fin de journ\xE9e \xB7 Caisse d'Issa","Cl\xF4ture \xB7 Recette et pertes"]};function _e(n,e={}){let t=vl[n];return t[Math.floor(Math.random()*t.length)].replace(/\{(\w+)\}/g,(s,r)=>e[r]===void 0?"":typeof e[r]=="number"?`${e[r]} F`:e[r])}var Cv={2:[{img:"ui/mobilemoney",t:"Paiements Wave",d:"V\xE9rifie sur ton t\xE9l\xE9phone que l'argent est arriv\xE9"},{img:"shop/bache",t:"B\xE2che, bassines, \xE9tag\xE8re\u2026",d:"De nouveaux articles \xE0 la Boutique"},{img:"market/attieke",t:"Rajouts",d:"Les clients redemandent pendant le repas"}],3:[{img:"ui/fish",t:"Ils se servent seuls",d:"Regarde bien dans quel bac ils prennent"},{img:"shop/table3",t:"Une 3e table",d:"Et les plantes, la sono, le cong\xE9lateur"},{img:"shop/plateau",t:"Grand plateau",d:"Quatre assiettes d'un coup"}],4:[{img:"ui/cube_box",t:"Voleurs de cubes",d:"Garde un \u0153il sur la bo\xEEte"},{img:"shop/lambris",t:"Lambris et carrelage",d:"Le lieu devient propre"},{img:"ui/shop",t:"Les boss viennent en voiture",d:"Ils sont press\xE9s mais paient bien"}],5:[{img:"ui/staff",t:"Aides \xE0 engager",d:"Salle et vaisselle"},{img:"market/billets",t:"Bandes de cinq",d:"700 F pour tout le monde"},{img:"shop/tele",t:"T\xE9l\xE9 et \xE9vier",d:"Les soirs de match, \xE7a d\xE9borde"}],6:[{img:"ui/market",t:"Livreurs \xE0 moto",d:"Commandes \xE0 emporter, pay\xE9es 40 % de plus"},{img:"shop/comptoir",t:"Comptoir carrel\xE9",d:"Et la porcelaine, la terrasse"}],7:[{img:"ui/goal",t:"Soirs de match",d:"Double affluence quand la t\xE9l\xE9 marche"},{img:"shop/facade",t:"Le quartier te conna\xEEt",d:"Les passants te saluent"}],8:[{img:"shop/vitres",t:"Vitrer le garbadrome",d:"La pluie et la poussi\xE8re restent dehors"}],9:[{img:"ui/goal",t:"La critique du garba",d:"Elle filme tout : sers-la vite et bien"}],10:[{img:"shop/clim",t:"Le climatiseur",d:"Une fois le lieu vitr\xE9"}],11:[{img:"market/billets",t:"Client\xE8le de bureau",d:"Plus de boss, plus de pourboires"}],12:[{img:"ui/level",t:"Grand patron",d:"Tout Abidjan conna\xEEt ton nom"}]},bt=(n,e,t,i,s,r)=>({id:n,lvl:e,price:t,name:i,desc:s,needs:r}),Va=[bt("affiches",1,4e3,"Affiches et calendrier","\xC7a habille les murs et \xE7a fait rire (+3 % patience)"),bt("toile",1,6e3,"Toile cir\xE9e neuve","Sur le comptoir et les tables (+3 % patience)"),bt("assiettes",1,8e3,"4 assiettes en plus","Tu tiens plus longtemps avant la vaisselle"),bt("lampes",1,1e4,"Trois ampoules","Le soir, on y voit et les clients restent"),bt("glaciere",1,12e3,"Glaci\xE8re et eau en sachet","Sachets d'eau fra\xEEche \xE0 50 F"),bt("savon",2,9e3,"Savon liquide","La graisse part deux fois plus vite"),bt("bassines",2,14e3,"Bassines neuves","L'eau se salit deux fois moins vite"),bt("etagere",2,15e3,"\xC9tag\xE8re murale","Cubes et mayo rang\xE9s : moins de vols"),bt("oeufs",2,15e3,"\u0152ufs bouillis","Des clients ajoutent un \u0153uf (100 F)"),bt("bidons",2,18e3,"Bidons d'eau","Petites bouteilles \xE0 100 F","glaciere"),bt("ventilo",2,25e3,"Ventilateur","Les clients patientent plus (+15 %)"),bt("bache",2,28e3,"B\xE2che de devant","La pluie ne g\xE2te plus les sacs ni la cour"),bt("plantes",3,12e3,"Plantes vertes","Un peu de fra\xEEcheur (+4 % patience)"),bt("plateau",3,28e3,"Grand plateau","Tu portes 4 assiettes au lieu de 2"),bt("peinture",3,35e3,"Peinture neuve","Murs propres (+10 % patience)"),bt("table3",3,4e4,"3e table et bancs","Deux places assises en plus"),bt("sono",3,42e3,"Sono","Musique : \xE7a danse et \xE7a attire du monde"),bt("enseigne",3,45e3,"Enseigne lumineuse","On te voit de loin, surtout le soir"),bt("congel",3,11e4,"Cong\xE9lateur","Eau glac\xE9e, et le thon ne se g\xE2te plus la nuit"),bt("tables",4,48e3,"Belles tables","Des clients laissent un pourboire"),bt("facade",4,55e3,"Fa\xE7ade repeinte","Muret, poteaux et devanture (+ de clients)","peinture"),bt("lavabo",4,6e4,"Lavabo","Les clients se lavent les mains (+10 % patience)"),bt("lambris",4,7e4,"Plafond en lambris","Fini la t\xF4le au-dessus de la t\xEAte (+5 % patience)","peinture"),bt("distrib",4,75e3,"Distributeur d'eau","Carafes remplies sans aller au robinet","bidons"),bt("carreaux",4,9e4,"Carrelage neuf","Le sol se salit moins (+5 % patience)"),bt("evier",5,95e3,"\xC9vier inox","Eau courante : plus de seau pour la vaisselle","bassines"),bt("tele",5,11e4,"T\xE9l\xE9vision","Le foot passe : on patiente (+20 %) et on revient"),bt("machine",5,12e4,"Machine \xE0 d\xE9couper","Bakary d\xE9coupe deux fois plus vite"),bt("porcelaine",6,65e3,"Assiettes en porcelaine","4 assiettes de plus, et \xE7a donne du pourboire","assiettes"),bt("bacs",6,85e3,"Bacs inox","Le poisson reste chaud (+5 % patience)"),bt("terrasse",6,9e4,"Terrasse","Banc et parasol : on attend dehors \xE0 l'ombre"),bt("comptoir",6,13e4,"Comptoir carrel\xE9","Un vrai comptoir de restaurant (+8 % patience)","bacs"),bt("vitres",8,35e4,"Vitrer le garbadrome","Fa\xE7ade vitr\xE9e et devanture couverte (+10 % patience)","carreaux"),bt("clim",10,6e5,"Climatiseur","Le grand luxe (+25 % patience)","vitres")],Pv={affiches:.03,toile:.03,lampes:.02,plantes:.04,ventilo:.15,peinture:.1,sono:.06,lavabo:.1,lambris:.05,carreaux:.05,congel:.05,tele:.2,bacs:.05,terrasse:.08,comptoir:.08,vitres:.1,clim:.25},Gp=n=>4e3*n,HT={8:.85,9:.75,10:.85,11:1.15,12:1.7,13:1.6,14:1,15:.75,16:.8,17:1,18:1.25,19:1.6,20:1.4,21:.8},GT={1:{n:2,lent:2.8,pat:1.6,mot:"Premier jour : peu de monde, le quartier ne te conna\xEEt pas encore."},2:{n:3,lent:2.1,pat:1.35,mot:"Le bouche-\xE0-oreille commence, un peu plus de monde aujourd'hui."},3:{n:4,lent:1.6,pat:1.2,mot:"Ton nom commence \xE0 tourner dans le quartier."},4:{n:5,lent:1.3,pat:1.1}},Fh=(n,e)=>GT[n]??{n:Math.min(9,5+Math.floor(e/2)),lent:1,pat:1},Vp=n=>HT[Math.floor(n/60)]??.6,Wa=n=>`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,Qs=480,zh=1320,Oh=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},kh=n=>Oh(1080,1160,n)+(1-Oh(350,410,n)),Iv=n=>Oh(1e3,1090,n)*(1-Oh(1105,1155,n));Lh(45);{let n=0,e=t=>t.then(()=>Lh(45+6*++n));await Promise.all([...["homme","femme"].map(t=>e(Fx(t))),...["rue","articles","atelier","resto","thon"].map(t=>e(Mp(t))),e(Mp("details",!0))]),(!cl("homme")||!cl("femme")||!wt("Passoire"))&&bv(new Error("mod\xE8les non charg\xE9s"))}var cn=new fh({antialias:!0,powerPreference:"high-performance"});cn.setPixelRatio(Math.min(window.devicePixelRatio,1.6));cn.setSize(window.innerWidth,window.innerHeight);cn.shadowMap.enabled=!0;cn.shadowMap.type=yu;cn.shadowMap.autoUpdate=!1;cn.outputColorSpace=Gt;document.body.prepend(cn.domElement);var Y=new ya;Y.background=new Ae(11127776);Y.fog=new Lo(13162204,26,78);var it=new Cn(70,window.innerWidth/window.innerHeight,.05,160);Y.add(it);var nd=new Aa(16774368,7033920,1.1);Y.add(nd);var xs=new Ra(16773072,2.2);xs.position.set(6,10,8);xs.castShadow=!0;xs.shadow.mapSize.set(1024,1024);Object.assign(xs.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});Y.add(xs);var Hn=[],ue=[];function et(n,e=.85){return new Fe({color:n,roughness:e})}function ze(n,e,t,i,s,r,a,{solid:o=!1,parent:l=Y}={}){let c=new re(new ct(n,e,t),typeof i=="number"?et(i):i);return c.position.set(s,r+e/2,a),c.castShadow=c.receiveShadow=!0,l.add(c),o&&Hn.push({x0:s-n/2,x1:s+n/2,z0:a-t/2,z1:a+t/2}),c}function tn(n,e,t,i,s,r,a,{solid:o=!1,seg:l=24,parent:c=Y}={}){let h=new re(new rn(n,e,t,l),typeof i=="number"?et(i):i);return h.position.set(s,r+t/2,a),h.castShadow=h.receiveShadow=!0,c.add(h),o&&Hn.push({x0:s-e,x1:s+e,z0:a-e,z1:a+e}),h}function Dl(n,{w:e=512,h:t=256,bg:i="#fff7e0",fg:s="#3a210b",font:r="bold 64px sans-serif",border:a=null}={}){let o=document.createElement("canvas");o.width=e,o.height=t;let l=o.getContext("2d");l.fillStyle=i,l.fillRect(0,0,e,t),a&&(l.strokeStyle=a,l.lineWidth=14,l.strokeRect(7,7,e-14,t-14)),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";let c=Array.isArray(n)?n:[n];c.forEach((f,d)=>{l.font=typeof r=="string"?r:r[d],l.fillText(f,e/2,t*(d+1)/(c.length+1))});let h=new Yn(o);return h.colorSpace=Gt,h.anisotropy=4,h}function Nl(n,e,t,i,s,r,a=0,o={}){let l=new re(new Fn(e,t),new Fe({map:Dl(n,o),roughness:.9}));return l.position.set(i,s,r),l.rotation.y=a,Y.add(l),l}var Dt=7,st=8,bi=2.7,c0=1.75;function VT(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#6e5a44",t.fillRect(0,0,256,256);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*64,o=r*64;n&&(s*7+r*3)%5===0||(t.fillStyle=n?(s+r)%2?"#bcae92":"#a8977a":(s+r)%2?"#d9c9a8":"#bfa985",t.beginPath(),n&&(s+r*2)%3===0?(t.moveTo(a+2,o+2),t.lineTo(a+62,o+2),t.lineTo(a+62,o+40),t.lineTo(a+38,o+62),t.lineTo(a+2,o+62)):t.rect(a+2,o+2,60,60),t.fill(),n&&(t.strokeStyle="rgba(60,45,30,.8)",t.lineWidth=1.5,t.beginPath(),t.moveTo(a+10+s*13%40,o+4),t.lineTo(a+30,o+30),t.lineTo(a+50-r*11%30,o+60),t.stroke()))}let i=new Yn(e);return i.wrapS=i.wrapT=vr,i.colorSpace=Gt,i}function Lv(n,e,t){let i=VT(t);i.repeat.set(Dt/1.2,(e-n)/1.2);let s=new re(new Fn(Dt,e-n),new Fe({map:i,roughness:t?.95:.7}));return s.rotation.x=-Math.PI/2,s.position.set(0,0,(n+e)/2),s.receiveShadow=!0,Y.add(s),s}var WT=[Lv(-st/2,c0,!1),Lv(c0,st/2,!0)],un=c0+.15,Md=un+st/2,Sd=(un-st/2)/2,qT=Re({color:14256730,roughness:.95},`float a = nn(vB*3.2), b = nn(vB*17.0), y = vB.y; diffuseColor.rgb *= 0.74 + 0.30*a + 0.12*b;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20,0.125,0.08), 0.60*smoothstep(0.42,0.0,y + 0.22*a));
  diffuseColor.rgb *= 1.0 - 0.28*smoothstep(2.1,2.7,y)*smoothstep(0.45,0.7,nn(vec3(vB.x*9.0,y*0.8,vB.z*9.0)));
  float xx = vB.z > 0.0 ? -vB.x : vB.x; float w = 0.07*nn(vB*13.0);
  if (y < 0.64+w && xx > 0.98-w && xx < 1.74-0.78*(y-0.1)+w) { vec2 q = vec2((xx + (mod(floor(y*10.0),2.0))*0.06)/0.12, y*10.0); vec2 f = abs(fract(q)-0.5); diffuseColor.rgb = max(f.x*1.0, f.y) > 0.42 ? vec3(0.30,0.27,0.23) : vec3(0.36,0.115,0.055)*(0.7+0.6*nn(vec3(floor(q),2.0)*3.1)); }`),$T=Re({color:16777215,roughness:.6},"float a = nn(vB*4.0); vec3 c = vB.y < 1.05 ? vec3(0.05,0.30,0.19) : vB.y < 1.10 ? vec3(0.80,0.52,0.08) : vec3(0.90,0.80,0.58); diffuseColor.rgb = c * (0.93 + 0.09*a);"),s_=[],r_=[],a_=[];function U0(n,e,t,i){for(let s of[-.25,.25]){let r=new re(new ct(t/2,bi,.12).translate(0,bi/2,0),qT);Ze(r,"Mur",[t/2,bi,.125,0]),r.rotation.y=i,r.position.set(n+Math.cos(i)*t*s,0,e-Math.sin(i)*t*s),r.castShadow=r.receiveShadow=!0,Y.add(r),s_.push(r)}}U0(0,-st/2,Dt,0);U0(-Dt/2,Sd,Md,Math.PI/2);U0(Dt/2,Sd,Md,-Math.PI/2);Hn.push({x0:-Dt/2,x1:Dt/2,z0:-st/2-.06,z1:-st/2+.06},{x0:-Dt/2-.06,x1:-Dt/2+.06,z0:-st/2,z1:un},{x0:Dt/2-.06,x1:Dt/2+.06,z0:-st/2,z1:un});var XT=Re({color:16777215,roughness:1},"float a = nn(vB*12.0), b = nn(vB*50.0); diffuseColor.rgb = mix(vec3(0.42,0.37,0.31), vec3(0.62,0.55,0.46), a) * (0.8+0.3*b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24,0.11,0.06), 0.6*smoothstep(0.16,0.0,vB.y+0.05*a));");for(let n of[-1,1]){let e=st/2-un,t=Ze(new re(new ct(e,.38,.13).translate(0,.19,0),et(10127992)),"Muret",null,wt("Muret")&&XT);t.rotation.y=Math.PI/2,t.position.set(n*Dt/2,0,(un+st/2)/2),t.castShadow=t.receiveShadow=!0,Y.add(t),r_.push(t),Hn.push({x0:n*Dt/2-.06,x1:n*Dt/2+.06,z0:un,z1:st/2})}var Ed=Re({color:8015402,roughness:1},"float g = nn(vec3(vB.x*45.0, vB.y*3.0, vB.z*45.0)); diffuseColor.rgb *= 0.55 + 0.75*g; diffuseColor.rgb *= 0.6 + 0.4*smoothstep(0.0,0.35,vB.y);");for(let n of[-Dt/2+.1,Dt/2-.1])a_.push(Ze(ze(.13,bi+.3,.13,8014374,n,0,un),"Poteau",[.13,bi+.3,.13,-(bi+.3)/2],wt("Poteau")&&Ed));{let n=new Ve,e=Md+.5,t=Dt+.6,i=4,s=4,r=Re({color:16777215,roughness:.55,metalness:.45},"float a = nn(vec3(vB.x*2.0,1.0,vB.z*1.3)), b = nn(vB*vec3(9.0,9.0,3.0)); vec3 c = vec3(0.50,0.52,0.53)*(0.75+0.35*b); diffuseColor.rgb = mix(c, vec3(0.30,0.105,0.035)*(0.6+0.7*b), smoothstep(0.40,0.72,a*0.7+b*0.35));");if(wt("Tole")){let a=Ze(new re(new ct(1,1,1)),"Tole",[t/i+.06,.06,e/s+.12,0]),o=new mi(a.geometry,r,i*s),l=new Ct;for(let c=0;c<i;c++)for(let h=0;h<s;h++)l.position.set((c+.5-i/2)*t/i,(c+h)%2*.012,(h+.5-s/2)*e/s),l.updateMatrix(),o.setMatrixAt(c*s+h,l.matrix);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,n.add(o)}else{let a=new re(new Fn(t,e).rotateX(-Math.PI/2),new Fe({color:10132122,side:vt}));a.castShadow=!0,n.add(a)}for(let a of[-2.6,-.9,.8]){let o=new re(new ct(t,.09,.07),Ed);o.position.set(0,-.05,a),n.add(o)}n.rotation.x=.03,n.position.set(0,bi+.17,Sd+.25),Y.add(n)}var o_={w:1024,h:288,bg:"#eeece4",fg:"#b0221b",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#1f6b3a"},l_={w:1024,h:288,bg:"#fbfbf7",fg:"#c8201a",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#c9cdcf"},vs="Garba chez ISSA",Br=null;function id(n){let e=n.trim().split(/\s+/);return e.length>1?[e[0].toUpperCase(),e.slice(1).join(" ")]:[n.toUpperCase(),""]}var Yl=un+.46,jl=bi+.6,YT=ze(3.28,.96,.05,Ed,0,jl-.48,Yl-.035);for(let n of[-1.2,1.2])ze(.06,.9,.05,Ed,n,jl-.55,Yl-.08);var u0=Nl(id(vs),3.2,.9,0,jl,Yl,0,o_);function c_(){let n=!!u.up.vitres,e=n?3.36:jl,t=n?st/2+.12:Yl;YT.position.set(0,e,t-.035),u0.position.set(0,e,t),Br&&Br.position.set(0,e,t+.015)}function B0(n){if(vs=(n||"").trim().slice(0,24)||"Garba chez ISSA",u0.material.map=Dl(id(vs),o_),u0.material.needsUpdate=!0,Br){let e=Dl(id(vs),l_);Br.material.map=e,Br.material.emissiveMap=e,Br.material.needsUpdate=!0}}var ri=[150,200,250,300,500],ce={x:.15,z:1.2,w:3.5,d:.9,h:.88};if(wt("Comptoir"))Ze(ze(ce.w,ce.h,ce.d,8018490,ce.x,0,ce.z),"Comptoir",null,ni);else{ze(ce.w,.05,ce.d,8018490,ce.x,ce.h-.05,ce.z);for(let n of[-1,1])for(let e of[-1,1])ze(.06,ce.h-.05,.06,5913120,ce.x+n*(ce.w/2-.05),0,ce.z+e*(ce.d/2-.05))}var jT=ze(ce.w+.04,.03,ce.d+.04,Re({color:16777215,roughness:.5},"vec2 q = fract(vB.xz*vec2(7.0,7.0)) - 0.5; float r = length(q), t = atan(q.y,q.x); vec3 c = vec3(0.36,0.52,0.045); if (r < 0.20+0.07*cos(t*5.0)) c = vec3(0.86,0.80,0.20); if (r < 0.08) c = vec3(0.62,0.08,0.03); diffuseColor.rgb = c;"),ce.x,ce.h,ce.z),ZT=ze(ce.w,ce.h-.12,.02,3095082,ce.x,.05,ce.z+ce.d/2);Hn.push({x0:ce.x-ce.w/2,x1:ce.x+ce.w/2,z0:ce.z-ce.d/2,z1:ce.z+ce.d/2});var Nt=ce.h+.03,JT=[2068302,2781120,14172202,14721056,8007562];function Td(n,e,t,i,s,r,a,o=!0){let l=ze(n,e,t,Yi(i),s,r,a);if(Ze(l,"Bac",[n,e,t,-e/2]),o){let c=lv(n*.93,e*.86,t*.93,-e/2+.03),h=cv(n*.58,t*.58);h.position.y=-e/2+.018,l.add(c,h),l.userData.passoire=c,l.userData.flaque=h}return l}var Ms=ri.map((n,e)=>{let t=ce.x-ce.w/2+.42+e*.66,i=Td(.6,.17,.46,JT[e],t,Nt,ce.z+.19);return Nl(`${n} F`,.3,.12,t,Nt+.07,ce.z+.455,0,{w:256,h:96,font:"bold 66px sans-serif",bg:"#fff3c4",fg:"#7a1a0a",border:"#7a1a0a"}),Nl(`${n}`,.16,.07,t,Nt+.07,ce.z-.035,Math.PI,{w:192,h:84,font:"bold 62px sans-serif",bg:"#fff3c4",fg:"#7a1a0a"}),i}),wd=tn(.36,.28,.2,Yi(8007454),ce.x-1.1,Nt,ce.z-.22);Ze(wd,"Bassine");Ze(tn(.33,.33,.04,15985362,ce.x-1.1,Nt+.17,ce.z-.22),"Attieke",[.64,.15,.64,-.03],wt("Attieke")&&fl);var Ul=ce.x-.585,bn=new I(ce.x-.225,Nt,ce.z-.27),Ad=tn(.13,.1,.085,2071130,Ul,Nt,ce.z-.27);Ze(Ad,"Bol");var Nr=wh(70,.1,.045,3);Nr.position.set(Ul,Nt+.045,ce.z-.27);Y.add(Nr);var Rd=rt("Planche",[.36,.022,.23,0],ni);Rd.position.copy(bn);Y.add(Rd);var Dr={oignon:rt("Rondelle",[.082,.045,.082,0],av),tomate:rt("Rondelle",[.08,.043,.08,0],ov),piment:rt("Piment",[.09,.022,.024,0],Cp),entier:rt("Oignon",null,Ap),entiere:rt("Tomate",null,Rp)};{let n={oignon:[-.05,.022,.03],tomate:[.06,.022,.05],piment:[0,.024,-.075],entier:[.225,0,.08],entiere:[.225,0,-.02]};for(let[e,t]of Object.entries(Dr))t.position.copy(bn).add(new I(...n[e])),t.rotation.y=n[e][0]*9,Y.add(t);for(let e of["entier","entiere"]){Dr[e].geometry.computeBoundingBox();let t=Dr[e].geometry.boundingBox;Dr[e].scale.setScalar(.075/(t.max.x-t.min.x)),Dr[e].position.y=Nt-t.min.y*Dr[e].scale.x}}var ps=Th();ps.scale.setScalar(.72);ps.rotation.set(Math.PI/2,0,.12);ps.position.set(bn.x+.02,Nt+.034,bn.z-.035);Y.add(ps);var ao=new Ve;Y.add(ao);var h0=14,d0=()=>6+(u.up.assiettes?4:0)+(u.up.porcelaine?4:0);for(let n=0;n<h0;n++)Ze(tn(.12,.1,.022,ka,ce.x+.5,Nt+n*.022,ce.z-.25,{parent:ao}),"Assiette",[.25,.024,.25,-.011]);var O0=ze(.18,.04,.14,new Fe({color:16777215,transparent:!0,opacity:.55,roughness:.2}),ce.x+.2,Nt,ce.z-.25),F0=ze(.2,.05,.14,1118481,ce.x+.8,Nt,ce.z-.25),Us=ze(.45,.42,.34,3108816,ce.x+2.05,0,ce.z+.15),z0=ze(.47,.05,.36,16119285,ce.x+2.05,.42,ce.z+.15);Ze(Us,"Glaciere",[.46,.46,.35,-.21],wt("Glaciere")&&Re({color:16777215,roughness:.45},"diffuseColor.rgb = vB.y > 0.165 ? vec3(0.88,0.89,0.88) : vec3(0.03,0.15,0.55);"));wt("Glaciere")&&Y.remove(z0);Us.visible=z0.visible=!1;var u_=new $o;function k0(n,e){let t=new Fe({color:e,roughness:.6});return u_.load(n,i=>{i.colorSpace=Gt,t.map=i,t.color.set(16777215),t.needsUpdate=!0}),t}var KT=k0("assets/ui/cube_wrap.webp",14694699),QT=k0("assets/ui/mayo_sachet.webp",16117712);for(let[n,e,t]of[[O0,gl,7],[F0,new Fe({color:855312,roughness:.32}),8]])if(wt("Sachet")){n.material=new Ci({visible:!1}),n.castShadow=!1;for(let i=0;i<t;i++){let s=rt("Torchon",[.175+i%3*.008,.012,.135,0],e);s.position.set(n.position.x+Math.sin(i*3)*.008,Nt+.002+i*.0065,n.position.z+Math.cos(i*5)*.007),s.rotation.y=Math.sin(i*7)*.16,s.castShadow=!1,Y.add(s)}}var H0=ze(.24,.02,.18,14211288,ce.x+1.1,Nt,ce.z-.25),h_=[];for(let n=0;n<14;n++){let e=new re(new ct(.035,.006,.065),QT);e.position.set(ce.x+1.02+n%4*.05+Math.sin(n*7)*.01,Nt+.025+Math.floor(n/4)*.007,ce.z-.31+Math.floor(n/4%2)*.06+Math.cos(n*3)*.02),e.rotation.y=Math.sin(n*5)*.8,Y.add(e),h_.push(e)}var Zl=ze(.16,.07,.12,0,ce.x+1.45,Nt,ce.z-.25);Zl.material=k0("assets/ui/cube_wrap.webp",15909424);var f0=[];for(let n=0;n<12;n++){let e=new re(new ct(.03,.03,.03),KT);e.position.set(ce.x+1.395+n%4*.035,Nt+.085+Math.floor(n/8)*.03,ce.z-.285+Math.floor(n/4%2)*.04),e.rotation.y=Math.sin(n*3)*.3,Y.add(e),f0.push(e)}Ze(ze(1.3,.85,.7,9067058,-2.55,0,2.9,{solid:!0}),"Poste",null,wt("Poste")&&ni);Ze(ze(.42,.09,.42,14267002,-2.55,.85,2.85),"Billot",null,wt("Billot")&&Qx);var Cd=Th();Cd.rotation.set(Math.PI/2,0,.5);Cd.position.set(-2.32,.952,2.73);Y.add(Cd);var Ki=rt("Thon_C",[.2,.09,.11,-.045],Fa);Ki.position.set(-2.55,.985,2.86);Ki.rotation.y=.2;Ki.visible=!1;Y.add(Ki);var nr=Ip();nr.position.set(-2.55,.985,2.84);nr.rotation.set(1.42,.25,0,"YXZ");nr.visible=!1;Y.add(nr);var d_=[];Td(.44,.15,.4,12597547,-3,.85,2.92,!1);for(let n=0;n<6;n++){let e=rt("Thon_"+"ABC"[n%3],[.15,.085,.095,-.04],Fa);e.position.set(-3+[-.07,.07,0,-.05,.06,0][n],.915+(n>2?.055:0),2.92+[-.05,-.04,.06,.03,.02,-.03][n]),e.rotation.y=n*1.3,Y.add(e),d_.push(e)}{Td(.4,.13,.38,15921898,-2.09,.85,2.96,!1);let n=Ze(tn(.15,.15,.06,Sh,-2.09,.885,2.96),"Attieke",[.31,.075,.3,-.03]);n.castShadow=!1;let e=Ze(tn(.07,.05,.05,4165466,-2.3,.85,3.13),"Bol"),t=Ze(tn(.055,.055,.02,Sh,-2.3,.88,3.13),"Attieke",[.11,.03,.11,-.01]);e.castShadow=t.castShadow=!1,Ze(ze(.27,.25,.27,Yi(1909808),-1.72,0,3.05),"Seau");for(let i=0;i<4;i++){let s=rt("Thon_A",[.09,.03,.06,0],Fa);s.position.set(-1.72+Math.sin(i*2)*.05,.18+i*.012,3.05+Math.cos(i*2)*.05),s.rotation.set(i,i*2,0),Y.add(s)}}var f_=tn(.17,.17,.55,15909424,-3.15,0,3.6,{solid:!0});Ze(f_,"Bidon",[.36,.55,.26,-.275],wt("Bidon")&&Ep);Ze(tn(.16,.16,.45,3112912,-2.9,0,.6,{solid:!0}),"Gaz",[.34,.6,.34,-.225]);var Jl=Ze(tn(.32,.26,.32,3815994,-2.9,.45,.6),"Wok",[.72,.2,.72,-.03],wt("Wok")&&Xx),e2=new Fe({color:12089628,roughness:.08,metalness:.2});tn(.3,.3,.02,e2,-2.9,.74,.6);var zr=[0,1].map(n=>{let e=rt("Thon_"+"AB"[n],[.15,.085,.1,-.045],wp);return e.position.set(-2.98+n*.17,.62,.55+n*.1),e.visible=!1,Y.add(e),e}),li=[],p_=[-1.6,1.4,-.1];for(let n of p_){let e=n!==-.1,t={x:n,enabled:e,mesh:ze(1.2,.72,.7,10119738,n,0,-2.8,{solid:e}),dirty:!1,seats:[n-.3,n+.3].map(i=>({x:i,taken:null})),parts:[]};t.parts.push(t.mesh,ze(1.2,.42,.28,8014374,n,0,-2.15,{solid:e}),ze(1.2,.42,.28,8014374,n,0,-3.5,{solid:e})),t.parts.slice(0,3).forEach((i,s)=>Ze(i,s?"Banc":"Table",null,wt("Table")&&ni)),li.push(t)}var m_=Ze(ze(1.5,.6,.6,9067058,2.6,0,3,{solid:!0}),"Table_Eau",null,wt("Table_Eau")&&ni),g_=Ze(tn(.35,.28,.21,Yi(8006172),2.24,.6,3),"Bassine"),x_=Ze(tn(.35,.28,.21,Yi(2060213),2.96,.6,3),"Bassine"),Mn=Ah(.305,11128020,.5),Qi=Ah(.305,9425124,0);Mn.position.set(2.24,.765,3);Qi.position.set(2.96,.765,3);Y.add(Mn,Qi);var t2=Ze(ze(.4,.6,.4,9067058,1.62,0,3.02,{solid:!0}),"Table_Eau",null,wt("Table_Eau")&&ni),v_=Re({color:16777215,roughness:.4},"float a = nn(vB*45.0), b = nn(vB*110.0), r = length(vB.xz); vec3 c = vec3(0.028,0.21,0.63); if (a > 0.52 && r < 0.10) c = mix(vec3(0.55,0.24,0.03), vec3(0.88,0.80,0.58), step(0.55,b)); diffuseColor.rgb = c;"),__=[];for(let n=0;n<14;n++){let e=Ze(new re(new rn(.12,.1,.022,24),v_),"Assiette",[.25,.028,.25,0]);e.position.set(1.62+Math.sin(n*2.7)*.014,.6+n*.026,3.02+Math.cos(n*1.9)*.014),e.rotation.set(Math.sin(n*3)*.04,n*1.3,Math.cos(n*2)*.04),e.castShadow=!0,e.visible=!1,Y.add(e),__.push(e)}var y_=[];for(let n=0;n<5;n++){let e=Ze(new re(new rn(.12,.1,.022,24),v_),"Assiette",[.25,.03,.25,-.011]);e.position.set(2.24+Math.sin(n*2.2)*.1,.755+n*.012,3+Math.cos(n*2.2)*.09),e.rotation.set(.5+Math.sin(n)*.25,n,.3),e.castShadow=!0,Y.add(e),y_.push(e)}var oo=ml();oo.position.set(2.6,.625,2.76);oo.rotation.y=.4;Y.add(oo);var Pd=rt("Savon",[.085,.045,.055,0],Re({color:16777215,roughness:.45},"diffuseColor.rgb = vec3(0.72,0.60,0.34) * (0.86 + 0.2*nn(vB*60.0));"));Pd.position.set(2.6,.6,2.9);Pd.rotation.y=.3;Y.add(Pd);var Id=Ze(ze(.46,.6,.46,Yi(2831424),3.18,0,1.55,{solid:!0}),"Poubelle"),Wp=Ze(tn(.18,.18,.05,Re({color:16777215,roughness:1},"float a = nn(vB*30.0), b = nn(vB*65.0); diffuseColor.rgb = b > 0.62 ? vec3(0.85,0.82,0.74) : mix(vec3(0.16,0.09,0.04), vec3(0.36,0.30,0.10), a);"),3.18,.2,1.55),"Attieke",[.36,.13,.36,-.04]),G0=Ze(ze(.8,1.05,.8,Yi(3112250),4.6,0,6.6,{solid:!0}),"Poubelle"),to=[-3.05,-2.5].map(n=>{let e=tn(.27,.27,.85,3104688,n,0,-3.6,{solid:!0});return e.userData.water=tn(.25,.25,.02,8370392,n,.85,-3.6),Ze(e,"Barrique"),e.userData.level=.6,e}),lr=[];for(let n of p_){let e=li.find(s=>s.x===n),t=tn(.06,.075,.24,new Fe({color:16748464,transparent:!0,opacity:.55,roughness:.3}),n,.72,-2.8),i=new re(new rn(.05,.065,1,14),new Fe({color:10474464,transparent:!0,opacity:.8}));t.add(i),Ze(t,"Pichet",[.19,.24,.16,-.12]),t.userData={kind:"carafe",icon:"\u{1F4A7}",name:"Carafe",h:.24,level:1,water:i,home:t.position.clone(),table:n},lr.push(t),e.parts.push(t);for(let s of[-.3,.3])e.parts.push(Ze(tn(.04,.032,.09,new Fe({color:s<0?3112888:14197532,roughness:.4,side:vt}),n+s,.72,-2.75),"Gobelet",[.084,.092,.083,-.045]));e.enabled||e.parts.forEach(s=>{s.visible=!1})}var p0={closed:new Fe({map:Dl("FERM\xC9",{bg:"#c0392b",fg:"#fff",font:"bold 120px sans-serif"})}),open:new Fe({map:Dl("OUVERT",{bg:"#27ae60",fg:"#fff",font:"bold 120px sans-serif"})})},$r=new re(new ct(.7,.35,.03),p0.closed);$r.position.set(Dt/2-.1,1.3,un+.08);$r.castShadow=!0;Y.add($r);var u={min:Qs,garnis:3,second:[],trempe:0,pelle:0,ordures:0,emp:{},kg:{Atti\u00E9k\u00E9:.5,Oignons:.3,Tomates:.3,Huile:0,Piment:.25},cubes:14,mayoSachets:8,gas:3.2,potOil:1.2,hier:0,tut:{binned:0,washed:0},level:1,fidelity:0,stolenFish:0,stolenCubes:0,caught:0,up:{},waterSachets:0,bottles:0,day:1,cash:0,waveIn:0,lostWave:0,waveLog:[],dayStarted:!1,epargne:0,poche:0,complaints:0,money:5e3,recette:0,served:0,angry:0,open:!1,carrying:null,stock:{Atti\u00E9k\u00E9:0,Oignons:0,Tomates:0,Huile:0,Thon:0}},le=n=>document.getElementById(n);function Pt(){if(le("money").textContent=m0(u.money),le("state").textContent=u.open?"Ouvert":"Ferm\xE9",le("stateAct").textContent=u.open?"Fermer":"Ouvrir",le("stateBox").classList.toggle("on",u.open),le("lvl").textContent=u.level,le("titre").textContent=V0(),le("carry").style.display=u.carrying?"":"none",u.carrying&&["plate","sachet"].includes(u.carrying.userData.kind))le("carry").className="ord plat",le("carry").innerHTML=x2(u.carrying.userData);else if(u.carrying){let t=u.carrying.userData;le("carry").className="",le("carry").textContent=`${t.name==="Thon"?`Carton de ${Ql("Thon",t.qty)}`:`${t.name}${t.unit?`, ${t.qty} ${t.unit}`:""}`}${t.gate?" : g\xE2t\xE9, \xE0 jeter dans la grande poubelle":""}`}let n=typeof Uv=="function"?Uv():6;le("plates").textContent=`${n}`,le("platesBox").classList.toggle("low",n===0),le("pelleBox").style.display=u.pelle?"":"none",le("pelle").textContent=`${u.pelle}/4`,le("day").textContent=`Jour ${u.day}`,le("heure").textContent=Wa(u.min);let e=Ld();le("goalA").textContent=`${u.served}/${e.served} servis`,le("goalA").className=u.served>=e.served?"ok":"",le("goalB").textContent=`${Math.round(u.recette).toLocaleString("fr-FR")}/${m0(e.recette)}`,le("goalB").className=u.recette>=e.recette?"ok":"",le("goalC").textContent=u.angry?`${u.angry} f\xE2ch\xE9${u.angry>1?"s":""} sur ${e.angry}`:"",le("goalC").className=u.angry>e.angry?"non":"",le("goalBar").style.width=`${Math.min(100,(Math.min(1,u.served/e.served)+Math.min(1,u.recette/e.recette))*50)}%`}var Ld=()=>({served:6+2*(u.level-1),recette:2e3+1e3*(u.level-1),angry:3+Math.floor(u.level/4)}),b_=()=>{let n=Ld();return u.served>=n.served&&u.recette>=n.recette&&u.angry<=n.angry},m0=n=>`${n.toLocaleString("fr-FR")} F`,Dv=vl.STATUTS,V0=(n=u.level)=>Dv[Math.min(Dv.length,n)-1],g0=0,Or=[],n2=/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu,i2=n=>n.replace(n2,"").replace(/\s+/g," ").trim(),s2={"\u{1F37D}":"shop/assiettes","\u{1F41F}":"ui/fish","\u{1F9FD}":"market/savon","\u{1FAA3}":"market/seau","\u{1F4F1}":"ui/phone","\u{1F4A7}":"market/eau","\u{1F9C2}":"ui/cube_wrap","\u{1F35A}":"market/attieke","\u{1F6E2}":"market/bidon","\u{1FAD7}":"market/huile","\u{1F525}":"market/gaz","\u2600":"ui/day","\u{1F4E6}":"ui/market","\u{1F6FA}":"ui/market","\u{1F9F9}":"market/balai","\u{1F9C5}":"market/oignon","\u{1F345}":"market/tomate","\u{1F336}":"market/piment","\u{1F95A}":"market/oeufs","\u{1F393}":"ui/goal","\u{1F389}":"ui/level","\u2B50":"ui/level","\u{1F4B0}":"ui/money","\u{1F4B5}":"market/billets","\u{1FAA7}":"ui/open","\u{1F6CD}":"ui/sachet_noir","\u{1F5D1}":"ui/poubelle","\u{1F327}":"ui/pluie","\u2614":"ui/pluie","\u{1F381}":"ui/cadeau","\u{1F49B}":"ui/pieces","\u{1F55B}":"ui/horloge","\u{1F306}":"ui/horloge","\u{1F4F2}":"ui/mobilemoney","\u{1F975}":"market/eau","\u{1F64B}":"shop/assiettes","\u{1F4A6}":"market/seau","\u2728":"market/savon","\u{1F440}":"ui/fish","\u{1F468}":"ui/staff","\u{1F6E0}":"ui/shop","\u{1F4CA}":"ui/accounts","\u2744":"market/eau","\u26BD":"ui/ballon","\u{1F3CD}":"ui/moto","\u{1F4AA}":"ui/staff","\u{1F922}":"ui/fish","\u{1F98A}":"ui/mobilemoney","\u{1F605}":"market/billets","\u{1F622}":"market/oignon","\u{1F4C8}":"ui/level","\u{1F964}":"market/eau","\u{1F3EA}":"ui/shop","\u{1F477}":"ui/staff","\u{1F64F}":"ui/staff","\u{1F9FE}":"ui/receipt","\u{1F319}":"ui/closed","\u{1F9CA}":"shop/congel","\u{1F4FA}":"shop/tele"};function oe(n,e=2.2){let t=[...n.matchAll(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu)].map(h=>h[0]),i=t.map(h=>s2[h.replace(/\uFE0F/g,"")]).find(Boolean)||(/[+]\s?\d.*F/.test(n)?"market/billets":""),s=n;t.forEach(h=>{s=s.replace(h,"")}),s=s.replace(/\s+/g," ").trim();let r=/[+]\s?\d/.test(s)?"gain":/😠|😤|🤢|🦊|🚨/.test(n)?"mal":s.includes("\xAB")?"dit":"",a=Or.find(h=>h.t===s);if(a){a.reste=Math.max(a.reste,e+.6);return}let o=document.createElement("div");o.className=`notif ${r}`;let l=document.createElement("i"),c=document.createElement("span");for(i&&(l.innerHTML=`<img src="assets/${i}.webp" alt="">`),c.textContent=s,i&&o.append(l),o.append(c),le("toast").prepend(o),Or.unshift({el:o,t:s,reste:e+.6});Or.length>3;)Or.pop().el.remove();g0=e}function r2(n){g0>0&&(g0-=n);for(let e of[...Or])e.reste-=n,e.reste<.3&&e.el.classList.add("fin"),e.reste<=0&&(e.el.remove(),Or.splice(Or.indexOf(e),1))}var ai=new I(.4,0,6.3),M_=-60,yi=new Ve,x0=[];yi.position.copy(ai);Y.add(yi);var v0={x0:ai.x-1.7,x1:ai.x+.7,z0:ai.z-.55,z1:ai.z+.55};{let n=et(6965802),e={parent:yi};if(wt("Charrette")){let t=Re({color:16777215,roughness:.95},"float g = nn(vec3(vB.x*4.0, vB.y*40.0, vB.z*40.0)), a = nn(vB*5.0); vec3 c = mix(vec3(0.20,0.105,0.045), vec3(0.47,0.30,0.155), g); c = mix(c, vec3(0.05,0.17,0.30), 0.75*smoothstep(0.52,0.60,a)*step(0.06,vB.y)); diffuseColor.rgb = c * (0.75 + 0.35*nn(vB*70.0));"),i=rt("Charrette",[1.33,.41,.91,.44],t),s=rt("Brancard",[1.42,.05,.8,0],Re({color:9211794,roughness:.5,metalness:.5},"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.10,0.04), smoothstep(0.45,0.7,nn(vB*26.0)));"));s.position.set(-1.25,.72,0),s.rotation.z=.03,yi.add(i,s);for(let r of[-.52,.52]){let a=new re(fs("Roue"),yh);a.scale.set(.98,.98,.55),a.position.set(0,.31,r),a.castShadow=!0,a.userData.z=!0,yi.add(a),x0.push(a)}ze(.06,.06,1,5593180,0,.29,0,e);for(let r of[-.36,.36])ze(.08,.14,.06,5593180,0,.33,r,e)}else{ze(1.3,.05,.85,n,0,.45,0,e),ze(1.3,.35,.04,n,0,.5,-.42,e),ze(1.3,.35,.04,n,0,.5,.42,e),ze(.04,.35,.85,n,.63,.5,0,e),ze(.04,.35,.85,n,-.63,.5,0,e);for(let t of[-.5,.5]){let i=new re(new rn(.3,.3,.1,20),et(1710618));i.rotation.x=Math.PI/2,i.position.set(0,.3,t),i.castShadow=!0,yi.add(i),x0.push(i),ze(1.1,.04,.04,9079434,-1.1,.75,t*.75,e)}}Hn.push(v0)}var Bl={Atti\u00E9k\u00E9:{make:ev,h:.28,zone:"comptoir",ry:Math.PI/2},Oignons:{make:tv,h:.38,zone:"comptoir"},Tomates:{make:iv,h:.32,zone:"comptoir"},Piment:{make:nv,h:.29,zone:"comptoir"},Huile:{make:()=>a2(),h:.42,zone:"huile"},Thon:{make:sv,h:.21,zone:"poisson"}};function a2(){let n=new Ve;if(wt("Bidon"))return n.add(Ze(new re,"Bidon",[.28,.42,.2,-.2],Ep)),n;let e=new re(new ct(.28,.38,.18),et(15909424,.5));n.add(e);let t=new re(new rn(.035,.035,.05,10),et(12597547));t.position.set(.08,.21,0),n.add(t);let i=new re(new Wo(.05,.012,6,12,Math.PI),et(15909424));return i.position.set(-.05,.19,0),n.add(i),n}var Dd={Thon:"thons",Atti\u00E9k\u00E9:"kg",Oignons:"kg",Tomates:"kg",Piment:"kg",Huile:"L"},Kl={Thon:4,Atti\u00E9k\u00E9:5,Oignons:1,Tomates:1,Piment:.25,Huile:1},Ql=(n,e)=>n==="Thon"?`${e} thon${e>1?"s":""}`:`${n} ${e} ${Dd[n]}`;function _0(n,e,t){let i=Bl[n],s=i.make();s.traverse(o=>{o.castShadow=o.receiveShadow=!0});let r=t||Kl[n],a=n==="Thon"?1:Math.min(1.25,Math.max(.72,Math.cbrt(r/({Atti\u00E9k\u00E9:5,Huile:3,Piment:.6}[n]||2.4))));return s.scale.setScalar(a),s.position.copy(e).add(new I(0,i.h*a/2,0)),n==="Thon"&&Eh(s,r),s.userData={name:n,sc:a,h:i.h*a,qty:r,unit:Dd[n],mouille:0},Y.add(s),ue.push({obj:s,label:()=>s.userData.gate?`Ramasser : ${n} g\xE2t\xE9`:`Prendre : ${Ql(n,s.userData.qty)}${s.userData.mouille>.3?" (mouill\xE9)":s.userData.nuits?" (\xE0 cuire aujourd'hui)":""}`,action:()=>o2(s),canUse:()=>!u.carrying&&!(an.has(s)&&bs.state!=="here")}),an.add(s),s}var Gn={comptoir:{label:"Ranger sous le comptoir",box:[ce.x+.3,.3,ce.z+.1,ce.w-.6,.6,.7],slots:[-1.45,-1.04,-.63,-.22,.19,.6,1.01,1.42].map(n=>new I(ce.x+n,wt("Comptoir")?.115:0,ce.z-.02))},huile:{label:"Ranger l'huile",box:[-3.1,.3,1.5,.5,.6,.6],slots:[-.18,.18].map(n=>new I(-3.1,0,1.5+n))},poisson:{label:"Poser le carton de thon",box:[-2.55,.62,2.9,1.3,.9,.72],slots:[new I(-2.26,.225,2.9),new I(-2.84,.225,2.9)]}},or=new Map;for(let[n,e]of Object.entries(Gn)){e.items=e.slots.map(()=>null);let[t,i,s,r,a,o]=e.box,l=new re(new ct(r,a,o),new Ci({visible:!1}));l.position.set(t,i,s),Y.add(l),ue.push({obj:l,label:()=>e.label,action:()=>l2(n),canUse:()=>u.carrying&&!u.carrying.userData.gate&&Bl[u.carrying.userData.name]?.zone===n&&e.items.includes(null)}),ue.push({obj:l,label:()=>"Plus de place ici",action:()=>oe("\u{1F4E6} C'est plein. Pose le sac au sec, il servira quand une place se lib\xE8re.",3),canUse:()=>u.carrying&&Bl[u.carrying.userData.name]?.zone===n&&!e.items.includes(null)})}var Nv=n=>new I(ai.x-.42+n%3*.42,.48+Math.floor(n/6)*.42,ai.z-.18+Math.floor(n%6/3)*.36),an=new Set,Os=new Set;function Nd(n){n.forEach((e,t)=>typeof e=="string"?_0(e,Nv(t)):_0(e.name,Nv(t),e.qty))}Nd(["Atti\xE9k\xE9","Oignons","Tomates","Huile","Thon"]);function o2(n){u.carrying=n;let e=or.get(n);e&&(Gn[e.zone].items[e.i]=null,or.delete(n),u.stock[n.userData.name]--,n.userData.name in u.kg&&(u.kg[n.userData.name]=Math.max(0,u.kg[n.userData.name]-(n.userData.qty||0)))),an.delete(n),Os.delete(n),it.add(n),n.scale.setScalar(n.userData.sc*.5),n.position.set(.2,-.33,-.66),n.rotation.set(.15,n.userData.name==="Atti\xE9k\xE9"?.5:-.3,0),Pt()}function l2(n){let e=u.carrying,t=Gn[n],i=t.items.indexOf(null);if(it.remove(e),Y.add(e),e.position.copy(t.slots[i]).add(new I(0,e.userData.h/2,0)),e.scale.setScalar(e.userData.sc),e.rotation.set(0,(Bl[e.userData.name].ry||0)+Math.random()*.2-.1,0),t.items[i]=e,or.set(e,{zone:n,i}),e.userData.mouille){let s=+(e.userData.qty*Math.max(0,e.userData.mouille-N0)*.6).toFixed(e.userData.name==="Thon"?0:1);e.userData.qty=+(e.userData.qty-s).toFixed(2),e.userData.name==="Thon"&&Eh(e,e.userData.qty),e.userData.mouille=0,xd(e),s>0&&oe(`\u{1F4A7} ${_e("SAC_MOUILLE")} \u2212${s} ${Dd[e.userData.name]}`,3.5)}u.carrying=null,u.stock[e.userData.name]=(u.stock[e.userData.name]||0)+1,e.userData.name in u.kg&&(u.kg[e.userData.name]+=e.userData.qty||0),oe(`Rang\xE9 : ${e.userData.name} \u2714`),Pt()}function c2(){let n=u.carrying;if(n.userData.kind){v2(n);return}it.remove(n),Y.add(n),n.scale.setScalar(n.userData.sc||1);let e=new I;it.getWorldDirection(e),e.y=0,e.normalize(),n.position.set(se.x+e.x*.8,n.userData.h/2,se.z+e.z*.8),n.rotation.set(0,Math.atan2(e.x,e.z),0),Os.add(n),u.carrying=null,Pt()}function W0(n=!u.open){if(n&&u.dayStarted&&u.min>=zh-5){oe("\u{1F319} Il est tard. T\xE9l\xE9phone \u2192 Comptes, puis va dormir.",3);return}if(u.open=n,$r.material=n?p0.open:p0.closed,$a=1,tt(n?"level":"pop"),n){if(Sl=3,!u.dayStarted){let e=Fh(u.day,u.level).mot;e&&setTimeout(()=>oe(`\u{1F4C8} ${e}`,5),1800)}u.dayStarted=!0,oe(`\u{1FAA7} ${vs} est ouvert !`)}else oe(Mt.length?"\u{1FAA7} Ferm\xE9. Sers les derniers clients, puis fais les comptes.":"\u{1FAA7} Ferm\xE9.");Pt()}var $a=0;ue.push({obj:$r,label:()=>u.open?"Fermer la boutique":"Ouvrir la boutique",action:()=>W0(),canUse:()=>!u.carrying});le("stateBox").addEventListener("pointerdown",n=>{n.stopPropagation(),tt("tap"),W0()});ue.push({obj:Jl,label:()=>`Remplir le faitout (${Math.round(u.potOil/Hr*100)} %) \xB7 r\xE9serve ${u.kg.Huile.toFixed(1)} L`,action:()=>{let n=Math.min(Hr-u.potOil,u.kg.Huile);if(n<=0){oe("Plus d'huile en r\xE9serve : commande au March\xE9 \u{1F4F1}");return}zd("Huile",n),u.potOil+=n,nc(),oe(`Faitout rempli \u{1F6E2}\uFE0F (+${n.toFixed(1)} L)`)},canUse:()=>!u.carrying&&u.potOil<Hr*.85});ue.push({obj:Jl,label:()=>"Poste friture",action:()=>oe(_t?"C'est l'apprenti qui grille \u{1F525}":"Pas d'apprenti\u2026 personne pour griller !"),canUse:()=>!u.carrying});ue.push({obj:f_,label:()=>`R\xE9serve d'huile : ${u.kg.Huile.toFixed(1)} L`,action:()=>oe("Pour remplir le faitout, vise le faitout les mains vides \u{1F6E2}\uFE0F"),canUse:()=>!u.carrying});Ms.forEach((n,e)=>ue.push({obj:n,label:()=>`Bac \xE0 ${ri[e]} F (${on[e].length} morceaux)`,action:()=>oe(on[e].length?"Prends d'abord une assiette \u{1F37D}\uFE0F":"Bac vide : prends le poisson grill\xE9 dans la passoire"),canUse:()=>!u.carrying}));var se={x:.2,z:.2,yaw:Math.PI,pitch:-.35,r:.28,eye:1.62,speed:2.4},no={x:0,y:0},Li={};function u2(){Math.abs(se.x)>Dt/2-.2-se.r&&(se.z=Math.max(st/2+se.r,se.z));let n=se.z>st/2?11:Dt/2-.2-se.r;se.x=Math.max(-n,Math.min(n,se.x)),se.z=Math.max(-st/2+.15+se.r,Math.min(ci-.3,se.z));for(let e of Hn){let t=Math.max(e.x0,Math.min(e.x1,se.x)),i=Math.max(e.z0,Math.min(e.z1,se.z)),s=se.x-t,r=se.z-i,a=s*s+r*r;if(a<se.r*se.r){let o=Math.sqrt(a)||1e-4;se.x=t+s/o*se.r,se.z=i+r/o*se.r}}}var kr=le("joy"),Yh=le("joyBase"),sd=le("joyKnob"),rd=null,bl={x:0,y:0};kr.addEventListener("pointerdown",n=>{rd=n.pointerId,kr.setPointerCapture(n.pointerId),bl={x:n.clientX,y:n.clientY},Yh.style.display=sd.style.display="block",Yh.style.left=`${n.clientX-60}px`,Yh.style.top=`${n.clientY-60-kr.getBoundingClientRect().top}px`,S_(n)});function S_(n){let e=n.clientX-bl.x,t=n.clientY-bl.y,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),no.x=e/s,no.y=t/s,sd.style.left=`${bl.x+e-27}px`,sd.style.top=`${bl.y+t-27-kr.getBoundingClientRect().top}px`}kr.addEventListener("pointermove",n=>{n.pointerId===rd&&S_(n)});var E_=n=>{n.pointerId===rd&&(rd=null,no.x=no.y=0,Yh.style.display=sd.style.display="none")};kr.addEventListener("pointerup",E_);kr.addEventListener("pointercancel",E_);var Ol=le("look"),ad=null,jh=null;Ol.addEventListener("pointerdown",n=>{ad=n.pointerId,Ol.setPointerCapture(n.pointerId),jh={x:n.clientX,y:n.clientY}});Ol.addEventListener("pointermove",n=>{if(n.pointerId!==ad)return;let e=n.pointerType==="touch"?.0055:.004;se.yaw-=(n.clientX-jh.x)*e,se.pitch=Math.max(-1.3,Math.min(1.2,se.pitch-(n.clientY-jh.y)*e)),jh={x:n.clientX,y:n.clientY}});var T_=n=>{n.pointerId===ad&&(ad=null)};Ol.addEventListener("pointerup",T_);Ol.addEventListener("pointercancel",T_);window.addEventListener("keydown",n=>{Li[n.key.toLowerCase()]=!0,n.key.toLowerCase()==="e"&&q0(),n.key.toLowerCase()==="r"&&Y0()});window.addEventListener("keyup",n=>{Li[n.key.toLowerCase()]=!1});var y0=new Sr;y0.far=2.6;var gs=null;function w_(){if(Zt||_s.on){gs=null,le("act").style.display="none";return}y0.setFromCamera(new ke(0,0),it);let n=ue.filter(i=>i.obj!==u.carrying&&i.obj.visible!==!1).map(i=>i.obj),e=y0.intersectObjects(n,!0);gs=null;for(let i of e){let s=i.object;for(;s&&!ue.some(a=>a.obj===s);)s=s.parent;let r=ue.find(a=>a.obj===s&&a.canUse());if(r){gs=r;break}}let t=le("act");if(gs)t.textContent=i2(gs.label()),t.style.display="block",le("target").textContent="";else if(u.carrying){let i=u.carrying.userData.kind,s=u.carrying.userData.refillOf?null:{plate:["fish","att","garni","oil"].some(r=>u.carrying.userData[r])?"Vider l'assiette":"Reposer l'assiette",sachet:"Jeter le sachet",carafe:"Remettre la carafe",seau:"Vider le seau",dirty:"Poser les assiettes ici",ordures:null,fish:"Remettre dans la passoire"}[i]||(i?null:"Poser");t.textContent=s||"",t.style.display=s?"block":"none",le("target").textContent=""}else t.style.display="none",le("target").textContent=""}function q0(){Zt||_s.on||(tt("tap"),gs?gs.action():u.carrying&&c2())}le("swap").addEventListener("pointerdown",n=>{n.stopPropagation(),Y0()});le("act").addEventListener("pointerdown",n=>{n.stopPropagation(),q0()});var h2=wt("Thon_A")?wp:et(11887914,.6),d2=0,lo=()=>Ze(new re(new ct(.13,.05,.08),h2),"Thon_"+"ABC"[d2++%3],[.125,.082,.094,-.036]),od=[.78,.98,1.18,1.38],$0=n=>{let e=0;for(;e<od.length&&n>=od[e];)e++;return e},f2=n=>["tout petit","petit","moyen","gros","tr\xE8s gros"][$0(n)],p2=()=>.62+Math.pow(Math.random(),1.3)*1;function io(n,e){n.scale.setScalar(.72+e*.45)}var X0=6,on=ri.map((n,e)=>[0,1,2].map(()=>e===0?.7:e===4?1.45:(od[e-1]+od[e])/2)),m2=Ms.map((n,e)=>{let t=[];for(let i=0;i<X0;i++){let s=lo();s.position.set(n.position.x+[-.1,.09,-.08,.1,0,.02][i],Nt+[.09,.09,.09,.09,.145,.15][i],ce.z+.19+[-.065,-.07,.07,.06,-.03,.06][i]),s.rotation.set(0,(i*1.7+e)%3-1.5,i%3===2?.2:1.05+.3*Math.sin(i*5+e),"YXZ"),s.castShadow=!0,Y.add(s),t.push(s)}return t}),A_=8,mn=[];Ze(ze(.66,.8,.52,8014374,-2.2,0,-.25,{solid:!0}),"Poste",null,wt("Poste")&&ni);var ir=Td(.62,.19,.54,2068302,-2.2,.8,-.25),ec=[];for(let n=0;n<A_;n++){let e=lo();e.position.set(-2.2+[-.12,.08,-.05,.13,0,-.1,.1,.01][n],.8+(n<4?.095:n<7?.155:.205),-.25+[-.07,-.09,.08,.06,0,.03,-.02,.02][n]),e.rotation.set(0,n*1.9%3-1.5,n%3===2?.2:1.1+.3*Math.sin(n*5),"YXZ"),e.castShadow=!0,Y.add(e),ec.push(e)}function R_(n){let e=lo();return io(e,n),e.userData={kind:"fish",icon:"\u{1F41F}",name:`Morceau ${f2(n)}`,h:.05,size:n},e}var Sn=6;function Uv(){return Sn}var g2=()=>(1+.035*Object.keys(u.up).length+(u.up.enseigne?.12:0)+(u.up.sono?.08:0)+(u.up.facade?.1:0)+Math.min(.3,.03*u.fidelity)+.06*(u.level-1))*Vp(u.min)*(oi.rain>.5?.8:1)*(P_()?1.5:1),C_=()=>1+Object.keys(u.up).reduce((n,e)=>n+(Pv[e]||0),0)-(kh(u.min)>.5&&!u.up.lampes?.12:0),P_=()=>!!u.up.tele&&u.level>=7&&u.day%3===0&&u.min>1140;function Ut(){m2.forEach((n,e)=>n.forEach((t,i)=>{t.visible=i<on[e].length,t.visible&&io(t,on[e][i])})),ec.forEach((n,e)=>{n.visible=e<mn.length,n.visible&&io(n,mn[e])});{let n=Math.min(1,.25+u.served*.05+(u.min-Qs)/900);for(let e of[...Ms,ir])if(e.userData.passoire){let t=e===ir?Math.min(1,n+.35):n;e.userData.passoire.userData.gras.value=t,e.userData.flaque.scale.set(.36*(.55+.45*t),1,.27*(.55+.45*t))}}ao.children.forEach((n,e)=>{n.visible=e<Sn}),y_.forEach((n,e)=>{n.visible=e<u.trempe&&!document.body.classList.contains("lave")}),__.forEach((n,e)=>{n.visible=e+5<u.trempe}),Nr.visible=u.garnis>0,Nr.userData.des&&(Nr.userData.des.count=Math.min(70,Math.round(u.garnis*9))),Nr.scale.y=.5+Math.min(1,u.garnis/8)*.8,Nr.position.y=Nt+.018+Math.min(1,u.garnis/8)*.03,typeof f0<"u"&&(f0.forEach((n,e)=>{n.visible=e<Math.ceil(u.cubes/3)}),h_.forEach((n,e)=>{n.visible=e<Math.ceil(u.mayoSachets/2)}))}Ut();function x2(n){let e=[In(n.kind==="sachet"?"ui/sachet_garba":"shop/assiettes")];return n.fish&&e.push(In("ui/fish",n.fish)),n.gift&&e.push(In("ui/cadeau")),n.att&&e.push(In("market/attieke",n.att)),n.garni&&e.push(In("market/oignon")+In("market/tomate")),n.cube&&e.push(In("ui/cube_wrap",`\xD7${n.cube}`)),n.mayo&&e.push(In("ui/mayo_sachet",`\xD7${n.mayo}`)),n.egg&&e.push(In("market/oeufs",`\xD7${n.egg}`)),n.water&&e.push(In("market/eau",`\xD7${n.water}`)),n.bottle&&e.push(In("market/bidon",`\xD7${n.bottle}`)),n.oil&&e.push(In("market/huile")),n.tied&&(e[0]=In("ui/sachet_noir")),e.length>1?e.join(""):`${e[0]}<b>vide</b>`}function I_(n){let e=[];n.fish&&e.push(`\u{1F41F} ${n.fish}`),n.gift&&e.push("\u{1F381}"),n.att&&e.push(`atti\xE9k\xE9 ${n.att}`),n.garni&&e.push("\u{1F9C5}\u{1F345}"),n.cube&&e.push(`cube\xD7${n.cube}`),n.mayo&&e.push(`mayo\xD7${n.mayo}`),n.egg&&e.push(`\u0153uf\xD7${n.egg}`),n.water&&e.push(`eau\xD7${n.water}`),n.bottle&&e.push(`bidon\xD7${n.bottle}`),n.oil&&e.push("huile");let t=n.tied?"Sachet noir \u{1F6CD}\uFE0F":n.kind==="sachet"?"Sachet":"Assiette";return n.tied?`${t} : ${e.join(" \xB7 ")}`:e.length?`${t} : ${e.join(" \xB7 ")}`:`${t} vide`}function L_(n="plate"){let e=new Ve,t=n==="plate"?new re(new rn(.13,.1,.025,24),ka):new re(new rn(.15,.12,.2,16,1,!0),new Fe({color:16777215,transparent:!0,opacity:.35,roughness:.15,side:vt}));n==="plate"?Ze(t,"Assiette",[.27,.032,.27,-.0125]):t.position.y=.09,e.add(t);let i=new re(new rn(.1,.1,.004,16),new Fe({color:14195242,transparent:!0,opacity:.7,roughness:.1}));i.position.y=.1,i.visible=!1,e.add(i);let s=new re(new Wi(.16,14,10),et(1118481,.35));s.scale.set(1,.9,.8),s.position.y=.1,s.visible=!1,e.add(s);let r=new re(new Wi(.1,16,10,0,Math.PI*2,0,Math.PI/2),et(15985362,.9));Ze(r,"Attieke",[.2,.085,.2,0],wt("Attieke")&&fl),r.position.y=.012,r.visible=!1,e.add(r);let a=lo();a.position.set(.02,.06,0),a.visible=!1,e.add(a);let o=wh(26,.062,.016,9,.75);return o.position.set(-.012,.082,.012),o.visible=!1,e.add(o),e.userData={kind:n,icon:n==="plate"?"\u{1F37D}\uFE0F":"\u{1F6CD}\uFE0F",name:"",h:.03,fish:0,att:0,garni:!1,cube:0,mayo:0,egg:0,water:0,bottle:0,oil:!1,tied:!1,parts:{mound:r,fish:a,garni:o,oil:i,bag:s,disc:t}},e.userData.name=I_(e.userData),e.traverse(l=>{l.castShadow=!0}),e}function Mi(n){let e=n.userData;e.parts.mound.visible=e.att>0,e.parts.mound.scale.setScalar(.7+e.att/300),e.parts.fish.visible=e.fish>0,e.fish&&io(e.parts.fish,e.fishSize),e.parts.garni.visible=e.garni&&!e.tied,e.parts.oil.visible=e.oil&&!e.tied,e.parts.bag.visible=e.tied;for(let t of["mound","fish","disc"])e.tied&&(e.parts[t].visible=!1);e.parts.gift&&(e.parts.gift.visible=!e.tied),e.name=I_(e),Pt()}var b0=()=>2+(u.up.plateau?2:0);function Ud(){u.second.forEach((n,e)=>{n.position.set(-.27+e*.03,-.36+e*.09,-.62-e*.03),n.rotation.set(.3,.4,0)}),le("swap").style.display=u.second.length?"flex":"none",le("swapN").textContent=u.second.length}function Ss(n){u.carrying&&u.carrying!==n&&u.second.unshift(u.carrying),u.carrying=n,it.add(n),n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),Ud(),Pt()}function D_(n){u.carrying=n,n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),Ud(),Pt()}function Jn(){let n=u.carrying;return n.userData.kind==="seau"&&(Bs.visible=!0),it.remove(n),u.carrying=null,u.second.length?D_(u.second.shift()):(Ud(),Pt()),n}function Y0(){if(!u.second.length)return;let n=u.carrying,e=u.second.pop();u.second.unshift(n),D_(e),tt("tap")}var j0=()=>!u.carrying||["plate","sachet"].includes(u.carrying.userData.kind)&&1+u.second.length<b0();function Fl(n){let e=n.userData;(e.pileMeshes||=[]).forEach(t=>n.remove(t)),e.pileMeshes=[];for(let t=1;t<e.pile;t++){let i=new re(e.parts.disc.geometry,e.parts.disc.material);i.position.set(Math.sin(t*3)*.012,-.034*t,0),i.rotation.y=t,n.add(i),e.pileMeshes.push(i)}e.name=e.pile>1?`${e.pile} assiettes sales`:"Assiette sale",Pt()}function Z0(n){let e=n.userData;delete e.refillOf,Object.assign(e,{kind:"dirty",pile:1,icon:"\u{1F37D}\uFE0F",name:"Assiette sale"}),e.parts.garni.visible=e.parts.oil.visible=!1,e.parts.gift&&(e.parts.gift.visible=!1),e.parts.fish.scale.set(.5,.4,.3),e.parts.mound.scale.setScalar(.35)}function v2(n){if(n.userData.refillOf){oe("Rapporte son assiette au client qui attend \u{1F64B}");return}if(n.userData.kind==="fish"){Jn(),mn.push(n.userData.size),Ut();return}if(n.userData.kind==="carafe"){Jn(),ly(n);return}if(n.userData.kind==="seau"){Jn(),oe("Seau vid\xE9 par terre\u2026 \u{1F4A6}");return}if(n.userData.kind==="sachet"){Jn(),oe(_e("VIDER_ASSIETTE"));return}if(n.userData.kind==="ordures"){oe("Va jeter le sac dans le grand bac vert de la rue \u{1F5D1}\uFE0F");return}if(n.userData.kind==="dirty"){let t=new I;it.getWorldDirection(t),t.y=0,t.normalize(),N_(se.x+t.x*.6,.012,se.z+t.z*.6);return}let e=n.userData;if(e.fish||e.att||e.garni||e.oil){Z0(n),e.parts.fish.visible=e.parts.mound.visible=!1,K0(1),oe(_e("VIDER_ASSIETTE")),Pt();return}Jn(),Sn++,Ut()}var Qn=()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet")&&!u.carrying.userData.tied;ue.push({obj:O0,label:()=>"Prendre un sachet (\xE0 emporter)",action:()=>Ss(L_("sachet")),canUse:j0});ue.push({obj:Jl,label:()=>"Verser l'huile du poisson",action:()=>{u.carrying.userData.oil=!0,u.potOil=Math.max(0,u.potOil-R0),nc(),Mi(u.carrying)},canUse:()=>Qn()&&!u.carrying.userData.oil&&u.carrying.userData.fish>0&&u.potOil>=R0});ue.push({obj:F0,label:()=>"Attacher + sachet noir",action:()=>{u.carrying.userData.tied=!0,u.carrying.userData.icon="\u{1F6CD}\uFE0F",Mi(u.carrying)},canUse:()=>Qn()&&u.carrying.userData.kind==="sachet"&&u.carrying.userData.fish>0});ue.push({obj:ao,label:()=>`${u.carrying?"Prendre une 2e assiette":"Prendre une assiette"} (${Sn})`,action:()=>{Sn--,Ut(),Ss(L_())},canUse:()=>j0()&&Sn>0});ue.push({obj:ao,label:()=>"Plus d'assiette propre !",action:()=>oe(`\u{1F37D}\uFE0F ${_e("PLUS_ASSIETTES")} ${u.trempe?"Va \xE0 la bassine \u{1F9FD}":"D\xE9barrasse les tables"}`,3),canUse:()=>j0()&&Sn<=0});Ms.forEach((n,e)=>ue.push({obj:n,label:()=>`Poisson de ${ri[e]} F (${on[e].length})`,action:()=>{let t=on[e].shift();Ut(),u.carrying.userData.fish=ri[e],u.carrying.userData.fishSize=t,Mi(u.carrying)},canUse:()=>Qn()&&!u.carrying.userData.fish&&on[e].length>0}));ue.push({obj:Ms[0],label:()=>"\u{1F381} Ajouter un poisson cadeau",action:()=>{let n=on[0].shift();Ut();let e=u.carrying.userData;e.gift=1;let t=lo();io(t,n),t.position.set(.07,.07,.04),t.rotation.y=.8,u.carrying.add(t),e.parts.gift=t,Mi(u.carrying)},canUse:()=>Qn()&&u.carrying.userData.fish>0&&!u.carrying.userData.gift&&!u.carrying.userData.refillOf&&on[0].length>0});ue.push({obj:ir,label:()=>`Prendre un morceau (${mn.length})`,action:()=>{let n=mn.shift();Ut();let e=R_(n);Ss(e),e.position.set(.1,-.3,-.5)},canUse:()=>!u.carrying&&mn.length>0});ec.forEach(n=>ue.push({obj:n,label:()=>`Prendre un morceau (${mn.length})`,action:()=>{let e=mn.shift();Ut();let t=R_(e);Ss(t),t.position.set(.1,-.3,-.5)},canUse:()=>!u.carrying&&mn.length>0}));Ms.forEach((n,e)=>ue.push({obj:n,label:()=>`Mettre au bac de ${ri[e]} F`,action:()=>{let t=Jn();on[e].push(t.userData.size),u.tut.binned++,Ut()},canUse:()=>u.carrying&&u.carrying.userData.kind==="fish"&&on[e].length<X0}));ue.push({obj:wd,label:()=>`Atti\xE9k\xE9 +50 F (${u.carrying.userData.att} F)`,action:()=>{u.carrying.userData.att+=50,zd("Atti\xE9k\xE9",dd),Mi(u.carrying)},canUse:()=>Qn()&&u.carrying.userData.att<300&&u.kg.Atti\u00E9k\u00E9>=dd});ue.push({obj:wd,label:()=>"\u{1F35A} Plus d'atti\xE9k\xE9 !",action:()=>oe("La bassine est vide : range un sac d'atti\xE9k\xE9 sous le comptoir ou commande au March\xE9 \u{1F4F1}"),canUse:()=>Qn()&&u.kg.Atti\u00E9k\u00E9<dd});var Bd=4,_2=12,Ml=()=>Object.keys(Hl).filter(n=>u.kg[n]<Hl[n]*Bd),J0=new re(new ct(.46,.12,.3),new Ci({visible:!1}));J0.position.copy(bn).add(new I(.05,.05,0));Y.add(J0);ue.push({obj:Ad,label:()=>`Oignon-tomate-piment (${u.garnis})`,action:()=>{let n=u.carrying.userData;n.garni=!0,n.tombe=.45,u.garnis--,Ut(),Mi(u.carrying),tt("frotte"),En.jet(Ul+.05,Nt+.14,ce.z-.36,15323106,4,{force:.5,monte:.8,taille:.007}),En.jet(Ul+.05,Nt+.14,ce.z-.36,14168090,4,{force:.5,monte:.8,taille:.007})},canUse:()=>Qn()&&!u.carrying.userData.garni&&u.garnis>0});for(let n of[J0,Ad])ue.push({obj:n,label:()=>`Couper oignon et tomate (${u.garnis} au bol)`,action:()=>y2(),canUse:()=>(!u.carrying||Qn())&&u.garnis+Bd<=_2&&!Ml().length}),ue.push({obj:n,label:()=>Ml().length?`Plus assez : ${Ml().join(", ").toLowerCase()}`:`Bol plein (${u.garnis} parts)`,action:()=>oe(Ml().length?"\u{1F9C5} Commande au March\xE9 et range les sacs sous le comptoir":"\u{1F9C5} Le bol est plein, sers d'abord"),canUse:()=>!u.carrying||Qn()});ue.push({obj:Zl,label:()=>`Cube +1 (${u.carrying.userData.cube})`,action:()=>{u.carrying.userData.cube++,u.cubes--,Ut(),Mi(u.carrying)},canUse:()=>Qn()&&u.carrying.userData.cube<3&&u.cubes>0});ue.push({obj:Us,label:()=>`Sachet d'eau +1 (${u.waterSachets} dans la glaci\xE8re)`,action:()=>{u.waterSachets--,u.carrying.userData.water=(u.carrying.userData.water||0)+1,Mi(u.carrying)},canUse:()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet")&&u.waterSachets>0&&(u.carrying.userData.water||0)<3});ue.push({obj:Us,label:()=>`Glaci\xE8re : ${u.waterSachets} sachets d'eau`,action:()=>oe(u.waterSachets?"Prends une assiette ou un sachet d'abord":"Plus d'eau ! Commande des sachets au March\xE9 \u{1F4F1}"),canUse:()=>!u.carrying});ue.push({obj:H0,label:()=>`Mayo +1 (${u.carrying.userData.mayo})`,action:()=>{u.carrying.userData.mayo++,u.mayoSachets--,Ut(),Mi(u.carrying)},canUse:()=>Qn()&&u.carrying.userData.mayo<2&&u.mayoSachets>0});ue.push({obj:Zl,label:()=>"Plus de cubes !",action:()=>oe("Commande une bo\xEEte de cubes au March\xE9 \u{1F4F1}"),canUse:()=>Qn()&&u.cubes<=0});ue.push({obj:H0,label:()=>"Plus de mayo !",action:()=>oe("Commande un paquet de sachets de mayo au March\xE9 \u{1F4F1}"),canUse:()=>Qn()&&u.mayoSachets<=0});var Zh=[];function N_(n,e,t){let i=Jn(),s=i.userData;Y.add(i),i.position.set(n,e+.034*(s.pile-1),t),i.rotation.set(0,Math.random()*3,0),i.scale.setScalar(1),Zh.push(i),tt("pop"),Math.random()<.5&&oe(`\u{1F37D}\uFE0F ${_e("ASSIETTES_POSEES")}`);let r={obj:i,label:()=>`Reprendre la vaisselle (${s.pile})`,canUse:()=>!u.carrying||u.carrying.userData.kind==="dirty"&&u.carrying.userData.pile+s.pile<=6,action:()=>{ue.splice(ue.indexOf(r),1),Zh.splice(Zh.indexOf(i),1),Y.remove(i),u.carrying?(u.carrying.userData.pile+=s.pile,Fl(u.carrying)):(Ss(i),Fl(i))}};return ue.push(r),i}function Od(n){u.trempe+=n,u.trempe>=9&&oe(`\u{1F37D}\uFE0F ${_e("ASSIETTES_TROP")}`,3),Ut(),Mn.userData.eau.onde.value=1,tt("eau"),En.jet(2.24,.8,3,15398651,12,{force:1,monte:1.4})}var En=new bh(Y),Fd=new Mh(Y),_s=Rv({camera:it,scene:Y,eclats:En,sfx:tt,el:le("lave"),force:()=>u.up.savon?1.8:1,salit:()=>u.up.evier?0:u.up.bassines?.5:1,bassins:{savon:{pos:new I(2.24,.765,3),eau:Mn.userData.eau},clair:{pos:new I(2.96,.765,3),eau:Qi.userData.eau}},reste:()=>u.trempe,prendre:()=>u.trempe<=0?!1:(u.trempe--,Ut(),!0),propre:()=>{Sn++,u.tut.washed++,Ut(),Pt()},rendre:()=>{u.trempe++,Ut()},fermer:n=>{O_(),oo.visible=!0,Ut(),n&&oe(`\u2728 ${n} assiette${n>1?"s":""} propre${n>1?"s":""}`),Mn.userData.eau.sale.value>.75&&oe(`\u{1FAA3} ${_e("EAU_SALE")} Prends le seau`,3)}}),Rl=()=>Mn.userData.eau.sale.value>=.95;for(let n of[g_,Mn,x_,Qi,m_,t2])ue.push({obj:n,label:()=>`Poser \xE0 tremper (${u.carrying.userData.pile})`,action:()=>{let e=Jn();Od(e.userData.pile),u.trempe<9&&Math.random()<.6&&oe(`\u{1F37D}\uFE0F ${_e("ASSIETTES_POSEES")}`)},canUse:()=>u.carrying?.userData.kind==="dirty"}),ue.push({obj:n,label:()=>Rl()?"\u{1FAA3} Eau trop sale !":`Laver la vaisselle (${u.trempe})`,action:()=>{Rl()?oe(`\u{1FAA3} ${_e("EAU_SALE")} Remplis le seau au robinet`,3):(oo.visible=!1,_s.start())},canUse:()=>!u.carrying&&(u.trempe>0||Rl())}),ue.push({obj:n,label:()=>"Changer l'eau des bassines",action:()=>{Jn(),Mn.userData.eau.sale.value=Qi.userData.eau.sale.value=0,Mn.userData.eau.onde.value=Qi.userData.eau.onde.value=1,En.jet(2.6,.85,3,11066608,26,{force:1.6,monte:1.8,taille:.012}),tt("eau"),oe("\u{1F4A7} Eau propre dans les bassines")},canUse:()=>u.carrying?.userData.kind==="seau"&&Mn.userData.eau.sale.value>.1});li.forEach(n=>ue.push({obj:n.mesh,label:()=>`Poser la pile ici (${u.carrying.userData.pile})`,action:()=>N_(n.x+(Math.random()-.5)*.5,.735,-2.72),canUse:()=>u.carrying?.userData.kind==="dirty"&&n.enabled}));var Za=10,M0=4;function tc(){let n=u.ordures/Za;Wp.visible=n>.02,Wp.position.y=.08+n*.5,Wp.scale.setScalar(.82+n*.25)}function K0(n){let e=u.ordures;u.ordures=Math.min(Za,u.ordures+n),tc(),u.ordures>=Za&&e<Za&&oe(`\u{1F5D1}\uFE0F ${_e("POUBELLE_PLEINE")}`,3)}tc();ue.push({obj:Id,label:()=>"Vider la pelle",action:()=>{K0(u.pelle),u.pelle=0,En.jet(3.18,.65,1.55,6967344,14,{force:.5,monte:.8}),tt("balai"),Pt()},canUse:()=>!u.carrying&&u.pelle>0&&u.ordures<Za});ue.push({obj:Id,label:()=>u.ordures>=Za?"Pleine ! Sortir le sac":`Sortir le sac (${u.ordures*10} %)`,action:()=>{let n=new Ve,e=rt("Sac_Legumes",[.34,.42,.32,-.2],new Fe({color:789518,roughness:.28}));n.add(e),n.userData={kind:"ordures",icon:"\u{1F5D1}\uFE0F",name:"Sac d'ordures",h:.4},u.ordures=0,tc(),Ss(n),n.scale.setScalar(.55),n.position.set(.22,-.34,-.62)},canUse:()=>!u.carrying&&u.ordures>=5});ue.push({obj:Id,label:()=>`Poubelle ${u.ordures*10} %`,action:()=>oe("\u{1F5D1}\uFE0F On y vide la pelle. \xC0 moiti\xE9 pleine, tu peux sortir le sac."),canUse:()=>!u.carrying&&u.ordures<5&&!u.pelle});ue.push({obj:G0,label:()=>"Jeter le sac g\xE2t\xE9",action:()=>{let n=u.carrying;it.remove(n),u.carrying=null;let e=ue.findIndex(t=>t.obj===n);e>=0&&ue.splice(e,1),tt("pop"),Pt(),oe("\u{1F5D1}\uFE0F Jet\xE9. La prochaine fois, rentre les sacs avant la pluie.",3)},canUse:()=>u.carrying?.userData.gate});ue.push({obj:G0,label:()=>"Jeter le sac d'ordures",action:()=>{Jn(),u.tut.sac=1,tt("pop"),oe("\u{1F5D1}\uFE0F Ordures jet\xE9es, c'est propre !")},canUse:()=>u.carrying?.userData.kind==="ordures"});var Zt=null,Ja=Lp(),Ka=Dp();Ja.visible=Ka.visible=!1;Y.add(Ja,Ka);var qp=12,_i=wh(44,.07,.022,21,.9);_i.visible=!1;Y.add(_i);var U_=new I,B_=new pi,Bv=new I,Ov=new pi,Fv=new Vi(0,0,0,"YXZ"),Jh=0;function O_(){U_.copy(it.position),B_.copy(it.quaternion),Jh=.35}function y2(){u.carrying&&(u.carrying.visible=!1),u.second.forEach(n=>{n.visible=!1});for(let n in Hl)zd(n,Hl[n]*Bd);Zt={type:"coupe",t:0,duree:99,coups:0,lame:0,auto:.5,verse:0},document.body.classList.add("coupe"),_i.visible=!0,_i.position.copy(bn).add(new I(-.02,.022,.02)),_i.userData.des&&(_i.userData.des.count=0)}addEventListener("pointerdown",()=>{Zt?.type==="coupe"&&Zt.t>.25&&(Zt.tape=!0)},!0);function b2(n,e){let t=Dr,i=n.coups<5?0:n.coups<10?1:2,s=[t.oignon,t.tomate,t.piment][i],r=[[-.05,.03],[.06,.05],[0,-.075]][i],a=(n.coups-i*5)/(i<2?5:2);n.auto-=e,n.lame<=0&&n.coups<qp&&(n.tape||n.auto<=0)&&(n.lame=.16,n.auto=.42,n.frappe=!1),n.tape=!1;let o=bn.x+r[0]-.038+a*.07,l=bn.z+r[1]-.075;if(n.coups<qp){let h=.075;if(n.lame>0){n.lame-=e;let f=1-n.lame/.16;if(h=f<.45?.075*(1-f/.45):.075*((f-.45)/.55),f>=.45&&!n.frappe){n.frappe=!0,n.coups++,tt("coupe");let d=i===1?14697770:i?12063764:15785194;En.jet(o,Nt+.05,bn.z+r[1],d,5,{force:.55,monte:.7,taille:.006});let p=Math.max(.06,1-(n.coups-i*5)/(i<2?5:2));s.scale.x=p,s.position.x=bn.x+r[0]+(1-p)*.04,_i.userData.des&&(_i.userData.des.count=Math.round(n.coups/qp*44)),p<.1&&(s.visible=!1),n.coups===5&&Math.random()<.45&&oe(`\u{1F622} ${_e("OIGNON_COUPE")}`,2.6)}}ps.position.set(o,Nt+.045+h,l),ps.rotation.set(0,-Math.PI/2,h*1.6)}else{n.verse+=e/.7;let h=Math.min(1,n.verse),f=h*h*(3-2*h);if(_i.position.set(bn.x-.02+(Ul-bn.x+.02)*f,Nt+.022+Math.sin(f*Math.PI)*.09+f*.03,bn.z+.02*(1-f)),_i.scale.setScalar(1-f*.2),ps.position.set(_i.position.x+.09,Nt+.05+Math.sin(f*Math.PI)*.08,bn.z-.05),ps.rotation.set(0,-Math.PI/2,0),h>=1){Zt=null,document.body.classList.remove("coupe"),O_(),_i.visible=!1,_i.scale.setScalar(1),u.garnis+=Bd,u.tut.coupe=(u.tut.coupe||0)+1,Ut(),tt("pop"),[t.oignon,t.tomate,t.piment].forEach((d,p)=>{d.visible=!0,d.scale.x=1,d.position.x=bn.x+[-.05,.06,0][p]}),ps.rotation.set(Math.PI/2,0,.12),ps.position.set(bn.x+.02,Nt+.034,bn.z-.035),u.carrying&&(u.carrying.visible=!0),u.second.forEach(d=>{d.visible=!0});return}}Bv.set(bn.x+.02,Nt+.44,bn.z-.27),Fv.set(-1.02,Math.PI,0),Ov.setFromEuler(Fv);let c=Math.min(1,e*8);it.position.lerp(Bv,c),it.quaternion.slerp(Ov,c)}function F_(n){Tp.value+=n,En.update(n),Fd.update(n),_s.update(n);for(let i of[u.carrying,...u.second])if(i?.userData.tombe>0){let s=i.userData;s.tombe=Math.max(0,s.tombe-n),s.parts.garni.position.y=.082+(s.tombe/.45)**2*.16}if($a>0&&($a=Math.max(0,$a-n*1.6),$r.rotation.y=$a*$a*Math.PI*2),!Zt)return;if(Zt.type==="coupe"){Zt.t+=n,b2(Zt,n);return}let e=Zt;e.t+=n;let t=Math.min(1,e.t/e.duree);if(e.type==="robinet")Vr.visible=!0,Vr.scale.set(1+Math.sin(e.t*30)*.12,.62-t*.12,1),Bs.userData.niveau(t),Bs.userData.eau.userData.eau.onde.value=1,Math.floor(e.t*7)!==e.coup&&(e.coup=Math.floor(e.t*7),En.jet(Vr.position.x,.08+t*.16,qr.z,13627130,3,{force:.5,monte:.8,taille:.006}),e.coup%2&&tt("eau"));else if(e.type==="balai"){let i=Math.sin(e.t*9),s=se.yaw;Ja.position.set(e.x+Math.cos(s)*i*.2,.005+Math.max(0,Math.cos(e.t*9))*.03,e.z-Math.sin(s)*i*.2),Ja.rotation.set(.42,s,-i*.24,"YXZ"),e.m.scale.setScalar(1-t*.92),e.m.position.x=e.x+Math.cos(s)*i*.05,Math.floor(e.t*2.86)!==e.coup&&(e.coup=Math.floor(e.t*2.86),tt("balai"),En.jet(e.x,.03,e.z,e.mud?8010782:10521192,7,{force:.9,monte:.5,taille:.007,chute:2}))}else{let i=e.table,s=t*6,r=i.x-.5+(s%2<1?s%1:1-s%1),a=-3.06+t*.5;Ka.position.set(r,.725,a),Ka.rotation.y=Math.sin(e.t*8)*.5,i.crumbs.children.forEach(o=>{o.visible&&Math.hypot(o.position.x-r,o.position.z-a)<.18&&(o.visible=!1,En.jet(o.position.x,.74,o.position.z,15259816,2,{force:.7,monte:.5,taille:.006}))}),Math.floor(e.t*3)!==e.coup&&(e.coup=Math.floor(e.t*3),tt("frotte"))}t>=1&&(Zt=null,Ja.visible=Ka.visible=!1,e.fin())}function z_(n,e,t){Zt={type:"balai",m:n,x:n.position.x,z:n.position.z,t:0,duree:1.4,mud:t,coup:-1,fin:()=>{k_(n,e),u.pelle++,u.tut.balaye=1,Pt(),u.pelle>=M0&&oe("\u{1F9F9} Pelle pleine : vide-la dans la poubelle \u{1F5D1}\uFE0F",3)}},Ja.visible=!0}function k_(n,e){Ni.includes(n)&&(Y.remove(n),Ni.splice(Ni.indexOf(n),1),ue.splice(ue.indexOf(e),1))}var M2=et(14272928);li.forEach(n=>{n.crumbs=new Ve;for(let e=0;e<10;e++){let t=new re(new ct(.03,.008,.03),M2);t.position.set(n.x-.45+Math.random()*.9,.724,-2.8+Math.random()*.5-.25),n.crumbs.add(t)}n.crumbs.visible=!1,Y.add(n.crumbs),n.dirtyPlates=[],ue.push({obj:n.mesh,label:()=>"Essuyer la table (chiffon)",action:()=>{Ka.visible=!0,Zt={type:"chiffon",table:n,t:0,duree:1.9,coup:-1,fin:()=>{H_(n),u.tut.essuye=1,K0(1),oe(`\u2728 ${_e("TABLE_PROPRE")}`)}}},canUse:()=>!u.carrying&&n.dirty&&n.dirtyPlates.length===0})});function H_(n){n.dirty=!1,n.crumbs.visible=!1,n.crumbs.children.forEach(e=>{e.visible=!0})}function G_(n,e,t){Y.add(e),e.position.set(t,.735,-2.62),e.rotation.set(0,0,0),Z0(e),n.dirty=!0,n.crumbs.visible=!0,n.dirtyPlates.push(e);let i=()=>{n.dirtyPlates.splice(n.dirtyPlates.indexOf(e),1),ue.splice(ue.indexOf(s),1),Y.remove(e)},s={obj:e,label:()=>u.carrying?`Empiler (${u.carrying.userData.pile+1}/${Math.max(4,b0())})`:"D\xE9barrasser l'assiette",action:()=>{i(),u.carrying?(u.carrying.userData.pile++,Fl(u.carrying)):(Ss(e),Fl(e))},canUse:()=>!u.carrying||u.carrying.userData.kind==="dirty"&&u.carrying.userData.pile<Math.max(4,b0())};e.userData.oter=i,ue.push(s)}var S2=[5913122,7029800,4861466,8015920],E2=[14694699,3116890,15909424,3829712,16777215,9058992,15895087],T2=[2763322,3820138,5917242,1710618],Jt=n=>n[Math.floor(Math.random()*n.length)],V_=ce.z+ce.d/2+.45,Q0=[[-1.35,0],[-.6,.05],[.2,-.03],[.95,.06],[1.65,0],[-1,.6],[-.2,.68],[.6,.58],[1.35,.7]].map(([n,e],t)=>({x:ce.x+n,z:V_+e,row:t<5?0:1,taken:null})),ld=0,$p=6,Mt=[],Sl=0,ms=[];function Wt(n,e,t=3){let i=e.replace(/[«»]/g,"").replace(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu,"").trim();if(!n||!i)return;let s=ms.find(a=>a.g===n);for(s&&(s.el.remove(),ms.splice(ms.indexOf(s),1));ms.length>2;)ms.shift().el.remove();let r=document.createElement("div");r.className="bubble parle",r.textContent=i,le("hud").prepend(r),ms.push({g:n,el:r,reste:t+i.length*.02}),n.userData.parle=Math.min(t,2.2)}function cd(n,e,t="R"){let i=n.userData.char;if(!i){n.children[4].add(e);return}let s=i.B["fore."+t];e.position.set(t==="R"?-.035:.035,-.27,.045),s.add(e)}function es(n){if(n||(n=Js()),n&&cl(n.sexe))return Hx(n);let e=new Ve,t=et(Jt(T2)),i=et(Jt(E2)),s=et(Jt(S2),.6),r=[];for(let l of[-.08,.08]){let c=new re(new ct(.11,.8,.13),t);c.geometry.translate(0,-.4,0),c.position.set(l,.82,0),e.add(c),r.push(c)}let a=new re(new rn(.19,.17,.6,14),i);a.position.y=1.12,e.add(a);for(let l of[-.24,.24]){let c=new re(new ct(.08,.55,.09),i);c.position.set(l,1.12,0),e.add(c)}let o=new re(new Wi(.13,16,12),s);return o.position.y=1.56,e.add(o),e.traverse(l=>{l.castShadow=!0}),e.userData.legs=r,e}function w2(n="normal",e="normal"){if(n==="group")return{fish:300,fishBase:300,att:300,garni:!0,cube:2,mayo:1,eatIn:!1,wave:!1,egg:0,water:0,bottle:0,total:700};let t=e==="boss",i=e==="late",s=e==="coule",r=Jt(t?[300,500,500]:i?[250,300,500]:s?[150,150,200]:[150,200,200,250,250,300,300,500]),a=Jt(t?[150,200,200]:i?[100,150,200]:s?[50,100,100]:[50,100,100,150,200]),o=Math.random()<.75,l=Math.random()<(s?.1:t?.6:.35)?Jt([1,1,2]):0,c=Math.random()<(i?.6:s?0:.25)?1:0,h=!s&&u.up.glaciere&&Math.random()<(u.up.congel?.55:.35)?Jt([1,1,2]):0,f=u.up.bidons&&Math.random()<.25?1:0,d=u.up.oeufs&&Math.random()<.3?1:0,p=Math.random()<.5,v=u.level>=2&&Math.random()<(i?.85:t?.5:s?.1:.35);return{fish:r,fishBase:r,att:a,garni:o,cube:l,mayo:c,eatIn:p,wave:v,egg:d,water:h,bottle:f,total:r+a+l*25+c*50+d*100+h*50+f*100}}function A2(n){let e=Mt.filter(t=>t.mode==="wait"&&!t.followers);for(let t of e)t.sway=(t.sway||Math.random()*6)+n,t.body.position.x=t.slot.x+Math.sin(t.sway*.9)*.05;if($p-=n,$p<=0&&e.length>=2){$p=5+Math.random()*7;let t=e.slice().sort((s,r)=>s.patience/s.maxPatience-r.patience/r.maxPatience)[0],i=Q0.find(s=>!s.taken&&s.row===0);t.slot.row===1&&i&&Math.random()<.6?(t.slot.taken=null,i.taken=t,t.slot=i,t.mode="toSlot",t.path=[new I(i.x,0,i.z)],Wt(t.body,_e("CLIENT_POUSSE"),2.2)):(t.handUp=1.4,Wt(t.body,_e("CLIENT_MOI_DABORD"),2.2))}}function W_(n){let e=!1;for(let t of Mt)t===n||t.mode!=="wait"||t.arrivedAt>=n.arrivedAt||ld-t.arrivedAt<12||Math.random()<.5||(t.patience-=t.maxPatience*.15,t.handUp=1.2,e||(e=!0,setTimeout(()=>Wt(t.body,_e("CLIENT_ARRIVE_AVANT"),2.6),1300)))}function R2(){let n=u.level,e=Math.random();return n>=9&&!u.critiqueVue&&u.min>660&&e<.12?(u.critiqueVue=!0,"critique"):n>=6&&e>.88&&ar.place("moto")?"livreur":n>=5&&e<.1?"group":n>=4&&e<.22?"thief":n>=3&&e<.34?"cheat":n>=3&&e<.44?"self":"normal"}var C2=()=>Math.max(.6,1-.07*(u.level-1));function q_(n=R2()){let e=Q0.filter(g=>!g.taken);if(!e.length)return null;let t=Jt(e),i=-1,s=0;if(n==="cheat")i=[4,3].find(g=>on[g].length)??-1,i<0?n="normal":s=Jt(ri.slice(0,i).slice(-3));else if(n==="self"){let g=ri.map((_,T)=>T).filter(_=>on[_].length);g.length?(i=Jt(g),s=ri[i]):n="normal"}let r=n==="livreur"?jn.livreur:n==="critique"?kx:n==="group"?Js(g=>g.profil==="coule"||g.nom==="Yann"):n==="cheat"||n==="thief"?Js(g=>g.profil!=="boss"&&g.nom!=="Tantie Akissi"):Math.random()<Math.min(.3,.05*(u.level-3))?Js(g=>g.profil==="boss"):Js(),a=r?.profil||"normal",o=es(r),l=n==="livreur"?"moto":a==="boss"&&u.level>=4&&ar.place("auto")&&Math.random()<.75||a==="late"&&u.level>=6&&ar.place("auto")&&Math.random()<.3?"auto":"",c=Math.random()<.5?-1:1,h=6.9+Math.random()*.3,f=l?new I(l==="moto"?-4.6:5.3,0,6.95):new I(c*13,0,h);o.position.copy(f),Y.add(o);let d=75*C_()*C2()*Fh(u.day,u.level).pat*(n==="group"?.8:1)*({boss:.75,late:.9,coule:1.25}[a]||1)*({livreur:.75,critique:.8}[n]||1),p=w2(n,a);if(!Be.done&&Be.el&&u.day===1&&u.tut.washed<1&&n==="normal"&&(p.eatIn=!0,p.wave=!1),n==="livreur"&&(p.eatIn=!1,p.wave=!0,p.total=Math.round(p.total*1.4/25)*25),n==="critique"){let g=p.fish;p.fish=p.fishBase=500,p.garni=!0,p.eatIn=!0,p.wave=!1,p.total+=500-g}i>=0&&(p.fish=s,p.selfFish=!0,p.realFish=ri[i],p.total=p.total-p.fishBase+s);let v={body:o,who:r,profil:a,kind:n,order:p,slot:t,mode:"arrive",patience:d,maxPatience:d,t:0,its:[],grabBin:i,moyen:l,sortie:l?[new I(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3),f.clone()]:[new I(2.4,0,5.4),new I(Math.random()<.5?-13:13,0,h)],path:[...l?[new I(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3)]:[new I(c*4.2,0,h),new I(2.3,0,5.4)],new I(1.6,0,4.4),new I(i>=0?Ms[i].position.x:t.x,0,i>=0?V_:t.z)]};v.arrivedAt=ld,n==="thief"&&(v.stealIn=5+Math.random()*8),n==="group"&&(v.followers=[[-.45,.5],[.45,.5],[-.3,1],[.3,1]].map(([g,_])=>{let T=es();return T.userData.off=new I(g,0,_),T.position.copy(f).add(T.userData.off),Y.add(T),T})),t.taken=v;let y=document.createElement("div");y.className="bubble",le("hud").prepend(y),v.bubble=y,em(v);let m=()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet");return v.its.push({obj:o,label:()=>"Tu as pris plus cher que \xE7a !",action:()=>D2(v),canUse:()=>v.order.selfFish&&!v.accused&&v.mode==="wait"&&!u.carrying}),v.its.push({obj:o,label:()=>"Rends le cube !",action:()=>N2(v),canUse:()=>(v.mode==="steal"||v.stoleT>0)&&!v.caught}),v.its.push({obj:o,label:()=>`Mettre son poisson (\xAB ${v.order.fish} F \xBB) sur l'assiette`,action:()=>L2(v),canUse:()=>v.mode==="wait"&&v.handFish&&Qn()&&!u.carrying.userData.fish}),v.its.push({obj:o,label:()=>v.mode==="wavePay"?"V\xE9rifier le Wave":`Servir le n\xB0 ${v.n||""} (${v.order.total} F)`,action:()=>v.mode==="wavePay"?uo("wave"):z2(v),canUse:()=>v.mode==="wait"&&!v.handFish&&m()||v.mode==="wavePay"&&!u.carrying}),v.its.push({obj:o,label:()=>`Prendre son assiette (rajout : ${tm[v.need]?.name})`,action:()=>U2(v),canUse:()=>v.mode==="refill"&&!u.carrying}),v.its.push({obj:o,label:()=>`Rendre l'assiette${T0(v)?` (+${T0(v)} F)`:""}`,action:()=>O2(v),canUse:()=>v.mode==="waitRefill"&&u.carrying===v.plate}),v.it=v.its[3],l&&(o.visible=!1,v.mode="route",v.engin=ar.garer(l,l==="moto"?"moto":a==="boss"?"suv":"auto",()=>{o.visible=!0,v.mode="arrive",Wt(o,_e(n==="livreur"?"LIVREUR":"BOSS_VOITURE"),3)})),ue.push(...v.its),Mt.push(v),v}var In=(n,e)=>`<img src="assets/${n}.webp" alt="">${e?`<b>${e}</b>`:""}`;function em(n){n.bubble.innerHTML=`<b class="nb">${n.n||""}</b><div class="pat"><i></i></div>`}var ud=n=>!!n&&["plate","sachet"].includes(n.userData.kind)&&!n.userData.refillOf,Di=n=>!!n&&!!n.bubble&&!!n.n&&["wait","steal","toSlot"].includes(n.mode)&&Mt.includes(n),$_=(n,e)=>n.order.eatIn===(e.kind==="plate");function X_(n,e){let t=(i,s,r)=>{let a=n[s]||0,o=e?.[s]||0;return a||o?{img:[i],t:r?o&&o<a?`${o}/${a}`:a:a>1?o&&o<a?`${o}/${a}`:`\xD7${a}`:"",ok:a>0&&o===a,mal:o>a}:null};return[{img:[n.eatIn?"shop/assiettes":"ui/sachet_garba"],ok:!!e},{img:["ui/fish"],t:n.fish,ok:e?.fish===n.fish,mal:!!e?.fish&&e.fish!==n.fish},t("market/attieke","att",!0),n.garni||e?.garni?{img:["market/oignon","market/tomate"],ok:!!e?.garni&&!!n.garni}:null,t("ui/cube_wrap","cube"),t("ui/mayo_sachet","mayo"),t("market/oeufs","egg"),t("market/eau","water"),t("market/bidon","bottle"),{img:["market/huile"],ok:!!e?.oil},n.eatIn?null:{img:["ui/sachet_noir"],ok:!!e?.tied}].filter(Boolean)}var Kn=null,S0=0,zv="",E0=0;function P2(n){let e=o=>o.slice().sort((l,c)=>l.patience/l.maxPatience-c.patience/c.maxPatience)[0]||null,t=Mt.filter(Di);if(!ud(u.carrying))return performance.now()<S0&&Di(Kn)?Kn:n||(Di(Kn)?Kn:e(t));let i=u.carrying.userData,s=u.second.filter(ud).map(o=>o.userData.pour),r=t.filter(o=>$_(o,i)&&!s.includes(o)),a=i.fish||i.att||i.garni||i.cube||i.mayo;return Di(i.pour)||(i.pour=null),i.pour&&!a&&performance.now()>=S0&&r.includes(n)&&(i.pour=n),i.pour||(i.pour=[Kn,n].find(o=>r.includes(o))||e(r.filter(o=>!X_(o.order,i).some(l=>l.mal)))||e(r)),i.pour}function I2(n){for(let a of Mt)a.mode==="wait"&&!a.n&&a.bubble&&(a.n=u.ticket=(u.ticket||0)+1,em(a));if(Kn=P2(n),performance.now()<E0)return;E0=performance.now()+120;let e=le("tickets"),t=Mt.filter(Di).sort((a,o)=>a.n-o.n),i=ud(u.carrying)?u.carrying.userData:null;Di(Kn)&&t.unshift(t.splice(t.indexOf(Kn),1)[0]);let s=a=>t.map(o=>{let l=o.order,c=o===Kn,h=c?X_(l,i):null,f=h?.every(d=>d.ok);return`<button class="tk${c?" moi":""}${f?" pret":""}" data-tk="${o.n}"><b class="nb">${o.n}</b>${c?h.map(d=>`<span class="${d.mal?"mal":d.ok?"ok":""}">${d.img.map(p=>In(p)).join("")}${d.t?`<b>${d.t}</b>`:""}</span>`).join("")+(l.wave?"<em>Wave</em>":""):a>1?"":`<span>${In("ui/fish")}<b>${l.fish}</b></span>${a?"":`<span>${In(l.eatIn?"shop/assiettes":"ui/sachet_noir")}</span>`}`}<u><i></i></u></button>`}).join(""),r=s(0);if(r!==zv){zv=r,document.body.classList.toggle("cmd",t.length>0);for(let a=0;a<4&&(e.innerHTML=a?s(a):r,e.classList.toggle("dense",a===3),!(e.scrollWidth<=e.clientWidth+1));a++);}t.forEach((a,o)=>{let l=Math.max(0,a.patience/a.maxPatience),c=e.children[o]?.querySelector("u i");c&&(c.style.width=`${l*100}%`,c.style.background=Y_(l))})}var Y_=n=>n>.5?"#6fbf73":n>.25?"#e0b13a":"#d5483c";le("tickets").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-tk]"),t=e&&Mt.find(s=>s.n===+e.dataset.tk&&Di(s));if(!t)return;n.stopPropagation(),tt("tap");let i=ud(u.carrying)?u.carrying.userData:null;if(i&&!$_(t,i)){oe(t.order.eatIn?`\u{1F37D}\uFE0F Le n\xB0 ${t.n} mange ici : il lui faut une assiette`:`\u{1F6CD}\uFE0F Le n\xB0 ${t.n} emporte : il lui faut un sachet`);return}i&&([u.carrying,...u.second].forEach(s=>{s.userData.pour===t&&(s.userData.pour=null)}),i.pour=t),Kn=t,S0=performance.now()+9e3,E0=0});function j_(n){if(!n.handFish)return;let e=n.grabBin;on[e].length<X0?on[e].push(n.handFish.size):mn.push(n.handFish.size),n.handFish.mesh.parent?.remove(n.handFish.mesh),n.handFish=null,Ut()}function L2(n){let e=u.carrying.userData;e.fish=n.order.fish,e.fishSize=n.handFish.size,n.handFish.mesh.parent?.remove(n.handFish.mesh),n.handFish=null,Mi(u.carrying)}function D2(n){if(n.accused=!0,n.order.realFish>n.order.fish){let e=n.order.realFish-n.order.fish;n.order.fish=n.order.realFish,n.order.total+=e,u.caught++,em(n),Wt(n.body,_e("TRICHEUR_DEMASQUE",{prix:n.order.fish}),3),oe(`\u{1F440} Bien vu : +${e} F`,2.4)}else u.angry++,u.complaints++,Wt(n.body,_e("FAUSSE_ACCUSATION"),3),tt("bad"),j_(n),n.slot.taken=null,n.bubble.remove(),n.bubble=null,zl(n)}function N2(n){n.caught=!0,n.stoleT=0,n.mode==="steal"?(n.mode="wait",n.body.rotation.y=Math.PI):(u.stolenCubes-=25,u.cubes++,Ut()),n.body.children[4].rotation.set(0,0,0),n.cubeMesh?.parent?.remove(n.cubeMesh),u.money+=25,u.cash+=25,u.recette+=25,u.caught++,oe(`\u{1F9C2} ${_e("VOLEUR_CUBE_ATTRAPE")} +25 F`,3),Pt()}var tm={att:{name:"atti\xE9k\xE9 +50",img:["market/attieke","+50"],price:50},oil:{name:"huile",img:["market/huile"],price:0},fish:{name:"poisson 150",img:["ui/fish","150"],price:150}},T0=n=>tm[n.need]?.price||0,w0=n=>({att:"atti\xE9k\xE9",oil:"huile",fish:"poisson"})[n.need];function Z_(n){n.mode="refill",n.need=Jt(["att","att","oil","fish"]),n.patience=n.maxPatience=35*C_(),n.body.children[4].rotation.x=Math.PI;let e=document.createElement("div");e.className="bubble",le("hud").prepend(e),n.bubble=e,e.innerHTML=`<div class="ord">${In(...tm[n.need].img)}</div><div class="pat"><i></i></div>`,Wt(n.body,_e("RAJOUT_DEMANDE",{quoi:w0(n)}),3.4)}function U2(n){let e=n.plate.userData;Y.remove(n.plate),n.need==="att"&&(e.att=0),n.need==="oil"&&(e.oil=!1),n.need==="fish"&&(e.fish=0),e.refillOf=n,Ss(n.plate),Mi(n.plate),n.mode="waitRefill"}function B2(n){let e=n.plate.userData;return n.need==="att"?e.att>=50:n.need==="oil"?e.oil:e.fish===150}function O2(n){if(!B2(n)){Wt(n.body,_e("RAJOUT_DEMANDE",{quoi:w0(n)}));return}Jn(),delete n.plate.userData.refillOf,Y.add(n.plate),n.plate.position.set(n.seat.x,.735,-2.62),n.plate.rotation.set(0,0,0);let e=T0(n);u.money+=e,u.recette+=e,u.cash+=e,Wt(n.body,_e("RAJOUT_MERCI",{quoi:w0(n)})),e&&(oe(`+${e} F`),tt("coin")),n.body.children[4].rotation.x=0,n.bubble.remove(),n.bubble=null,n.mode="eat",n.eat=10+Math.random()*6,Pt()}function F2(n){u.angry++,Wt(n.body,_e("CLIENT_FACHE_PART"),3),tt("bad"),n.body.children[4].rotation.x=0,n.body.position.y=0,n.bubble&&(n.bubble.remove(),n.bubble=null),u.carrying===n.plate||u.second.includes(n.plate)?(Z0(n.plate),Fl(n.plate)):(Y.remove(n.plate),G_(n.table,n.plate,n.seat.x)),n.seat.taken=null,zl(n)}var Lr=new I;function A0(n){return Lr.copy(n.body.position),Lr.y=1.2,Lr.distanceTo(it.position)>7?!1:(Lr.project(it),Lr.z<1&&Math.abs(Lr.x)<.75&&Math.abs(Lr.y)<.95)}function ii(n,e){Wt(n.body,e,3),tt("bad"),n.body.userData.regarde=se}function z2(n){let e=u.carrying.userData,t=n.order;if(!e.fish)return ii(n,`\xAB ${_e("CLIENT_PAS_POISSON")} \xBB`);if(e.fish!==t.fish)return ii(n,`\xAB ${_e("CLIENT_MAUVAIS_BAC",{prix:t.fish})} \xBB`);let i=ri.indexOf(t.fish)-$0(e.fishSize);if(i>=2)return u.complaints=(u.complaints||0)+1,ii(n,`\xAB ${_e("CLIENT_TROP_PETIT_REFUS",{prix:t.fish})} \xBB \u{1F624}`);if(e.att<t.att)return ii(n,`\xAB ${_e("CLIENT_MANQUE_ATTIEKE",{att:t.att})} \xBB`);if(t.garni&&!e.garni)return ii(n,`\xAB ${_e("CLIENT_MANQUE_GARNITURE")} \xBB`);if(e.cube<t.cube)return ii(n,`\xAB ${_e("CLIENT_MANQUE_CUBE")} \xBB`);if(e.mayo<t.mayo)return ii(n,`\xAB ${_e("CLIENT_MANQUE_MAYO")} \xBB`);if((e.egg||0)<(t.egg||0))return ii(n,`\xAB ${_e("CLIENT_MANQUE_OEUF")} \xBB`);if((e.water||0)<(t.water||0))return ii(n,`\xAB ${_e("CLIENT_MANQUE_EAU")} \xBB`);if((e.bottle||0)<(t.bottle||0))return ii(n,`\xAB ${_e("CLIENT_MANQUE_BIDON")} \xBB`);if(!e.oil)return ii(n,`\xAB ${_e("CLIENT_MANQUE_HUILE")} \xBB`);if(t.eatIn&&e.kind!=="plate")return ii(n,`\xAB ${_e("CLIENT_VEUT_ASSIETTE")} \xBB`);if(!t.eatIn&&e.kind!=="sachet")return ii(n,`\xAB ${_e("CLIENT_VEUT_SACHET")} \xBB`);if(!t.eatIn&&!e.tied)return ii(n,`\xAB ${_e("CLIENT_ATTACHER")} \xBB`);let s=Jn(),r=i<0||e.att>t.att||e.cube>t.cube||e.mayo>t.mayo;i===1&&(u.complaints=(u.complaints||0)+1);let a=`\xAB ${_e(i===1?"CLIENT_PETIT_RALE":r?"CLIENT_GROS_MORCEAU":"CLIENT_MERCI")} \xBB${i===1?" \u{1F612}":""}`;if(n.kind==="group"&&(a=`\xAB ${_e("GROUPE_MERCI")} \xBB \u{1F465}`),e.gift&&(u.fidelity++,a=`\xAB ${_e("POISSON_CADEAU")} \xBB \u{1F381}`),t.selfFish&&t.realFish>t.fish&&!n.accused&&(u.stolenFish+=t.realFish-t.fish),W_(n),n.kind==="critique"&&(u.fidelity+=3,Wt(n.body,_e("CRITIQUE"),3.5),setTimeout(()=>oe("\u{1F4C8} Sa vid\xE9o tourne partout : plus de clients viennent te voir !",4),3500)),t.wave){Aw(n,s,a);return}u.money+=t.total,u.recette+=t.total,u.cash+=t.total,u.served++,oe(`+${m0(t.total)}`),Wt(n.body,a,3.2),tt("coin"),hd(n,s)}function hd(n,e){let t=n.order;if(n.slot.taken=null,t.eatIn&&kv()){let{t:i,seat:s}=kv();s.taken=n,n.table=i,n.seat=s,n.plate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0),n.mode="toTable",n.path=[new I(2.5,0,n.body.position.z),new I(2.5,0,-1.6),new I(s.x,0,-1.7),new I(s.x,0,-2.12)]}else{e.parent&&e.parent.remove(e),e.userData.kind==="plate"&&(u.trempe++,Ut(),oe("\u{1F6CD}\uFE0F Plus de place assise : il emporte dans un sachet noir"));let i=new re(new Wi(.1,10,8),et(1118481,.4));i.position.set(.26,.8,.05),n.body.add(i),zl(n)}n.bubble&&(n.bubble.remove(),n.bubble=null),Pt()}function kv(){for(let n of li)if(n.enabled){for(let e of n.seats)if(!e.taken)return{t:n,seat:e}}return null}function zl(n){n.mode="leave";let e=n.body.position;n.path=e.z<1.8?[new I(e.x,0,-1.6),new I(2.5,0,-1.6),new I(2.5,0,2.1),new I(1.6,0,4.4),...n.sortie]:[new I(1.6,0,4.4),...n.sortie],n.sortie=n.sortie.map(t=>t.clone())}function Hh(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=n.body.userData.char?.A||_p.normal,l=oi.rain>.4&&i.z>4.2?1.7:i.z>5.6||i.x>5?1.35:1,c=o.v*l*e;if(n.t+=e*o.cad*l,n.body.userData.legs.forEach((h,f)=>{h.rotation.x=Math.sin(n.t+f*Math.PI)*o.pas}),a<=c)i.x=t.x,i.z=t.z,n.path.shift();else{i.x+=s/a*c,i.z+=r/a*c;{let h=Math.atan2(s,r)-n.body.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),n.body.rotation.y+=h*Math.min(1,e*9)}}return n.path.length?!1:(n.body.userData.legs.forEach(h=>{h.rotation.x=0}),!0)}function k2(n){Y.remove(n.body),n.followers?.forEach(e=>Y.remove(e)),n.engin&&ar.repartir(n.engin),n.bubble&&n.bubble.remove(),n.its.forEach(e=>ue.splice(ue.indexOf(e),1)),Mt.splice(Mt.indexOf(n),1)}function J_(n){if(ld+=n,A2(n),u.open&&(Sl-=n,Sl<=0)){let e=Fh(u.day,u.level);Mt.filter(i=>!["eat","toTable","leave"].includes(i.mode)).length<e.n?(q_(),Sl=Math.min(38,(9+Math.random()*9)*e.lent/g2())):Sl=3}for(let e of[...Mt]){let t=e.body.children[4];if(e.versT>0&&(e.versT-=n),e.body.userData.regarde=e.versT>0&&e.vers?.body.parent?e.vers.body.position:e.mode==="wait"&&(e.handUp>0||e.patience<e.maxPatience*.5||Math.sin(ld*.5+e.arrivedAt)>-.3)?se:null,e.mode==="arrive"){if(Hh(e,n))if(e.body.rotation.y=Math.PI+(Math.random()-.5)*.5,e.grabBin>=0)e.mode="grab",e.timer=1.8;else{e.mode="wait";let i=e.kind==="critique"?"CRITIQUE":{boss:"BOSS_COMMANDE",late:Math.random()<.5?"LATE_COMMANDE":"CLIENT_CHIC",coule:"COULE_COMMANDE"}[e.profil];e.kind==="group"&&(e.dit=!0,Wt(e.body,_e("GROUPE_COMMANDE"),3)),e.kind==="critique"&&oe("\u{1F4F2} Une critique du garba te filme : sers-la vite et bien !",4),u.up.vitres&&u.up.clim&&!e.dit&&Math.random()<.12?(e.dit=!0,Wt(e.body,_e("CLIENT_VITRES"))):i&&["normal","critique"].includes(e.kind)&&!e.dit&&(e.dit=!0,Wt(e.body,_e(i)))}}else if(e.mode==="grab"){if(e.timer-=n,t.rotation.x=-1.3-Math.sin(e.timer*6)*.15,e.timer<.9&&!e.handFish){let i=on[e.grabBin].shift();if(i===void 0)e.order.selfFish=!1,e.grabBin=-1;else{let s=lo();io(s,i),s.position.set(0,-.3,.06),t.add(s),cd(e.body,s,"L"),e.handFish={size:i,mesh:s}}Ut()}e.timer<=0&&(t.rotation.x=-.5,e.mode="toSlot",e.path=[new I(e.slot.x,0,e.slot.z)],Wt(e.body,_e("CLIENT_SE_SERT",{prix:e.order.fish}),3))}else if(e.mode==="toSlot")Hh(e,n)&&(e.mode="wait",e.body.rotation.y=Math.PI+(Math.random()-.5)*.5);else if(e.mode==="wait"||e.mode==="steal")e.handUp>0&&(e.handUp-=n,t.rotation.x=e.handUp>0?Math.PI+Math.sin(e.handUp*14)*.25:e.handFish?-.5:0),e.stoleT>0&&(e.stoleT-=n,e.stoleT<=0&&(t.rotation.set(0,0,0),e.cubeMesh?.parent?.remove(e.cubeMesh))),e.kind==="thief"&&!e.stolen&&!e.caught&&e.mode==="wait"&&(e.stealIn-=n,e.stealIn<=0&&!A0(e)&&(e.mode="steal",e.timer=1.6)),e.mode==="steal"&&(e.timer-=n,e.body.rotation.y=Math.PI+Math.atan2(Zl.position.x-e.body.position.x,1)*.6,t.rotation.x=-1.4,t.rotation.z=.5,e.timer<=0&&(e.mode="wait",e.stolen=!0,e.stoleT=6,e.body.rotation.y=Math.PI,t.rotation.x=-.4,t.rotation.z=0,e.cubeMesh=new re(new ct(.04,.04,.04),et(14694699)),cd(e.body,e.cubeMesh,"L"),u.stolenCubes+=25,u.cubes=Math.max(0,u.cubes-1),Ut(),A0(e)||oe(`${_e("VOLEUR_CUBE_REUSSI")} \u{1F9C2}`,2.5))),e.patience-=n*(Ni.length>4?1.6:1),e.patience<=0&&(u.angry++,Wt(e.body,_e("CLIENT_FACHE_PART"),3),Pt(),tt("bad"),j_(e),e.slot.taken=null,e.bubble.remove(),e.bubble=null,zl(e));else if(e.mode==="toTable")Hh(e,n)&&(e.mode="eat",e.eat=e.eatTotal=25+Math.random()*15+(u.up.tele?8:0),sw(e.table),e.body.rotation.y=Math.PI,e.body.position.y=-.38,e.body.remove(e.plate),Y.add(e.plate),e.plate.position.set(e.seat.x,.735,-2.62));else if(e.mode==="eat"){if(e.eat-=n,e.body.children[3].rotation.x=Math.sin(performance.now()/300)*.5-.6,u.level>=2&&!e.refillAsked&&e.eat<e.eatTotal/2&&(e.refillAsked=!0,Math.random()<.4)){e.body.children[3].rotation.x=0,Z_(e);continue}e.eat<=0&&(e.body.children[3].rotation.x=0,e.body.position.y=0,Y.remove(e.plate),G_(e.table,e.plate,e.seat.x),e.profil==="boss"&&Math.random()<.6?(u.money+=100,u.recette+=100,u.cash+=100,oe(`${e.who.nom} : \xAB ${_e("POURBOIRE",{prix:100})} \xBB +100 F \u{1F49B}`),Pt()):e.profil!=="coule"&&u.up.tables&&Math.random()<.4&&(u.money+=50,u.recette+=50,u.cash+=50,oe(`\xAB ${_e("POURBOIRE",{prix:50})} \xBB +50 F \u{1F49B}`),Pt()),Wr(e.seat.x+(Math.random()-.5),-1.8+Math.random()*.6),e.seat.taken=null,zl(e))}else e.mode==="refill"||e.mode==="waitRefill"?(e.patience-=n,e.patience<=0&&F2(e)):e.mode==="leave"&&Hh(e,n)&&k2(e);if(e.followers){let i=e.mode==="arrive"||e.mode==="leave";e.followers.forEach(s=>{s.position.copy(e.body.position).add(s.userData.off),s.rotation.y=e.body.rotation.y,s.userData.legs.forEach((r,a)=>{r.rotation.x=i?Math.sin(e.t+a*Math.PI+s.userData.off.x*3)*.45:0})})}}}var zt=new I,H2=["wait","steal","wavePay","refill","waitRefill"];function K_(){let n=[],e=window.innerWidth,t=window.innerHeight,i=(l,c,h,f)=>{zt.copy(c.position),c.parent&&c.parent!==Y&&c.getWorldPosition(zt);let d=zt.y,p=document.body.classList.contains("cmd")?106:92;zt.y+=h;let v=zt.distanceTo(it.position);if(zt.project(it),l.classList.contains("num")&&zt.z<1&&(1-zt.y)/2*t<p+40&&(zt.copy(c.position),zt.y=d+1.14,zt.project(it)),!f||zt.z>=1||Math.abs(zt.x)>1.02||v>13){l.style.display="none";return}l.style.display="block";let y=l.offsetWidth,m=Math.max(y/2+66,Math.min(e-y/2-6,(zt.x+1)/2*e));n.push({el:l,x:m,y:Math.max(p+l.offsetHeight,(1-zt.y)/2*t),w:y,h:l.offsetHeight})},s=null,r=.45;for(let l of Mt)if(!(!Di(l)&&l.mode!=="wait")&&(zt.copy(l.body.position),zt.y+=1.5,zt.project(it),zt.z<1)){let c=Math.abs(zt.x)-(l===Kn?.05:0)-(gs&&gs.obj===l.body?1:0);c<r&&(r=c,s=l)}I2(Di(s)?s:null);for(let l of Mt){if(!l.bubble)continue;l.bubble.classList.toggle("moi",l===Kn),l.bubble.classList.toggle("num",Di(l)),i(l.bubble,l.body,1.92+(l.slot&&l.slot.row&&l.mode!=="eat"?.22:0),H2.includes(l.mode)||Di(l));let c=l.patience/l.maxPatience,h=l.bubble.querySelector(".pat i");h&&(h.style.width=`${l.mode==="wavePay"?100:c*100}%`,h.style.background=Y_(c))}for(let l of ms)i(l.el,l.g,2.02,!!l.g.parent);n.sort((l,c)=>c.y-l.y);let a=[];for(let l of n){let c=l.y;for(let h=0;h<12;h++){let f=a.find(d=>Math.abs(d.x-l.x)<(d.w+l.w)/2+2&&c>d.y-d.h-2&&c-l.h<d.y+2);if(!f)break;c=f.y-f.h-3}l.y=c,a.push(l)}let o=a.length?Math.max(0,(document.body.classList.contains("cmd")?108:64)-Math.min(...a.map(l=>l.y-l.h))):0;for(let l of a)l.el.style.left=`${l.x}px`,l.el.style.top=`${l.y+o}px`}function G2(n){for(let e of[...ms])e.reste-=n,e.reste<=0&&(e.el.remove(),ms.splice(ms.indexOf(e),1))}var kl=6,wn=0,_t=null,Zi=null,El=0,nm=new I(-2.55,0,2.38),V2=new I(-2.35,0,.6),Q_=["Zi\xE9","Moussa","Kouam\xE9","Drissa","Yao","Bakary"],Xp=9,Yp=30,jp=10;function W2(n){Xp-=n,Yp-=n;let e=t=>t.body.position.distanceTo(it.position)<9;if(Xp<=0){Xp=13+Math.random()*12;let t=Math.random()<.5,i=Mt.filter(r=>r.mode===(t?"eat":"wait")&&e(r)&&!r.followers),s=i.length?i:Mt.filter(r=>r.mode===(t?"wait":"eat")&&e(r));if(s.length){let r=Jt(s),a=s.filter(o=>o!==r).sort((o,l)=>o.body.position.distanceTo(r.body.position)-l.body.position.distanceTo(r.body.position))[0];Wt(r.body,_e(r.mode==="eat"?"BLAGUE_TABLE":r.profil==="late"&&Math.random()<.3?"CLIENT_CHIC":"BLAGUE_ATTENTE"),3.6),a&&(r.vers=a,a.vers=r,r.versT=a.versT=6,setTimeout(()=>{if(a.body.parent){_h(a.body,2);for(let o of s)o.patience=Math.min(o.maxPatience,o.patience+5),Math.random()<.5&&_h(o.body,1.4);tt("rire"),Math.random()<.75&&Wt(a.body,_e("BLAGUE_REPONSE"),3)}},2600))}}if(Yp<=0&&(Yp=34+Math.random()*30,_t&&["fry","cut"].includes(_t.mode)&&_t.body.position.distanceTo(it.position)<7&&Wt(_t.body,_e("BLAGUE_BAKARY"),3.6)),P_()&&u.open&&(jp-=n,jp<=0)){jp=15+Math.random()*14;let t=Jt(Mt.filter(i=>["wait","eat"].includes(i.mode)).concat([null]));if(t){let i=_e("MATCH");Wt(t.body,i,3.4),i.startsWith("Goo")&&(tt("fete"),Mt.forEach(s=>{s.mode==="wait"&&(s.handUp=2.4),_h(s.body,2.4),s.patience=Math.min(s.maxPatience,s.patience+14)}))}}}function zd(n,e){u.kg[n]=Math.max(0,+(u.kg[n]-e).toFixed(3));let t=0,i=[];for(let r of Object.values(Gn))r.items.forEach((a,o)=>{a&&a.userData.name===n&&(t+=a.userData.qty,i.push({z:r,i:o,g:a}))});let s=t-u.kg[n];for(let{z:r,i:a,g:o}of i.reverse()){if(s<=1e-6)break;o.userData.qty<=s+1e-6?(s-=o.userData.qty,r.items[a]=null,or.delete(o),Y.remove(o),ue.splice(ue.findIndex(l=>l.obj===o),1),u.stock[n]=Math.max(0,(u.stock[n]||0)-1)):(o.userData.qty=+(o.userData.qty-s).toFixed(2),s=0)}}var dd=.06,Hl={Oignons:.04,Tomates:.04,Piment:.008},Cl=.1,R0=.015,ja=.2,Hr=2,Gl=6,Zp=Y.children.find(n=>n.isMesh&&Math.abs(n.position.x+2.9)<.01&&Math.abs(n.position.y-.74)<.01);function nc(){if(!Zp)return;let n=u.potOil/Hr;Zp.visible=n>.02,Zp.position.y=.48+n*.26}var Vl=0;function ey(){if(u.up.congel)return"";let n=0,e=0,t=!1,i=Gn.poisson;return wn&&++Vl>1?(wn=Vl=0,t=!0):wn&&e++,i.items.forEach((s,r)=>{if(!(!s||s.userData.name!=="Thon")){if(s.userData.nuits=(s.userData.nuits||0)+1,s.userData.nuits<2){e++;return}n+=s.userData.qty||Kl.Thon,i.items[r]=null,or.delete(s),ue.splice(ue.findIndex(a=>a.obj===s),1),Y.remove(s),u.stock.Thon=Math.max(0,(u.stock.Thon||0)-1)}}),n?`\u{1F922} Deux nuits sans cong\xE9lateur : ${Ql("Thon",n)} g\xE2t\xE9${n>1?"s":""}.`:t?"\u{1F922} Le thon entam\xE9 avait deux jours, il s'est g\xE2t\xE9.":e?"\u{1F41F} Le thon a tenu la nuit sur la glace. Cuis-le aujourd'hui, demain il sera g\xE2t\xE9.":""}function q2(){if(wn>0)return!0;let n=Gn.poisson,e=n.items.reduce((i,s,r)=>s&&(i<0||(s.userData.nuits||0)>(n.items[i].userData.nuits||0))?r:i,-1);if(e<0)return!1;let t=n.items[e];return Vl=t.userData.nuits||0,wn=kl,t.userData.qty=Math.ceil(t.userData.qty||Kl.Thon)-1,Eh(t,t.userData.qty),t.userData.qty>0||(n.items[e]=null,or.delete(t),ue.splice(ue.findIndex(i=>i.obj===t),1),Y.remove(t),u.stock.Thon=Math.max(0,u.stock.Thon-1)),!0}function ty(n,e,t){let i=es(jn.apprenti);if(!i.userData.char){let o=new re(new ct(.3,.5,.02),et(16118506));o.position.set(0,1,.18),i.add(o)}let s=Th(),r=rt("Ecumoire",[.573,.086,.176,-.02],Kx);s.visible=r.visible=!1,Y.add(s,r),i.position.copy(e),Y.add(i);let a={lame:s,louche:r,body:i,speed:n,name:t||Jt(Q_.slice(0,5)),mode:"toCut",timer:0,path:[nm.clone()],t:0,carry:0,lastMoan:0};return a.it={obj:i,label:()=>`${a.name} (vitesse ${a.speed})`,action:()=>Q2(a),canUse:()=>!u.carrying},ue.push(a.it),a}_t=ty(1,nm.clone(),"Bakary");var Hv=n=>[.36,.65,1.1,1.75][Math.min(4,n.speed)-1];function Xa(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=[.75,.95,1.15,1.35][Math.min(4,n.speed||3)-1],l=o*e;return n.t+=e*7.3*o,n.body.userData.legs.forEach((c,h)=>{c.rotation.x=Math.sin(n.t+h*Math.PI)*.45}),a<=l?(i.x=t.x,i.z=t.z,n.path.shift()):(i.x+=s/a*l,i.z+=r/a*l,n.body.rotation.y=Math.atan2(s,r)),n.path.length?!1:(n.body.userData.legs.forEach(c=>{c.rotation.x=0}),!0)}var $2=()=>.48+u.potOil/Hr*.26,fd=[0,1].map(n=>{let e=rt("Thon_"+"AB"[n],[.15,.085,.1,-.045],Fa);return e.visible=!1,Y.add(e),e});zr.forEach(n=>{n.material=rv()});var Wl=hv(16,.12);Wl.position.set(-2.9,.4,.6);Wl.visible=!1;Y.add(Wl);var Gr=new mi(new Wi(1,7,5),new Fe({color:16178326,transparent:!0,opacity:.75,roughness:.1}),46),Gh=new Ct;Gr.frustumCulled=!1;Gr.visible=!1;Y.add(Gr);var ql=(n,e,t)=>Math.hypot(se.x-n,se.z-e)<t,tr=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},pd=new I,Jp=new I,_l=new I,Kp=new I,Vh=new I,Gv=new ot;function md(n,e,t,i,s){let r=e.userData.char;if(!r)return;r.B["fore.R"].localToWorld(Jp.set(-.035,-.35,.03)),_l.copy(t).sub(Jp).normalize(),Vh.set(0,1,0).cross(_l).normalize(),Kp.copy(_l).cross(Vh).normalize();let a=_l.clone().multiplyScalar(i);Vh.copy(a).cross(Kp),Gv.makeBasis(a,Kp,Vh),n.quaternion.setFromRotationMatrix(Gv),n.position.copy(i>0?Jp:t).addScaledVector(_l,s)}function X2(n,e){let t=Math.min(5,Math.floor(e/.13)),i=e%.13/.13,s=n.body.children[3],r=n.body.children[4];if(e<.65){let a=-2.62+t*.028,o=i<.45?tr(i/.45):i<.6?1-(i-.45)/.15:0;s.rotation.x=-.55-o*.62+(i>.6?Math.sin(i*60)*.035:0),r.rotation.x=-.72,md(n.lame,n.body,pd.set(a,1+o*.16,2.93+(i>.6?Math.sin(i*60)*.02:0)),1,.12),i>.6&&n.coup!==t&&(n.coup=t,ql(-2.55,2.38,5)&&tt("hache"),En.jet(-2.55,1.02,2.84,9051928,5,{force:.5,monte:.7,taille:.007}));let l=Math.max(.15,1-e/.65);Ki.visible=!0,Ki.scale.x=l,Ki.position.x=-2.55-(1-l)*.06,fd.forEach((c,h)=>{let f=(e-.2-h*.26)/.1;c.visible=f>0;let d=tr(f);c.position.set(-2.5+h*.05+d*.05,.985,2.8+h*.09),c.rotation.set(0,.4+h,d*.25)})}else{Ki.visible=!1,n.coup=-1;let a=tr((e-.65)/.14);md(n.lame,n.body,pd.set(-2.6,.985,3),1,.12),s.rotation.x=-.7+Math.sin(e*90)*.12,r.rotation.x=-.8+Math.sin(e*80+1)*.12,fd.forEach((o,l)=>{o.visible=!0,o.position.set(-2.45+l*.05+a*(.33-l*.02),.985+Math.sin(a*Math.PI)*.16-a*.06,2.8+l*.09+a*(.12-l*.03)),o.rotation.set(a*3+Math.sin(e*70)*.25*a,.4+l,a*2.4),a>.9&&(o.material=Sh)}),a>.9&&Math.floor(e*60)!==n.pou&&(n.pou=Math.floor(e*60),Fd.souffle(-2.09,.96,2.95,{taille:.14,vie:.9,monte:.12,force:.35,couleur:16774886}),e>.86&&En.jet(-2.09,1.16,2.95,16777215,3,{force:.12,monte:.1,taille:.003}))}}function Y2(n,e,t){let i=$2(),s=performance.now()/1e3,r=n.body.children[3];zr.forEach((h,f)=>{let d=-2.99+f*.18,p=.54+f*.12,v=tr((e-.02-f*.03)/.06),y=tr((e-.9-f*.02)/.07);v>.9&&!h.userData.plouf&&(h.userData.plouf=!0,En.jet(d,i+.03,p,16765562,14,{force:.8,monte:1.5,taille:.007}),ql(-2.9,.6,6)&&tt("plouf"));let m=tr((e-.42-f*.05)/.05),g=tr((e-.7-f*.05)/.05),_=Math.sin(m*Math.PI)+Math.sin(g*Math.PI);h.visible=e>.02+f*.03,h.material.userData.cuit.value=e*1.12,h.position.set(d+Math.sin(s*.7+f*3)*.02+(1-v)*.12,i+.012+Math.sin(s*8+f*2)*.004+(1-v)*.34+_*.05+y*.3,p+Math.cos(s*.6+f)*.02),h.rotation.set((m+g)*Math.PI+Math.sin(s*5+f)*.05,s*.18*(1-y)+f*1.4,Math.sin(s*6+f)*.05),y>.2&&Math.random()<t*14&&En.jet(h.position.x,h.position.y-.04,h.position.z,15773760,1,{force:.05,monte:0,taille:.006})}),Gr.visible=e>.07&&e<.95;for(let h=0;h<46;h++){let f=zr[h%2].position,d=(s*(.9+h%5*.22)+h*.37)%1,p=h*2.4;Gh.position.set(f.x+Math.cos(p)*(.055+d*.05),i+.012,f.z+Math.sin(p)*(.045+d*.05)),Gh.scale.setScalar(Math.sin(d*Math.PI)*(.006+h%4*.0028)),Gh.updateMatrix(),Gr.setMatrixAt(h,Gh.matrix)}Gr.instanceMatrix.needsUpdate=!0,n.vap=(n.vap||0)-t,n.vap<=0&&(n.vap=.32,Fd.souffle(-2.9+(Math.random()-.5)*.3,i+.1,.6+(Math.random()-.5)*.3,{taille:.26,vie:2.2,monte:.42,force:e<.15?.5:.26})),Math.random()<t*12&&En.jet(-2.9+Math.random()*.3-.15,i+.02,.6+Math.random()*.3-.15,16765562,1,{force:.35,monte:1,taille:.005});let a=e>.38&&e<.56||e>.66&&e<.84||e>.88?1:.35;r.rotation.x=-.24+Math.sin(s*(a>.5?6:2))*.13*a,n.body.children[4].rotation.x=0;let o=zr[e>.5&&e<.6||e>.75&&e<.88?1:0].position,l=tr((e-.9)/.07),c=a>.5?.02:.1;md(n.louche,n.body,pd.set(a>.5||l?o.x:-2.9+Math.cos(s*1.5)*c,i+.045+l*.24+(a>.5?Math.sin(s*6)*.015:0),a>.5||l?o.z+l*.05:.6+Math.sin(s*1.5)*c),-1,-.21)}var Ya=0,j2=ec.map(n=>n.position.y);function Kh(n){if(Ya<=0)return;Ya=Math.max(0,Ya-n/1.5);let e=performance.now()/1e3,t=Math.sin(Ya*Math.PI),i=ir.userData.passoire;i&&(i.position.set(Math.sin(e*26)*.01*t,.035*t+Math.abs(Math.sin(e*13))*.012*t,0),i.rotation.z=Math.sin(e*26)*.035*t),ec.forEach((s,r)=>{s.position.y=j2[r]+(.035+Math.abs(Math.sin(e*13+r))*.022)*t}),Math.random()<n*30&&En.jet(ir.position.x+(Math.random()-.5)*.36,ir.position.y+.02,ir.position.z+(Math.random()-.5)*.28,14721072,1,{force:.03,monte:0,taille:.005}),!Kh.s&&t>.3&&(Kh.s=!0,ql(-2.2,-.25,6)&&tt("secoue")),Ya===0&&(Kh.s=!1)}var Tl=[];function Z2(n){if(!(Ue.open||!Tl.length))for(let e=Tl.length-1;e>=0;e--){let t=Tl[e];if(t.t===0){t.y=t.o.position.y;let r=C0.setFromObject(t.o).getCenter(new I);t.c=r}t.t+=n;let i=Math.min(1,t.t/.9),s=i<.45?1-(i/.45)**2:Math.abs(Math.sin((i-.45)/.55*Math.PI*2))*.16*(1-i);t.o.position.y=t.y+s*.7,i>=.45&&!t.pose&&(t.pose=!0,tt("porte"),En.jet(t.c.x,.12,t.c.z,13350807,14,{force:.8,taille:.012,monte:.5})),i>=1&&(t.o.position.y=t.y,Tl.splice(e,1))}}var C0=new On,J2=new I;function ny(n){Kh(n),Z2(n);let e=_t,t=!!e&&e.mode==="fry"&&u.gas>=ja&&u.potOil>=Cl;if(!t&&e?.mode!=="toTray"&&zr.forEach(i=>{i.visible=!1,i.userData.plouf=!1}),t||(Gr.visible=!1),(!e||e.mode!=="cut")&&fd.forEach(i=>{i.visible=!1,i.material=Fa}),Wl.visible=t,t&&Wl.userData.vif(performance.now()/1e3),e){let i=e.body.children[3];if(e.body.userData.regarde=!t&&e.mode!=="cut"&&ql(e.body.position.x,e.body.position.z,2.2)?se:null,e.body.userData.coude=e.mode==="cut"?-.85:e.mode==="fry"?-1.3:-.95,e.body.userData.penche=e.mode==="cut"?.2:.12,e.lame.visible=e.mode==="cut"&&wn>0,Cd.visible=!e.lame.visible,Ki.visible=e.lame.visible&&Ki.visible,e.louche.visible=e.mode==="fry"||e.mode==="toTray",e.mode==="toTray"){let s=e.body.rotation.y,r=pd.set(e.body.position.x+Math.sin(s)*.72-Math.cos(s)*.12,1.06+Math.sin(performance.now()/120)*.004,e.body.position.z+Math.cos(s)*.72+Math.sin(s)*.12);md(e.louche,e.body,r,-1,-.21),zr.forEach((a,o)=>{a.visible=!0,a.position.set(r.x+Math.cos(s)*(o-.5)*.07,r.y+.045,r.z-Math.sin(s)*(o-.5)*.07),a.rotation.set(.2,s+o,.15)})}if(e.mode!=="cut"&&(nr.visible=!1),d_.forEach((s,r)=>{s.visible=!nr.visible&&r<wn}),e.mode==="toCut")Xa(e,n)&&(e.mode="cut",e.timer=u.up.machine?4:9,e.body.rotation.y=0);else if(e.mode==="cut")if(!q2())e.lastMoan-=n,e.lastMoan<=0&&(oe(`${e.name} : \xAB ${_e("APPRENTI_PLUS_THON")} \xBB`),e.lastMoan=25);else{e.timer-=n*Hv(e);let s=u.up.machine?4:9;X2(e,Math.max(0,Math.min(.999,1-e.timer/s))),nr.visible=wn===kl&&1-e.timer/s<.26,nr.visible&&(Ki.visible=fd[0].visible=!1),L0&&(L0.position.x=-2.93+Math.sin(performance.now()/18)*.0015),e.timer<=0&&(i.rotation.x=0,e.body.children[4].rotation.x=0,wn-=2,e.carry=2,e.mode="toFry",e.path=[V2.clone()])}else if(e.mode==="toFry")Xa(e,n)&&(e.mode="fry",e.timer=13,e.body.rotation.y=-Math.PI/2);else if(e.mode==="fry"&&(u.gas<ja||u.potOil<Cl))e.lastMoan-=n,e.lastMoan<=0&&(oe(`${e.name} : \xAB ${_e(u.gas<ja?"APPRENTI_PLUS_GAZ":"APPRENTI_PLUS_HUILE")} \xBB`,3),e.lastMoan=20);else if(e.mode==="fry")e.timer-=n*Hv(e),Y2(e,Math.max(0,Math.min(1,1-e.timer/13)),n),e.timer<=0&&(i.rotation.x=0,u.gas=Math.max(0,u.gas-ja),u.potOil=Math.max(0,u.potOil-Cl),nc(),e.mode="toTray",i.rotation.x=-.5,e.path=[new I(-2.2,0,.2)]);else if(e.mode==="toTray"){if(Xa(e,n)){if(e.body.rotation.y=Math.PI,mn.length+e.carry>A_){e.lastMoan-=n,e.lastMoan<=0&&(oe(`${e.name} : \xAB ${_e("APPRENTI_PLATEAU_PLEIN")} \xBB`),e.lastMoan=25);return}for(let s=0;s<e.carry;s++)mn.push(p2());e.carry=0,Ut(),Ya=1,i.rotation.x=0,ql(-2.2,0,6)&&tt("pop"),zr.forEach(s=>{s.visible=!1,s.userData.plouf=!1}),e.mode="toCut",e.path=[new I(-2.35,0,1.75),nm.clone()]}}else e.mode==="fired"&&Xa(e,n)&&(Y.remove(e.body,e.lame,e.louche),_t=null,El=20)}!_t&&!Zi&&El>0&&(El-=n,El<=0&&(Zi=K2())),Zi&&Zi.mode==="arrive"&&Xa(Zi,n)&&(Zi.mode="wait",Zi.body.rotation.y=Math.PI,oe(`${Zi.name} : \xAB ${_e("CHERCHEUR_TRAVAIL")} \xBB \u{1F64F}`,3))}function K2(){let n=es(jn.chercheur);n.position.set(-1.6,0,8.5),Y.add(n);let e={body:n,speed:Math.random()<.6?1:2,name:Jt(Q_),mode:"arrive",path:[new I(-1.5,0,2.6)],t:0};return e.it={obj:n,label:()=>`Embaucher ${e.name} (vitesse ${e.speed})`,action:()=>iy(),canUse:()=>!u.carrying&&e.mode==="wait"},ue.push(e.it),e}function iy(){let n=Zi;Y.remove(n.body),ue.splice(ue.indexOf(n.it),1),Zi=null,_t=ty(n.speed,n.body.position.clone()),_t.name=n.name,oe(`${n.name} : \xAB ${_e("EMBAUCHE")} \xBB \u{1F468}\u{1F3FE}\u200D\u{1F373}`)}function sy(n){closeStaffPanel(),ue.splice(ue.indexOf(n.it),1),n.mode="fired",n.path=[new I(-1.9,0,n.body.position.z),new I(-1.6,0,3),new I(-1.6,0,9)],n.carry&&(n.carry=0),oe(`${n.name} : \xAB ${_e("APPRENTI_VIRE")} \xBB \u2026 il s'en va.`)}var Qp=n=>n.speed*1500;function Q2(){uo("staff")}var ry=500,Vv=5,Pl={salle:{titre:"Aide de salle",fait:"D\xE9barrasse, essuie les tables et balaie",prime:3e3,who:()=>jn.salle,noms:["Issouf","Modeste","Lacina"]},plonge:{titre:"Plongeuse",fait:"Lave et rince la vaisselle qui trempe",prime:3e3,who:()=>jn.plonge,noms:["Affou\xE9","Rokia","Delphine"]}},Qh=2.5,ew=new I(2.6,0,2.48),Wv=new I(2.75,0,-.6);function im(n,e){if(u.emp[n])return;let t=es(Pl[n].who()),i={k:n,body:t,name:e||Jt(Pl[n].noms),mode:"libre",path:[],t:0,timer:0,pile:0};t.position.set(1.6,0,5),i.path=[new I(1.6,0,3.6),(n==="plonge"?ew:new I(Qh,0,2.2)).clone()],i.mode="va",i.puis="libre",i.outil=n==="plonge"?ml():Dp(),i.outil.scale.setScalar(.8),cd(t,i.outil),i.outil.visible=!1,n==="salle"&&(i.balai=Lp(),i.balai.visible=!1,Y.add(i.balai)),Y.add(t),u.emp[n]=i,i.it={obj:t,label:()=>`${i.name} \xB7 ${Pl[n].titre}`,action:()=>uo("staff"),canUse:()=>!u.carrying},ue.push(i.it)}function ay(n){let e=u.emp[n];e&&(e.pile&&Od(e.pile),Y.remove(e.body),e.balai&&Y.remove(e.balai),ue.splice(ue.indexOf(e.it),1),delete u.emp[n])}function tw(n,e){let t=n.body.position,i=(a,o)=>new I(a,0,o),s=a=>a.z>1.9?0:1,r=[];return(s(t)!==s(e)||s(t)===1)&&(t.z<1.9?r.push(i(Qh,Math.max(-1.55,t.z))):r.push(i(Qh,2.25)),r.push(i(Qh,e.z>1.9?2.25:Math.max(-1.55,e.z)))),e.z<-1.6&&r.push(i(e.x,-1.62)),r.push(e.clone()),r}function yl(n,e,t){n.path=tw(n,e),n.mode="va",n.puis=t}function oy(n){for(let e of Object.values(u.emp)){if(!e)continue;let t=e.body.children[3],i=performance.now()/1e3;if(e.body.userData.coude=-.55,e.body.userData.penche=e.mode==="balaie"?.3:.38,e.mode==="va"){Xa(e,n)&&(e.mode=e.puis,e.timer=0);continue}if(e.k==="plonge"){e.body.rotation.y=0;let s=Mn.userData.eau.sale;u.trempe>0&&!_s.on?(e.outil.visible=!0,e.timer+=n,t.rotation.x=-.62+Math.sin(i*9)*.2,Math.random()<n*3&&En.jet(2.24,.8,2.95,16055295,2,{force:.5,monte:.7,chute:1.5}),e.timer>9&&(e.timer=0,u.trempe--,Sn++,s.value=Math.min(1,s.value+.05),Ut(),Pt(),s.value>=.9&&(s.value=Qi.userData.eau.sale.value=0,Mn.userData.eau.onde.value=1))):(e.outil.visible=!1,t.rotation.x=0);continue}if(e.mode==="libre"){if(e.timer+=n,t.rotation.x=0,e.timer<.6)continue;let s=li.find(a=>a.enabled&&a.dirtyPlates.length&&e.pile<4),r=li.find(a=>a.enabled&&a.dirty&&!a.dirtyPlates.length&&Zt?.table!==a);if(s)e.table=s,yl(e,new I(s.x,0,-1.72),"debarrasse");else if(e.pile)yl(e,new I(2.1,0,2.48),"depose");else if(r)e.table=r,yl(e,new I(r.x,0,-1.72),"essuie");else if(Ni.length){let a=Ni.find(o=>o!==Zt?.m&&Math.abs(o.position.x)<3.2&&(o.position.z>2.1||o.position.z<-1)&&o.position.z<st/2);if(a){e.cible=a;let o=a.position;yl(e,new I(o.x,0,o.z>1.9?Math.max(2.25,o.z-.45):Math.min(-1.55,o.z+.45)),"balaie")}}else e.body.position.distanceTo(Wv)>.5&&yl(e,Wv,"libre")}else if(e.mode==="debarrasse"){let s=e.table.dirtyPlates[0];s&&e.pile<4&&(s.userData.oter(),e.pile++),(!e.table.dirtyPlates.length||e.pile>=4)&&(e.mode="libre")}else if(e.mode==="depose")Od(e.pile),e.pile=0,e.mode="libre";else if(e.mode==="essuie")e.body.rotation.y=Math.PI,e.outil.visible=!0,e.timer+=n,t.rotation.x=-.8+Math.sin(i*8)*.3,e.timer>3&&(e.table.dirtyPlates.length||H_(e.table),e.outil.visible=!1,e.mode="libre",e.timer=0);else if(e.mode==="balaie"){let s=e.cible;if(!Ni.includes(s)){e.balai.visible=!1,e.mode="libre";continue}e.timer+=n;let r=s.position;e.body.rotation.y=Math.atan2(r.x-e.body.position.x,r.z-e.body.position.z),t.rotation.x=-.7+Math.sin(i*6)*.25,e.balai.visible=!0,e.balai.position.set(r.x+Math.sin(i*6)*.15,.01,r.z),e.balai.rotation.set(-.35,e.body.rotation.y,0,"YXZ"),s.scale.setScalar(Math.max(.1,1-e.timer/2.5)),e.timer>2.5&&(k_(s,s.userData.it),e.balai.visible=!1,e.mode="libre",e.timer=0)}}}var Ni=[],nw=Re({color:16777215,transparent:!0,roughness:.4,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = mix(vec3(0.17,0.055,0.02), vec3(0.36,0.14,0.055), b); diffuseColor.a = 1.4 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);"),iw=Re({color:16777215,transparent:!0,roughness:1,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = b > 0.66 ? vec3(0.80,0.72,0.52) : mix(vec3(0.07,0.045,0.025), vec3(0.22,0.15,0.08), a); diffuseColor.a = 1.3 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);");function Wr(n,e,t=!1){if(Ni.length>=(t?18:12)||u.up.carreaux&&Math.random()<.45||t&&u.up.vitres&&e<st/2&&Math.random()<.8)return;let i=new re(new gi(.2+Math.random()*.1,20),t?nw:iw);i.rotation.x=-Math.PI/2,i.position.set(n,.006,e),Y.add(i),Ni.push(i);let s={obj:i,label:()=>u.pelle>=M0?"Pelle pleine \u{1F5D1}\uFE0F":"Balayer",action:()=>{u.pelle>=M0?oe("\u{1F5D1}\uFE0F Vide d'abord la pelle dans la poubelle"):z_(i,s,t)},canUse:()=>!u.carrying};i.userData.it=s,ue.push(s)}setInterval(()=>{u.open&&Mt.length&&Wr(-1.2+Math.random()*3,2.2+Math.random()*1.4)},2e4);function ic(n){let e=Math.max(.02,n.userData.level);n.userData.water.scale.y=.22*e,n.userData.water.position.y=-.11+.11*e,n.userData.water.visible=n.userData.level>.01}lr.forEach(ic);function sw(n){let e=lr.find(t=>t.userData.table===n.x);if(!e||e.parent!==Y)return oe(`\xAB ${_e("CLIENT_PAS_CARAFE")} \xBB \u{1F975}`);if(e.userData.level<=.01)return oe(`\xAB ${_e("CLIENT_PAS_EAU")} \xBB \u{1F975}`);e.userData.level=Math.max(0,e.userData.level-.34),ic(e)}function ly(n){Y.add(n),n.position.copy(n.userData.home),n.rotation.set(0,0,0)}lr.forEach(n=>ue.push({obj:n,label:()=>"Prendre la carafe",action:()=>{Y.remove(n),Ss(n),n.position.set(.2,-.35,-.6),n.rotation.set(0,0,0)},canUse:()=>!u.carrying&&n.userData.level<.99}));li.forEach(n=>ue.push({obj:n.mesh,label:()=>"Poser la carafe",action:()=>{let e=Jn();ly(e)},canUse:()=>u.carrying&&u.carrying.userData.kind==="carafe"&&u.carrying.userData.table===n.x}));function e0(n){n.userData.water.position.y=.05+.78*n.userData.level,n.userData.water.visible=n.userData.level>.02}to.forEach(n=>{e0(n),ue.push({obj:n,label:()=>`Remplir la carafe (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{if(n.userData.level<.1)return oe("La barrique est vide : va chercher l'eau au robinet \u{1FAA3}");n.userData.level-=.08,e0(n),u.carrying.userData.level=1,ic(u.carrying),u.tut.carafe=1,oe("Carafe pleine \u{1F4A7}")},canUse:()=>u.carrying&&u.carrying.userData.kind==="carafe"&&u.carrying.userData.level<.99}),ue.push({obj:n,label:()=>`Verser le seau (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{Jn(),n.userData.level=Math.min(1,n.userData.level+.3),e0(n),u.tut.barrique=1,oe("Barrique remplie \u{1FAA3}")},canUse:()=>u.carrying&&u.carrying.userData.kind==="seau"&&n.userData.level<.98}),ue.push({obj:n,label:()=>`Barrique ${Math.round(n.userData.level*100)} %`,action:()=>oe(n.userData.level<.3?"Il faut la remplir au robinet avec le seau \u{1FAA3}":"Encore de l'eau \u{1F44D}"),canUse:()=>!u.carrying})});var qr={x:3.27,z:2.18},rw=Re({color:12172477,roughness:.32,metalness:.65},"if (vB.y > 0.62) diffuseColor.rgb = vec3(0.62,0.44,0.16); if (vB.y > 0.765) diffuseColor.rgb = vec3(0.55,0.05,0.04); diffuseColor.rgb *= 0.8 + 0.3*nn(vB*30.0);"),co=rt("Robinet",[.185,.82,.052,0],rw);co.rotation.y=Math.PI;co.position.set(qr.x+.09,.05,qr.z);Y.add(co);var aw=Re({color:16777215,roughness:.34,side:vt},"float a = nn(vB*18.0), b = nn(vB*60.0); vec3 c = vec3(0.56,0.030,0.022); c = mix(c, vec3(0.70,0.10,0.08), 0.5*smoothstep(0.6,0.8,b)); c *= 0.82 + 0.25*a; c = mix(c, vec3(0.20,0.10,0.06), 0.55*smoothstep(0.045,0.0,vB.y+0.03*a)); diffuseColor.rgb = c;"),ow=new Fe({color:12106944,roughness:.35,metalness:.6});function cy(n=0){let e=new Ve,t=rt("Seau",[.31,.24,.32,0],aw),i=new Ve,s=rt("Anse",[.3,.18,.03,0],ow),r=Ah(.128,9425124,0);return i.position.y=.215,i.rotation.x=1.35,i.add(s),r.position.y=.19,e.add(t,i,r),e.userData={kind:"seau",icon:"\u{1FAA3}",name:"Seau d'eau",h:.26,anse:i,eau:r},e.userData.niveau=a=>{r.visible=a>.03,r.position.y=.02+a*.185,r.scale.setScalar(.72+.28*a)},e.userData.niveau(n),e}var Bs=cy(0);Bs.position.set(qr.x-.13,0,qr.z);Y.add(Bs);var Vr=new re(new rn(.011,.015,1,8).translate(0,-.5,0),new Fe({color:13167864,transparent:!0,opacity:.7,roughness:.05}));Vr.position.set(qr.x-.04,.7,qr.z);Vr.visible=!1;Y.add(Vr);function lw(){let n=cy(1);return n.userData.anse.rotation.x=.1,n}[co,Bs].forEach(n=>ue.push({obj:n,label:()=>"Remplir le seau",action:()=>{Zt={type:"robinet",t:0,duree:1.9,coup:-1,fin:()=>{Vr.visible=!1,Bs.userData.niveau(0);let e=lw();Ss(e),e.position.set(.2,-.52,-.62),e.rotation.set(.1,.5,0),Bs.visible=!1}}},canUse:()=>!u.carrying&&Bs.visible}));var yt=n=>`${Math.round(n).toLocaleString("fr-FR")} F`,Ue={open:!1,app:"home"},At={},kn=[{name:"Thon",label:"Thon",sub:"Carton de 4 thons",img:"thon",price:2400,unit:"carton",step:1,max:2},{name:"Atti\xE9k\xE9",label:"Atti\xE9k\xE9",sub:"Grand sachet, au kilo",img:"attieke",price:400,unit:"kg",step:5,max:10},{name:"Oignons",label:"Oignons",sub:"Sac filet, au kilo",img:"oignon",price:600,unit:"kg",step:1,max:4},{name:"Tomates",label:"Tomates",sub:"Cagette, au kilo",img:"tomate",price:740,unit:"kg",step:1,max:4},{name:"Piment",label:"Piment frais",sub:"Au kilo",img:"piment",price:680,unit:"kg",step:.25,max:1},{name:"Huile",label:"Huile de friture",sub:"Bidon, au litre",img:"huile",price:1060,unit:"L",step:1,max:5},{name:"Gaz",label:"Gaz butane",sub:"Petite bouteille de 6 kg",img:"gaz",price:2e3,unit:"bouteille",step:1,max:1},{name:"Cubes",label:"Cubes de bouillon",sub:"Petite bo\xEEte de 20",img:"../ui/cube_box",price:350,unit:"bo\xEEte",step:1,max:3},{name:"Mayo",label:"Mayonnaise",sub:"Paquet de 10 sachets",img:"../ui/mayo_pile",price:300,unit:"paquet",step:1,max:3}],Ji={};kn.forEach(n=>{Ji[n.name]=n.step,At[n.name]=0});var rr=0,ed=[],cw=()=>(_t?400+_t.speed*200:0)+Object.keys(u.emp).filter(n=>u.emp[n]).length*ry,uw=["Koffi","Awa","Adama","Fanta","Serge","Mariam","Ibrahim","Christelle","Yao","Aminata","Drissa","Gr\xE2ce"],Ui=[],P0=()=>Wa(u.min),hw=1.1,dw=[[720,"HEURE_MIDI","\u{1F55B}"],[1090,"HEURE_SOIR","\u{1F306}"],[zh,"HEURE_FERME","\u{1F319}"]];function fw(n){if(!u.dayStarted||le("start").style.display!=="none"&&le("start").style.display)return;let e=u.min;u.min=Math.min(1439,u.min+n*hw);for(let[t,i,s]of dw)e<t&&u.min>=t&&(oe(`${s} ${_e(i)}`,4),tt(i==="HEURE_FERME"?"level":"pop"),i==="HEURE_FERME"&&u.open&&W0(!1));Math.floor(e)!==Math.floor(u.min)&&(le("heure").textContent=Wa(u.min),le("jourBarre").style.width=`${Math.max(0,Math.min(1,(u.min-Qs)/(zh-Qs)))*100}%`)}function uo(n="home"){Ue.open=!0,Ue.app=n,document.body.classList.add("tel"),n==="stock"&&(u.tut.stock=1),le("phone").classList.add("on"),le("act").style.visibility="hidden",history.state?.tel||history.pushState({tel:1},""),jt()}function cr(){Ue.open=!1,document.body.classList.remove("tel"),le("phone").classList.remove("on"),le("act").style.visibility=""}le("phoneX").addEventListener("click",n=>{n.stopPropagation(),cr(),tt("tap")});le("phone").addEventListener("pointerdown",n=>{n.stopPropagation(),Ue.dehors=n.target===le("phone")});le("phone").addEventListener("click",n=>{n.target===le("phone")&&Ue.dehors&&cr()});addEventListener("popstate",()=>{Ue.open&&cr()});le("phoneBtn").addEventListener("pointerdown",n=>{n.stopPropagation(),Ue.open?cr():uo("home")});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="p"||n.key==="Tab")&&(n.preventDefault(),Ue.open?cr():uo("home"))});var pw={stock:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',staff:'<circle cx="9" cy="8.5" r="3.4"/><path d="M3 19.5c.4-3.6 2.8-5.4 6-5.4s5.600 1.800 6 5.400"/><path d="M16 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2 .6 3.200 2.200 3.500 4.900"/>',accounts:'<path d="M5 3.500h14v17l-2.300-1.500L14.300 20.500 12 19l-2.300 1.500L7.300 19 5 20.500z"/><path d="M8.500 8.500h7M8.500 12.500h7"/>',settings:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'},mw=[{id:"market",img:"market/tomate",name:"March\xE9"},{id:"shop",img:"shop/bassines",name:"Boutique"},{id:"wave",img:"ui/mobilemoney",name:"Wave"},{id:"accounts",name:"Comptes"},{id:"stock",name:"Stock"},{id:"staff",name:"\xC9quipe"},{id:"settings",name:"R\xE9glages"}],gw=n=>n.img?`<img src="assets/${n.img}.webp" alt="">`:`<svg viewBox="0 0 24 24">${pw[n.id]}</svg>`,qv=n=>`<img src="assets/market/${n}.webp" alt="">`,xw='<svg viewBox="0 0 18 12"><path d="M0 9h3v3H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg><svg viewBox="0 0 26 12"><path d="M0 1.500A1.500 1.500 0 0 1 1.500 0h20A1.500 1.500 0 0 1 23 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-20A1.500 1.500 0 0 1 0 10.500zM1.500 1.500v9h20v-9zM3 3h13v6H3zM24 4h1.500v4H24z" fill-rule="evenodd"/></svg>',vw=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],t0={};function I0(n){if(t0[n.nom])return t0[n.nom];let e=124,t=new ya,i=es(n),s=new $n(e,e,{samples:4}),r=new Cn(20,1,.1,10),a=new Ra(16774372,2.4),o=cn.getRenderTarget();t.background=new Ae(12174530),a.position.set(1,2,3),t.add(i,a,new Aa(16777215,10127994,1.5)),i.scale.setScalar(1),i.updateMatrixWorld(!0);let l=new On().setFromObject(i),c=l.max.y;r.position.set(.25,c-.14,1.75),r.lookAt(0,c-.19,0);let h=cn.shadowMap.autoUpdate;cn.shadowMap.autoUpdate=!1,cn.setRenderTarget(s),cn.render(t,r);let f=new Uint8Array(e*e*4);cn.readRenderTargetPixels(s,0,0,e,e,f),cn.setRenderTarget(o),cn.shadowMap.autoUpdate=h,s.dispose();let d=document.createElement("canvas");d.width=d.height=e;let p=d.getContext("2d"),v=p.createImageData(e,e);for(let y=0;y<e;y++)for(let m=0;m<e;m++){let g=((e-1-y)*e+m)*4,_=(y*e+m)*4;for(let T=0;T<3;T++){let S=f[g+T]/255;v.data[_+T]=255*(S<=.0031308?S*12.92:1.055*S**(1/2.4)-.055)}v.data[_+3]=255}return p.putImageData(v,0,0),t0[n.nom]=d.toDataURL()}function jt(){if(!Ue.open)return;let n=le("phoneScreen"),e=n.querySelector(".liste,.acc,.staff,.wave")?.scrollTop||0,t=Ui.length,i=`<div class="pbar"><span>${P0()}</span><span>${vs}</span><span class="sig">${xw}</span></div>`,s=f=>`<div class="phead"><button class="back" data-go="home" aria-label="Retour">\u2039</button><b>${f}</b><span class="cash">${yt(Ue.app==="shop"?u.epargne:u.money)}</span></div>`,r="";if(n.classList.toggle("accueil",Ue.app==="home"),Ue.app==="home")r=`<div class="home"><div class="hh"><b>${P0()}</b><span>${vw[(u.day-1)%7]}, jour ${u.day}<br>${V0()}, niveau ${u.level}</span></div>
      <div class="apps">${mw.map(f=>`<button class="app" data-go="${f.id}"><span class="ico">${gw(f)}${f.id==="wave"&&t?`<i class="badge">${t}</i>`:""}</span>${f.name}</button>`).join("")}</div></div>`;else if(Ue.app==="market"){let f=kn.reduce((p,v)=>p+At[v.name]*v.price,0),d=kn.filter(p=>At[p.name]).length;r=s("March\xE9")+`<div class="outils"><span>Panier : <b>${d?`${d} article${d>1?"s":""}, ${yt(f)}`:"touche \xAB Ajouter \xBB"}</b></span>${d?'<button class="vb red" data-vide>Vider</button>':""}<button class="buy r" data-buy ${!d||f>u.money||rr>0?"disabled":""}>${rr>0?"Livraison en route":f>u.money?"Caisse trop juste":"Commander"}</button></div>
      <div class="liste">${kn.map(p=>`<div class="art"><img src="assets/market/${p.img}.webp" alt=""><div><h4>${p.label}</h4><p>${p.sub} \xB7 en stock : ${Ew(p.name)}</p><div class="px">${yt(p.price)} / ${p.unit}</div></div>
        <div class="dr"><span class="qty"><button data-m="${p.name}">\u2212</button><b>${Ji[p.name]} ${p.unit}</b><button data-p="${p.name}">+</button></span><button class="add" data-add="${p.name}"${At[p.name]>=p.max?" disabled":""}>${At[p.name]>=p.max?`${+At[p.name].toFixed(2)} : pour 2 jours`:At[p.name]?`Panier : ${+At[p.name].toFixed(2)}`:`Ajouter ${yt(Ji[p.name]*p.price)}`}</button></div></div>`).join("")}</div>`}else if(Ue.app==="wave")r=s("Wave")+`<div class="wave"><div class="wbal">Re\xE7u aujourd'hui<b>${yt(u.waveIn)}</b></div>
      ${Ui.length?'<div class="wsub">Ils disent avoir pay\xE9</div>':""}
      ${Ui.map((f,d)=>`<div class="wrow pend"><span>${f.from}<br><small>${yt(f.amount)} \xB7 ${f.arrived?"re\xE7u":"rien re\xE7u pour l'instant"}</small></span>
        <span>${f.arrived?"":`<button class="red" data-claim="${d}">R\xE9clamer</button>`}<button data-ok="${d}">Laisser partir</button></span></div>`).join("")}
      <div class="wsub">Transactions</div>
      ${u.waveLog.length?u.waveLog.slice(-8).reverse().map(f=>`<div class="wrow"><span>${f.from}<br><small>${f.time}</small></span><b class="in">+${yt(f.amount)}</b></div>`).join(""):`<div class="empty">Aucun paiement pour l'instant.</div>`}</div>`;else if(Ue.app==="accounts"){let f=cw(),d=u.recette-f,p=u.dayStarted&&!u.open&&Mt.length===0,v=Math.max(0,d),y=Ld(),m=Math.round(v*Ue.ep/100/25)*25,g=Math.round(v*Ue.pay/100/25)*25,_=(T,S,C="")=>`<div class="row ${C}"><span>${T}</span><b>${S}</b></div>`;r=s(`Comptes du jour ${u.day}`)+`<div class="acc"><div class="col">${_("Recette",yt(u.recette),"big")}${_(`${qv("billets")}Esp\xE8ces`,yt(u.cash))}${_('<img src="assets/ui/mobilemoney.webp" alt="">Wave',yt(u.waveIn))}
      ${u.lostWave?_("Wave jamais re\xE7us",`\u2212${yt(u.lostWave)}`,"neg"):""}${u.stolenFish?_("Poisson pay\xE9 moins cher",`\u2212${yt(u.stolenFish)}`,"neg"):""}${u.stolenCubes?_("Cubes vol\xE9s",`\u2212${yt(u.stolenCubes)}`,"neg"):""}
      ${_("Clients servis",u.served)}${_("Partis f\xE2ch\xE9s",u.angry,u.angry?"neg":"")}${u.complaints?_("Plaintes",u.complaints):""}${u.caught?_("Malins attrap\xE9s",u.caught):""}${_("Salaires",`\u2212${yt(f)}`)}${_("B\xE9n\xE9fice",yt(d),`big ${d<0?"neg":""}`)}</div>
      <div class="col"><div class="sub">Objectif du niveau ${u.level} ${b_()?"atteint":""}</div>${_("Clients servis",`${u.served} / ${y.served}`,u.served>=y.served?"":"neg")}${_("Recette",`${yt(u.recette)} / ${yt(y.recette)}`,u.recette>=y.recette?"":"neg")}${_("F\xE2ch\xE9s au maximum",`${u.angry} / ${y.angry}`,u.angry<=y.angry?"":"neg")}
      ${p?`<label>J'\xE9pargne ${Ue.ep} % <b>${yt(m)}</b><input id="rEp" type="range" min="0" max="100" step="10" value="${Ue.ep}"></label>
        <label>Je me paie ${Ue.pay} % <b>${yt(g)}</b><input id="rPay" type="range" min="0" max="100" step="10" value="${Ue.pay}"></label>
        ${_("\xC9pargne en tout",yt(u.epargne+m))}${_("Caisse demain matin",yt(u.money-f-m-g),"big")}
        <button class="sleep" data-sleep ${Ue.ep+Ue.pay>100||u.money-f-m-g<0?"disabled":""}>Aller dormir</button>`:`${_(`${qv("portemonnaie")}\xC9pargne`,yt(u.epargne))}${_("Ma poche",yt(u.poche))}
        <div class="hint">${u.open?"Ferme la boutique et sers les derniers clients pour faire les comptes.":u.dayStarted?"Il reste des clients \xE0 servir.":"Ouvre la boutique pour commencer la journ\xE9e."}</div>`}</div></div>`,Ue.salary=f,Ue.epAmt=m,Ue.payAmt=g}else if(Ue.app==="staff"){let f=_t,d=p=>`<span class="jauge">${[1,2,3,4].map(v=>`<i class="${v<=p?"on":""}"></i>`).join("")}</span>`;r=s("\xC9quipe")+`<div class="staff">${f?`<div class="emp"><img class="vide" src="${I0(jn.apprenti)}" alt=""><div><b>${f.name}</b>, d\xE9coupe et friture<br>Vitesse ${d(f.speed)}<br><small>${yt(400+f.speed*200)} par jour</small></div>
      <div class="bt"><button data-train ${f.speed>=4||u.money<Qp(f)?"disabled":""}>${f.speed>=4?"Au maximum":`Former, ${yt(Qp(f))}`}</button><button class="red" data-fire>Virer</button></div></div>`:`<div class="empty">Personne \xE0 la friture.${Zi?" Un jeune attend devant pour demander du travail.":""}</div>`}
      ${Object.entries(Pl).map(([p,v])=>{let y=u.emp[p],m=u.level<Vv;return`<div class="emp"><img class="vide" src="${I0(v.who())}" alt=""><div><b>${y?y.name:v.titre}</b>${y?`, ${v.titre.toLowerCase()}`:""}<br>${v.fait}<br><small>${yt(ry)} par jour</small></div>
        <div class="bt">${y?`<button class="red" data-vire="${p}">Virer</button>`:`<button data-engage="${p}" ${m||u.money<v.prime?"disabled":""}>${m?`Au niveau ${Vv}`:`Engager, ${yt(v.prime)}`}</button>`}</div></div>`}).join("")}</div>`}else Ue.app==="settings"?r=s("R\xE9glages")+`<div class="acc"><div class="col">
      <label class="tog"><span>Sons</span><input type="checkbox" data-aud="sfx" ${he.on.sfx?"checked":""}></label>
      <label class="tog"><span>Musique</span><input type="checkbox" data-aud="music" ${he.on.music?"checked":""}></label>
      ${kp()?`<button class="sleep" data-plein>${Dh()?"Quitter le plein \xE9cran":"Plein \xE9cran"}</button>`:""}
      <button class="sleep" data-tuto>Revoir le tutoriel</button></div>
      <div class="col"><div class="hint">La partie se sauvegarde chaque soir, quand tu vas dormir.</div>
      <button class="sleep red" data-reset>Effacer la partie et recommencer</button></div></div>`:Ue.app==="stock"?r=s("Stock")+Tw():Ue.app==="shop"&&(r=s("Boutique")+ww());n.innerHTML=i+r;{let f=n.querySelector(".liste,.acc,.staff,.wave");f&&Ue.vu===Ue.app&&(f.scrollTop=e),Ue.vu=Ue.app}n.querySelectorAll("[data-go]").forEach(f=>{f.onclick=()=>{Ue.app=f.dataset.go,Ue.app==="stock"&&(u.tut.stock=1),jt()}}),n.querySelectorAll("[data-m]").forEach(f=>{f.onclick=()=>{{let d=kn.find(p=>p.name===f.dataset.m);Ji[d.name]=Math.max(d.step,Ji[d.name]-d.step)}jt()}}),n.querySelectorAll("[data-p]").forEach(f=>{f.onclick=()=>{{let d=kn.find(p=>p.name===f.dataset.p);Ji[d.name]=Math.min(d.max,Ji[d.name]+d.step)}jt()}}),n.querySelectorAll("[data-add]").forEach(f=>{f.onclick=()=>{let d=kn.find(v=>v.name===f.dataset.add),p=At[d.name]+Ji[d.name];At[d.name]=Math.min(d.max,p),jt()}}),n.querySelectorAll("[data-filtre]").forEach(f=>{f.onclick=()=>{Ue.filtre=f.dataset.filtre,Ue.vu="",jt()}});{let f=n.querySelector("[data-vide]");f&&(f.onclick=()=>{kn.forEach(d=>{At[d.name]=0}),jt()})}let a=n.querySelector("[data-buy]");a&&(a.onclick=_w),n.querySelector("[data-plein]")?.addEventListener("click",async()=>{Dh()?await Mv():await Hp(),jt()}),n.querySelectorAll("[data-ok]").forEach(f=>{f.onclick=()=>Pw(+f.dataset.ok)}),n.querySelectorAll("[data-claim]").forEach(f=>{f.onclick=()=>Iw(+f.dataset.claim)}),le("rEp")&&(le("rEp").oninput=f=>{Ue.ep=+f.target.value,jt()},le("rPay").oninput=f=>{Ue.pay=+f.target.value,jt()}),n.querySelectorAll("[data-aud]").forEach(f=>{f.onchange=()=>Ty(f.dataset.aud,f.checked)}),n.querySelector("[data-tuto]")?.addEventListener("click",()=>{cr(),xm()});let o=n.querySelector("[data-reset]");o&&(o.onclick=()=>{if(!o.dataset.sure){o.dataset.sure=1,o.textContent="Appuie encore pour tout effacer";return}localStorage.removeItem(yd),location.reload()}),n.querySelectorAll("[data-shop]").forEach(f=>{f.onclick=()=>hy(f.dataset.shop)});let l=n.querySelector("[data-sleep]");l&&(l.onclick=Dw);let c=n.querySelector("[data-train]");c&&(c.onclick=()=>{u.money-=Qp(_t),_t.speed++,Pt(),oe(`${_t.name} : \xAB ${_e("APPRENTI_FORME")} \xBB \u{1F4AA}`),jt()}),n.querySelectorAll("[data-engage]").forEach(f=>{f.onclick=()=>{let d=f.dataset.engage;u.money-=Pl[d].prime,im(d),oe(`${u.emp[d].name} : \xAB ${_e(d==="plonge"?"PLONGEUSE_EMBAUCHE":"SALLE_EMBAUCHE")} \xBB`,3),Pt(),jt()}}),n.querySelectorAll("[data-vire]").forEach(f=>{f.onclick=()=>{let d=u.emp[f.dataset.vire].name;ay(f.dataset.vire),oe(`${d} : \xAB ${_e("APPRENTI_VIRE")} \xBB`),jt()}});let h=n.querySelector("[data-fire]");h&&(h.onclick=()=>{sy(_t),jt()})}Ue.ep=20;Ue.pay=20;function _w(){let n=kn.reduce((e,t)=>e+At[t.name]*t.price,0);u.money-=n,ed=[];for(let e of kn){if(At[e.name]&&e.name==="\u0152ufs")u.eggs=(u.eggs||0)+15*At[e.name];else if(At[e.name]&&e.name==="Eau")u.waterSachets+=20*At[e.name];else if(At[e.name]&&e.name==="Bidons")u.bottles+=12*At[e.name];else if(At[e.name]&&e.name==="Cubes")u.cubes+=20*At[e.name];else if(At[e.name]&&e.name==="Mayo")u.mayoSachets+=10*At[e.name];else if(At[e.name]&&e.name==="Gaz")u.gas=Math.min(2*Gl,u.gas+Gl*At[e.name]);else if(e.name==="Thon")for(let t=0;t<At.Thon;t++)ed.push({name:"Thon",qty:Kl.Thon});else At[e.name]&&ed.push({name:e.name,qty:At[e.name]});At[e.name]=0}rr=20,Ut(),Pt(),jt(),oe("Commande pay\xE9e \u2714 Le pousse-pousse arrive \u{1F6FA}")}var er=null,wl=null,Il=null,Wh=0;function uy(n){let e=wl.getContext("2d");e.fillStyle="#2f8f3a",e.fillRect(0,0,256,144),e.strokeStyle="#e8f5e8",e.lineWidth=2,e.strokeRect(8,8,240,128),e.beginPath(),e.moveTo(128,8),e.lineTo(128,136),e.stroke(),e.beginPath(),e.arc(128,72,18,0,Math.PI*2),e.stroke();for(let t=0;t<10;t++){let i=128+Math.sin(n*.7+t*1.7)*100,s=72+Math.cos(n*.9+t*2.3)*50;e.fillStyle=t<5?"#f28a2f":"#ffffff",e.fillRect(i-3,s-4,6,8)}e.fillStyle="#fff",e.beginPath(),e.arc(128+Math.sin(n*1.3)*90,72+Math.sin(n*1.7)*45,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(6,6,74,16),e.fillStyle="#fff",e.font="bold 12px sans-serif",e.fillText("CIV 1 - 0 ",10,18),Il.needsUpdate=!0}var yw=n=>Re({color:16777215,roughness:n?.5:.16,metalness:.02},`vec2 q = vB.xy / 0.40, i = floor(q), f = fract(q) - 0.5; float d = abs(f.x) + abs(f.y), r = length(f), m = mod(i.x + i.y, 2.0);
  vec3 c = ${n?"mix(vec3(0.33,0.34,0.35), vec3(0.43,0.44,0.45), m)":"mix(vec3(0.86,0.83,0.76), vec3(0.80,0.77,0.69), m)"};
  ${n?"c *= 0.92 + 0.1*step(0.5, fract((f.x+f.y)*9.0));":"if (abs(d-0.36) < 0.025 || abs(r-0.13) < 0.018) c = vec3(0.09,0.26,0.36); if (r < 0.06) c = vec3(0.70,0.33,0.07); if (d > 0.80) c = vec3(0.09,0.26,0.36);"}
  c *= 0.95 + 0.07*nn(vec3(vB.xy*5.0,1.0)); if (max(abs(f.x),abs(f.y)) > 0.488) c = vec3(0.42,0.40,0.36); diffuseColor.rgb = c;`),bw=new Fe({color:12574952,transparent:!0,opacity:.17,roughness:.03,metalness:.35,side:vt,depthWrite:!1}),qh=new Fe({color:12896717,roughness:.35,metalness:.5});function Mw(){let n=(a,o,l,c,h=2.75,f=0)=>{let d=new Ve;d.position.set(a,f,o),d.rotation.y=c,d.add(rt("Chassis",[l,h,.07,0],qh));let p=new re(new ct(l-.06,h-.08,.012).translate(0,h/2,0),bw);return d.add(p),Y.add(d),d},e=st/2,t=[-3.5,-2.45,-1.4,-.35,.7],i=[.7,2.45];for(let a=0;a<4;a++)n((t[a]+t[a+1])/2,e,t[a+1]-t[a],0);n(2.975,e,1.05,0),Hn.push({x0:-3.5,x1:i[0],z0:e-.04,z1:e+.04},{x0:i[1],x1:3.5,z0:e-.04,z1:e+.04}),n(i[0],e+.42,.86,Math.PI/2,2.2),n(i[1],e+.42,.86,Math.PI/2,2.2);for(let a of[-1,1])for(let o of[0,1])n(a*Dt/2,un+.525+o*1.05,1.05,Math.PI/2,2.37,.38);ze(Dt+.14,.12,.12,qh,0,2.75,e);for(let a of[-1,1])ze(.12,.12,e-un,qh,a*Dt/2,2.75,(e+un)/2);let s=new re(new Fn(Dt+.2,e-un+.35).rotateX(-Math.PI/2+.03),new Fe({color:13625066,transparent:!0,opacity:.38,roughness:.3,side:vt}));s.position.set(0,2.92,(e+un)/2),Y.add(s);for(let a=-3;a<=3;a+=1.5)ze(.05,.06,e-un,qh,a,2.84,(e+un)/2);let r=et(14864290,.8);ze(Dt,.32,.1,r,0,bi-.02,-st/2);for(let a of[-1,1])ze(.1,.26,Md,r,a*Dt/2,bi-.02,Sd);c_()}var sm=new Ph(Y,bi),Fr={scene:Y,box:ze,cyl:tn,label:Nl,mat:et,solids:Hn,CT:ce,TOP:Nt,W:Dt,D:st,COV:un,WALL_H:bi,tables:li,carafes:lr,state:u,toileCiree:jT,devantComptoir:ZT,washBasin:g_,rinseBasin:x_,savon:Pd,bins:Ms,murets:r_,poteaux:a_,tableEau:m_,lumieres:sm};function rm(n){if(u.up[n]=!0,pv(n,Fr),n==="porcelaine"&&(Sn=Math.min(h0,Sn+4),Ut()),n==="evier"&&([Mn,Qi].forEach(e=>{e.userData.eau.sale.value=0}),ue.push({obj:Fr.evier,label:()=>`Poser \xE0 tremper (${u.carrying.userData.pile})`,action:()=>{let e=Jn();Od(e.userData.pile)},canUse:()=>u.carrying?.userData.kind==="dirty"},{obj:Fr.evier,label:()=>`Laver la vaisselle (${u.trempe})`,action:()=>{oo.visible=!1,_s.start()},canUse:()=>!u.carrying&&u.trempe>0})),n==="assiettes"&&(Sn=Math.min(h0,Sn+4),Ut()),n==="peinture"&&s_.forEach(e=>{e.material=$T}),n==="carreaux"&&WT.forEach((e,t)=>{e.material=yw(t===1)}),n==="vitres"&&(Op(Fr),Mw()),n==="ventilo"){er=new Ve;let e=new re(new rn(.02,.02,.5,8),et(14540253));e.position.y=-.25,er.add(e);let t=new Ve;t.position.y=-.5,er.add(t);for(let i=0;i<4;i++){let s=rt("Pale",[.56,.04,.13,-.02],et(16118506,.5));s.position.x=.3;let r=new Ve;r.rotation.y=i*Math.PI/2,r.add(s),t.add(r)}er.userData.hub=t,er.position.set(0,bi,-2.6),Y.add(er)}if(n==="tele"){{let t=rt("Tele",[.98,.6,.06,0],pn(789775,.25));t.position.set(-.1,1.74,-st/2+.12),Y.add(t)}wl=document.createElement("canvas"),wl.width=256,wl.height=144,Il=new Yn(wl),Il.colorSpace=Gt;let e=new re(new Fn(.86,.49),new Ci({map:Il}));e.position.set(-.1,2.05,-st/2+.158),Y.add(e),uy(0)}if(n==="glaciere"&&(Us.visible=z0.visible=!0,Hn.push({x0:Us.position.x-.225,x1:Us.position.x+.225,z0:Us.position.z-.17,z1:Us.position.z+.17}),u.waterSachets=20,kn.find(e=>e.name==="Eau")||(kn.push({name:"Eau",label:"Eau en sachet",sub:"Paquet de 20 sachets",img:"eau",price:500,unit:"paquet",step:1,max:3}),Ji.Eau=1,At.Eau=0)),n==="bidons"){let e=new Ve;Y.add(e);for(let t=0;t<6;t++){let i=rt("Bouteille",[.068,.2,.068,0],gl),s=rt("Bouteille",[.03,.026,.03,0],pn(2060213,.4));i.position.set(ce.x+1.92+t%3*.12,.45,ce.z+.09+Math.floor(t/3)*.11),s.position.copy(i.position).add(new I(0,.186,0)),e.add(i,s)}ue.push({obj:e,label:()=>`Bidon d'eau +1 (${u.bottles})`,action:()=>{u.bottles--,u.carrying.userData.bottle=(u.carrying.userData.bottle||0)+1,Mi(u.carrying)},canUse:()=>u.carrying&&(u.carrying.userData.kind==="plate"||u.carrying.userData.kind==="sachet")&&u.bottles>0&&(u.carrying.userData.bottle||0)<2}),u.bottles=12,kn.find(t=>t.name==="Bidons")||(kn.push({name:"Bidons",label:"Bidons d'eau",sub:"Pack de 12",img:"bidon",price:900,unit:"pack",step:1,max:2}),Ji.Bidons=1,At.Bidons=0)}if(n==="distrib"){let e=Ze(ze(.33,.98,.32,pn(15659248,.3),-3.24,0,-2.3,{solid:!0}),"Fontaine");e.rotation.y=Math.PI/2;{let t=rt("Bonbonne",[.27,.4,.27,0],new Fe({color:5940956,transparent:!0,opacity:.55,roughness:.08}));t.rotation.x=Math.PI,t.position.set(-3.24,1.36,-2.3),Y.add(t)}ue.push({obj:e,label:()=>"Remplir la carafe (eau fra\xEEche)",action:()=>{u.carrying.userData.level=1,ic(u.carrying),oe("Carafe pleine d'eau fra\xEEche \u2744\uFE0F\u{1F4A7}")},canUse:()=>u.carrying&&u.carrying.userData.kind==="carafe"&&u.carrying.userData.level<.99})}if(n==="congel"){{let e=ze(.98,.89,.63,et(15856886,.3),-1.9,0,3.55,{solid:!0});Ze(e,"Congel"),e.rotation.y=Math.PI}ze(.06,.06,.01,2273354,-1.55,.7,3.245)}if(n==="clim"&&Ze(ze(.95,.31,.24,et(16250869,.35),1.4,2,-st/2+.19),"Clim"),n==="table3"){let e=li[2];e.enabled=!0,e.parts.forEach(t=>{t.visible=!0}),Hn.push({x0:e.x-.6,x1:e.x+.6,z0:-3.15,z1:-2.45},{x0:e.x-.6,x1:e.x+.6,z0:-2.29,z1:-2.01},{x0:e.x-.6,x1:e.x+.6,z0:-3.64,z1:-3.36})}if(n==="tables"&&li.forEach(e=>{e.mesh.material=et(3112912,.4),e.parts[1].material=e.parts[2].material=et(15263976,.4)}),n==="lavabo"&&(Ze(ze(.2,.8,.2,et(16053488,.2),-1,0,3.6,{solid:!0}),"Lavabo_Pied"),Ze(tn(.25,.18,.15,new Fe({color:16316660,roughness:.15,side:vt}),-1,.78,3.6),"Lavabo"),ze(.05,.25,.05,11579568,-1,.94,3.42)),n==="machine"){let e=rt("Machine",[.34,.3,.25,0],Ch);e.position.set(-2.93,.85,2.7),e.rotation.y=.35,Y.add(e),L0=e}if(n==="oeufs"){ze(.45,.85,.45,9067058,ce.x+2.05,0,ce.z-.55,{solid:!0}),$v=tn(.17,.13,.1,16118506,ce.x+2.05,.85,ce.z-.55);for(let e=0;e<6;e++){let t=new re(new Wi(.035,10,8),et(15983555));t.scale.y=1.3,t.position.set(ce.x+2+e%3*.05,.98,ce.z-.59+Math.floor(e/3)*.07),Y.add(t)}u.eggs=15,ue.push({obj:$v,label:()=>`\u0152uf +1 (${u.eggs} restants)`,action:()=>{u.eggs--,u.carrying.userData.egg=(u.carrying.userData.egg||0)+1,Mi(u.carrying)},canUse:()=>Qn()&&u.eggs>0&&(u.carrying.userData.egg||0)<2}),kn.find(e=>e.name==="\u0152ufs")||(kn.push({name:"\u0152ufs",label:"\u0152ufs",sub:"Demi-plaquette de 15",img:"oeufs",price:1200,unit:"plaq.",step:1,max:2}),Ji.\u0152ufs=1,At.\u0152ufs=0)}if(n==="enseigne"){let e=Br=Nl(id(vs),3.2,.9,0,jl,Yl+.015,0,l_);e.material.emissive=new Ae(16774368),e.material.emissiveIntensity=.55,e.material.emissiveMap=e.material.map,c_()}}var $v=null,L0=null;function Sw(n){if(er&&(er.userData.hub.rotation.y+=n*9),Fr.enceinte&&u.open){let e=1+Math.max(0,Math.sin(performance.now()/1e3*11.5))*.03;Fr.enceinte.scale.setScalar(e)}Il&&(Wh+=n,Math.floor(Wh*12)!==Math.floor((Wh-n)*12)&&uy(Wh))}function hy(n){let e=Va.find(t=>t.id===n);if(!(u.up[n]||u.epargne<e.price||e.needs&&!u.up[e.needs]||u.level<(e.lvl||1))){u.epargne-=e.price,rm(n),tt("level"),oe(`\u{1F6E0}\uFE0F ${e.name} : ${_e("AMELIORATION")}`,3);{let t=Fr[n];t?.isObject3D&&C0.setFromObject(t).getSize(J2).length()<3.2&&!C0.isEmpty()&&Tl.push({o:t,t:0})}Pt(),jt()}}function Ew(n){return{Eau:`${u.waterSachets} sachets`,Bidons:`${u.bottles} bidons`,\u0152ufs:`${u.eggs||0} \u0153ufs`,Cubes:`${u.cubes} cubes`,Mayo:`${u.mayoSachets} sachets`,Gaz:`${Math.round(u.gas/Gl*100)} % bouteille`,Thon:Ql("Thon",Qa("Thon"))}[n]??`${+Qa(n).toFixed(2)} ${Dd[n]||"kg"}`}function Qa(n){if(n in u.kg)return u.kg[n];let e=Kl,t=0,i=0;for(let s of Object.values(Gn))for(let r of s.items)r&&r.userData.name===n&&(t+=r.userData.qty||e[n],i++);return t+=Math.max(0,(u.stock[n]||0)-i)*e[n],t}function qa(n){let e=Math.max(12,u.hier||20),t={Thon:(Qa("Thon")*kl+wn+mn.length+on.reduce((i,s)=>i+s.length,0))/e,Atti\u00E9k\u00E9:u.kg.Atti\u00E9k\u00E9/(e*dd*2.4),Huile:(u.kg.Huile+u.potOil)/(e*(Cl/2+R0)),Gaz:u.gas/(e*ja/2),Cubes:u.cubes/(e*.45),Mayo:u.mayoSachets/(e*.25)}[n]??(u.garnis+u.kg[n]/Hl[n])/(e*.75);return t<.35?'<i class="mal">\xE0 racheter</i>':t<.8?"<i>pas toute la journ\xE9e</i>":t<1.6?"<i>1 jour</i>":"<i>2 jours</i>"}function Tw(){let n=(i,s,r,a)=>`<div class="row${a?" neg":""}"><span><img src="assets/${i}.webp" alt="">${s}</span><b>${r}</b></div>`,e=Qa("Thon"),t=(i,s,r)=>n(`market/${r}`,i,`${qa(i)}${+Qa(i).toFixed(2)} kg`,Qa(i)<s);return`<div class="acc"><div class="col"><div class="sub">R\xE9serve</div>
    ${n("market/thon","Thon",`${qa("Thon")}${e||!wn?Ql("Thon",e):""}${wn?`${e?", ":""}${wn} morceaux`:""}`,e===0&&wn===0)}${t("Atti\xE9k\xE9",.5,"attieke")}${t("Oignons",.2,"oignon")}${t("Tomates",.2,"tomate")}${t("Piment",.05,"piment")}
    ${n("market/huile","Huile",`${qa("Huile")}${+u.kg.Huile.toFixed(1)} L, faitout ${Math.round(u.potOil/Hr*100)} %`,u.kg.Huile<.3)}${n("market/gaz","Gaz",`${qa("Gaz")}${Math.round(u.gas/Gl*100)} %`,u.gas<1)}
    ${n("ui/cube_box","Cubes",`${qa("Cubes")}${u.cubes}`,u.cubes<4)}${n("ui/mayo_pile","Mayonnaise",`${qa("Mayo")}${u.mayoSachets}`,u.mayoSachets<3)}
    ${u.up.glaciere?n("market/eau","Sachets d'eau",u.waterSachets,u.waterSachets<5):""}${u.up.bidons?n("market/bidon","Bidons d'eau",u.bottles,u.bottles<3):""}${u.up.oeufs?n("market/oeufs","\u0152ufs bouillis",u.eggs||0,(u.eggs||0)<5):""}
    </div><div class="col"><div class="sub">Au comptoir</div>
    ${ri.map((i,s)=>n("ui/fish",`Bac de ${i} F`,`${on[s].length} morceaux`,on[s].length===0)).join("")}
    ${n("ui/fish","Dans la passoire",`${mn.length} morceaux`)}${n("market/oignon","Bol oignon-tomate",`${u.garnis} parts`,u.garnis<2)}
    ${n("shop/assiettes","Assiettes propres",`${Sn} / ${d0()}`,Sn<2)}${n("market/savon","Vaisselle \xE0 laver",u.trempe,u.trempe>5)}
    ${n("market/balai","Poubelle",`${u.ordures*10} %`,u.ordures>=8)}${n("market/seau","Barriques d'eau",to.map(i=>`${Math.round(i.userData.level*100)} %`).join(" et "),to.some(i=>i.userData.level<.2))}</div></div>`}function ww(){let n=Ue.filtre||"dispo",e=Object.keys(u.up).length,t=s=>u.level<s.lvl||s.needs&&!u.up[s.needs],i=Va.filter(s=>n==="pose"?u.up[s.id]:n==="bientot"?!u.up[s.id]&&t(s):!u.up[s.id]&&!t(s));return`<div class="outils"><div class="filtres">${[["dispo","\xC0 acheter"],["bientot","Plus tard"],["pose","Install\xE9"]].map(([s,r])=>`<button class="${n===s?"on":""}" data-filtre="${s}">${r}</button>`).join("")}</div><span class="r">Pay\xE9 avec l'\xE9pargne \xB7 <b>${e}/${Va.length}</b></span></div>
    <div class="liste">${i.map(s=>`<div class="art ${n==="bientot"?"ferme":""}"><img src="assets/shop/${s.id}.webp" alt=""><div><h4>${s.name}</h4><p>${s.desc}</p><div class="px">${yt(s.price)}</div></div>
      <div class="dr">${u.up[s.id]?'<span class="fait">Install\xE9</span>':u.level<s.lvl?`<span class="ver">Niveau ${s.lvl}</span>`:t(s)?`<span class="ver">Apr\xE8s :<br>${Va.find(r=>r.id===s.needs).name}</span>`:`<button class="add" data-shop="${s.id}" ${u.epargne<s.price?"disabled":""}>${u.epargne<s.price?`Manque ${yt(s.price-u.epargne)}`:"Acheter"}</button>`}</div></div>`).join("")||`<div class="art"><i></i><div><h4>${n==="pose"?"Rien d'install\xE9 pour l'instant":"Tout est achet\xE9 \xE0 ce niveau"}</h4><p>${n==="pose"?"Mets de l'argent dans l'\xE9pargne le soir, puis ach\xE8te ici.":"De nouveaux articles arrivent au prochain niveau."}</p></div></div>`}</div>`}function Aw(n,e,t){n.mode="wavePay",n.waitPlate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0);let i=Math.random()<.2,s={c:n,amount:n.order.total,from:Jt(uw),arriveIn:i?1/0:2+Math.random()*6,arrived:!1,cheat:i,reply:t};Ui.push(s),n.bubble.innerHTML=`<div class="ord"><span class="wv">Wave</span><b>${yt(s.amount)}</b></div><div class="pat"><i></i></div>`,Wt(n.body,_e("WAVE_ENVOIE",{prix:s.amount}),3),jt()}function Rw(n){for(let e of Ui)e.arrived||(e.arriveIn-=n,e.arriveIn<=0&&(e.arrived=!0,u.waveIn+=e.amount,u.money+=e.amount,u.recette+=e.amount,u.waveLog.push({from:e.from,amount:e.amount,time:P0()}),oe(`\u{1F4F2} Wave : +${yt(e.amount)} de ${e.from}`),tt("wave"),Pt(),jt()));rr>0&&(rr-=n,rr<=0&&(Ey(ed)==="here"&&oe("\u{1F6FA} Ta commande est sur le pousse-pousse !"),jt()))}function Cw(n){let e=Ui.splice(n,1)[0];return u.served++,e}function Pw(n){let e=Cw(n);e.arrived?oe(e.reply):(u.lostWave+=e.amount,setTimeout(()=>oe(`\u{1F98A} Le Wave de ${e.from} (${yt(e.amount)}) n'est jamais arriv\xE9\u2026 tu t'es fait avoir !`,3.5),6e3)),hd(e.c,e.c.waitPlate),jt()}function Iw(n){let e=Ui[n];if(!e.cheat){oe(`\xAB ${_e("WAVE_RESEAU_LENT")} \xBB`);return}Ui.splice(n,1),Math.random()<.6?(u.money+=e.amount,u.recette+=e.amount,u.cash+=e.amount,u.served++,oe(`\xAB ${_e("WAVE_PRIS_LA_MAIN")} \xBB +${yt(e.amount)} en esp\xE8ces \u{1F605}`,3),hd(e.c,e.c.waitPlate)):(u.lostWave+=e.amount,oe(`${_e("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),hd(e.c,e.c.waitPlate)),Pt(),jt()}var D0=!1;function Lw(n){Rw(n),u.dayStarted&&!u.open&&Mt.length===0&&!D0&&(D0=!0,oe("\u{1F319} Journ\xE9e finie ! Sors ton t\xE9l\xE9phone \u2192 Comptes \u{1F4CA}",4),Ue.open&&Ue.app==="accounts"&&jt())}function Dw(){u.money-=Ue.salary+Ue.epAmt+Ue.payAmt,u.epargne+=Ue.epAmt,u.poche+=Ue.payAmt,u.day++,u.min=Qs,u.ticket=0,u.day<=10&&Ga(`jour-${u.day}`,`Jour ${u.day} atteint`);let n=b_();n&&(u.level++,u.epargne+=Gp(u.level)),u.hier=u.served,u.recette=0,u.served=0,u.angry=0,u.complaints=0,u.stolenFish=0,u.stolenCubes=0,u.caught=0,u.critiqueVue=!1,u.cash=0,u.waveIn=0,u.lostWave=0,u.waveLog=[],u.dayStarted=!1,D0=!1,cr(),Pt(),oi.target&&Math.random()<.6&&(oi.target=0,oi.timer=100);let e=ey();mm(),Nw(n),e&&setTimeout(()=>oe(e,4),5200),n||setTimeout(()=>oe(`${_e("OBJECTIF_RATE")}`,5),2600)}function Nw(n){let e=le("nuit");e.innerHTML=`<div><small>Jour</small><b>${u.day}</b><i>${Wa(Qs)}</i></div>`,e.classList.add("on"),le("heure").textContent=Wa(u.min),le("jourBarre").style.width="0%",se.x=1.6,se.z=3.2,se.yaw=Math.PI,se.pitch=0,setTimeout(()=>{e.classList.remove("on"),n&&Uw()},1900)}function Uw(){let n=Cv[u.level]||[],e=Va.filter(i=>i.lvl===u.level).length,t=le("fete");t.innerHTML=`<div class="fc"><div class="fn"><span>Niveau</span><b>${u.level}</b></div><div class="ft"><small>Ton nouveau titre</small><h2>${V0()}</h2><p>\xAB ${_e("NIVEAU_GAGNE")} \xBB</p>
    <div class="fl">${n.map(i=>`<div><img src="assets/${i.img}.webp" alt=""><b>${i.t}</b><small>${i.d}</small></div>`).join("")}</div>
    <div class="fb"><span>Le quartier cotise : <b>+${yt(Gp(u.level))}</b> d'\xE9pargne${e?` \xB7 ${e} article${e>1?"s":""} de plus \xE0 la Boutique`:""}</span><button data-ok>Au travail</button></div></div></div>`,t.classList.add("on"),tt("fete"),dy(),t.querySelector("[data-ok]").addEventListener("pointerdown",i=>{i.stopPropagation(),tt("tap"),t.classList.remove("on"),mm()})}function dy(n=46){let e=le("fete");for(let t=0;t<n;t++){let i=document.createElement("u");i.style.cssText=`left:${Math.random()*100}%;background:${["#e8edf0","#2f8f4e","#d8a31c","#c0392b","#2f7fb8"][t%5]};animation-delay:${Math.random()*.9}s;animation-duration:${1.9+Math.random()*1.6}s`,e.appendChild(i)}}setInterval(()=>{Ue.open&&Ue.app==="wave"&&jt()},1e3);var ci=7.4,ys=7.8,so=12.8,ro=14.6;function am(n,e,t,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Yn(r);return a.wrapS=a.wrapT=vr,a.repeat.set(i,s),a.colorSpace=Gt,a}var om=(n,e,t,i,s,r=3)=>{for(let a=0;a<i;a++)n.fillStyle=s[a%s.length],n.fillRect(Math.random()*e,Math.random()*t,r,r)},lm=am(256,256,(n,e,t)=>{n.fillStyle="#b0623a",n.fillRect(0,0,e,t),om(n,e,t,2500,["#9a5030","#c27248","#8a4a2a","#d08a5a"],3)},12,2),Bw=am(512,256,(n,e,t)=>{n.fillStyle="#4a4744",n.fillRect(0,0,e,t),om(n,e,t,6e3,["#3e3b39","#57534f","#35322f"],2);for(let i=0;i<7;i++)n.fillStyle="rgba(30,28,26,.55)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,8+Math.random()*22,5+Math.random()*12,Math.random()*3,0,7),n.fill();for(let i=0;i<5;i++)n.fillStyle="rgba(176,98,58,.5)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()<.5?6:t-6,30,10,0,0,7),n.fill();n.fillStyle="rgba(235,225,200,.75)";for(let i=10;i<e;i+=64)n.fillRect(i,t/2-3,34,6)},6,1);function kd(n,e,t,i,s,r=0){let a=new re(new Fn(n,e),t);return a.rotation.x=-Math.PI/2,a.position.set(i,r,s),a.receiveShadow=!0,Y.add(a),a}var ho=200,fy=[];function Hd(n,e,t,i){let s=n.clone();s.repeat.set(e,t),s.needsUpdate=!0;let r=new Fe({map:s,roughness:i});return fy.push(r),r}kd(ho,ci-st/2+.2,Hd(lm,30,1),0,(st/2-.2+ci)/2,-.01);kd(ho,so-ys,Hd(Bw,15,1),0,(ys+so)/2,.005);kd(ho,ro-so+1,Hd(lm,30,1),0,(so+ro+1)/2,-.01);kd(ho,st+20,Hd(lm,30,4),0,st/2-.2-(st+20)/2,-.03);ze(ho,.02,ys-ci,2762274,0,-.05,(ci+ys)/2);for(let n of[ci,ys])ze(ho,.1,.06,9077880,0,-.04,n);ze(2.2,.06,ys-ci+.1,10130570,.4,0,(ci+ys)/2);ze(1.6,.06,ys-ci+.1,10130570,-9,0,(ci+ys)/2);var Ow=hl(4160053),Fw=hl(6065978);function py(n,e,t,i,s){let r=Oa(n,{feuilles:s,tronc:qx});r.position.set(e,0,t),r.scale.setScalar(i),r.rotation.y=e*2.3,Y.add(r)}function cm(n,e,t=1){if(wt("Manguier"))return py("Manguier",n,e,t,Ow);tn(.14*t,.2*t,2.2*t,5913122,n,0,e,{solid:Math.abs(n)<8&&e<ci});let i=et(3107370,.9),s=et(4030256,.9);[[0,2.7,0,1.3],[.8,2.4,.3,.9],[-.7,2.5,-.2,1],[.2,3.3,-.4,.9],[-.3,2.3,.7,.8]].forEach(([r,a,o,l],c)=>{let h=new re(new br(l*t,1),c%2?i:s);h.position.set(n+r*t,a*t,e+o*t),h.castShadow=!0,Y.add(h)})}function um(n,e,t=1){if(wt("Badamier"))return py("Badamier",n,e,t,Fw);let i=et(8020032,.9);for(let a=0;a<7;a++){let o=new re(new rn(.11*t,.14*t,.75*t,8),i);o.position.set(n+Math.sin(a*.25)*.25*t,(.37+a*.72)*t,e),o.rotation.z=-.06*a,o.castShadow=!0,Y.add(o)}let s=new I(n+.45*t,5.2*t,e),r=new Fe({color:4164146,side:vt,roughness:.9});for(let a=0;a<8;a++){let o=new re(new Fn(.5*t,2.4*t),r);o.geometry.translate(0,1.2*t,0),o.position.copy(s),o.rotation.set(0,a/8*Math.PI*2,1.15+Math.sin(a)*.15,"YXZ"),o.castShadow=!0,Y.add(o)}}cm(-6.2,5,1.1);cm(8.5,13.8,1.3);cm(-14,14,1.2);um(8.6,6.6);um(-11,4.9,.95);um(16,6.2,1.05);var gd=[];for(let n=-84;n<=84;n+=8)gd.push(n);for(let n of gd)ze(.16,6.5,.16,6965802,n,0,ci-.25),ze(1.4,.1,.1,5913120,n,6.1,ci-.25);var zw=new yr({color:1710618});for(let n of[-.6,0,.6]){let e=[];for(let t=0;t<gd.length-1;t++)for(let i=0;i<=1;i+=.1)e.push(new I(gd[t]+i*8+n*0,6.15-Math.sin(i*Math.PI)*.45,ci-.25+n));Y.add(new Ea(new Qt().setFromPoints(e),zw))}var n0={},Xv={},hm=n=>Xv[n]||(Xv[n]=Re({color:n,roughness:.96},`float a = nn(vB*1.6), b = nn(vB*11.0), f = nn(vB*46.0), g = nn(vec3((vB.x+vB.z)*7.0, vB.y*0.45, (vB.x-vB.z)*7.0)), p = nn(vB*0.95+4.0);
  vec3 c = diffuseColor.rgb*(0.74+0.26*a+0.10*b+0.10*f); c = mix(c, vec3(0.27,0.26,0.24)*(0.75+0.4*b), 0.75*smoothstep(0.635,0.665,p+0.05*b)); c *= 1.0-0.38*smoothstep(0.52,0.80,g); c *= 1.0-0.5*smoothstep(0.012,0.0,abs(nn(vB*2.3+9.0)-0.5))*step(0.5,a); diffuseColor.rgb = c;`));function my(n,e,t={}){if(n0[n])return n0[n];let i=n0[n]=new Fe({color:e,roughness:.9,...t});return u_.load(n,s=>{s.colorSpace=Gt,i.map=s,i.color.set(16777215),i.needsUpdate=!0}),i}function sc(n,e,t,i,s,r,a,o){let l=e-n,c=l*i,h=new re(new Fn(l,c),my(r,a,{alphaTest:.5,side:vt}));h.position.set((n+e)/2,c/2,t+.01),h.receiveShadow=!0,Y.add(h);let f=o??c*.8,d=new re(new ct(l-.1,f,s),hm(a));d.position.set((n+e)/2,f/2,t-s/2),d.castShadow=d.receiveShadow=!0,Y.add(d),Hn.push({x0:n,x1:e,z0:t-s,z1:t})}sc(-8.3,-3.7,st/2,.714,.3,"assets/street/voisin_0.webp",10132104,2.5);sc(-15,-8.6,st/2-.6,.602,6,"assets/street/voisin_2.webp",13154456,2.6);sc(3.7,11.5,st/2-.4,.924,7,"assets/street/voisin_1.webp",13154456,6.6);sc(11.9,18,st/2,.775,.3,"assets/street/voisin_3.webp",15259808,2.6);for(let[n,e]of[[-8.7,-8.2],[-3.8,-3.5],[3.5,3.8],[11.4,12]])ze(e-n,2.6,.3,hm(11049604),(n+e)/2,0,st/2-.55,{solid:!0});{let n=[[4.6,.714,.3,2.5,10132104,0],[6.4,.602,6,2.6,13154456,2],[7.8,.924,7,6.6,13154456,1],[6.1,.775,.3,2.6,15259808,3]],e=(t,i,s)=>{for(;Math.abs(t)<88;){let[r,a,o,l,c,h]=n[s++%4];sc(i>0?t:t-r,i>0?t+r:t,st/2,a,o,`assets/street/voisin_${h}.webp`,c,l),t+=i*r}};e(-15,-1,2),e(18,1,1)}ze(.2,2.6,st/2-un,hm(11049604),-Dt/2-.2,0,(un+st/2)/2);{let n=am(256,256,(o,l,c)=>{o.fillStyle="#d6cbb8",o.fillRect(0,0,l,c),om(o,l,c,1800,["#cabda6","#ddd3c2","#bfb19a"],4);for(let h=0;h<3;h++)for(let f=0;f<3;f++){let d=18+f*82,p=16+h*82;o.fillStyle="#8d8069",o.fillRect(d-4,p-4,58,54),o.fillStyle="#39424a",o.fillRect(d,p,50,46),o.strokeStyle="#a89a80",o.lineWidth=3;for(let v=1;v<5;v++)o.beginPath(),o.moveTo(d+v*10,p),o.lineTo(d+v*10,p+46),o.stroke();o.fillStyle="rgba(70,55,40,.25)",o.fillRect(d+6,p+50,8,24)}}),e=[15259832,14198920,13160640,15255704,12109004,14207160].map(o=>new Ae(o)),t=[[-5,-1,4.6,3.2],[ro+3.2,1,5.6,3.2],[ro+9,1,8,4],[-11,-1,7.5,4]],i=30,s=new mi(new ct(1,1,1),new Fe({map:n,roughness:.95}),i*t.length),r=new ot,a=0;t.forEach(([o,l,c,h],f)=>{for(let d=0;d<i;d++){let p=c+(d*7+f*5)%5/4*h;r.makeScale(6.4,p,5).setPosition(-i*3.1+d*6.2+3.1,p/2-.05,o+l*2.5),s.setMatrixAt(a,r),s.setColorAt(a++,e[(d*5+f)%e.length])}}),s.frustumCulled=!1,s.receiveShadow=!0,Y.add(s)}{let e=so+.9;ze(1.1,.75,.6,9067058,-3.5,0,e),xl(Y,-3.5+.4,e,"0.62,0.08,0.06","0.82,0.78,0.68");for(let i=0;i<5;i++)tn(.09,.07,.08,[13777450,3116858,15909424][i%3],-3.5-.4+i*.2,.75,e);let t=es(jn.vendeuse);t.position.set(-3.5,0,e+.55),t.rotation.y=Math.PI,Y.add(t)}var Yv=[{w:6,h:4.2,c:14711370},{w:5,h:3.4,c:5939400},{w:7,h:5.5,c:15782e3},{w:5,h:3.6,c:8044666},{w:6,h:4,c:14196928},{w:6,h:3.4,c:15261904},{w:5,h:4.6,c:13134410},{w:7,h:3.8,c:6992040}];{let n=-88;for(let e=0;n<88;e++){let t=Yv[e%Yv.length],i=et(t.c),s=my(`assets/street/facade_${e%4}.webp`,t.c),r=new re(new ct(t.w,t.h,3),[i,i,et(9079434),i,i,s]);r.position.set(n+t.w/2,t.h/2,ro+1.5),r.receiveShadow=!0,Y.add(r);let a=ze(t.w,.06,1.2,9080724,n+t.w/2,t.h-.6,ro-.1);a.rotation.x=-.15,n+=t.w}}var td=[];function gy(n){let e=new Ve,t=(i,s,r=.32)=>{let a=new re(new rn(r,r,.22,14),et(1447446));a.rotation.x=Math.PI/2,a.position.set(i,r,s),e.add(a)};if(wt("Citadine")){let i=n==="moto"?$x(Jt([12595242,1842208,2773152])):n==="taxi"?dl("Citadine",15754266):n==="gbaka"?dl("Gbaka",15921902,Jt([2062922,14196768,2777008])):n==="suv"?dl("SUV",Jt([1382171,15330028,5922920,3804948])):dl("Citadine",Jt([15909424,3108816,13225684,9051940]));if(n==="taxi"){let s=new re(new ct(.2,.13,.5),et(16777215));s.position.set(-.4,1.57,0),i.add(s)}if(n==="moto"){let s=es(jn.motard);s.userData.sit=!0,s.position.set(-.32,.03,0),s.rotation.y=Math.PI/2,i.add(s)}return e.add(i),e.userData.roues=i.userData.roues,Y.add(e),e}if(n==="moto"){let i=new re(new ct(1.5,.35,.3),et(Jt([12595242,2236962,2773152])));i.position.y=.65,e.add(i),t(-.6,0,.3),t(.6,0,.3);let s=es(jn.motard);s.userData.sit=!0,s.scale.setScalar(.95),s.position.set(-.1,-.15,0),s.rotation.y=Math.PI/2,e.add(s)}else{let i=n==="gbaka"?4.6:3.9,s=n==="gbaka"?1.9:1.05,r={taxi:15895066,woro:Jt([3108816,3119690,15909424]),gbaka:3115594}[n],a=new re(new ct(i,s*.55,1.7),et(r,.5));a.position.y=.35+s*.27,e.add(a);let o=new re(new ct(n==="gbaka"?i*.95:i*.55,s*.45,1.6),[et(2503226,.2),et(2503226,.2),et(r,.5),et(r,.5),et(2503226,.2),et(2503226,.2)]);if(o.position.set(n==="gbaka"?0:-.15,.35+s*.77,0),e.add(o),n==="gbaka"){let l=new re(new ct(i,.18,1.72),et(15909424));l.position.y=.35+s*.5,e.add(l)}if(n==="taxi"){let l=new re(new ct(.4,.15,.25),et(16777215));l.position.set(-.15,.35+s+.08,0),e.add(l)}t(-i*.32,.8),t(i*.32,.8),t(-i*.32,-.8),t(i*.32,-.8)}return e.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),Y.add(e),e}function kw(n){let e=Jt(["taxi","taxi","woro","woro","suv","gbaka","moto","moto"]),t=gy(e),i=n<0?ys+1.4:so-1.3;t.position.set(n>0?-84:84,0,i),t.rotation.y=n>0?0:Math.PI,td.push({g:t,dir:n,lane:i,speed:(e==="moto"?9:e==="gbaka"?6:7.5)+Math.random()*2,honk:Math.random()<.25})}var i0=[1,4],ar=mv({scene:Y,state:u,player:se,solids:Hn,makeVehicle:gy,makeBody:es,mainDe:cd,parler:Wt,line:_e,vapeur:Fd,sfx:n=>tt(n),pluie:()=>oi.rain,pres:(n,e,t)=>Math.hypot(se.x-n,se.z-e)<t,affluence:()=>Vp(u.min)});[[-14,13.2],[6.5,13.2],[27,13.2],[-34,13.2]].forEach(([n,e])=>sm.lampadaire(n,e));function Hw(n){ar.update(n,performance.now()/1e3);for(let e=0;e<2;e++)i0[e]-=n*(1-.45*kh(u.min)),i0[e]<=0&&(kw(e?-1:1),i0[e]=4+Math.random()*9);for(let e of[...td]){e.g.position.x+=e.dir*e.speed*n;{let t=e.lane+(e.dir<0?ar.decale(e.g.position.x):ar.decale(e.g.position.x)*.35),i=(t-e.g.position.z)*Math.min(1,n*1.6);e.g.position.z+=i}e.g.userData.roues?.forEach(t=>{t.rotation.z-=e.speed*n/.34}),e.honk&&Math.abs(e.g.position.x)<6&&(e.honk=!1,tt("honk")),Math.abs(e.g.position.x)>85&&(Y.remove(e.g),td.splice(td.indexOf(e),1))}}var yn={clear:{top:new Ae(4163272),hor:new Ae(14475224),cloud:new Ae(16777215),sun:2.2,hemi:1.1,cover:.42},soir:{top:new Ae(4874126),hor:new Ae(15770728),cloud:new Ae(16168330)},nuit:{top:new Ae(461592),hor:new Ae(1778227),cloud:new Ae(2304570),sun:.1,hemi:.3},nuitPluie:new Ae(1317412),rain:{top:new Ae(5002847),hor:new Ae(10002854),cloud:new Ae(7239550),sun:.35,hemi:.95,cover:.95}},xy=new Pi({side:Pn,depthWrite:!1,fog:!1,uniforms:{top:{value:yn.clear.top.clone()},hor:{value:yn.clear.hor.clone()},cloud:{value:yn.clear.cloud.clone()},cover:{value:.42},nuit:{value:0},time:{value:0},sunDir:{value:xs.position.clone().normalize()},sunI:{value:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`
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
    }`}),Gd=new re(new Wi(100,24,16),xy);Gd.frustumCulled=!1;Gd.renderOrder=10;Y.add(Gd);var oi={rain:0,target:0,wet:0,timer:60+Math.random()*120,mud:0,mudTimer:5,walk:0,warned:!1};function vy(n){oi.target=n?1:0,oi.timer=n?45+Math.random()*60:120+Math.random()*180,n&&(oe(`\u{1F327}\uFE0F \xAB ${_e("PLUIE_VENDEUR")} \xBB \u{1F9F9}`,4),Mt.some(e=>e.mode==="wait")&&setTimeout(()=>Wt(Mt.find(e=>e.mode==="wait")?.body,_e("PLUIE"),3),4200))}var dm=800,_y=new Float32Array(dm*6),yy=[];for(let n=0;n<dm;n++)yy.push({x:Math.random()*24-12,y:Math.random()*9,z:Math.random()*24-12,v:9+Math.random()*4});var fm=new Qt;fm.setAttribute("position",new Vt(_y,3));var by=new yr({color:14674416,transparent:!0,opacity:0,depthWrite:!1}),$l=new zo(fm,by);$l.frustumCulled=!1;$l.visible=!1;Y.add($l);var My=new Fe({color:5063224,roughness:.06,metalness:.35,transparent:!0,opacity:0});[[-2.4,5.2,.7],[1.9,5.7,.55],[-5,6.4,.8],[5.2,5.4,.75],[-1,9.4,1.1],[4.5,11.2,1.3],[-7,10.6,1.2],[9,9.2,.9],[2.6,2.9,.35],[-1.7,3.3,.4]].forEach(([n,e,t])=>{let i=new re(new gi(t,20),My);i.rotation.x=-Math.PI/2,i.scale.y=.6,i.position.set(n,.012,e),Y.add(i)});var pm=(n,e)=>Math.abs(n)<Dt/2+.3&&e<(u.up.vitres?st/2+.05:u.up.bache?st/2+.15:un+.45)&&e>-st/2-.3,Gw=xs.color.clone(),jv=new Ae(16754533),Zv=new Ae(9414360),Vw=nd.color.clone(),Ww=new Set(["Thon","Atti\xE9k\xE9","Oignons","Tomates","Piment"]),qw=new Ae(5919048),$w=new Ae(5069356),Xw=(n,e,t)=>pm(e,t)||u.up.bache&&(t<st/2+.3||an.has(n));function xd(n){let e=n.userData.mouille;n.traverse(t=>{!t.isMesh||t.material.transparent||(t.userData.sec||(t.userData.sec=t.material,t.material=t.material.clone(),t.material.onBeforeCompile=t.userData.sec.onBeforeCompile,t.material.customProgramCacheKey=t.userData.sec.customProgramCacheKey),t.material.color.copy(t.userData.sec.color).lerp(n.userData.gate?$w:qw,n.userData.gate?.8:e*.65),t.material.roughness=t.userData.sec.roughness*(1-e*.5))})}var Yw=150,N0=.5,$h=0,s0=new I;function jw(n){if($h-=n,Vd.visible=!!u.up.bache&&oi.rain>.2&&an.size>0&&bs.state!=="away",!(oi.rain<.35))for(let e of new Set([...an,...Os,u.carrying].filter(t=>t&&Ww.has(t.userData.name)&&!t.userData.gate))){if(e.getWorldPosition(s0),Xw(e,s0.x,s0.z))continue;let t=e.userData,i=t.mouille;t.mouille=Math.min(1,i+n*oi.rain/Yw),Math.floor(i*12)!==Math.floor(t.mouille*12)&&xd(e),$h<=0&&($h=35,oe(`\u{1F327}\uFE0F ${_e("PLUIE_SACS")}`,4),tt("bad")),i<N0&&t.mouille>=N0&&($h=35,oe(`\u{1F327}\uFE0F ${t.name} : ${_e("SAC_MOUILLE")}`,4),tt("bad")),t.mouille>=1&&(t.gate=!0,xd(e),oe(`\u{1F327}\uFE0F\u{1F922} ${t.name} : ${_e("SAC_GATE")}`,4),tt("bad"))}}var ZC=new Ae;function Zw(n){let e=oi;e.timer-=n,e.timer<=0&&vy(e.target===0&&Math.random()<.6),e.rain+=Math.sign(e.target-e.rain)*Math.min(Math.abs(e.target-e.rain),n/6),e.wet=Math.max(0,Math.min(1,e.wet+(e.rain>.5?n/15:-n/60)));let t=e.rain,i=xy.uniforms;i.time.value+=n*(1+t*3);let s=kh(u.min),r=Iv(u.min);for(let c of["top","hor","cloud"])i[c].value.copy(yn.clear[c]).lerp(yn.soir[c],r).lerp(yn.rain[c],t).lerp(yn.nuit[c],s);t>0&&s>0&&i.top.value.lerp(yn.nuitPluie,t*s*.6),i.cover.value=yn.clear.cover+(yn.rain.cover-yn.clear.cover)*t,i.sunI.value=1-t,i.nuit.value=s,Sp.value=Math.max(s,t*.5);{let c=Math.max(0,Math.min(1,(u.min-360)/744)),h=Math.PI*c;xs.position.set(6+Math.cos(h)*9,3.2+Math.sin(h)*8.5,8),i.sunDir.value.set(Math.cos(h)*1.1,.1+Math.sin(h)*.95-s*.6,.75).normalize()}Y.fog.color.copy(i.hor.value),Y.background.copy(i.hor.value),Y.fog.near=26-t*14,Y.fog.far=78-t*20;let a=yn.clear.sun+(yn.rain.sun-yn.clear.sun)*t,o=yn.clear.hemi+(yn.rain.hemi-yn.clear.hemi)*t;if(xs.intensity=a*(1-.25*r)+(yn.nuit.sun-a*(1-.25*r))*s,xs.color.copy(Gw).lerp(jv,r).lerp(Zv,s),nd.intensity=o+(yn.nuit.hemi-o)*s,nd.color.copy(Vw).lerp(jv,r*.35).lerp(Zv,s*.8),sm.regler(s,t,u.open),My.opacity=e.wet*.75,jw(n),fy.forEach(c=>{c.roughness=1-e.wet*.45,c.color.setScalar(1-e.wet*.32)}),Gd.position.copy(it.position),$l.visible=t>.05,by.opacity=t*.5,$l.visible){let c=it.position.x,h=it.position.z;for(let f=0;f<dm;f++){let d=yy[f];d.y-=d.v*n,d.y<0&&(d.y=8+Math.random(),d.x=Math.random()*24-12,d.z=Math.random()*24-12);let p=c+d.x,v=h+d.z,y=pm(p,v)&&d.y<3.1?-20:d.y;_y.set([p,y,v,p+.03,y+.32,v],f*6)}fm.attributes.position.needsUpdate=!0}e.wet>.25&&(e.mudTimer-=n,e.mudTimer<=0&&(e.mudTimer=(u.up.vitres?26:u.up.bache?13:5)+Math.random()*4,Wr(-2.4+Math.random()*4.8,2+Math.random()*1.8,!0)),se.z>st/2+.3&&(e.mud=4));let l=Math.hypot(se.x-(e.px??se.x),se.z-(e.pz??se.z));e.px=se.x,e.pz=se.z,e.mud>0&&se.z<st/2&&l<1&&(e.walk+=l,e.walk>1.1&&(e.walk=0,e.mud--,Wr(se.x,se.z,!0)))}var vd=[],bs={state:"here",x:ai.x,speed:1.9,wait:0},eo=es(jn.pousseur);eo.position.set(-1.95,0,0);eo.rotation.y=Math.PI/2;yi.add(eo);var Vd=rt("Bache",[1.45,.16,1.02,0],Re({color:16777215,roughness:.4,side:vt},"diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.4*nn(vB*4.0));"));Vd.position.y=1.12;Vd.visible=!1;yi.add(Vd);function _d(n){let e=Hn.indexOf(v0);n&&e<0&&Hn.push(v0),!n&&e>=0&&Hn.splice(e,1)}function Sy(){bs.state="away",bs.x=M_,yi.visible=!1,_d(!1)}function Ey(n){return bs.state==="here"&&an.size?(Nd(n),"here"):(vd.push(n),"coming")}function Jw(n){let e=bs;if(e.state==="here")an.size?e.wait=0:(e.wait+=n,e.wait>1.5&&(e.state="leaving",e.wait=0,_d(!1),oe("\u{1F6FA} Tout est d\xE9charg\xE9, le pousse-pousse repart.")));else if(e.state==="leaving")eo.rotation.y=-Math.PI/2,e.x-=e.speed*n,e.x<M_&&Sy();else if(e.state==="away"&&vd.length){e.state="arriving",yi.visible=!0,eo.rotation.y=Math.PI/2,e.x=-16,Nd(vd.shift());for(let i of an)i.position.x+=e.x-ai.x}else if(e.state==="arriving"){let i=Math.min(ai.x,e.x+e.speed*1.6*n);if(Math.abs(se.z-ai.z)<.95&&se.x>i-2.2&&se.x<i+1.3)return;for(let s of an)s.position.x+=i-e.x;e.x=i,e.x>=ai.x&&(e.state="here",_d(!0),oe("\u{1F6FA} Le pousse-pousse a livr\xE9 dans la rue !"))}let t=e.state==="leaving"||e.state==="arriving";yi.position.x=e.x,x0.forEach(i=>{i.userData.z?i.rotation.z=-e.x/.31:i.rotation.y=-e.x/.3}),eo.userData.legs.forEach((i,s)=>{i.rotation.x=t?Math.sin(e.x*5+s*Math.PI)*.5:0})}var he={ctx:null,on:JSON.parse(localStorage.getItem("garbadrome-audio")||'{"sfx":true,"music":true}')};function Jv(){if(he.ctx){fo();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let n=he.ctx=new(window.AudioContext||window.webkitAudioContext);he.master=n.createGain(),he.master.gain.value=.9,he.master.connect(n.destination),he.sfx=n.createGain(),he.sfx.gain.value=he.on.sfx?.6:0,he.sfx.connect(he.master),he.music=n.createGain(),he.music.gain.value=he.on.music?.16:0,he.music.connect(he.master);let e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;he.noise=e;let i=(s,r,a)=>{let o=n.createBufferSource();o.buffer=e,o.loop=!0;let l=n.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=n.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(he.sfx),o.start(),{g:c,f:l}};he.fry=i("highpass",2500,.7),he.rain=i("lowpass",1400,.4),he.crowd=i("bandpass",420,1.2),Kw()}var Kv=.42;function Kw(){let n=he.piste=new Audio("assets/son/maquis.m4a");n.preload="auto",n.playsInline=!0,he.volMusique=Kv,he.ctx.createMediaElementSource(n).connect(he.music),he.music.gain.value=0,he.music.gain.linearRampToValueAtTime(he.on.music?Kv:0,he.ctx.currentTime+2),n.onended=()=>{he.souffle=!0,setTimeout(()=>{he.souffle=!1,fo()},4e3)},n.onerror=()=>{he.secours||(he.secours=!0,he.volMusique=.16,he.music.gain.cancelScheduledValues(0),he.music.gain.value=he.on.music?.16:0,Qw())}}function fo(){!he.ctx||document.hidden||(he.ctx.state!=="running"&&he.ctx.resume().catch(()=>{}),he.on.music&&!he.secours&&!he.souffle&&he.piste?.paused&&he.piste.play().catch(()=>{}))}["pointerup","touchend","click","keydown"].forEach(n=>addEventListener(n,fo,!0));function Ty(n,e){if(he.on[n]=e,localStorage.setItem("garbadrome-audio",JSON.stringify(he.on)),!he.ctx)return;let t=(n==="sfx"?he.sfx:he.music).gain;t.cancelScheduledValues(0),t.value=e?n==="sfx"?.6:he.volMusique||.16:0,n==="music"&&(e?fo():he.piste?.pause())}function Ot(n,e,t,i="sine",s=.3,r=he.sfx,a=0){let o=he.ctx,l=o.createOscillator(),c=o.createGain();l.type=i,l.frequency.setValueAtTime(n,e),a&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*a),e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(s,e+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(c),c.connect(r),l.start(e),l.stop(e+t+.05)}function vi(n,e,t,i,s=he.sfx){let r=he.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=he.noise,o.type="bandpass",o.frequency.value=t,o.Q.value=1.5,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(1e-4,n+e),a.connect(o),o.connect(l),l.connect(s),a.start(n,Math.random()),a.stop(n+e+.05)}function tt(n){if(!he.ctx||!he.on.sfx)return;let e=he.ctx.currentTime;n==="tap"&&Ot(660,e,.06,"triangle",.12),n==="pop"&&(Ot(520,e,.08,"sine",.15),Ot(780,e+.05,.08,"sine",.1)),n==="coin"&&(Ot(1320,e,.12,"triangle",.22),Ot(1760,e+.07,.22,"triangle",.2)),n==="wave"&&(Ot(880,e,.12,"sine",.22),Ot(1175,e+.1,.12,"sine",.22),Ot(1568,e+.2,.25,"sine",.2)),n==="bad"&&Ot(220,e,.25,"sawtooth",.12,he.sfx,.7),n==="level"&&[523,659,784,1047].forEach((t,i)=>Ot(t,e+i*.11,.3,"triangle",.22)),n==="step"&&vi(e,.08,1800,.25),n==="frotte"&&vi(e,.12,2600,.16),n==="balai"&&(vi(e,.22,3400,.22),vi(e+.1,.15,2200,.12)),n==="eau"&&(vi(e,.25,900,.22),Ot(420,e,.1,"sine",.06,he.sfx,1.8),Ot(620,e+.08,.09,"sine",.05,he.sfx,1.6)),n==="coupe"&&(vi(e,.04,2400,.3),Ot(190,e,.06,"triangle",.18,he.sfx,.6)),n==="hache"&&(vi(e,.06,900,.3),Ot(120,e,.1,"triangle",.25,he.sfx,.5)),n==="plouf"&&(vi(e,.55,5200,.24),vi(e,.25,1600,.16)),n==="secoue"&&[0,.13,.26,.4].forEach(t=>{vi(e+t,.07,3200,.16),Ot(1150+Math.random()*200,e+t,.06,"triangle",.05)}),n==="porte"&&(vi(e,.07,420,.4),Ot(95,e,.12,"sine",.35,he.sfx,.6)),n==="rire"&&[0,.16,.31,.45].forEach((t,i)=>Ot(300-i*22+Math.random()*40,e+t,.1,"triangle",.06,he.sfx,.85)),n==="fete"&&([523,659,784,1047,784,1047,1319].forEach((t,i)=>Ot(t,e+i*.12,.28,"triangle",.2)),[0,.12,.24,.36,.48,.6].forEach(t=>{vi(e+t,.06,5200,.16),Ot(150,e+t,.1,"sine",.3,he.sfx,.6)})),n==="honk"&&(Ot(415,e,.18,"square",.08),Ot(415,e+.25,.3,"square",.08))}function Qw(){let n=he.ctx,e=108,t=60/e/4,i=[392,440,523,587,659,784,880],s=[0,-1,2,-1,4,3,-1,2,0,-1,2,4,5,-1,4,2,3,-1,2,-1,0,2,-1,1,0,-1,-1,2,4,-1,2,-1],r=[196,0,0,196,0,0,262,0,220,0,0,220,0,0,175,0],a=0,o=n.currentTime+.1;setInterval(()=>{for(;o<n.currentTime+.25;){let l=a%16,c=he.music;(l===0||l===6||l===10)&&Ot(70,o,.25,"sine",.7,c,.5),l%2===1&&vi(o,.05,6e3,l%4===3?.35:.18,c),[0,3,6,8,11,14].includes(l)&&Ot(1250,o,.07,"square",.06,c),[4,12].includes(l)&&Ot(180,o,.18,"sine",.45,c,.7),[7,15].includes(l)&&Ot(240,o,.12,"sine",.35,c,.8),r[l]&&Ot(r[l]/2,o,t*2.5,"triangle",.35,c);let h=s[a%32];h>=0&&a%64>=16&&Ot(i[h]*2,o,.22,"sine",.12,c),a++,o+=t}},60)}function eA(){if(!he.ctx)return;let n=_t&&_t.mode==="fry"&&u.gas>=ja&&u.potOil>=Cl,e=Math.hypot(se.x+2.9,se.z-.6),t=n?Math.max(0,.5-e*.06)*(.7+Math.random()*.6):0;he.fry.g.gain.value+=(t-he.fry.g.gain.value)*.2,he.rain.g.gain.value+=(oi.rain*(pm(se.x,se.z)?.4:.28)-he.rain.g.gain.value)*.05;let i=Mt.filter(s=>s.mode==="wait").length;he.crowd.g.gain.value+=(Math.min(.3,i*.05)-he.crowd.g.gain.value)*.05,he.crowd.f.frequency.value=380+Math.sin(performance.now()/700)*80}var yd="garbadrome-save-v1";function mm(){let n={v:2,hier:u.hier,day:u.day,level:u.level,money:u.money,epargne:u.epargne,poche:u.poche,fidelity:u.fidelity,up:Object.keys(u.up),kg:u.kg,cubes:u.cubes,mayoSachets:u.mayoSachets,gas:u.gas,potOil:u.potOil,waterSachets:u.waterSachets,bottles:u.bottles,eggs:u.eggs||0,binFish:on,tray:mn,cleanPlates:Sn,thonLeft:wn,thonNuits:Vl,ordures:u.ordures,emp:Object.fromEntries(Object.entries(u.emp).filter(([,e])=>e).map(([e,t])=>[e,{nom:t.name}])),eau:[Mn.userData.eau.sale.value,Qi.userData.eau.sale.value],zones:Object.fromEntries(Object.entries(Gn).map(([e,t])=>[e,t.items.filter(Boolean).map(i=>({name:i.userData.name,qty:i.userData.qty,n:i.userData.nuits||void 0}))])),rue:[...an,...Os,u.carrying].filter(e=>e&&Bl[e.userData.name]).map(e=>({name:e.userData.name,qty:e.userData.qty,m:+e.userData.mouille.toFixed(2),n:e.userData.nuits||void 0})),garnis:u.garnis,apprentice:_t?{speed:_t.speed,name:_t.name}:null,tutoDone:Be.done,lecons:Be.vues,resto:vs};localStorage.setItem(yd,JSON.stringify(n))}function wy(n,e,t,i=0){let s=Gn[n],r=s.items.indexOf(null);if(r<0)return;let a=_0(e,s.slots[r],t);an.delete(a),a.userData.nuits=i,a.position.copy(s.slots[r]).add(new I(0,a.userData.h/2,0)),s.items[r]=a,or.set(a,{zone:n,i:r}),u.stock[e]=(u.stock[e]||0)+1}function Ay(n){if(!n.v){for(let t of["poisson"])n.zones[t]=(n.zones[t]||[]).flatMap(i=>{let s=Math.ceil(i.qty*10/kl),r=[];for(;s>0;)r.push({...i,qty:Math.min(4,s)}),s-=4;return r}).slice(0,2);(n.rue||[]).forEach(t=>{t.name==="Thon"&&(t.qty=4)}),n.thonLeft=Math.min(kl,n.thonLeft),n.gas=Math.min(2*Gl,n.gas);let e=Math.max(0,n.potOil-Hr);n.potOil-=e,n.kg.Huile+=e}for(let e of an)Y.remove(e),ue.splice(ue.findIndex(t=>t.obj===e),1);an.clear(),Sy();for(let e of Object.values(Gn))e.items.forEach((t,i)=>{t&&(Y.remove(t),or.delete(t),e.items[i]=null,ue.splice(ue.findIndex(s=>s.obj===t),1))});n.up.forEach(e=>rm(e)),Object.assign(u,{day:n.day,level:n.level,money:n.money,epargne:n.epargne,poche:n.poche,fidelity:n.fidelity,kg:n.kg,cubes:n.cubes,mayoSachets:n.mayoSachets,gas:n.gas,potOil:n.potOil,waterSachets:n.waterSachets,bottles:n.bottles,eggs:n.eggs,hier:n.hier||0}),on.forEach((e,t)=>{e.length=0,e.push(...n.binFish[t])}),mn.length=0,mn.push(...n.tray),Sn=Math.min(n.cleanPlates,d0()),wn=n.thonLeft,Vl=n.thonNuits||0,u.trempe=d0()-Sn,u.ordures=n.ordures||0,tc(),[Mn,Qi].forEach((e,t)=>{e.userData.eau.sale.value=n.eau?.[t]||0});for(let[e,t]of Object.entries(n.emp||{}))im(e,t.nom);for(let e in u.stock)u.stock[e]=0;for(let[e,t]of Object.entries(n.zones))t.forEach(i=>wy(e,i.name,i.qty,i.n));for(let e in u.kg){let t=Object.values(Gn).flatMap(i=>i.items).filter(i=>i&&i.userData.name===e).reduce((i,s)=>i+s.userData.qty,0);u.kg[e]=Math.max(u.kg[e],t)}!n.apprentice&&_t?(Y.remove(_t.body,_t.lame,_t.louche),_t=null,El=20):n.apprentice&&_t&&(_t.speed=n.apprentice.speed,_t.name=n.apprentice.name),Be.done=n.tutoDone||n.day>1,Be.vues=n.lecons||[],u.garnis=n.garnis??3,u.min=Qs,n.rue?.length&&(bs.state="here",bs.x=ai.x,yi.visible=!0,yi.position.x=ai.x,_d(!0),Nd(n.rue),[...an].forEach((e,t)=>{let i=n.rue[t];i&&(e.userData.mouille=i.m||0,e.userData.nuits=i.n||0,e.userData.mouille>=1&&(e.userData.gate=!0),e.userData.mouille&&xd(e))})),B0(n.resto),Ut(),nc(),Pt()}var Be={done:!1,i:0,el:null},ft=(n,e=0)=>{let t=new I;return n.getWorldPosition(t),t.y+=e,t},ln=()=>u.carrying?.userData,tA=n=>[...an,...Os].find(e=>e.userData.name===n);function Qv(){if(ln()?.kind==="dirty"||u.trempe>0)return{p:ft(Mn,.1),t:ln()?.kind==="dirty"?"Poser \xE0 tremper":"Laver"};let n=li.filter(t=>t.dirtyPlates.length).sort((t,i)=>Math.abs(t.x-se.x)-Math.abs(i.x-se.x))[0];if(n)return{p:ft(n.dirtyPlates[0],.08),t:"D\xE9barrasser"};let e=Zh[0];return e?{p:ft(e.g||e,.1),t:"Reprendre"}:null}function r0(){let n=Di(Kn)&&!Kn.followers?Kn:Be.client;if((!n||!Mt.includes(n)||n.mode!=="wait")&&(n=Be.client=Mt.filter(i=>i.mode==="wait"&&!i.followers).sort((i,s)=>i.patience-s.patience)[0]),!n){let i=Mt.find(s=>s.body.visible);return i?{p:ft(i.body,1.95),t:"Il arrive"}:null}let e=n.order,t=ln();return!t||!["plate","sachet"].includes(t.kind)?e.eatIn?{p:ft(ao,.18),t:"Assiette"}:{p:ft(O0,.08),t:"Sachet"}:t.fish?t.att<e.att?{p:ft(wd,.3),t:`Atti\xE9k\xE9 ${e.att} F`}:e.garni&&!t.garni?{p:ft(Ad,.12),t:"Oignon-tomate"}:t.cube<e.cube?{p:ft(Zl,.08),t:"Cube"}:t.mayo<e.mayo?{p:ft(H0,.1),t:"Mayo"}:t.oil?t.kind==="sachet"&&!t.tied?{p:ft(F0,.08),t:"Attacher"}:{p:ft(n.body,1.95),t:"Donne-lui"}:{p:ft(Jl,.36),t:"Huile du poisson"}:{p:ft(Ms[ri.indexOf(e.fish)],.24),t:`Poisson \xE0 ${e.fish} F`}}var si=(...n)=>!u.carrying||n.includes(ln().kind),Ur="Pose d'abord ce que tu tiens.",nA=(n,e)=>n.slice().sort((t,i)=>e(t).distanceTo(it.position)-e(i).distanceTo(it.position))[0],iA=()=>lr.find(n=>n.visible&&n.parent===Y&&n.userData.level<.99),sA=()=>to.slice().sort((n,e)=>n.userData.level-e.userData.level)[0],rA=()=>to.slice().sort((n,e)=>e.userData.level-n.userData.level)[0],bd=(n,e)=>()=>Ue.app===n?e?e():"#phoneX":`[data-go="${Ue.app==="home"?n:"home"}"]`,gm=[{fait:()=>Be.i0.pas<1.4?"Glisse ton pouce \xE0 gauche pour marcher.":"Glisse \xE0 droite pour regarder autour de toi.",main:()=>Be.i0.pas<1.4?"marche":"regarde",done:()=>Be.i0.pas>=1.4&&Be.i0.tour>=1.1},{fait:"Prends le carton de thon sur la charrette.",cible:()=>{let n=tA("Thon");return n&&{p:ft(n,.22),t:"Thon"}},main:()=>"tape",done:()=>ln()?.name==="Thon"||Gn.poisson.items.some(Boolean)||wn>0},{fait:()=>ln()?.kind?"Finis ce que tu tiens.":u.carrying?"Pose-le \xE0 sa place.":`Range tous les sacs, encore ${an.size+Os.size}.`,cible:()=>{let n=ln()?.name;if(u.carrying&&!ln().kind){let t=Gn[n==="Thon"?"poisson":n==="Huile"?"huile":"comptoir"].box;return{p:new I(t[0],Math.min(1.05,t[1]+t[4]/2),t[2]),t:"Pose ici"}}let e=[...an,...Os].sort((t,i)=>ft(t).distanceTo(it.position)-ft(i).distanceTo(it.position))[0];return e&&{p:ft(e,.22),t:e.userData.name}},main:()=>"tape",done:()=>!u.carrying&&(an.size+Os.size===0||an.size===0&&!Gn.comptoir.items.includes(null))},{fait:"Va \xE0 la planche et tape pour donner les coups de couteau.",cible:()=>({p:ft(Rd,.1),t:"Planche"}),main:()=>"tape",done:()=>(u.tut.coupe||0)>=1},{fait:()=>si()?"Baisse les yeux et balaie la salet\xE9.":Ur,cible:()=>{let n=nA(Ni,e=>ft(e));return si()&&n&&{p:ft(n,.05),t:"Balayer"}},main:()=>"tape",done:()=>u.tut.balaye&&!Zt},{fait:()=>ln()?.kind==="ordures"?"Jette le sac dans le grand bac vert de la rue.":si()?u.pelle?"Vide la pelle dans la poubelle.":"La poubelle est pleine, sors le sac.":Ur,cible:()=>ln()?.kind==="ordures"?{p:ft(G0,.7),t:"Grand bac"}:si()?{p:ft(Id,.42),t:u.pelle?"Vider la pelle":"Sortir le sac"}:null,done:()=>u.tut.sac},{fait:()=>si("carafe")?ln()?.kind!=="carafe"?"Prends la carafe vide sur la table.":ln().level<.99?"Remplis-la \xE0 la barrique bleue, au fond.":"Repose-la sur sa table.":Ur,cible:()=>{if(!si("carafe"))return null;let n=ln();if(!n){let e=iA();return e&&{p:ft(e,.16),t:"Carafe"}}return n.level<.99?{p:ft(rA(),.5),t:"Barrique"}:{p:n.home.clone().add(new I(0,.1,0)),t:"Poser ici"}},done:()=>u.tut.carafe&&ln()?.kind!=="carafe"},{fait:()=>si("seau")?ln()?.kind==="seau"?"Verse le seau dans une barrique, au fond.":"Remplis le seau au robinet, \xE0 droite de l'entr\xE9e.":Ur,cible:()=>si("seau")?ln()?.kind==="seau"?{p:ft(sA(),.5),t:"Verser"}:{p:ft(co,.86),t:"Robinet"}:null,done:()=>u.tut.barrique},{fait:()=>ln()?.kind==="fish"?"Mets-le dans le bac de son prix.":mn.length?"Prends un morceau dans la passoire.":`Regarde ${_t?.name||"Bakary"} d\xE9couper et griller.`,cible:()=>{let n=ln();if(n?.kind==="fish"){let e=$0(n.size);return{p:ft(Ms[e],.24),t:`Bac \xE0 ${ri[e]} F`}}return mn.length?{p:ft(ir,.14),t:"Passoire"}:_t&&{p:ft(_t.body,1.95),t:_t.name}},done:()=>u.tut.binned>=2},{fait:"Ouvre le t\xE9l\xE9phone, touche Stock, puis la croix rouge pour le ranger.",bouton:()=>"phoneBtn",tel:bd("stock"),done:()=>u.tut.stock&&!Ue.open},{fait:"Touche le bouton rouge, ou la pancarte de l'entr\xE9e.",bouton:()=>"stateBox",cible:()=>({p:ft($r,.25),t:"Ouvrir"}),done:()=>u.open||u.served>0},{fait:"Le ticket en haut montre la commande du client. Suis le rep\xE8re.",cible:r0,done:()=>u.served>=1},{fait:()=>Qv()?"D\xE9barrasse la table, pose \xE0 tremper, puis frotte et rince.":Mt.some(n=>["eat","toTable"].includes(n.mode))?"Laisse le client finir de manger.":"Sers le prochain, il mange sur place.",cible:()=>Qv()||(Mt.some(n=>n.mode==="wait")?r0():null),done:()=>u.tut.washed>=1},{fait:()=>si("dirty")?a0()?.dirtyPlates.length?"D\xE9barrasse d'abord l'assiette.":"Passe le chiffon sur la table.":Ur,cible:()=>{let n=a0();return!n||!si("dirty")?null:n.dirtyPlates.length?{p:ft(n.dirtyPlates[0],.08),t:"D\xE9barrasser"}:ln()?{p:ft(Mn,.1),t:"Poser \xE0 tremper"}:{p:new I(n.x,.8,-2.75),t:"Essuyer"}},done:()=>!Zt&&(u.tut.essuye||!a0())},{fait:()=>u.open?"Sers encore ! Quand tu es pr\xEAt, ferme la boutique.":Mt.length?"Sers les derniers clients.":"Ouvre le t\xE9l\xE9phone, puis Comptes, et va dormir.",bouton:()=>u.open?u.min>1020?"stateBox":"":Mt.length?"":"phoneBtn",tel:bd("accounts",()=>"[data-sleep]"),cible:()=>!u.open&&Mt.length?r0():null,done:()=>u.day>=2}],e_=(n,e,t)=>({id:t,mot:n,si:e,fait:"Ouvre le t\xE9l\xE9phone, puis March\xE9 : ajoute ce qu'il faut et commande.",bouton:()=>"phoneBtn",tel:bd("market",()=>Object.values(At).some(Boolean)?"[data-buy]":`[data-add="${t==="gaz"?"Gaz":Ry()||"Thon"}"]`),done:()=>rr>0||!e()}),Ry=()=>rr>0||an.size||Os.size||bs.state==="arriving"||vd.length?"":["Atti\xE9k\xE9","Oignons","Tomates","Piment","Huile"].find(n=>u.kg[n]<{Atti\u00E9k\u00E9:.8,Oignons:.2,Tomates:.2,Piment:.05,Huile:.1}[n])||(wn<=0&&!Gn.poisson.items.some(Boolean)?"Thon":""),aA=[{id:"wave",mot:10,si:()=>Ui.length>0,fait:"Ouvre Wave dans le t\xE9l\xE9phone et regarde si l'argent est arriv\xE9.",bouton:()=>"phoneBtn",tel:bd("wave",()=>Ui.some(n=>n.arrived)?"[data-ok]":""),done:()=>!Ui.length},{id:"huile",mot:6,si:()=>u.potOil<.45&&u.kg.Huile>.3,fait:()=>si()?"Vise le faitout et remplis-le.":Ur,cible:()=>si()?{p:ft(Jl,.36),t:"Remplir"}:null,done:()=>u.potOil>.7},{id:"bassines",mot:7,si:()=>Rl(),fait:()=>ln()?.kind==="seau"?"Verse le seau dans la bassine.":si()?"Remplis le seau au robinet.":Ur,cible:()=>ln()?.kind==="seau"?{p:ft(Mn,.1),t:"Verser"}:si()?{p:ft(co,.86),t:"Robinet"}:null,done:()=>!Rl()},{id:"garni",mot:11,si:()=>u.garnis<=0&&!Ml().length,fait:"Va \xE0 la planche et coupe oignon et tomate.",cible:()=>({p:ft(Rd,.1),t:"Planche"}),done:()=>u.garnis>0},e_(9,()=>u.gas<1,"gaz"),e_(8,()=>!!Ry(),"marche")];Be.vues=[];Be.pause=6;var Xl=()=>Be.done?Be.lecon:gm[Be.i],a0=()=>li.filter(n=>n.enabled&&n.dirty).sort((n,e)=>Math.abs(n.x-se.x)-Math.abs(e.x-se.x))[0],Cy=()=>{let n=Xl().fait;return typeof n=="function"?n():n},sr=new re(new Vo(.3,.38,36).rotateX(-Math.PI/2),new Ci({color:16777215,transparent:!0,opacity:.7,depthWrite:!1}));sr.visible=!1;sr.renderOrder=3;Y.add(sr);function xm(){Be.i=0,Be.done=!1,Be.client=null,Be.el=le("tuto"),Be.i0={pas:0,tour:0,x:se.x,z:se.z,yaw:se.yaw},Object.assign(u.tut,{balaye:0,sac:0,carafe:0,barrique:0,essuye:0,stock:0}),Ni.length||(Wr(.7,2.75),Wr(.2,3.1)),u.ordures<5&&(u.ordures=5,tc());let n=lr.find(e=>e.visible&&e.parent===Y);n&&(n.userData.level=0,ic(n)),setTimeout(Ll,700)}function oA(){let n=le("tuto");n.style.display="none",n.classList.remove("arrive"),le("guide").style.display="none",le("main1").className="",sr.visible=!1,document.body.classList.remove("tuto"),document.querySelectorAll(".appel").forEach(e=>e.classList.remove("appel"))}function Ll(){if(Be.el||=le("tuto"),!Xl()){oA();return}let n=le("tuto");document.body.classList.add("tuto"),n.style.display="flex",n.classList.remove("arrive","petit"),n.offsetWidth,n.classList.add("arrive"),Be.texte=Cy(),Be.t=0,n.innerHTML=`<img class="tete" src="${I0(jn.coach)}" alt="Le vieux Issa"><div class="t"><b>${Be.done?vl.LECON[Xl().mot]:vl.COACH[Be.i]}</b><span>${Be.texte}</span>${Be.done?"":`<div class="pts">${gm.map((e,t)=>`<i class="${t<=Be.i?"on":""}"></i>`).join("")}</div>`}</div><button id="tutoSkip">${Be.done?"Compris":"Passer"}</button>`,le("tutoSkip").onpointerdown=e=>{e.stopPropagation(),Be.lecon=null,Be.pause=12,Be.done=!0,Ll()}}function lA(n=.016){if(Be.done&&!Be.lecon){if(le("start").style.display!=="none"||(Be.pause-=n)>0)return;Be.pause=1;let _=aA.find(T=>!Be.vues.includes(T.id)&&T.si());if(!_)return;Be.lecon=_,Be.vues.push(_.id),Ll();return}if(!Be.el||!Xl())return;let e=Xl(),t=Be.i0||={pas:0,tour:0,x:se.x,z:se.z,yaw:se.yaw};if(Be.t=(Be.t||0)+n,Be.lecon&&(Be.t>1.2&&e.done()||Be.t>60&&!Ue.open)){Be.lecon=null,Be.pause=10,Ll();return}if(t.pas+=Math.hypot(se.x-t.x,se.z-t.z),t.tour+=Math.abs(se.yaw-t.yaw),t.x=se.x,t.z=se.z,t.yaw=se.yaw,!Be.done&&Be.t>1.2&&e.done()){Be.i++,tt("level"),dy(14),Be.i>=gm.length&&(Be.done=!0,Be.pause=20,oe("\u{1F393} Tu connais le m\xE9tier. \xC0 toi de faire grandir la maison !",4)),Ll();return}Be.t>4.5&&le("tuto").classList.add("petit");let i=Cy();if(i!==Be.texte){Be.texte=i;let _=le("tuto").querySelector(".t span");_&&(_.textContent=i)}let s=Zt||_s.on||Ue.open,r=!s&&e.bouton?.(),a=Ue.open&&e.tel?.(),o=a?document.querySelector(`#phone ${a}`):r?le(r):null;document.querySelectorAll(".appel").forEach(_=>{_!==o&&_.classList.remove("appel")}),o?.classList.add("appel");let l=!s&&e.cible?.(),c=le("guide"),h=le("main1"),f=le("act").style.display!=="none";if(h.className=s?"":e.main?.()==="tape"?f&&gs?"tape":"":e.main?.()||"",!l){c.style.display="none",sr.visible=!1;return}let d=window.innerWidth,p=window.innerHeight;sr.visible=Math.hypot(l.p.x-se.x,l.p.z-se.z)>1.7,sr.position.set(l.p.x,.02,l.p.z),sr.scale.setScalar(1+Math.sin(performance.now()/220)*.12),zt.copy(l.p).project(it);let v=zt.z>1,y=v?-zt.x:zt.x,m=v?-zt.y:zt.y,g=v||Math.abs(y)>.94||m>.72||m<-.86;if(c.style.display="block",c.classList.toggle("bord",g),c.querySelector("b").textContent=g?"":l.t,g){let _=Math.atan2(y*d,m*p),T=Math.min((d/2-46)/Math.max(.001,Math.abs(Math.sin(_))),(p/2-84)/Math.max(.001,Math.abs(Math.cos(_))));c.style.left=`${d/2+Math.sin(_)*T}px`,c.style.top=`${p/2-Math.cos(_)*T}px`,c.style.setProperty("--a",`${_*180/Math.PI+180}deg`)}else{c.style.left=`${(y+1)/2*d}px`;let _=le("tuto").getBoundingClientRect(),T=(y+1)/2*d,S=(1-m)/2*p;T>_.left-20&&T<_.right+20&&(S=Math.min(S,_.top-18)),c.style.top=`${S}px`}}var cA=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function uA(){let n=localStorage.getItem(yd),e=n?JSON.parse(n):null,t=le("start");t.style.display="flex";let i=()=>`<div class="cote"><h1><span>${e?cA(e.resto||"Garba chez ISSA"):"Abidjan, 2026"}</span>Garbadrome Simulator</h1>
      ${e?`<button class="mb hi" data-cont>Continuer<small>Jour ${e.day}, niveau ${e.level}, ${yt(e.money)} en caisse</small></button>`:""}
      <button class="mb ${e?"":"hi"}" data-new>${e?"Nouvelle partie":"Jouer"}</button>
      ${Sv()?'<button class="mb" data-installer>Installer sur le t\xE9l\xE9phone<small>Une ic\xF4ne, et \xE7a marche sans r\xE9seau</small></button>':""}
      <button class="mb" data-set>R\xE9glages</button>${wv()}</div>`,s=()=>`<div class="cote"><h1>R\xE9glages</h1>
      <button class="mb" data-tog="sfx">Sons <b>${he.on.sfx?"activ\xE9s":"coup\xE9s"}</b></button>
      <button class="mb" data-tog="music">Musique <b>${he.on.music?"activ\xE9e":"coup\xE9e"}</b></button>
      <button class="mb" data-back>Retour</button></div>`,r=()=>`<div class="cote"><label for="restoIn">Comment s'appelle ton garbadrome ?</label>
      <input id="restoIn" maxlength="24" placeholder="Garba chez ISSA" autocomplete="off">
      <div class="sugs">${["Garba chez ISSA","Le Garba du Carrefour","Chez Tantie Awa","Garba 2000"].map(o=>`<span data-sug="${o}">${o}</span>`).join("")}</div>
      <button class="mb hi" data-go>Ouvrir mon garbadrome</button>
      <button class="mb" data-back>Retour</button></div>`,a=o=>{t.innerHTML=o,t.querySelectorAll("button").forEach(h=>h.addEventListener("pointerenter",()=>t.querySelectorAll("button").forEach(f=>f.classList.toggle("sel",f===h)))),t.querySelector("[data-installer]")?.addEventListener("click",()=>Tv()),t.querySelector("[data-cont]")?.addEventListener("pointerdown",h=>{h.stopPropagation(),Jv(),Nh(o0),Ga("continue","Partie reprise"),Ay(e),t.style.display="none",oe(`Jour ${u.day} \u2600\uFE0F Bon retour, patron !`,3)});let l=t.querySelector("[data-new]");l?.addEventListener("pointerdown",h=>{if(h.stopPropagation(),e&&!l.dataset.sure){l.dataset.sure=1,l.textContent="S\xFBr ? Ta partie sera effac\xE9e";return}Jv(),Nh(o0),a(r())});let c=t.querySelector("#restoIn");if(c){matchMedia("(pointer: coarse)").matches||c.focus(),t.querySelectorAll("[data-sug]").forEach(f=>f.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),c.value=f.dataset.sug}));let h=f=>{f?.stopPropagation(),c.value.trim()||(c.value=c.placeholder||"Garba chez ISSA"),localStorage.removeItem(yd),B0(c.value),c.blur(),t.style.display="none",Pt(),xm(),Nh(o0),Ga("partie","Partie lanc\xE9e"),oe(`\u{1F389} Bienvenue chez \xAB ${vs} \xBB !`,3)};t.querySelector("[data-go]").addEventListener("pointerdown",h),c.addEventListener("keydown",f=>{f.stopPropagation(),f.key==="Enter"&&h(f)}),c.addEventListener("pointerdown",f=>f.stopPropagation())}t.querySelector("[data-set]")?.addEventListener("pointerdown",h=>{h.stopPropagation(),a(s())}),t.querySelector("[data-back]")?.addEventListener("pointerdown",h=>{h.stopPropagation(),a(i())}),t.querySelectorAll("[data-tog]").forEach(h=>h.addEventListener("pointerdown",f=>{f.stopPropagation(),Ty(h.dataset.tog,!he.on[h.dataset.tog]),a(s())})),t.querySelector("button")?.classList.add("sel")};a(i()),Ev(()=>{t.style.display!=="none"&&t.querySelector("[data-set]")&&a(i())})}var o0=()=>{fo(),Hp()};document.addEventListener("visibilitychange",()=>{document.hidden?(he.ctx?.suspend(),he.piste?.pause()):fo()});var hA=new Zo,t_=0,n_=[1.6,1.35,1.15,1].filter((n,e)=>e===0||n<window.devicePixelRatio),i_=0,Al=0,l0=0,Xh=0;{let n=new Xn;Y.updateMatrixWorld(!0),Y.traverse(e=>{!e.isMesh||e.isSkinnedMesh||e.isInstancedMesh||!e.castShadow||(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),n.copy(e.geometry.boundingSphere).applyMatrix4(e.matrixWorld),n.radius<.085&&(e.castShadow=!1))})}function dA(n){Al++,(Al<4||Al%3===0)&&(cn.shadowMap.needsUpdate=!0),!(n>.25||document.hidden||Al<300)&&(Xh+=n,n>1/34&&(l0+=n),Xh>4&&(l0>Xh*.6&&i_<n_.length-1&&cn.setPixelRatio(Math.min(window.devicePixelRatio,n_[++i_])),Xh=l0=0))}function Py(){let n=hA.getDelta(),e=Math.min(n,.05);dA(n);let t=no.x,i=no.y;_s.on||Zt?se.fige=!0:se.fige=!1,(Li.w||Li.z||Li.arrowup)&&(i-=1),(Li.s||Li.arrowdown)&&(i+=1),(Li.a||Li.q||Li.arrowleft)&&(t-=1),(Li.d||Li.arrowright)&&(t+=1),se.fige&&(t=i=0);let s=Math.hypot(t,i);s>1&&(t/=s,i/=s);let r=Math.sin(se.yaw),a=Math.cos(se.yaw);if(se.x+=(t*a+i*r)*se.speed*e,se.z+=(-t*r+i*a)*se.speed*e,u2(),s>.1&&(t_+=e*9),!_s.on&&Zt?.type!=="coupe"&&(it.position.set(se.x,se.eye+Math.sin(t_)*.025,se.z),it.rotation.set(se.pitch,se.yaw,0,"YXZ"),Jh>0)){Jh-=e;let o=Math.max(0,Jh/.35);it.position.lerp(U_,o*o*(3-2*o)),it.quaternion.slerp(B_,o*o*(3-2*o))}F_(e),oy(e),J_(e),W2(e),G2(e),ny(e),Lw(e),fw(e),Sw(e),eA(),Hw(e),Jw(e),Vx(e,Y),Zw(e),lA(e),w_(),K_(),r2(e),cn.render(Y,it),requestAnimationFrame(Py)}window.addEventListener("resize",()=>{it.aspect=window.innerWidth/window.innerHeight,it.updateProjectionMatrix(),cn.setSize(window.innerWidth,window.innerHeight)});[["Atti\xE9k\xE9",.5],["Oignons",.3],["Tomates",.3],["Piment",.25]].forEach(([n,e])=>wy("comptoir",n,e));Pt();nc();Ud();uA();{Lh(92);let n=performance.now(),e=()=>{Al>3&&(Da.itemsFini||performance.now()-n>8e3)?(yv(),Ga("pret","Jeu charg\xE9"),setTimeout(()=>Av(()=>le("start").style.display!=="none"&&!le("restoIn")),1500)):setTimeout(e,120)};Da.onLoad=()=>{Da.itemsFini=!0},setTimeout(e,200)}window.__rien=0&&{lavage:_s,eauSavon:Mn,eauClaire:Qi,balayer:z_,dirtyFloor:Wr,engager:im,renvoyer:ay,updateEquipe:oy,updateGestes:F_,changerMain:Y0,interactables:ue,toast:oe,get geste(){return Zt},get cleanPlates(){return Sn},state:u,player:se,camera:it,scene:Y,doAction:q0,clients:Mt,spawnClient:q_,updateClients:J_,tables:li,updateApprentice:ny,get apprentice(){return _t},binFish:on,tray:mn,dirtSpots:Ni,openPhone:uo,closePhone:cr,phone:Ue,pendingWave:Ui,SLOTS:Q0,audio:he,setRestoName:B0,get restoName(){return vs},saveGame:mm,loadGame:Ay,tuto:Be,startTuto:xm,consume:zd,sfx:tt,weather:oi,setWeather:vy,cart3d:bs,sendCart:Ey,renderer:cn,streetGoods:an,ZONES:Gn,crowdServed:W_,spoilThon:ey,buyUpgrade:hy,applyUpgrade:rm,startRefill:Z_,playerSees:A0,goal:Ld,renderPhone:jt,carafes:lr,barrels:to,fire:sy,hireSeeker:iy,step:()=>{it.position.set(se.x,se.eye,se.z),it.rotation.set(se.pitch,se.yaw,0,"YXZ"),it.updateMatrixWorld(),w_(),K_(),cn.render(Y,it)}};Py();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
